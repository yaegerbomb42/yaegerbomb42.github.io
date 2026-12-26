// Winkit FlashCUA RIL adapter — clean-room from public RIL grammar
// (FlashCUA Apache-2.0, Pranjal2041/FlashCUA@963db43; no code copied).
// Model emits «click!511,413>type!"hi">key!return» (coords 0-999 normalized).
// Adapter: streaming parse -> validated actions -> OS target dispatch.
// Provider-VLM path: any OpenAI-compatible vision endpoint; no B300 assumed,
// so latency is provider RTT + decode, NOT FlashCUA's ~100ms B300 figure.

const EVENTS = new Set(["click","right","middle","double","triple","move","drag","scroll","key","keydown","keyup","mousedown","mouseup","type","answer","pause","noop","done","fail"]);
const MODS = {ctrl:"ctrl",control:"ctrl",shift:"shift",alt:"alt",option:"alt",cmd:"cmd",command:"cmd",super:"cmd",win:"cmd",meta:"cmd"};
const KEYS = new Set(["return","enter","tab","space","backspace","delete","escape","esc","left","right","down","up","home","end","page_up","page_down","insert",...Array.from({length:19},(_,i)=>`f${i+1}`)]);

export class RilParser {
  #buf=""; #inProgram=false;
  feed(chunk){
    const out=[]; this.#buf+=chunk;
    for(;;){
      if(!this.#inProgram){
        const i=this.#buf.indexOf("«"); if(i<0){this.#buf="";break;}
        this.#buf=this.#buf.slice(i+1); this.#inProgram=true; continue;
      }
      // find event terminator > or » outside quotes
      let inQ=false, esc=false, cut=-1, end=false;
      for(let i=0;i<this.#buf.length;i++){
        const c=this.#buf[i];
        if(esc){esc=false;continue;} if(c==="\\"){esc=true;continue;}
        if(c==='"')inQ=!inQ;
        if(!inQ&&(c===">"||c==="»")){cut=i;end=c==="»";break;}
      }
      if(cut<0)break; // incomplete, wait for more tokens (streaming)
      const raw=this.#buf.slice(0,cut); this.#buf=this.#buf.slice(cut+1);
      if(end)this.#inProgram=false;
      const a=parseEvent(raw); if(a)out.push(a);
    }
    return out;
  }
}
function parseEvent(raw){
  const m=/^\s*([a-z]+)!(.*)$/s.exec(raw); if(!m)return{type:"bad",raw,problem:"not a RIL event"};
  const name=m[1], rest=m[2].trim();
  if(!EVENTS.has(name))return{type:"bad",raw,problem:`no event ${name}`};
  if(name==="type"||name==="answer"||name==="done"||name==="fail"){
    let text=rest; try{text=JSON.parse(rest.startsWith('"')?rest:`"${rest}"`);}catch{return{type:"bad",raw,problem:`${name} needs quoted text`};}
    return{type:name,text};
  }
  if(name==="noop"||name==="pause")return{type:name};
  if(name==="key"||name==="keydown"||name==="keyup"){
    const keys=rest.split(",").map(s=>s.trim().replace(/^"|"$/g,"").toLowerCase()).filter(Boolean);
    const bad=keys.find(k=>!(k in MODS)&&!KEYS.has(k)&&k.length!==1);
    if(!keys.length||bad)return{type:"bad",raw,problem:`no key ${bad??""}`};
    return{type:name,keys:keys.map(k=>MODS[k]??k)};
  }
  const nums=rest?rest.split(",").map(s=>Number(s.trim())):[];
  if(nums.some(n=>!Number.isFinite(n)))return{type:"bad",raw,problem:`${name} args not numbers`};
  const need={click:[0,2],right:[0,2],middle:[2,2],double:[2,2],triple:[2,2],move:[2,2],mousedown:[0,2],mouseup:[0,2],drag:[4,4],scroll:[1,3]}[name];
  if(need&&(nums.length<need[0]||nums.length>need[1]||(name==="scroll"&&nums.length===2)))
    return{type:"bad",raw,problem:`${name} takes ${need[0]}-${need[1]} numbers`};
  return{type:name,args:nums};
}

// 0-999 normalized -> pixels for a target display (Linux VM / Win / Mac BYOC)
export function scalePoint(x,y,{width,height}){
  if(!(width>0&&height>0))throw new Error("target display size required");
  const cx=Math.min(999,Math.max(0,x)), cy=Math.min(999,Math.max(0,y));
  return{x:Math.round(cx/999*(width-1)),y:Math.round(cy/999*(height-1))};
}

// OS key names: linux=xdotool keysym, macos=CGKeyCode name, windows=SendKeys/VK name
const KEYMAP={
  linux:{return:"Return",enter:"Return",esc:"Escape",escape:"Escape",cmd:"super",ctrl:"ctrl",alt:"alt",shift:"shift",space:"space",backspace:"BackSpace",delete:"Delete",page_up:"Prior",page_down:"Next"},
  macos:{return:"return",enter:"return",esc:"escape",escape:"escape",cmd:"command",ctrl:"control",alt:"option",shift:"shift",space:"space",backspace:"delete",delete:"forwarddelete",page_up:"pageup",page_down:"pagedown"},
  windows:{return:"ENTER",enter:"ENTER",esc:"ESC",escape:"ESC",cmd:"LWIN",ctrl:"CONTROL",alt:"MENU",shift:"SHIFT",space:"SPACE",backspace:"BACK",delete:"DELETE",page_up:"PRIOR",page_down:"NEXT"},
};
export function mapKey(os,key){const t=KEYMAP[os];if(!t)throw new Error(`unknown OS target ${os}`);return t[key]??key;}

// Decide perception path: AX-first (mini-skydive) when tree grounds the page,
// screenshot+RIL (FlashCUA) for canvas/native apps/unnamed controls.
export function choosePerception({axElements=0,unnamedRatio=0,canvas=false,nativeApp=false}={}){
  if(nativeApp||canvas)return{path:"ril-screenshot",reason:"no AX tree for native/canvas surface"};
  if(axElements>=3&&unnamedRatio<=0.6)return{path:"ax",reason:"AX grounds controls, diff ~30tok vs screenshot"};
  return{path:"ril-screenshot",reason:"AX cannot ground page"};
}

// Dispatch validated actions to a target driver {click,type,key,drag,scroll,move}.
// Bad steps never dispatch; driver failure mid-batch = UNCERTAIN, never auto-retry.
export async function dispatch(actions,{os="linux",display,driver}){
  const done=[];
  for(const a of actions){
    if(a.type==="bad")return{status:"rejected",done,problem:a.problem};
    if(a.type==="done"||a.type==="fail"||a.type==="answer")return{status:a.type,done,text:a.text??""};
    if(a.type==="noop"||a.type==="pause"){done.push(a.type);continue;}
    try{
      if(a.type==="type")await driver.type(a.text);
      else if(a.type==="key"||a.type==="keydown"||a.type==="keyup")await driver.key(a.keys.map(k=>mapKey(os,k)),a.type);
      else if(a.type==="drag"){const p=scalePoint(a.args[0],a.args[1],display),q=scalePoint(a.args[2],a.args[3],display);await driver.drag(p,q);}
      else if(a.type==="scroll")await driver.scroll(a.args[0],a.args.length===3?scalePoint(a.args[1],a.args[2],display):null);
      else await driver[a.type](a.args.length?scalePoint(a.args[0],a.args[1],display):null);
    }catch(e){return{status:"uncertain",done,problem:String(e?.message??e)};}
    done.push(a.type);
  }
  return{status:"ok",done};
}

// Provider VLM request shape (OpenAI-compatible): screenshot + instruction,
// RIL-only reply. Latency honest: measure, never claim 100ms without B300.
export function vlmRequest({model,instruction,screenshotDataUrl,os="linux"}){
  return{model,stream:true,messages:[
    {role:"system",content:`You control a ${os} desktop. Reply with exactly one RIL program «...» and nothing else. Coords 0-999. Events: click!X,Y right!X,Y double!X,Y drag!X1,Y1,X2,Y2 scroll!N type!"text" key!ctrl,a noop! done!"summary". If screen has not changed yet, noop! — do not repeat the last action.`},
    {role:"user",content:[{type:"text",text:instruction},{type:"image_url",image_url:{url:screenshotDataUrl}}]}]};
}
