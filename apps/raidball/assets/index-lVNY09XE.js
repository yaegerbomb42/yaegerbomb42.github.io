(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Aa="165",wd=0,nl=1,Ed=2,dh=1,Td=2,Pn=3,Kn=0,ze=1,We=2,$n=0,Ki=1,Ns=2,il=3,sl=4,Ad=5,pi=100,Cd=101,Rd=102,Pd=103,Ld=104,Id=200,Dd=201,Nd=202,Ud=203,la=204,ca=205,Od=206,Fd=207,Bd=208,zd=209,kd=210,Gd=211,Vd=212,Hd=213,Wd=214,qd=0,Xd=1,$d=2,Br=3,Yd=4,jd=5,Kd=6,Zd=7,uh=0,Jd=1,Qd=2,Yn=0,tu=1,eu=2,nu=3,iu=4,su=5,ru=6,ou=7,fh=300,Qi=301,ts=302,ha=303,da=304,jr=306,ua=1e3,vi=1001,fa=1002,Be=1003,au=1004,qs=1005,qe=1006,lo=1007,yi=1008,Zn=1009,lu=1010,cu=1011,zr=1012,ph=1013,es=1014,In=1015,Kr=1016,mh=1017,gh=1018,ns=1020,hu=35902,du=1021,uu=1022,on=1023,fu=1024,pu=1025,Zi=1026,is=1027,vh=1028,yh=1029,mu=1030,xh=1031,_h=1033,co=33776,ho=33777,uo=33778,fo=33779,rl=35840,ol=35841,al=35842,ll=35843,cl=36196,hl=37492,dl=37496,ul=37808,fl=37809,pl=37810,ml=37811,gl=37812,vl=37813,yl=37814,xl=37815,_l=37816,bl=37817,Sl=37818,Ml=37819,wl=37820,El=37821,po=36492,Tl=36494,Al=36495,gu=36283,Cl=36284,Rl=36285,Pl=36286,vu=3200,yu=3201,bh=0,xu=1,Xn="",pn="srgb",Qn="srgb-linear",Ca="display-p3",Zr="display-p3-linear",kr="linear",ae="srgb",Gr="rec709",Vr="p3",Mi=7680,Ll=519,_u=512,bu=513,Su=514,Sh=515,Mu=516,wu=517,Eu=518,Tu=519,pa=35044,Au=35048,Il="300 es",Dn=2e3,Hr=2001;class rs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}}const Ae=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mo=Math.PI/180,ma=180/Math.PI;function Un(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ae[r&255]+Ae[r>>8&255]+Ae[r>>16&255]+Ae[r>>24&255]+"-"+Ae[t&255]+Ae[t>>8&255]+"-"+Ae[t>>16&15|64]+Ae[t>>24&255]+"-"+Ae[e&63|128]+Ae[e>>8&255]+"-"+Ae[e>>16&255]+Ae[e>>24&255]+Ae[n&255]+Ae[n>>8&255]+Ae[n>>16&255]+Ae[n>>24&255]).toLowerCase()}function Re(r,t,e){return Math.max(t,Math.min(e,r))}function Cu(r,t){return(r%t+t)%t}function go(r,t,e){return(1-e)*r+e*t}function gn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function re(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}class ot{constructor(t=0,e=0){ot.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Wt{constructor(t,e,n,i,s,o,a,l,c){Wt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=i[0],p=i[3],m=i[6],x=i[1],y=i[4],b=i[7],R=i[2],T=i[5],A=i[8];return s[0]=o*v+a*x+l*R,s[3]=o*p+a*y+l*T,s[6]=o*m+a*b+l*A,s[1]=c*v+h*x+u*R,s[4]=c*p+h*y+u*T,s[7]=c*m+h*b+u*A,s[2]=d*v+f*x+g*R,s[5]=d*p+f*y+g*T,s[8]=d*m+f*b+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*s,f=c*s-o*l,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(i*c-h*n)*v,t[2]=(a*n-i*o)*v,t[3]=d*v,t[4]=(h*e-i*l)*v,t[5]=(i*s-a*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(vo.makeScale(t,e)),this}rotate(t){return this.premultiply(vo.makeRotation(-t)),this}translate(t,e){return this.premultiply(vo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const vo=new Wt;function Mh(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Wr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Ru(){const r=Wr("canvas");return r.style.display="block",r}const Dl={};function Ra(r){r in Dl||(Dl[r]=!0,console.warn(r))}function Pu(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const Nl=new Wt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Ul=new Wt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Xs={[Qn]:{transfer:kr,primaries:Gr,toReference:r=>r,fromReference:r=>r},[pn]:{transfer:ae,primaries:Gr,toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[Zr]:{transfer:kr,primaries:Vr,toReference:r=>r.applyMatrix3(Ul),fromReference:r=>r.applyMatrix3(Nl)},[Ca]:{transfer:ae,primaries:Vr,toReference:r=>r.convertSRGBToLinear().applyMatrix3(Ul),fromReference:r=>r.applyMatrix3(Nl).convertLinearToSRGB()}},Lu=new Set([Qn,Zr]),ee={enabled:!0,_workingColorSpace:Qn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!Lu.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,t,e){if(this.enabled===!1||t===e||!t||!e)return r;const n=Xs[t].toReference,i=Xs[e].fromReference;return i(n(r))},fromWorkingColorSpace:function(r,t){return this.convert(r,this._workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this._workingColorSpace)},getPrimaries:function(r){return Xs[r].primaries},getTransfer:function(r){return r===Xn?kr:Xs[r].transfer}};function Ji(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function yo(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let wi;class Iu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{wi===void 0&&(wi=Wr("canvas")),wi.width=t.width,wi.height=t.height;const n=wi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=wi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Wr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Ji(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ji(e[n]/255)*255):e[n]=Ji(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Du=0;class wh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Du++}),this.uuid=Un(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(xo(i[o].image)):s.push(xo(i[o]))}else s=xo(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function xo(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Iu.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Nu=0;class Pe extends rs{constructor(t=Pe.DEFAULT_IMAGE,e=Pe.DEFAULT_MAPPING,n=vi,i=vi,s=qe,o=yi,a=on,l=Zn,c=Pe.DEFAULT_ANISOTROPY,h=Xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=Un(),this.name="",this.source=new wh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ua:t.x=t.x-Math.floor(t.x);break;case vi:t.x=t.x<0?0:1;break;case fa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ua:t.y=t.y-Math.floor(t.y);break;case vi:t.y=t.y<0?0:1;break;case fa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Pe.DEFAULT_IMAGE=null;Pe.DEFAULT_MAPPING=fh;Pe.DEFAULT_ANISOTROPY=1;class Te{constructor(t=0,e=0,n=0,i=1){Te.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,b=(f+1)/2,R=(m+1)/2,T=(h+d)/4,A=(u+v)/4,I=(g+p)/4;return y>b&&y>R?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=T/n,s=A/n):b>R?b<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(b),n=T/i,s=I/i):R<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(R),n=A/s,i=I/s),this.set(n,i,s,e),this}let x=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(u-v)/x,this.z=(d-h)/x,this.w=Math.acos((c+f+m-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Uu extends rs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Pe(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new wh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Jn extends Uu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Eh extends Pe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Be,this.minFilter=Be,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ou extends Pe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Be,this.minFilter=Be,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}let Bs=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=s[o+0],f=s[o+1],g=s[o+2],v=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==d||c!==f||h!==g){let p=1-a;const m=l*d+c*f+h*g+u*v,x=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){const R=Math.sqrt(y),T=Math.atan2(R,m*x);p=Math.sin(p*T)/R,a=Math.sin(a*T)/R}const b=a*x;if(l=l*p+d*b,c=c*p+f*b,h=h*p+g*b,u=u*p+v*b,p===1-a){const R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),d=l(n/2),f=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Re(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};class N{constructor(t=0,e=0,n=0){N.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ol.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ol.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-s*i),u=2*(s*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return _o.copy(this).projectOnVector(t),this.sub(_o)}reflect(t){return this.sub(_o.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const _o=new N,Ol=new Bs;class bi{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qe.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qe.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Qe.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Qe):Qe.fromBufferAttribute(s,o),Qe.applyMatrix4(t.matrixWorld),this.expandByPoint(Qe);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$s.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$s.copy(n.boundingBox)),$s.applyMatrix4(t.matrixWorld),this.union($s)}const i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Qe),Qe.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ls),Ys.subVectors(this.max,ls),Ei.subVectors(t.a,ls),Ti.subVectors(t.b,ls),Ai.subVectors(t.c,ls),Bn.subVectors(Ti,Ei),zn.subVectors(Ai,Ti),ii.subVectors(Ei,Ai);let e=[0,-Bn.z,Bn.y,0,-zn.z,zn.y,0,-ii.z,ii.y,Bn.z,0,-Bn.x,zn.z,0,-zn.x,ii.z,0,-ii.x,-Bn.y,Bn.x,0,-zn.y,zn.x,0,-ii.y,ii.x,0];return!bo(e,Ei,Ti,Ai,Ys)||(e=[1,0,0,0,1,0,0,0,1],!bo(e,Ei,Ti,Ai,Ys))?!1:(js.crossVectors(Bn,zn),e=[js.x,js.y,js.z],bo(e,Ei,Ti,Ai,Ys))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qe).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qe).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const bn=[new N,new N,new N,new N,new N,new N,new N,new N],Qe=new N,$s=new bi,Ei=new N,Ti=new N,Ai=new N,Bn=new N,zn=new N,ii=new N,ls=new N,Ys=new N,js=new N,si=new N;function bo(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){si.fromArray(r,s);const a=i.x*Math.abs(si.x)+i.y*Math.abs(si.y)+i.z*Math.abs(si.z),l=t.dot(si),c=e.dot(si),h=n.dot(si);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Fu=new bi,cs=new N,So=new N;let Si=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Fu.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;cs.subVectors(t,this.center);const e=cs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(cs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(So.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(cs.copy(t.center).add(So)),this.expandByPoint(cs.copy(t.center).sub(So))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}};const Sn=new N,Mo=new N,Ks=new N,kn=new N,wo=new N,Zs=new N,Eo=new N;let Jr=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Sn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Sn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Sn.copy(this.origin).addScaledVector(this.direction,e),Sn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Mo.copy(t).add(e).multiplyScalar(.5),Ks.copy(e).sub(t).normalize(),kn.copy(this.origin).sub(Mo);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Ks),a=kn.dot(this.direction),l=-kn.dot(Ks),c=kn.lengthSq(),h=Math.abs(1-o*o);let u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=s*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Mo).addScaledVector(Ks,d),f}intersectSphere(t,e){Sn.subVectors(t.center,this.origin);const n=Sn.dot(this.direction),i=Sn.dot(Sn)-n*n,s=t.radius*t.radius;if(i>s)return null;const o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Sn)!==null}intersectTriangle(t,e,n,i,s){wo.subVectors(e,t),Zs.subVectors(n,t),Eo.crossVectors(wo,Zs);let o=this.direction.dot(Eo),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;kn.subVectors(this.origin,t);const l=a*this.direction.dot(Zs.crossVectors(kn,Zs));if(l<0)return null;const c=a*this.direction.dot(wo.cross(kn));if(c<0||l+c>o)return null;const h=-a*kn.dot(Eo);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};class ne{constructor(t,e,n,i,s,o,a,l,c,h,u,d,f,g,v,p){ne.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,h,u,d,f,g,v,p)}set(t,e,n,i,s,o,a,l,c,h,u,d,f,g,v,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ne().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Ci.setFromMatrixColumn(t,0).length(),s=1/Ci.setFromMatrixColumn(t,1).length(),o=1/Ci.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const d=o*h,f=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-v*c,e[9]=-a*l,e[2]=v-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d+v*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=v+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d-v*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=v-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,f=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-v*u}else if(t.order==="XZY"){const d=o*l,f=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bu,t,zu)}lookAt(t,e,n){const i=this.elements;return Ge.subVectors(t,e),Ge.lengthSq()===0&&(Ge.z=1),Ge.normalize(),Gn.crossVectors(n,Ge),Gn.lengthSq()===0&&(Math.abs(n.z)===1?Ge.x+=1e-4:Ge.z+=1e-4,Ge.normalize(),Gn.crossVectors(n,Ge)),Gn.normalize(),Js.crossVectors(Ge,Gn),i[0]=Gn.x,i[4]=Js.x,i[8]=Ge.x,i[1]=Gn.y,i[5]=Js.y,i[9]=Ge.y,i[2]=Gn.z,i[6]=Js.z,i[10]=Ge.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],p=n[10],m=n[14],x=n[3],y=n[7],b=n[11],R=n[15],T=i[0],A=i[4],I=i[8],w=i[12],_=i[1],C=i[5],k=i[9],L=i[13],F=i[2],B=i[6],D=i[10],$=i[14],V=i[3],J=i[7],pt=i[11],dt=i[15];return s[0]=o*T+a*_+l*F+c*V,s[4]=o*A+a*C+l*B+c*J,s[8]=o*I+a*k+l*D+c*pt,s[12]=o*w+a*L+l*$+c*dt,s[1]=h*T+u*_+d*F+f*V,s[5]=h*A+u*C+d*B+f*J,s[9]=h*I+u*k+d*D+f*pt,s[13]=h*w+u*L+d*$+f*dt,s[2]=g*T+v*_+p*F+m*V,s[6]=g*A+v*C+p*B+m*J,s[10]=g*I+v*k+p*D+m*pt,s[14]=g*w+v*L+p*$+m*dt,s[3]=x*T+y*_+b*F+R*V,s[7]=x*A+y*C+b*B+R*J,s[11]=x*I+y*k+b*D+R*pt,s[15]=x*w+y*L+b*$+R*dt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],v=t[7],p=t[11],m=t[15];return g*(+s*l*u-i*c*u-s*a*d+n*c*d+i*a*f-n*l*f)+v*(+e*l*f-e*c*d+s*o*d-i*o*f+i*c*h-s*l*h)+p*(+e*c*u-e*a*f-s*o*u+n*o*f+s*a*h-n*c*h)+m*(-i*a*h-e*l*u+e*a*d+i*o*u-n*o*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],v=t[13],p=t[14],m=t[15],x=u*p*c-v*d*c+v*l*f-a*p*f-u*l*m+a*d*m,y=g*d*c-h*p*c-g*l*f+o*p*f+h*l*m-o*d*m,b=h*v*c-g*u*c+g*a*f-o*v*f-h*a*m+o*u*m,R=g*u*l-h*v*l-g*a*d+o*v*d+h*a*p-o*u*p,T=e*x+n*y+i*b+s*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return t[0]=x*A,t[1]=(v*d*s-u*p*s-v*i*f+n*p*f+u*i*m-n*d*m)*A,t[2]=(a*p*s-v*l*s+v*i*c-n*p*c-a*i*m+n*l*m)*A,t[3]=(u*l*s-a*d*s-u*i*c+n*d*c+a*i*f-n*l*f)*A,t[4]=y*A,t[5]=(h*p*s-g*d*s+g*i*f-e*p*f-h*i*m+e*d*m)*A,t[6]=(g*l*s-o*p*s-g*i*c+e*p*c+o*i*m-e*l*m)*A,t[7]=(o*d*s-h*l*s+h*i*c-e*d*c-o*i*f+e*l*f)*A,t[8]=b*A,t[9]=(g*u*s-h*v*s-g*n*f+e*v*f+h*n*m-e*u*m)*A,t[10]=(o*v*s-g*a*s+g*n*c-e*v*c-o*n*m+e*a*m)*A,t[11]=(h*a*s-o*u*s-h*n*c+e*u*c+o*n*f-e*a*f)*A,t[12]=R*A,t[13]=(h*v*i-g*u*i+g*n*d-e*v*d-h*n*p+e*u*p)*A,t[14]=(g*a*i-o*v*i-g*n*l+e*v*l+o*n*p-e*a*p)*A,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*d+e*a*d)*A,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,d=s*c,f=s*h,g=s*u,v=o*h,p=o*u,m=a*u,x=l*c,y=l*h,b=l*u,R=n.x,T=n.y,A=n.z;return i[0]=(1-(v+m))*R,i[1]=(f+b)*R,i[2]=(g-y)*R,i[3]=0,i[4]=(f-b)*T,i[5]=(1-(d+m))*T,i[6]=(p+x)*T,i[7]=0,i[8]=(g+y)*A,i[9]=(p-x)*A,i[10]=(1-(d+v))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=Ci.set(i[0],i[1],i[2]).length();const o=Ci.set(i[4],i[5],i[6]).length(),a=Ci.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],tn.copy(this);const c=1/s,h=1/o,u=1/a;return tn.elements[0]*=c,tn.elements[1]*=c,tn.elements[2]*=c,tn.elements[4]*=h,tn.elements[5]*=h,tn.elements[6]*=h,tn.elements[8]*=u,tn.elements[9]*=u,tn.elements[10]*=u,e.setFromRotationMatrix(tn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=Dn){const l=this.elements,c=2*s/(e-t),h=2*s/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i);let f,g;if(a===Dn)f=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Hr)f=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=Dn){const l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(o-s),d=(e+t)*c,f=(n+i)*h;let g,v;if(a===Dn)g=(o+s)*u,v=-2*u;else if(a===Hr)g=s*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ci=new N,tn=new ne,Bu=new N(0,0,0),zu=new N(1,1,1),Gn=new N,Js=new N,Ge=new N,Fl=new ne,Bl=new Bs;class Xe{constructor(t=0,e=0,n=0,i=Xe.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Re(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Re(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Fl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bl.setFromEuler(this),this.setFromQuaternion(Bl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Xe.DEFAULT_ORDER="XYZ";class Pa{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ku=0;const zl=new N,Ri=new Bs,Mn=new ne,Qs=new N,hs=new N,Gu=new N,Vu=new Bs,kl=new N(1,0,0),Gl=new N(0,1,0),Vl=new N(0,0,1),Hl={type:"added"},Hu={type:"removed"},Pi={type:"childadded",child:null},To={type:"childremoved",child:null};class pe extends rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=Un(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=pe.DEFAULT_UP.clone();const t=new N,e=new Xe,n=new Bs,i=new N(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ne},normalMatrix:{value:new Wt}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=pe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ri.setFromAxisAngle(t,e),this.quaternion.multiply(Ri),this}rotateOnWorldAxis(t,e){return Ri.setFromAxisAngle(t,e),this.quaternion.premultiply(Ri),this}rotateX(t){return this.rotateOnAxis(kl,t)}rotateY(t){return this.rotateOnAxis(Gl,t)}rotateZ(t){return this.rotateOnAxis(Vl,t)}translateOnAxis(t,e){return zl.copy(t).applyQuaternion(this.quaternion),this.position.add(zl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(kl,t)}translateY(t){return this.translateOnAxis(Gl,t)}translateZ(t){return this.translateOnAxis(Vl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qs.copy(t):Qs.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mn.lookAt(hs,Qs,this.up):Mn.lookAt(Qs,hs,this.up),this.quaternion.setFromRotationMatrix(Mn),i&&(Mn.extractRotation(i.matrixWorld),Ri.setFromRotationMatrix(Mn),this.quaternion.premultiply(Ri.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hl),Pi.child=t,this.dispatchEvent(Pi),Pi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hu),To.child=t,this.dispatchEvent(To),To.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hl),Pi.child=t,this.dispatchEvent(Pi),Pi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,t,Gu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,Vu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++){const s=e[n];(s.matrixWorldAutoUpdate===!0||t===!0)&&s.updateMatrixWorld(t)}}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++){const a=i[s];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}pe.DEFAULT_UP=new N(0,1,0);pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const en=new N,wn=new N,Ao=new N,En=new N,Li=new N,Ii=new N,Wl=new N,Co=new N,Ro=new N,Po=new N;class rn{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),en.subVectors(t,e),i.cross(en);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){en.subVectors(i,e),wn.subVectors(n,e),Ao.subVectors(t,e);const o=en.dot(en),a=en.dot(wn),l=en.dot(Ao),c=wn.dot(wn),h=wn.dot(Ao),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,En)===null?!1:En.x>=0&&En.y>=0&&En.x+En.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,En)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,En.x),l.addScaledVector(o,En.y),l.addScaledVector(a,En.z),l)}static isFrontFacing(t,e,n,i){return en.subVectors(n,e),wn.subVectors(t,e),en.cross(wn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return en.subVectors(this.c,this.b),wn.subVectors(this.a,this.b),en.cross(wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return rn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return rn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return rn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return rn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return rn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let o,a;Li.subVectors(i,n),Ii.subVectors(s,n),Co.subVectors(t,n);const l=Li.dot(Co),c=Ii.dot(Co);if(l<=0&&c<=0)return e.copy(n);Ro.subVectors(t,i);const h=Li.dot(Ro),u=Ii.dot(Ro);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Li,o);Po.subVectors(t,s);const f=Li.dot(Po),g=Ii.dot(Po);if(g>=0&&f<=g)return e.copy(s);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Ii,a);const p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return Wl.subVectors(s,i),a=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(Wl,a);const m=1/(p+v+d);return o=v*m,a=d*m,e.copy(n).addScaledVector(Li,o).addScaledVector(Ii,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Th={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},tr={h:0,s:0,l:0};function Lo(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class It{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ee.workingColorSpace){if(t=Cu(t,1),e=Re(e,0,1),n=Re(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Lo(o,s,t+1/3),this.g=Lo(o,s,t),this.b=Lo(o,s,t-1/3)}return ee.toWorkingColorSpace(this,i),this}setStyle(t,e=pn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pn){const n=Th[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ji(t.r),this.g=Ji(t.g),this.b=Ji(t.b),this}copyLinearToSRGB(t){return this.r=yo(t.r),this.g=yo(t.g),this.b=yo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pn){return ee.fromWorkingColorSpace(Ce.copy(this),t),Math.round(Re(Ce.r*255,0,255))*65536+Math.round(Re(Ce.g*255,0,255))*256+Math.round(Re(Ce.b*255,0,255))}getHexString(t=pn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.fromWorkingColorSpace(Ce.copy(this),e);const n=Ce.r,i=Ce.g,s=Ce.b,o=Math.max(n,i,s),a=Math.min(n,i,s);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.fromWorkingColorSpace(Ce.copy(this),e),t.r=Ce.r,t.g=Ce.g,t.b=Ce.b,t}getStyle(t=pn){ee.fromWorkingColorSpace(Ce.copy(this),t);const e=Ce.r,n=Ce.g,i=Ce.b;return t!==pn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Vn),this.setHSL(Vn.h+t,Vn.s+e,Vn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Vn),t.getHSL(tr);const n=go(Vn.h,tr.h,e),i=go(Vn.s,tr.s,e),s=go(Vn.l,tr.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ce=new It;It.NAMES=Th;let Wu=0,ti=class extends rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=Un(),this.name="",this.type="Material",this.blending=Ki,this.side=Kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=la,this.blendDst=ca,this.blendEquation=pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ll,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mi,this.stencilZFail=Mi,this.stencilZPass=Mi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ki&&(n.blending=this.blending),this.side!==Kn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==la&&(n.blendSrc=this.blendSrc),this.blendDst!==ca&&(n.blendDst=this.blendDst),this.blendEquation!==pi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Br&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ll&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Mi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Mi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Mi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(e){const s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};class Nn extends ti{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xe,this.combine=uh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const me=new N,er=new ot;class Le{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=pa,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return Ra("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)er.fromBufferAttribute(this,e),er.applyMatrix3(t),this.setXY(e,er.x,er.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyMatrix3(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyMatrix4(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyNormalMatrix(t),this.setXYZ(e,me.x,me.y,me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.transformDirection(t),this.setXYZ(e,me.x,me.y,me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=gn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=re(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=gn(e,this.array)),e}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=gn(e,this.array)),e}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=gn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=gn(e,this.array)),e}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array),i=re(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array),i=re(i,this.array),s=re(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==pa&&(t.usage=this.usage),t}}class Ah extends Le{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Ch extends Le{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class le extends Le{constructor(t,e,n){super(new Float32Array(t),e,n)}}let qu=0;const Ke=new ne,Io=new pe,Di=new N,Ve=new bi,ds=new bi,Ee=new N;class Se extends rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=Un(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mh(t)?Ch:Ah)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Wt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ke.makeRotationFromQuaternion(t),this.applyMatrix4(Ke),this}rotateX(t){return Ke.makeRotationX(t),this.applyMatrix4(Ke),this}rotateY(t){return Ke.makeRotationY(t),this.applyMatrix4(Ke),this}rotateZ(t){return Ke.makeRotationZ(t),this.applyMatrix4(Ke),this}translate(t,e,n){return Ke.makeTranslation(t,e,n),this.applyMatrix4(Ke),this}scale(t,e,n){return Ke.makeScale(t,e,n),this.applyMatrix4(Ke),this}lookAt(t){return Io.lookAt(t),Io.updateMatrix(),this.applyMatrix4(Io.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Di).negate(),this.translate(Di.x,Di.y,Di.z),this}setFromPoints(t){const e=[];for(let n=0,i=t.length;n<i;n++){const s=t[n];e.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new le(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];Ve.setFromBufferAttribute(s),this.morphTargetsRelative?(Ee.addVectors(this.boundingBox.min,Ve.min),this.boundingBox.expandByPoint(Ee),Ee.addVectors(this.boundingBox.max,Ve.max),this.boundingBox.expandByPoint(Ee)):(this.boundingBox.expandByPoint(Ve.min),this.boundingBox.expandByPoint(Ve.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const n=this.boundingSphere.center;if(Ve.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];ds.setFromBufferAttribute(a),this.morphTargetsRelative?(Ee.addVectors(Ve.min,ds.min),Ve.expandByPoint(Ee),Ee.addVectors(Ve.max,ds.max),Ve.expandByPoint(Ee)):(Ve.expandByPoint(ds.min),Ve.expandByPoint(ds.max))}Ve.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Ee.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Ee));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ee.fromBufferAttribute(a,c),l&&(Di.fromBufferAttribute(t,c),Ee.add(Di)),i=Math.max(i,n.distanceToSquared(Ee))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Le(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new N,l[I]=new N;const c=new N,h=new N,u=new N,d=new ot,f=new ot,g=new ot,v=new N,p=new N;function m(I,w,_){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,_),d.fromBufferAttribute(s,I),f.fromBufferAttribute(s,w),g.fromBufferAttribute(s,_),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(C),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(C),a[I].add(v),a[w].add(v),a[_].add(v),l[I].add(p),l[w].add(p),l[_].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let I=0,w=x.length;I<w;++I){const _=x[I],C=_.start,k=_.count;for(let L=C,F=C+k;L<F;L+=3)m(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const y=new N,b=new N,R=new N,T=new N;function A(I){R.fromBufferAttribute(i,I),T.copy(R);const w=a[I];y.copy(w),y.sub(R.multiplyScalar(R.dot(w))).normalize(),b.crossVectors(T,w);const C=b.dot(l[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,C)}for(let I=0,w=x.length;I<w;++I){const _=x[I],C=_.start,k=_.count;for(let L=C,F=C+k;L<F;L+=3)A(t.getX(L+0)),A(t.getX(L+1)),A(t.getX(L+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Le(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new N,s=new N,o=new N,a=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),v=t.getX(d+1),p=t.getX(d+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),o.fromBufferAttribute(e,p),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ee.fromBufferAttribute(t,e),Ee.normalize(),t.setXYZ(e,Ee.x,Ee.y,Ee.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new Le(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Se,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ql=new ne,ri=new Jr,nr=new Si,Xl=new N,Ni=new N,Ui=new N,Oi=new N,Do=new N,ir=new N,sr=new ot,rr=new ot,or=new ot,$l=new N,Yl=new N,jl=new N,ar=new N,lr=new N;class Yt extends pe{constructor(t=new Se,e=new Nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(s&&a){ir.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],u=s[l];h!==0&&(Do.fromBufferAttribute(u,t),o?ir.addScaledVector(Do,h):ir.addScaledVector(Do.sub(e),h))}e.add(ir)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),nr.copy(n.boundingSphere),nr.applyMatrix4(s),ri.copy(t.ray).recast(t.near),!(nr.containsPoint(ri.origin)===!1&&(ri.intersectSphere(nr,Xl)===null||ri.origin.distanceToSquared(Xl)>(t.far-t.near)**2))&&(ql.copy(s).invert(),ri.copy(t.ray).applyMatrix4(ql),!(n.boundingBox!==null&&ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ri)))}_computeIntersections(t,e,n){let i;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const p=d[g],m=o[p.materialIndex],x=Math.max(p.start,f.start),y=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let b=x,R=y;b<R;b+=3){const T=a.getX(b),A=a.getX(b+1),I=a.getX(b+2);i=cr(this,m,t,n,c,h,u,T,A,I),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const x=a.getX(p),y=a.getX(p+1),b=a.getX(p+2);i=cr(this,o,t,n,c,h,u,x,y,b),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const p=d[g],m=o[p.materialIndex],x=Math.max(p.start,f.start),y=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let b=x,R=y;b<R;b+=3){const T=b,A=b+1,I=b+2;i=cr(this,m,t,n,c,h,u,T,A,I),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const x=p,y=p+1,b=p+2;i=cr(this,o,t,n,c,h,u,x,y,b),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}}function Xu(r,t,e,n,i,s,o,a){let l;if(t.side===ze?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===Kn,a),l===null)return null;lr.copy(a),lr.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(lr);return c<e.near||c>e.far?null:{distance:c,point:lr.clone(),object:r}}function cr(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,Ni),r.getVertexPosition(l,Ui),r.getVertexPosition(c,Oi);const h=Xu(r,t,e,n,Ni,Ui,Oi,ar);if(h){i&&(sr.fromBufferAttribute(i,a),rr.fromBufferAttribute(i,l),or.fromBufferAttribute(i,c),h.uv=rn.getInterpolation(ar,Ni,Ui,Oi,sr,rr,or,new ot)),s&&(sr.fromBufferAttribute(s,a),rr.fromBufferAttribute(s,l),or.fromBufferAttribute(s,c),h.uv1=rn.getInterpolation(ar,Ni,Ui,Oi,sr,rr,or,new ot)),o&&($l.fromBufferAttribute(o,a),Yl.fromBufferAttribute(o,l),jl.fromBufferAttribute(o,c),h.normal=rn.getInterpolation(ar,Ni,Ui,Oi,$l,Yl,jl,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new N,materialIndex:0};rn.getNormal(Ni,Ui,Oi,u.normal),h.face=u}return h}class Fe extends Se{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(u,2));function g(v,p,m,x,y,b,R,T,A,I,w){const _=b/A,C=R/I,k=b/2,L=R/2,F=T/2,B=A+1,D=I+1;let $=0,V=0;const J=new N;for(let pt=0;pt<D;pt++){const dt=pt*C-L;for(let ct=0;ct<B;ct++){const Xt=ct*_-k;J[v]=Xt*x,J[p]=dt*y,J[m]=F,c.push(J.x,J.y,J.z),J[v]=0,J[p]=0,J[m]=T>0?1:-1,h.push(J.x,J.y,J.z),u.push(ct/A),u.push(1-pt/I),$+=1}}for(let pt=0;pt<I;pt++)for(let dt=0;dt<A;dt++){const ct=d+dt+B*pt,Xt=d+dt+B*(pt+1),Y=d+(dt+1)+B*(pt+1),st=d+(dt+1)+B*pt;l.push(ct,Xt,st),l.push(Xt,Y,st),V+=6}a.addGroup(f,V,w),f+=V,d+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fe(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ss(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ne(r){const t={};for(let e=0;e<r.length;e++){const n=ss(r[e]);for(const i in n)t[i]=n[i]}return t}function $u(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Rh(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}const Yu={clone:ss,merge:Ne};var ju=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ku=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class $e extends ti{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ju,this.fragmentShader=Ku,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ss(t.uniforms),this.uniformsGroups=$u(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Ph extends pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=Dn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Hn=new N,Kl=new ot,Zl=new ot;class Ze extends Ph{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ma*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(mo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ma*2*Math.atan(Math.tan(mo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Hn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hn.x,Hn.y).multiplyScalar(-t/Hn.z),Hn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hn.x,Hn.y).multiplyScalar(-t/Hn.z)}getViewSize(t,e){return this.getViewBounds(t,Kl,Zl),e.subVectors(Zl,Kl)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(mo*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Fi=-90,Bi=1;class Zu extends pe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ze(Fi,Bi,t,e);i.layers=this.layers,this.add(i);const s=new Ze(Fi,Bi,t,e);s.layers=this.layers,this.add(s);const o=new Ze(Fi,Bi,t,e);o.layers=this.layers,this.add(o);const a=new Ze(Fi,Bi,t,e);a.layers=this.layers,this.add(a);const l=new Ze(Fi,Bi,t,e);l.layers=this.layers,this.add(l);const c=new Ze(Fi,Bi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(const c of e)this.remove(c);if(t===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Lh extends Pe{constructor(t,e,n,i,s,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Qi,super(t,e,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ju extends Jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Lh(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:qe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Fe(5,5,5),s=new $e({name:"CubemapFromEquirect",uniforms:ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ze,blending:$n});s.uniforms.tEquirect.value=e;const o=new Yt(i,s),a=e.minFilter;return e.minFilter===yi&&(e.minFilter=qe),new Zu(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}}const No=new N,Qu=new N,tf=new Wt;class qn{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=No.subVectors(n,e).cross(Qu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(No),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||tf.getNormalMatrix(t),i=this.coplanarPoint(No).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const oi=new Si,hr=new N;class La{constructor(t=new qn,e=new qn,n=new qn,i=new qn,s=new qn,o=new qn){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Dn){const n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],v=i[10],p=i[11],m=i[12],x=i[13],y=i[14],b=i[15];if(n[0].setComponents(l-s,d-c,p-f,b-m).normalize(),n[1].setComponents(l+s,d+c,p+f,b+m).normalize(),n[2].setComponents(l+o,d+h,p+g,b+x).normalize(),n[3].setComponents(l-o,d-h,p-g,b-x).normalize(),n[4].setComponents(l-a,d-u,p-v,b-y).normalize(),e===Dn)n[5].setComponents(l+a,d+u,p+v,b+y).normalize();else if(e===Hr)n[5].setComponents(a,u,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),oi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),oi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(oi)}intersectsSprite(t){return oi.center.set(0,0,0),oi.radius=.7071067811865476,oi.applyMatrix4(t.matrixWorld),this.intersectsSphere(oi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(hr.x=i.normal.x>0?t.max.x:t.min.x,hr.y=i.normal.y>0?t.max.y:t.min.y,hr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(hr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Ih(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function ef(r){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l._updateRange,d=l.updateRanges;if(r.bindBuffer(c,a),u.count===-1&&d.length===0&&r.bufferSubData(c,0,h),d.length!==0){for(let f=0,g=d.length;f<g;f++){const v=d[f];r.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}u.count!==-1&&(r.bufferSubData(c,u.offset*h.BYTES_PER_ELEMENT,h,u.offset,u.count),u.count=-1),l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}class On extends Se{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],v=[],p=[];for(let m=0;m<h;m++){const x=m*d-o;for(let y=0;y<c;y++){const b=y*u-s;g.push(b,-x,0),v.push(0,0,1),p.push(y/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<a;x++){const y=x+c*m,b=x+c*(m+1),R=x+1+c*(m+1),T=x+1+c*m;f.push(y,b,T),f.push(b,R,T)}this.setIndex(f),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(v,3)),this.setAttribute("uv",new le(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new On(t.width,t.height,t.widthSegments,t.heightSegments)}}var nf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,rf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,of=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,af=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,hf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,df=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,uf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,ff=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,gf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,vf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,yf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,xf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_f=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ef=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( batchId );
	vColor.xyz *= batchingColor.xyz;
#endif`,Tf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Af=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Cf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Rf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,If=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Df="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nf=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Uf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Of=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ff=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Bf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,kf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,qf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$f=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,jf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Kf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,ep=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,np=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ip=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,sp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,op=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ap=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,up=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,xp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_p=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,bp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ep=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Tp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ap=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Ip=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Np=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Up=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Op=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return shadow;
	}
#endif`,zp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,kp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Gp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Vp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Wp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Xp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$p=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Zp=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,em=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const nm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,im=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,am=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,cm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,hm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,dm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,mm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,gm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,vm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ym=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_m=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,bm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Mm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,wm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Em=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Am=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Rm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Lm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Im=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Dm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Nm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Um=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ht={alphahash_fragment:nf,alphahash_pars_fragment:sf,alphamap_fragment:rf,alphamap_pars_fragment:of,alphatest_fragment:af,alphatest_pars_fragment:lf,aomap_fragment:cf,aomap_pars_fragment:hf,batching_pars_vertex:df,batching_vertex:uf,begin_vertex:ff,beginnormal_vertex:pf,bsdfs:mf,iridescence_fragment:gf,bumpmap_pars_fragment:vf,clipping_planes_fragment:yf,clipping_planes_pars_fragment:xf,clipping_planes_pars_vertex:_f,clipping_planes_vertex:bf,color_fragment:Sf,color_pars_fragment:Mf,color_pars_vertex:wf,color_vertex:Ef,common:Tf,cube_uv_reflection_fragment:Af,defaultnormal_vertex:Cf,displacementmap_pars_vertex:Rf,displacementmap_vertex:Pf,emissivemap_fragment:Lf,emissivemap_pars_fragment:If,colorspace_fragment:Df,colorspace_pars_fragment:Nf,envmap_fragment:Uf,envmap_common_pars_fragment:Of,envmap_pars_fragment:Ff,envmap_pars_vertex:Bf,envmap_physical_pars_fragment:jf,envmap_vertex:zf,fog_vertex:kf,fog_pars_vertex:Gf,fog_fragment:Vf,fog_pars_fragment:Hf,gradientmap_pars_fragment:Wf,lightmap_pars_fragment:qf,lights_lambert_fragment:Xf,lights_lambert_pars_fragment:$f,lights_pars_begin:Yf,lights_toon_fragment:Kf,lights_toon_pars_fragment:Zf,lights_phong_fragment:Jf,lights_phong_pars_fragment:Qf,lights_physical_fragment:tp,lights_physical_pars_fragment:ep,lights_fragment_begin:np,lights_fragment_maps:ip,lights_fragment_end:sp,logdepthbuf_fragment:rp,logdepthbuf_pars_fragment:op,logdepthbuf_pars_vertex:ap,logdepthbuf_vertex:lp,map_fragment:cp,map_pars_fragment:hp,map_particle_fragment:dp,map_particle_pars_fragment:up,metalnessmap_fragment:fp,metalnessmap_pars_fragment:pp,morphinstance_vertex:mp,morphcolor_vertex:gp,morphnormal_vertex:vp,morphtarget_pars_vertex:yp,morphtarget_vertex:xp,normal_fragment_begin:_p,normal_fragment_maps:bp,normal_pars_fragment:Sp,normal_pars_vertex:Mp,normal_vertex:wp,normalmap_pars_fragment:Ep,clearcoat_normal_fragment_begin:Tp,clearcoat_normal_fragment_maps:Ap,clearcoat_pars_fragment:Cp,iridescence_pars_fragment:Rp,opaque_fragment:Pp,packing:Lp,premultiplied_alpha_fragment:Ip,project_vertex:Dp,dithering_fragment:Np,dithering_pars_fragment:Up,roughnessmap_fragment:Op,roughnessmap_pars_fragment:Fp,shadowmap_pars_fragment:Bp,shadowmap_pars_vertex:zp,shadowmap_vertex:kp,shadowmask_pars_fragment:Gp,skinbase_vertex:Vp,skinning_pars_vertex:Hp,skinning_vertex:Wp,skinnormal_vertex:qp,specularmap_fragment:Xp,specularmap_pars_fragment:$p,tonemapping_fragment:Yp,tonemapping_pars_fragment:jp,transmission_fragment:Kp,transmission_pars_fragment:Zp,uv_pars_fragment:Jp,uv_pars_vertex:Qp,uv_vertex:tm,worldpos_vertex:em,background_vert:nm,background_frag:im,backgroundCube_vert:sm,backgroundCube_frag:rm,cube_vert:om,cube_frag:am,depth_vert:lm,depth_frag:cm,distanceRGBA_vert:hm,distanceRGBA_frag:dm,equirect_vert:um,equirect_frag:fm,linedashed_vert:pm,linedashed_frag:mm,meshbasic_vert:gm,meshbasic_frag:vm,meshlambert_vert:ym,meshlambert_frag:xm,meshmatcap_vert:_m,meshmatcap_frag:bm,meshnormal_vert:Sm,meshnormal_frag:Mm,meshphong_vert:wm,meshphong_frag:Em,meshphysical_vert:Tm,meshphysical_frag:Am,meshtoon_vert:Cm,meshtoon_frag:Rm,points_vert:Pm,points_frag:Lm,shadow_vert:Im,shadow_frag:Dm,sprite_vert:Nm,sprite_frag:Um},gt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},mn={basic:{uniforms:Ne([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:Ne([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new It(0)}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:Ne([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:Ne([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:Ne([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new It(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:Ne([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:Ne([gt.points,gt.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:Ne([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:Ne([gt.common,gt.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:Ne([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:Ne([gt.sprite,gt.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distanceRGBA:{uniforms:Ne([gt.common,gt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distanceRGBA_vert,fragmentShader:Ht.distanceRGBA_frag},shadow:{uniforms:Ne([gt.lights,gt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};mn.physical={uniforms:Ne([mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};const dr={r:0,b:0,g:0},ai=new Xe,Om=new ne;function Fm(r,t,e,n,i,s,o){const a=new It(0);let l=s===!0?0:1,c,h,u=null,d=0,f=null;function g(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?e:t).get(y)),y}function v(x){let y=!1;const b=g(x);b===null?m(a,l):b&&b.isColor&&(m(b,1),y=!0);const R=r.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function p(x,y){const b=g(y);b&&(b.isCubeTexture||b.mapping===jr)?(h===void 0&&(h=new Yt(new Fe(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:ss(mn.backgroundCube.uniforms),vertexShader:mn.backgroundCube.vertexShader,fragmentShader:mn.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ai.copy(y.backgroundRotation),ai.x*=-1,ai.y*=-1,ai.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ai.y*=-1,ai.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Om.makeRotationFromEuler(ai)),h.material.toneMapped=ee.getTransfer(b.colorSpace)!==ae,(u!==b||d!==b.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=b,d=b.version,f=r.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Yt(new On(2,2),new $e({name:"BackgroundMaterial",uniforms:ss(mn.background.uniforms),vertexShader:mn.background.vertexShader,fragmentShader:mn.background.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ee.getTransfer(b.colorSpace)!==ae,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=b,d=b.version,f=r.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function m(x,y){x.getRGB(dr,Rh(r)),n.buffers.color.setClear(dr.r,dr.g,dr.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),l=y,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,m(a,l)},render:v,addToRenderList:p}}function Bm(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,o=!1;function a(_,C,k,L,F){let B=!1;const D=u(L,k,C);s!==D&&(s=D,c(s.object)),B=f(_,L,k,F),B&&g(_,L,k,F),F!==null&&t.update(F,r.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,b(_,C,k,L),F!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return r.createVertexArray()}function c(_){return r.bindVertexArray(_)}function h(_){return r.deleteVertexArray(_)}function u(_,C,k){const L=k.wireframe===!0;let F=n[_.id];F===void 0&&(F={},n[_.id]=F);let B=F[C.id];B===void 0&&(B={},F[C.id]=B);let D=B[L];return D===void 0&&(D=d(l()),B[L]=D),D}function d(_){const C=[],k=[],L=[];for(let F=0;F<e;F++)C[F]=0,k[F]=0,L[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:k,attributeDivisors:L,object:_,attributes:{},index:null}}function f(_,C,k,L){const F=s.attributes,B=C.attributes;let D=0;const $=k.getAttributes();for(const V in $)if($[V].location>=0){const pt=F[V];let dt=B[V];if(dt===void 0&&(V==="instanceMatrix"&&_.instanceMatrix&&(dt=_.instanceMatrix),V==="instanceColor"&&_.instanceColor&&(dt=_.instanceColor)),pt===void 0||pt.attribute!==dt||dt&&pt.data!==dt.data)return!0;D++}return s.attributesNum!==D||s.index!==L}function g(_,C,k,L){const F={},B=C.attributes;let D=0;const $=k.getAttributes();for(const V in $)if($[V].location>=0){let pt=B[V];pt===void 0&&(V==="instanceMatrix"&&_.instanceMatrix&&(pt=_.instanceMatrix),V==="instanceColor"&&_.instanceColor&&(pt=_.instanceColor));const dt={};dt.attribute=pt,pt&&pt.data&&(dt.data=pt.data),F[V]=dt,D++}s.attributes=F,s.attributesNum=D,s.index=L}function v(){const _=s.newAttributes;for(let C=0,k=_.length;C<k;C++)_[C]=0}function p(_){m(_,0)}function m(_,C){const k=s.newAttributes,L=s.enabledAttributes,F=s.attributeDivisors;k[_]=1,L[_]===0&&(r.enableVertexAttribArray(_),L[_]=1),F[_]!==C&&(r.vertexAttribDivisor(_,C),F[_]=C)}function x(){const _=s.newAttributes,C=s.enabledAttributes;for(let k=0,L=C.length;k<L;k++)C[k]!==_[k]&&(r.disableVertexAttribArray(k),C[k]=0)}function y(_,C,k,L,F,B,D){D===!0?r.vertexAttribIPointer(_,C,k,F,B):r.vertexAttribPointer(_,C,k,L,F,B)}function b(_,C,k,L){v();const F=L.attributes,B=k.getAttributes(),D=C.defaultAttributeValues;for(const $ in B){const V=B[$];if(V.location>=0){let J=F[$];if(J===void 0&&($==="instanceMatrix"&&_.instanceMatrix&&(J=_.instanceMatrix),$==="instanceColor"&&_.instanceColor&&(J=_.instanceColor)),J!==void 0){const pt=J.normalized,dt=J.itemSize,ct=t.get(J);if(ct===void 0)continue;const Xt=ct.buffer,Y=ct.type,st=ct.bytesPerElement,_t=Y===r.INT||Y===r.UNSIGNED_INT||J.gpuType===ph;if(J.isInterleavedBufferAttribute){const ht=J.data,zt=ht.stride,kt=J.offset;if(ht.isInstancedInterleavedBuffer){for(let Ft=0;Ft<V.locationSize;Ft++)m(V.location+Ft,ht.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Ft=0;Ft<V.locationSize;Ft++)p(V.location+Ft);r.bindBuffer(r.ARRAY_BUFFER,Xt);for(let Ft=0;Ft<V.locationSize;Ft++)y(V.location+Ft,dt/V.locationSize,Y,pt,zt*st,(kt+dt/V.locationSize*Ft)*st,_t)}else{if(J.isInstancedBufferAttribute){for(let ht=0;ht<V.locationSize;ht++)m(V.location+ht,J.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ht=0;ht<V.locationSize;ht++)p(V.location+ht);r.bindBuffer(r.ARRAY_BUFFER,Xt);for(let ht=0;ht<V.locationSize;ht++)y(V.location+ht,dt/V.locationSize,Y,pt,dt*st,dt/V.locationSize*ht*st,_t)}}else if(D!==void 0){const pt=D[$];if(pt!==void 0)switch(pt.length){case 2:r.vertexAttrib2fv(V.location,pt);break;case 3:r.vertexAttrib3fv(V.location,pt);break;case 4:r.vertexAttrib4fv(V.location,pt);break;default:r.vertexAttrib1fv(V.location,pt)}}}}x()}function R(){I();for(const _ in n){const C=n[_];for(const k in C){const L=C[k];for(const F in L)h(L[F].object),delete L[F];delete C[k]}delete n[_]}}function T(_){if(n[_.id]===void 0)return;const C=n[_.id];for(const k in C){const L=C[k];for(const F in L)h(L[F].object),delete L[F];delete C[k]}delete n[_.id]}function A(_){for(const C in n){const k=n[C];if(k[_.id]===void 0)continue;const L=k[_.id];for(const F in L)h(L[F].object),delete L[F];delete k[_.id]}}function I(){w(),o=!0,s!==i&&(s=i,c(s.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:I,resetDefaultState:w,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:p,disableUnusedAttributes:x}}function zm(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let f=0;f<u;f++)this.render(c[f],h[f]);else{d.multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v];for(let v=0;v<d.length;v++)e.update(g,n,d[v])}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function km(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==on&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const A=T===Kr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Zn&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==In&&!A)}function l(T){if(T==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),f=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_TEXTURE_SIZE),v=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),m=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),x=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),b=f>0,R=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,maxTextures:d,maxVertexTextures:f,maxTextureSize:g,maxCubemapSize:v,maxAttributes:p,maxVertexUniforms:m,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:b,maxSamples:R}}function Gm(r){const t=this;let e=null,n=0,i=!1,s=!1;const o=new qn,a=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,m=r.get(u);if(!i||g===null||g.length===0||s&&!p)s?h(null):c();else{const x=s?0:n,y=x*4;let b=m.clippingState||null;l.value=b,b=h(g,d,y,f);for(let R=0;R!==y;++R)b[R]=e[R];m.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const v=u!==null?u.length:0;let p=null;if(v!==0){if(p=l.value,g!==!0||p===null){const m=f+v*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,b=f;y!==v;++y,b+=4)o.copy(u[y]).applyMatrix4(x,a),o.normal.toArray(p,b),p[b+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function Vm(r){let t=new WeakMap;function e(o,a){return a===ha?o.mapping=Qi:a===da&&(o.mapping=ts),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ha||a===da)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Ju(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}class Ia extends Ph{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Yi=4,Jl=[.125,.215,.35,.446,.526,.582],mi=20,Uo=new Ia,Ql=new It;let Oo=null,Fo=0,Bo=0,zo=!1;const fi=(1+Math.sqrt(5))/2,zi=1/fi,tc=[new N(-fi,zi,0),new N(fi,zi,0),new N(-zi,0,fi),new N(zi,0,fi),new N(0,fi,-zi),new N(0,fi,zi),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)];class ec{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Oo=this._renderer.getRenderTarget(),Fo=this._renderer.getActiveCubeFace(),Bo=this._renderer.getActiveMipmapLevel(),zo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ic(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Oo,Fo,Bo),this._renderer.xr.enabled=zo,t.scissorTest=!1,ur(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Qi||t.mapping===ts?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Oo=this._renderer.getRenderTarget(),Fo=this._renderer.getActiveCubeFace(),Bo=this._renderer.getActiveMipmapLevel(),zo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:qe,minFilter:qe,generateMipmaps:!1,type:Kr,format:on,colorSpace:Qn,depthBuffer:!1},i=nc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nc(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Hm(s)),this._blurMaterial=Wm(s,t,e)}return i}_compileMaterial(t){const e=new Yt(this._lodPlanes[0],t);this._renderer.compile(e,Uo)}_sceneToCubeUV(t,e,n,i){const a=new Ze(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Ql),h.toneMapping=Yn,h.autoClear=!1;const f=new Nn({name:"PMREM.Background",side:ze,depthWrite:!1,depthTest:!1}),g=new Yt(new Fe,f);let v=!1;const p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,v=!0):(f.color.copy(Ql),v=!0);for(let m=0;m<6;m++){const x=m%3;x===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):x===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));const y=this._cubeSize;ur(i,x*y,m>2?y:0,y,y),h.setRenderTarget(i),v&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Qi||t.mapping===ts;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=sc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ic());const s=i?this._cubemapMaterial:this._equirectMaterial,o=new Yt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;ur(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Uo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=tc[(i-s-1)%tc.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Yt(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*mi-1),v=s/g,p=isFinite(s)?1+Math.floor(h*v):mi;p>mi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${mi}`);const m=[];let x=0;for(let A=0;A<mi;++A){const I=A/v,w=Math.exp(-I*I/2);m.push(w),A===0?x+=w:A<p&&(x+=2*w)}for(let A=0;A<m.length;A++)m[A]=m[A]/x;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;const b=this._sizeLods[i],R=3*b*(i>y-Yi?i-y+Yi:0),T=4*(this._cubeSize-b);ur(e,R,T,3*b,2*b),l.setRenderTarget(e),l.render(u,Uo)}}function Hm(r){const t=[],e=[],n=[];let i=r;const s=r-Yi+1+Jl.length;for(let o=0;o<s;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>r-Yi?l=Jl[o-r+Yi-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,p=2,m=1,x=new Float32Array(v*g*f),y=new Float32Array(p*g*f),b=new Float32Array(m*g*f);for(let T=0;T<f;T++){const A=T%3*2/3-1,I=T>2?0:-1,w=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];x.set(w,v*g*T),y.set(d,p*g*T);const _=[T,T,T,T,T,T];b.set(_,m*g*T)}const R=new Se;R.setAttribute("position",new Le(x,v)),R.setAttribute("uv",new Le(y,p)),R.setAttribute("faceIndex",new Le(b,m)),t.push(R),i>Yi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function nc(r,t,e){const n=new Jn(r,t,e);return n.texture.mapping=jr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ur(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function Wm(r,t,e){const n=new Float32Array(mi),i=new N(0,1,0);return new $e({name:"SphericalGaussianBlur",defines:{n:mi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Da(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function ic(){return new $e({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Da(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function sc(){return new $e({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Da(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Da(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function qm(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===ha||l===da,h=l===Qi||l===ts;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new ec(r)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new ec(r)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Xm(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Ra("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function $m(r,t,e,n){const i={},s=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const v=d.morphAttributes[g];for(let p=0,m=v.length;p<m;p++)t.remove(v[p])}d.removeEventListener("dispose",o),delete i[d.id];const f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const g in d)t.update(d[g],r.ARRAY_BUFFER);const f=u.morphAttributes;for(const g in f){const v=f[g];for(let p=0,m=v.length;p<m;p++)t.update(v[p],r.ARRAY_BUFFER)}}function c(u){const d=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const x=f.array;v=f.version;for(let y=0,b=x.length;y<b;y+=3){const R=x[y+0],T=x[y+1],A=x[y+2];d.push(R,T,T,A,A,R)}}else if(g!==void 0){const x=g.array;v=g.version;for(let y=0,b=x.length/3-1;y<b;y+=3){const R=y+0,T=y+1,A=y+2;d.push(R,T,T,A,A,R)}}else return;const p=new(Mh(d)?Ch:Ah)(d,1);p.version=v;const m=s.get(u);m&&t.remove(m),s.set(u,p)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Ym(r,t,e){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){r.drawElements(n,f,s,d*o),e.update(f,n,1)}function c(d,f,g){g!==0&&(r.drawElementsInstanced(n,f,s,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;const v=t.get("WEBGL_multi_draw");if(v===null)for(let p=0;p<g;p++)this.render(d[p]/o,f[p]);else{v.multiDrawElementsWEBGL(n,f,0,s,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];e.update(p,n,1)}}function u(d,f,g,v){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)c(d[m]/o,f[m],v[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,v,0,g);let m=0;for(let x=0;x<g;x++)m+=f[x];for(let x=0;x<v.length;x++)e.update(m,n,v[x])}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function jm(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Km(r,t,e){const n=new WeakMap,i=new Te;function s(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let _=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",_)};var f=_;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let b=0;g===!0&&(b=1),v===!0&&(b=2),p===!0&&(b=3);let R=a.attributes.position.count*b,T=1;R>t.maxTextureSize&&(T=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const A=new Float32Array(R*T*4*u),I=new Eh(A,R,T,u);I.type=In,I.needsUpdate=!0;const w=b*4;for(let C=0;C<u;C++){const k=m[C],L=x[C],F=y[C],B=R*T*4*C;for(let D=0;D<k.count;D++){const $=D*w;g===!0&&(i.fromBufferAttribute(k,D),A[B+$+0]=i.x,A[B+$+1]=i.y,A[B+$+2]=i.z,A[B+$+3]=0),v===!0&&(i.fromBufferAttribute(L,D),A[B+$+4]=i.x,A[B+$+5]=i.y,A[B+$+6]=i.z,A[B+$+7]=0),p===!0&&(i.fromBufferAttribute(F,D),A[B+$+8]=i.x,A[B+$+9]=i.y,A[B+$+10]=i.z,A[B+$+11]=F.itemSize===4?i.w:1)}}d={count:u,texture:I,size:new ot(R,T)},n.set(a,d),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const v=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(r,"morphTargetBaseInfluence",v),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function Zm(r,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}class Dh extends Pe{constructor(t,e,n,i,s,o,a,l,c,h=Zi){if(h!==Zi&&h!==is)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Zi&&(n=es),n===void 0&&h===is&&(n=ns),super(null,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Be,this.minFilter=l!==void 0?l:Be,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Nh=new Pe,Uh=new Dh(1,1);Uh.compareFunction=Sh;const Oh=new Eh,Fh=new Ou,Bh=new Lh,rc=[],oc=[],ac=new Float32Array(16),lc=new Float32Array(9),cc=new Float32Array(4);function os(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=rc[i];if(s===void 0&&(s=new Float32Array(i),rc[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function _e(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function be(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Qr(r,t){let e=oc[t];e===void 0&&(e=new Int32Array(t),oc[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function Jm(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Qm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;r.uniform2fv(this.addr,t),be(e,t)}}function tg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_e(e,t))return;r.uniform3fv(this.addr,t),be(e,t)}}function eg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;r.uniform4fv(this.addr,t),be(e,t)}}function ng(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),be(e,t)}else{if(_e(e,n))return;cc.set(n),r.uniformMatrix2fv(this.addr,!1,cc),be(e,n)}}function ig(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),be(e,t)}else{if(_e(e,n))return;lc.set(n),r.uniformMatrix3fv(this.addr,!1,lc),be(e,n)}}function sg(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),be(e,t)}else{if(_e(e,n))return;ac.set(n),r.uniformMatrix4fv(this.addr,!1,ac),be(e,n)}}function rg(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function og(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;r.uniform2iv(this.addr,t),be(e,t)}}function ag(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_e(e,t))return;r.uniform3iv(this.addr,t),be(e,t)}}function lg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;r.uniform4iv(this.addr,t),be(e,t)}}function cg(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function hg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;r.uniform2uiv(this.addr,t),be(e,t)}}function dg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_e(e,t))return;r.uniform3uiv(this.addr,t),be(e,t)}}function ug(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;r.uniform4uiv(this.addr,t),be(e,t)}}function fg(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);const s=this.type===r.SAMPLER_2D_SHADOW?Uh:Nh;e.setTexture2D(t||s,i)}function pg(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Fh,i)}function mg(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Bh,i)}function gg(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Oh,i)}function vg(r){switch(r){case 5126:return Jm;case 35664:return Qm;case 35665:return tg;case 35666:return eg;case 35674:return ng;case 35675:return ig;case 35676:return sg;case 5124:case 35670:return rg;case 35667:case 35671:return og;case 35668:case 35672:return ag;case 35669:case 35673:return lg;case 5125:return cg;case 36294:return hg;case 36295:return dg;case 36296:return ug;case 35678:case 36198:case 36298:case 36306:case 35682:return fg;case 35679:case 36299:case 36307:return pg;case 35680:case 36300:case 36308:case 36293:return mg;case 36289:case 36303:case 36311:case 36292:return gg}}function yg(r,t){r.uniform1fv(this.addr,t)}function xg(r,t){const e=os(t,this.size,2);r.uniform2fv(this.addr,e)}function _g(r,t){const e=os(t,this.size,3);r.uniform3fv(this.addr,e)}function bg(r,t){const e=os(t,this.size,4);r.uniform4fv(this.addr,e)}function Sg(r,t){const e=os(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Mg(r,t){const e=os(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function wg(r,t){const e=os(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Eg(r,t){r.uniform1iv(this.addr,t)}function Tg(r,t){r.uniform2iv(this.addr,t)}function Ag(r,t){r.uniform3iv(this.addr,t)}function Cg(r,t){r.uniform4iv(this.addr,t)}function Rg(r,t){r.uniform1uiv(this.addr,t)}function Pg(r,t){r.uniform2uiv(this.addr,t)}function Lg(r,t){r.uniform3uiv(this.addr,t)}function Ig(r,t){r.uniform4uiv(this.addr,t)}function Dg(r,t,e){const n=this.cache,i=t.length,s=Qr(e,i);_e(n,s)||(r.uniform1iv(this.addr,s),be(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Nh,s[o])}function Ng(r,t,e){const n=this.cache,i=t.length,s=Qr(e,i);_e(n,s)||(r.uniform1iv(this.addr,s),be(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Fh,s[o])}function Ug(r,t,e){const n=this.cache,i=t.length,s=Qr(e,i);_e(n,s)||(r.uniform1iv(this.addr,s),be(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Bh,s[o])}function Og(r,t,e){const n=this.cache,i=t.length,s=Qr(e,i);_e(n,s)||(r.uniform1iv(this.addr,s),be(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Oh,s[o])}function Fg(r){switch(r){case 5126:return yg;case 35664:return xg;case 35665:return _g;case 35666:return bg;case 35674:return Sg;case 35675:return Mg;case 35676:return wg;case 5124:case 35670:return Eg;case 35667:case 35671:return Tg;case 35668:case 35672:return Ag;case 35669:case 35673:return Cg;case 5125:return Rg;case 36294:return Pg;case 36295:return Lg;case 36296:return Ig;case 35678:case 36198:case 36298:case 36306:case 35682:return Dg;case 35679:case 36299:case 36307:return Ng;case 35680:case 36300:case 36308:case 36293:return Ug;case 36289:case 36303:case 36311:case 36292:return Og}}class Bg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=vg(e.type)}}class zg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Fg(e.type)}}class kg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const a=i[s];a.setValue(t,e[a.id],n)}}}const ko=/(\w+)(\])?(\[|\.)?/g;function hc(r,t){r.seq.push(t),r.map[t.id]=t}function Gg(r,t,e){const n=r.name,i=n.length;for(ko.lastIndex=0;;){const s=ko.exec(n),o=ko.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){hc(e,c===void 0?new Bg(a,r,t):new zg(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new kg(a),hc(e,u)),e=u}}}class Ir{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);Gg(s,o,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function dc(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const Vg=37297;let Hg=0;function Wg(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function qg(r){const t=ee.getPrimaries(ee.workingColorSpace),e=ee.getPrimaries(r);let n;switch(t===e?n="":t===Vr&&e===Gr?n="LinearDisplayP3ToLinearSRGB":t===Gr&&e===Vr&&(n="LinearSRGBToLinearDisplayP3"),r){case Qn:case Zr:return[n,"LinearTransferOETF"];case pn:case Ca:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",r),[n,"LinearTransferOETF"]}}function uc(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+Wg(r.getShaderSource(t),o)}else return i}function Xg(r,t){const e=qg(t);return`vec4 ${r}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function $g(r,t){let e;switch(t){case tu:e="Linear";break;case eu:e="Reinhard";break;case nu:e="OptimizedCineon";break;case iu:e="ACESFilmic";break;case ru:e="AgX";break;case ou:e="Neutral";break;case su:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Yg(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ts).join(`
`)}function jg(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Kg(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Ts(r){return r!==""}function fc(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function pc(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Zg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ga(r){return r.replace(Zg,Qg)}const Jg=new Map;function Qg(r,t){let e=Ht[t];if(e===void 0){const n=Jg.get(t);if(n!==void 0)e=Ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ga(e)}const t0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mc(r){return r.replace(t0,e0)}function e0(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function gc(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function n0(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===dh?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Td?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Pn&&(t="SHADOWMAP_TYPE_VSM"),t}function i0(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Qi:case ts:t="ENVMAP_TYPE_CUBE";break;case jr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function s0(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case ts:t="ENVMAP_MODE_REFRACTION";break}return t}function r0(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case uh:t="ENVMAP_BLENDING_MULTIPLY";break;case Jd:t="ENVMAP_BLENDING_MIX";break;case Qd:t="ENVMAP_BLENDING_ADD";break}return t}function o0(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function a0(r,t,e,n){const i=r.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=n0(e),c=i0(e),h=s0(e),u=r0(e),d=o0(e),f=Yg(e),g=jg(s),v=i.createProgram();let p,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ts).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ts).join(`
`),m.length>0&&(m+=`
`)):(p=[gc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ts).join(`
`),m=[gc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yn?"#define TONE_MAPPING":"",e.toneMapping!==Yn?Ht.tonemapping_pars_fragment:"",e.toneMapping!==Yn?$g("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,Xg("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ts).join(`
`)),o=ga(o),o=fc(o,e),o=pc(o,e),a=ga(a),a=fc(a,e),a=pc(a,e),o=mc(o),a=mc(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Il?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Il?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=x+p+o,b=x+m+a,R=dc(i,i.VERTEX_SHADER,y),T=dc(i,i.FRAGMENT_SHADER,b);i.attachShader(v,R),i.attachShader(v,T),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function A(C){if(r.debug.checkShaderErrors){const k=i.getProgramInfoLog(v).trim(),L=i.getShaderInfoLog(R).trim(),F=i.getShaderInfoLog(T).trim();let B=!0,D=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(B=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,v,R,T);else{const $=uc(i,R,"vertex"),V=uc(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+k+`
`+$+`
`+V)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(L===""||F==="")&&(D=!1);D&&(C.diagnostics={runnable:B,programLog:k,vertexShader:{log:L,prefix:p},fragmentShader:{log:F,prefix:m}})}i.deleteShader(R),i.deleteShader(T),I=new Ir(i,v),w=Kg(i,v)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=i.getProgramParameter(v,Vg)),_},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Hg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=T,this}let l0=0;class c0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new h0(t),e.set(t,n)),n}}class h0{constructor(t){this.id=l0++,this.code=t,this.usedTimes=0}}function d0(r,t,e,n,i,s,o){const a=new Pa,l=new c0,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function p(w,_,C,k,L){const F=k.fog,B=L.geometry,D=w.isMeshStandardMaterial?k.environment:null,$=(w.isMeshStandardMaterial?e:t).get(w.envMap||D),V=$&&$.mapping===jr?$.image.height:null,J=g[w.type];w.precision!==null&&(f=i.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const pt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,dt=pt!==void 0?pt.length:0;let ct=0;B.morphAttributes.position!==void 0&&(ct=1),B.morphAttributes.normal!==void 0&&(ct=2),B.morphAttributes.color!==void 0&&(ct=3);let Xt,Y,st,_t;if(J){const ie=mn[J];Xt=ie.vertexShader,Y=ie.fragmentShader}else Xt=w.vertexShader,Y=w.fragmentShader,l.update(w),st=l.getVertexShaderID(w),_t=l.getFragmentShaderID(w);const ht=r.getRenderTarget(),zt=L.isInstancedMesh===!0,kt=L.isBatchedMesh===!0,Ft=!!w.map,U=!!w.matcap,K=!!$,et=!!w.aoMap,at=!!w.lightMap,it=!!w.bumpMap,rt=!!w.normalMap,bt=!!w.displacementMap,yt=!!w.emissiveMap,Bt=!!w.metalnessMap,P=!!w.roughnessMap,M=w.anisotropy>0,X=w.clearcoat>0,tt=w.dispersion>0,Q=w.iridescence>0,nt=w.sheen>0,Rt=w.transmission>0,mt=M&&!!w.anisotropyMap,vt=X&&!!w.clearcoatMap,Gt=X&&!!w.clearcoatNormalMap,lt=X&&!!w.clearcoatRoughnessMap,At=Q&&!!w.iridescenceMap,$t=Q&&!!w.iridescenceThicknessMap,Ut=nt&&!!w.sheenColorMap,xt=nt&&!!w.sheenRoughnessMap,qt=!!w.specularMap,jt=!!w.specularColorMap,ue=!!w.specularIntensityMap,O=Rt&&!!w.transmissionMap,St=Rt&&!!w.thicknessMap,j=!!w.gradientMap,Z=!!w.alphaMap,ft=w.alphaTest>0,Ot=!!w.alphaHash,Zt=!!w.extensions;let fe=Yn;w.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(fe=r.toneMapping);const Me={shaderID:J,shaderType:w.type,shaderName:w.name,vertexShader:Xt,fragmentShader:Y,defines:w.defines,customVertexShaderID:st,customFragmentShaderID:_t,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:kt,batchingColor:kt&&L._colorsTexture!==null,instancing:zt,instancingColor:zt&&L.instanceColor!==null,instancingMorph:zt&&L.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ht===null?r.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:Qn,alphaToCoverage:!!w.alphaToCoverage,map:Ft,matcap:U,envMap:K,envMapMode:K&&$.mapping,envMapCubeUVHeight:V,aoMap:et,lightMap:at,bumpMap:it,normalMap:rt,displacementMap:d&&bt,emissiveMap:yt,normalMapObjectSpace:rt&&w.normalMapType===xu,normalMapTangentSpace:rt&&w.normalMapType===bh,metalnessMap:Bt,roughnessMap:P,anisotropy:M,anisotropyMap:mt,clearcoat:X,clearcoatMap:vt,clearcoatNormalMap:Gt,clearcoatRoughnessMap:lt,dispersion:tt,iridescence:Q,iridescenceMap:At,iridescenceThicknessMap:$t,sheen:nt,sheenColorMap:Ut,sheenRoughnessMap:xt,specularMap:qt,specularColorMap:jt,specularIntensityMap:ue,transmission:Rt,transmissionMap:O,thicknessMap:St,gradientMap:j,opaque:w.transparent===!1&&w.blending===Ki&&w.alphaToCoverage===!1,alphaMap:Z,alphaTest:ft,alphaHash:Ot,combine:w.combine,mapUv:Ft&&v(w.map.channel),aoMapUv:et&&v(w.aoMap.channel),lightMapUv:at&&v(w.lightMap.channel),bumpMapUv:it&&v(w.bumpMap.channel),normalMapUv:rt&&v(w.normalMap.channel),displacementMapUv:bt&&v(w.displacementMap.channel),emissiveMapUv:yt&&v(w.emissiveMap.channel),metalnessMapUv:Bt&&v(w.metalnessMap.channel),roughnessMapUv:P&&v(w.roughnessMap.channel),anisotropyMapUv:mt&&v(w.anisotropyMap.channel),clearcoatMapUv:vt&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:Gt&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:$t&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:xt&&v(w.sheenRoughnessMap.channel),specularMapUv:qt&&v(w.specularMap.channel),specularColorMapUv:jt&&v(w.specularColorMap.channel),specularIntensityMapUv:ue&&v(w.specularIntensityMap.channel),transmissionMapUv:O&&v(w.transmissionMap.channel),thicknessMapUv:St&&v(w.thicknessMap.channel),alphaMapUv:Z&&v(w.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(rt||M),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!B.attributes.uv&&(Ft||Z),fog:!!F,useFog:w.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:L.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:ct,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:r.shadowMap.enabled&&C.length>0,shadowMapType:r.shadowMap.type,toneMapping:fe,decodeVideoTexture:Ft&&w.map.isVideoTexture===!0&&ee.getTransfer(w.map.colorSpace)===ae,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===We,flipSided:w.side===ze,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Zt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:Zt&&w.extensions.multiDraw===!0&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Me.vertexUv1s=c.has(1),Me.vertexUv2s=c.has(2),Me.vertexUv3s=c.has(3),c.clear(),Me}function m(w){const _=[];if(w.shaderID?_.push(w.shaderID):(_.push(w.customVertexShaderID),_.push(w.customFragmentShaderID)),w.defines!==void 0)for(const C in w.defines)_.push(C),_.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(x(_,w),y(_,w),_.push(r.outputColorSpace)),_.push(w.customProgramCacheKey),_.join()}function x(w,_){w.push(_.precision),w.push(_.outputColorSpace),w.push(_.envMapMode),w.push(_.envMapCubeUVHeight),w.push(_.mapUv),w.push(_.alphaMapUv),w.push(_.lightMapUv),w.push(_.aoMapUv),w.push(_.bumpMapUv),w.push(_.normalMapUv),w.push(_.displacementMapUv),w.push(_.emissiveMapUv),w.push(_.metalnessMapUv),w.push(_.roughnessMapUv),w.push(_.anisotropyMapUv),w.push(_.clearcoatMapUv),w.push(_.clearcoatNormalMapUv),w.push(_.clearcoatRoughnessMapUv),w.push(_.iridescenceMapUv),w.push(_.iridescenceThicknessMapUv),w.push(_.sheenColorMapUv),w.push(_.sheenRoughnessMapUv),w.push(_.specularMapUv),w.push(_.specularColorMapUv),w.push(_.specularIntensityMapUv),w.push(_.transmissionMapUv),w.push(_.thicknessMapUv),w.push(_.combine),w.push(_.fogExp2),w.push(_.sizeAttenuation),w.push(_.morphTargetsCount),w.push(_.morphAttributeCount),w.push(_.numDirLights),w.push(_.numPointLights),w.push(_.numSpotLights),w.push(_.numSpotLightMaps),w.push(_.numHemiLights),w.push(_.numRectAreaLights),w.push(_.numDirLightShadows),w.push(_.numPointLightShadows),w.push(_.numSpotLightShadows),w.push(_.numSpotLightShadowsWithMaps),w.push(_.numLightProbes),w.push(_.shadowMapType),w.push(_.toneMapping),w.push(_.numClippingPlanes),w.push(_.numClipIntersection),w.push(_.depthPacking)}function y(w,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.skinning&&a.enable(4),_.morphTargets&&a.enable(5),_.morphNormals&&a.enable(6),_.morphColors&&a.enable(7),_.premultipliedAlpha&&a.enable(8),_.shadowMapEnabled&&a.enable(9),_.doubleSided&&a.enable(10),_.flipSided&&a.enable(11),_.useDepthPacking&&a.enable(12),_.dithering&&a.enable(13),_.transmission&&a.enable(14),_.sheen&&a.enable(15),_.opaque&&a.enable(16),_.pointsUvs&&a.enable(17),_.decodeVideoTexture&&a.enable(18),_.alphaToCoverage&&a.enable(19),w.push(a.mask)}function b(w){const _=g[w.type];let C;if(_){const k=mn[_];C=Yu.clone(k.uniforms)}else C=w.uniforms;return C}function R(w,_){let C;for(let k=0,L=h.length;k<L;k++){const F=h[k];if(F.cacheKey===_){C=F,++C.usedTimes;break}}return C===void 0&&(C=new a0(r,_,w,s),h.push(C)),C}function T(w){if(--w.usedTimes===0){const _=h.indexOf(w);h[_]=h[h.length-1],h.pop(),w.destroy()}}function A(w){l.remove(w)}function I(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:b,acquireProgram:R,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:I}}function u0(){let r=new WeakMap;function t(s){let o=r.get(s);return o===void 0&&(o={},r.set(s,o)),o}function e(s){r.delete(s)}function n(s,o,a){r.get(s)[o]=a}function i(){r=new WeakMap}return{get:t,remove:e,update:n,dispose:i}}function f0(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function vc(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function yc(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,f,g,v,p){let m=r[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:p},r[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=v,m.group=p),t++,m}function a(u,d,f,g,v,p){const m=o(u,d,f,g,v,p);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):e.push(m)}function l(u,d,f,g,v,p){const m=o(u,d,f,g,v,p);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):e.unshift(m)}function c(u,d){e.length>1&&e.sort(u||f0),n.length>1&&n.sort(d||vc),i.length>1&&i.sort(d||vc)}function h(){for(let u=t,d=r.length;u<d;u++){const f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function p0(){let r=new WeakMap;function t(n,i){const s=r.get(n);let o;return s===void 0?(o=new yc,r.set(n,[o])):i>=s.length?(o=new yc,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function m0(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new It};break;case"SpotLight":e={position:new N,direction:new N,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new N,halfWidth:new N,halfHeight:new N};break}return r[t.id]=e,e}}}function g0(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let v0=0;function y0(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function x0(r){const t=new m0,e=g0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);const i=new N,s=new ne,o=new ne;function a(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,g=0,v=0,p=0,m=0,x=0,y=0,b=0,R=0,T=0,A=0;c.sort(y0);for(let w=0,_=c.length;w<_;w++){const C=c[w],k=C.color,L=C.intensity,F=C.distance,B=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=k.r*L,u+=k.g*L,d+=k.b*L;else if(C.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(C.sh.coefficients[D],L);A++}else if(C.isDirectionalLight){const D=t.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const $=C.shadow,V=e.get(C);V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=B,n.directionalShadowMatrix[f]=C.shadow.matrix,x++}n.directional[f]=D,f++}else if(C.isSpotLight){const D=t.get(C);D.position.setFromMatrixPosition(C.matrixWorld),D.color.copy(k).multiplyScalar(L),D.distance=F,D.coneCos=Math.cos(C.angle),D.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),D.decay=C.decay,n.spot[v]=D;const $=C.shadow;if(C.map&&(n.spotLightMap[R]=C.map,R++,$.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[v]=$.matrix,C.castShadow){const V=e.get(C);V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=B,b++}v++}else if(C.isRectAreaLight){const D=t.get(C);D.color.copy(k).multiplyScalar(L),D.halfWidth.set(C.width*.5,0,0),D.halfHeight.set(0,C.height*.5,0),n.rectArea[p]=D,p++}else if(C.isPointLight){const D=t.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),D.distance=C.distance,D.decay=C.decay,C.castShadow){const $=C.shadow,V=e.get(C);V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,V.shadowCameraNear=$.camera.near,V.shadowCameraFar=$.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=C.shadow.matrix,y++}n.point[g]=D,g++}else if(C.isHemisphereLight){const D=t.get(C);D.skyColor.copy(C.color).multiplyScalar(L),D.groundColor.copy(C.groundColor).multiplyScalar(L),n.hemi[m]=D,m++}}p>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const I=n.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==p||I.hemiLength!==m||I.numDirectionalShadows!==x||I.numPointShadows!==y||I.numSpotShadows!==b||I.numSpotMaps!==R||I.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=b+R-T,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,I.directionalLength=f,I.pointLength=g,I.spotLength=v,I.rectAreaLength=p,I.hemiLength=m,I.numDirectionalShadows=x,I.numPointShadows=y,I.numSpotShadows=b,I.numSpotMaps=R,I.numLightProbes=A,n.version=v0++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0;const p=h.matrixWorldInverse;for(let m=0,x=c.length;m<x;m++){const y=c[m];if(y.isDirectionalLight){const b=n.directional[u];b.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(p),u++}else if(y.isSpotLight){const b=n.spot[f];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(p),f++}else if(y.isRectAreaLight){const b=n.rectArea[g];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(p),o.identity(),s.copy(y.matrixWorld),s.premultiply(p),o.extractRotation(s),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const b=n.point[d];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(p),d++}else if(y.isHemisphereLight){const b=n.hemi[v];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(p),v++}}}return{setup:a,setupView:l,state:n}}function xc(r){const t=new x0(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function _0(r){let t=new WeakMap;function e(i,s=0){const o=t.get(i);let a;return o===void 0?(a=new xc(r),t.set(i,[a])):s>=o.length?(a=new xc(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class b0 extends ti{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class S0 extends ti{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const M0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,w0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function E0(r,t,e){let n=new La;const i=new ot,s=new ot,o=new Te,a=new b0({depthPacking:yu}),l=new S0,c={},h=e.maxTextureSize,u={[Kn]:ze,[ze]:Kn,[We]:We},d=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:M0,fragmentShader:w0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Se;g.setAttribute("position",new Le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Yt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dh;let m=this.type;this.render=function(T,A,I){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;const w=r.getRenderTarget(),_=r.getActiveCubeFace(),C=r.getActiveMipmapLevel(),k=r.state;k.setBlending($n),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const L=m!==Pn&&this.type===Pn,F=m===Pn&&this.type!==Pn;for(let B=0,D=T.length;B<D;B++){const $=T[B],V=$.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);const J=V.getFrameExtents();if(i.multiply(J),s.copy(V.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/J.x),i.x=s.x*J.x,V.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/J.y),i.y=s.y*J.y,V.mapSize.y=s.y)),V.map===null||L===!0||F===!0){const dt=this.type!==Pn?{minFilter:Be,magFilter:Be}:{};V.map!==null&&V.map.dispose(),V.map=new Jn(i.x,i.y,dt),V.map.texture.name=$.name+".shadowMap",V.camera.updateProjectionMatrix()}r.setRenderTarget(V.map),r.clear();const pt=V.getViewportCount();for(let dt=0;dt<pt;dt++){const ct=V.getViewport(dt);o.set(s.x*ct.x,s.y*ct.y,s.x*ct.z,s.y*ct.w),k.viewport(o),V.updateMatrices($,dt),n=V.getFrustum(),b(A,I,V.camera,$,this.type)}V.isPointLightShadow!==!0&&this.type===Pn&&x(V,I),V.needsUpdate=!1}m=this.type,p.needsUpdate=!1,r.setRenderTarget(w,_,C)};function x(T,A){const I=t.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Jn(i.x,i.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(A,null,I,d,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(A,null,I,f,v,null)}function y(T,A,I,w){let _=null;const C=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)_=C;else if(_=I.isPointLight===!0?l:a,r.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const k=_.uuid,L=A.uuid;let F=c[k];F===void 0&&(F={},c[k]=F);let B=F[L];B===void 0&&(B=_.clone(),F[L]=B,A.addEventListener("dispose",R)),_=B}if(_.visible=A.visible,_.wireframe=A.wireframe,w===Pn?_.side=A.shadowSide!==null?A.shadowSide:A.side:_.side=A.shadowSide!==null?A.shadowSide:u[A.side],_.alphaMap=A.alphaMap,_.alphaTest=A.alphaTest,_.map=A.map,_.clipShadows=A.clipShadows,_.clippingPlanes=A.clippingPlanes,_.clipIntersection=A.clipIntersection,_.displacementMap=A.displacementMap,_.displacementScale=A.displacementScale,_.displacementBias=A.displacementBias,_.wireframeLinewidth=A.wireframeLinewidth,_.linewidth=A.linewidth,I.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const k=r.properties.get(_);k.light=I}return _}function b(T,A,I,w,_){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&_===Pn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);const L=t.update(T),F=T.material;if(Array.isArray(F)){const B=L.groups;for(let D=0,$=B.length;D<$;D++){const V=B[D],J=F[V.materialIndex];if(J&&J.visible){const pt=y(T,J,w,_);T.onBeforeShadow(r,T,A,I,L,pt,V),r.renderBufferDirect(I,null,L,pt,T,V),T.onAfterShadow(r,T,A,I,L,pt,V)}}}else if(F.visible){const B=y(T,F,w,_);T.onBeforeShadow(r,T,A,I,L,B,null),r.renderBufferDirect(I,null,L,B,T,null),T.onAfterShadow(r,T,A,I,L,B,null)}}const k=T.children;for(let L=0,F=k.length;L<F;L++)b(k[L],A,I,w,_)}function R(T){T.target.removeEventListener("dispose",R);for(const I in c){const w=c[I],_=T.target.uuid;_ in w&&(w[_].dispose(),delete w[_])}}}function T0(r){function t(){let O=!1;const St=new Te;let j=null;const Z=new Te(0,0,0,0);return{setMask:function(ft){j!==ft&&!O&&(r.colorMask(ft,ft,ft,ft),j=ft)},setLocked:function(ft){O=ft},setClear:function(ft,Ot,Zt,fe,Me){Me===!0&&(ft*=fe,Ot*=fe,Zt*=fe),St.set(ft,Ot,Zt,fe),Z.equals(St)===!1&&(r.clearColor(ft,Ot,Zt,fe),Z.copy(St))},reset:function(){O=!1,j=null,Z.set(-1,0,0,0)}}}function e(){let O=!1,St=null,j=null,Z=null;return{setTest:function(ft){ft?_t(r.DEPTH_TEST):ht(r.DEPTH_TEST)},setMask:function(ft){St!==ft&&!O&&(r.depthMask(ft),St=ft)},setFunc:function(ft){if(j!==ft){switch(ft){case qd:r.depthFunc(r.NEVER);break;case Xd:r.depthFunc(r.ALWAYS);break;case $d:r.depthFunc(r.LESS);break;case Br:r.depthFunc(r.LEQUAL);break;case Yd:r.depthFunc(r.EQUAL);break;case jd:r.depthFunc(r.GEQUAL);break;case Kd:r.depthFunc(r.GREATER);break;case Zd:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}j=ft}},setLocked:function(ft){O=ft},setClear:function(ft){Z!==ft&&(r.clearDepth(ft),Z=ft)},reset:function(){O=!1,St=null,j=null,Z=null}}}function n(){let O=!1,St=null,j=null,Z=null,ft=null,Ot=null,Zt=null,fe=null,Me=null;return{setTest:function(ie){O||(ie?_t(r.STENCIL_TEST):ht(r.STENCIL_TEST))},setMask:function(ie){St!==ie&&!O&&(r.stencilMask(ie),St=ie)},setFunc:function(ie,cn,hn){(j!==ie||Z!==cn||ft!==hn)&&(r.stencilFunc(ie,cn,hn),j=ie,Z=cn,ft=hn)},setOp:function(ie,cn,hn){(Ot!==ie||Zt!==cn||fe!==hn)&&(r.stencilOp(ie,cn,hn),Ot=ie,Zt=cn,fe=hn)},setLocked:function(ie){O=ie},setClear:function(ie){Me!==ie&&(r.clearStencil(ie),Me=ie)},reset:function(){O=!1,St=null,j=null,Z=null,ft=null,Ot=null,Zt=null,fe=null,Me=null}}}const i=new t,s=new e,o=new n,a=new WeakMap,l=new WeakMap;let c={},h={},u=new WeakMap,d=[],f=null,g=!1,v=null,p=null,m=null,x=null,y=null,b=null,R=null,T=new It(0,0,0),A=0,I=!1,w=null,_=null,C=null,k=null,L=null;const F=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,D=0;const $=r.getParameter(r.VERSION);$.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec($)[1]),B=D>=1):$.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),B=D>=2);let V=null,J={};const pt=r.getParameter(r.SCISSOR_BOX),dt=r.getParameter(r.VIEWPORT),ct=new Te().fromArray(pt),Xt=new Te().fromArray(dt);function Y(O,St,j,Z){const ft=new Uint8Array(4),Ot=r.createTexture();r.bindTexture(O,Ot),r.texParameteri(O,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(O,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Zt=0;Zt<j;Zt++)O===r.TEXTURE_3D||O===r.TEXTURE_2D_ARRAY?r.texImage3D(St,0,r.RGBA,1,1,Z,0,r.RGBA,r.UNSIGNED_BYTE,ft):r.texImage2D(St+Zt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ft);return Ot}const st={};st[r.TEXTURE_2D]=Y(r.TEXTURE_2D,r.TEXTURE_2D,1),st[r.TEXTURE_CUBE_MAP]=Y(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[r.TEXTURE_2D_ARRAY]=Y(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),st[r.TEXTURE_3D]=Y(r.TEXTURE_3D,r.TEXTURE_3D,1,1),i.setClear(0,0,0,1),s.setClear(1),o.setClear(0),_t(r.DEPTH_TEST),s.setFunc(Br),it(!1),rt(nl),_t(r.CULL_FACE),et($n);function _t(O){c[O]!==!0&&(r.enable(O),c[O]=!0)}function ht(O){c[O]!==!1&&(r.disable(O),c[O]=!1)}function zt(O,St){return h[O]!==St?(r.bindFramebuffer(O,St),h[O]=St,O===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=St),O===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=St),!0):!1}function kt(O,St){let j=d,Z=!1;if(O){j=u.get(St),j===void 0&&(j=[],u.set(St,j));const ft=O.textures;if(j.length!==ft.length||j[0]!==r.COLOR_ATTACHMENT0){for(let Ot=0,Zt=ft.length;Ot<Zt;Ot++)j[Ot]=r.COLOR_ATTACHMENT0+Ot;j.length=ft.length,Z=!0}}else j[0]!==r.BACK&&(j[0]=r.BACK,Z=!0);Z&&r.drawBuffers(j)}function Ft(O){return f!==O?(r.useProgram(O),f=O,!0):!1}const U={[pi]:r.FUNC_ADD,[Cd]:r.FUNC_SUBTRACT,[Rd]:r.FUNC_REVERSE_SUBTRACT};U[Pd]=r.MIN,U[Ld]=r.MAX;const K={[Id]:r.ZERO,[Dd]:r.ONE,[Nd]:r.SRC_COLOR,[la]:r.SRC_ALPHA,[kd]:r.SRC_ALPHA_SATURATE,[Bd]:r.DST_COLOR,[Od]:r.DST_ALPHA,[Ud]:r.ONE_MINUS_SRC_COLOR,[ca]:r.ONE_MINUS_SRC_ALPHA,[zd]:r.ONE_MINUS_DST_COLOR,[Fd]:r.ONE_MINUS_DST_ALPHA,[Gd]:r.CONSTANT_COLOR,[Vd]:r.ONE_MINUS_CONSTANT_COLOR,[Hd]:r.CONSTANT_ALPHA,[Wd]:r.ONE_MINUS_CONSTANT_ALPHA};function et(O,St,j,Z,ft,Ot,Zt,fe,Me,ie){if(O===$n){g===!0&&(ht(r.BLEND),g=!1);return}if(g===!1&&(_t(r.BLEND),g=!0),O!==Ad){if(O!==v||ie!==I){if((p!==pi||y!==pi)&&(r.blendEquation(r.FUNC_ADD),p=pi,y=pi),ie)switch(O){case Ki:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ns:r.blendFunc(r.ONE,r.ONE);break;case il:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case sl:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Ki:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ns:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case il:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case sl:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}m=null,x=null,b=null,R=null,T.set(0,0,0),A=0,v=O,I=ie}return}ft=ft||St,Ot=Ot||j,Zt=Zt||Z,(St!==p||ft!==y)&&(r.blendEquationSeparate(U[St],U[ft]),p=St,y=ft),(j!==m||Z!==x||Ot!==b||Zt!==R)&&(r.blendFuncSeparate(K[j],K[Z],K[Ot],K[Zt]),m=j,x=Z,b=Ot,R=Zt),(fe.equals(T)===!1||Me!==A)&&(r.blendColor(fe.r,fe.g,fe.b,Me),T.copy(fe),A=Me),v=O,I=!1}function at(O,St){O.side===We?ht(r.CULL_FACE):_t(r.CULL_FACE);let j=O.side===ze;St&&(j=!j),it(j),O.blending===Ki&&O.transparent===!1?et($n):et(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),s.setFunc(O.depthFunc),s.setTest(O.depthTest),s.setMask(O.depthWrite),i.setMask(O.colorWrite);const Z=O.stencilWrite;o.setTest(Z),Z&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),yt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?_t(r.SAMPLE_ALPHA_TO_COVERAGE):ht(r.SAMPLE_ALPHA_TO_COVERAGE)}function it(O){w!==O&&(O?r.frontFace(r.CW):r.frontFace(r.CCW),w=O)}function rt(O){O!==wd?(_t(r.CULL_FACE),O!==_&&(O===nl?r.cullFace(r.BACK):O===Ed?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ht(r.CULL_FACE),_=O}function bt(O){O!==C&&(B&&r.lineWidth(O),C=O)}function yt(O,St,j){O?(_t(r.POLYGON_OFFSET_FILL),(k!==St||L!==j)&&(r.polygonOffset(St,j),k=St,L=j)):ht(r.POLYGON_OFFSET_FILL)}function Bt(O){O?_t(r.SCISSOR_TEST):ht(r.SCISSOR_TEST)}function P(O){O===void 0&&(O=r.TEXTURE0+F-1),V!==O&&(r.activeTexture(O),V=O)}function M(O,St,j){j===void 0&&(V===null?j=r.TEXTURE0+F-1:j=V);let Z=J[j];Z===void 0&&(Z={type:void 0,texture:void 0},J[j]=Z),(Z.type!==O||Z.texture!==St)&&(V!==j&&(r.activeTexture(j),V=j),r.bindTexture(O,St||st[O]),Z.type=O,Z.texture=St)}function X(){const O=J[V];O!==void 0&&O.type!==void 0&&(r.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function tt(){try{r.compressedTexImage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{r.compressedTexImage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function nt(){try{r.texSubImage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Rt(){try{r.texSubImage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function mt(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function vt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Gt(){try{r.texStorage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function lt(){try{r.texStorage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function At(){try{r.texImage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function $t(){try{r.texImage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ut(O){ct.equals(O)===!1&&(r.scissor(O.x,O.y,O.z,O.w),ct.copy(O))}function xt(O){Xt.equals(O)===!1&&(r.viewport(O.x,O.y,O.z,O.w),Xt.copy(O))}function qt(O,St){let j=l.get(St);j===void 0&&(j=new WeakMap,l.set(St,j));let Z=j.get(O);Z===void 0&&(Z=r.getUniformBlockIndex(St,O.name),j.set(O,Z))}function jt(O,St){const Z=l.get(St).get(O);a.get(St)!==Z&&(r.uniformBlockBinding(St,Z,O.__bindingPointIndex),a.set(St,Z))}function ue(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),c={},V=null,J={},h={},u=new WeakMap,d=[],f=null,g=!1,v=null,p=null,m=null,x=null,y=null,b=null,R=null,T=new It(0,0,0),A=0,I=!1,w=null,_=null,C=null,k=null,L=null,ct.set(0,0,r.canvas.width,r.canvas.height),Xt.set(0,0,r.canvas.width,r.canvas.height),i.reset(),s.reset(),o.reset()}return{buffers:{color:i,depth:s,stencil:o},enable:_t,disable:ht,bindFramebuffer:zt,drawBuffers:kt,useProgram:Ft,setBlending:et,setMaterial:at,setFlipSided:it,setCullFace:rt,setLineWidth:bt,setPolygonOffset:yt,setScissorTest:Bt,activeTexture:P,bindTexture:M,unbindTexture:X,compressedTexImage2D:tt,compressedTexImage3D:Q,texImage2D:At,texImage3D:$t,updateUBOMapping:qt,uniformBlockBinding:jt,texStorage2D:Gt,texStorage3D:lt,texSubImage2D:nt,texSubImage3D:Rt,compressedTexSubImage2D:mt,compressedTexSubImage3D:vt,scissor:Ut,viewport:xt,reset:ue}}function A0(r,t,e,n,i,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,M){return f?new OffscreenCanvas(P,M):Wr("canvas")}function v(P,M,X){let tt=1;const Q=Bt(P);if((Q.width>X||Q.height>X)&&(tt=X/Math.max(Q.width,Q.height)),tt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const nt=Math.floor(tt*Q.width),Rt=Math.floor(tt*Q.height);u===void 0&&(u=g(nt,Rt));const mt=M?g(nt,Rt):u;return mt.width=nt,mt.height=Rt,mt.getContext("2d").drawImage(P,0,0,nt,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+nt+"x"+Rt+")."),mt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),P;return P}function p(P){return P.generateMipmaps&&P.minFilter!==Be&&P.minFilter!==qe}function m(P){r.generateMipmap(P)}function x(P,M,X,tt,Q=!1){if(P!==null){if(r[P]!==void 0)return r[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let nt=M;if(M===r.RED&&(X===r.FLOAT&&(nt=r.R32F),X===r.HALF_FLOAT&&(nt=r.R16F),X===r.UNSIGNED_BYTE&&(nt=r.R8)),M===r.RED_INTEGER&&(X===r.UNSIGNED_BYTE&&(nt=r.R8UI),X===r.UNSIGNED_SHORT&&(nt=r.R16UI),X===r.UNSIGNED_INT&&(nt=r.R32UI),X===r.BYTE&&(nt=r.R8I),X===r.SHORT&&(nt=r.R16I),X===r.INT&&(nt=r.R32I)),M===r.RG&&(X===r.FLOAT&&(nt=r.RG32F),X===r.HALF_FLOAT&&(nt=r.RG16F),X===r.UNSIGNED_BYTE&&(nt=r.RG8)),M===r.RG_INTEGER&&(X===r.UNSIGNED_BYTE&&(nt=r.RG8UI),X===r.UNSIGNED_SHORT&&(nt=r.RG16UI),X===r.UNSIGNED_INT&&(nt=r.RG32UI),X===r.BYTE&&(nt=r.RG8I),X===r.SHORT&&(nt=r.RG16I),X===r.INT&&(nt=r.RG32I)),M===r.RGB&&X===r.UNSIGNED_INT_5_9_9_9_REV&&(nt=r.RGB9_E5),M===r.RGBA){const Rt=Q?kr:ee.getTransfer(tt);X===r.FLOAT&&(nt=r.RGBA32F),X===r.HALF_FLOAT&&(nt=r.RGBA16F),X===r.UNSIGNED_BYTE&&(nt=Rt===ae?r.SRGB8_ALPHA8:r.RGBA8),X===r.UNSIGNED_SHORT_4_4_4_4&&(nt=r.RGBA4),X===r.UNSIGNED_SHORT_5_5_5_1&&(nt=r.RGB5_A1)}return(nt===r.R16F||nt===r.R32F||nt===r.RG16F||nt===r.RG32F||nt===r.RGBA16F||nt===r.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function y(P,M){let X;return P?M===null||M===es||M===ns?X=r.DEPTH24_STENCIL8:M===In?X=r.DEPTH32F_STENCIL8:M===zr&&(X=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===es||M===ns?X=r.DEPTH_COMPONENT24:M===In?X=r.DEPTH_COMPONENT32F:M===zr&&(X=r.DEPTH_COMPONENT16),X}function b(P,M){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==Be&&P.minFilter!==qe?Math.log2(Math.max(M.width,M.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?M.mipmaps.length:1}function R(P){const M=P.target;M.removeEventListener("dispose",R),A(M),M.isVideoTexture&&h.delete(M)}function T(P){const M=P.target;M.removeEventListener("dispose",T),w(M)}function A(P){const M=n.get(P);if(M.__webglInit===void 0)return;const X=P.source,tt=d.get(X);if(tt){const Q=tt[M.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&I(P),Object.keys(tt).length===0&&d.delete(X)}n.remove(P)}function I(P){const M=n.get(P);r.deleteTexture(M.__webglTexture);const X=P.source,tt=d.get(X);delete tt[M.__cacheKey],o.memory.textures--}function w(P){const M=n.get(P);if(P.depthTexture&&P.depthTexture.dispose(),P.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(M.__webglFramebuffer[tt]))for(let Q=0;Q<M.__webglFramebuffer[tt].length;Q++)r.deleteFramebuffer(M.__webglFramebuffer[tt][Q]);else r.deleteFramebuffer(M.__webglFramebuffer[tt]);M.__webglDepthbuffer&&r.deleteRenderbuffer(M.__webglDepthbuffer[tt])}else{if(Array.isArray(M.__webglFramebuffer))for(let tt=0;tt<M.__webglFramebuffer.length;tt++)r.deleteFramebuffer(M.__webglFramebuffer[tt]);else r.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&r.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&r.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let tt=0;tt<M.__webglColorRenderbuffer.length;tt++)M.__webglColorRenderbuffer[tt]&&r.deleteRenderbuffer(M.__webglColorRenderbuffer[tt]);M.__webglDepthRenderbuffer&&r.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const X=P.textures;for(let tt=0,Q=X.length;tt<Q;tt++){const nt=n.get(X[tt]);nt.__webglTexture&&(r.deleteTexture(nt.__webglTexture),o.memory.textures--),n.remove(X[tt])}n.remove(P)}let _=0;function C(){_=0}function k(){const P=_;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),_+=1,P}function L(P){const M=[];return M.push(P.wrapS),M.push(P.wrapT),M.push(P.wrapR||0),M.push(P.magFilter),M.push(P.minFilter),M.push(P.anisotropy),M.push(P.internalFormat),M.push(P.format),M.push(P.type),M.push(P.generateMipmaps),M.push(P.premultiplyAlpha),M.push(P.flipY),M.push(P.unpackAlignment),M.push(P.colorSpace),M.join()}function F(P,M){const X=n.get(P);if(P.isVideoTexture&&bt(P),P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){const tt=P.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Xt(X,P,M);return}}e.bindTexture(r.TEXTURE_2D,X.__webglTexture,r.TEXTURE0+M)}function B(P,M){const X=n.get(P);if(P.version>0&&X.__version!==P.version){Xt(X,P,M);return}e.bindTexture(r.TEXTURE_2D_ARRAY,X.__webglTexture,r.TEXTURE0+M)}function D(P,M){const X=n.get(P);if(P.version>0&&X.__version!==P.version){Xt(X,P,M);return}e.bindTexture(r.TEXTURE_3D,X.__webglTexture,r.TEXTURE0+M)}function $(P,M){const X=n.get(P);if(P.version>0&&X.__version!==P.version){Y(X,P,M);return}e.bindTexture(r.TEXTURE_CUBE_MAP,X.__webglTexture,r.TEXTURE0+M)}const V={[ua]:r.REPEAT,[vi]:r.CLAMP_TO_EDGE,[fa]:r.MIRRORED_REPEAT},J={[Be]:r.NEAREST,[au]:r.NEAREST_MIPMAP_NEAREST,[qs]:r.NEAREST_MIPMAP_LINEAR,[qe]:r.LINEAR,[lo]:r.LINEAR_MIPMAP_NEAREST,[yi]:r.LINEAR_MIPMAP_LINEAR},pt={[_u]:r.NEVER,[Tu]:r.ALWAYS,[bu]:r.LESS,[Sh]:r.LEQUAL,[Su]:r.EQUAL,[Eu]:r.GEQUAL,[Mu]:r.GREATER,[wu]:r.NOTEQUAL};function dt(P,M){if(M.type===In&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===qe||M.magFilter===lo||M.magFilter===qs||M.magFilter===yi||M.minFilter===qe||M.minFilter===lo||M.minFilter===qs||M.minFilter===yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(P,r.TEXTURE_WRAP_S,V[M.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,V[M.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,V[M.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,J[M.magFilter]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,J[M.minFilter]),M.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,pt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Be||M.minFilter!==qs&&M.minFilter!==yi||M.type===In&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");r.texParameterf(P,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ct(P,M){let X=!1;P.__webglInit===void 0&&(P.__webglInit=!0,M.addEventListener("dispose",R));const tt=M.source;let Q=d.get(tt);Q===void 0&&(Q={},d.set(tt,Q));const nt=L(M);if(nt!==P.__cacheKey){Q[nt]===void 0&&(Q[nt]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,X=!0),Q[nt].usedTimes++;const Rt=Q[P.__cacheKey];Rt!==void 0&&(Q[P.__cacheKey].usedTimes--,Rt.usedTimes===0&&I(M)),P.__cacheKey=nt,P.__webglTexture=Q[nt].texture}return X}function Xt(P,M,X){let tt=r.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(tt=r.TEXTURE_2D_ARRAY),M.isData3DTexture&&(tt=r.TEXTURE_3D);const Q=ct(P,M),nt=M.source;e.bindTexture(tt,P.__webglTexture,r.TEXTURE0+X);const Rt=n.get(nt);if(nt.version!==Rt.__version||Q===!0){e.activeTexture(r.TEXTURE0+X);const mt=ee.getPrimaries(ee.workingColorSpace),vt=M.colorSpace===Xn?null:ee.getPrimaries(M.colorSpace),Gt=M.colorSpace===Xn||mt===vt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt);let lt=v(M.image,!1,i.maxTextureSize);lt=yt(M,lt);const At=s.convert(M.format,M.colorSpace),$t=s.convert(M.type);let Ut=x(M.internalFormat,At,$t,M.colorSpace,M.isVideoTexture);dt(tt,M);let xt;const qt=M.mipmaps,jt=M.isVideoTexture!==!0,ue=Rt.__version===void 0||Q===!0,O=nt.dataReady,St=b(M,lt);if(M.isDepthTexture)Ut=y(M.format===is,M.type),ue&&(jt?e.texStorage2D(r.TEXTURE_2D,1,Ut,lt.width,lt.height):e.texImage2D(r.TEXTURE_2D,0,Ut,lt.width,lt.height,0,At,$t,null));else if(M.isDataTexture)if(qt.length>0){jt&&ue&&e.texStorage2D(r.TEXTURE_2D,St,Ut,qt[0].width,qt[0].height);for(let j=0,Z=qt.length;j<Z;j++)xt=qt[j],jt?O&&e.texSubImage2D(r.TEXTURE_2D,j,0,0,xt.width,xt.height,At,$t,xt.data):e.texImage2D(r.TEXTURE_2D,j,Ut,xt.width,xt.height,0,At,$t,xt.data);M.generateMipmaps=!1}else jt?(ue&&e.texStorage2D(r.TEXTURE_2D,St,Ut,lt.width,lt.height),O&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,lt.width,lt.height,At,$t,lt.data)):e.texImage2D(r.TEXTURE_2D,0,Ut,lt.width,lt.height,0,At,$t,lt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){jt&&ue&&e.texStorage3D(r.TEXTURE_2D_ARRAY,St,Ut,qt[0].width,qt[0].height,lt.depth);for(let j=0,Z=qt.length;j<Z;j++)if(xt=qt[j],M.format!==on)if(At!==null)if(jt){if(O)if(M.layerUpdates.size>0){for(const ft of M.layerUpdates){const Ot=xt.width*xt.height;e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,j,0,0,ft,xt.width,xt.height,1,At,xt.data.slice(Ot*ft,Ot*(ft+1)),0,0)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,j,0,0,0,xt.width,xt.height,lt.depth,At,xt.data,0,0)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,j,Ut,xt.width,xt.height,lt.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else jt?O&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,j,0,0,0,xt.width,xt.height,lt.depth,At,$t,xt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,j,Ut,xt.width,xt.height,lt.depth,0,At,$t,xt.data)}else{jt&&ue&&e.texStorage2D(r.TEXTURE_2D,St,Ut,qt[0].width,qt[0].height);for(let j=0,Z=qt.length;j<Z;j++)xt=qt[j],M.format!==on?At!==null?jt?O&&e.compressedTexSubImage2D(r.TEXTURE_2D,j,0,0,xt.width,xt.height,At,xt.data):e.compressedTexImage2D(r.TEXTURE_2D,j,Ut,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):jt?O&&e.texSubImage2D(r.TEXTURE_2D,j,0,0,xt.width,xt.height,At,$t,xt.data):e.texImage2D(r.TEXTURE_2D,j,Ut,xt.width,xt.height,0,At,$t,xt.data)}else if(M.isDataArrayTexture)if(jt){if(ue&&e.texStorage3D(r.TEXTURE_2D_ARRAY,St,Ut,lt.width,lt.height,lt.depth),O)if(M.layerUpdates.size>0){let j;switch($t){case r.UNSIGNED_BYTE:switch(At){case r.ALPHA:j=1;break;case r.LUMINANCE:j=1;break;case r.LUMINANCE_ALPHA:j=2;break;case r.RGB:j=3;break;case r.RGBA:j=4;break;default:throw new Error(`Unknown texel size for format ${At}.`)}break;case r.UNSIGNED_SHORT_4_4_4_4:case r.UNSIGNED_SHORT_5_5_5_1:case r.UNSIGNED_SHORT_5_6_5:j=1;break;default:throw new Error(`Unknown texel size for type ${$t}.`)}const Z=lt.width*lt.height*j;for(const ft of M.layerUpdates)e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ft,lt.width,lt.height,1,At,$t,lt.data.slice(Z*ft,Z*(ft+1)));M.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,At,$t,lt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Ut,lt.width,lt.height,lt.depth,0,At,$t,lt.data);else if(M.isData3DTexture)jt?(ue&&e.texStorage3D(r.TEXTURE_3D,St,Ut,lt.width,lt.height,lt.depth),O&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,At,$t,lt.data)):e.texImage3D(r.TEXTURE_3D,0,Ut,lt.width,lt.height,lt.depth,0,At,$t,lt.data);else if(M.isFramebufferTexture){if(ue)if(jt)e.texStorage2D(r.TEXTURE_2D,St,Ut,lt.width,lt.height);else{let j=lt.width,Z=lt.height;for(let ft=0;ft<St;ft++)e.texImage2D(r.TEXTURE_2D,ft,Ut,j,Z,0,At,$t,null),j>>=1,Z>>=1}}else if(qt.length>0){if(jt&&ue){const j=Bt(qt[0]);e.texStorage2D(r.TEXTURE_2D,St,Ut,j.width,j.height)}for(let j=0,Z=qt.length;j<Z;j++)xt=qt[j],jt?O&&e.texSubImage2D(r.TEXTURE_2D,j,0,0,At,$t,xt):e.texImage2D(r.TEXTURE_2D,j,Ut,At,$t,xt);M.generateMipmaps=!1}else if(jt){if(ue){const j=Bt(lt);e.texStorage2D(r.TEXTURE_2D,St,Ut,j.width,j.height)}O&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,At,$t,lt)}else e.texImage2D(r.TEXTURE_2D,0,Ut,At,$t,lt);p(M)&&m(tt),Rt.__version=nt.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function Y(P,M,X){if(M.image.length!==6)return;const tt=ct(P,M),Q=M.source;e.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+X);const nt=n.get(Q);if(Q.version!==nt.__version||tt===!0){e.activeTexture(r.TEXTURE0+X);const Rt=ee.getPrimaries(ee.workingColorSpace),mt=M.colorSpace===Xn?null:ee.getPrimaries(M.colorSpace),vt=M.colorSpace===Xn||Rt===mt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);const Gt=M.isCompressedTexture||M.image[0].isCompressedTexture,lt=M.image[0]&&M.image[0].isDataTexture,At=[];for(let Z=0;Z<6;Z++)!Gt&&!lt?At[Z]=v(M.image[Z],!0,i.maxCubemapSize):At[Z]=lt?M.image[Z].image:M.image[Z],At[Z]=yt(M,At[Z]);const $t=At[0],Ut=s.convert(M.format,M.colorSpace),xt=s.convert(M.type),qt=x(M.internalFormat,Ut,xt,M.colorSpace),jt=M.isVideoTexture!==!0,ue=nt.__version===void 0||tt===!0,O=Q.dataReady;let St=b(M,$t);dt(r.TEXTURE_CUBE_MAP,M);let j;if(Gt){jt&&ue&&e.texStorage2D(r.TEXTURE_CUBE_MAP,St,qt,$t.width,$t.height);for(let Z=0;Z<6;Z++){j=At[Z].mipmaps;for(let ft=0;ft<j.length;ft++){const Ot=j[ft];M.format!==on?Ut!==null?jt?O&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ft,0,0,Ot.width,Ot.height,Ut,Ot.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ft,qt,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):jt?O&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ft,0,0,Ot.width,Ot.height,Ut,xt,Ot.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ft,qt,Ot.width,Ot.height,0,Ut,xt,Ot.data)}}}else{if(j=M.mipmaps,jt&&ue){j.length>0&&St++;const Z=Bt(At[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,St,qt,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(lt){jt?O&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,At[Z].width,At[Z].height,Ut,xt,At[Z].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,qt,At[Z].width,At[Z].height,0,Ut,xt,At[Z].data);for(let ft=0;ft<j.length;ft++){const Zt=j[ft].image[Z].image;jt?O&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ft+1,0,0,Zt.width,Zt.height,Ut,xt,Zt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ft+1,qt,Zt.width,Zt.height,0,Ut,xt,Zt.data)}}else{jt?O&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Ut,xt,At[Z]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,qt,Ut,xt,At[Z]);for(let ft=0;ft<j.length;ft++){const Ot=j[ft];jt?O&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ft+1,0,0,Ut,xt,Ot.image[Z]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ft+1,qt,Ut,xt,Ot.image[Z])}}}p(M)&&m(r.TEXTURE_CUBE_MAP),nt.__version=Q.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function st(P,M,X,tt,Q,nt){const Rt=s.convert(X.format,X.colorSpace),mt=s.convert(X.type),vt=x(X.internalFormat,Rt,mt,X.colorSpace);if(!n.get(M).__hasExternalTextures){const lt=Math.max(1,M.width>>nt),At=Math.max(1,M.height>>nt);Q===r.TEXTURE_3D||Q===r.TEXTURE_2D_ARRAY?e.texImage3D(Q,nt,vt,lt,At,M.depth,0,Rt,mt,null):e.texImage2D(Q,nt,vt,lt,At,0,Rt,mt,null)}e.bindFramebuffer(r.FRAMEBUFFER,P),rt(M)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,tt,Q,n.get(X).__webglTexture,0,it(M)):(Q===r.TEXTURE_2D||Q>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,tt,Q,n.get(X).__webglTexture,nt),e.bindFramebuffer(r.FRAMEBUFFER,null)}function _t(P,M,X){if(r.bindRenderbuffer(r.RENDERBUFFER,P),M.depthBuffer){const tt=M.depthTexture,Q=tt&&tt.isDepthTexture?tt.type:null,nt=y(M.stencilBuffer,Q),Rt=M.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,mt=it(M);rt(M)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,mt,nt,M.width,M.height):X?r.renderbufferStorageMultisample(r.RENDERBUFFER,mt,nt,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,nt,M.width,M.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Rt,r.RENDERBUFFER,P)}else{const tt=M.textures;for(let Q=0;Q<tt.length;Q++){const nt=tt[Q],Rt=s.convert(nt.format,nt.colorSpace),mt=s.convert(nt.type),vt=x(nt.internalFormat,Rt,mt,nt.colorSpace),Gt=it(M);X&&rt(M)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Gt,vt,M.width,M.height):rt(M)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Gt,vt,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,vt,M.width,M.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ht(P,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,P),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),F(M.depthTexture,0);const tt=n.get(M.depthTexture).__webglTexture,Q=it(M);if(M.depthTexture.format===Zi)rt(M)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,tt,0,Q):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,tt,0);else if(M.depthTexture.format===is)rt(M)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,tt,0,Q):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function zt(P){const M=n.get(P),X=P.isWebGLCubeRenderTarget===!0;if(P.depthTexture&&!M.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");ht(M.__webglFramebuffer,P)}else if(X){M.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)e.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer[tt]),M.__webglDepthbuffer[tt]=r.createRenderbuffer(),_t(M.__webglDepthbuffer[tt],P,!1)}else e.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer=r.createRenderbuffer(),_t(M.__webglDepthbuffer,P,!1);e.bindFramebuffer(r.FRAMEBUFFER,null)}function kt(P,M,X){const tt=n.get(P);M!==void 0&&st(tt.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),X!==void 0&&zt(P)}function Ft(P){const M=P.texture,X=n.get(P),tt=n.get(M);P.addEventListener("dispose",T);const Q=P.textures,nt=P.isWebGLCubeRenderTarget===!0,Rt=Q.length>1;if(Rt||(tt.__webglTexture===void 0&&(tt.__webglTexture=r.createTexture()),tt.__version=M.version,o.memory.textures++),nt){X.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(M.mipmaps&&M.mipmaps.length>0){X.__webglFramebuffer[mt]=[];for(let vt=0;vt<M.mipmaps.length;vt++)X.__webglFramebuffer[mt][vt]=r.createFramebuffer()}else X.__webglFramebuffer[mt]=r.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){X.__webglFramebuffer=[];for(let mt=0;mt<M.mipmaps.length;mt++)X.__webglFramebuffer[mt]=r.createFramebuffer()}else X.__webglFramebuffer=r.createFramebuffer();if(Rt)for(let mt=0,vt=Q.length;mt<vt;mt++){const Gt=n.get(Q[mt]);Gt.__webglTexture===void 0&&(Gt.__webglTexture=r.createTexture(),o.memory.textures++)}if(P.samples>0&&rt(P)===!1){X.__webglMultisampledFramebuffer=r.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let mt=0;mt<Q.length;mt++){const vt=Q[mt];X.__webglColorRenderbuffer[mt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,X.__webglColorRenderbuffer[mt]);const Gt=s.convert(vt.format,vt.colorSpace),lt=s.convert(vt.type),At=x(vt.internalFormat,Gt,lt,vt.colorSpace,P.isXRRenderTarget===!0),$t=it(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,$t,At,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+mt,r.RENDERBUFFER,X.__webglColorRenderbuffer[mt])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(X.__webglDepthRenderbuffer=r.createRenderbuffer(),_t(X.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(nt){e.bindTexture(r.TEXTURE_CUBE_MAP,tt.__webglTexture),dt(r.TEXTURE_CUBE_MAP,M);for(let mt=0;mt<6;mt++)if(M.mipmaps&&M.mipmaps.length>0)for(let vt=0;vt<M.mipmaps.length;vt++)st(X.__webglFramebuffer[mt][vt],P,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+mt,vt);else st(X.__webglFramebuffer[mt],P,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);p(M)&&m(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let mt=0,vt=Q.length;mt<vt;mt++){const Gt=Q[mt],lt=n.get(Gt);e.bindTexture(r.TEXTURE_2D,lt.__webglTexture),dt(r.TEXTURE_2D,Gt),st(X.__webglFramebuffer,P,Gt,r.COLOR_ATTACHMENT0+mt,r.TEXTURE_2D,0),p(Gt)&&m(r.TEXTURE_2D)}e.unbindTexture()}else{let mt=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(mt=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(mt,tt.__webglTexture),dt(mt,M),M.mipmaps&&M.mipmaps.length>0)for(let vt=0;vt<M.mipmaps.length;vt++)st(X.__webglFramebuffer[vt],P,M,r.COLOR_ATTACHMENT0,mt,vt);else st(X.__webglFramebuffer,P,M,r.COLOR_ATTACHMENT0,mt,0);p(M)&&m(mt),e.unbindTexture()}P.depthBuffer&&zt(P)}function U(P){const M=P.textures;for(let X=0,tt=M.length;X<tt;X++){const Q=M[X];if(p(Q)){const nt=P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,Rt=n.get(Q).__webglTexture;e.bindTexture(nt,Rt),m(nt),e.unbindTexture()}}}const K=[],et=[];function at(P){if(P.samples>0){if(rt(P)===!1){const M=P.textures,X=P.width,tt=P.height;let Q=r.COLOR_BUFFER_BIT;const nt=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Rt=n.get(P),mt=M.length>1;if(mt)for(let vt=0;vt<M.length;vt++)e.bindFramebuffer(r.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+vt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Rt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+vt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let vt=0;vt<M.length;vt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Q|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Q|=r.STENCIL_BUFFER_BIT)),mt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Rt.__webglColorRenderbuffer[vt]);const Gt=n.get(M[vt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Gt,0)}r.blitFramebuffer(0,0,X,tt,0,0,X,tt,Q,r.NEAREST),l===!0&&(K.length=0,et.length=0,K.push(r.COLOR_ATTACHMENT0+vt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(K.push(nt),et.push(nt),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,et)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,K))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),mt)for(let vt=0;vt<M.length;vt++){e.bindFramebuffer(r.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+vt,r.RENDERBUFFER,Rt.__webglColorRenderbuffer[vt]);const Gt=n.get(M[vt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Rt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+vt,r.TEXTURE_2D,Gt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const M=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[M])}}}function it(P){return Math.min(i.maxSamples,P.samples)}function rt(P){const M=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function bt(P){const M=o.render.frame;h.get(P)!==M&&(h.set(P,M),P.update())}function yt(P,M){const X=P.colorSpace,tt=P.format,Q=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||X!==Qn&&X!==Xn&&(ee.getTransfer(X)===ae?(tt!==on||Q!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),M}function Bt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=C,this.setTexture2D=F,this.setTexture2DArray=B,this.setTexture3D=D,this.setTextureCube=$,this.rebindTextures=kt,this.setupRenderTarget=Ft,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=zt,this.setupFrameBufferTexture=st,this.useMultisampledRTT=rt}function C0(r,t){function e(n,i=Xn){let s;const o=ee.getTransfer(i);if(n===Zn)return r.UNSIGNED_BYTE;if(n===mh)return r.UNSIGNED_SHORT_4_4_4_4;if(n===gh)return r.UNSIGNED_SHORT_5_5_5_1;if(n===hu)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===lu)return r.BYTE;if(n===cu)return r.SHORT;if(n===zr)return r.UNSIGNED_SHORT;if(n===ph)return r.INT;if(n===es)return r.UNSIGNED_INT;if(n===In)return r.FLOAT;if(n===Kr)return r.HALF_FLOAT;if(n===du)return r.ALPHA;if(n===uu)return r.RGB;if(n===on)return r.RGBA;if(n===fu)return r.LUMINANCE;if(n===pu)return r.LUMINANCE_ALPHA;if(n===Zi)return r.DEPTH_COMPONENT;if(n===is)return r.DEPTH_STENCIL;if(n===vh)return r.RED;if(n===yh)return r.RED_INTEGER;if(n===mu)return r.RG;if(n===xh)return r.RG_INTEGER;if(n===_h)return r.RGBA_INTEGER;if(n===co||n===ho||n===uo||n===fo)if(o===ae)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===co)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ho)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===uo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===co)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ho)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===uo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rl||n===ol||n===al||n===ll)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===rl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ol)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===al)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ll)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cl||n===hl||n===dl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===cl||n===hl)return o===ae?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===dl)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ul||n===fl||n===pl||n===ml||n===gl||n===vl||n===yl||n===xl||n===_l||n===bl||n===Sl||n===Ml||n===wl||n===El)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ul)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fl)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pl)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ml)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gl)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vl)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yl)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xl)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_l)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bl)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sl)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ml)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wl)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===El)return o===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===po||n===Tl||n===Al)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===po)return o===ae?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Al)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gu||n===Cl||n===Rl||n===Pl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===po)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Cl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Rl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ns?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}class R0 extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class He extends pe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const P0={type:"move"};class Go{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new He,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new He,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new He,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,n),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(P0)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new He;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const L0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,I0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class D0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Pe,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new $e({vertexShader:L0,fragmentShader:I0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Yt(new On(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}}class N0 extends rs{constructor(t,e){super();const n=this;let i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const v=new D0,p=e.getContextAttributes();let m=null,x=null;const y=[],b=[],R=new ot;let T=null;const A=new Ze;A.layers.enable(1),A.viewport=new Te;const I=new Ze;I.layers.enable(2),I.viewport=new Te;const w=[A,I],_=new R0;_.layers.enable(1),_.layers.enable(2);let C=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let st=y[Y];return st===void 0&&(st=new Go,y[Y]=st),st.getTargetRaySpace()},this.getControllerGrip=function(Y){let st=y[Y];return st===void 0&&(st=new Go,y[Y]=st),st.getGripSpace()},this.getHand=function(Y){let st=y[Y];return st===void 0&&(st=new Go,y[Y]=st),st.getHandSpace()};function L(Y){const st=b.indexOf(Y.inputSource);if(st===-1)return;const _t=y[st];_t!==void 0&&(_t.update(Y.inputSource,Y.frame,c||o),_t.dispatchEvent({type:Y.type,data:Y.inputSource}))}function F(){i.removeEventListener("select",L),i.removeEventListener("selectstart",L),i.removeEventListener("selectend",L),i.removeEventListener("squeeze",L),i.removeEventListener("squeezestart",L),i.removeEventListener("squeezeend",L),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",B);for(let Y=0;Y<y.length;Y++){const st=b[Y];st!==null&&(b[Y]=null,y[Y].disconnect(st))}C=null,k=null,v.reset(),t.setRenderTarget(m),f=null,d=null,u=null,i=null,x=null,Xt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",L),i.addEventListener("selectstart",L),i.addEventListener("selectend",L),i.addEventListener("squeeze",L),i.addEventListener("squeezestart",L),i.addEventListener("squeezeend",L),i.addEventListener("end",F),i.addEventListener("inputsourceschange",B),p.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(R),i.renderState.layers===void 0){const st={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,st),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Jn(f.framebufferWidth,f.framebufferHeight,{format:on,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let st=null,_t=null,ht=null;p.depth&&(ht=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=p.stencil?is:Zi,_t=p.stencil?ns:es);const zt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:s};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(zt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new Jn(d.textureWidth,d.textureHeight,{format:on,type:Zn,depthTexture:new Dh(d.textureWidth,d.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Xt.setContext(i),Xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function B(Y){for(let st=0;st<Y.removed.length;st++){const _t=Y.removed[st],ht=b.indexOf(_t);ht>=0&&(b[ht]=null,y[ht].disconnect(_t))}for(let st=0;st<Y.added.length;st++){const _t=Y.added[st];let ht=b.indexOf(_t);if(ht===-1){for(let kt=0;kt<y.length;kt++)if(kt>=b.length){b.push(_t),ht=kt;break}else if(b[kt]===null){b[kt]=_t,ht=kt;break}if(ht===-1)break}const zt=y[ht];zt&&zt.connect(_t)}}const D=new N,$=new N;function V(Y,st,_t){D.setFromMatrixPosition(st.matrixWorld),$.setFromMatrixPosition(_t.matrixWorld);const ht=D.distanceTo($),zt=st.projectionMatrix.elements,kt=_t.projectionMatrix.elements,Ft=zt[14]/(zt[10]-1),U=zt[14]/(zt[10]+1),K=(zt[9]+1)/zt[5],et=(zt[9]-1)/zt[5],at=(zt[8]-1)/zt[0],it=(kt[8]+1)/kt[0],rt=Ft*at,bt=Ft*it,yt=ht/(-at+it),Bt=yt*-at;st.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Bt),Y.translateZ(yt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert();const P=Ft+yt,M=U+yt,X=rt-Bt,tt=bt+(ht-Bt),Q=K*U/M*P,nt=et*U/M*P;Y.projectionMatrix.makePerspective(X,tt,Q,nt,P,M),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}function J(Y,st){st===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(st.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;v.texture!==null&&(Y.near=v.depthNear,Y.far=v.depthFar),_.near=I.near=A.near=Y.near,_.far=I.far=A.far=Y.far,(C!==_.near||k!==_.far)&&(i.updateRenderState({depthNear:_.near,depthFar:_.far}),C=_.near,k=_.far,A.near=C,A.far=k,I.near=C,I.far=k,A.updateProjectionMatrix(),I.updateProjectionMatrix(),Y.updateProjectionMatrix());const st=Y.parent,_t=_.cameras;J(_,st);for(let ht=0;ht<_t.length;ht++)J(_t[ht],st);_t.length===2?V(_,A,I):_.projectionMatrix.copy(A.projectionMatrix),pt(Y,_,st)};function pt(Y,st,_t){_t===null?Y.matrix.copy(st.matrixWorld):(Y.matrix.copy(_t.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(st.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(st.projectionMatrix),Y.projectionMatrixInverse.copy(st.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ma*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let dt=null;function ct(Y,st){if(h=st.getViewerPose(c||o),g=st,h!==null){const _t=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let ht=!1;_t.length!==_.cameras.length&&(_.cameras.length=0,ht=!0);for(let kt=0;kt<_t.length;kt++){const Ft=_t[kt];let U=null;if(f!==null)U=f.getViewport(Ft);else{const et=u.getViewSubImage(d,Ft);U=et.viewport,kt===0&&(t.setRenderTargetTextures(x,et.colorTexture,d.ignoreDepthValues?void 0:et.depthStencilTexture),t.setRenderTarget(x))}let K=w[kt];K===void 0&&(K=new Ze,K.layers.enable(kt),K.viewport=new Te,w[kt]=K),K.matrix.fromArray(Ft.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Ft.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(U.x,U.y,U.width,U.height),kt===0&&(_.matrix.copy(K.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ht===!0&&_.cameras.push(K)}const zt=i.enabledFeatures;if(zt&&zt.includes("depth-sensing")){const kt=u.getDepthInformation(_t[0]);kt&&kt.isValid&&kt.texture&&v.init(t,kt,i.renderState)}}for(let _t=0;_t<y.length;_t++){const ht=b[_t],zt=y[_t];ht!==null&&zt!==void 0&&zt.update(ht,st,c||o)}dt&&dt(Y,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}const Xt=new Ih;Xt.setAnimationLoop(ct),this.setAnimationLoop=function(Y){dt=Y},this.dispose=function(){}}}const li=new Xe,U0=new ne;function O0(r,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Rh(r)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,x,y,b){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),u(p,m)):m.isMeshPhongMaterial?(s(p,m),h(p,m)):m.isMeshStandardMaterial?(s(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,b)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),v(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,x,y):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===ze&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===ze&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const x=t.get(m),y=x.envMap,b=x.envMapRotation;y&&(p.envMap.value=y,li.copy(b),li.x*=-1,li.y*=-1,li.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(li.y*=-1,li.z*=-1),p.envMapRotation.value.setFromMatrix4(U0.makeRotationFromEuler(li)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,x,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=y*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,x){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ze&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const x=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function F0(r,t,e,n){let i={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,y){const b=y.program;n.uniformBlockBinding(x,b)}function c(x,y){let b=i[x.id];b===void 0&&(g(x),b=h(x),i[x.id]=b,x.addEventListener("dispose",p));const R=y.program;n.updateUBOMapping(x,R);const T=t.render.frame;s[x.id]!==T&&(d(x),s[x.id]=T)}function h(x){const y=u();x.__bindingPointIndex=y;const b=r.createBuffer(),R=x.__size,T=x.usage;return r.bindBuffer(r.UNIFORM_BUFFER,b),r.bufferData(r.UNIFORM_BUFFER,R,T),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,b),b}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const y=i[x.id],b=x.uniforms,R=x.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let T=0,A=b.length;T<A;T++){const I=Array.isArray(b[T])?b[T]:[b[T]];for(let w=0,_=I.length;w<_;w++){const C=I[w];if(f(C,T,w,R)===!0){const k=C.__offset,L=Array.isArray(C.value)?C.value:[C.value];let F=0;for(let B=0;B<L.length;B++){const D=L[B],$=v(D);typeof D=="number"||typeof D=="boolean"?(C.__data[0]=D,r.bufferSubData(r.UNIFORM_BUFFER,k+F,C.__data)):D.isMatrix3?(C.__data[0]=D.elements[0],C.__data[1]=D.elements[1],C.__data[2]=D.elements[2],C.__data[3]=0,C.__data[4]=D.elements[3],C.__data[5]=D.elements[4],C.__data[6]=D.elements[5],C.__data[7]=0,C.__data[8]=D.elements[6],C.__data[9]=D.elements[7],C.__data[10]=D.elements[8],C.__data[11]=0):(D.toArray(C.__data,F),F+=$.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,k,C.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(x,y,b,R){const T=x.value,A=y+"_"+b;if(R[A]===void 0)return typeof T=="number"||typeof T=="boolean"?R[A]=T:R[A]=T.clone(),!0;{const I=R[A];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return R[A]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function g(x){const y=x.uniforms;let b=0;const R=16;for(let A=0,I=y.length;A<I;A++){const w=Array.isArray(y[A])?y[A]:[y[A]];for(let _=0,C=w.length;_<C;_++){const k=w[_],L=Array.isArray(k.value)?k.value:[k.value];for(let F=0,B=L.length;F<B;F++){const D=L[F],$=v(D),V=b%R;V!==0&&R-V<$.boundary&&(b+=R-V),k.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=b,b+=$.storage}}}const T=b%R;return T>0&&(b+=R-T),x.__size=b,x.__cache={},this}function v(x){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function p(x){const y=x.target;y.removeEventListener("dispose",p);const b=o.indexOf(y.__bindingPointIndex);o.splice(b,1),r.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function m(){for(const x in i)r.deleteBuffer(i[x]);o=[],i={},s={}}return{bind:l,update:c,dispose:m}}class B0{constructor(t={}){const{canvas:e=Ru(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const f=new Uint32Array(4),g=new Int32Array(4);let v=null,p=null;const m=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=pn,this.toneMapping=Yn,this.toneMappingExposure=1;const y=this;let b=!1,R=0,T=0,A=null,I=-1,w=null;const _=new Te,C=new Te;let k=null;const L=new It(0);let F=0,B=e.width,D=e.height,$=1,V=null,J=null;const pt=new Te(0,0,B,D),dt=new Te(0,0,B,D);let ct=!1;const Xt=new La;let Y=!1,st=!1;const _t=new ne,ht=new N,zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let kt=!1;function Ft(){return A===null?$:1}let U=n;function K(E,z){return e.getContext(E,z)}try{const E={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Aa}`),e.addEventListener("webglcontextlost",St,!1),e.addEventListener("webglcontextrestored",j,!1),e.addEventListener("webglcontextcreationerror",Z,!1),U===null){const z="webgl2";if(U=K(z,E),U===null)throw K(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let et,at,it,rt,bt,yt,Bt,P,M,X,tt,Q,nt,Rt,mt,vt,Gt,lt,At,$t,Ut,xt,qt,jt;function ue(){et=new Xm(U),et.init(),xt=new C0(U,et),at=new km(U,et,t,xt),it=new T0(U),rt=new jm(U),bt=new u0,yt=new A0(U,et,it,bt,at,xt,rt),Bt=new Vm(y),P=new qm(y),M=new ef(U),qt=new Bm(U,M),X=new $m(U,M,rt,qt),tt=new Zm(U,X,M,rt),At=new Km(U,at,yt),vt=new Gm(bt),Q=new d0(y,Bt,P,et,at,qt,vt),nt=new O0(y,bt),Rt=new p0,mt=new _0(et),lt=new Fm(y,Bt,P,it,tt,d,l),Gt=new E0(y,tt,at),jt=new F0(U,rt,at,it),$t=new zm(U,et,rt),Ut=new Ym(U,et,rt),rt.programs=Q.programs,y.capabilities=at,y.extensions=et,y.properties=bt,y.renderLists=Rt,y.shadowMap=Gt,y.state=it,y.info=rt}ue();const O=new N0(y,U);this.xr=O,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const E=et.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=et.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(E){E!==void 0&&($=E,this.setSize(B,D,!1))},this.getSize=function(E){return E.set(B,D)},this.setSize=function(E,z,W=!0){if(O.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=E,D=z,e.width=Math.floor(E*$),e.height=Math.floor(z*$),W===!0&&(e.style.width=E+"px",e.style.height=z+"px"),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(B*$,D*$).floor()},this.setDrawingBufferSize=function(E,z,W){B=E,D=z,$=W,e.width=Math.floor(E*W),e.height=Math.floor(z*W),this.setViewport(0,0,E,z)},this.getCurrentViewport=function(E){return E.copy(_)},this.getViewport=function(E){return E.copy(pt)},this.setViewport=function(E,z,W,q){E.isVector4?pt.set(E.x,E.y,E.z,E.w):pt.set(E,z,W,q),it.viewport(_.copy(pt).multiplyScalar($).round())},this.getScissor=function(E){return E.copy(dt)},this.setScissor=function(E,z,W,q){E.isVector4?dt.set(E.x,E.y,E.z,E.w):dt.set(E,z,W,q),it.scissor(C.copy(dt).multiplyScalar($).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(E){it.setScissorTest(ct=E)},this.setOpaqueSort=function(E){V=E},this.setTransparentSort=function(E){J=E},this.getClearColor=function(E){return E.copy(lt.getClearColor())},this.setClearColor=function(){lt.setClearColor.apply(lt,arguments)},this.getClearAlpha=function(){return lt.getClearAlpha()},this.setClearAlpha=function(){lt.setClearAlpha.apply(lt,arguments)},this.clear=function(E=!0,z=!0,W=!0){let q=0;if(E){let G=!1;if(A!==null){const ut=A.texture.format;G=ut===_h||ut===xh||ut===yh}if(G){const ut=A.texture.type,Mt=ut===Zn||ut===es||ut===zr||ut===ns||ut===mh||ut===gh,Tt=lt.getClearColor(),Ct=lt.getClearAlpha(),Dt=Tt.r,Nt=Tt.g,Lt=Tt.b;Mt?(f[0]=Dt,f[1]=Nt,f[2]=Lt,f[3]=Ct,U.clearBufferuiv(U.COLOR,0,f)):(g[0]=Dt,g[1]=Nt,g[2]=Lt,g[3]=Ct,U.clearBufferiv(U.COLOR,0,g))}else q|=U.COLOR_BUFFER_BIT}z&&(q|=U.DEPTH_BUFFER_BIT),W&&(q|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",St,!1),e.removeEventListener("webglcontextrestored",j,!1),e.removeEventListener("webglcontextcreationerror",Z,!1),Rt.dispose(),mt.dispose(),bt.dispose(),Bt.dispose(),P.dispose(),tt.dispose(),qt.dispose(),jt.dispose(),Q.dispose(),O.dispose(),O.removeEventListener("sessionstart",cn),O.removeEventListener("sessionend",hn),ei.stop()};function St(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function j(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const E=rt.autoReset,z=Gt.enabled,W=Gt.autoUpdate,q=Gt.needsUpdate,G=Gt.type;ue(),rt.autoReset=E,Gt.enabled=z,Gt.autoUpdate=W,Gt.needsUpdate=q,Gt.type=G}function Z(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ft(E){const z=E.target;z.removeEventListener("dispose",ft),Ot(z)}function Ot(E){Zt(E),bt.remove(E)}function Zt(E){const z=bt.get(E).programs;z!==void 0&&(z.forEach(function(W){Q.releaseProgram(W)}),E.isShaderMaterial&&Q.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,W,q,G,ut){z===null&&(z=zt);const Mt=G.isMesh&&G.matrixWorld.determinant()<0,Tt=_d(E,z,W,q,G);it.setMaterial(q,Mt);let Ct=W.index,Dt=1;if(q.wireframe===!0){if(Ct=X.getWireframeAttribute(W),Ct===void 0)return;Dt=2}const Nt=W.drawRange,Lt=W.attributes.position;let Qt=Nt.start*Dt,he=(Nt.start+Nt.count)*Dt;ut!==null&&(Qt=Math.max(Qt,ut.start*Dt),he=Math.min(he,(ut.start+ut.count)*Dt)),Ct!==null?(Qt=Math.max(Qt,0),he=Math.min(he,Ct.count)):Lt!=null&&(Qt=Math.max(Qt,0),he=Math.min(he,Lt.count));const de=he-Qt;if(de<0||de===1/0)return;qt.setup(G,q,Tt,W,Ct);let ke,te=$t;if(Ct!==null&&(ke=M.get(Ct),te=Ut,te.setIndex(ke)),G.isMesh)q.wireframe===!0?(it.setLineWidth(q.wireframeLinewidth*Ft()),te.setMode(U.LINES)):te.setMode(U.TRIANGLES);else if(G.isLine){let Pt=q.linewidth;Pt===void 0&&(Pt=1),it.setLineWidth(Pt*Ft()),G.isLineSegments?te.setMode(U.LINES):G.isLineLoop?te.setMode(U.LINE_LOOP):te.setMode(U.LINE_STRIP)}else G.isPoints?te.setMode(U.POINTS):G.isSprite&&te.setMode(U.TRIANGLES);if(G.isBatchedMesh)G._multiDrawInstances!==null?te.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances):te.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else if(G.isInstancedMesh)te.renderInstances(Qt,de,G.count);else if(W.isInstancedBufferGeometry){const Pt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ie=Math.min(W.instanceCount,Pt);te.renderInstances(Qt,de,Ie)}else te.render(Qt,de)};function fe(E,z,W){E.transparent===!0&&E.side===We&&E.forceSinglePass===!1?(E.side=ze,E.needsUpdate=!0,Hs(E,z,W),E.side=Kn,E.needsUpdate=!0,Hs(E,z,W),E.side=We):Hs(E,z,W)}this.compile=function(E,z,W=null){W===null&&(W=E),p=mt.get(W),p.init(z),x.push(p),W.traverseVisible(function(G){G.isLight&&G.layers.test(z.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),E!==W&&E.traverseVisible(function(G){G.isLight&&G.layers.test(z.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();const q=new Set;return E.traverse(function(G){const ut=G.material;if(ut)if(Array.isArray(ut))for(let Mt=0;Mt<ut.length;Mt++){const Tt=ut[Mt];fe(Tt,W,G),q.add(Tt)}else fe(ut,W,G),q.add(ut)}),x.pop(),p=null,q},this.compileAsync=function(E,z,W=null){const q=this.compile(E,z,W);return new Promise(G=>{function ut(){if(q.forEach(function(Mt){bt.get(Mt).currentProgram.isReady()&&q.delete(Mt)}),q.size===0){G(E);return}setTimeout(ut,10)}et.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let Me=null;function ie(E){Me&&Me(E)}function cn(){ei.stop()}function hn(){ei.start()}const ei=new Ih;ei.setAnimationLoop(ie),typeof self<"u"&&ei.setContext(self),this.setAnimationLoop=function(E){Me=E,O.setAnimationLoop(E),E===null?ei.stop():ei.start()},O.addEventListener("sessionstart",cn),O.addEventListener("sessionend",hn),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),O.enabled===!0&&O.isPresenting===!0&&(O.cameraAutoUpdate===!0&&O.updateCamera(z),z=O.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,z,A),p=mt.get(E,x.length),p.init(z),x.push(p),_t.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Xt.setFromProjectionMatrix(_t),st=this.localClippingEnabled,Y=vt.init(this.clippingPlanes,st),v=Rt.get(E,m.length),v.init(),m.push(v),O.enabled===!0&&O.isPresenting===!0){const ut=y.xr.getDepthSensingMesh();ut!==null&&so(ut,z,-1/0,y.sortObjects)}so(E,z,0,y.sortObjects),v.finish(),y.sortObjects===!0&&v.sort(V,J),kt=O.enabled===!1||O.isPresenting===!1||O.hasDepthSensing()===!1,kt&&lt.addToRenderList(v,E),this.info.render.frame++,Y===!0&&vt.beginShadows();const W=p.state.shadowsArray;Gt.render(W,E,z),Y===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=v.opaque,G=v.transmissive;if(p.setupLights(),z.isArrayCamera){const ut=z.cameras;if(G.length>0)for(let Mt=0,Tt=ut.length;Mt<Tt;Mt++){const Ct=ut[Mt];Za(q,G,E,Ct)}kt&&lt.render(E);for(let Mt=0,Tt=ut.length;Mt<Tt;Mt++){const Ct=ut[Mt];Ka(v,E,Ct,Ct.viewport)}}else G.length>0&&Za(q,G,E,z),kt&&lt.render(E),Ka(v,E,z);A!==null&&(yt.updateMultisampleRenderTarget(A),yt.updateRenderTargetMipmap(A)),E.isScene===!0&&E.onAfterRender(y,E,z),qt.resetDefaultState(),I=-1,w=null,x.pop(),x.length>0?(p=x[x.length-1],Y===!0&&vt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?v=m[m.length-1]:v=null};function so(E,z,W,q){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Xt.intersectsSprite(E)){q&&ht.setFromMatrixPosition(E.matrixWorld).applyMatrix4(_t);const Mt=tt.update(E),Tt=E.material;Tt.visible&&v.push(E,Mt,Tt,W,ht.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Xt.intersectsObject(E))){const Mt=tt.update(E),Tt=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ht.copy(E.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),ht.copy(Mt.boundingSphere.center)),ht.applyMatrix4(E.matrixWorld).applyMatrix4(_t)),Array.isArray(Tt)){const Ct=Mt.groups;for(let Dt=0,Nt=Ct.length;Dt<Nt;Dt++){const Lt=Ct[Dt],Qt=Tt[Lt.materialIndex];Qt&&Qt.visible&&v.push(E,Mt,Qt,W,ht.z,Lt)}}else Tt.visible&&v.push(E,Mt,Tt,W,ht.z,null)}}const ut=E.children;for(let Mt=0,Tt=ut.length;Mt<Tt;Mt++)so(ut[Mt],z,W,q)}function Ka(E,z,W,q){const G=E.opaque,ut=E.transmissive,Mt=E.transparent;p.setupLightsView(W),Y===!0&&vt.setGlobalState(y.clippingPlanes,W),q&&it.viewport(_.copy(q)),G.length>0&&Vs(G,z,W),ut.length>0&&Vs(ut,z,W),Mt.length>0&&Vs(Mt,z,W),it.buffers.depth.setTest(!0),it.buffers.depth.setMask(!0),it.buffers.color.setMask(!0),it.setPolygonOffset(!1)}function Za(E,z,W,q){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new Jn(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?Kr:Zn,minFilter:yi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));const ut=p.state.transmissionRenderTarget[q.id],Mt=q.viewport||_;ut.setSize(Mt.z,Mt.w);const Tt=y.getRenderTarget();y.setRenderTarget(ut),y.getClearColor(L),F=y.getClearAlpha(),F<1&&y.setClearColor(16777215,.5),kt?lt.render(W):y.clear();const Ct=y.toneMapping;y.toneMapping=Yn;const Dt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),Y===!0&&vt.setGlobalState(y.clippingPlanes,q),Vs(E,W,q),yt.updateMultisampleRenderTarget(ut),yt.updateRenderTargetMipmap(ut),et.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let Lt=0,Qt=z.length;Lt<Qt;Lt++){const he=z[Lt],de=he.object,ke=he.geometry,te=he.material,Pt=he.group;if(te.side===We&&de.layers.test(q.layers)){const Ie=te.side;te.side=ze,te.needsUpdate=!0,Ja(de,W,q,ke,te,Pt),te.side=Ie,te.needsUpdate=!0,Nt=!0}}Nt===!0&&(yt.updateMultisampleRenderTarget(ut),yt.updateRenderTargetMipmap(ut))}y.setRenderTarget(Tt),y.setClearColor(L,F),Dt!==void 0&&(q.viewport=Dt),y.toneMapping=Ct}function Vs(E,z,W){const q=z.isScene===!0?z.overrideMaterial:null;for(let G=0,ut=E.length;G<ut;G++){const Mt=E[G],Tt=Mt.object,Ct=Mt.geometry,Dt=q===null?Mt.material:q,Nt=Mt.group;Tt.layers.test(W.layers)&&Ja(Tt,z,W,Ct,Dt,Nt)}}function Ja(E,z,W,q,G,ut){E.onBeforeRender(y,z,W,q,G,ut),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),G.onBeforeRender(y,z,W,q,E,ut),G.transparent===!0&&G.side===We&&G.forceSinglePass===!1?(G.side=ze,G.needsUpdate=!0,y.renderBufferDirect(W,z,q,G,E,ut),G.side=Kn,G.needsUpdate=!0,y.renderBufferDirect(W,z,q,G,E,ut),G.side=We):y.renderBufferDirect(W,z,q,G,E,ut),E.onAfterRender(y,z,W,q,G,ut)}function Hs(E,z,W){z.isScene!==!0&&(z=zt);const q=bt.get(E),G=p.state.lights,ut=p.state.shadowsArray,Mt=G.state.version,Tt=Q.getParameters(E,G.state,ut,z,W),Ct=Q.getProgramCacheKey(Tt);let Dt=q.programs;q.environment=E.isMeshStandardMaterial?z.environment:null,q.fog=z.fog,q.envMap=(E.isMeshStandardMaterial?P:Bt).get(E.envMap||q.environment),q.envMapRotation=q.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,Dt===void 0&&(E.addEventListener("dispose",ft),Dt=new Map,q.programs=Dt);let Nt=Dt.get(Ct);if(Nt!==void 0){if(q.currentProgram===Nt&&q.lightsStateVersion===Mt)return tl(E,Tt),Nt}else Tt.uniforms=Q.getUniforms(E),E.onBuild(W,Tt,y),E.onBeforeCompile(Tt,y),Nt=Q.acquireProgram(Tt,Ct),Dt.set(Ct,Nt),q.uniforms=Tt.uniforms;const Lt=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Lt.clippingPlanes=vt.uniform),tl(E,Tt),q.needsLights=Sd(E),q.lightsStateVersion=Mt,q.needsLights&&(Lt.ambientLightColor.value=G.state.ambient,Lt.lightProbe.value=G.state.probe,Lt.directionalLights.value=G.state.directional,Lt.directionalLightShadows.value=G.state.directionalShadow,Lt.spotLights.value=G.state.spot,Lt.spotLightShadows.value=G.state.spotShadow,Lt.rectAreaLights.value=G.state.rectArea,Lt.ltc_1.value=G.state.rectAreaLTC1,Lt.ltc_2.value=G.state.rectAreaLTC2,Lt.pointLights.value=G.state.point,Lt.pointLightShadows.value=G.state.pointShadow,Lt.hemisphereLights.value=G.state.hemi,Lt.directionalShadowMap.value=G.state.directionalShadowMap,Lt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Lt.spotShadowMap.value=G.state.spotShadowMap,Lt.spotLightMatrix.value=G.state.spotLightMatrix,Lt.spotLightMap.value=G.state.spotLightMap,Lt.pointShadowMap.value=G.state.pointShadowMap,Lt.pointShadowMatrix.value=G.state.pointShadowMatrix),q.currentProgram=Nt,q.uniformsList=null,Nt}function Qa(E){if(E.uniformsList===null){const z=E.currentProgram.getUniforms();E.uniformsList=Ir.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function tl(E,z){const W=bt.get(E);W.outputColorSpace=z.outputColorSpace,W.batching=z.batching,W.batchingColor=z.batchingColor,W.instancing=z.instancing,W.instancingColor=z.instancingColor,W.instancingMorph=z.instancingMorph,W.skinning=z.skinning,W.morphTargets=z.morphTargets,W.morphNormals=z.morphNormals,W.morphColors=z.morphColors,W.morphTargetsCount=z.morphTargetsCount,W.numClippingPlanes=z.numClippingPlanes,W.numIntersection=z.numClipIntersection,W.vertexAlphas=z.vertexAlphas,W.vertexTangents=z.vertexTangents,W.toneMapping=z.toneMapping}function _d(E,z,W,q,G){z.isScene!==!0&&(z=zt),yt.resetTextureUnits();const ut=z.fog,Mt=q.isMeshStandardMaterial?z.environment:null,Tt=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Qn,Ct=(q.isMeshStandardMaterial?P:Bt).get(q.envMap||Mt),Dt=q.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Nt=!!W.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Lt=!!W.morphAttributes.position,Qt=!!W.morphAttributes.normal,he=!!W.morphAttributes.color;let de=Yn;q.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(de=y.toneMapping);const ke=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,te=ke!==void 0?ke.length:0,Pt=bt.get(q),Ie=p.state.lights;if(Y===!0&&(st===!0||E!==w)){const je=E===w&&q.id===I;vt.setState(q,E,je)}let se=!1;q.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==Ie.state.version||Pt.outputColorSpace!==Tt||G.isBatchedMesh&&Pt.batching===!1||!G.isBatchedMesh&&Pt.batching===!0||G.isBatchedMesh&&Pt.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Pt.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Pt.instancing===!1||!G.isInstancedMesh&&Pt.instancing===!0||G.isSkinnedMesh&&Pt.skinning===!1||!G.isSkinnedMesh&&Pt.skinning===!0||G.isInstancedMesh&&Pt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Pt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Pt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Pt.instancingMorph===!1&&G.morphTexture!==null||Pt.envMap!==Ct||q.fog===!0&&Pt.fog!==ut||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==vt.numPlanes||Pt.numIntersection!==vt.numIntersection)||Pt.vertexAlphas!==Dt||Pt.vertexTangents!==Nt||Pt.morphTargets!==Lt||Pt.morphNormals!==Qt||Pt.morphColors!==he||Pt.toneMapping!==de||Pt.morphTargetsCount!==te)&&(se=!0):(se=!0,Pt.__version=q.version);let _n=Pt.currentProgram;se===!0&&(_n=Hs(q,z,G));let Ws=!1,ni=!1,ro=!1;const we=_n.getUniforms(),Fn=Pt.uniforms;if(it.useProgram(_n.program)&&(Ws=!0,ni=!0,ro=!0),q.id!==I&&(I=q.id,ni=!0),Ws||w!==E){we.setValue(U,"projectionMatrix",E.projectionMatrix),we.setValue(U,"viewMatrix",E.matrixWorldInverse);const je=we.map.cameraPosition;je!==void 0&&je.setValue(U,ht.setFromMatrixPosition(E.matrixWorld)),at.logarithmicDepthBuffer&&we.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&we.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),w!==E&&(w=E,ni=!0,ro=!0)}if(G.isSkinnedMesh){we.setOptional(U,G,"bindMatrix"),we.setOptional(U,G,"bindMatrixInverse");const je=G.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),we.setValue(U,"boneTexture",je.boneTexture,yt))}G.isBatchedMesh&&(we.setOptional(U,G,"batchingTexture"),we.setValue(U,"batchingTexture",G._matricesTexture,yt),we.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&we.setValue(U,"batchingColorTexture",G._colorsTexture,yt));const oo=W.morphAttributes;if((oo.position!==void 0||oo.normal!==void 0||oo.color!==void 0)&&At.update(G,W,_n),(ni||Pt.receiveShadow!==G.receiveShadow)&&(Pt.receiveShadow=G.receiveShadow,we.setValue(U,"receiveShadow",G.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Fn.envMap.value=Ct,Fn.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&z.environment!==null&&(Fn.envMapIntensity.value=z.environmentIntensity),ni&&(we.setValue(U,"toneMappingExposure",y.toneMappingExposure),Pt.needsLights&&bd(Fn,ro),ut&&q.fog===!0&&nt.refreshFogUniforms(Fn,ut),nt.refreshMaterialUniforms(Fn,q,$,D,p.state.transmissionRenderTarget[E.id]),Ir.upload(U,Qa(Pt),Fn,yt)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ir.upload(U,Qa(Pt),Fn,yt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&we.setValue(U,"center",G.center),we.setValue(U,"modelViewMatrix",G.modelViewMatrix),we.setValue(U,"normalMatrix",G.normalMatrix),we.setValue(U,"modelMatrix",G.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const je=q.uniformsGroups;for(let ao=0,Md=je.length;ao<Md;ao++){const el=je[ao];jt.update(el,_n),jt.bind(el,_n)}}return _n}function bd(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function Sd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(E,z,W){bt.get(E.texture).__webglTexture=z,bt.get(E.depthTexture).__webglTexture=W;const q=bt.get(E);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=W===void 0,q.__autoAllocateDepthBuffer||et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,z){const W=bt.get(E);W.__webglFramebuffer=z,W.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,W=0){A=E,R=z,T=W;let q=!0,G=null,ut=!1,Mt=!1;if(E){const Ct=bt.get(E);Ct.__useDefaultFramebuffer!==void 0?(it.bindFramebuffer(U.FRAMEBUFFER,null),q=!1):Ct.__webglFramebuffer===void 0?yt.setupRenderTarget(E):Ct.__hasExternalTextures&&yt.rebindTextures(E,bt.get(E.texture).__webglTexture,bt.get(E.depthTexture).__webglTexture);const Dt=E.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(Mt=!0);const Nt=bt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Nt[z])?G=Nt[z][W]:G=Nt[z],ut=!0):E.samples>0&&yt.useMultisampledRTT(E)===!1?G=bt.get(E).__webglMultisampledFramebuffer:Array.isArray(Nt)?G=Nt[W]:G=Nt,_.copy(E.viewport),C.copy(E.scissor),k=E.scissorTest}else _.copy(pt).multiplyScalar($).floor(),C.copy(dt).multiplyScalar($).floor(),k=ct;if(it.bindFramebuffer(U.FRAMEBUFFER,G)&&q&&it.drawBuffers(E,G),it.viewport(_),it.scissor(C),it.setScissorTest(k),ut){const Ct=bt.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ct.__webglTexture,W)}else if(Mt){const Ct=bt.get(E.texture),Dt=z||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ct.__webglTexture,W||0,Dt)}I=-1},this.readRenderTargetPixels=function(E,z,W,q,G,ut,Mt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=bt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Mt!==void 0&&(Tt=Tt[Mt]),Tt){it.bindFramebuffer(U.FRAMEBUFFER,Tt);try{const Ct=E.texture,Dt=Ct.format,Nt=Ct.type;if(!at.textureFormatReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!at.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-q&&W>=0&&W<=E.height-G&&U.readPixels(z,W,q,G,xt.convert(Dt),xt.convert(Nt),ut)}finally{const Ct=A!==null?bt.get(A).__webglFramebuffer:null;it.bindFramebuffer(U.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(E,z,W,q,G,ut,Mt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=bt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Mt!==void 0&&(Tt=Tt[Mt]),Tt){it.bindFramebuffer(U.FRAMEBUFFER,Tt);try{const Ct=E.texture,Dt=Ct.format,Nt=Ct.type;if(!at.textureFormatReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!at.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=E.width-q&&W>=0&&W<=E.height-G){const Lt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Lt),U.bufferData(U.PIXEL_PACK_BUFFER,ut.byteLength,U.STREAM_READ),U.readPixels(z,W,q,G,xt.convert(Dt),xt.convert(Nt),0),U.flush();const Qt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);await Pu(U,Qt,4);try{U.bindBuffer(U.PIXEL_PACK_BUFFER,Lt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ut)}finally{U.deleteBuffer(Lt),U.deleteSync(Qt)}return ut}}finally{const Ct=A!==null?bt.get(A).__webglFramebuffer:null;it.bindFramebuffer(U.FRAMEBUFFER,Ct)}}},this.copyFramebufferToTexture=function(E,z=null,W=0){E.isTexture!==!0&&(console.warn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,E=arguments[1]);const q=Math.pow(2,-W),G=Math.floor(E.image.width*q),ut=Math.floor(E.image.height*q),Mt=z!==null?z.x:0,Tt=z!==null?z.y:0;yt.setTexture2D(E,0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,Mt,Tt,G,ut),it.unbindTexture()},this.copyTextureToTexture=function(E,z,W=null,q=null,G=0){E.isTexture!==!0&&(console.warn("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,E=arguments[1],z=arguments[2],G=arguments[3]||0,W=null);let ut,Mt,Tt,Ct,Dt,Nt;W!==null?(ut=W.max.x-W.min.x,Mt=W.max.y-W.min.y,Tt=W.min.x,Ct=W.min.y):(ut=E.image.width,Mt=E.image.height,Tt=0,Ct=0),q!==null?(Dt=q.x,Nt=q.y):(Dt=0,Nt=0);const Lt=xt.convert(z.format),Qt=xt.convert(z.type);yt.setTexture2D(z,0),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,z.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,z.unpackAlignment);const he=U.getParameter(U.UNPACK_ROW_LENGTH),de=U.getParameter(U.UNPACK_IMAGE_HEIGHT),ke=U.getParameter(U.UNPACK_SKIP_PIXELS),te=U.getParameter(U.UNPACK_SKIP_ROWS),Pt=U.getParameter(U.UNPACK_SKIP_IMAGES),Ie=E.isCompressedTexture?E.mipmaps[G]:E.image;U.pixelStorei(U.UNPACK_ROW_LENGTH,Ie.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ie.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Tt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ct),E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,G,Dt,Nt,ut,Mt,Lt,Qt,Ie.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,G,Dt,Nt,Ie.width,Ie.height,Lt,Ie.data):U.texSubImage2D(U.TEXTURE_2D,G,Dt,Nt,Lt,Qt,Ie),U.pixelStorei(U.UNPACK_ROW_LENGTH,he),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,de),U.pixelStorei(U.UNPACK_SKIP_PIXELS,ke),U.pixelStorei(U.UNPACK_SKIP_ROWS,te),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Pt),G===0&&z.generateMipmaps&&U.generateMipmap(U.TEXTURE_2D),it.unbindTexture()},this.copyTextureToTexture3D=function(E,z,W=null,q=null,G=0){E.isTexture!==!0&&(console.warn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,q=arguments[1]||null,E=arguments[2],z=arguments[3],G=arguments[4]||0);let ut,Mt,Tt,Ct,Dt,Nt,Lt,Qt,he;const de=E.isCompressedTexture?E.mipmaps[G]:E.image;W!==null?(ut=W.max.x-W.min.x,Mt=W.max.y-W.min.y,Tt=W.max.z-W.min.z,Ct=W.min.x,Dt=W.min.y,Nt=W.min.z):(ut=de.width,Mt=de.height,Tt=de.depth,Ct=0,Dt=0,Nt=0),q!==null?(Lt=q.x,Qt=q.y,he=q.z):(Lt=0,Qt=0,he=0);const ke=xt.convert(z.format),te=xt.convert(z.type);let Pt;if(z.isData3DTexture)yt.setTexture3D(z,0),Pt=U.TEXTURE_3D;else if(z.isDataArrayTexture||z.isCompressedArrayTexture)yt.setTexture2DArray(z,0),Pt=U.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,z.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,z.unpackAlignment);const Ie=U.getParameter(U.UNPACK_ROW_LENGTH),se=U.getParameter(U.UNPACK_IMAGE_HEIGHT),_n=U.getParameter(U.UNPACK_SKIP_PIXELS),Ws=U.getParameter(U.UNPACK_SKIP_ROWS),ni=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,de.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,de.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ct),U.pixelStorei(U.UNPACK_SKIP_ROWS,Dt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Nt),E.isDataTexture||E.isData3DTexture?U.texSubImage3D(Pt,G,Lt,Qt,he,ut,Mt,Tt,ke,te,de.data):z.isCompressedArrayTexture?U.compressedTexSubImage3D(Pt,G,Lt,Qt,he,ut,Mt,Tt,ke,de.data):U.texSubImage3D(Pt,G,Lt,Qt,he,ut,Mt,Tt,ke,te,de),U.pixelStorei(U.UNPACK_ROW_LENGTH,Ie),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,se),U.pixelStorei(U.UNPACK_SKIP_PIXELS,_n),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ws),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ni),G===0&&z.generateMipmaps&&U.generateMipmap(Pt),it.unbindTexture()},this.initRenderTarget=function(E){bt.get(E).__webglFramebuffer===void 0&&yt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?yt.setTextureCube(E,0):E.isData3DTexture?yt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?yt.setTexture2DArray(E,0):yt.setTexture2D(E,0),it.unbindTexture()},this.resetState=function(){R=0,T=0,A=null,it.reset(),qt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===Ca?"display-p3":"srgb",e.unpackColorSpace=ee.workingColorSpace===Zr?"display-p3":"srgb"}}class Na{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new It(t),this.density=e}clone(){return new Na(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class zh extends pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xe,this.environmentIntensity=1,this.environmentRotation=new Xe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class z0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=pa,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Un()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return Ra("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Un()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Un()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const De=new N;class qr{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=gn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=re(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=gn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=gn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=gn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=gn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array),i=re(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array),i=re(i,this.array),s=re(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new Le(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new qr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class kh extends ti{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ki;const us=new N,Gi=new N,Vi=new N,Hi=new ot,fs=new ot,Gh=new ne,fr=new N,ps=new N,pr=new N,_c=new ot,Vo=new ot,bc=new ot;class k0 extends pe{constructor(t=new kh){if(super(),this.isSprite=!0,this.type="Sprite",ki===void 0){ki=new Se;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new z0(e,5);ki.setIndex([0,1,2,0,2,3]),ki.setAttribute("position",new qr(n,3,0,!1)),ki.setAttribute("uv",new qr(n,2,3,!1))}this.geometry=ki,this.material=t,this.center=new ot(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gi.setFromMatrixScale(this.matrixWorld),Gh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Vi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gi.multiplyScalar(-Vi.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const o=this.center;mr(fr.set(-.5,-.5,0),Vi,o,Gi,i,s),mr(ps.set(.5,-.5,0),Vi,o,Gi,i,s),mr(pr.set(.5,.5,0),Vi,o,Gi,i,s),_c.set(0,0),Vo.set(1,0),bc.set(1,1);let a=t.ray.intersectTriangle(fr,ps,pr,!1,us);if(a===null&&(mr(ps.set(-.5,.5,0),Vi,o,Gi,i,s),Vo.set(0,1),a=t.ray.intersectTriangle(fr,pr,ps,!1,us),a===null))return;const l=t.ray.origin.distanceTo(us);l<t.near||l>t.far||e.push({distance:l,point:us.clone(),uv:rn.getInterpolation(us,fr,ps,pr,_c,Vo,bc,new ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function mr(r,t,e,n,i,s){Hi.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(fs.x=s*Hi.x-i*Hi.y,fs.y=i*Hi.x+s*Hi.y):fs.copy(Hi),r.copy(t),r.x+=fs.x,r.y+=fs.y,r.applyMatrix4(Gh)}class G0 extends Pe{constructor(t=null,e=1,n=1,i,s,o,a,l,c=Be,h=Be,u,d){super(null,o,a,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Sc extends Le{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Wi=new ne,Mc=new ne,gr=[],wc=new bi,V0=new ne,ms=new Yt,gs=new Si;class H0 extends Yt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Sc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,V0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wi),wc.copy(t.boundingBox).applyMatrix4(Wi),this.boundingBox.union(wc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Si),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wi),gs.copy(t.boundingSphere).applyMatrix4(Wi),this.boundingSphere.union(gs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(ms.geometry=this.geometry,ms.material=this.material,ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gs.copy(this.boundingSphere),gs.applyMatrix4(n),t.ray.intersectsSphere(gs)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Wi),Mc.multiplyMatrices(n,Wi),ms.matrixWorld=Mc,ms.raycast(t,gr);for(let o=0,a=gr.length;o<a;o++){const l=gr[o];l.instanceId=s,l.object=this,e.push(l)}gr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Sc(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new G0(new Float32Array(i*this.count),i,this.count,vh,In));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Ua extends ti{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new It(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Xr=new N,$r=new N,Ec=new ne,vs=new Jr,vr=new Si,Ho=new N,Tc=new N;class Vh extends pe{constructor(t=new Se,e=new Ua){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)Xr.fromBufferAttribute(e,i-1),$r.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Xr.distanceTo($r);t.setAttribute("lineDistance",new le(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vr.copy(n.boundingSphere),vr.applyMatrix4(i),vr.radius+=s,t.ray.intersectsSphere(vr)===!1)return;Ec.copy(i).invert(),vs.copy(t.ray).applyMatrix4(Ec);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=f,p=g-1;v<p;v+=c){const m=h.getX(v),x=h.getX(v+1),y=yr(this,t,vs,l,m,x);y&&e.push(y)}if(this.isLineLoop){const v=h.getX(g-1),p=h.getX(f),m=yr(this,t,vs,l,v,p);m&&e.push(m)}}else{const f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let v=f,p=g-1;v<p;v+=c){const m=yr(this,t,vs,l,v,v+1);m&&e.push(m)}if(this.isLineLoop){const v=yr(this,t,vs,l,g-1,f);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function yr(r,t,e,n,i,s){const o=r.geometry.attributes.position;if(Xr.fromBufferAttribute(o,i),$r.fromBufferAttribute(o,s),e.distanceSqToSegment(Xr,$r,Ho,Tc)>n)return;Ho.applyMatrix4(r.matrixWorld);const l=t.ray.origin.distanceTo(Ho);if(!(l<t.near||l>t.far))return{distance:l,point:Tc.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,object:r}}const Ac=new N,Cc=new N;class W0 extends Vh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)Ac.fromBufferAttribute(e,i),Cc.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ac.distanceTo(Cc);t.setAttribute("lineDistance",new le(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Oa extends ti{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Rc=new ne,va=new Jr,xr=new Si,_r=new N;class Hh extends pe{constructor(t=new Se,e=new Oa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xr.copy(n.boundingSphere),xr.applyMatrix4(i),xr.radius+=s,t.ray.intersectsSphere(xr)===!1)return;Rc.copy(i).invert(),va.copy(t.ray).applyMatrix4(Rc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,v=f;g<v;g++){const p=c.getX(g);_r.fromBufferAttribute(u,p),Pc(_r,p,l,i,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,v=f;g<v;g++)_r.fromBufferAttribute(u,g),Pc(_r,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Pc(r,t,e,n,i,s,o){const a=va.distanceSqToPoint(r);if(a<e){const l=new N;va.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,object:o})}}class q0 extends Pe{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class xn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);const h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new ot:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new N,i=[],s=[],o=[],a=new N,l=new ne;for(let f=0;f<=t;f++){const g=f/t;i[f]=this.getTangentAt(g,new N)}s[0]=new N,o[0]=new N;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Re(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(Re(s[0].dot(s[t]),-1,1));f/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Fa extends xn{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ot){const n=e,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class X0 extends Fa{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ba(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let d=(o-s)/c-(a-s)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(s){const o=s*s,a=o*s;return r+t*s+e*o+n*a}}}const br=new N,Wo=new Ba,qo=new Ba,Xo=new Ba;class $0 extends xn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new N){const n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(br.subVectors(i[0],i[1]).add(i[0]),c=br);const u=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(br.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=br),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),Wo.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,p),qo.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,p),Xo.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,p)}else this.curveType==="catmullrom"&&(Wo.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),qo.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Xo.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Wo.calc(l),qo.calc(l),Xo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new N().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Lc(r,t,e,n,i){const s=(n-t)*.5,o=(i-e)*.5,a=r*r,l=r*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*r+e}function Y0(r,t){const e=1-r;return e*e*t}function j0(r,t){return 2*(1-r)*r*t}function K0(r,t){return r*r*t}function Cs(r,t,e,n){return Y0(r,t)+j0(r,e)+K0(r,n)}function Z0(r,t){const e=1-r;return e*e*e*t}function J0(r,t){const e=1-r;return 3*e*e*r*t}function Q0(r,t){return 3*(1-r)*r*r*t}function tv(r,t){return r*r*r*t}function Rs(r,t,e,n,i){return Z0(r,t)+J0(r,e)+Q0(r,n)+tv(r,i)}class Wh extends xn{constructor(t=new ot,e=new ot,n=new ot,i=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ot){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Rs(t,i.x,s.x,o.x,a.x),Rs(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ev extends xn{constructor(t=new N,e=new N,n=new N,i=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new N){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Rs(t,i.x,s.x,o.x,a.x),Rs(t,i.y,s.y,o.y,a.y),Rs(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class qh extends xn{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class nv extends xn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Xh extends xn{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(Cs(t,i.x,s.x,o.x),Cs(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class iv extends xn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(Cs(t,i.x,s.x,o.x),Cs(t,i.y,s.y,o.y),Cs(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $h extends xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){const n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Lc(a,l.x,c.x,h.x,u.x),Lc(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new ot().fromArray(i))}return this}}var ya=Object.freeze({__proto__:null,ArcCurve:X0,CatmullRomCurve3:$0,CubicBezierCurve:Wh,CubicBezierCurve3:ev,EllipseCurve:Fa,LineCurve:qh,LineCurve3:nv,QuadraticBezierCurve:Xh,QuadraticBezierCurve3:iv,SplineCurve:$h});class sv extends xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ya[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const o=s[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new ya[i.type]().fromJSON(i))}return this}}class Ic extends sv{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new qh(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const s=new Xh(this.currentPoint.clone(),new ot(t,e),new ot(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,o){const a=new Wh(this.currentPoint.clone(),new ot(t,e),new ot(n,i),new ot(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new $h(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,s,o),this}absarc(t,e,n,i,s,o){return this.absellipse(t,e,n,n,i,s,o),this}ellipse(t,e,n,i,s,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,s,o,a,l),this}absellipse(t,e,n,i,s,o,a,l){const c=new Fa(t,e,n,i,s,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class za extends Se{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const s=[],o=[],a=[],l=[],c=new N,h=new ot;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new le(o,3)),this.setAttribute("normal",new le(a,3)),this.setAttribute("uv",new le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new za(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class xi extends Se{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],d=[],f=[];let g=0;const v=[],p=n/2;let m=0;x(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new le(u,3)),this.setAttribute("normal",new le(d,3)),this.setAttribute("uv",new le(f,2));function x(){const b=new N,R=new N;let T=0;const A=(e-t)/n;for(let I=0;I<=s;I++){const w=[],_=I/s,C=_*(e-t)+t;for(let k=0;k<=i;k++){const L=k/i,F=L*l+a,B=Math.sin(F),D=Math.cos(F);R.x=C*B,R.y=-_*n+p,R.z=C*D,u.push(R.x,R.y,R.z),b.set(B,A,D).normalize(),d.push(b.x,b.y,b.z),f.push(L,1-_),w.push(g++)}v.push(w)}for(let I=0;I<i;I++)for(let w=0;w<s;w++){const _=v[w][I],C=v[w+1][I],k=v[w+1][I+1],L=v[w][I+1];h.push(_,C,L),h.push(C,k,L),T+=6}c.addGroup(m,T,0),m+=T}function y(b){const R=g,T=new ot,A=new N;let I=0;const w=b===!0?t:e,_=b===!0?1:-1;for(let k=1;k<=i;k++)u.push(0,p*_,0),d.push(0,_,0),f.push(.5,.5),g++;const C=g;for(let k=0;k<=i;k++){const F=k/i*l+a,B=Math.cos(F),D=Math.sin(F);A.x=w*D,A.y=p*_,A.z=w*B,u.push(A.x,A.y,A.z),d.push(0,_,0),T.x=B*.5+.5,T.y=D*.5*_+.5,f.push(T.x,T.y),g++}for(let k=0;k<i;k++){const L=R+k,F=C+k;b===!0?h.push(F,F+1,L):h.push(F+1,F,L),I+=3}c.addGroup(m,I,b===!0?1:2),m+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xi(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}let Yh=class extends Ic{constructor(t){super(t),this.uuid=Un(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Ic().fromJSON(i))}return this}};const rv={triangulate:function(r,t,e=2){const n=t&&t.length,i=n?t[0]*e:r.length;let s=jh(r,0,i,e,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c,h,u,d,f;if(n&&(s=hv(r,t,s,e)),r.length>80*e){a=c=r[0],l=h=r[1];for(let g=e;g<i;g+=e)u=r[g],d=r[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return Us(s,o,e,a,l,f,0),o}};function jh(r,t,e,n,i){let s,o;if(i===bv(r,t,e,n)>0)for(s=t;s<e;s+=n)o=Dc(s,r[s],r[s+1],o);else for(s=e-n;s>=t;s-=n)o=Dc(s,r[s],r[s+1],o);return o&&to(o,o.next)&&(Fs(o),o=o.next),o}function _i(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(to(e,e.next)||ce(e.prev,e,e.next)===0)){if(Fs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Us(r,t,e,n,i,s,o){if(!r)return;!o&&s&&mv(r,n,i,s);let a=r,l,c;for(;r.prev!==r.next;){if(l=r.prev,c=r.next,s?av(r,n,i,s):ov(r)){t.push(l.i/e|0),t.push(r.i/e|0),t.push(c.i/e|0),Fs(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=lv(_i(r),t,e),Us(r,t,e,n,i,s,2)):o===2&&cv(r,t,e,n,i,s):Us(_i(r),t,e,n,i,s,1);break}}}function ov(r){const t=r.prev,e=r,n=r.next;if(ce(t,e,n)>=0)return!1;const i=t.x,s=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=i<s?i<o?i:o:s<o?s:o,u=a<l?a<c?a:c:l<c?l:c,d=i>s?i>o?i:o:s>o?s:o,f=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&ji(i,a,s,l,o,c,g.x,g.y)&&ce(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function av(r,t,e,n){const i=r.prev,s=r,o=r.next;if(ce(i,s,o)>=0)return!1;const a=i.x,l=s.x,c=o.x,h=i.y,u=s.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,v=a>l?a>c?a:c:l>c?l:c,p=h>u?h>d?h:d:u>d?u:d,m=xa(f,g,t,e,n),x=xa(v,p,t,e,n);let y=r.prevZ,b=r.nextZ;for(;y&&y.z>=m&&b&&b.z<=x;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=p&&y!==i&&y!==o&&ji(a,h,l,u,c,d,y.x,y.y)&&ce(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=f&&b.x<=v&&b.y>=g&&b.y<=p&&b!==i&&b!==o&&ji(a,h,l,u,c,d,b.x,b.y)&&ce(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=m;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=p&&y!==i&&y!==o&&ji(a,h,l,u,c,d,y.x,y.y)&&ce(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=x;){if(b.x>=f&&b.x<=v&&b.y>=g&&b.y<=p&&b!==i&&b!==o&&ji(a,h,l,u,c,d,b.x,b.y)&&ce(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function lv(r,t,e){let n=r;do{const i=n.prev,s=n.next.next;!to(i,s)&&Kh(i,n,n.next,s)&&Os(i,s)&&Os(s,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),Fs(n),Fs(n.next),n=r=s),n=n.next}while(n!==r);return _i(n)}function cv(r,t,e,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&yv(o,a)){let l=Zh(o,a);o=_i(o,o.next),l=_i(l,l.next),Us(o,t,e,n,i,s,0),Us(l,t,e,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function hv(r,t,e,n){const i=[];let s,o,a,l,c;for(s=0,o=t.length;s<o;s++)a=t[s]*n,l=s<o-1?t[s+1]*n:r.length,c=jh(r,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(vv(c));for(i.sort(dv),s=0;s<i.length;s++)e=uv(i[s],e);return e}function dv(r,t){return r.x-t.x}function uv(r,t){const e=fv(r,t);if(!e)return t;const n=Zh(e,r);return _i(n,n.next),_i(e,e.next)}function fv(r,t){let e=t,n=-1/0,i;const s=r.x,o=r.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=s&&d>n&&(n=d,i=e.x<e.next.x?e:e.next,d===s))return i}e=e.next}while(e!==t);if(!i)return null;const a=i,l=i.x,c=i.y;let h=1/0,u;e=i;do s>=e.x&&e.x>=l&&s!==e.x&&ji(o<c?s:n,o,l,c,o<c?n:s,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(s-e.x),Os(e,r)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&pv(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function pv(r,t){return ce(r.prev,r,t.prev)<0&&ce(t.next,r,r.next)<0}function mv(r,t,e,n){let i=r;do i.z===0&&(i.z=xa(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,gv(i)}function gv(r){let t,e,n,i,s,o,a,l,c=1;do{for(e=r,r=null,s=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;e=n}s.nextZ=null,c*=2}while(o>1);return r}function xa(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function vv(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function ji(r,t,e,n,i,s,o,a){return(i-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(i-o)*(n-a)}function yv(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!xv(r,t)&&(Os(r,t)&&Os(t,r)&&_v(r,t)&&(ce(r.prev,r,t.prev)||ce(r,t.prev,t))||to(r,t)&&ce(r.prev,r,r.next)>0&&ce(t.prev,t,t.next)>0)}function ce(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function to(r,t){return r.x===t.x&&r.y===t.y}function Kh(r,t,e,n){const i=Mr(ce(r,t,e)),s=Mr(ce(r,t,n)),o=Mr(ce(e,n,r)),a=Mr(ce(e,n,t));return!!(i!==s&&o!==a||i===0&&Sr(r,e,t)||s===0&&Sr(r,n,t)||o===0&&Sr(e,r,n)||a===0&&Sr(e,t,n))}function Sr(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function Mr(r){return r>0?1:r<0?-1:0}function xv(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&Kh(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function Os(r,t){return ce(r.prev,r,r.next)<0?ce(r,t,r.next)>=0&&ce(r,r.prev,t)>=0:ce(r,t,r.prev)<0||ce(r,r.next,t)<0}function _v(r,t){let e=r,n=!1;const i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function Zh(r,t){const e=new _a(r.i,r.x,r.y),n=new _a(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Dc(r,t,e,n){const i=new _a(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Fs(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function _a(r,t,e){this.i=r,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function bv(r,t,e,n){let i=0;for(let s=t,o=e-n;s<e;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}class Ps{static area(t){const e=t.length;let n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return Ps.area(t)<0}static triangulateShape(t,e){const n=[],i=[],s=[];Nc(t),Uc(n,t);let o=t.length;e.forEach(Nc);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Uc(n,e[l]);const a=rv.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Nc(r){const t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function Uc(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}class ka extends Se{constructor(t=new Yh([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],s=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new le(i,3)),this.setAttribute("uv",new le(s,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:Sv;let y,b=!1,R,T,A,I;m&&(y=m.getSpacedPoints(h),b=!0,d=!1,R=m.computeFrenetFrames(h,!1),T=new N,A=new N,I=new N),d||(p=0,f=0,g=0,v=0);const w=a.extractPoints(c);let _=w.shape;const C=w.holes;if(!Ps.isClockWise(_)){_=_.reverse();for(let K=0,et=C.length;K<et;K++){const at=C[K];Ps.isClockWise(at)&&(C[K]=at.reverse())}}const L=Ps.triangulateShape(_,C),F=_;for(let K=0,et=C.length;K<et;K++){const at=C[K];_=_.concat(at)}function B(K,et,at){return et||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(et,at)}const D=_.length,$=L.length;function V(K,et,at){let it,rt,bt;const yt=K.x-et.x,Bt=K.y-et.y,P=at.x-K.x,M=at.y-K.y,X=yt*yt+Bt*Bt,tt=yt*M-Bt*P;if(Math.abs(tt)>Number.EPSILON){const Q=Math.sqrt(X),nt=Math.sqrt(P*P+M*M),Rt=et.x-Bt/Q,mt=et.y+yt/Q,vt=at.x-M/nt,Gt=at.y+P/nt,lt=((vt-Rt)*M-(Gt-mt)*P)/(yt*M-Bt*P);it=Rt+yt*lt-K.x,rt=mt+Bt*lt-K.y;const At=it*it+rt*rt;if(At<=2)return new ot(it,rt);bt=Math.sqrt(At/2)}else{let Q=!1;yt>Number.EPSILON?P>Number.EPSILON&&(Q=!0):yt<-Number.EPSILON?P<-Number.EPSILON&&(Q=!0):Math.sign(Bt)===Math.sign(M)&&(Q=!0),Q?(it=-Bt,rt=yt,bt=Math.sqrt(X)):(it=yt,rt=Bt,bt=Math.sqrt(X/2))}return new ot(it/bt,rt/bt)}const J=[];for(let K=0,et=F.length,at=et-1,it=K+1;K<et;K++,at++,it++)at===et&&(at=0),it===et&&(it=0),J[K]=V(F[K],F[at],F[it]);const pt=[];let dt,ct=J.concat();for(let K=0,et=C.length;K<et;K++){const at=C[K];dt=[];for(let it=0,rt=at.length,bt=rt-1,yt=it+1;it<rt;it++,bt++,yt++)bt===rt&&(bt=0),yt===rt&&(yt=0),dt[it]=V(at[it],at[bt],at[yt]);pt.push(dt),ct=ct.concat(dt)}for(let K=0;K<p;K++){const et=K/p,at=f*Math.cos(et*Math.PI/2),it=g*Math.sin(et*Math.PI/2)+v;for(let rt=0,bt=F.length;rt<bt;rt++){const yt=B(F[rt],J[rt],it);ht(yt.x,yt.y,-at)}for(let rt=0,bt=C.length;rt<bt;rt++){const yt=C[rt];dt=pt[rt];for(let Bt=0,P=yt.length;Bt<P;Bt++){const M=B(yt[Bt],dt[Bt],it);ht(M.x,M.y,-at)}}}const Xt=g+v;for(let K=0;K<D;K++){const et=d?B(_[K],ct[K],Xt):_[K];b?(A.copy(R.normals[0]).multiplyScalar(et.x),T.copy(R.binormals[0]).multiplyScalar(et.y),I.copy(y[0]).add(A).add(T),ht(I.x,I.y,I.z)):ht(et.x,et.y,0)}for(let K=1;K<=h;K++)for(let et=0;et<D;et++){const at=d?B(_[et],ct[et],Xt):_[et];b?(A.copy(R.normals[K]).multiplyScalar(at.x),T.copy(R.binormals[K]).multiplyScalar(at.y),I.copy(y[K]).add(A).add(T),ht(I.x,I.y,I.z)):ht(at.x,at.y,u/h*K)}for(let K=p-1;K>=0;K--){const et=K/p,at=f*Math.cos(et*Math.PI/2),it=g*Math.sin(et*Math.PI/2)+v;for(let rt=0,bt=F.length;rt<bt;rt++){const yt=B(F[rt],J[rt],it);ht(yt.x,yt.y,u+at)}for(let rt=0,bt=C.length;rt<bt;rt++){const yt=C[rt];dt=pt[rt];for(let Bt=0,P=yt.length;Bt<P;Bt++){const M=B(yt[Bt],dt[Bt],it);b?ht(M.x,M.y+y[h-1].y,y[h-1].x+at):ht(M.x,M.y,u+at)}}}Y(),st();function Y(){const K=i.length/3;if(d){let et=0,at=D*et;for(let it=0;it<$;it++){const rt=L[it];zt(rt[2]+at,rt[1]+at,rt[0]+at)}et=h+p*2,at=D*et;for(let it=0;it<$;it++){const rt=L[it];zt(rt[0]+at,rt[1]+at,rt[2]+at)}}else{for(let et=0;et<$;et++){const at=L[et];zt(at[2],at[1],at[0])}for(let et=0;et<$;et++){const at=L[et];zt(at[0]+D*h,at[1]+D*h,at[2]+D*h)}}n.addGroup(K,i.length/3-K,0)}function st(){const K=i.length/3;let et=0;_t(F,et),et+=F.length;for(let at=0,it=C.length;at<it;at++){const rt=C[at];_t(rt,et),et+=rt.length}n.addGroup(K,i.length/3-K,1)}function _t(K,et){let at=K.length;for(;--at>=0;){const it=at;let rt=at-1;rt<0&&(rt=K.length-1);for(let bt=0,yt=h+p*2;bt<yt;bt++){const Bt=D*bt,P=D*(bt+1),M=et+it+Bt,X=et+rt+Bt,tt=et+rt+P,Q=et+it+P;kt(M,X,tt,Q)}}}function ht(K,et,at){l.push(K),l.push(et),l.push(at)}function zt(K,et,at){Ft(K),Ft(et),Ft(at);const it=i.length/3,rt=x.generateTopUV(n,i,it-3,it-2,it-1);U(rt[0]),U(rt[1]),U(rt[2])}function kt(K,et,at,it){Ft(K),Ft(et),Ft(it),Ft(et),Ft(at),Ft(it);const rt=i.length/3,bt=x.generateSideWallUV(n,i,rt-6,rt-3,rt-2,rt-1);U(bt[0]),U(bt[1]),U(bt[3]),U(bt[1]),U(bt[2]),U(bt[3])}function Ft(K){i.push(l[K*3+0]),i.push(l[K*3+1]),i.push(l[K*3+2])}function U(K){s.push(K.x),s.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Mv(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const a=e[t.shapes[s]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ya[i.type]().fromJSON(i)),new ka(n,t.options)}}const Sv={generateTopUV:function(r,t,e,n,i){const s=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new ot(s,o),new ot(a,l),new ot(c,h)]},generateSideWallUV:function(r,t,e,n,i,s){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],g=t[i*3+2],v=t[s*3],p=t[s*3+1],m=t[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ot(o,1-l),new ot(c,1-u),new ot(d,1-g),new ot(v,1-m)]:[new ot(a,1-l),new ot(h,1-u),new ot(f,1-g),new ot(p,1-m)]}};function Mv(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){const s=r[n];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class zs extends Se{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new N,d=new N,f=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){const x=[],y=m/n;let b=0;m===0&&o===0?b=.5/e:m===n&&l===Math.PI&&(b=-.5/e);for(let R=0;R<=e;R++){const T=R/e;u.x=-t*Math.cos(i+T*s)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(i+T*s)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),p.push(T+b,1-y),x.push(c++)}h.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){const y=h[m][x+1],b=h[m][x],R=h[m+1][x],T=h[m+1][x+1];(m!==0||o>0)&&f.push(y,b,T),(m!==n-1||l<Math.PI)&&f.push(b,R,T)}this.setIndex(f),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(v,3)),this.setAttribute("uv",new le(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zs(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ls extends Se{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new N,u=new N,d=new N;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const v=g/i*s,p=f/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(v),u.y=(t+e*Math.cos(p))*Math.sin(v),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const v=(i+1)*f+g-1,p=(i+1)*(f-1)+g-1,m=(i+1)*(f-1)+g,x=(i+1)*f+g;o.push(v,p,x),o.push(p,m,x)}this.setIndex(o),this.setAttribute("position",new le(a,3)),this.setAttribute("normal",new le(l,3)),this.setAttribute("uv",new le(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ls(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Oe extends ti{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bh,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Jh extends pe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}}const $o=new ne,Oc=new N,Fc=new N;class wv{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new La,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Oc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Oc),Fc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Fc),e.updateMatrixWorld(),$o.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix($o),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply($o)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Ev extends wv{constructor(){super(new Ia(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Tv extends Jh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pe.DEFAULT_UP),this.updateMatrix(),this.target=new pe,this.shadow=new Ev}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Av extends Jh{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}const Bc=new ne;class Cv{constructor(t,e,n=0,i=1/0){this.ray=new Jr(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Pa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Bc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bc),this}intersectObject(t,e=!0,n=[]){return ba(t,this,n,e),n.sort(zc),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)ba(t[i],this,n,e);return n.sort(zc),n}}function zc(r,t){return r.distance-t.distance}function ba(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const s=r.children;for(let o=0,a=s.length;o<a;o++)ba(s[o],t,e,!0)}}class Rv extends W0{constructor(t=10,e=10,n=4473924,i=8947848){n=new It(n),i=new It(i);const s=e/2,o=t/e,a=t/2,l=[],c=[];for(let d=0,f=0,g=-a;d<=e;d++,g+=o){l.push(-a,0,g,a,0,g),l.push(g,0,-a,g,0,a);const v=d===s?n:i;v.toArray(c,f),f+=3,v.toArray(c,f),f+=3,v.toArray(c,f),f+=3,v.toArray(c,f),f+=3}const h=new Se;h.setAttribute("position",new le(l,3)),h.setAttribute("color",new le(c,3));const u=new Ua({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Aa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Aa);class an{constructor(t){t===void 0&&(t=[0,0,0,0,0,0,0,0,0]),this.elements=t}identity(){const t=this.elements;t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1}setZero(){const t=this.elements;t[0]=0,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=0,t[6]=0,t[7]=0,t[8]=0}setTrace(t){const e=this.elements;e[0]=t.x,e[4]=t.y,e[8]=t.z}getTrace(t){t===void 0&&(t=new S);const e=this.elements;return t.x=e[0],t.y=e[4],t.z=e[8],t}vmult(t,e){e===void 0&&(e=new S);const n=this.elements,i=t.x,s=t.y,o=t.z;return e.x=n[0]*i+n[1]*s+n[2]*o,e.y=n[3]*i+n[4]*s+n[5]*o,e.z=n[6]*i+n[7]*s+n[8]*o,e}smult(t){for(let e=0;e<this.elements.length;e++)this.elements[e]*=t}mmult(t,e){e===void 0&&(e=new an);const n=this.elements,i=t.elements,s=e.elements,o=n[0],a=n[1],l=n[2],c=n[3],h=n[4],u=n[5],d=n[6],f=n[7],g=n[8],v=i[0],p=i[1],m=i[2],x=i[3],y=i[4],b=i[5],R=i[6],T=i[7],A=i[8];return s[0]=o*v+a*x+l*R,s[1]=o*p+a*y+l*T,s[2]=o*m+a*b+l*A,s[3]=c*v+h*x+u*R,s[4]=c*p+h*y+u*T,s[5]=c*m+h*b+u*A,s[6]=d*v+f*x+g*R,s[7]=d*p+f*y+g*T,s[8]=d*m+f*b+g*A,e}scale(t,e){e===void 0&&(e=new an);const n=this.elements,i=e.elements;for(let s=0;s!==3;s++)i[3*s+0]=t.x*n[3*s+0],i[3*s+1]=t.y*n[3*s+1],i[3*s+2]=t.z*n[3*s+2];return e}solve(t,e){e===void 0&&(e=new S);const n=3,i=4,s=[];let o,a;for(o=0;o<n*i;o++)s.push(0);for(o=0;o<3;o++)for(a=0;a<3;a++)s[o+i*a]=this.elements[o+3*a];s[3+4*0]=t.x,s[3+4*1]=t.y,s[3+4*2]=t.z;let l=3;const c=l;let h;const u=4;let d;do{if(o=c-l,s[o+i*o]===0){for(a=o+1;a<c;a++)if(s[o+i*a]!==0){h=u;do d=u-h,s[d+i*o]+=s[d+i*a];while(--h);break}}if(s[o+i*o]!==0)for(a=o+1;a<c;a++){const f=s[o+i*a]/s[o+i*o];h=u;do d=u-h,s[d+i*a]=d<=o?0:s[d+i*a]-s[d+i*o]*f;while(--h)}}while(--l);if(e.z=s[2*i+3]/s[2*i+2],e.y=(s[1*i+3]-s[1*i+2]*e.z)/s[1*i+1],e.x=(s[0*i+3]-s[0*i+2]*e.z-s[0*i+1]*e.y)/s[0*i+0],isNaN(e.x)||isNaN(e.y)||isNaN(e.z)||e.x===1/0||e.y===1/0||e.z===1/0)throw`Could not solve equation! Got x=[${e.toString()}], b=[${t.toString()}], A=[${this.toString()}]`;return e}e(t,e,n){if(n===void 0)return this.elements[e+3*t];this.elements[e+3*t]=n}copy(t){for(let e=0;e<t.elements.length;e++)this.elements[e]=t.elements[e];return this}toString(){let t="";const e=",";for(let n=0;n<9;n++)t+=this.elements[n]+e;return t}reverse(t){t===void 0&&(t=new an);const e=3,n=6,i=Pv;let s,o;for(s=0;s<3;s++)for(o=0;o<3;o++)i[s+n*o]=this.elements[s+3*o];i[3+6*0]=1,i[3+6*1]=0,i[3+6*2]=0,i[4+6*0]=0,i[4+6*1]=1,i[4+6*2]=0,i[5+6*0]=0,i[5+6*1]=0,i[5+6*2]=1;let a=3;const l=a;let c;const h=n;let u;do{if(s=l-a,i[s+n*s]===0){for(o=s+1;o<l;o++)if(i[s+n*o]!==0){c=h;do u=h-c,i[u+n*s]+=i[u+n*o];while(--c);break}}if(i[s+n*s]!==0)for(o=s+1;o<l;o++){const d=i[s+n*o]/i[s+n*s];c=h;do u=h-c,i[u+n*o]=u<=s?0:i[u+n*o]-i[u+n*s]*d;while(--c)}}while(--a);s=2;do{o=s-1;do{const d=i[s+n*o]/i[s+n*s];c=n;do u=n-c,i[u+n*o]=i[u+n*o]-i[u+n*s]*d;while(--c)}while(o--)}while(--s);s=2;do{const d=1/i[s+n*s];c=n;do u=n-c,i[u+n*s]=i[u+n*s]*d;while(--c)}while(s--);s=2;do{o=2;do{if(u=i[e+o+n*s],isNaN(u)||u===1/0)throw`Could not reverse! A=[${this.toString()}]`;t.e(s,o,u)}while(o--)}while(s--);return t}setRotationFromQuaternion(t){const e=t.x,n=t.y,i=t.z,s=t.w,o=e+e,a=n+n,l=i+i,c=e*o,h=e*a,u=e*l,d=n*a,f=n*l,g=i*l,v=s*o,p=s*a,m=s*l,x=this.elements;return x[3*0+0]=1-(d+g),x[3*0+1]=h-m,x[3*0+2]=u+p,x[3*1+0]=h+m,x[3*1+1]=1-(c+g),x[3*1+2]=f-v,x[3*2+0]=u-p,x[3*2+1]=f+v,x[3*2+2]=1-(c+d),this}transpose(t){t===void 0&&(t=new an);const e=this.elements,n=t.elements;let i;return n[0]=e[0],n[4]=e[4],n[8]=e[8],i=e[1],n[1]=e[3],n[3]=i,i=e[2],n[2]=e[6],n[6]=i,i=e[5],n[5]=e[7],n[7]=i,t}}const Pv=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];class S{constructor(t,e,n){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),this.x=t,this.y=e,this.z=n}cross(t,e){e===void 0&&(e=new S);const n=t.x,i=t.y,s=t.z,o=this.x,a=this.y,l=this.z;return e.x=a*s-l*i,e.y=l*n-o*s,e.z=o*i-a*n,e}set(t,e,n){return this.x=t,this.y=e,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(t,e){if(e)e.x=t.x+this.x,e.y=t.y+this.y,e.z=t.z+this.z;else return new S(this.x+t.x,this.y+t.y,this.z+t.z)}vsub(t,e){if(e)e.x=this.x-t.x,e.y=this.y-t.y,e.z=this.z-t.z;else return new S(this.x-t.x,this.y-t.y,this.z-t.z)}crossmat(){return new an([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){const t=this.x,e=this.y,n=this.z,i=Math.sqrt(t*t+e*e+n*n);if(i>0){const s=1/i;this.x*=s,this.y*=s,this.z*=s}else this.x=0,this.y=0,this.z=0;return i}unit(t){t===void 0&&(t=new S);const e=this.x,n=this.y,i=this.z;let s=Math.sqrt(e*e+n*n+i*i);return s>0?(s=1/s,t.x=e*s,t.y=n*s,t.z=i*s):(t.x=1,t.y=0,t.z=0),t}length(){const t=this.x,e=this.y,n=this.z;return Math.sqrt(t*t+e*e+n*n)}lengthSquared(){return this.dot(this)}distanceTo(t){const e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z;return Math.sqrt((s-e)*(s-e)+(o-n)*(o-n)+(a-i)*(a-i))}distanceSquared(t){const e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z;return(s-e)*(s-e)+(o-n)*(o-n)+(a-i)*(a-i)}scale(t,e){e===void 0&&(e=new S);const n=this.x,i=this.y,s=this.z;return e.x=t*n,e.y=t*i,e.z=t*s,e}vmul(t,e){return e===void 0&&(e=new S),e.x=t.x*this.x,e.y=t.y*this.y,e.z=t.z*this.z,e}addScaledVector(t,e,n){return n===void 0&&(n=new S),n.x=this.x+t*e.x,n.y=this.y+t*e.y,n.z=this.z+t*e.z,n}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(t){return t===void 0&&(t=new S),t.x=-this.x,t.y=-this.y,t.z=-this.z,t}tangents(t,e){const n=this.length();if(n>0){const i=Lv,s=1/n;i.set(this.x*s,this.y*s,this.z*s);const o=Iv;Math.abs(i.x)<.9?(o.set(1,0,0),i.cross(o,t)):(o.set(0,1,0),i.cross(o,t)),i.cross(t,e)}else t.set(1,0,0),e.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}lerp(t,e,n){const i=this.x,s=this.y,o=this.z;n.x=i+(t.x-i)*e,n.y=s+(t.y-s)*e,n.z=o+(t.z-o)*e}almostEquals(t,e){return e===void 0&&(e=1e-6),!(Math.abs(this.x-t.x)>e||Math.abs(this.y-t.y)>e||Math.abs(this.z-t.z)>e)}almostZero(t){return t===void 0&&(t=1e-6),!(Math.abs(this.x)>t||Math.abs(this.y)>t||Math.abs(this.z)>t)}isAntiparallelTo(t,e){return this.negate(kc),kc.almostEquals(t,e)}clone(){return new S(this.x,this.y,this.z)}}S.ZERO=new S(0,0,0);S.UNIT_X=new S(1,0,0);S.UNIT_Y=new S(0,1,0);S.UNIT_Z=new S(0,0,1);const Lv=new S,Iv=new S,kc=new S;class Ye{constructor(t){t===void 0&&(t={}),this.lowerBound=new S,this.upperBound=new S,t.lowerBound&&this.lowerBound.copy(t.lowerBound),t.upperBound&&this.upperBound.copy(t.upperBound)}setFromPoints(t,e,n,i){const s=this.lowerBound,o=this.upperBound,a=n;s.copy(t[0]),a&&a.vmult(s,s),o.copy(s);for(let l=1;l<t.length;l++){let c=t[l];a&&(a.vmult(c,Gc),c=Gc),c.x>o.x&&(o.x=c.x),c.x<s.x&&(s.x=c.x),c.y>o.y&&(o.y=c.y),c.y<s.y&&(s.y=c.y),c.z>o.z&&(o.z=c.z),c.z<s.z&&(s.z=c.z)}return e&&(e.vadd(s,s),e.vadd(o,o)),i&&(s.x-=i,s.y-=i,s.z-=i,o.x+=i,o.y+=i,o.z+=i),this}copy(t){return this.lowerBound.copy(t.lowerBound),this.upperBound.copy(t.upperBound),this}clone(){return new Ye().copy(this)}extend(t){this.lowerBound.x=Math.min(this.lowerBound.x,t.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,t.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,t.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,t.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,t.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,t.upperBound.z)}overlaps(t){const e=this.lowerBound,n=this.upperBound,i=t.lowerBound,s=t.upperBound,o=i.x<=n.x&&n.x<=s.x||e.x<=s.x&&s.x<=n.x,a=i.y<=n.y&&n.y<=s.y||e.y<=s.y&&s.y<=n.y,l=i.z<=n.z&&n.z<=s.z||e.z<=s.z&&s.z<=n.z;return o&&a&&l}volume(){const t=this.lowerBound,e=this.upperBound;return(e.x-t.x)*(e.y-t.y)*(e.z-t.z)}contains(t){const e=this.lowerBound,n=this.upperBound,i=t.lowerBound,s=t.upperBound;return e.x<=i.x&&n.x>=s.x&&e.y<=i.y&&n.y>=s.y&&e.z<=i.z&&n.z>=s.z}getCorners(t,e,n,i,s,o,a,l){const c=this.lowerBound,h=this.upperBound;t.copy(c),e.set(h.x,c.y,c.z),n.set(h.x,h.y,c.z),i.set(c.x,h.y,h.z),s.set(h.x,c.y,h.z),o.set(c.x,h.y,c.z),a.set(c.x,c.y,h.z),l.copy(h)}toLocalFrame(t,e){const n=Vc,i=n[0],s=n[1],o=n[2],a=n[3],l=n[4],c=n[5],h=n[6],u=n[7];this.getCorners(i,s,o,a,l,c,h,u);for(let d=0;d!==8;d++){const f=n[d];t.pointToLocal(f,f)}return e.setFromPoints(n)}toWorldFrame(t,e){const n=Vc,i=n[0],s=n[1],o=n[2],a=n[3],l=n[4],c=n[5],h=n[6],u=n[7];this.getCorners(i,s,o,a,l,c,h,u);for(let d=0;d!==8;d++){const f=n[d];t.pointToWorld(f,f)}return e.setFromPoints(n)}overlapsRay(t){const{direction:e,from:n}=t,i=1/e.x,s=1/e.y,o=1/e.z,a=(this.lowerBound.x-n.x)*i,l=(this.upperBound.x-n.x)*i,c=(this.lowerBound.y-n.y)*s,h=(this.upperBound.y-n.y)*s,u=(this.lowerBound.z-n.z)*o,d=(this.upperBound.z-n.z)*o,f=Math.max(Math.max(Math.min(a,l),Math.min(c,h)),Math.min(u,d)),g=Math.min(Math.min(Math.max(a,l),Math.max(c,h)),Math.max(u,d));return!(g<0||f>g)}}const Gc=new S,Vc=[new S,new S,new S,new S,new S,new S,new S,new S];class Hc{constructor(){this.matrix=[]}get(t,e){let{index:n}=t,{index:i}=e;if(i>n){const s=i;i=n,n=s}return this.matrix[(n*(n+1)>>1)+i-1]}set(t,e,n){let{index:i}=t,{index:s}=e;if(s>i){const o=s;s=i,i=o}this.matrix[(i*(i+1)>>1)+s-1]=n?1:0}reset(){for(let t=0,e=this.matrix.length;t!==e;t++)this.matrix[t]=0}setNumObjects(t){this.matrix.length=t*(t-1)>>1}}class Qh{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;return n[t]===void 0&&(n[t]=[]),n[t].includes(e)||n[t].push(e),this}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return!!(n[t]!==void 0&&n[t].includes(e))}hasAnyEventListener(t){return this._listeners===void 0?!1:this._listeners[t]!==void 0}removeEventListener(t,e){if(this._listeners===void 0)return this;const n=this._listeners;if(n[t]===void 0)return this;const i=n[t].indexOf(e);return i!==-1&&n[t].splice(i,1),this}dispatchEvent(t){if(this._listeners===void 0)return this;const n=this._listeners[t.type];if(n!==void 0){t.target=this;for(let i=0,s=n.length;i<s;i++)n[i].call(this,t)}return this}}class ve{constructor(t,e,n,i){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),i===void 0&&(i=1),this.x=t,this.y=e,this.z=n,this.w=i}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(t,e){const n=Math.sin(e*.5);return this.x=t.x*n,this.y=t.y*n,this.z=t.z*n,this.w=Math.cos(e*.5),this}toAxisAngle(t){t===void 0&&(t=new S),this.normalize();const e=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(t.x=this.x,t.y=this.y,t.z=this.z):(t.x=this.x/n,t.y=this.y/n,t.z=this.z/n),[t,e]}setFromVectors(t,e){if(t.isAntiparallelTo(e)){const n=Dv,i=Nv;t.tangents(n,i),this.setFromAxisAngle(n,Math.PI)}else{const n=t.cross(e);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(t.length()**2*e.length()**2)+t.dot(e),this.normalize()}return this}mult(t,e){e===void 0&&(e=new ve);const n=this.x,i=this.y,s=this.z,o=this.w,a=t.x,l=t.y,c=t.z,h=t.w;return e.x=n*h+o*a+i*c-s*l,e.y=i*h+o*l+s*a-n*c,e.z=s*h+o*c+n*l-i*a,e.w=o*h-n*a-i*l-s*c,e}inverse(t){t===void 0&&(t=new ve);const e=this.x,n=this.y,i=this.z,s=this.w;this.conjugate(t);const o=1/(e*e+n*n+i*i+s*s);return t.x*=o,t.y*=o,t.z*=o,t.w*=o,t}conjugate(t){return t===void 0&&(t=new ve),t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}normalize(){let t=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(t=1/t,this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}normalizeFast(){const t=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}vmult(t,e){e===void 0&&(e=new S);const n=t.x,i=t.y,s=t.z,o=this.x,a=this.y,l=this.z,c=this.w,h=c*n+a*s-l*i,u=c*i+l*n-o*s,d=c*s+o*i-a*n,f=-o*n-a*i-l*s;return e.x=h*c+f*-o+u*-l-d*-a,e.y=u*c+f*-a+d*-o-h*-l,e.z=d*c+f*-l+h*-a-u*-o,e}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}toEuler(t,e){e===void 0&&(e="YZX");let n,i,s;const o=this.x,a=this.y,l=this.z,c=this.w;switch(e){case"YZX":const h=o*a+l*c;if(h>.499&&(n=2*Math.atan2(o,c),i=Math.PI/2,s=0),h<-.499&&(n=-2*Math.atan2(o,c),i=-Math.PI/2,s=0),n===void 0){const u=o*o,d=a*a,f=l*l;n=Math.atan2(2*a*c-2*o*l,1-2*d-2*f),i=Math.asin(2*h),s=Math.atan2(2*o*c-2*a*l,1-2*u-2*f)}break;default:throw new Error(`Euler order ${e} not supported yet.`)}t.y=n,t.z=i,t.x=s}setFromEuler(t,e,n,i){i===void 0&&(i="XYZ");const s=Math.cos(t/2),o=Math.cos(e/2),a=Math.cos(n/2),l=Math.sin(t/2),c=Math.sin(e/2),h=Math.sin(n/2);return i==="XYZ"?(this.x=l*o*a+s*c*h,this.y=s*c*a-l*o*h,this.z=s*o*h+l*c*a,this.w=s*o*a-l*c*h):i==="YXZ"?(this.x=l*o*a+s*c*h,this.y=s*c*a-l*o*h,this.z=s*o*h-l*c*a,this.w=s*o*a+l*c*h):i==="ZXY"?(this.x=l*o*a-s*c*h,this.y=s*c*a+l*o*h,this.z=s*o*h+l*c*a,this.w=s*o*a-l*c*h):i==="ZYX"?(this.x=l*o*a-s*c*h,this.y=s*c*a+l*o*h,this.z=s*o*h-l*c*a,this.w=s*o*a+l*c*h):i==="YZX"?(this.x=l*o*a+s*c*h,this.y=s*c*a+l*o*h,this.z=s*o*h-l*c*a,this.w=s*o*a-l*c*h):i==="XZY"&&(this.x=l*o*a-s*c*h,this.y=s*c*a-l*o*h,this.z=s*o*h+l*c*a,this.w=s*o*a+l*c*h),this}clone(){return new ve(this.x,this.y,this.z,this.w)}slerp(t,e,n){n===void 0&&(n=new ve);const i=this.x,s=this.y,o=this.z,a=this.w;let l=t.x,c=t.y,h=t.z,u=t.w,d,f,g,v,p;return f=i*l+s*c+o*h+a*u,f<0&&(f=-f,l=-l,c=-c,h=-h,u=-u),1-f>1e-6?(d=Math.acos(f),g=Math.sin(d),v=Math.sin((1-e)*d)/g,p=Math.sin(e*d)/g):(v=1-e,p=e),n.x=v*i+p*l,n.y=v*s+p*c,n.z=v*o+p*h,n.w=v*a+p*u,n}integrate(t,e,n,i){i===void 0&&(i=new ve);const s=t.x*n.x,o=t.y*n.y,a=t.z*n.z,l=this.x,c=this.y,h=this.z,u=this.w,d=e*.5;return i.x+=d*(s*u+o*h-a*c),i.y+=d*(o*u+a*l-s*h),i.z+=d*(a*u+s*c-o*l),i.w+=d*(-s*l-o*c-a*h),i}}const Dv=new S,Nv=new S,Uv={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256};class wt{constructor(t){t===void 0&&(t={}),this.id=wt.idCounter++,this.type=t.type||0,this.boundingSphereRadius=0,this.collisionResponse=t.collisionResponse?t.collisionResponse:!0,this.collisionFilterGroup=t.collisionFilterGroup!==void 0?t.collisionFilterGroup:1,this.collisionFilterMask=t.collisionFilterMask!==void 0?t.collisionFilterMask:-1,this.material=t.material?t.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(t,e){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(t,e,n,i){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}}wt.idCounter=0;wt.types=Uv;class Jt{constructor(t){t===void 0&&(t={}),this.position=new S,this.quaternion=new ve,t.position&&this.position.copy(t.position),t.quaternion&&this.quaternion.copy(t.quaternion)}pointToLocal(t,e){return Jt.pointToLocalFrame(this.position,this.quaternion,t,e)}pointToWorld(t,e){return Jt.pointToWorldFrame(this.position,this.quaternion,t,e)}vectorToWorldFrame(t,e){return e===void 0&&(e=new S),this.quaternion.vmult(t,e),e}static pointToLocalFrame(t,e,n,i){return i===void 0&&(i=new S),n.vsub(t,i),e.conjugate(Wc),Wc.vmult(i,i),i}static pointToWorldFrame(t,e,n,i){return i===void 0&&(i=new S),e.vmult(n,i),i.vadd(t,i),i}static vectorToWorldFrame(t,e,n){return n===void 0&&(n=new S),t.vmult(e,n),n}static vectorToLocalFrame(t,e,n,i){return i===void 0&&(i=new S),e.w*=-1,e.vmult(n,i),e.w*=-1,i}}const Wc=new ve;class Is extends wt{constructor(t){t===void 0&&(t={});const{vertices:e=[],faces:n=[],normals:i=[],axes:s,boundingSphereRadius:o}=t;super({type:wt.types.CONVEXPOLYHEDRON}),this.vertices=e,this.faces=n,this.faceNormals=i,this.faceNormals.length===0&&this.computeNormals(),o?this.boundingSphereRadius=o:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=s?s.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){const t=this.faces,e=this.vertices,n=this.uniqueEdges;n.length=0;const i=new S;for(let s=0;s!==t.length;s++){const o=t[s],a=o.length;for(let l=0;l!==a;l++){const c=(l+1)%a;e[o[l]].vsub(e[o[c]],i),i.normalize();let h=!1;for(let u=0;u!==n.length;u++)if(n[u].almostEquals(i)||n[u].almostEquals(i)){h=!0;break}h||n.push(i.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let t=0;t<this.faces.length;t++){for(let i=0;i<this.faces[t].length;i++)if(!this.vertices[this.faces[t][i]])throw new Error(`Vertex ${this.faces[t][i]} not found!`);const e=this.faceNormals[t]||new S;this.getFaceNormal(t,e),e.negate(e),this.faceNormals[t]=e;const n=this.vertices[this.faces[t][0]];if(e.dot(n)<0){console.error(`.faceNormals[${t}] = Vec3(${e.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let i=0;i<this.faces[t].length;i++)console.warn(`.vertices[${this.faces[t][i]}] = Vec3(${this.vertices[this.faces[t][i]].toString()})`)}}}getFaceNormal(t,e){const n=this.faces[t],i=this.vertices[n[0]],s=this.vertices[n[1]],o=this.vertices[n[2]];Is.computeNormal(i,s,o,e)}static computeNormal(t,e,n,i){const s=new S,o=new S;e.vsub(t,o),n.vsub(e,s),s.cross(o,i),i.isZero()||i.normalize()}clipAgainstHull(t,e,n,i,s,o,a,l,c){const h=new S;let u=-1,d=-Number.MAX_VALUE;for(let g=0;g<n.faces.length;g++){h.copy(n.faceNormals[g]),s.vmult(h,h);const v=h.dot(o);v>d&&(d=v,u=g)}const f=[];for(let g=0;g<n.faces[u].length;g++){const v=n.vertices[n.faces[u][g]],p=new S;p.copy(v),s.vmult(p,p),i.vadd(p,p),f.push(p)}u>=0&&this.clipFaceAgainstHull(o,t,e,f,a,l,c)}findSeparatingAxis(t,e,n,i,s,o,a,l){const c=new S,h=new S,u=new S,d=new S,f=new S,g=new S;let v=Number.MAX_VALUE;const p=this;if(p.uniqueAxes)for(let m=0;m!==p.uniqueAxes.length;m++){n.vmult(p.uniqueAxes[m],c);const x=p.testSepAxis(c,t,e,n,i,s);if(x===!1)return!1;x<v&&(v=x,o.copy(c))}else{const m=a?a.length:p.faces.length;for(let x=0;x<m;x++){const y=a?a[x]:x;c.copy(p.faceNormals[y]),n.vmult(c,c);const b=p.testSepAxis(c,t,e,n,i,s);if(b===!1)return!1;b<v&&(v=b,o.copy(c))}}if(t.uniqueAxes)for(let m=0;m!==t.uniqueAxes.length;m++){s.vmult(t.uniqueAxes[m],h);const x=p.testSepAxis(h,t,e,n,i,s);if(x===!1)return!1;x<v&&(v=x,o.copy(h))}else{const m=l?l.length:t.faces.length;for(let x=0;x<m;x++){const y=l?l[x]:x;h.copy(t.faceNormals[y]),s.vmult(h,h);const b=p.testSepAxis(h,t,e,n,i,s);if(b===!1)return!1;b<v&&(v=b,o.copy(h))}}for(let m=0;m!==p.uniqueEdges.length;m++){n.vmult(p.uniqueEdges[m],d);for(let x=0;x!==t.uniqueEdges.length;x++)if(s.vmult(t.uniqueEdges[x],f),d.cross(f,g),!g.almostZero()){g.normalize();const y=p.testSepAxis(g,t,e,n,i,s);if(y===!1)return!1;y<v&&(v=y,o.copy(g))}}return i.vsub(e,u),u.dot(o)>0&&o.negate(o),!0}testSepAxis(t,e,n,i,s,o){const a=this;Is.project(a,t,n,i,Yo),Is.project(e,t,s,o,jo);const l=Yo[0],c=Yo[1],h=jo[0],u=jo[1];if(l<u||h<c)return!1;const d=l-u,f=h-c;return d<f?d:f}calculateLocalInertia(t,e){const n=new S,i=new S;this.computeLocalAABB(i,n);const s=n.x-i.x,o=n.y-i.y,a=n.z-i.z;e.x=1/12*t*(2*o*2*o+2*a*2*a),e.y=1/12*t*(2*s*2*s+2*a*2*a),e.z=1/12*t*(2*o*2*o+2*s*2*s)}getPlaneConstantOfFace(t){const e=this.faces[t],n=this.faceNormals[t],i=this.vertices[e[0]];return-n.dot(i)}clipFaceAgainstHull(t,e,n,i,s,o,a){const l=new S,c=new S,h=new S,u=new S,d=new S,f=new S,g=new S,v=new S,p=this,m=[],x=i,y=m;let b=-1,R=Number.MAX_VALUE;for(let _=0;_<p.faces.length;_++){l.copy(p.faceNormals[_]),n.vmult(l,l);const C=l.dot(t);C<R&&(R=C,b=_)}if(b<0)return;const T=p.faces[b];T.connectedFaces=[];for(let _=0;_<p.faces.length;_++)for(let C=0;C<p.faces[_].length;C++)T.indexOf(p.faces[_][C])!==-1&&_!==b&&T.connectedFaces.indexOf(_)===-1&&T.connectedFaces.push(_);const A=T.length;for(let _=0;_<A;_++){const C=p.vertices[T[_]],k=p.vertices[T[(_+1)%A]];C.vsub(k,c),h.copy(c),n.vmult(h,h),e.vadd(h,h),u.copy(this.faceNormals[b]),n.vmult(u,u),e.vadd(u,u),h.cross(u,d),d.negate(d),f.copy(C),n.vmult(f,f),e.vadd(f,f);const L=T.connectedFaces[_];g.copy(this.faceNormals[L]);const F=this.getPlaneConstantOfFace(L);v.copy(g),n.vmult(v,v);const B=F-v.dot(e);for(this.clipFaceAgainstPlane(x,y,v,B);x.length;)x.shift();for(;y.length;)x.push(y.shift())}g.copy(this.faceNormals[b]);const I=this.getPlaneConstantOfFace(b);v.copy(g),n.vmult(v,v);const w=I-v.dot(e);for(let _=0;_<x.length;_++){let C=v.dot(x[_])+w;if(C<=s&&(console.log(`clamped: depth=${C} to minDist=${s}`),C=s),C<=o){const k=x[_];if(C<=1e-6){const L={point:k,normal:v,depth:C};a.push(L)}}}}clipFaceAgainstPlane(t,e,n,i){let s,o;const a=t.length;if(a<2)return e;let l=t[t.length-1],c=t[0];s=n.dot(l)+i;for(let h=0;h<a;h++){if(c=t[h],o=n.dot(c)+i,s<0)if(o<0){const u=new S;u.copy(c),e.push(u)}else{const u=new S;l.lerp(c,s/(s-o),u),e.push(u)}else if(o<0){const u=new S;l.lerp(c,s/(s-o),u),e.push(u),e.push(c)}l=c,s=o}return e}computeWorldVertices(t,e){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new S);const n=this.vertices,i=this.worldVertices;for(let s=0;s!==this.vertices.length;s++)e.vmult(n[s],i[s]),t.vadd(i[s],i[s]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(t,e){const n=this.vertices;t.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),e.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let i=0;i<this.vertices.length;i++){const s=n[i];s.x<t.x?t.x=s.x:s.x>e.x&&(e.x=s.x),s.y<t.y?t.y=s.y:s.y>e.y&&(e.y=s.y),s.z<t.z?t.z=s.z:s.z>e.z&&(e.z=s.z)}}computeWorldFaceNormals(t){const e=this.faceNormals.length;for(;this.worldFaceNormals.length<e;)this.worldFaceNormals.push(new S);const n=this.faceNormals,i=this.worldFaceNormals;for(let s=0;s!==e;s++)t.vmult(n[s],i[s]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let t=0;const e=this.vertices;for(let n=0;n!==e.length;n++){const i=e[n].lengthSquared();i>t&&(t=i)}this.boundingSphereRadius=Math.sqrt(t)}calculateWorldAABB(t,e,n,i){const s=this.vertices;let o,a,l,c,h,u,d=new S;for(let f=0;f<s.length;f++){d.copy(s[f]),e.vmult(d,d),t.vadd(d,d);const g=d;(o===void 0||g.x<o)&&(o=g.x),(c===void 0||g.x>c)&&(c=g.x),(a===void 0||g.y<a)&&(a=g.y),(h===void 0||g.y>h)&&(h=g.y),(l===void 0||g.z<l)&&(l=g.z),(u===void 0||g.z>u)&&(u=g.z)}n.set(o,a,l),i.set(c,h,u)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(t){t===void 0&&(t=new S);const e=this.vertices;for(let n=0;n<e.length;n++)t.vadd(e[n],t);return t.scale(1/e.length,t),t}transformAllPoints(t,e){const n=this.vertices.length,i=this.vertices;if(e){for(let s=0;s<n;s++){const o=i[s];e.vmult(o,o)}for(let s=0;s<this.faceNormals.length;s++){const o=this.faceNormals[s];e.vmult(o,o)}}if(t)for(let s=0;s<n;s++){const o=i[s];o.vadd(t,o)}}pointIsInside(t){const e=this.vertices,n=this.faces,i=this.faceNormals,s=new S;this.getAveragePointLocal(s);for(let o=0;o<this.faces.length;o++){let a=i[o];const l=e[n[o][0]],c=new S;t.vsub(l,c);const h=a.dot(c),u=new S;s.vsub(l,u);const d=a.dot(u);if(h<0&&d>0||h>0&&d<0)return!1}return-1}static project(t,e,n,i,s){const o=t.vertices.length,a=Ov;let l=0,c=0;const h=Fv,u=t.vertices;h.setZero(),Jt.vectorToLocalFrame(n,i,e,a),Jt.pointToLocalFrame(n,i,h,h);const d=h.dot(a);c=l=u[0].dot(a);for(let f=1;f<o;f++){const g=u[f].dot(a);g>l&&(l=g),g<c&&(c=g)}if(c-=d,l-=d,c>l){const f=c;c=l,l=f}s[0]=l,s[1]=c}}const Yo=[],jo=[];new S;const Ov=new S,Fv=new S;class Ga extends wt{constructor(t){super({type:wt.types.BOX}),this.halfExtents=t,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){const t=this.halfExtents.x,e=this.halfExtents.y,n=this.halfExtents.z,i=S,s=[new i(-t,-e,-n),new i(t,-e,-n),new i(t,e,-n),new i(-t,e,-n),new i(-t,-e,n),new i(t,-e,n),new i(t,e,n),new i(-t,e,n)],o=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new i(0,0,1),new i(0,1,0),new i(1,0,0)],l=new Is({vertices:s,faces:o,axes:a});this.convexPolyhedronRepresentation=l,l.material=this.material}calculateLocalInertia(t,e){return e===void 0&&(e=new S),Ga.calculateInertia(this.halfExtents,t,e),e}static calculateInertia(t,e,n){const i=t;n.x=1/12*e*(2*i.y*2*i.y+2*i.z*2*i.z),n.y=1/12*e*(2*i.x*2*i.x+2*i.z*2*i.z),n.z=1/12*e*(2*i.y*2*i.y+2*i.x*2*i.x)}getSideNormals(t,e){const n=t,i=this.halfExtents;if(n[0].set(i.x,0,0),n[1].set(0,i.y,0),n[2].set(0,0,i.z),n[3].set(-i.x,0,0),n[4].set(0,-i.y,0),n[5].set(0,0,-i.z),e!==void 0)for(let s=0;s!==n.length;s++)e.vmult(n[s],n[s]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(t,e,n){const i=this.halfExtents,s=[[i.x,i.y,i.z],[-i.x,i.y,i.z],[-i.x,-i.y,i.z],[-i.x,-i.y,-i.z],[i.x,-i.y,-i.z],[i.x,i.y,-i.z],[-i.x,i.y,-i.z],[i.x,-i.y,i.z]];for(let o=0;o<s.length;o++)Wn.set(s[o][0],s[o][1],s[o][2]),e.vmult(Wn,Wn),t.vadd(Wn,Wn),n(Wn.x,Wn.y,Wn.z)}calculateWorldAABB(t,e,n,i){const s=this.halfExtents;dn[0].set(s.x,s.y,s.z),dn[1].set(-s.x,s.y,s.z),dn[2].set(-s.x,-s.y,s.z),dn[3].set(-s.x,-s.y,-s.z),dn[4].set(s.x,-s.y,-s.z),dn[5].set(s.x,s.y,-s.z),dn[6].set(-s.x,s.y,-s.z),dn[7].set(s.x,-s.y,s.z);const o=dn[0];e.vmult(o,o),t.vadd(o,o),i.copy(o),n.copy(o);for(let a=1;a<8;a++){const l=dn[a];e.vmult(l,l),t.vadd(l,l);const c=l.x,h=l.y,u=l.z;c>i.x&&(i.x=c),h>i.y&&(i.y=h),u>i.z&&(i.z=u),c<n.x&&(n.x=c),h<n.y&&(n.y=h),u<n.z&&(n.z=u)}}}const Wn=new S,dn=[new S,new S,new S,new S,new S,new S,new S,new S],Va={DYNAMIC:1,STATIC:2,KINEMATIC:4},Ha={AWAKE:0,SLEEPY:1,SLEEPING:2};class Et extends Qh{constructor(t){t===void 0&&(t={}),super(),this.id=Et.idCounter++,this.index=-1,this.world=null,this.vlambda=new S,this.collisionFilterGroup=typeof t.collisionFilterGroup=="number"?t.collisionFilterGroup:1,this.collisionFilterMask=typeof t.collisionFilterMask=="number"?t.collisionFilterMask:-1,this.collisionResponse=typeof t.collisionResponse=="boolean"?t.collisionResponse:!0,this.position=new S,this.previousPosition=new S,this.interpolatedPosition=new S,this.initPosition=new S,t.position&&(this.position.copy(t.position),this.previousPosition.copy(t.position),this.interpolatedPosition.copy(t.position),this.initPosition.copy(t.position)),this.velocity=new S,t.velocity&&this.velocity.copy(t.velocity),this.initVelocity=new S,this.force=new S;const e=typeof t.mass=="number"?t.mass:0;this.mass=e,this.invMass=e>0?1/e:0,this.material=t.material||null,this.linearDamping=typeof t.linearDamping=="number"?t.linearDamping:.01,this.type=e<=0?Et.STATIC:Et.DYNAMIC,typeof t.type==typeof Et.STATIC&&(this.type=t.type),this.allowSleep=typeof t.allowSleep<"u"?t.allowSleep:!0,this.sleepState=Et.AWAKE,this.sleepSpeedLimit=typeof t.sleepSpeedLimit<"u"?t.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof t.sleepTimeLimit<"u"?t.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new S,this.quaternion=new ve,this.initQuaternion=new ve,this.previousQuaternion=new ve,this.interpolatedQuaternion=new ve,t.quaternion&&(this.quaternion.copy(t.quaternion),this.initQuaternion.copy(t.quaternion),this.previousQuaternion.copy(t.quaternion),this.interpolatedQuaternion.copy(t.quaternion)),this.angularVelocity=new S,t.angularVelocity&&this.angularVelocity.copy(t.angularVelocity),this.initAngularVelocity=new S,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new S,this.invInertia=new S,this.invInertiaWorld=new an,this.invMassSolve=0,this.invInertiaSolve=new S,this.invInertiaWorldSolve=new an,this.fixedRotation=typeof t.fixedRotation<"u"?t.fixedRotation:!1,this.angularDamping=typeof t.angularDamping<"u"?t.angularDamping:.01,this.linearFactor=new S(1,1,1),t.linearFactor&&this.linearFactor.copy(t.linearFactor),this.angularFactor=new S(1,1,1),t.angularFactor&&this.angularFactor.copy(t.angularFactor),this.aabb=new Ye,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new S,this.isTrigger=!!t.isTrigger,t.shape&&this.addShape(t.shape),this.updateMassProperties()}wakeUp(){const t=this.sleepState;this.sleepState=Et.AWAKE,this.wakeUpAfterNarrowphase=!1,t===Et.SLEEPING&&this.dispatchEvent(Et.wakeupEvent)}sleep(){this.sleepState=Et.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(t){if(this.allowSleep){const e=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),i=this.sleepSpeedLimit**2;e===Et.AWAKE&&n<i?(this.sleepState=Et.SLEEPY,this.timeLastSleepy=t,this.dispatchEvent(Et.sleepyEvent)):e===Et.SLEEPY&&n>i?this.wakeUp():e===Et.SLEEPY&&t-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(Et.sleepEvent))}}updateSolveMassProperties(){this.sleepState===Et.SLEEPING||this.type===Et.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(t,e){return e===void 0&&(e=new S),t.vsub(this.position,e),this.quaternion.conjugate().vmult(e,e),e}vectorToLocalFrame(t,e){return e===void 0&&(e=new S),this.quaternion.conjugate().vmult(t,e),e}pointToWorldFrame(t,e){return e===void 0&&(e=new S),this.quaternion.vmult(t,e),e.vadd(this.position,e),e}vectorToWorldFrame(t,e){return e===void 0&&(e=new S),this.quaternion.vmult(t,e),e}addShape(t,e,n){const i=new S,s=new ve;return e&&i.copy(e),n&&s.copy(n),this.shapes.push(t),this.shapeOffsets.push(i),this.shapeOrientations.push(s),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=this,this}removeShape(t){const e=this.shapes.indexOf(t);return e===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(e,1),this.shapeOffsets.splice(e,1),this.shapeOrientations.splice(e,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=null,this)}updateBoundingRadius(){const t=this.shapes,e=this.shapeOffsets,n=t.length;let i=0;for(let s=0;s!==n;s++){const o=t[s];o.updateBoundingSphereRadius();const a=e[s].length(),l=o.boundingSphereRadius;a+l>i&&(i=a+l)}this.boundingRadius=i}updateAABB(){const t=this.shapes,e=this.shapeOffsets,n=this.shapeOrientations,i=t.length,s=Bv,o=zv,a=this.quaternion,l=this.aabb,c=kv;for(let h=0;h!==i;h++){const u=t[h];a.vmult(e[h],s),s.vadd(this.position,s),a.mult(n[h],o),u.calculateWorldAABB(s,o,c.lowerBound,c.upperBound),h===0?l.copy(c):l.extend(c)}this.aabbNeedsUpdate=!1}updateInertiaWorld(t){const e=this.invInertia;if(!(e.x===e.y&&e.y===e.z&&!t)){const n=Gv,i=Vv;n.setRotationFromQuaternion(this.quaternion),n.transpose(i),n.scale(e,n),n.mmult(i,this.invInertiaWorld)}}applyForce(t,e){if(e===void 0&&(e=new S),this.type!==Et.DYNAMIC)return;this.sleepState===Et.SLEEPING&&this.wakeUp();const n=Hv;e.cross(t,n),this.force.vadd(t,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(t,e){if(e===void 0&&(e=new S),this.type!==Et.DYNAMIC)return;const n=Wv,i=qv;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyForce(n,i)}applyTorque(t){this.type===Et.DYNAMIC&&(this.sleepState===Et.SLEEPING&&this.wakeUp(),this.torque.vadd(t,this.torque))}applyImpulse(t,e){if(e===void 0&&(e=new S),this.type!==Et.DYNAMIC)return;this.sleepState===Et.SLEEPING&&this.wakeUp();const n=e,i=Xv;i.copy(t),i.scale(this.invMass,i),this.velocity.vadd(i,this.velocity);const s=$v;n.cross(t,s),this.invInertiaWorld.vmult(s,s),this.angularVelocity.vadd(s,this.angularVelocity)}applyLocalImpulse(t,e){if(e===void 0&&(e=new S),this.type!==Et.DYNAMIC)return;const n=Yv,i=jv;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyImpulse(n,i)}updateMassProperties(){const t=Kv;this.invMass=this.mass>0?1/this.mass:0;const e=this.inertia,n=this.fixedRotation;this.updateAABB(),t.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),Ga.calculateInertia(t,this.mass,e),this.invInertia.set(e.x>0&&!n?1/e.x:0,e.y>0&&!n?1/e.y:0,e.z>0&&!n?1/e.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(t,e){const n=new S;return t.vsub(this.position,n),this.angularVelocity.cross(n,e),this.velocity.vadd(e,e),e}integrate(t,e,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===Et.DYNAMIC||this.type===Et.KINEMATIC)||this.sleepState===Et.SLEEPING)return;const i=this.velocity,s=this.angularVelocity,o=this.position,a=this.force,l=this.torque,c=this.quaternion,h=this.invMass,u=this.invInertiaWorld,d=this.linearFactor,f=h*t;i.x+=a.x*f*d.x,i.y+=a.y*f*d.y,i.z+=a.z*f*d.z;const g=u.elements,v=this.angularFactor,p=l.x*v.x,m=l.y*v.y,x=l.z*v.z;s.x+=t*(g[0]*p+g[1]*m+g[2]*x),s.y+=t*(g[3]*p+g[4]*m+g[5]*x),s.z+=t*(g[6]*p+g[7]*m+g[8]*x),o.x+=i.x*t,o.y+=i.y*t,o.z+=i.z*t,c.integrate(this.angularVelocity,t,this.angularFactor,c),e&&(n?c.normalizeFast():c.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}}Et.idCounter=0;Et.COLLIDE_EVENT_NAME="collide";Et.DYNAMIC=Va.DYNAMIC;Et.STATIC=Va.STATIC;Et.KINEMATIC=Va.KINEMATIC;Et.AWAKE=Ha.AWAKE;Et.SLEEPY=Ha.SLEEPY;Et.SLEEPING=Ha.SLEEPING;Et.wakeupEvent={type:"wakeup"};Et.sleepyEvent={type:"sleepy"};Et.sleepEvent={type:"sleep"};const Bv=new S,zv=new ve,kv=new Ye,Gv=new an,Vv=new an;new an;const Hv=new S,Wv=new S,qv=new S,Xv=new S,$v=new S,Yv=new S,jv=new S,Kv=new S;class Zv{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(t,e,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(t,e){return!(!(t.collisionFilterGroup&e.collisionFilterMask)||!(e.collisionFilterGroup&t.collisionFilterMask)||(t.type&Et.STATIC||t.sleepState===Et.SLEEPING)&&(e.type&Et.STATIC||e.sleepState===Et.SLEEPING))}intersectionTest(t,e,n,i){this.useBoundingBoxes?this.doBoundingBoxBroadphase(t,e,n,i):this.doBoundingSphereBroadphase(t,e,n,i)}doBoundingSphereBroadphase(t,e,n,i){const s=Jv;e.position.vsub(t.position,s);const o=(t.boundingRadius+e.boundingRadius)**2;s.lengthSquared()<o&&(n.push(t),i.push(e))}doBoundingBoxBroadphase(t,e,n,i){t.aabbNeedsUpdate&&t.updateAABB(),e.aabbNeedsUpdate&&e.updateAABB(),t.aabb.overlaps(e.aabb)&&(n.push(t),i.push(e))}makePairsUnique(t,e){const n=Qv,i=ty,s=ey,o=t.length;for(let a=0;a!==o;a++)i[a]=t[a],s[a]=e[a];t.length=0,e.length=0;for(let a=0;a!==o;a++){const l=i[a].id,c=s[a].id,h=l<c?`${l},${c}`:`${c},${l}`;n[h]=a,n.keys.push(h)}for(let a=0;a!==n.keys.length;a++){const l=n.keys.pop(),c=n[l];t.push(i[c]),e.push(s[c]),delete n[l]}}setWorld(t){}static boundingSphereCheck(t,e){const n=new S;t.position.vsub(e.position,n);const i=t.shapes[0],s=e.shapes[0];return Math.pow(i.boundingSphereRadius+s.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(t,e,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}}const Jv=new S;new S;new ve;new S;const Qv={keys:[]},ty=[],ey=[];new S;new S;new S;class ny extends Zv{constructor(){super()}collisionPairs(t,e,n){const i=t.bodies,s=i.length;let o,a;for(let l=0;l!==s;l++)for(let c=0;c!==l;c++)o=i[l],a=i[c],this.needBroadphaseCollision(o,a)&&this.intersectionTest(o,a,e,n)}aabbQuery(t,e,n){n===void 0&&(n=[]);for(let i=0;i<t.bodies.length;i++){const s=t.bodies[i];s.aabbNeedsUpdate&&s.updateAABB(),s.aabb.overlaps(e)&&n.push(s)}return n}}class Yr{constructor(){this.rayFromWorld=new S,this.rayToWorld=new S,this.hitNormalWorld=new S,this.hitPointWorld=new S,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(t,e,n,i,s,o,a){this.rayFromWorld.copy(t),this.rayToWorld.copy(e),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(i),this.shape=s,this.body=o,this.distance=a}}let td,ed,nd,id,sd,rd,od;const Wa={CLOSEST:1,ANY:2,ALL:4};td=wt.types.SPHERE;ed=wt.types.PLANE;nd=wt.types.BOX;id=wt.types.CYLINDER;sd=wt.types.CONVEXPOLYHEDRON;rd=wt.types.HEIGHTFIELD;od=wt.types.TRIMESH;class ge{get[td](){return this._intersectSphere}get[ed](){return this._intersectPlane}get[nd](){return this._intersectBox}get[id](){return this._intersectConvex}get[sd](){return this._intersectConvex}get[rd](){return this._intersectHeightfield}get[od](){return this._intersectTrimesh}constructor(t,e){t===void 0&&(t=new S),e===void 0&&(e=new S),this.from=t.clone(),this.to=e.clone(),this.direction=new S,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=ge.ANY,this.result=new Yr,this.hasHit=!1,this.callback=n=>{}}intersectWorld(t,e){return this.mode=e.mode||ge.ANY,this.result=e.result||new Yr,this.skipBackfaces=!!e.skipBackfaces,this.collisionFilterMask=typeof e.collisionFilterMask<"u"?e.collisionFilterMask:-1,this.collisionFilterGroup=typeof e.collisionFilterGroup<"u"?e.collisionFilterGroup:-1,this.checkCollisionResponse=typeof e.checkCollisionResponse<"u"?e.checkCollisionResponse:!0,e.from&&this.from.copy(e.from),e.to&&this.to.copy(e.to),this.callback=e.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(qc),Ko.length=0,t.broadphase.aabbQuery(t,qc,Ko),this.intersectBodies(Ko),this.hasHit}intersectBody(t,e){e&&(this.result=e,this.updateDirection());const n=this.checkCollisionResponse;if(n&&!t.collisionResponse||!(this.collisionFilterGroup&t.collisionFilterMask)||!(t.collisionFilterGroup&this.collisionFilterMask))return;const i=iy,s=sy;for(let o=0,a=t.shapes.length;o<a;o++){const l=t.shapes[o];if(!(n&&!l.collisionResponse)&&(t.quaternion.mult(t.shapeOrientations[o],s),t.quaternion.vmult(t.shapeOffsets[o],i),i.vadd(t.position,i),this.intersectShape(l,s,i,t),this.result.shouldStop))break}}intersectBodies(t,e){e&&(this.result=e,this.updateDirection());for(let n=0,i=t.length;!this.result.shouldStop&&n<i;n++)this.intersectBody(t[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(t,e,n,i){const s=this.from;if(yy(s,this.direction,n)>t.boundingSphereRadius)return;const a=this[t.type];a&&a.call(this,t,e,n,i,t)}_intersectBox(t,e,n,i,s){return this._intersectConvex(t.convexPolyhedronRepresentation,e,n,i,s)}_intersectPlane(t,e,n,i,s){const o=this.from,a=this.to,l=this.direction,c=new S(0,0,1);e.vmult(c,c);const h=new S;o.vsub(n,h);const u=h.dot(c);a.vsub(n,h);const d=h.dot(c);if(u*d>0||o.distanceTo(a)<u)return;const f=c.dot(l);if(Math.abs(f)<this.precision)return;const g=new S,v=new S,p=new S;o.vsub(n,g);const m=-c.dot(g)/f;l.scale(m,v),o.vadd(v,p),this.reportIntersection(c,p,s,i,-1)}getAABB(t){const{lowerBound:e,upperBound:n}=t,i=this.to,s=this.from;e.x=Math.min(i.x,s.x),e.y=Math.min(i.y,s.y),e.z=Math.min(i.z,s.z),n.x=Math.max(i.x,s.x),n.y=Math.max(i.y,s.y),n.z=Math.max(i.z,s.z)}_intersectHeightfield(t,e,n,i,s){t.data,t.elementSize;const o=ry;o.from.copy(this.from),o.to.copy(this.to),Jt.pointToLocalFrame(n,e,o.from,o.from),Jt.pointToLocalFrame(n,e,o.to,o.to),o.updateDirection();const a=oy;let l,c,h,u;l=c=0,h=u=t.data.length-1;const d=new Ye;o.getAABB(d),t.getIndexOfPosition(d.lowerBound.x,d.lowerBound.y,a,!0),l=Math.max(l,a[0]),c=Math.max(c,a[1]),t.getIndexOfPosition(d.upperBound.x,d.upperBound.y,a,!0),h=Math.min(h,a[0]+1),u=Math.min(u,a[1]+1);for(let f=l;f<h;f++)for(let g=c;g<u;g++){if(this.result.shouldStop)return;if(t.getAabbAtIndex(f,g,d),!!d.overlapsRay(o)){if(t.getConvexTrianglePillar(f,g,!1),Jt.pointToWorldFrame(n,e,t.pillarOffset,wr),this._intersectConvex(t.pillarConvex,e,wr,i,s,Xc),this.result.shouldStop)return;t.getConvexTrianglePillar(f,g,!0),Jt.pointToWorldFrame(n,e,t.pillarOffset,wr),this._intersectConvex(t.pillarConvex,e,wr,i,s,Xc)}}}_intersectSphere(t,e,n,i,s){const o=this.from,a=this.to,l=t.radius,c=(a.x-o.x)**2+(a.y-o.y)**2+(a.z-o.z)**2,h=2*((a.x-o.x)*(o.x-n.x)+(a.y-o.y)*(o.y-n.y)+(a.z-o.z)*(o.z-n.z)),u=(o.x-n.x)**2+(o.y-n.y)**2+(o.z-n.z)**2-l**2,d=h**2-4*c*u,f=ay,g=ly;if(!(d<0))if(d===0)o.lerp(a,d,f),f.vsub(n,g),g.normalize(),this.reportIntersection(g,f,s,i,-1);else{const v=(-h-Math.sqrt(d))/(2*c),p=(-h+Math.sqrt(d))/(2*c);if(v>=0&&v<=1&&(o.lerp(a,v,f),f.vsub(n,g),g.normalize(),this.reportIntersection(g,f,s,i,-1)),this.result.shouldStop)return;p>=0&&p<=1&&(o.lerp(a,p,f),f.vsub(n,g),g.normalize(),this.reportIntersection(g,f,s,i,-1))}}_intersectConvex(t,e,n,i,s,o){const a=cy,l=$c,c=o&&o.faceList||null,h=t.faces,u=t.vertices,d=t.faceNormals,f=this.direction,g=this.from,v=this.to,p=g.distanceTo(v),m=c?c.length:h.length,x=this.result;for(let y=0;!x.shouldStop&&y<m;y++){const b=c?c[y]:y,R=h[b],T=d[b],A=e,I=n;l.copy(u[R[0]]),A.vmult(l,l),l.vadd(I,l),l.vsub(g,l),A.vmult(T,a);const w=f.dot(a);if(Math.abs(w)<this.precision)continue;const _=a.dot(l)/w;if(!(_<0)){f.scale(_,Ue),Ue.vadd(g,Ue),nn.copy(u[R[0]]),A.vmult(nn,nn),I.vadd(nn,nn);for(let C=1;!x.shouldStop&&C<R.length-1;C++){un.copy(u[R[C]]),fn.copy(u[R[C+1]]),A.vmult(un,un),A.vmult(fn,fn),I.vadd(un,un),I.vadd(fn,fn);const k=Ue.distanceTo(g);!(ge.pointInTriangle(Ue,nn,un,fn)||ge.pointInTriangle(Ue,un,nn,fn))||k>p||this.reportIntersection(a,Ue,s,i,b)}}}}_intersectTrimesh(t,e,n,i,s,o){const a=hy,l=gy,c=vy,h=$c,u=dy,d=uy,f=fy,g=my,v=py,p=t.indices;t.vertices;const m=this.from,x=this.to,y=this.direction;c.position.copy(n),c.quaternion.copy(e),Jt.vectorToLocalFrame(n,e,y,u),Jt.pointToLocalFrame(n,e,m,d),Jt.pointToLocalFrame(n,e,x,f),f.x*=t.scale.x,f.y*=t.scale.y,f.z*=t.scale.z,d.x*=t.scale.x,d.y*=t.scale.y,d.z*=t.scale.z,f.vsub(d,u),u.normalize();const b=d.distanceSquared(f);t.tree.rayQuery(this,c,l);for(let R=0,T=l.length;!this.result.shouldStop&&R!==T;R++){const A=l[R];t.getNormal(A,a),t.getVertex(p[A*3],nn),nn.vsub(d,h);const I=u.dot(a),w=a.dot(h)/I;if(w<0)continue;u.scale(w,Ue),Ue.vadd(d,Ue),t.getVertex(p[A*3+1],un),t.getVertex(p[A*3+2],fn);const _=Ue.distanceSquared(d);!(ge.pointInTriangle(Ue,un,nn,fn)||ge.pointInTriangle(Ue,nn,un,fn))||_>b||(Jt.vectorToWorldFrame(e,a,v),Jt.pointToWorldFrame(n,e,Ue,g),this.reportIntersection(v,g,s,i,A))}l.length=0}reportIntersection(t,e,n,i,s){const o=this.from,a=this.to,l=o.distanceTo(e),c=this.result;if(!(this.skipBackfaces&&t.dot(this.direction)>0))switch(c.hitFaceIndex=typeof s<"u"?s:-1,this.mode){case ge.ALL:this.hasHit=!0,c.set(o,a,t,e,n,i,l),c.hasHit=!0,this.callback(c);break;case ge.CLOSEST:(l<c.distance||!c.hasHit)&&(this.hasHit=!0,c.hasHit=!0,c.set(o,a,t,e,n,i,l));break;case ge.ANY:this.hasHit=!0,c.hasHit=!0,c.set(o,a,t,e,n,i,l),c.shouldStop=!0;break}}static pointInTriangle(t,e,n,i){i.vsub(e,gi),n.vsub(e,ys),t.vsub(e,Zo);const s=gi.dot(gi),o=gi.dot(ys),a=gi.dot(Zo),l=ys.dot(ys),c=ys.dot(Zo);let h,u;return(h=l*a-o*c)>=0&&(u=s*c-o*a)>=0&&h+u<s*l-o*o}}ge.CLOSEST=Wa.CLOSEST;ge.ANY=Wa.ANY;ge.ALL=Wa.ALL;const qc=new Ye,Ko=[],ys=new S,Zo=new S,iy=new S,sy=new ve,Ue=new S,nn=new S,un=new S,fn=new S;new S;new Yr;const Xc={faceList:[0]},wr=new S,ry=new ge,oy=[],ay=new S,ly=new S,cy=new S;new S;new S;const $c=new S,hy=new S,dy=new S,uy=new S,fy=new S,py=new S,my=new S;new Ye;const gy=[],vy=new Jt,gi=new S,Er=new S;function yy(r,t,e){e.vsub(r,gi);const n=gi.dot(t);return t.scale(n,Er),Er.vadd(r,Er),e.distanceTo(Er)}class xy{static defaults(t,e){t===void 0&&(t={});for(let n in e)n in t||(t[n]=e[n]);return t}}class Yc{constructor(){this.spatial=new S,this.rotational=new S}multiplyElement(t){return t.spatial.dot(this.spatial)+t.rotational.dot(this.rotational)}multiplyVectors(t,e){return t.dot(this.spatial)+e.dot(this.rotational)}}class ks{constructor(t,e,n,i){n===void 0&&(n=-1e6),i===void 0&&(i=1e6),this.id=ks.idCounter++,this.minForce=n,this.maxForce=i,this.bi=t,this.bj=e,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new Yc,this.jacobianElementB=new Yc,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(t,e,n){const i=e,s=t,o=n;this.a=4/(o*(1+4*i)),this.b=4*i/(1+4*i),this.eps=4/(o*o*s*(1+4*i))}computeB(t,e,n){const i=this.computeGW(),s=this.computeGq(),o=this.computeGiMf();return-s*t-i*e-o*n}computeGq(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.position,o=i.position;return t.spatial.dot(s)+e.spatial.dot(o)}computeGW(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.velocity,o=i.velocity,a=n.angularVelocity,l=i.angularVelocity;return t.multiplyVectors(s,a)+e.multiplyVectors(o,l)}computeGWlambda(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.vlambda,o=i.vlambda,a=n.wlambda,l=i.wlambda;return t.multiplyVectors(s,a)+e.multiplyVectors(o,l)}computeGiMf(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.force,o=n.torque,a=i.force,l=i.torque,c=n.invMassSolve,h=i.invMassSolve;return s.scale(c,jc),a.scale(h,Kc),n.invInertiaWorldSolve.vmult(o,Zc),i.invInertiaWorldSolve.vmult(l,Jc),t.multiplyVectors(jc,Zc)+e.multiplyVectors(Kc,Jc)}computeGiMGt(){const t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.invMassSolve,o=i.invMassSolve,a=n.invInertiaWorldSolve,l=i.invInertiaWorldSolve;let c=s+o;return a.vmult(t.rotational,Tr),c+=Tr.dot(t.rotational),l.vmult(e.rotational,Tr),c+=Tr.dot(e.rotational),c}addToWlambda(t){const e=this.jacobianElementA,n=this.jacobianElementB,i=this.bi,s=this.bj,o=_y;i.vlambda.addScaledVector(i.invMassSolve*t,e.spatial,i.vlambda),s.vlambda.addScaledVector(s.invMassSolve*t,n.spatial,s.vlambda),i.invInertiaWorldSolve.vmult(e.rotational,o),i.wlambda.addScaledVector(t,o,i.wlambda),s.invInertiaWorldSolve.vmult(n.rotational,o),s.wlambda.addScaledVector(t,o,s.wlambda)}computeC(){return this.computeGiMGt()+this.eps}}ks.idCounter=0;const jc=new S,Kc=new S,Zc=new S,Jc=new S,Tr=new S,_y=new S;class by extends ks{constructor(t,e,n){n===void 0&&(n=1e6),super(t,e,0,n),this.restitution=0,this.ri=new S,this.rj=new S,this.ni=new S}computeB(t){const e=this.a,n=this.b,i=this.bi,s=this.bj,o=this.ri,a=this.rj,l=Sy,c=My,h=i.velocity,u=i.angularVelocity;i.force,i.torque;const d=s.velocity,f=s.angularVelocity;s.force,s.torque;const g=wy,v=this.jacobianElementA,p=this.jacobianElementB,m=this.ni;o.cross(m,l),a.cross(m,c),m.negate(v.spatial),l.negate(v.rotational),p.spatial.copy(m),p.rotational.copy(c),g.copy(s.position),g.vadd(a,g),g.vsub(i.position,g),g.vsub(o,g);const x=m.dot(g),y=this.restitution+1,b=y*d.dot(m)-y*h.dot(m)+f.dot(c)-u.dot(l),R=this.computeGiMf();return-x*e-b*n-t*R}getImpactVelocityAlongNormal(){const t=Ey,e=Ty,n=Ay,i=Cy,s=Ry;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,i),this.bi.getVelocityAtWorldPoint(n,t),this.bj.getVelocityAtWorldPoint(i,e),t.vsub(e,s),this.ni.dot(s)}}const Sy=new S,My=new S,wy=new S,Ey=new S,Ty=new S,Ay=new S,Cy=new S,Ry=new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;class Qc extends ks{constructor(t,e,n){super(t,e,-n,n),this.ri=new S,this.rj=new S,this.t=new S}computeB(t){this.a;const e=this.b;this.bi,this.bj;const n=this.ri,i=this.rj,s=Py,o=Ly,a=this.t;n.cross(a,s),i.cross(a,o);const l=this.jacobianElementA,c=this.jacobianElementB;a.negate(l.spatial),s.negate(l.rotational),c.spatial.copy(a),c.rotational.copy(o);const h=this.computeGW(),u=this.computeGiMf();return-h*e-t*u}}const Py=new S,Ly=new S;class eo{constructor(t,e,n){n=xy.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=eo.idCounter++,this.materials=[t,e],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}}eo.idCounter=0;class Gs{constructor(t){t===void 0&&(t={});let e="";typeof t=="string"&&(e=t,t={}),this.name=e,this.id=Gs.idCounter++,this.friction=typeof t.friction<"u"?t.friction:-1,this.restitution=typeof t.restitution<"u"?t.restitution:-1}}Gs.idCounter=0;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new ge;new S;new S;new S;new S(1,0,0),new S(0,1,0),new S(0,0,1);new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;class Iy extends wt{constructor(t){if(super({type:wt.types.SPHERE}),this.radius=t!==void 0?t:1,this.radius<0)throw new Error("The sphere radius cannot be negative.");this.updateBoundingSphereRadius()}calculateLocalInertia(t,e){e===void 0&&(e=new S);const n=2*t*this.radius*this.radius/5;return e.x=n,e.y=n,e.z=n,e}volume(){return 4*Math.PI*Math.pow(this.radius,3)/3}updateBoundingSphereRadius(){this.boundingSphereRadius=this.radius}calculateWorldAABB(t,e,n,i){const s=this.radius,o=["x","y","z"];for(let a=0;a<o.length;a++){const l=o[a];n[l]=t[l]-s,i[l]=t[l]+s}}}new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new Ye;new S;new Ye;new S;new S;new S;new S;new S;new S;new S;new Ye;new S;new Jt;new Ye;class Dy{constructor(){this.equations=[]}solve(t,e){return 0}addEquation(t){t.enabled&&!t.bi.isTrigger&&!t.bj.isTrigger&&this.equations.push(t)}removeEquation(t){const e=this.equations,n=e.indexOf(t);n!==-1&&e.splice(n,1)}removeAllEquations(){this.equations.length=0}}class Ny extends Dy{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(t,e){let n=0;const i=this.iterations,s=this.tolerance*this.tolerance,o=this.equations,a=o.length,l=e.bodies,c=l.length,h=t;let u,d,f,g,v,p;if(a!==0)for(let b=0;b!==c;b++)l[b].updateSolveMassProperties();const m=Oy,x=Fy,y=Uy;m.length=a,x.length=a,y.length=a;for(let b=0;b!==a;b++){const R=o[b];y[b]=0,x[b]=R.computeB(h),m[b]=1/R.computeC()}if(a!==0){for(let T=0;T!==c;T++){const A=l[T],I=A.vlambda,w=A.wlambda;I.set(0,0,0),w.set(0,0,0)}for(n=0;n!==i;n++){g=0;for(let T=0;T!==a;T++){const A=o[T];u=x[T],d=m[T],p=y[T],v=A.computeGWlambda(),f=d*(u-v-A.eps*p),p+f<A.minForce?f=A.minForce-p:p+f>A.maxForce&&(f=A.maxForce-p),y[T]+=f,g+=f>0?f:-f,A.addToWlambda(f)}if(g*g<s)break}for(let T=0;T!==c;T++){const A=l[T],I=A.velocity,w=A.angularVelocity;A.vlambda.vmul(A.linearFactor,A.vlambda),I.vadd(A.vlambda,I),A.wlambda.vmul(A.angularFactor,A.wlambda),w.vadd(A.wlambda,w)}let b=o.length;const R=1/h;for(;b--;)o[b].multiplier=y[b]*R}return n}}const Uy=[],Oy=[],Fy=[];class By{constructor(){this.objects=[],this.type=Object}release(){const t=arguments.length;for(let e=0;e!==t;e++)this.objects.push(e<0||arguments.length<=e?void 0:arguments[e]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(t){const e=this.objects;for(;e.length>t;)e.pop();for(;e.length<t;)e.push(this.constructObject());return this}}class zy extends By{constructor(){super(...arguments),this.type=S}constructObject(){return new S}}const oe={sphereSphere:wt.types.SPHERE,spherePlane:wt.types.SPHERE|wt.types.PLANE,boxBox:wt.types.BOX|wt.types.BOX,sphereBox:wt.types.SPHERE|wt.types.BOX,planeBox:wt.types.PLANE|wt.types.BOX,convexConvex:wt.types.CONVEXPOLYHEDRON,sphereConvex:wt.types.SPHERE|wt.types.CONVEXPOLYHEDRON,planeConvex:wt.types.PLANE|wt.types.CONVEXPOLYHEDRON,boxConvex:wt.types.BOX|wt.types.CONVEXPOLYHEDRON,sphereHeightfield:wt.types.SPHERE|wt.types.HEIGHTFIELD,boxHeightfield:wt.types.BOX|wt.types.HEIGHTFIELD,convexHeightfield:wt.types.CONVEXPOLYHEDRON|wt.types.HEIGHTFIELD,sphereParticle:wt.types.PARTICLE|wt.types.SPHERE,planeParticle:wt.types.PLANE|wt.types.PARTICLE,boxParticle:wt.types.BOX|wt.types.PARTICLE,convexParticle:wt.types.PARTICLE|wt.types.CONVEXPOLYHEDRON,cylinderCylinder:wt.types.CYLINDER,sphereCylinder:wt.types.SPHERE|wt.types.CYLINDER,planeCylinder:wt.types.PLANE|wt.types.CYLINDER,boxCylinder:wt.types.BOX|wt.types.CYLINDER,convexCylinder:wt.types.CONVEXPOLYHEDRON|wt.types.CYLINDER,heightfieldCylinder:wt.types.HEIGHTFIELD|wt.types.CYLINDER,particleCylinder:wt.types.PARTICLE|wt.types.CYLINDER,sphereTrimesh:wt.types.SPHERE|wt.types.TRIMESH,planeTrimesh:wt.types.PLANE|wt.types.TRIMESH};class ky{get[oe.sphereSphere](){return this.sphereSphere}get[oe.spherePlane](){return this.spherePlane}get[oe.boxBox](){return this.boxBox}get[oe.sphereBox](){return this.sphereBox}get[oe.planeBox](){return this.planeBox}get[oe.convexConvex](){return this.convexConvex}get[oe.sphereConvex](){return this.sphereConvex}get[oe.planeConvex](){return this.planeConvex}get[oe.boxConvex](){return this.boxConvex}get[oe.sphereHeightfield](){return this.sphereHeightfield}get[oe.boxHeightfield](){return this.boxHeightfield}get[oe.convexHeightfield](){return this.convexHeightfield}get[oe.sphereParticle](){return this.sphereParticle}get[oe.planeParticle](){return this.planeParticle}get[oe.boxParticle](){return this.boxParticle}get[oe.convexParticle](){return this.convexParticle}get[oe.cylinderCylinder](){return this.convexConvex}get[oe.sphereCylinder](){return this.sphereConvex}get[oe.planeCylinder](){return this.planeConvex}get[oe.boxCylinder](){return this.boxConvex}get[oe.convexCylinder](){return this.convexConvex}get[oe.heightfieldCylinder](){return this.heightfieldCylinder}get[oe.particleCylinder](){return this.particleCylinder}get[oe.sphereTrimesh](){return this.sphereTrimesh}get[oe.planeTrimesh](){return this.planeTrimesh}constructor(t){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new zy,this.world=t,this.currentContactMaterial=t.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(t,e,n,i,s,o){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=t,a.bj=e):a=new by(t,e),a.enabled=t.collisionResponse&&e.collisionResponse&&n.collisionResponse&&i.collisionResponse;const l=this.currentContactMaterial;a.restitution=l.restitution,a.setSpookParams(l.contactEquationStiffness,l.contactEquationRelaxation,this.world.dt);const c=n.material||t.material,h=i.material||e.material;return c&&h&&c.restitution>=0&&h.restitution>=0&&(a.restitution=c.restitution*h.restitution),a.si=s||n,a.sj=o||i,a}createFrictionEquationsFromContact(t,e){const n=t.bi,i=t.bj,s=t.si,o=t.sj,a=this.world,l=this.currentContactMaterial;let c=l.friction;const h=s.material||n.material,u=o.material||i.material;if(h&&u&&h.friction>=0&&u.friction>=0&&(c=h.friction*u.friction),c>0){const d=c*(a.frictionGravity||a.gravity).length();let f=n.invMass+i.invMass;f>0&&(f=1/f);const g=this.frictionEquationPool,v=g.length?g.pop():new Qc(n,i,d*f),p=g.length?g.pop():new Qc(n,i,d*f);return v.bi=p.bi=n,v.bj=p.bj=i,v.minForce=p.minForce=-d*f,v.maxForce=p.maxForce=d*f,v.ri.copy(t.ri),v.rj.copy(t.rj),p.ri.copy(t.ri),p.rj.copy(t.rj),t.ni.tangents(v.t,p.t),v.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),p.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),v.enabled=p.enabled=t.enabled,e.push(v,p),!0}return!1}createFrictionFromAverage(t){let e=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(e,this.frictionResult)||t===1)return;const n=this.frictionResult[this.frictionResult.length-2],i=this.frictionResult[this.frictionResult.length-1];ci.setZero(),qi.setZero(),Xi.setZero();const s=e.bi;e.bj;for(let a=0;a!==t;a++)e=this.result[this.result.length-1-a],e.bi!==s?(ci.vadd(e.ni,ci),qi.vadd(e.ri,qi),Xi.vadd(e.rj,Xi)):(ci.vsub(e.ni,ci),qi.vadd(e.rj,qi),Xi.vadd(e.ri,Xi));const o=1/t;qi.scale(o,n.ri),Xi.scale(o,n.rj),i.ri.copy(n.ri),i.rj.copy(n.rj),ci.normalize(),ci.tangents(n.t,i.t)}getContacts(t,e,n,i,s,o,a){this.contactPointPool=s,this.frictionEquationPool=a,this.result=i,this.frictionResult=o;const l=Hy,c=Wy,h=Gy,u=Vy;for(let d=0,f=t.length;d!==f;d++){const g=t[d],v=e[d];let p=null;g.material&&v.material&&(p=n.getContactMaterial(g.material,v.material)||null);const m=g.type&Et.KINEMATIC&&v.type&Et.STATIC||g.type&Et.STATIC&&v.type&Et.KINEMATIC||g.type&Et.KINEMATIC&&v.type&Et.KINEMATIC;for(let x=0;x<g.shapes.length;x++){g.quaternion.mult(g.shapeOrientations[x],l),g.quaternion.vmult(g.shapeOffsets[x],h),h.vadd(g.position,h);const y=g.shapes[x];for(let b=0;b<v.shapes.length;b++){v.quaternion.mult(v.shapeOrientations[b],c),v.quaternion.vmult(v.shapeOffsets[b],u),u.vadd(v.position,u);const R=v.shapes[b];if(!(y.collisionFilterMask&R.collisionFilterGroup&&R.collisionFilterMask&y.collisionFilterGroup)||h.distanceTo(u)>y.boundingSphereRadius+R.boundingSphereRadius)continue;let T=null;y.material&&R.material&&(T=n.getContactMaterial(y.material,R.material)||null),this.currentContactMaterial=T||p||n.defaultContactMaterial;const A=y.type|R.type,I=this[A];if(I){let w=!1;y.type<R.type?w=I.call(this,y,R,h,u,l,c,g,v,y,R,m):w=I.call(this,R,y,u,h,c,l,v,g,y,R,m),w&&m&&(n.shapeOverlapKeeper.set(y.id,R.id),n.bodyOverlapKeeper.set(g.id,v.id))}}}}}sphereSphere(t,e,n,i,s,o,a,l,c,h,u){if(u)return n.distanceSquared(i)<(t.radius+e.radius)**2;const d=this.createContactEquation(a,l,t,e,c,h);i.vsub(n,d.ni),d.ni.normalize(),d.ri.copy(d.ni),d.rj.copy(d.ni),d.ri.scale(t.radius,d.ri),d.rj.scale(-e.radius,d.rj),d.ri.vadd(n,d.ri),d.ri.vsub(a.position,d.ri),d.rj.vadd(i,d.rj),d.rj.vsub(l.position,d.rj),this.result.push(d),this.createFrictionEquationsFromContact(d,this.frictionResult)}spherePlane(t,e,n,i,s,o,a,l,c,h,u){const d=this.createContactEquation(a,l,t,e,c,h);if(d.ni.set(0,0,1),o.vmult(d.ni,d.ni),d.ni.negate(d.ni),d.ni.normalize(),d.ni.scale(t.radius,d.ri),n.vsub(i,Ar),d.ni.scale(d.ni.dot(Ar),th),Ar.vsub(th,d.rj),-Ar.dot(d.ni)<=t.radius){if(u)return!0;const f=d.ri,g=d.rj;f.vadd(n,f),f.vsub(a.position,f),g.vadd(i,g),g.vsub(l.position,g),this.result.push(d),this.createFrictionEquationsFromContact(d,this.frictionResult)}}boxBox(t,e,n,i,s,o,a,l,c,h,u){return t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e.convexPolyhedronRepresentation,n,i,s,o,a,l,t,e,u)}sphereBox(t,e,n,i,s,o,a,l,c,h,u){const d=this.v3pool,f=gx;n.vsub(i,Cr),e.getSideNormals(f,o);const g=t.radius;let v=!1;const p=yx,m=xx,x=_x;let y=null,b=0,R=0,T=0,A=null;for(let D=0,$=f.length;D!==$&&v===!1;D++){const V=fx;V.copy(f[D]);const J=V.length();V.normalize();const pt=Cr.dot(V);if(pt<J+g&&pt>0){const dt=px,ct=mx;dt.copy(f[(D+1)%3]),ct.copy(f[(D+2)%3]);const Xt=dt.length(),Y=ct.length();dt.normalize(),ct.normalize();const st=Cr.dot(dt),_t=Cr.dot(ct);if(st<Xt&&st>-Xt&&_t<Y&&_t>-Y){const ht=Math.abs(pt-J-g);if((A===null||ht<A)&&(A=ht,R=st,T=_t,y=J,p.copy(V),m.copy(dt),x.copy(ct),b++,u))return!0}}}if(b){v=!0;const D=this.createContactEquation(a,l,t,e,c,h);p.scale(-g,D.ri),D.ni.copy(p),D.ni.negate(D.ni),p.scale(y,p),m.scale(R,m),p.vadd(m,p),x.scale(T,x),p.vadd(x,D.rj),D.ri.vadd(n,D.ri),D.ri.vsub(a.position,D.ri),D.rj.vadd(i,D.rj),D.rj.vsub(l.position,D.rj),this.result.push(D),this.createFrictionEquationsFromContact(D,this.frictionResult)}let I=d.get();const w=vx;for(let D=0;D!==2&&!v;D++)for(let $=0;$!==2&&!v;$++)for(let V=0;V!==2&&!v;V++)if(I.set(0,0,0),D?I.vadd(f[0],I):I.vsub(f[0],I),$?I.vadd(f[1],I):I.vsub(f[1],I),V?I.vadd(f[2],I):I.vsub(f[2],I),i.vadd(I,w),w.vsub(n,w),w.lengthSquared()<g*g){if(u)return!0;v=!0;const J=this.createContactEquation(a,l,t,e,c,h);J.ri.copy(w),J.ri.normalize(),J.ni.copy(J.ri),J.ri.scale(g,J.ri),J.rj.copy(I),J.ri.vadd(n,J.ri),J.ri.vsub(a.position,J.ri),J.rj.vadd(i,J.rj),J.rj.vsub(l.position,J.rj),this.result.push(J),this.createFrictionEquationsFromContact(J,this.frictionResult)}d.release(I),I=null;const _=d.get(),C=d.get(),k=d.get(),L=d.get(),F=d.get(),B=f.length;for(let D=0;D!==B&&!v;D++)for(let $=0;$!==B&&!v;$++)if(D%3!==$%3){f[$].cross(f[D],_),_.normalize(),f[D].vadd(f[$],C),k.copy(n),k.vsub(C,k),k.vsub(i,k);const V=k.dot(_);_.scale(V,L);let J=0;for(;J===D%3||J===$%3;)J++;F.copy(n),F.vsub(L,F),F.vsub(C,F),F.vsub(i,F);const pt=Math.abs(V),dt=F.length();if(pt<f[J].length()&&dt<g){if(u)return!0;v=!0;const ct=this.createContactEquation(a,l,t,e,c,h);C.vadd(L,ct.rj),ct.rj.copy(ct.rj),F.negate(ct.ni),ct.ni.normalize(),ct.ri.copy(ct.rj),ct.ri.vadd(i,ct.ri),ct.ri.vsub(n,ct.ri),ct.ri.normalize(),ct.ri.scale(g,ct.ri),ct.ri.vadd(n,ct.ri),ct.ri.vsub(a.position,ct.ri),ct.rj.vadd(i,ct.rj),ct.rj.vsub(l.position,ct.rj),this.result.push(ct),this.createFrictionEquationsFromContact(ct,this.frictionResult)}}d.release(_,C,k,L,F)}planeBox(t,e,n,i,s,o,a,l,c,h,u){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,e.convexPolyhedronRepresentation.id=e.id,this.planeConvex(t,e.convexPolyhedronRepresentation,n,i,s,o,a,l,t,e,u)}convexConvex(t,e,n,i,s,o,a,l,c,h,u,d,f){const g=Ux;if(!(n.distanceTo(i)>t.boundingSphereRadius+e.boundingSphereRadius)&&t.findSeparatingAxis(e,n,s,i,o,g,d,f)){const v=[],p=Ox;t.clipAgainstHull(n,s,e,i,o,g,-100,100,v);let m=0;for(let x=0;x!==v.length;x++){if(u)return!0;const y=this.createContactEquation(a,l,t,e,c,h),b=y.ri,R=y.rj;g.negate(y.ni),v[x].normal.negate(p),p.scale(v[x].depth,p),v[x].point.vadd(p,b),R.copy(v[x].point),b.vsub(n,b),R.vsub(i,R),b.vadd(n,b),b.vsub(a.position,b),R.vadd(i,R),R.vsub(l.position,R),this.result.push(y),m++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(y,this.frictionResult)}this.enableFrictionReduction&&m&&this.createFrictionFromAverage(m)}}sphereConvex(t,e,n,i,s,o,a,l,c,h,u){const d=this.v3pool;n.vsub(i,bx);const f=e.faceNormals,g=e.faces,v=e.vertices,p=t.radius;let m=!1;for(let x=0;x!==v.length;x++){const y=v[x],b=Ex;o.vmult(y,b),i.vadd(b,b);const R=wx;if(b.vsub(n,R),R.lengthSquared()<p*p){if(u)return!0;m=!0;const T=this.createContactEquation(a,l,t,e,c,h);T.ri.copy(R),T.ri.normalize(),T.ni.copy(T.ri),T.ri.scale(p,T.ri),b.vsub(i,T.rj),T.ri.vadd(n,T.ri),T.ri.vsub(a.position,T.ri),T.rj.vadd(i,T.rj),T.rj.vsub(l.position,T.rj),this.result.push(T),this.createFrictionEquationsFromContact(T,this.frictionResult);return}}for(let x=0,y=g.length;x!==y&&m===!1;x++){const b=f[x],R=g[x],T=Tx;o.vmult(b,T);const A=Ax;o.vmult(v[R[0]],A),A.vadd(i,A);const I=Cx;T.scale(-p,I),n.vadd(I,I);const w=Rx;I.vsub(A,w);const _=w.dot(T),C=Px;if(n.vsub(A,C),_<0&&C.dot(T)>0){const k=[];for(let L=0,F=R.length;L!==F;L++){const B=d.get();o.vmult(v[R[L]],B),i.vadd(B,B),k.push(B)}if(ux(k,T,n)){if(u)return!0;m=!0;const L=this.createContactEquation(a,l,t,e,c,h);T.scale(-p,L.ri),T.negate(L.ni);const F=d.get();T.scale(-_,F);const B=d.get();T.scale(-p,B),n.vsub(i,L.rj),L.rj.vadd(B,L.rj),L.rj.vadd(F,L.rj),L.rj.vadd(i,L.rj),L.rj.vsub(l.position,L.rj),L.ri.vadd(n,L.ri),L.ri.vsub(a.position,L.ri),d.release(F),d.release(B),this.result.push(L),this.createFrictionEquationsFromContact(L,this.frictionResult);for(let D=0,$=k.length;D!==$;D++)d.release(k[D]);return}else for(let L=0;L!==R.length;L++){const F=d.get(),B=d.get();o.vmult(v[R[(L+1)%R.length]],F),o.vmult(v[R[(L+2)%R.length]],B),i.vadd(F,F),i.vadd(B,B);const D=Sx;B.vsub(F,D);const $=Mx;D.unit($);const V=d.get(),J=d.get();n.vsub(F,J);const pt=J.dot($);$.scale(pt,V),V.vadd(F,V);const dt=d.get();if(V.vsub(n,dt),pt>0&&pt*pt<D.lengthSquared()&&dt.lengthSquared()<p*p){if(u)return!0;const ct=this.createContactEquation(a,l,t,e,c,h);V.vsub(i,ct.rj),V.vsub(n,ct.ni),ct.ni.normalize(),ct.ni.scale(p,ct.ri),ct.rj.vadd(i,ct.rj),ct.rj.vsub(l.position,ct.rj),ct.ri.vadd(n,ct.ri),ct.ri.vsub(a.position,ct.ri),this.result.push(ct),this.createFrictionEquationsFromContact(ct,this.frictionResult);for(let Xt=0,Y=k.length;Xt!==Y;Xt++)d.release(k[Xt]);d.release(F),d.release(B),d.release(V),d.release(dt),d.release(J);return}d.release(F),d.release(B),d.release(V),d.release(dt),d.release(J)}for(let L=0,F=k.length;L!==F;L++)d.release(k[L])}}}planeConvex(t,e,n,i,s,o,a,l,c,h,u){const d=Lx,f=Ix;f.set(0,0,1),s.vmult(f,f);let g=0;const v=Dx;for(let p=0;p!==e.vertices.length;p++)if(d.copy(e.vertices[p]),o.vmult(d,d),i.vadd(d,d),d.vsub(n,v),f.dot(v)<=0){if(u)return!0;const x=this.createContactEquation(a,l,t,e,c,h),y=Nx;f.scale(f.dot(v),y),d.vsub(y,y),y.vsub(n,x.ri),x.ni.copy(f),d.vsub(i,x.rj),x.ri.vadd(n,x.ri),x.ri.vsub(a.position,x.ri),x.rj.vadd(i,x.rj),x.rj.vsub(l.position,x.rj),this.result.push(x),g++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(x,this.frictionResult)}this.enableFrictionReduction&&g&&this.createFrictionFromAverage(g)}boxConvex(t,e,n,i,s,o,a,l,c,h,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e,n,i,s,o,a,l,t,e,u)}sphereHeightfield(t,e,n,i,s,o,a,l,c,h,u){const d=e.data,f=t.radius,g=e.elementSize,v=Yx,p=$x;Jt.pointToLocalFrame(i,o,n,p);let m=Math.floor((p.x-f)/g)-1,x=Math.ceil((p.x+f)/g)+1,y=Math.floor((p.y-f)/g)-1,b=Math.ceil((p.y+f)/g)+1;if(x<0||b<0||m>d.length||y>d[0].length)return;m<0&&(m=0),x<0&&(x=0),y<0&&(y=0),b<0&&(b=0),m>=d.length&&(m=d.length-1),x>=d.length&&(x=d.length-1),b>=d[0].length&&(b=d[0].length-1),y>=d[0].length&&(y=d[0].length-1);const R=[];e.getRectMinMax(m,y,x,b,R);const T=R[0],A=R[1];if(p.z-f>A||p.z+f<T)return;const I=this.result;for(let w=m;w<x;w++)for(let _=y;_<b;_++){const C=I.length;let k=!1;if(e.getConvexTrianglePillar(w,_,!1),Jt.pointToWorldFrame(i,o,e.pillarOffset,v),n.distanceTo(v)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(k=this.sphereConvex(t,e.pillarConvex,n,v,s,o,a,l,t,e,u)),u&&k||(e.getConvexTrianglePillar(w,_,!0),Jt.pointToWorldFrame(i,o,e.pillarOffset,v),n.distanceTo(v)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(k=this.sphereConvex(t,e.pillarConvex,n,v,s,o,a,l,t,e,u)),u&&k))return!0;if(I.length-C>2)return}}boxHeightfield(t,e,n,i,s,o,a,l,c,h,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexHeightfield(t.convexPolyhedronRepresentation,e,n,i,s,o,a,l,t,e,u)}convexHeightfield(t,e,n,i,s,o,a,l,c,h,u){const d=e.data,f=e.elementSize,g=t.boundingSphereRadius,v=qx,p=Xx,m=Wx;Jt.pointToLocalFrame(i,o,n,m);let x=Math.floor((m.x-g)/f)-1,y=Math.ceil((m.x+g)/f)+1,b=Math.floor((m.y-g)/f)-1,R=Math.ceil((m.y+g)/f)+1;if(y<0||R<0||x>d.length||b>d[0].length)return;x<0&&(x=0),y<0&&(y=0),b<0&&(b=0),R<0&&(R=0),x>=d.length&&(x=d.length-1),y>=d.length&&(y=d.length-1),R>=d[0].length&&(R=d[0].length-1),b>=d[0].length&&(b=d[0].length-1);const T=[];e.getRectMinMax(x,b,y,R,T);const A=T[0],I=T[1];if(!(m.z-g>I||m.z+g<A))for(let w=x;w<y;w++)for(let _=b;_<R;_++){let C=!1;if(e.getConvexTrianglePillar(w,_,!1),Jt.pointToWorldFrame(i,o,e.pillarOffset,v),n.distanceTo(v)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(C=this.convexConvex(t,e.pillarConvex,n,v,s,o,a,l,null,null,u,p,null)),u&&C||(e.getConvexTrianglePillar(w,_,!0),Jt.pointToWorldFrame(i,o,e.pillarOffset,v),n.distanceTo(v)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(C=this.convexConvex(t,e.pillarConvex,n,v,s,o,a,l,null,null,u,p,null)),u&&C))return!0}}sphereParticle(t,e,n,i,s,o,a,l,c,h,u){const d=kx;if(d.set(0,0,1),i.vsub(n,d),d.lengthSquared()<=t.radius*t.radius){if(u)return!0;const g=this.createContactEquation(l,a,e,t,c,h);d.normalize(),g.rj.copy(d),g.rj.scale(t.radius,g.rj),g.ni.copy(d),g.ni.negate(g.ni),g.ri.set(0,0,0),this.result.push(g),this.createFrictionEquationsFromContact(g,this.frictionResult)}}planeParticle(t,e,n,i,s,o,a,l,c,h,u){const d=Fx;d.set(0,0,1),a.quaternion.vmult(d,d);const f=Bx;if(i.vsub(a.position,f),d.dot(f)<=0){if(u)return!0;const v=this.createContactEquation(l,a,e,t,c,h);v.ni.copy(d),v.ni.negate(v.ni),v.ri.set(0,0,0);const p=zx;d.scale(d.dot(i),p),i.vsub(p,p),v.rj.copy(p),this.result.push(v),this.createFrictionEquationsFromContact(v,this.frictionResult)}}boxParticle(t,e,n,i,s,o,a,l,c,h,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexParticle(t.convexPolyhedronRepresentation,e,n,i,s,o,a,l,t,e,u)}convexParticle(t,e,n,i,s,o,a,l,c,h,u){let d=-1;const f=Vx,g=Hx;let v=null;const p=Gx;if(p.copy(i),p.vsub(n,p),s.conjugate(eh),eh.vmult(p,p),t.pointIsInside(p)){t.worldVerticesNeedsUpdate&&t.computeWorldVertices(n,s),t.worldFaceNormalsNeedsUpdate&&t.computeWorldFaceNormals(s);for(let m=0,x=t.faces.length;m!==x;m++){const y=[t.worldVertices[t.faces[m][0]]],b=t.worldFaceNormals[m];i.vsub(y[0],nh);const R=-b.dot(nh);if(v===null||Math.abs(R)<Math.abs(v)){if(u)return!0;v=R,d=m,f.copy(b)}}if(d!==-1){const m=this.createContactEquation(l,a,e,t,c,h);f.scale(v,g),g.vadd(i,g),g.vsub(n,g),m.rj.copy(g),f.negate(m.ni),m.ri.set(0,0,0);const x=m.ri,y=m.rj;x.vadd(i,x),x.vsub(l.position,x),y.vadd(n,y),y.vsub(a.position,y),this.result.push(m),this.createFrictionEquationsFromContact(m,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(t,e,n,i,s,o,a,l,c,h,u){return this.convexHeightfield(e,t,i,n,o,s,l,a,c,h,u)}particleCylinder(t,e,n,i,s,o,a,l,c,h,u){return this.convexParticle(e,t,i,n,o,s,l,a,c,h,u)}sphereTrimesh(t,e,n,i,s,o,a,l,c,h,u){const d=Jy,f=Qy,g=tx,v=ex,p=nx,m=ix,x=ax,y=Zy,b=jy,R=lx;Jt.pointToLocalFrame(i,o,n,p);const T=t.radius;x.lowerBound.set(p.x-T,p.y-T,p.z-T),x.upperBound.set(p.x+T,p.y+T,p.z+T),e.getTrianglesInAABB(x,R);const A=Ky,I=t.radius*t.radius;for(let L=0;L<R.length;L++)for(let F=0;F<3;F++)if(e.getVertex(e.indices[R[L]*3+F],A),A.vsub(p,b),b.lengthSquared()<=I){if(y.copy(A),Jt.pointToWorldFrame(i,o,y,A),A.vsub(n,b),u)return!0;let B=this.createContactEquation(a,l,t,e,c,h);B.ni.copy(b),B.ni.normalize(),B.ri.copy(B.ni),B.ri.scale(t.radius,B.ri),B.ri.vadd(n,B.ri),B.ri.vsub(a.position,B.ri),B.rj.copy(A),B.rj.vsub(l.position,B.rj),this.result.push(B),this.createFrictionEquationsFromContact(B,this.frictionResult)}for(let L=0;L<R.length;L++)for(let F=0;F<3;F++){e.getVertex(e.indices[R[L]*3+F],d),e.getVertex(e.indices[R[L]*3+(F+1)%3],f),f.vsub(d,g),p.vsub(f,m);const B=m.dot(g);p.vsub(d,m);let D=m.dot(g);if(D>0&&B<0&&(p.vsub(d,m),v.copy(g),v.normalize(),D=m.dot(v),v.scale(D,m),m.vadd(d,m),m.distanceTo(p)<t.radius)){if(u)return!0;const V=this.createContactEquation(a,l,t,e,c,h);m.vsub(p,V.ni),V.ni.normalize(),V.ni.scale(t.radius,V.ri),V.ri.vadd(n,V.ri),V.ri.vsub(a.position,V.ri),Jt.pointToWorldFrame(i,o,m,m),m.vsub(l.position,V.rj),Jt.vectorToWorldFrame(o,V.ni,V.ni),Jt.vectorToWorldFrame(o,V.ri,V.ri),this.result.push(V),this.createFrictionEquationsFromContact(V,this.frictionResult)}}const w=sx,_=rx,C=ox,k=Yy;for(let L=0,F=R.length;L!==F;L++){e.getTriangleVertices(R[L],w,_,C),e.getNormal(R[L],k),p.vsub(w,m);let B=m.dot(k);if(k.scale(B,m),p.vsub(m,m),B=m.distanceTo(p),ge.pointInTriangle(m,w,_,C)&&B<t.radius){if(u)return!0;let D=this.createContactEquation(a,l,t,e,c,h);m.vsub(p,D.ni),D.ni.normalize(),D.ni.scale(t.radius,D.ri),D.ri.vadd(n,D.ri),D.ri.vsub(a.position,D.ri),Jt.pointToWorldFrame(i,o,m,m),m.vsub(l.position,D.rj),Jt.vectorToWorldFrame(o,D.ni,D.ni),Jt.vectorToWorldFrame(o,D.ri,D.ri),this.result.push(D),this.createFrictionEquationsFromContact(D,this.frictionResult)}}R.length=0}planeTrimesh(t,e,n,i,s,o,a,l,c,h,u){const d=new S,f=qy;f.set(0,0,1),s.vmult(f,f);for(let g=0;g<e.vertices.length/3;g++){e.getVertex(g,d);const v=new S;v.copy(d),Jt.pointToWorldFrame(i,o,v,d);const p=Xy;if(d.vsub(n,p),f.dot(p)<=0){if(u)return!0;const x=this.createContactEquation(a,l,t,e,c,h);x.ni.copy(f);const y=$y;f.scale(p.dot(f),y),d.vsub(y,y),x.ri.copy(y),x.ri.vsub(a.position,x.ri),x.rj.copy(d),x.rj.vsub(l.position,x.rj),this.result.push(x),this.createFrictionEquationsFromContact(x,this.frictionResult)}}}}const ci=new S,qi=new S,Xi=new S,Gy=new S,Vy=new S,Hy=new ve,Wy=new ve,qy=new S,Xy=new S,$y=new S,Yy=new S,jy=new S;new S;const Ky=new S,Zy=new S,Jy=new S,Qy=new S,tx=new S,ex=new S,nx=new S,ix=new S,sx=new S,rx=new S,ox=new S,ax=new Ye,lx=[],Ar=new S,th=new S,cx=new S,hx=new S,dx=new S;function ux(r,t,e){let n=null;const i=r.length;for(let s=0;s!==i;s++){const o=r[s],a=cx;r[(s+1)%i].vsub(o,a);const l=hx;a.cross(t,l);const c=dx;e.vsub(o,c);const h=l.dot(c);if(n===null||h>0&&n===!0||h<=0&&n===!1){n===null&&(n=h>0);continue}else return!1}return!0}const Cr=new S,fx=new S,px=new S,mx=new S,gx=[new S,new S,new S,new S,new S,new S],vx=new S,yx=new S,xx=new S,_x=new S,bx=new S,Sx=new S,Mx=new S,wx=new S,Ex=new S,Tx=new S,Ax=new S,Cx=new S,Rx=new S,Px=new S;new S;new S;const Lx=new S,Ix=new S,Dx=new S,Nx=new S,Ux=new S,Ox=new S,Fx=new S,Bx=new S,zx=new S,kx=new S,eh=new ve,Gx=new S;new S;const Vx=new S,nh=new S,Hx=new S,Wx=new S,qx=new S,Xx=[0],$x=new S,Yx=new S;class ih{constructor(){this.current=[],this.previous=[]}getKey(t,e){if(e<t){const n=e;e=t,t=n}return t<<16|e}set(t,e){const n=this.getKey(t,e),i=this.current;let s=0;for(;n>i[s];)s++;if(n!==i[s]){for(let o=i.length-1;o>=s;o--)i[o+1]=i[o];i[s]=n}}tick(){const t=this.current;this.current=this.previous,this.previous=t,this.current.length=0}getDiff(t,e){const n=this.current,i=this.previous,s=n.length,o=i.length;let a=0;for(let l=0;l<s;l++){let c=!1;const h=n[l];for(;h>i[a];)a++;c=h===i[a],c||sh(t,h)}a=0;for(let l=0;l<o;l++){let c=!1;const h=i[l];for(;h>n[a];)a++;c=n[a]===h,c||sh(e,h)}}}function sh(r,t){r.push((t&4294901760)>>16,t&65535)}const Jo=(r,t)=>r<t?`${r}-${t}`:`${t}-${r}`;class jx{constructor(){this.data={keys:[]}}get(t,e){const n=Jo(t,e);return this.data[n]}set(t,e,n){const i=Jo(t,e);this.get(t,e)||this.data.keys.push(i),this.data[i]=n}delete(t,e){const n=Jo(t,e),i=this.data.keys.indexOf(n);i!==-1&&this.data.keys.splice(i,1),delete this.data[n]}reset(){const t=this.data,e=t.keys;for(;e.length>0;){const n=e.pop();delete t[n]}}}class Kx extends Qh{constructor(t){t===void 0&&(t={}),super(),this.dt=-1,this.allowSleep=!!t.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=t.quatNormalizeSkip!==void 0?t.quatNormalizeSkip:0,this.quatNormalizeFast=t.quatNormalizeFast!==void 0?t.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new S,t.gravity&&this.gravity.copy(t.gravity),t.frictionGravity&&(this.frictionGravity=new S,this.frictionGravity.copy(t.frictionGravity)),this.broadphase=t.broadphase!==void 0?t.broadphase:new ny,this.bodies=[],this.hasActiveBodies=!1,this.solver=t.solver!==void 0?t.solver:new Ny,this.constraints=[],this.narrowphase=new ky(this),this.collisionMatrix=new Hc,this.collisionMatrixPrevious=new Hc,this.bodyOverlapKeeper=new ih,this.shapeOverlapKeeper=new ih,this.contactmaterials=[],this.contactMaterialTable=new jx,this.defaultMaterial=new Gs("default"),this.defaultContactMaterial=new eo(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(t,e){return this.contactMaterialTable.get(t.id,e.id)}collisionMatrixTick(){const t=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=t,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(t){this.constraints.push(t)}removeConstraint(t){const e=this.constraints.indexOf(t);e!==-1&&this.constraints.splice(e,1)}rayTest(t,e,n){n instanceof Yr?this.raycastClosest(t,e,{skipBackfaces:!0},n):this.raycastAll(t,e,{skipBackfaces:!0},n)}raycastAll(t,e,n,i){return n===void 0&&(n={}),n.mode=ge.ALL,n.from=t,n.to=e,n.callback=i,Qo.intersectWorld(this,n)}raycastAny(t,e,n,i){return n===void 0&&(n={}),n.mode=ge.ANY,n.from=t,n.to=e,n.result=i,Qo.intersectWorld(this,n)}raycastClosest(t,e,n,i){return n===void 0&&(n={}),n.mode=ge.CLOSEST,n.from=t,n.to=e,n.result=i,Qo.intersectWorld(this,n)}addBody(t){this.bodies.includes(t)||(t.index=this.bodies.length,this.bodies.push(t),t.world=this,t.initPosition.copy(t.position),t.initVelocity.copy(t.velocity),t.timeLastSleepy=this.time,t instanceof Et&&(t.initAngularVelocity.copy(t.angularVelocity),t.initQuaternion.copy(t.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=t,this.idToBodyMap[t.id]=t,this.dispatchEvent(this.addBodyEvent))}removeBody(t){t.world=null;const e=this.bodies.length-1,n=this.bodies,i=n.indexOf(t);if(i!==-1){n.splice(i,1);for(let s=0;s!==n.length;s++)n[s].index=s;this.collisionMatrix.setNumObjects(e),this.removeBodyEvent.body=t,delete this.idToBodyMap[t.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(t){return this.idToBodyMap[t]}getShapeById(t){const e=this.bodies;for(let n=0;n<e.length;n++){const i=e[n].shapes;for(let s=0;s<i.length;s++){const o=i[s];if(o.id===t)return o}}return null}addContactMaterial(t){this.contactmaterials.push(t),this.contactMaterialTable.set(t.materials[0].id,t.materials[1].id,t)}removeContactMaterial(t){const e=this.contactmaterials.indexOf(t);e!==-1&&(this.contactmaterials.splice(e,1),this.contactMaterialTable.delete(t.materials[0].id,t.materials[1].id))}fixedStep(t,e){t===void 0&&(t=1/60),e===void 0&&(e=10);const n=xe.now()/1e3;if(!this.lastCallTime)this.step(t,void 0,e);else{const i=n-this.lastCallTime;this.step(t,i,e)}this.lastCallTime=n}step(t,e,n){if(n===void 0&&(n=10),e===void 0)this.internalStep(t),this.time+=t;else{this.accumulator+=e;const i=xe.now();let s=0;for(;this.accumulator>=t&&s<n&&(this.internalStep(t),this.accumulator-=t,s++,!(xe.now()-i>t*1e3)););this.accumulator=this.accumulator%t;const o=this.accumulator/t;for(let a=0;a!==this.bodies.length;a++){const l=this.bodies[a];l.previousPosition.lerp(l.position,o,l.interpolatedPosition),l.previousQuaternion.slerp(l.quaternion,o,l.interpolatedQuaternion),l.previousQuaternion.normalize()}this.time+=e}}internalStep(t){this.dt=t;const e=this.contacts,n=e_,i=n_,s=this.bodies.length,o=this.bodies,a=this.solver,l=this.gravity,c=this.doProfiling,h=this.profile,u=Et.DYNAMIC;let d=-1/0;const f=this.constraints,g=t_;l.length();const v=l.x,p=l.y,m=l.z;let x=0;for(c&&(d=xe.now()),x=0;x!==s;x++){const L=o[x];if(L.type===u){const F=L.force,B=L.mass;F.x+=B*v,F.y+=B*p,F.z+=B*m}}for(let L=0,F=this.subsystems.length;L!==F;L++)this.subsystems[L].update();c&&(d=xe.now()),n.length=0,i.length=0,this.broadphase.collisionPairs(this,n,i),c&&(h.broadphase=xe.now()-d);let y=f.length;for(x=0;x!==y;x++){const L=f[x];if(!L.collideConnected)for(let F=n.length-1;F>=0;F-=1)(L.bodyA===n[F]&&L.bodyB===i[F]||L.bodyB===n[F]&&L.bodyA===i[F])&&(n.splice(F,1),i.splice(F,1))}this.collisionMatrixTick(),c&&(d=xe.now());const b=Qx,R=e.length;for(x=0;x!==R;x++)b.push(e[x]);e.length=0;const T=this.frictionEquations.length;for(x=0;x!==T;x++)g.push(this.frictionEquations[x]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,i,this,e,b,this.frictionEquations,g),c&&(h.narrowphase=xe.now()-d),c&&(d=xe.now()),x=0;x<this.frictionEquations.length;x++)a.addEquation(this.frictionEquations[x]);const A=e.length;for(let L=0;L!==A;L++){const F=e[L],B=F.bi,D=F.bj,$=F.si,V=F.sj;let J;if(B.material&&D.material?J=this.getContactMaterial(B.material,D.material)||this.defaultContactMaterial:J=this.defaultContactMaterial,J.friction,B.material&&D.material&&(B.material.friction>=0&&D.material.friction>=0&&B.material.friction*D.material.friction,B.material.restitution>=0&&D.material.restitution>=0&&(F.restitution=B.material.restitution*D.material.restitution)),a.addEquation(F),B.allowSleep&&B.type===Et.DYNAMIC&&B.sleepState===Et.SLEEPING&&D.sleepState===Et.AWAKE&&D.type!==Et.STATIC){const pt=D.velocity.lengthSquared()+D.angularVelocity.lengthSquared(),dt=D.sleepSpeedLimit**2;pt>=dt*2&&(B.wakeUpAfterNarrowphase=!0)}if(D.allowSleep&&D.type===Et.DYNAMIC&&D.sleepState===Et.SLEEPING&&B.sleepState===Et.AWAKE&&B.type!==Et.STATIC){const pt=B.velocity.lengthSquared()+B.angularVelocity.lengthSquared(),dt=B.sleepSpeedLimit**2;pt>=dt*2&&(D.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(B,D,!0),this.collisionMatrixPrevious.get(B,D)||(xs.body=D,xs.contact=F,B.dispatchEvent(xs),xs.body=B,D.dispatchEvent(xs)),this.bodyOverlapKeeper.set(B.id,D.id),this.shapeOverlapKeeper.set($.id,V.id)}for(this.emitContactEvents(),c&&(h.makeContactConstraints=xe.now()-d,d=xe.now()),x=0;x!==s;x++){const L=o[x];L.wakeUpAfterNarrowphase&&(L.wakeUp(),L.wakeUpAfterNarrowphase=!1)}for(y=f.length,x=0;x!==y;x++){const L=f[x];L.update();for(let F=0,B=L.equations.length;F!==B;F++){const D=L.equations[F];a.addEquation(D)}}a.solve(t,this),c&&(h.solve=xe.now()-d),a.removeAllEquations();const I=Math.pow;for(x=0;x!==s;x++){const L=o[x];if(L.type&u){const F=I(1-L.linearDamping,t),B=L.velocity;B.scale(F,B);const D=L.angularVelocity;if(D){const $=I(1-L.angularDamping,t);D.scale($,D)}}}this.dispatchEvent(Jx),c&&(d=xe.now());const _=this.stepnumber%(this.quatNormalizeSkip+1)===0,C=this.quatNormalizeFast;for(x=0;x!==s;x++)o[x].integrate(t,_,C);this.clearForces(),this.broadphase.dirty=!0,c&&(h.integrate=xe.now()-d),this.stepnumber+=1,this.dispatchEvent(Zx);let k=!0;if(this.allowSleep)for(k=!1,x=0;x!==s;x++){const L=o[x];L.sleepTick(this.time),L.sleepState!==Et.SLEEPING&&(k=!0)}this.hasActiveBodies=k}emitContactEvents(){const t=this.hasAnyEventListener("beginContact"),e=this.hasAnyEventListener("endContact");if((t||e)&&this.bodyOverlapKeeper.getDiff(Tn,An),t){for(let s=0,o=Tn.length;s<o;s+=2)_s.bodyA=this.getBodyById(Tn[s]),_s.bodyB=this.getBodyById(Tn[s+1]),this.dispatchEvent(_s);_s.bodyA=_s.bodyB=null}if(e){for(let s=0,o=An.length;s<o;s+=2)bs.bodyA=this.getBodyById(An[s]),bs.bodyB=this.getBodyById(An[s+1]),this.dispatchEvent(bs);bs.bodyA=bs.bodyB=null}Tn.length=An.length=0;const n=this.hasAnyEventListener("beginShapeContact"),i=this.hasAnyEventListener("endShapeContact");if((n||i)&&this.shapeOverlapKeeper.getDiff(Tn,An),n){for(let s=0,o=Tn.length;s<o;s+=2){const a=this.getShapeById(Tn[s]),l=this.getShapeById(Tn[s+1]);Cn.shapeA=a,Cn.shapeB=l,a&&(Cn.bodyA=a.body),l&&(Cn.bodyB=l.body),this.dispatchEvent(Cn)}Cn.bodyA=Cn.bodyB=Cn.shapeA=Cn.shapeB=null}if(i){for(let s=0,o=An.length;s<o;s+=2){const a=this.getShapeById(An[s]),l=this.getShapeById(An[s+1]);Rn.shapeA=a,Rn.shapeB=l,a&&(Rn.bodyA=a.body),l&&(Rn.bodyB=l.body),this.dispatchEvent(Rn)}Rn.bodyA=Rn.bodyB=Rn.shapeA=Rn.shapeB=null}}clearForces(){const t=this.bodies,e=t.length;for(let n=0;n!==e;n++){const i=t[n];i.force,i.torque,i.force.set(0,0,0),i.torque.set(0,0,0)}}}new Ye;const Qo=new ge,xe=globalThis.performance||{};if(!xe.now){let r=Date.now();xe.timing&&xe.timing.navigationStart&&(r=xe.timing.navigationStart),xe.now=()=>Date.now()-r}new S;const Zx={type:"postStep"},Jx={type:"preStep"},xs={type:Et.COLLIDE_EVENT_NAME,body:null,contact:null},Qx=[],t_=[],e_=[],n_=[],Tn=[],An=[],_s={type:"beginContact",bodyA:null,bodyB:null},bs={type:"endContact",bodyA:null,bodyB:null},Cn={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},Rn={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null};class i_{constructor(t,e,n,i){this.scene=t,this.world=e,this.camera=n,this.domElement=i,this.radius=.5,this.mass=1.5,this.createBall(),this.isDragging=!1,this.dragStart=new ot,this.dragCurrent=new ot,this.maxForce=25,this.forceMultiplier=.15,this.trajectoryPoints=30,this.trajectoryGeometry=new Se,this.trajectoryMaterial=new Ua({color:65484,linewidth:3}),this.trajectoryLine=new Vh(this.trajectoryGeometry,this.trajectoryMaterial),this.scene&&this.scene.add(this.trajectoryLine),this.trajectoryLine.visible=!1,this.initEventListeners()}createBall(){const t=new zs(this.radius,32,32),e=new Oe({color:58879,metalness:.8,roughness:.2,emissive:13158});this.mesh=new Yt(t,e),this.mesh.castShadow=!0,this.scene&&this.scene.add(this.mesh);const n=new Iy(this.radius),i=new Gs({restitution:.85,friction:.2});this.body=new Et({mass:this.mass,shape:n,material:i,position:new S(0,1,-8)}),this.world.addBody(this.body),this.updateMeshPosition()}updateMeshPosition(){this.mesh.position.copy(this.body.position),this.mesh.quaternion.copy(this.body.quaternion)}initEventListeners(){!this.domElement||typeof this.domElement.addEventListener!="function"||(this.domElement.addEventListener("pointerdown",t=>this.onPointerDown(t)),this.domElement.addEventListener("pointermove",t=>this.onPointerMove(t)),this.domElement.addEventListener("pointerup",()=>this.onPointerUp()))}onPointerDown(t){this.body.velocity.length()<.2&&(this.isDragging=!0,this.dragStart.set(t.clientX,t.clientY),this.dragCurrent.set(t.clientX,t.clientY),this.trajectoryLine.visible=!0)}onPointerMove(t){this.isDragging&&(this.dragCurrent.set(t.clientX,t.clientY),this.updateTrajectoryLine())}calculateForceVector(t,e){const n=new ot().subVectors(t,e),i=n.length();if(i<5)return{x:0,y:0,z:0};const s=Math.min(i*this.forceMultiplier,this.maxForce),o=s/i;return{x:n.x*o,y:Math.max(s*.4,2),z:n.y*o}}onPointerUp(){if(!this.isDragging)return;this.isDragging=!1,this.trajectoryLine.visible=!1;const t=this.calculateForceVector(this.dragStart,this.dragCurrent);if(Math.hypot(t.x,t.y,t.z)>.5){const e=new S(t.x,t.y,t.z);this.body.applyImpulse(e,this.body.position)}}updateTrajectoryLine(){const t=new ot().subVectors(this.dragStart,this.dragCurrent),e=Math.min(t.length()*this.forceMultiplier,this.maxForce),n=new N(t.x*.08/this.mass,Math.max(e*.4,2)/this.mass,-t.y*.08/this.mass),i=[];let s=new N().copy(this.body.position),o=n.clone();const a=new N(0,-9.81,0),l=.05;for(let c=0;c<this.trajectoryPoints;c++)i.push(s.clone()),s.addScaledVector(o,l),o.addScaledVector(a,l),s.y<this.radius&&(s.y=this.radius,o.y=-o.y*.85);this.trajectoryGeometry.setFromPoints(i)}applySlingshotImpulse(t){if(!t)return;const e=new S(t.x,t.y,t.z);this.body.applyImpulse(e,this.body.position)}resetBall(t={x:0,y:1,z:-8}){this.body.position.set(t.x,t.y,t.z),this.body.velocity.set(0,0,0),this.body.angularVelocity.set(0,0,0),this.updateMeshPosition()}}const hi={wall:2,bump:3,ramp:5,disco_lights:6,chocolate_cow:8,portal:10,hole:0},Ss={wall:{id:"wall",name:"Barrier Wall",category:"Structures",cost:hi.wall,description:"Solid cyber barrier wall block. Bounces incoming balls.",color:16711765,rotatable:!0,icon:"🧱",createMesh:(r=0)=>{const t=new He,e=new Fe(1.8,1.8,1.8),n=new Oe({color:16711765,metalness:.7,roughness:.2,emissive:3342353}),i=new Yt(e,n);return i.position.y=.9,i.castShadow=!0,i.receiveShadow=!0,t.add(i),t.rotation.y=r*Math.PI/180,t}},ramp:{id:"ramp",name:"Speed Launch Ramp",category:"Physics",cost:hi.ramp,description:"Launches ball upward with high vertical velocity.",color:16755200,rotatable:!0,icon:"📐",createMesh:(r=0)=>{const t=new He,e=new Yh;e.moveTo(-.9,0),e.lineTo(.9,0),e.lineTo(.9,1.2),e.closePath();const n={depth:1.8,bevelEnabled:!1},i=new ka(e,n);i.center();const s=new Oe({color:16755200,metalness:.8,roughness:.2,emissive:4465152}),o=new Yt(i,s);return o.position.y=.6,o.castShadow=!0,o.receiveShadow=!0,t.add(o),t.rotation.y=r*Math.PI/180,t}},bump:{id:"bump",name:"Bumper Dome",category:"Physics",cost:hi.bump,description:"High-restitution bumper dome that reflects balls with extra force.",color:58879,rotatable:!1,icon:"🔘",createMesh:(r=0)=>{const t=new He,e=new xi(.8,.9,.8,16),n=new Oe({color:58879,metalness:.9,roughness:.1,emissive:13124}),i=new Yt(e,n);i.position.y=.4,i.castShadow=!0,i.receiveShadow=!0,t.add(i);const s=new Ls(.85,.05,8,24),o=new Nn({color:65535}),a=new Yt(s,o);return a.rotation.x=Math.PI/2,a.position.y=.4,t.add(a),t.rotation.y=r*Math.PI/180,t}},portal:{id:"portal",name:"Portal Gateway",category:"Special",cost:hi.portal,description:"Teleports incoming balls to paired exit portal.",color:11141375,rotatable:!0,icon:"🌀",createMesh:(r=0)=>{const t=new He,e=new Ls(.8,.12,16,32),n=new Oe({color:11141375,emissive:6684876,metalness:.8}),i=new Yt(e,n);i.position.y=.9,t.add(i);const s=new za(.7,32),o=new Nn({color:14483711,side:We,transparent:!0,opacity:.75}),a=new Yt(s,o);return a.position.y=.9,t.add(a),t.rotation.y=r*Math.PI/180,t}},chocolate_cow:{id:"chocolate_cow",name:"Chocolate Cow Hazard",category:"Hazards",cost:hi.chocolate_cow,description:"Spawns sticky chocolate splat zone that slows down incoming balls.",color:9127187,rotatable:!0,icon:"🐄",createMesh:(r=0)=>{const t=new He,e=new Fe(1.4,1,1),n=new Oe({color:6041099,roughness:.8}),i=new Yt(e,n);i.position.y=.6,i.castShadow=!0,t.add(i);const s=new Fe(.4,.4,1.02),o=new Oe({color:13808780}),a=new Yt(s,o);a.position.set(-.2,.6,0),t.add(a);const l=new xi(.9,.9,.05,16),c=new Oe({color:4005383,roughness:.1}),h=new Yt(l,c);return h.position.y=.025,t.add(h),t.rotation.y=r*Math.PI/180,t}},disco_lights:{id:"disco_lights",name:"Disco Lights Tower",category:"Hazards",cost:hi.disco_lights,description:"Emits flashing laser beams and disco lighting to blind and distract attackers.",color:16776960,rotatable:!0,icon:"🪩",createMesh:(r=0)=>{const t=new He,e=new xi(.1,.1,1.6,12),n=new Oe({color:8947848,metalness:.9}),i=new Yt(e,n);i.position.y=.8,t.add(i);const s=new zs(.4,16,16),o=new Oe({color:16777215,metalness:1,roughness:0,emissive:4473856}),a=new Yt(s,o);return a.position.y=1.7,t.add(a),t.rotation.y=r*Math.PI/180,t}},hole:{id:"hole",name:"Target Hole",category:"Objectives",cost:hi.hole,description:"Winning target hole. Attacker must sink ball here to score.",color:65484,rotatable:!1,icon:"🕳️",createMesh:(r=0)=>{const t=new He,e=new xi(.85,.85,.2,32),n=new Nn({color:0}),i=new Yt(e,n);i.position.y=.05,t.add(i);const s=new Ls(.85,.08,16,32),o=new Nn({color:65484}),a=new Yt(s,o);return a.rotation.x=Math.PI/2,a.position.y=.11,t.add(a),t.rotation.y=r*Math.PI/180,t}}};class s_{constructor(){this.selectedItemId="wall"}selectItem(t){return Ss[t]?(this.selectedItemId=t,!0):!1}getSelectedItem(){return Ss[this.selectedItemId]}getItem(t){return Ss[t]||null}getAllItems(){return Object.values(Ss)}getItemsByCategory(t){return Object.values(Ss).filter(e=>e.category===t)}createMesh(t,e=0){const n=this.getItem(t);return n&&typeof n.createMesh=="function"?n.createMesh(e):null}}class r_{static buildBoundaryWalls(t=null,e=10,n=2,i={}){const s=i.wallHeight||3,o=i.wallThickness||.4,a=i.wallColor||791588,l=i.neonCyan||65484,c=i.neonMagenta||16711765,h=e*n/2,u=e*n,d=new He;d.name="BoundaryWallsGroup";const f=new Oe({color:a,metalness:.8,roughness:.2}),g=new Nn({color:l}),v=new Nn({color:c}),p=[{name:"NorthWall",pos:[0,s/2,-h],size:[u+o*2,s,o]},{name:"SouthWall",pos:[0,s/2,h],size:[u+o*2,s,o]},{name:"WestWall",pos:[-h,s/2,0],size:[o,s,u]},{name:"EastWall",pos:[h,s/2,0],size:[o,s,u]}];p.forEach((y,b)=>{const R=new Fe(y.size[0],y.size[1],y.size[2]),T=new Yt(R,f);T.position.set(y.pos[0],y.pos[1],y.pos[2]),T.castShadow=!0,T.receiveShadow=!0,T.name=y.name,d.add(T);const A=y.size[0]>y.size[2],I=A?y.size[0]:y.size[2],w=A?new Fe(I,.08,o*1.1):new Fe(o*1.1,.08,I),_=b%2===0?g:v,C=new Yt(w,_);C.position.set(y.pos[0],s+.04,y.pos[1]),d.add(C)});const m=new Fe(o*1.6,s*1.1,o*1.6);return[[-h,-h],[h,-h],[-h,h],[h,h]].forEach(([y,b])=>{const R=new Yt(m,f);R.position.set(y,s*1.1/2,b),R.castShadow=!0,d.add(R);const T=new Fe(o*1.8,.15,o*1.8),A=new Yt(T,g);A.position.set(y,s*1.1+.075,b),d.add(A)}),t&&typeof t.add=="function"&&t.add(d),{group:d,wallsData:p}}}const ta=[{gx:5,gz:8},{gx:2,gz:8},{gx:7,gz:8},{gx:5,gz:5},{gx:2,gz:2},{gx:7,gz:2}];class o_{constructor(t=null,e=10,n=2){this.scene=t,this.roomSize=e,this.cellSize=n,this.gridMap=new Map,this.itemPalette=new s_,this.activeRotation=0,this.highlightMesh=null,this.boundaryGroup=null,this.scene&&(this.createFloorGrid(),this.createBoundaryWalls(),this.createHighlightCursor())}createFloorGrid(){if(!this.scene)return;const t=this.roomSize*this.cellSize,e=new Rv(t,this.roomSize,65484,1976635);e.position.set(0,.01,0),e.name="FloorGridHelper",this.scene.add(e);const n=new On(t,t),i=new Oe({color:658967,roughness:.2,metalness:.8}),s=new Yt(n,i);s.rotation.x=-Math.PI/2,s.receiveShadow=!0,s.name="FloorPlane",this.scene.add(s)}createBoundaryWalls(){if(!this.scene)return;const t=r_.buildBoundaryWalls(this.scene,this.roomSize,this.cellSize);this.boundaryGroup=t.group}createHighlightCursor(){if(!this.scene)return;const t=new Fe(this.cellSize*.95,.1,this.cellSize*.95),e=new Nn({color:65484,wireframe:!0,transparent:!0,opacity:.8});this.highlightMesh=new Yt(t,e),this.highlightMesh.position.set(0,-100,0),this.scene.add(this.highlightMesh)}gridToWorld(t,e){const n=this.roomSize*this.cellSize/2-this.cellSize/2;return{x:t*this.cellSize-n,z:e*this.cellSize-n}}worldToGrid(t,e){const n=this.roomSize*this.cellSize/2-this.cellSize/2,i=Math.round((t+n)/this.cellSize),s=Math.round((e+n)/this.cellSize);return{gx:Math.max(0,Math.min(this.roomSize-1,i)),gz:Math.max(0,Math.min(this.roomSize-1,s))}}snapToGrid(t,e){const n=this.worldToGrid(t,e),i=this.gridToWorld(n.gx,n.gz);return{worldX:i.x,worldZ:i.z,gx:n.gx,gz:n.gz}}isWithinBounds(t,e){return Number.isInteger(t)&&Number.isInteger(e)&&t>=0&&t<this.roomSize&&e>=0&&e<this.roomSize}isPredefinedHoleSlot(t,e){return ta.some(n=>n.gx===t&&n.gz===e)}getPredefinedHoleSlots(){return[...ta]}setRotation(t){let e=Math.round(t)%360;e<0&&(e+=360),[0,90,180,270].includes(e)||(e=Math.round(e/90)*90%360),this.activeRotation=e}rotateActive(t=90){const e=t>=0?90:270;return this.setRotation(this.activeRotation+e),this.activeRotation}placePrefab(t,e,n,i=this.activeRotation){if(!this.isWithinBounds(e,n))return{success:!1,reason:`Grid position (${e}, ${n}) is out of bounds (0..${this.roomSize-1}).`};const s=this.itemPalette.getItem(t);if(!s)return{success:!1,reason:`Unknown prefab item type '${t}'.`};if(t==="hole"){if(!this.isPredefinedHoleSlot(e,n))return{success:!1,reason:`Target hole can only be placed on predefined target slots: ${JSON.stringify(ta)}`};this.gridMap.forEach((u,d)=>{if(u.type==="hole"){const[f,g]=d.split(",").map(Number);this.removePrefab(f,g)}})}const o=`${e},${n}`;this.gridMap.has(o)&&this.removePrefab(e,n);const a=[0,90,180,270].includes(i)?i:0,l=this.gridToWorld(e,n);let c=null;this.scene&&(c=this.itemPalette.createMesh(t,a),c&&(c.position.set(l.x,c.position.y||0,l.z),this.scene.add(c)));const h={id:o,type:t,gx:e,gz:n,rotation:a,cost:s.cost,mesh:c};return this.gridMap.set(o,h),{success:!0,item:h}}removePrefab(t,e){const n=`${t},${e}`;if(!this.gridMap.has(n))return!1;const i=this.gridMap.get(n);return i.mesh&&this.scene&&(this.scene.remove(i.mesh),i.mesh.traverse&&i.mesh.traverse(s=>{s.geometry&&s.geometry.dispose(),s.material&&(Array.isArray(s.material)?s.material.forEach(o=>o.dispose()):s.material.dispose())})),this.gridMap.delete(n),!0}movePrefab(t,e,n,i){const s=this.getItem(t,e);if(!s)return{success:!1,reason:"Source cell is empty."};const o=s.type,a=s.rotation;this.removePrefab(t,e);const l=this.placePrefab(o,n,i,a);return l.success?{success:!0}:(this.placePrefab(o,t,e,a),l)}rotatePrefab(t,e,n=90){const i=this.getItem(t,e);if(!i)return!1;const s=this.itemPalette.getItem(i.type);if(s&&!s.rotatable)return!1;const o=(i.rotation+(n>=0?90:270))%360;return this.placePrefab(i.type,t,e,o).success}getItem(t,e){return this.gridMap.get(`${t},${e}`)||null}getTargetHole(){for(const t of this.gridMap.values())if(t.type==="hole")return t;return null}clearGrid(){Array.from(this.gridMap.keys()).forEach(e=>{const[n,i]=e.split(",").map(Number);this.removePrefab(n,i)})}getAllItems(){return Array.from(this.gridMap.values()).map(t=>({type:t.type,gx:t.gx,gz:t.gz,rotation:t.rotation,cost:t.cost}))}updateHighlight(t,e,n=this.itemPalette.selectedItemId){if(!this.highlightMesh)return;const i=this.snapToGrid(t,e);this.highlightMesh.position.set(i.worldX,.06,i.worldZ);let s=this.isWithinBounds(i.gx,i.gz);n==="hole"&&(s=s&&this.isPredefinedHoleSlot(i.gx,i.gz)),this.highlightMesh.material&&this.highlightMesh.material.color.setHex(s?65484:16711765)}exportLayout(){return this.getAllItems()}loadLayout(t=[]){this.clearGrid();const e=[];let n=0;return Array.isArray(t)?(t.forEach((i,s)=>{if(!i||typeof i.type!="string"){e.push(`Item at index ${s} is missing a valid type.`);return}const o=this.placePrefab(i.type,i.gx,i.gz,i.rotation||0);o.success?n++:e.push(`Failed to place ${i.type} at (${i.gx}, ${i.gz}): ${o.reason}`)}),{success:e.length===0,loadedCount:n,errors:e}):{success:!1,loadedCount:0,errors:["Items must be an array."]}}}const rh="strike-lords-ui-styles",H={bgCard:"rgba(12, 18, 34, 0.75)",borderNeonCyan:"rgba(0, 229, 255, 0.4)",borderNeonPink:"rgba(255, 0, 127, 0.4)",borderNeonGold:"rgba(255, 200, 0, 0.4)",textPrimary:"#ffffff",textCyan:"#00e5ff",textPink:"#ff007f",textGold:"#ffc800",textMuted:"#88aacc",fontMain:"'Inter', system-ui, -apple-system, sans-serif",shadowNeonCyan:"0 0 15px rgba(0, 229, 255, 0.35)",shadowNeonPink:"0 0 15px rgba(255, 0, 127, 0.35)",shadowNeonGold:"0 0 15px rgba(255, 200, 0, 0.35)",blurFilter:"blur(12px)"};function ln(){if(document.getElementById(rh))return;const r=document.createElement("style");r.id=rh,r.textContent=`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700;900&family=Inter:wght@400;600;700&display=swap');

        .sl-font-display {
            font-family: 'Orbitron', 'Inter', sans-serif;
            letter-spacing: 1px;
            text-transform: uppercase;
        }

        .sl-glass-panel {
            background: ${H.bgCard};
            backdrop-filter: ${H.blurFilter};
            -webkit-backdrop-filter: ${H.blurFilter};
            border: 1px solid ${H.borderNeonCyan};
            border-radius: 12px;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.6), ${H.shadowNeonCyan};
            color: ${H.textPrimary};
            font-family: ${H.fontMain};
            box-sizing: border-box;
            transition: all 0.25s ease-in-out;
        }

        .sl-glass-panel:hover {
            border-color: rgba(0, 229, 255, 0.7);
            box-shadow: 0 12px 40px rgba(0, 0, 0, 0.7), 0 0 25px rgba(0, 229, 255, 0.5);
        }

        .sl-btn {
            background: linear-gradient(135deg, rgba(0, 229, 255, 0.2), rgba(0, 119, 255, 0.3));
            border: 1px solid ${H.borderNeonCyan};
            color: #fff;
            padding: 10px 20px;
            border-radius: 8px;
            font-family: 'Orbitron', sans-serif;
            font-weight: 700;
            font-size: 0.85rem;
            letter-spacing: 1px;
            cursor: pointer;
            text-transform: uppercase;
            transition: all 0.2s ease;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            user-select: none;
        }

        .sl-btn:hover {
            background: linear-gradient(135deg, rgba(0, 229, 255, 0.4), rgba(0, 119, 255, 0.5));
            border-color: #00e5ff;
            box-shadow: ${H.shadowNeonCyan};
            transform: translateY(-2px);
        }

        .sl-btn:active {
            transform: translateY(1px);
        }

        .sl-btn-pink {
            background: linear-gradient(135deg, rgba(255, 0, 127, 0.2), rgba(150, 0, 255, 0.3));
            border-color: ${H.borderNeonPink};
        }

        .sl-btn-pink:hover {
            background: linear-gradient(135deg, rgba(255, 0, 127, 0.4), rgba(150, 0, 255, 0.5));
            border-color: #ff007f;
            box-shadow: ${H.shadowNeonPink};
        }

        .sl-btn-gold {
            background: linear-gradient(135deg, rgba(255, 200, 0, 0.2), rgba(255, 100, 0, 0.3));
            border-color: ${H.borderNeonGold};
            color: #fff;
        }

        .sl-btn-gold:hover {
            background: linear-gradient(135deg, rgba(255, 200, 0, 0.4), rgba(255, 100, 0, 0.5));
            border-color: #ffc800;
            box-shadow: ${H.shadowNeonGold};
        }

        .sl-badge {
            display: inline-block;
            padding: 3px 8px;
            border-radius: 4px;
            font-size: 0.7rem;
            font-family: 'Orbitron', sans-serif;
            font-weight: bold;
            text-transform: uppercase;
        }

        .sl-badge-bronze { background: rgba(205, 127, 50, 0.3); border: 1px solid #cd7f32; color: #e6a76c; }
        .sl-badge-gold { background: rgba(255, 215, 0, 0.3); border: 1px solid #ffd700; color: #ffe680; }
        .sl-badge-diamond { background: rgba(185, 242, 255, 0.3); border: 1px solid #b9f2ff; color: #ffffff; box-shadow: 0 0 10px #b9f2ff; }

        @keyframes sl-pulse-glow {
            0% { box-shadow: 0 0 10px rgba(0, 229, 255, 0.4); }
            50% { box-shadow: 0 0 25px rgba(0, 229, 255, 0.8); }
            100% { box-shadow: 0 0 10px rgba(0, 229, 255, 0.4); }
        }

        @keyframes sl-lava-flow {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
        }

        @keyframes sl-wheel-spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(3600deg); }
        }

        /* Scrollbars */
        .sl-scrollbar::-webkit-scrollbar {
            width: 6px;
        }
        .sl-scrollbar::-webkit-scrollbar-track {
            background: rgba(5, 8, 17, 0.5);
            border-radius: 3px;
        }
        .sl-scrollbar::-webkit-scrollbar-thumb {
            background: rgba(0, 229, 255, 0.3);
            border-radius: 3px;
        }
        .sl-scrollbar::-webkit-scrollbar-thumb:hover {
            background: rgba(0, 229, 255, 0.7);
        }
    `,document.head.appendChild(r)}class a_{constructor(t={}){ln(),this.container=t.container||document.body,this.maxShots=t.maxShots||5,this.remainingShots=t.remainingShots||5,this.raiderScore=t.raiderScore||0,this.defenderScore=t.defenderScore||0,this.leagueTier=t.leagueTier||"GOLD",this.turnPlayer=t.turnPlayer||"Player 1",this.isMyTurn=t.isMyTurn!==void 0?t.isMyTurn:!0,this.turnTimerSec=t.turnTimerSec||30,this.leaderboard=t.leaderboard||[{name:"CyberLord_99",faction:"Cyber Lords",sinks:4,points:1200},{name:"ViperX",faction:"Neon Vipers",sinks:3,points:950},{name:"RaidBoss_Alpha",faction:"Cyber Lords",sinks:2,points:700}],this.timerInterval=null,this.element=null,this.init()}init(){this.element=document.createElement("div"),this.element.id="sl-hud-overlay",this.element.style.cssText=`
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 100;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            padding: 20px;
            box-sizing: border-box;
        `,this.element.innerHTML=`
            <!-- Top HUD Bar -->
            <div style="display: flex; justify: space-between; align-items: flex-start; width: 100%; pointer-events: auto;">
                <!-- Left: Turn & Shots Info -->
                <div class="sl-glass-panel" style="padding: 15px 20px; min-width: 260px;">
                    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px;">
                        <span class="sl-font-display" style="font-size: 0.75rem; color: ${H.textMuted};">FACTION MATCH</span>
                        <span id="sl-league-badge" class="sl-badge sl-badge-${this.leagueTier.toLowerCase()}">${this.leagueTier} LEAGUE</span>
                    </div>

                    <!-- Turn Indicator -->
                    <div id="sl-turn-container" style="margin-bottom: 12px;">
                        <div id="sl-turn-title" class="sl-font-display" style="font-size: 1.1rem; color: ${H.textCyan}; font-weight: 700;">
                            ${this.isMyTurn?"⚡ YOUR TURN (RAIDER)":`🛡️ ${this.turnPlayer.toUpperCase()}'S TURN`}
                        </div>
                        <div style="display: flex; align-items: center; gap: 8px; margin-top: 4px;">
                            <div style="flex: 1; height: 6px; background: rgba(255,255,255,0.1); border-radius: 3px; overflow: hidden;">
                                <div id="sl-timer-bar" style="width: 100%; height: 100%; background: ${H.textCyan}; transition: width 1s linear;"></div>
                            </div>
                            <span id="sl-timer-text" class="sl-font-display" style="font-size: 0.8rem; color: ${H.textPrimary}; min-width: 28px;">${this.turnTimerSec}s</span>
                        </div>
                    </div>

                    <!-- Shot Counter -->
                    <div>
                        <div style="display: flex; justify-content: space-between; font-size: 0.75rem; color: ${H.textMuted}; margin-bottom: 5px;">
                            <span>SHOTS REMAINING</span>
                            <span id="sl-shot-count-text" class="sl-font-display" style="color: ${H.textGold}; font-weight: bold;">${this.remainingShots}/${this.maxShots}</span>
                        </div>
                        <div id="sl-shot-dots" style="display: flex; gap: 6px;"></div>
                    </div>
                </div>

                <!-- Center: Scoreboard Banner -->
                <div class="sl-glass-panel" style="padding: 12px 30px; display: flex; align-items: center; gap: 20px; text-align: center;">
                    <div>
                        <div class="sl-font-display" style="font-size: 0.7rem; color: ${H.textCyan};">CYBER LORDS</div>
                        <div id="sl-score-raiders" class="sl-font-display" style="font-size: 1.8rem; font-weight: 900; color: #fff;">${this.raiderScore}</div>
                    </div>
                    <div class="sl-font-display" style="font-size: 1.2rem; color: ${H.textMuted}; font-weight: 700;">VS</div>
                    <div>
                        <div class="sl-font-display" style="font-size: 0.7rem; color: ${H.textPink};">NEON VIPERS</div>
                        <div id="sl-score-defenders" class="sl-font-display" style="font-size: 1.8rem; font-weight: 900; color: #fff;">${this.defenderScore}</div>
                    </div>
                </div>

                <!-- Right: Leaderboard Toggle & Mini View -->
                <div class="sl-glass-panel" style="padding: 12px 18px; min-width: 220px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                        <span class="sl-font-display" style="font-size: 0.75rem; color: ${H.textGold}; font-weight: 700;">🏆 LEADERBOARD</span>
                        <span style="font-size: 0.7rem; color: ${H.textMuted}; font-style: italic;">LIVE</span>
                    </div>
                    <div id="sl-leaderboard-list" style="display: flex; flex-direction: column; gap: 6px; font-size: 0.8rem;"></div>
                </div>
            </div>

            <!-- Bottom Left: Match Status Message -->
            <div style="pointer-events: auto; display: flex; justify-content: space-between; align-items: flex-end;">
                <div id="sl-hud-message" class="sl-glass-panel" style="padding: 10px 18px; opacity: 0; transition: opacity 0.3s; pointer-events: none;">
                    <span id="sl-hud-message-text" class="sl-font-display" style="font-size: 0.85rem; color: ${H.textCyan};"></span>
                </div>
            </div>
        `,this.container.appendChild(this.element),this.renderShots(),this.renderLeaderboard(),this.startTimer()}renderShots(){const t=this.element.querySelector("#sl-shot-dots");if(!t)return;t.innerHTML="";for(let n=0;n<this.maxShots;n++){const i=document.createElement("div"),s=n<this.remainingShots;i.style.cssText=`
                flex: 1;
                height: 10px;
                border-radius: 4px;
                background: ${s?`linear-gradient(135deg, ${H.textCyan}, #0077ff)`:"rgba(255,255,255,0.1)"};
                border: 1px solid ${s?H.textCyan:"rgba(255,255,255,0.2)"};
                box-shadow: ${s?"0 0 8px rgba(0, 229, 255, 0.6)":"none"};
                transition: all 0.3s ease;
            `,t.appendChild(i)}const e=this.element.querySelector("#sl-shot-count-text");e&&(e.textContent=`${this.remainingShots}/${this.maxShots}`)}renderLeaderboard(){const t=this.element.querySelector("#sl-leaderboard-list");t&&(t.innerHTML="",this.leaderboard.forEach((e,n)=>{const i=document.createElement("div");i.style.cssText=`
                display: flex;
                justify-content: space-between;
                align-items: center;
                color: ${n===0?H.textGold:H.textPrimary};
            `,i.innerHTML=`
                <span style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 130px;">
                    ${n+1}. ${e.name}
                </span>
                <span class="sl-font-display" style="font-size: 0.75rem; color: ${H.textCyan}; font-weight: bold;">
                    ${e.points} pts
                </span>
            `,t.appendChild(i)}))}updateShots(t,e=this.maxShots){this.remainingShots=Math.max(0,t),this.maxShots=e,this.renderShots()}setTurn(t,e=!0,n=30){this.turnPlayer=t,this.isMyTurn=e,this.turnTimerSec=n;const i=this.element.querySelector("#sl-turn-title");i&&(i.textContent=e?"⚡ YOUR TURN (RAIDER)":`🛡️ ${t.toUpperCase()}'S TURN`,i.style.color=e?H.textCyan:H.textPink),this.startTimer()}startTimer(){this.timerInterval&&clearInterval(this.timerInterval);const t=this.element.querySelector("#sl-timer-bar"),e=this.element.querySelector("#sl-timer-text");let n=this.turnTimerSec;const i=()=>{if(e&&(e.textContent=`${n}s`),t){const s=n/this.turnTimerSec*100;t.style.width=`${s}%`,t.style.background=n<=5?H.textPink:H.textCyan}};i(),this.timerInterval=setInterval(()=>{n--,n<=0&&(n=0,clearInterval(this.timerInterval)),i()},1e3)}updateScore(t,e){this.raiderScore=t,this.defenderScore=e;const n=this.element.querySelector("#sl-score-raiders"),i=this.element.querySelector("#sl-score-defenders");n&&(n.textContent=t),i&&(i.textContent=e)}setLeaderboard(t){this.leaderboard=t,this.renderLeaderboard()}showMessage(t,e=3e3){const n=this.element.querySelector("#sl-hud-message"),i=this.element.querySelector("#sl-hud-message-text");!n||!i||(i.textContent=t,n.style.opacity="1",setTimeout(()=>{n.style.opacity="0"},e))}show(){this.element&&(this.element.style.display="flex")}hide(){this.element&&(this.element.style.display="none")}destroy(){this.timerInterval&&clearInterval(this.timerInterval),this.element&&this.element.parentNode&&this.element.parentNode.removeChild(this.element)}}class l_{constructor(t={}){ln(),this.container=t.container||document.body,this.power=0,this.angle=0,this.visible=!1,this.locked=!1,this.element=null,this.init()}init(){this.element=document.createElement("div"),this.element.id="sl-slingshot-ui",this.element.style.cssText=`
            position: absolute;
            bottom: 40px;
            left: 50%;
            transform: translateX(-50%);
            pointer-events: none;
            z-index: 110;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 12px;
            opacity: 0;
            transition: opacity 0.2s ease, transform 0.2s ease;
        `,this.element.innerHTML=`
            <!-- Directional Aim & Angle Header -->
            <div class="sl-glass-panel" style="padding: 8px 20px; display: flex; align-items: center; gap: 15px;">
                <div style="display: flex; align-items: center; gap: 6px;">
                    <span style="font-size: 0.8rem; color: ${H.textMuted};">AIM ANGLE:</span>
                    <span id="sl-slingshot-angle" class="sl-font-display" style="font-size: 1rem; color: ${H.textCyan}; font-weight: bold;">0°</span>
                </div>

                <!-- Rotatable Arrow Canvas / SVG -->
                <div style="width: 28px; height: 28px; position: relative;">
                    <svg id="sl-slingshot-arrow" viewBox="0 0 24 24" width="28" height="28" style="transform: rotate(0deg); transition: transform 0.1s linear;">
                        <path fill="${H.textCyan}" d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z"/>
                    </svg>
                </div>

                <div style="display: flex; align-items: center; gap: 6px;">
                    <span style="font-size: 0.8rem; color: ${H.textMuted};">STATUS:</span>
                    <span id="sl-slingshot-status" class="sl-font-display" style="font-size: 0.85rem; color: ${H.textGold}; font-weight: bold;">READY</span>
                </div>
            </div>

            <!-- Power Bar Container -->
            <div class="sl-glass-panel" style="padding: 10px 16px; width: 320px; display: flex; flex-direction: column; gap: 6px;">
                <div style="display: flex; justify-content: space-between; align-items: center; font-size: 0.75rem;">
                    <span class="sl-font-display" style="color: ${H.textMuted};">CHARGE POWER</span>
                    <span id="sl-slingshot-pct" class="sl-font-display" style="color: ${H.textCyan}; font-weight: bold; font-size: 0.9rem;">0%</span>
                </div>

                <!-- Fill Bar Track -->
                <div style="width: 100%; height: 16px; background: rgba(0, 0, 0, 0.5); border-radius: 8px; overflow: hidden; border: 1px solid rgba(255, 255, 255, 0.15); position: relative;">
                    <div id="sl-slingshot-fill" style="width: 0%; height: 100%; background: linear-gradient(90deg, #00e5ff 0%, #ffc800 60%, #ff007f 100%); transition: width 0.05s ease-out; box-shadow: 0 0 12px #00e5ff;"></div>
                </div>

                <!-- Trajectory Cutoff Rule Notice -->
                <div style="font-size: 0.65rem; color: rgba(255,255,255,0.4); text-align: center; margin-top: 2px;">
                    TRAJECTORY ARC: 1.5s CUTOFF (10% PREDICTION RULE)
                </div>
            </div>
        `,this.container.appendChild(this.element)}setCharge(t,e=0,n={x:0,y:0}){this.power=Math.min(100,Math.max(0,t)),this.angle=e;const i=this.element.querySelector("#sl-slingshot-fill"),s=this.element.querySelector("#sl-slingshot-pct"),o=this.element.querySelector("#sl-slingshot-angle"),a=this.element.querySelector("#sl-slingshot-arrow"),l=this.element.querySelector("#sl-slingshot-status");i&&(i.style.width=`${this.power}%`,this.power>=90?i.style.boxShadow=`0 0 18px ${H.textPink}`:this.power>=50?i.style.boxShadow=`0 0 14px ${H.textGold}`:i.style.boxShadow=`0 0 10px ${H.textCyan}`),s&&(s.textContent=`${Math.round(this.power)}%`,s.style.color=this.power>=90?H.textPink:this.power>=50?H.textGold:H.textCyan),o&&(o.textContent=`${Math.round(this.angle)}°`),a&&(a.style.transform=`rotate(${this.angle}deg)`),l&&(this.power>=95?(l.textContent="🔥 MAX POWER!",l.style.color=H.textPink):this.power>=60?(l.textContent="🎯 OPTIMAL",l.style.color=H.textGold):(l.textContent="CHARGING...",l.style.color=H.textCyan)),!this.visible&&this.power>0&&this.setVisible(!0)}setVisible(t){this.visible=t,this.element&&(this.element.style.opacity=t?"1":"0",this.element.style.transform=t?"translateX(-50%) translateY(0)":"translateX(-50%) translateY(20px)")}setLocked(t){this.locked=t;const e=this.element.querySelector("#sl-slingshot-status");e&&t&&(e.textContent="🔒 LAUNCHING!",e.style.color=H.textPink)}reset(){this.setCharge(0,0),this.setVisible(!1),this.locked=!1}destroy(){this.element&&this.element.parentNode&&this.element.parentNode.removeChild(this.element)}}class c_{constructor(t={}){ln(),this.container=t.container||document.body,this.onSpinComplete=t.onSpinComplete||null,this.onTick=t.onTick||null,this.slices=[{label:"50 Gold",rarity:"Common",color:"#4a6572",pct:"50%"},{label:"Neon Cyber Skin",rarity:"Rare",color:"#00e5ff",pct:"30%"},{label:"Fire Trail FX",rarity:"Epic",color:"#a000ff",pct:"15%"},{label:"250 Gold",rarity:"Common",color:"#34495e",pct:"50%"},{label:"Legendary Ball",rarity:"Legendary",color:"#ffc800",pct:"4%"},{label:"Slime Trail",rarity:"Rare",color:"#00e5ff",pct:"30%"},{label:"MYTHIC CROWN SKIN",rarity:"Mythic",color:"#ff007f",pct:"1%"},{label:"100 Gold",rarity:"Common",color:"#4a6572",pct:"50%"}],this.spinning=!1,this.currentRotation=0,this.element=null,this.init()}init(){this.element=document.createElement("div"),this.element.id="sl-loot-wheel-modal",this.element.style.cssText=`
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            background: rgba(5, 8, 17, 0.9);
            backdrop-filter: blur(15px);
            z-index: 500;
            display: none;
            align-items: center;
            justify-content: center;
            flex-direction: column;
        `,this.element.innerHTML=`
            <div class="sl-glass-panel" style="padding: 30px 40px; display: flex; flex-direction: column; align-items: center; gap: 20px; max-width: 500px; width: 90%; text-align: center; position: relative;">
                <h2 class="sl-font-display" style="font-size: 1.8rem; color: ${H.textGold}; margin: 0; text-shadow: ${H.shadowNeonGold};">
                    🎰 POST-MATCH LOOT WHEEL
                </h2>
                <p style="font-size: 0.85rem; color: ${H.textMuted}; margin: 0;">
                    Spin for rare ball skins, particle trails, and faction gold!
                </p>

                <!-- Wheel Canvas Container -->
                <div style="position: relative; width: 300px; height: 300px; margin: 10px 0;">
                    <!-- Pointer Ticker -->
                    <div id="sl-wheel-ticker" style="position: absolute; top: -12px; left: 50%; transform: translateX(-50%); z-index: 10; width: 0; height: 0; border-left: 14px solid transparent; border-right: 14px solid transparent; border-top: 24px solid ${H.textGold}; filter: drop-shadow(0 0 6px #ffc800);"></div>

                    <!-- Canvas Wheel -->
                    <canvas id="sl-wheel-canvas" width="300" height="300" style="border-radius: 50%; border: 4px solid ${H.borderNeonCyan}; box-shadow: 0 0 30px rgba(0, 229, 255, 0.4);"></canvas>
                </div>

                <!-- Spin Button -->
                <button id="sl-spin-btn" class="sl-btn sl-btn-gold" style="font-size: 1.1rem; padding: 12px 35px; width: 100%;">
                    SPIN WHEEL!
                </button>

                <!-- Prize Outcome Box -->
                <div id="sl-prize-box" style="display: none; flex-direction: column; align-items: center; gap: 10px; margin-top: 10px; width: 100%;">
                    <div id="sl-prize-rarity" class="sl-badge" style="font-size: 0.85rem;">COMMON</div>
                    <div id="sl-prize-name" class="sl-font-display" style="font-size: 1.4rem; color: #fff;">50 GOLD</div>
                    <button id="sl-claim-btn" class="sl-btn sl-btn-pink" style="width: 100%;">CLAIM REWARD</button>
                </div>
            </div>
        `,this.container.appendChild(this.element),this.drawWheel(),this.element.querySelector("#sl-spin-btn").addEventListener("click",()=>this.spin()),this.element.querySelector("#sl-claim-btn").addEventListener("click",()=>{this.hide()})}drawWheel(){const t=this.element.querySelector("#sl-wheel-canvas");if(!t)return;const e=t.getContext("2d"),n=t.width/2,i=t.height/2,s=n-4,o=this.slices.length,a=Math.PI*2/o;e.clearRect(0,0,t.width,t.height),this.slices.forEach((l,c)=>{const h=c*a,u=h+a;e.beginPath(),e.moveTo(n,i),e.arc(n,i,s,h,u),e.closePath(),e.fillStyle=l.color,e.fill(),e.lineWidth=2,e.strokeStyle="rgba(5, 8, 17, 0.8)",e.stroke(),e.save(),e.translate(n,i),e.rotate(h+a/2),e.textAlign="right",e.fillStyle="#ffffff",e.font="bold 11px Orbitron, sans-serif",e.shadowColor="black",e.shadowBlur=4,e.fillText(l.label,s-15,4),e.restore()}),e.beginPath(),e.arc(n,i,25,0,Math.PI*2),e.fillStyle="#0c1222",e.fill(),e.lineWidth=3,e.strokeStyle="#00e5ff",e.stroke()}spin(t=null,e=null){if(this.spinning)return;this.spinning=!0;const n=this.element.querySelector("#sl-spin-btn"),i=this.element.querySelector("#sl-prize-box");n&&(n.style.display="none"),i&&(i.style.display="none");let s=0;if(t)s=this.slices.findIndex(p=>p.rarity.toLowerCase()===t.toLowerCase()),s===-1&&(s=0);else{const p=Math.random()*100;p<1?s=6:p<5?s=4:p<20?s=2:p<50?s=Math.random()>.5?1:5:s=Math.random()>.5?0:3}const o=360/this.slices.length,a=270-(s*o+o/2),l=5*360,c=this.currentRotation+l+(a-this.currentRotation%360),h=this.element.querySelector("#sl-wheel-canvas"),u=performance.now(),d=4e3,f=this.currentRotation;let g=f;const v=p=>{const m=p-u,x=Math.min(1,m/d),y=1-Math.pow(1-x,3);this.currentRotation=f+(c-f)*y,h&&(h.style.transform=`rotate(${this.currentRotation}deg)`),Math.abs(this.currentRotation-g)>=o&&(g=this.currentRotation,this.onTick&&this.onTick()),x<1?requestAnimationFrame(v):(this.spinning=!1,this.showReward(this.slices[s],e))};requestAnimationFrame(v)}showReward(t,e){const n=this.element.querySelector("#sl-prize-box"),i=this.element.querySelector("#sl-prize-rarity"),s=this.element.querySelector("#sl-prize-name");if(!n||!i||!s)return;const o=e?e.name:t.label,a=e?e.rarity:t.rarity;s.textContent=o,i.textContent=a.toUpperCase();const l={common:"sl-badge-bronze",rare:"sl-badge-gold",epic:"sl-badge-gold",legendary:"sl-badge-gold",mythic:"sl-badge-diamond"};i.className=`sl-badge ${l[a.toLowerCase()]||"sl-badge-bronze"}`,n.style.display="flex",this.onSpinComplete&&this.onSpinComplete({label:o,rarity:a})}show(){if(!this.element)return;this.element.style.display="flex";const t=this.element.querySelector("#sl-spin-btn"),e=this.element.querySelector("#sl-prize-box");t&&(t.style.display="block"),e&&(e.style.display="none"),this.spinning=!1}hide(){this.element&&(this.element.style.display="none")}destroy(){this.element&&this.element.parentNode&&this.element.parentNode.removeChild(this.element)}}class h_{constructor(t={}){ln(),this.container=t.container||document.body,this.onNextMatch=t.onNextMatch||null,this.onMenuReturn=t.onMenuReturn||null,this.element=null,this.init()}init(){this.element=document.createElement("div"),this.element.id="sl-podium-view",this.element.style.cssText=`
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            background: radial-gradient(circle at center, rgba(15, 23, 42, 0.95), rgba(5, 8, 17, 0.98));
            backdrop-filter: blur(15px);
            z-index: 450;
            display: none;
            flex-direction: column;
            align-items: center;
            justify-content: space-between;
            padding: 40px 20px;
            box-sizing: border-box;
            overflow: hidden;
        `,this.element.innerHTML=`
            <!-- Top Victory / Defeat Header -->
            <div style="text-align: center; z-index: 2;">
                <h1 id="sl-podium-header" class="sl-font-display" style="font-size: 3rem; font-weight: 900; color: ${H.textGold}; margin: 0; text-shadow: 0 0 30px ${H.textGold};">
                    🏆 FACTION VICTORIOUS!
                </h1>
                <p id="sl-podium-subheader" style="font-size: 1.1rem; color: ${H.textMuted}; margin-top: 8px;">
                    CYBER LORDS DOMINATE THE NEON ARENA
                </p>
            </div>

            <!-- Central 3D Podium Container -->
            <div style="display: flex; align-items: flex-end; justify-content: center; gap: 24px; z-index: 2; width: 100%; max-width: 800px; height: 320px;">
                <!-- 2nd Place Podium -->
                <div style="flex: 1; display: flex; flex-direction: column; align-items: center;">
                    <div id="sl-p2-name" class="sl-font-display" style="font-size: 0.9rem; color: ${H.textCyan}; margin-bottom: 8px;">ViperX</div>
                    <div class="sl-glass-panel" style="width: 100%; height: 160px; display: flex; flex-direction: column; align-items: center; justify-content: center; border-color: ${H.borderNeonCyan}; background: linear-gradient(180deg, rgba(0,229,255,0.2) 0%, rgba(5,8,17,0.8) 100%);">
                        <span class="sl-font-display" style="font-size: 2.5rem; font-weight: 900; color: ${H.textCyan};">2</span>
                        <span id="sl-p2-score" style="font-size: 0.8rem; color: ${H.textMuted};">950 pts</span>
                    </div>
                </div>

                <!-- 1st Place Podium (Tallest) -->
                <div style="flex: 1.2; display: flex; flex-direction: column; align-items: center;">
                    <div style="font-size: 1.5rem; margin-bottom: 4px;">👑</div>
                    <div id="sl-p1-name" class="sl-font-display" style="font-size: 1.1rem; color: ${H.textGold}; font-weight: bold; margin-bottom: 8px;">CyberLord_99</div>
                    <div class="sl-glass-panel" style="width: 100%; height: 230px; display: flex; flex-direction: column; align-items: center; justify-content: center; border-color: ${H.borderNeonGold}; background: linear-gradient(180deg, rgba(255,200,0,0.3) 0%, rgba(5,8,17,0.8) 100%); box-shadow: ${H.shadowNeonGold};">
                        <span class="sl-font-display" style="font-size: 3.5rem; font-weight: 900; color: ${H.textGold};">1</span>
                        <span id="sl-p1-score" style="font-size: 0.9rem; color: #fff; font-weight: bold;">1200 pts</span>
                    </div>
                </div>

                <!-- 3rd Place Podium -->
                <div style="flex: 1; display: flex; flex-direction: column; align-items: center;">
                    <div id="sl-p3-name" class="sl-font-display" style="font-size: 0.9rem; color: ${H.textPink}; margin-bottom: 8px;">RaidBoss_Alpha</div>
                    <div class="sl-glass-panel" style="width: 100%; height: 120px; display: flex; flex-direction: column; align-items: center; justify-content: center; border-color: ${H.borderNeonPink}; background: linear-gradient(180deg, rgba(255,0,127,0.2) 0%, rgba(5,8,17,0.8) 100%);">
                        <span class="sl-font-display" style="font-size: 2.2rem; font-weight: 900; color: ${H.textPink};">3</span>
                        <span id="sl-p3-score" style="font-size: 0.8rem; color: ${H.textMuted};">700 pts</span>
                    </div>
                </div>
            </div>

            <!-- Lava Pit Container for Losers (Bottom Background Layer) -->
            <div id="sl-lava-pit" style="position: absolute; bottom: 0; left: 0; width: 100%; height: 180px; background: linear-gradient(0deg, rgba(255, 60, 0, 0.7) 0%, rgba(255, 0, 0, 0.3) 50%, rgba(0, 0, 0, 0) 100%); z-index: 1; pointer-events: none; opacity: 0.8;">
                <!-- Animated Lava Bubbles / Glow -->
                <div style="width: 100%; height: 100%; background: radial-gradient(circle, rgba(255, 100, 0, 0.6) 20%, transparent 80%); background-size: 60px 60px; animation: sl-lava-flow 8s infinite ease-in-out;"></div>
                <div style="position: absolute; top: 10px; width: 100%; text-align: center;" class="sl-font-display">
                    <span id="sl-lava-text" style="font-size: 0.8rem; color: #ff6600; letter-spacing: 2px; text-shadow: 0 0 10px #ff3300;">🔥 LOSING FACTION CAST INTO THE LAVA PIT 🔥</span>
                </div>
            </div>

            <!-- Bottom Action Buttons -->
            <div style="display: flex; gap: 20px; z-index: 3;">
                <button id="sl-podium-next-btn" class="sl-btn sl-btn-gold" style="padding: 14px 35px; font-size: 1rem;">
                    NEXT RAID MATCH
                </button>
                <button id="sl-podium-menu-btn" class="sl-btn" style="padding: 14px 35px; font-size: 1rem;">
                    MAIN MENU
                </button>
            </div>
        `,this.container.appendChild(this.element),this.element.querySelector("#sl-podium-next-btn").addEventListener("click",()=>{this.onNextMatch&&this.onNextMatch()}),this.element.querySelector("#sl-podium-menu-btn").addEventListener("click",()=>{this.onMenuReturn&&this.onMenuReturn()})}show(t="CYBER LORDS",e="NEON VIPERS",n=[]){if(!this.element)return;const i=this.element.querySelector("#sl-podium-header"),s=this.element.querySelector("#sl-podium-subheader"),o=t.toLowerCase().includes("cyber");if(i&&(i.textContent=o?"🏆 FACTION VICTORIOUS!":"💀 FACTION DEFEATED!",i.style.color=o?H.textGold:H.textPink,i.style.textShadow=o?H.shadowNeonGold:H.shadowNeonPink),s&&(s.textContent=`${t.toUpperCase()} DEFEATED ${e.toUpperCase()} IN THE ARENA!`),n.length>0){const a=n[0]||{name:"Player 1",points:0},l=n[1]||{name:"Player 2",points:0},c=n[2]||{name:"Player 3",points:0},h=(u,d)=>{const f=this.element.querySelector(`#sl-p${u}-name`),g=this.element.querySelector(`#sl-p${u}-score`);f&&(f.textContent=d.name),g&&(g.textContent=`${d.points||d.score||0} pts`)};h(1,a),h(2,l),h(3,c)}this.element.style.display="flex"}hide(){this.element&&(this.element.style.display="none")}destroy(){this.element&&this.element.parentNode&&this.element.parentNode.removeChild(this.element)}}class d_{constructor(t={}){ln(),this.container=t.container||document.body,this.onBaseSelect=t.onBaseSelect||null,this.onBaseEdit=t.onBaseEdit||null,this.onExportJSON=t.onExportJSON||null,this.activeSlotId=1,this.bases=t.bases||[{id:1,name:"Fortress Alpha",winRate:"78%",budgetUsed:"18/20",validated:!0,theme:"Cyber Fortress"},{id:2,name:"Death Trap Grid",winRate:"62%",budgetUsed:"15/20",validated:!0,theme:"Neon Grid"},{id:3,name:"Lava Gauntlet",winRate:"85%",budgetUsed:"20/20",validated:!0,theme:"Lava Pit"},{id:4,name:"Empty Slot",winRate:"0%",budgetUsed:"0/20",validated:!1,theme:"Void Matrix"},{id:5,name:"Empty Slot",winRate:"0%",budgetUsed:"0/20",validated:!1,theme:"Void Matrix"}],this.element=null,this.init()}init(){this.element=document.createElement("div"),this.element.id="sl-base-selector-modal",this.element.style.cssText=`
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            background: rgba(5, 8, 17, 0.92);
            backdrop-filter: blur(15px);
            z-index: 400;
            display: none;
            align-items: center;
            justify-content: center;
        `,this.element.innerHTML=`
            <div class="sl-glass-panel" style="padding: 30px; width: 90%; max-width: 900px; display: flex; flex-direction: column; gap: 20px; max-height: 90vh; overflow-y: auto;" class="sl-scrollbar">
                <!-- Header -->
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <div>
                        <h2 class="sl-font-display" style="font-size: 1.6rem; color: ${H.textCyan}; margin: 0;">
                            🛡️ FACTION BASE DESIGNS
                        </h2>
                        <p style="font-size: 0.85rem; color: ${H.textMuted}; margin-top: 4px;">
                            Select, edit, and validate your defensive room layout slots (Up to 5 layouts)
                        </p>
                    </div>
                    <button id="sl-base-close-btn" class="sl-btn" style="padding: 8px 16px;">✕ CLOSE</button>
                </div>

                <!-- Base Slots Grid -->
                <div id="sl-base-slots-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 16px;">
                </div>

                <!-- Footer Action Bar -->
                <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid rgba(255,255,255,0.1); padding-top: 15px;">
                    <div style="font-size: 0.8rem; color: ${H.textMuted};">
                        VALIDATION RULE: Must sink target hole <strong style="color: ${H.textGold};">2x consecutively</strong> in edit mode before active deployment.
                    </div>
                    <div style="display: flex; gap: 12px;">
                        <button id="sl-base-export-btn" class="sl-btn sl-btn-gold">📥 EXPORT JSON</button>
                        <button id="sl-base-edit-btn" class="sl-btn sl-btn-pink">✏️ EDIT IN BUILDER</button>
                    </div>
                </div>
            </div>
        `,this.container.appendChild(this.element),this.renderSlots(),this.element.querySelector("#sl-base-close-btn").addEventListener("click",()=>this.hide()),this.element.querySelector("#sl-base-export-btn").addEventListener("click",()=>{const i=this.bases.find(s=>s.id===this.activeSlotId);this.onExportJSON&&i&&this.onExportJSON(i)}),this.element.querySelector("#sl-base-edit-btn").addEventListener("click",()=>{const i=this.bases.find(s=>s.id===this.activeSlotId);this.onBaseEdit&&i&&this.onBaseEdit(i),this.hide()})}renderSlots(){const t=this.element.querySelector("#sl-base-slots-grid");t&&(t.innerHTML="",this.bases.forEach(e=>{const n=e.id===this.activeSlotId,i=document.createElement("div");i.className="sl-glass-panel",i.style.cssText=`
                padding: 16px;
                display: flex;
                flex-direction: column;
                justify-content: space-between;
                gap: 12px;
                cursor: pointer;
                border-color: ${n?H.textCyan:"rgba(255,255,255,0.1)"};
                background: ${n?"rgba(0, 229, 255, 0.12)":H.bgCard};
                box-shadow: ${n?H.shadowNeonCyan:"none"};
            `,i.innerHTML=`
                <div>
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                        <span class="sl-font-display" style="font-size: 0.75rem; color: ${H.textMuted};">SLOT 0${e.id}</span>
                        <span class="sl-badge ${e.validated?"sl-badge-gold":"sl-badge-bronze"}">
                            ${e.validated?"✓ PROOF VERIFIED":"UNPROVED"}
                        </span>
                    </div>
                    <div class="sl-font-display" style="font-size: 1.1rem; color: #fff; font-weight: bold;">
                        ${e.name}
                    </div>
                    <div style="font-size: 0.75rem; color: ${H.textCyan}; margin-top: 2px;">
                        Theme: ${e.theme}
                    </div>
                </div>

                <div style="font-size: 0.8rem; background: rgba(0,0,0,0.3); padding: 8px 12px; border-radius: 6px; display: flex; justify-content: space-between;">
                    <div>
                        <div style="color: ${H.textMuted}; font-size: 0.7rem;">WIN RATE</div>
                        <div style="color: ${H.textGold}; font-weight: bold;">${e.winRate}</div>
                    </div>
                    <div>
                        <div style="color: ${H.textMuted}; font-size: 0.7rem;">BUDGET</div>
                        <div style="color: #fff; font-weight: bold;">${e.budgetUsed}</div>
                    </div>
                </div>

                <button class="sl-btn ${n?"sl-btn-gold":""}" style="width: 100%; padding: 8px;">
                    ${n?"ACTIVE DEFENSE":"SELECT SLOT"}
                </button>
            `,i.addEventListener("click",()=>{this.setActiveBase(e.id)}),t.appendChild(i)}))}setActiveBase(t){if(this.activeSlotId=t,this.renderSlots(),this.onBaseSelect){const e=this.bases.find(n=>n.id===t);this.onBaseSelect(e)}}setBases(t){this.bases=t,this.renderSlots()}show(){this.element&&(this.element.style.display="flex")}hide(){this.element&&(this.element.style.display="none")}destroy(){this.element&&this.element.parentNode&&this.element.parentNode.removeChild(this.element)}}class u_{constructor(t={}){ln(),this.container=t.container||document.body,this.onEmote=t.onEmote||null,this.onDistraction=t.onDistraction||null,this.spiritTrapAvailable=t.spiritTrapAvailable!==void 0?t.spiritTrapAvailable:!0,this.emotes=["GG","NOOB","EZ","BOOM","🔥 LAVA","🐮 COW"],this.distractionCooldowns={disco:0,fog:0,cow:0},this.element=null,this.init()}init(){this.element=document.createElement("div"),this.element.id="sl-emote-wheel-container",this.element.style.cssText=`
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 120;
        `,this.element.innerHTML=`
            <!-- Bottom Right Distraction Bar -->
            <div style="position: absolute; bottom: 20px; right: 20px; pointer-events: auto; display: flex; flex-direction: column; align-items: flex-end; gap: 10px;">
                <div class="sl-glass-panel" style="padding: 12px 16px; display: flex; flex-direction: column; gap: 8px; min-width: 220px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 6px;">
                        <span class="sl-font-display" style="font-size: 0.75rem; color: ${H.textPink}; font-weight: bold;">🛡️ DEFENDER ACTIONS</span>
                        <span style="font-size: 0.65rem; color: ${H.textMuted};">[E] EMOTES</span>
                    </div>

                    <!-- Spirit Trap Button -->
                    <button id="sl-action-spirit-trap" class="sl-btn ${this.spiritTrapAvailable?"sl-btn-pink":""}" style="width: 100%; font-size: 0.75rem; justify-content: space-between;" ${this.spiritTrapAvailable?"":"disabled"}>
                        <span>👻 SPIRIT TRAP (1/1)</span>
                        <span style="font-size: 0.65rem;">${this.spiritTrapAvailable?"READY":"USED"}</span>
                    </button>

                    <!-- Distraction Triggers -->
                    <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 6px;">
                        <button id="sl-action-disco" class="sl-btn" style="padding: 6px; font-size: 0.65rem; flex-direction: column;">
                            <span>🪩 DISCO</span>
                            <span id="sl-cd-disco" style="font-size: 0.6rem; opacity: 0.6;">READY</span>
                        </button>
                        <button id="sl-action-fog" class="sl-btn" style="padding: 6px; font-size: 0.65rem; flex-direction: column;">
                            <span>🌫️ FOG</span>
                            <span id="sl-cd-fog" style="font-size: 0.6rem; opacity: 0.6;">READY</span>
                        </button>
                        <button id="sl-action-cow" class="sl-btn" style="padding: 6px; font-size: 0.65rem; flex-direction: column;">
                            <span>🐮 COW</span>
                            <span id="sl-cd-cow" style="font-size: 0.6rem; opacity: 0.6;">READY</span>
                        </button>
                    </div>
                </div>

                <!-- Emote Toggle Button -->
                <button id="sl-emote-toggle-btn" class="sl-btn sl-btn-gold" style="border-radius: 50%; width: 50px; height: 50px; padding: 0; font-size: 1.3rem;">
                    💬
                </button>
            </div>

            <!-- Radial Emote Wheel Overlay (Center) -->
            <div id="sl-radial-emote-modal" style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 260px; height: 260px; pointer-events: auto; display: none;">
                <div class="sl-glass-panel" style="width: 100%; height: 100%; border-radius: 50%; position: relative; display: flex; align-items: center; justify-content: center; box-shadow: ${H.shadowNeonPink};">
                    <div class="sl-font-display" style="font-size: 0.75rem; color: ${H.textGold}; text-align: center;">SELECT<br>EMOTE</div>

                    <!-- Emote Slices positioned around circle -->
                    <div id="sl-emote-slices-container"></div>
                </div>
            </div>
        `,this.container.appendChild(this.element),this.renderEmoteSlices(),window.addEventListener("keydown",n=>{(n.key==="e"||n.key==="E")&&this.toggleEmoteWheel()}),this.element.querySelector("#sl-emote-toggle-btn").addEventListener("click",()=>this.toggleEmoteWheel());const e=this.element.querySelector("#sl-action-spirit-trap");e.addEventListener("click",()=>{this.spiritTrapAvailable&&(this.spiritTrapAvailable=!1,e.disabled=!0,e.classList.remove("sl-btn-pink"),e.querySelector("span:last-child").textContent="USED",this.onDistraction&&this.onDistraction("spirit_trap"))}),["disco","fog","cow"].forEach(n=>{this.element.querySelector(`#sl-action-${n}`).addEventListener("click",()=>this.triggerDistraction(n))})}renderEmoteSlices(){const t=this.element.querySelector("#sl-emote-slices-container");if(!t)return;t.innerHTML="";const e=this.emotes.length,n=95;this.emotes.forEach((i,s)=>{const o=(s*(360/e)-90)*(Math.PI/180),a=Math.round(n*Math.cos(o)),l=Math.round(n*Math.sin(o)),c=document.createElement("button");c.className="sl-btn sl-btn-pink",c.style.cssText=`
                position: absolute;
                top: calc(50% + ${l}px - 18px);
                left: calc(50% + ${a}px - 40px);
                width: 80px;
                height: 36px;
                padding: 4px;
                font-size: 0.75rem;
                white-space: nowrap;
            `,c.textContent=i,c.addEventListener("click",()=>{this.onEmote&&this.onEmote(i),this.hideEmoteWheel()}),t.appendChild(c)})}triggerDistraction(t,e=10){if(this.distractionCooldowns[t]>0)return;this.distractionCooldowns[t]=e,this.onDistraction&&this.onDistraction(t);const n=this.element.querySelector(`#sl-cd-${t}`),i=this.element.querySelector(`#sl-action-${t}`);i&&(i.disabled=!0);const s=setInterval(()=>{this.distractionCooldowns[t]--,n&&(n.textContent=`${this.distractionCooldowns[t]}s`),this.distractionCooldowns[t]<=0&&(clearInterval(s),n&&(n.textContent="READY"),i&&(i.disabled=!1))},1e3)}toggleEmoteWheel(){const t=this.element.querySelector("#sl-radial-emote-modal");if(!t)return;const e=t.style.display==="none";t.style.display=e?"block":"none"}hideEmoteWheel(){const t=this.element.querySelector("#sl-radial-emote-modal");t&&(t.style.display="none")}setSpiritTrapAvailable(t){this.spiritTrapAvailable=t;const e=this.element.querySelector("#sl-action-spirit-trap");e&&(e.disabled=!t,t?e.classList.add("sl-btn-pink"):e.classList.remove("sl-btn-pink"))}show(){this.element&&(this.element.style.display="block")}hide(){this.element&&(this.element.style.display="none"),this.hideEmoteWheel()}destroy(){this.element&&this.element.parentNode&&this.element.parentNode.removeChild(this.element)}}class f_{constructor(t={}){ln(),this.container=t.container||document.body,this.onStartGame=t.onStartGame||null,this.onOpenBuilder=t.onOpenBuilder||null,this.onOpenCosmetics=t.onOpenCosmetics||null,this.onOpenBases=t.onOpenBases||null,this.playerInfo=t.playerInfo||{name:"CyberLord_99",faction:"Cyber Lords",league:"GOLD",elo:1450,gold:3250},this.element=null,this.init()}init(){this.element=document.createElement("div"),this.element.id="sl-main-menu-screen",this.element.style.cssText=`
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            background: radial-gradient(circle at center, rgba(12, 18, 34, 0.92) 0%, rgba(5, 8, 17, 0.98) 100%);
            backdrop-filter: blur(20px);
            z-index: 300;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            padding: 40px;
            box-sizing: border-box;
        `,this.element.innerHTML=`
            <!-- Top Header Bar: Logo & Player Profile Badge -->
            <div style="display: flex; justify-content: space-between; align-items: center; width: 100%;">
                <div>
                    <h1 class="sl-font-display" style="font-size: 2.8rem; margin: 0; background: linear-gradient(90deg, #00e5ff, #ff007f); -webkit-background-clip: text; -webkit-text-fill-color: transparent; filter: drop-shadow(0 0 15px rgba(0,229,255,0.4));">
                        STRIKE LORDS
                    </h1>
                    <div class="sl-font-display" style="font-size: 1rem; color: ${H.textGold}; letter-spacing: 3px; margin-top: 2px;">
                        ⚔️ FACTION WARS ⚔️
                    </div>
                </div>

                <!-- Profile Summary Card -->
                <div class="sl-glass-panel" style="padding: 12px 20px; display: flex; align-items: center; gap: 16px;">
                    <div style="width: 44px; height: 44px; border-radius: 50%; background: linear-gradient(135deg, ${H.textCyan}, ${H.textPink}); display: flex; align-items: center; justify-content: center; font-size: 1.4rem;">
                        ⚡
                    </div>
                    <div>
                        <div style="display: flex; align-items: center; gap: 8px;">
                            <span class="sl-font-display" style="font-weight: bold; font-size: 1rem; color: #fff;">${this.playerInfo.name}</span>
                            <span class="sl-badge sl-badge-${this.playerInfo.league.toLowerCase()}">${this.playerInfo.league}</span>
                        </div>
                        <div style="display: flex; gap: 12px; font-size: 0.75rem; color: ${H.textMuted}; margin-top: 2px;">
                            <span>ELO: <strong style="color: ${H.textCyan};">${this.playerInfo.elo}</strong></span>
                            <span>GOLD: <strong style="color: ${H.textGold};">🪙 ${this.playerInfo.gold}</strong></span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Central Game Mode Selection -->
            <div style="display: flex; justify-content: center; gap: 24px; width: 100%; max-width: 1000px; margin: 0 auto;">
                <!-- Mode 1: Quick Raid (1v1) -->
                <div class="sl-glass-panel" style="flex: 1; padding: 24px; display: flex; flex-direction: column; justify-content: space-between; text-align: center; gap: 16px;">
                    <div>
                        <div style="font-size: 2.5rem; margin-bottom: 8px;">🎯</div>
                        <h3 class="sl-font-display" style="font-size: 1.3rem; color: ${H.textCyan}; margin: 0;">QUICK RAID 1v1</h3>
                        <p style="font-size: 0.8rem; color: ${H.textMuted}; margin-top: 8px;">
                            Fast-paced 1v1 duel against rival faction raiders. 5 shots to conquer the base!
                        </p>
                    </div>
                    <button id="sl-mode-1v1" class="sl-btn" style="width: 100%;">RAID NOW</button>
                </div>

                <!-- Mode 2: Faction Warfare (5v5) -->
                <div class="sl-glass-panel" style="flex: 1; padding: 24px; display: flex; flex-direction: column; justify-content: space-between; text-align: center; gap: 16px; border-color: ${H.borderNeonPink}; box-shadow: ${H.shadowNeonPink};">
                    <div>
                        <div style="font-size: 2.5rem; margin-bottom: 8px;">⚔️</div>
                        <h3 class="sl-font-display" style="font-size: 1.3rem; color: ${H.textPink}; margin: 0;">FACTION WAR (5v5)</h3>
                        <p style="font-size: 0.8rem; color: ${H.textMuted}; margin-top: 8px;">
                            Full 5v5 team tactical raid! Live spirit traps, distraction triggers & team leaderboard.
                        </p>
                    </div>
                    <button id="sl-mode-5v5" class="sl-btn sl-btn-pink" style="width: 100%;">JOIN WAR</button>
                </div>

                <!-- Mode 3: Base Builder Mode -->
                <div class="sl-glass-panel" style="flex: 1; padding: 24px; display: flex; flex-direction: column; justify-content: space-between; text-align: center; gap: 16px;">
                    <div>
                        <div style="font-size: 2.5rem; margin-bottom: 8px;">🏗️</div>
                        <h3 class="sl-font-display" style="font-size: 1.3rem; color: ${H.textGold}; margin: 0;">BASE BUILDER</h3>
                        <p style="font-size: 0.8rem; color: ${H.textMuted}; margin-top: 8px;">
                            Construct 10x10 defense layouts, place portals & ramps. Prove 2-in-a-row sinks!
                        </p>
                    </div>
                    <button id="sl-mode-builder" class="sl-btn sl-btn-gold" style="width: 100%;">BUILD BASE</button>
                </div>
            </div>

            <!-- Bottom Navigation Bar & Ranked Drawer Launcher -->
            <div style="display: flex; justify-content: space-between; align-items: center; width: 100%;">
                <div style="display: flex; gap: 16px;">
                    <button id="sl-nav-bases" class="sl-btn">🛡️ BASE DESIGNS</button>
                    <button id="sl-nav-cosmetics" class="sl-btn sl-btn-pink">🎨 COSMETICS</button>
                    <button id="sl-nav-standings" class="sl-btn sl-btn-gold">🏆 LEAGUE STANDINGS</button>
                </div>
                <div style="font-size: 0.75rem; color: ${H.textMuted};">
                    STRIKE LORDS v1.0.0 • PORT 8083 • FACTION WARS
                </div>
            </div>

            <!-- Ranked League Standings Modal Drawer -->
            <div id="sl-standings-modal" style="position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(5,8,17,0.92); z-index: 400; display: none; align-items: center; justify-content: center;">
                <div class="sl-glass-panel" style="padding: 30px; width: 90%; max-width: 600px; display: flex; flex-direction: column; gap: 16px;">
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <h2 class="sl-font-display" style="font-size: 1.5rem; color: ${H.textGold}; margin: 0;">🏆 RANKED LEAGUE STANDINGS</h2>
                        <button id="sl-close-standings" class="sl-btn" style="padding: 6px 12px;">✕</button>
                    </div>
                    <div style="display: flex; gap: 10px;">
                        <button class="sl-btn sl-badge-diamond" style="flex: 1;">DIAMOND LEAGUE</button>
                        <button class="sl-btn sl-badge-gold" style="flex: 1;">GOLD LEAGUE</button>
                        <button class="sl-btn sl-badge-bronze" style="flex: 1;">BRONZE LEAGUE</button>
                    </div>
                    <div id="sl-standings-list" style="display: flex; flex-direction: column; gap: 8px; margin-top: 10px;">
                        <div style="display: flex; justify-content: space-between; padding: 8px 12px; background: rgba(255,200,0,0.1); border-radius: 6px;" class="sl-font-display">
                            <span>1. CyberLord_99</span>
                            <span style="color: ${H.textGold};">2,450 Elo</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; padding: 8px 12px; background: rgba(255,255,255,0.05); border-radius: 6px;" class="sl-font-display">
                            <span>2. NeonViper_Pro</span>
                            <span style="color: ${H.textCyan};">2,320 Elo</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; padding: 8px 12px; background: rgba(255,255,255,0.05); border-radius: 6px;" class="sl-font-display">
                            <span>3. ApexRaider</span>
                            <span style="color: ${H.textCyan};">2,180 Elo</span>
                        </div>
                    </div>
                </div>
            </div>
        `,this.container.appendChild(this.element),this.element.querySelector("#sl-mode-1v1").addEventListener("click",()=>{this.onStartGame&&this.onStartGame("1v1")}),this.element.querySelector("#sl-mode-5v5").addEventListener("click",()=>{this.onStartGame&&this.onStartGame("5v5")}),this.element.querySelector("#sl-mode-builder").addEventListener("click",()=>{this.onOpenBuilder&&this.onOpenBuilder()}),this.element.querySelector("#sl-nav-bases").addEventListener("click",()=>{this.onOpenBases&&this.onOpenBases()}),this.element.querySelector("#sl-nav-cosmetics").addEventListener("click",()=>{this.onOpenCosmetics&&this.onOpenCosmetics()});const t=this.element.querySelector("#sl-standings-modal");this.element.querySelector("#sl-nav-standings").addEventListener("click",()=>{t.style.display="flex"}),this.element.querySelector("#sl-close-standings").addEventListener("click",()=>{t.style.display="none"})}show(){this.element&&(this.element.style.display="flex")}hide(){this.element&&(this.element.style.display="none")}destroy(){this.element&&this.element.parentNode&&this.element.parentNode.removeChild(this.element)}}class p_{constructor(t={}){ln(),this.container=t.container||document.body,this.onReadyToggle=t.onReadyToggle||null,this.onLeaveLobby=t.onLeaveLobby||null,this.roomState=t.roomState||"BUILDING_PHASE",this.isReady=!1,this.countdownSec=t.countdownSec||10,this.teamA=t.teamA||[{name:"CyberLord_99",ready:!0,ping:"24ms"},{name:"ShadowRaid",ready:!0,ping:"42ms"},{name:"Slot Empty",ready:!1,ping:"-"},{name:"Slot Empty",ready:!1,ping:"-"},{name:"Slot Empty",ready:!1,ping:"-"}],this.teamB=t.teamB||[{name:"NeonViper_X",ready:!0,ping:"31ms"},{name:"PulseDefender",ready:!0,ping:"18ms"},{name:"Slot Empty",ready:!1,ping:"-"},{name:"Slot Empty",ready:!1,ping:"-"},{name:"Slot Empty",ready:!1,ping:"-"}],this.element=null,this.init()}init(){this.element=document.createElement("div"),this.element.id="sl-lobby-ui-modal",this.element.style.cssText=`
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            background: rgba(5, 8, 17, 0.94);
            backdrop-filter: blur(20px);
            z-index: 350;
            display: none;
            flex-direction: column;
            justify-content: space-between;
            padding: 30px;
            box-sizing: border-box;
        `,this.element.innerHTML=`
            <!-- Top Header: Room State Machine Indicator -->
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <div>
                    <span class="sl-font-display" style="font-size: 0.8rem; color: ${H.textMuted};">FACTION MATCHMAKING LOBBY</span>
                    <h2 class="sl-font-display" style="font-size: 1.6rem; color: ${H.textCyan}; margin: 2px 0 0 0;">
                        ROOM #FACTION-WAR-8083
                    </h2>
                </div>

                <!-- State Machine Visualizer -->
                <div class="sl-glass-panel" style="padding: 8px 18px; display: flex; gap: 15px; align-items: center;">
                    <div id="sl-phase-build" style="display: flex; align-items: center; gap: 6px; color: ${H.textCyan}; font-weight: bold;" class="sl-font-display">
                        <span>1. BUILDING</span>
                    </div>
                    <span style="color: ${H.textMuted};">→</span>
                    <div id="sl-phase-raid" style="display: flex; align-items: center; gap: 6px; color: ${H.textMuted};" class="sl-font-display">
                        <span>2. RAID</span>
                    </div>
                    <span style="color: ${H.textMuted};">→</span>
                    <div id="sl-phase-victory" style="display: flex; align-items: center; gap: 6px; color: ${H.textMuted};" class="sl-font-display">
                        <span>3. VICTORY</span>
                    </div>
                </div>

                <button id="sl-lobby-leave-btn" class="sl-btn" style="padding: 8px 16px;">LEAVE LOBBY</button>
            </div>

            <!-- Teams 5v5 Slot Grid -->
            <div style="display: flex; gap: 30px; justify-content: center; width: 100%; max-width: 1000px; margin: 0 auto;">
                <!-- Team A: Raiders -->
                <div class="sl-glass-panel" style="flex: 1; padding: 20px; display: flex; flex-direction: column; gap: 12px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid ${H.borderNeonCyan}; padding-bottom: 8px;">
                        <span class="sl-font-display" style="font-weight: bold; color: ${H.textCyan};">⚡ CYBER LORDS (RAIDERS)</span>
                        <span id="sl-teamA-count" style="font-size: 0.8rem; color: ${H.textMuted};">2/5 PLAYERS</span>
                    </div>
                    <div id="sl-teamA-slots" style="display: flex; flex-direction: column; gap: 8px;"></div>
                </div>

                <!-- Center Vs & Countdown -->
                <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px;">
                    <div class="sl-font-display" style="font-size: 2.2rem; font-weight: 900; color: ${H.textGold};">VS</div>
                    <div id="sl-countdown-box" class="sl-glass-panel" style="padding: 12px; text-align: center; border-color: ${H.borderNeonGold};">
                        <div style="font-size: 0.7rem; color: ${H.textMuted};" class="sl-font-display">MATCH START</div>
                        <div id="sl-countdown-num" class="sl-font-display" style="font-size: 1.8rem; font-weight: bold; color: ${H.textGold};">10s</div>
                    </div>
                </div>

                <!-- Team B: Defenders -->
                <div class="sl-glass-panel" style="flex: 1; padding: 20px; display: flex; flex-direction: column; gap: 12px; border-color: ${H.borderNeonPink};">
                    <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid ${H.borderNeonPink}; padding-bottom: 8px;">
                        <span class="sl-font-display" style="font-weight: bold; color: ${H.textPink};">🛡️ NEON VIPERS (DEFENDERS)</span>
                        <span id="sl-teamB-count" style="font-size: 0.8rem; color: ${H.textMuted};">2/5 PLAYERS</span>
                    </div>
                    <div id="sl-teamB-slots" style="display: flex; flex-direction: column; gap: 8px;"></div>
                </div>
            </div>

            <!-- Bottom Action Footer -->
            <div style="display: flex; justify-content: center; align-items: center;">
                <button id="sl-lobby-ready-btn" class="sl-btn sl-btn-gold" style="padding: 14px 45px; font-size: 1.1rem; width: 300px;">
                    TOGGLE READY
                </button>
            </div>
        `,this.container.appendChild(this.element),this.renderSlots();const t=this.element.querySelector("#sl-lobby-ready-btn");t.addEventListener("click",()=>{this.isReady=!this.isReady,t.textContent=this.isReady?"✓ READY!":"TOGGLE READY",t.style.background=this.isReady?"linear-gradient(135deg, #00e5ff, #0077ff)":"",this.onReadyToggle&&this.onReadyToggle(this.isReady)}),this.element.querySelector("#sl-lobby-leave-btn").addEventListener("click",()=>{this.onLeaveLobby&&this.onLeaveLobby(),this.hide()})}renderSlots(){const t=(e,n)=>{const i=this.element.querySelector(`#${n}`);i&&(i.innerHTML="",e.forEach((s,o)=>{const a=s.name==="Slot Empty",l=document.createElement("div");l.style.cssText=`
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 8px 12px;
                    background: ${a?"rgba(255,255,255,0.03)":"rgba(255,255,255,0.08)"};
                    border-radius: 6px;
                    border: 1px solid ${a?"rgba(255,255,255,0.05)":"rgba(0,229,255,0.2)"};
                `,l.innerHTML=`
                    <span style="font-size: 0.85rem; color: ${a?"rgba(255,255,255,0.3)":"#fff"};">
                        ${o+1}. ${s.name}
                    </span>
                    <div style="display: flex; align-items: center; gap: 8px;">
                        <span style="font-size: 0.7rem; color: ${H.textMuted};">${s.ping}</span>
                        <span class="sl-badge ${s.ready?"sl-badge-gold":"sl-badge-bronze"}">
                            ${s.ready?"READY":"WAITING"}
                        </span>
                    </div>
                `,i.appendChild(l)}))};t(this.teamA,"sl-teamA-slots"),t(this.teamB,"sl-teamB-slots")}setRoomState(t){this.roomState=t;const e=this.element.querySelector("#sl-phase-build"),n=this.element.querySelector("#sl-phase-raid"),i=this.element.querySelector("#sl-phase-victory");e&&(e.style.color=t==="BUILDING_PHASE"?H.textCyan:H.textMuted),n&&(n.style.color=t==="RAID_PHASE"?H.textCyan:H.textMuted),i&&(i.style.color=t==="VICTORY_PHASE"?H.textGold:H.textMuted)}show(){this.element&&(this.element.style.display="flex")}hide(){this.element&&(this.element.style.display="none")}destroy(){this.element&&this.element.parentNode&&this.element.parentNode.removeChild(this.element)}}class m_{constructor(t={}){ln(),this.container=t.container||document.body,this.onVoteComplete=t.onVoteComplete||null,this.mapInfo=t.mapInfo||{creator:"ViperX",name:"Death Trap Grid",currentVotes:{easy:12,creative:45,insane:88}},this.selectedVote=null,this.element=null,this.init()}init(){this.element=document.createElement("div"),this.element.id="sl-match-voting-modal",this.element.style.cssText=`
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            background: rgba(5, 8, 17, 0.9);
            backdrop-filter: blur(15px);
            z-index: 480;
            display: none;
            align-items: center;
            justify-content: center;
        `,this.element.innerHTML=`
            <div class="sl-glass-panel" style="padding: 30px 40px; width: 90%; max-width: 550px; display: flex; flex-direction: column; align-items: center; text-align: center; gap: 20px;">
                <div>
                    <span class="sl-font-display" style="font-size: 0.8rem; color: ${H.textMuted};">POST-RAID MAP FEEDBACK</span>
                    <h2 class="sl-font-display" style="font-size: 1.6rem; color: ${H.textCyan}; margin: 4px 0 0 0;">
                        RATE BASE: "${this.mapInfo.name.toUpperCase()}"
                    </h2>
                    <div style="font-size: 0.8rem; color: ${H.textMuted}; margin-top: 2px;">
                        Created by <strong style="color: #fff;">${this.mapInfo.creator}</strong>
                    </div>
                </div>

                <p style="font-size: 0.85rem; color: ${H.textPrimary}; margin: 0;">
                    How was this base design? Voting awards <strong style="color: ${H.textGold};">+15% Gold Multiplier</strong> to the builder!
                </p>

                <!-- Voting 3 Buttons -->
                <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px; width: 100%;">
                    <!-- Option 1: Too Easy -->
                    <button id="sl-vote-easy" class="sl-btn" style="flex-direction: column; padding: 16px 8px; border-color: rgba(255,255,255,0.2);">
                        <span style="font-size: 1.8rem; margin-bottom: 4px;">😴</span>
                        <span class="sl-font-display" style="font-size: 0.75rem;">TOO EASY</span>
                        <span id="sl-vote-count-easy" style="font-size: 0.7rem; color: ${H.textMuted}; margin-top: 4px;">${this.mapInfo.currentVotes.easy}</span>
                    </button>

                    <!-- Option 2: Creative -->
                    <button id="sl-vote-creative" class="sl-btn sl-btn-gold" style="flex-direction: column; padding: 16px 8px;">
                        <span style="font-size: 1.8rem; margin-bottom: 4px;">🎨</span>
                        <span class="sl-font-display" style="font-size: 0.75rem;">CREATIVE</span>
                        <span id="sl-vote-count-creative" style="font-size: 0.7rem; color: ${H.textGold}; margin-top: 4px;">${this.mapInfo.currentVotes.creative}</span>
                    </button>

                    <!-- Option 3: Insane -->
                    <button id="sl-vote-insane" class="sl-btn sl-btn-pink" style="flex-direction: column; padding: 16px 8px;">
                        <span style="font-size: 1.8rem; margin-bottom: 4px;">🔥</span>
                        <span class="sl-font-display" style="font-size: 0.75rem;">INSANE</span>
                        <span id="sl-vote-count-insane" style="font-size: 0.7rem; color: ${H.textPink}; margin-top: 4px;">${this.mapInfo.currentVotes.insane}</span>
                    </button>
                </div>

                <!-- Submit Vote Button -->
                <button id="sl-submit-vote-btn" class="sl-btn sl-btn-gold" style="width: 100%; padding: 12px; font-size: 1rem;" disabled>
                    SELECT A RATING
                </button>
            </div>
        `,this.container.appendChild(this.element);const t=this.element.querySelector("#sl-submit-vote-btn");["easy","creative","insane"].forEach(e=>{const n=this.element.querySelector(`#sl-vote-${e}`);n.addEventListener("click",()=>{this.selectedVote=e,["easy","creative","insane"].forEach(i=>{const s=this.element.querySelector(`#sl-vote-${i}`);s.style.boxShadow="none"}),n.style.boxShadow="0 0 20px #00e5ff",t.disabled=!1,t.textContent=`SUBMIT VOTE: ${e.toUpperCase()}`})}),t.addEventListener("click",()=>{this.selectedVote&&(this.onVoteComplete&&this.onVoteComplete(this.selectedVote),this.hide())})}show(t=null){t&&(this.mapInfo=t),this.element&&(this.element.style.display="flex")}hide(){this.element&&(this.element.style.display="none")}destroy(){this.element&&this.element.parentNode&&this.element.parentNode.removeChild(this.element)}}class g_{constructor(t={}){ln(),this.container=t.container||document.body,this.onEquip=t.onEquip||null,this.equippedSkin="neon_cyan",this.equippedTrail="energy_tornado",this.gold=t.gold||3250,this.skins=[{id:"neon_cyan",name:"Neon Cyan",color:"#00e5ff",price:0,unlocked:!0},{id:"fire_streak",name:"Fire Streak",color:"#ff4500",price:500,unlocked:!0},{id:"slime_matrix",name:"Slime Matrix",color:"#00ff66",price:1e3,unlocked:!1},{id:"cyber_gold",name:"Cyber Gold",color:"#ffc800",price:2500,unlocked:!1},{id:"plasma_void",name:"Plasma Void",color:"#aa00ff",price:5e3,unlocked:!1}],this.trails=[{id:"fire",name:"Fire Trail",icon:"🔥",unlocked:!0},{id:"slime",name:"Slime Trail",icon:"🧪",unlocked:!0},{id:"matrix_code",name:"Matrix Code",icon:"💻",unlocked:!1},{id:"energy_tornado",name:"Energy Tornado",icon:"⚡",unlocked:!0}],this.element=null,this.init()}init(){this.element=document.createElement("div"),this.element.id="sl-cosmetics-modal",this.element.style.cssText=`
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            background: rgba(5, 8, 17, 0.94);
            backdrop-filter: blur(20px);
            z-index: 420;
            display: none;
            align-items: center;
            justify-content: center;
        `,this.element.innerHTML=`
            <div class="sl-glass-panel" style="padding: 30px; width: 90%; max-width: 850px; display: flex; flex-direction: column; gap: 20px; max-height: 90vh; overflow-y: auto;" class="sl-scrollbar">
                <!-- Header -->
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <div>
                        <h2 class="sl-font-display" style="font-size: 1.6rem; color: ${H.textPink}; margin: 0;">
                            🎨 COSMETIC BALL CUSTOMIZER
                        </h2>
                        <p style="font-size: 0.85rem; color: ${H.textMuted}; margin-top: 4px;">
                            Equip custom 3D ball textures and animated particle trails
                        </p>
                    </div>
                    <div style="display: flex; align-items: center; gap: 16px;">
                        <span class="sl-font-display" style="color: ${H.textGold}; font-weight: bold; font-size: 1rem;">🪙 ${this.gold} GOLD</span>
                        <button id="sl-cosmetics-close-btn" class="sl-btn" style="padding: 8px 16px;">✕ CLOSE</button>
                    </div>
                </div>

                <!-- 2 Column Layout: Left Skins/Trails, Right 3D Ball Preview -->
                <div style="display: flex; gap: 24px; width: 100%;">
                    <!-- Left: Selectors -->
                    <div style="flex: 1.2; display: flex; flex-direction: column; gap: 16px;">
                        <!-- Section 1: Ball Skins -->
                        <div>
                            <div class="sl-font-display" style="font-size: 0.85rem; color: ${H.textCyan}; margin-bottom: 8px;">
                                🔴 BALL SKINS
                            </div>
                            <div id="sl-skins-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(110px, 1fr)); gap: 10px;"></div>
                        </div>

                        <!-- Section 2: Particle Trails -->
                        <div>
                            <div class="sl-font-display" style="font-size: 0.85rem; color: ${H.textPink}; margin-bottom: 8px;">
                                ✨ PARTICLE TRAILS
                            </div>
                            <div id="sl-trails-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(110px, 1fr)); gap: 10px;"></div>
                        </div>
                    </div>

                    <!-- Right: Live Preview Sphere Canvas -->
                    <div class="sl-glass-panel" style="flex: 0.8; padding: 20px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 16px; border-color: ${H.borderNeonCyan};">
                        <div class="sl-font-display" style="font-size: 0.75rem; color: ${H.textMuted};">LIVE PREVIEW</div>

                        <!-- CSS/SVG Glowing Ball Representation -->
                        <div style="position: relative; width: 140px; height: 140px; display: flex; align-items: center; justify-content: center;">
                            <!-- Glow Particle Effect Backdrop -->
                            <div id="sl-preview-glow" style="position: absolute; width: 160px; height: 160px; border-radius: 50%; background: radial-gradient(circle, #00e5ff 0%, transparent 70%); opacity: 0.6; animation: sl-pulse-glow 2s infinite;"></div>
                            
                            <!-- Ball Core -->
                            <div id="sl-preview-ball" style="width: 100px; height: 100px; border-radius: 50%; background: radial-gradient(circle at 30% 30%, #ffffff 0%, #00e5ff 50%, #050811 100%); box-shadow: 0 0 25px #00e5ff; z-index: 2;"></div>
                        </div>

                        <div id="sl-preview-label" class="sl-font-display" style="font-size: 1rem; color: #fff; font-weight: bold;">
                            NEON CYAN
                        </div>

                        <button id="sl-equip-btn" class="sl-btn sl-btn-gold" style="width: 100%;">
                            EQUIP COSMETICS
                        </button>
                    </div>
                </div>
            </div>
        `,this.container.appendChild(this.element),this.renderGrids(),this.element.querySelector("#sl-cosmetics-close-btn").addEventListener("click",()=>this.hide()),this.element.querySelector("#sl-equip-btn").addEventListener("click",()=>{this.onEquip&&this.onEquip({skin:this.equippedSkin,trail:this.equippedTrail}),this.hide()})}renderGrids(){const t=this.element.querySelector("#sl-skins-grid"),e=this.element.querySelector("#sl-trails-grid");!t||!e||(t.innerHTML="",this.skins.forEach(n=>{const i=n.id===this.equippedSkin,s=document.createElement("button");s.className="sl-glass-panel",s.style.cssText=`
                padding: 10px;
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 6px;
                cursor: pointer;
                border-color: ${i?H.textCyan:"rgba(255,255,255,0.1)"};
                background: ${i?"rgba(0,229,255,0.15)":H.bgCard};
            `,s.innerHTML=`
                <div style="width: 32px; height: 32px; border-radius: 50%; background: ${n.color}; box-shadow: 0 0 10px ${n.color};"></div>
                <span style="font-size: 0.75rem; color: #fff; font-weight: bold;">${n.name}</span>
                <span class="sl-badge ${n.unlocked?i?"sl-badge-gold":"sl-badge-bronze":""}">
                    ${n.unlocked?i?"EQUIPPED":"OWNED":`🪙 ${n.price}`}
                </span>
            `,s.addEventListener("click",()=>{this.equippedSkin=n.id,this.updatePreview(),this.renderGrids()}),t.appendChild(s)}),e.innerHTML="",this.trails.forEach(n=>{const i=n.id===this.equippedTrail,s=document.createElement("button");s.className="sl-glass-panel",s.style.cssText=`
                padding: 10px;
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 6px;
                cursor: pointer;
                border-color: ${i?H.textPink:"rgba(255,255,255,0.1)"};
                background: ${i?"rgba(255,0,127,0.15)":H.bgCard};
            `,s.innerHTML=`
                <div style="font-size: 1.5rem;">${n.icon}</div>
                <span style="font-size: 0.75rem; color: #fff; font-weight: bold;">${n.name}</span>
                <span class="sl-badge ${i?"sl-badge-gold":"sl-badge-bronze"}">
                    ${i?"EQUIPPED":"SELECT"}
                </span>
            `,s.addEventListener("click",()=>{this.equippedTrail=n.id,this.updatePreview(),this.renderGrids()}),e.appendChild(s)}),this.updatePreview())}updatePreview(){const t=this.element.querySelector("#sl-preview-ball"),e=this.element.querySelector("#sl-preview-glow"),n=this.element.querySelector("#sl-preview-label"),i=this.skins.find(o=>o.id===this.equippedSkin),s=i?i.color:"#00e5ff";t&&(t.style.background=`radial-gradient(circle at 30% 30%, #ffffff 0%, ${s} 50%, #050811 100%)`,t.style.boxShadow=`0 0 25px ${s}`),e&&(e.style.background=`radial-gradient(circle, ${s} 0%, transparent 70%)`),n&&i&&(n.textContent=`${i.name.toUpperCase()} (${this.equippedTrail.replace("_"," ").toUpperCase()})`)}show(){this.element&&(this.element.style.display="flex")}hide(){this.element&&(this.element.style.display="none")}destroy(){this.element&&this.element.parentNode&&this.element.parentNode.removeChild(this.element)}}class v_{constructor(t={}){ln(),this.container=t.container||document.body,this.isMobile=!1,this.scaleFactor=1,this.element=null,this.init()}init(){this.checkDevice(),this.element=document.createElement("div"),this.element.id="sl-orientation-overlay",this.element.style.cssText=`
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            background: rgba(5, 8, 17, 0.96);
            z-index: 999;
            display: none;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            text-align: center;
            padding: 30px;
            box-sizing: border-box;
        `,this.element.innerHTML=`
            <div style="font-size: 3rem; margin-bottom: 12px; animation: sl-pulse-glow 2s infinite;">📱🔄</div>
            <h2 class="sl-font-display" style="font-size: 1.5rem; color: #00e5ff; margin: 0;">ROTATE TO LANDSCAPE</h2>
            <p style="font-size: 0.85rem; color: #88aacc; margin-top: 8px; max-width: 320px;">
                STRIKE LORDS 3D Arena is optimized for landscape mode. Rotate your device for the best slingshot experience!
            </p>
        `,this.container.appendChild(this.element),window.addEventListener("resize",()=>this.onResize()),window.addEventListener("orientationchange",()=>this.onResize()),this.onResize()}checkDevice(){this.isMobile="ontouchstart"in window||navigator.maxTouchPoints>0||window.innerWidth<=768,this.isMobile&&document.body.classList.add("sl-mobile-device")}onResize(){const t=window.innerWidth,e=window.innerHeight;this.isMobile&&e>t?this.element.style.display="flex":this.element.style.display="none",t<600?this.scaleFactor=.8:t<900?this.scaleFactor=.9:this.scaleFactor=1,document.documentElement&&document.documentElement.style&&typeof document.documentElement.style.setProperty=="function"&&document.documentElement.style.setProperty("--sl-scale-factor",`${this.scaleFactor}`)}destroy(){this.element&&this.element.parentNode&&this.element.parentNode.removeChild(this.element)}}class y_{constructor(t={}){this.container=t.container||document.body,this.responsive=new v_({container:this.container}),this.hud=new a_({container:this.container}),this.slingshot=new l_({container:this.container}),this.lootWheel=new c_({container:this.container}),this.podium=new h_({container:this.container}),this.baseSelector=new d_({container:this.container}),this.emoteWheel=new u_({container:this.container}),this.mainMenu=new f_({container:this.container}),this.lobby=new p_({container:this.container}),this.matchVoting=new m_({container:this.container}),this.cosmetics=new g_({container:this.container}),this.mainMenu.onOpenBases=()=>this.baseSelector.show(),this.mainMenu.onOpenCosmetics=()=>this.cosmetics.show(),this.podium.onMenuReturn=()=>{this.podium.hide(),this.showMainMenu()},this.showMainMenu()}showMainMenu(){this.hideAll(),this.mainMenu.show()}showLobby(){this.hideAll(),this.lobby.show()}startMatch(){this.hideAll(),this.hud.show(),this.slingshot.setVisible(!1),this.emoteWheel.show()}showPostMatch(t,e,n){this.hideAll(),this.matchVoting.show(null,()=>{this.lootWheel.show(),this.lootWheel.onSpinComplete=()=>{setTimeout(()=>{this.lootWheel.hide(),this.podium.show(t,e,n)},1500)}})}hideAll(){this.hud.hide(),this.slingshot.setVisible(!1),this.lootWheel.hide(),this.podium.hide(),this.baseSelector.hide(),this.emoteWheel.hide(),this.mainMenu.hide(),this.lobby.hide(),this.matchVoting.hide(),this.cosmetics.hide()}destroy(){this.responsive.destroy(),this.hud.destroy(),this.slingshot.destroy(),this.lootWheel.destroy(),this.podium.destroy(),this.baseSelector.destroy(),this.emoteWheel.destroy(),this.mainMenu.destroy(),this.lobby.destroy(),this.matchVoting.destroy(),this.cosmetics.destroy()}}class x_{constructor(t=document.body){this.container=t,this.currentStep=0,this.steps=[{title:"1. Slingshot Aiming",content:"Drag back to aim. The trajectory line shows your path for 1.5s. Release to shoot!",highlight:"slingshot-area"},{title:"2. Grid Building",content:"You must sink the ball twice to validate your base. Drag walls, ramps, and traps onto the 10x10 grid.",highlight:"grid-area"},{title:"3. Spirit Traps",content:"Defenders get 1 invisible trap. Place it wisely to block incoming shots during raids!",highlight:"spirit-trap-btn"}],this.modal=null,this.overlay=null}start(){localStorage.getItem("raidball_tutorial_completed")!=="true"&&(this.createOverlay(),this.renderStep())}createOverlay(){this.overlay=document.createElement("div"),this.overlay.className="tutorial-overlay",this.overlay.style.cssText=`
            position: fixed;
            top: 0; left: 0; width: 100vw; height: 100vh;
            background: rgba(0, 0, 0, 0.4);
            z-index: 9999;
            pointer-events: none;
            display: flex;
            justify-content: center;
            align-items: center;
            backdrop-filter: blur(6px);
        `,this.modal=document.createElement("div"),this.modal.className="tutorial-modal",this.modal.style.cssText=`
            background: rgba(10, 15, 30, 0.85);
            border: 1px solid rgba(0, 229, 255, 0.4);
            box-shadow: 0 0 20px rgba(0, 229, 255, 0.2);
            border-radius: 12px;
            padding: 24px;
            width: 320px;
            color: #fff;
            font-family: 'Inter', sans-serif;
            pointer-events: auto;
            text-align: center;
            transition: transform 0.2s ease, opacity 0.2s ease;
        `,this.overlay.appendChild(this.modal),this.container.appendChild(this.overlay)}renderStep(){if(this.currentStep>=this.steps.length){this.finish();return}const t=this.steps[this.currentStep];this.modal.innerHTML=`
            <h3 style="margin-top: 0; color: #00e5ff; font-size: 1.2rem; text-transform: uppercase; letter-spacing: 1px;">${t.title}</h3>
            <p style="font-size: 0.95rem; line-height: 1.5; color: #ccc;">${t.content}</p>
            <div style="margin-top: 20px; display: flex; justify-content: space-between; align-items: center;">
                <span style="font-size: 0.8rem; color: #777;">Step ${this.currentStep+1} of ${this.steps.length}</span>
                <button id="tutorial-next-btn" style="
                    background: #00e5ff;
                    color: #000;
                    border: none;
                    padding: 8px 16px;
                    border-radius: 4px;
                    font-weight: bold;
                    cursor: pointer;
                    text-transform: uppercase;
                    transition: background 0.2s;
                ">${this.currentStep===this.steps.length-1?"Start Game":"Next"}</button>
            </div>
        `;const e=this.modal.querySelector("#tutorial-next-btn");e.addEventListener("mouseenter",()=>e.style.background="#00ffff"),e.addEventListener("mouseleave",()=>e.style.background="#00e5ff"),e.addEventListener("click",()=>{this.currentStep++,this.renderStep()})}finish(){localStorage.setItem("raidball_tutorial_completed","true"),this.overlay&&this.overlay.parentNode&&this.overlay.parentNode.removeChild(this.overlay)}}const yn=Object.create(null);yn.open="0";yn.close="1";yn.ping="2";yn.pong="3";yn.message="4";yn.upgrade="5";yn.noop="6";const Dr=Object.create(null);Object.keys(yn).forEach(r=>{Dr[yn[r]]=r});const Sa={type:"error",data:"parser error"},ad=typeof Blob=="function"||typeof Blob<"u"&&Object.prototype.toString.call(Blob)==="[object BlobConstructor]",ld=typeof ArrayBuffer=="function",cd=r=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(r):r&&r.buffer instanceof ArrayBuffer,qa=({type:r,data:t},e,n)=>ad&&t instanceof Blob?e?n(t):oh(t,n):ld&&(t instanceof ArrayBuffer||cd(t))?e?n(t):oh(new Blob([t]),n):n(yn[r]+(t||"")),oh=(r,t)=>{const e=new FileReader;return e.onload=function(){const n=e.result.split(",")[1];t("b"+(n||""))},e.readAsDataURL(r)};function ah(r){return r instanceof Uint8Array?r:r instanceof ArrayBuffer?new Uint8Array(r):new Uint8Array(r.buffer,r.byteOffset,r.byteLength)}let ea;function __(r,t){if(ad&&r.data instanceof Blob)return r.data.arrayBuffer().then(ah).then(t);if(ld&&(r.data instanceof ArrayBuffer||cd(r.data)))return t(ah(r.data));qa(r,!1,e=>{ea||(ea=new TextEncoder),t(ea.encode(e))})}const lh="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",As=typeof Uint8Array>"u"?[]:new Uint8Array(256);for(let r=0;r<lh.length;r++)As[lh.charCodeAt(r)]=r;const b_=r=>{let t=r.length*.75,e=r.length,n,i=0,s,o,a,l;r[r.length-1]==="="&&(t--,r[r.length-2]==="="&&t--);const c=new ArrayBuffer(t),h=new Uint8Array(c);for(n=0;n<e;n+=4)s=As[r.charCodeAt(n)],o=As[r.charCodeAt(n+1)],a=As[r.charCodeAt(n+2)],l=As[r.charCodeAt(n+3)],h[i++]=s<<2|o>>4,h[i++]=(o&15)<<4|a>>2,h[i++]=(a&3)<<6|l&63;return c},S_=typeof ArrayBuffer=="function",Xa=(r,t)=>{if(typeof r!="string")return{type:"message",data:hd(r,t)};const e=r.charAt(0);return e==="b"?{type:"message",data:M_(r.substring(1),t)}:Dr[e]?r.length>1?{type:Dr[e],data:r.substring(1)}:{type:Dr[e]}:Sa},M_=(r,t)=>{if(S_){const e=b_(r);return hd(e,t)}else return{base64:!0,data:r}},hd=(r,t)=>{switch(t){case"blob":return r instanceof Blob?r:new Blob([r]);case"arraybuffer":default:return r instanceof ArrayBuffer?r:r.buffer}},dd="",w_=(r,t)=>{const e=r.length,n=new Array(e);let i=0;r.forEach((s,o)=>{qa(s,!1,a=>{n[o]=a,++i===e&&t(n.join(dd))})})},E_=(r,t)=>{const e=r.split(dd),n=[];for(let i=0;i<e.length;i++){const s=Xa(e[i],t);if(n.push(s),s.type==="error")break}return n};function T_(){return new TransformStream({transform(r,t){__(r,e=>{const n=e.length;let i;if(n<126)i=new Uint8Array(1),new DataView(i.buffer).setUint8(0,n);else if(n<65536){i=new Uint8Array(3);const s=new DataView(i.buffer);s.setUint8(0,126),s.setUint16(1,n)}else{i=new Uint8Array(9);const s=new DataView(i.buffer);s.setUint8(0,127),s.setBigUint64(1,BigInt(n))}r.data&&typeof r.data!="string"&&(i[0]|=128),t.enqueue(i),t.enqueue(e)})}})}let na;function Rr(r){return r.reduce((t,e)=>t+e.length,0)}function Pr(r,t){if(r[0].length===t)return r.shift();const e=new Uint8Array(t);let n=0;for(let i=0;i<t;i++)e[i]=r[0][n++],n===r[0].length&&(r.shift(),n=0);return r.length&&n<r[0].length&&(r[0]=r[0].slice(n)),e}function A_(r,t){na||(na=new TextDecoder);const e=[];let n=0,i=-1,s=!1;return new TransformStream({transform(o,a){for(e.push(o);;){if(n===0){if(Rr(e)<1)break;const l=Pr(e,1);s=(l[0]&128)===128,i=l[0]&127,i<126?n=3:i===126?n=1:n=2}else if(n===1){if(Rr(e)<2)break;const l=Pr(e,2);i=new DataView(l.buffer,l.byteOffset,l.length).getUint16(0),n=3}else if(n===2){if(Rr(e)<8)break;const l=Pr(e,8),c=new DataView(l.buffer,l.byteOffset,l.length),h=c.getUint32(0);if(h>Math.pow(2,21)-1){a.enqueue(Sa);break}i=h*Math.pow(2,32)+c.getUint32(4),n=3}else{if(Rr(e)<i)break;const l=Pr(e,i);a.enqueue(Xa(s?l:na.decode(l),t)),n=0}if(i===0||i>r){a.enqueue(Sa);break}}}})}const ud=4;function ye(r){if(r)return C_(r)}function C_(r){for(var t in ye.prototype)r[t]=ye.prototype[t];return r}ye.prototype.on=ye.prototype.addEventListener=function(r,t){return this._callbacks=this._callbacks||{},(this._callbacks["$"+r]=this._callbacks["$"+r]||[]).push(t),this};ye.prototype.once=function(r,t){function e(){this.off(r,e),t.apply(this,arguments)}return e.fn=t,this.on(r,e),this};ye.prototype.off=ye.prototype.removeListener=ye.prototype.removeAllListeners=ye.prototype.removeEventListener=function(r,t){if(this._callbacks=this._callbacks||{},arguments.length==0)return this._callbacks={},this;var e=this._callbacks["$"+r];if(!e)return this;if(arguments.length==1)return delete this._callbacks["$"+r],this;for(var n,i=0;i<e.length;i++)if(n=e[i],n===t||n.fn===t){e.splice(i,1);break}return e.length===0&&delete this._callbacks["$"+r],this};ye.prototype.emit=function(r){this._callbacks=this._callbacks||{};for(var t=new Array(arguments.length-1),e=this._callbacks["$"+r],n=1;n<arguments.length;n++)t[n-1]=arguments[n];if(e){e=e.slice(0);for(var n=0,i=e.length;n<i;++n)e[n].apply(this,t)}return this};ye.prototype.emitReserved=ye.prototype.emit;ye.prototype.listeners=function(r){return this._callbacks=this._callbacks||{},this._callbacks["$"+r]||[]};ye.prototype.hasListeners=function(r){return!!this.listeners(r).length};const no=typeof Promise=="function"&&typeof Promise.resolve=="function"?t=>Promise.resolve().then(t):(t,e)=>e(t,0),Je=typeof self<"u"?self:typeof window<"u"?window:Function("return this")(),R_="arraybuffer";function fd(r,...t){return t.reduce((e,n)=>(r.hasOwnProperty(n)&&(e[n]=r[n]),e),{})}const P_=Je.setTimeout,L_=Je.clearTimeout;function io(r,t){t.useNativeTimers?(r.setTimeoutFn=P_.bind(Je),r.clearTimeoutFn=L_.bind(Je)):(r.setTimeoutFn=Je.setTimeout.bind(Je),r.clearTimeoutFn=Je.clearTimeout.bind(Je))}const I_=1.33;function D_(r){return typeof r=="string"?N_(r):Math.ceil((r.byteLength||r.size)*I_)}function N_(r){let t=0,e=0;for(let n=0,i=r.length;n<i;n++)t=r.charCodeAt(n),t<128?e+=1:t<2048?e+=2:t<55296||t>=57344?e+=3:(n++,e+=4);return e}function pd(){return Date.now().toString(36).substring(3)+Math.random().toString(36).substring(2,5)}function U_(r){let t="";for(let e in r)r.hasOwnProperty(e)&&(t.length&&(t+="&"),t+=encodeURIComponent(e)+"="+encodeURIComponent(r[e]));return t}function O_(r){let t={},e=r.split("&");for(let n=0,i=e.length;n<i;n++){let s=e[n].split("=");t[decodeURIComponent(s[0])]=decodeURIComponent(s[1])}return t}class F_ extends Error{constructor(t,e,n){super(t),this.description=e,this.context=n,this.type="TransportError"}}class $a extends ye{constructor(t){super(),this.writable=!1,io(this,t),this.opts=t,this.query=t.query,this.socket=t.socket,this.supportsBinary=!t.forceBase64}onError(t,e,n){return super.emitReserved("error",new F_(t,e,n)),this}open(){return this.readyState="opening",this.doOpen(),this}close(){return(this.readyState==="opening"||this.readyState==="open")&&(this.doClose(),this.onClose()),this}send(t){this.readyState==="open"&&this.write(t)}onOpen(){this.readyState="open",this.writable=!0,super.emitReserved("open")}onData(t){const e=Xa(t,this.socket.binaryType);this.onPacket(e)}onPacket(t){super.emitReserved("packet",t)}onClose(t){this.readyState="closed",super.emitReserved("close",t)}pause(t){}createUri(t,e={}){return t+"://"+this._hostname()+this._port()+this.opts.path+this._query(e)}_hostname(){const t=this.opts.hostname;return t.indexOf(":")===-1?t:"["+t+"]"}_port(){return this.opts.port&&(this.opts.secure&&Number(this.opts.port)!==443||!this.opts.secure&&Number(this.opts.port)!==80)?":"+this.opts.port:""}_query(t){const e=U_(t);return e.length?"?"+e:""}}class B_ extends $a{constructor(){super(...arguments),this._polling=!1}get name(){return"polling"}doOpen(){this._poll()}pause(t){this.readyState="pausing";const e=()=>{this.readyState="paused",t()};if(this._polling||!this.writable){let n=0;this._polling&&(n++,this.once("pollComplete",function(){--n||e()})),this.writable||(n++,this.once("drain",function(){--n||e()}))}else e()}_poll(){this._polling=!0,this.doPoll(),this.emitReserved("poll")}onData(t){const e=n=>{if(this.readyState==="opening"&&n.type==="open"&&this.onOpen(),n.type==="close")return this.onClose({description:"transport closed by the server"}),!1;this.onPacket(n)};E_(t,this.socket.binaryType).forEach(e),this.readyState!=="closed"&&(this._polling=!1,this.emitReserved("pollComplete"),this.readyState==="open"&&this._poll())}doClose(){const t=()=>{this.write([{type:"close"}])};this.readyState==="open"?t():this.once("open",t)}write(t){this.writable=!1,w_(t,e=>{this.doWrite(e,()=>{this.writable=!0,this.emitReserved("drain")})})}uri(){const t=this.opts.secure?"https":"http",e=this.query||{};return this.opts.timestampRequests!==!1&&(e[this.opts.timestampParam]=pd()),!this.supportsBinary&&!e.sid&&(e.b64=1),this.createUri(t,e)}}let md=!1;try{md=typeof XMLHttpRequest<"u"&&"withCredentials"in new XMLHttpRequest}catch{}const z_=md;function k_(){}class G_ extends B_{constructor(t){if(super(t),typeof location<"u"){const e=location.protocol==="https:";let n=location.port;n||(n=e?"443":"80"),this.xd=typeof location<"u"&&t.hostname!==location.hostname||n!==t.port}}doWrite(t,e){const n=this.request({method:"POST",data:t});n.on("success",e),n.on("error",(i,s)=>{this.onError("xhr post error",i,s)})}doPoll(){const t=this.request();t.on("data",this.onData.bind(this)),t.on("error",(e,n)=>{this.onError("xhr poll error",e,n)}),this.pollXhr=t}}class vn extends ye{constructor(t,e,n){super(),this.createRequest=t,io(this,n),this._opts=n,this._method=n.method||"GET",this._uri=e,this._data=n.data!==void 0?n.data:null,this._create()}_create(){var t;const e=fd(this._opts,"agent","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","autoUnref");e.xdomain=!!this._opts.xd;const n=this._xhr=this.createRequest(e);try{n.open(this._method,this._uri,!0);try{if(this._opts.extraHeaders){n.setDisableHeaderCheck&&n.setDisableHeaderCheck(!0);for(let i in this._opts.extraHeaders)this._opts.extraHeaders.hasOwnProperty(i)&&n.setRequestHeader(i,this._opts.extraHeaders[i])}}catch{}if(this._method==="POST")try{n.setRequestHeader("Content-type","text/plain;charset=UTF-8")}catch{}try{n.setRequestHeader("Accept","*/*")}catch{}(t=this._opts.cookieJar)===null||t===void 0||t.addCookies(n),"withCredentials"in n&&(n.withCredentials=this._opts.withCredentials),this._opts.requestTimeout&&(n.timeout=this._opts.requestTimeout),n.onreadystatechange=()=>{var i;n.readyState===3&&((i=this._opts.cookieJar)===null||i===void 0||i.parseCookies(n.getResponseHeader("set-cookie"))),n.readyState===4&&(n.status===200||n.status===1223?this._onLoad():this.setTimeoutFn(()=>{this._onError(typeof n.status=="number"?n.status:0)},0))},n.send(this._data)}catch(i){this.setTimeoutFn(()=>{this._onError(i)},0);return}typeof document<"u"&&(this._index=vn.requestsCount++,vn.requests[this._index]=this)}_onError(t){this.emitReserved("error",t,this._xhr),this._cleanup(!0)}_cleanup(t){if(!(typeof this._xhr>"u"||this._xhr===null)){if(this._xhr.onreadystatechange=k_,t)try{this._xhr.abort()}catch{}typeof document<"u"&&delete vn.requests[this._index],this._xhr=null}}_onLoad(){const t=this._xhr.responseText;t!==null&&(this.emitReserved("data",t),this.emitReserved("success"),this._cleanup())}abort(){this._cleanup()}}vn.requestsCount=0;vn.requests={};if(typeof document<"u"){if(typeof attachEvent=="function")attachEvent("onunload",ch);else if(typeof addEventListener=="function"){const r="onpagehide"in Je?"pagehide":"unload";addEventListener(r,ch,!1)}}function ch(){for(let r in vn.requests)vn.requests.hasOwnProperty(r)&&vn.requests[r].abort()}const V_=function(){const r=gd({xdomain:!1});return r&&r.responseType!==null}();class H_ extends G_{constructor(t){super(t);const e=t&&t.forceBase64;this.supportsBinary=V_&&!e}request(t={}){return Object.assign(t,{xd:this.xd},this.opts),new vn(gd,this.uri(),t)}}function gd(r){const t=r.xdomain;try{if(typeof XMLHttpRequest<"u"&&(!t||z_))return new XMLHttpRequest}catch{}if(!t)try{return new Je[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP")}catch{}}const vd=typeof navigator<"u"&&typeof navigator.product=="string"&&navigator.product.toLowerCase()==="reactnative";class W_ extends $a{get name(){return"websocket"}doOpen(){const t=this.uri(),e=this.opts.protocols,n=vd?{}:fd(this.opts,"agent","perMessageDeflate","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","localAddress","protocolVersion","origin","maxPayload","family","checkServerIdentity");this.opts.extraHeaders&&(n.headers=this.opts.extraHeaders);try{this.ws=this.createSocket(t,e,n)}catch(i){return this.emitReserved("error",i)}this.ws.binaryType=this.socket.binaryType,this.addEventListeners()}addEventListeners(){this.ws.onopen=()=>{this.opts.autoUnref&&this.ws._socket.unref(),this.onOpen()},this.ws.onclose=t=>this.onClose({description:"websocket connection closed",context:t}),this.ws.onmessage=t=>this.onData(t.data),this.ws.onerror=t=>this.onError("websocket error",t)}write(t){this.writable=!1;for(let e=0;e<t.length;e++){const n=t[e],i=e===t.length-1;qa(n,this.supportsBinary,s=>{try{this.doWrite(n,s)}catch{}i&&no(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){typeof this.ws<"u"&&(this.ws.onerror=()=>{},this.ws.close(),this.ws=null)}uri(){const t=this.opts.secure?"wss":"ws",e=this.query||{};return this.opts.timestampRequests&&(e[this.opts.timestampParam]=pd()),this.supportsBinary||(e.b64=1),this.createUri(t,e)}}const ia=Je.WebSocket||Je.MozWebSocket;class q_ extends W_{createSocket(t,e,n){return vd?new ia(t,e,n):e?new ia(t,e):new ia(t)}doWrite(t,e){this.ws.send(e)}}class X_ extends $a{get name(){return"webtransport"}doOpen(){try{this._transport=new WebTransport(this.createUri("https"),this.opts.transportOptions[this.name])}catch(t){return this.emitReserved("error",t)}this._transport.closed.then(()=>{this.onClose()}).catch(t=>{this.onError("webtransport error",t)}),this._transport.ready.then(()=>{this._transport.createBidirectionalStream().then(t=>{const e=A_(Number.MAX_SAFE_INTEGER,this.socket.binaryType),n=t.readable.pipeThrough(e).getReader(),i=T_();i.readable.pipeTo(t.writable),this._writer=i.writable.getWriter();const s=()=>{n.read().then(({done:a,value:l})=>{a||(this.onPacket(l),s())}).catch(a=>{})};s();const o={type:"open"};this.query.sid&&(o.data=`{"sid":"${this.query.sid}"}`),this._writer.write(o).then(()=>this.onOpen())})})}write(t){this.writable=!1;for(let e=0;e<t.length;e++){const n=t[e],i=e===t.length-1;this._writer.write(n).then(()=>{i&&no(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){var t;(t=this._transport)===null||t===void 0||t.close()}}const $_={websocket:q_,webtransport:X_,polling:H_},Y_=/^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/,j_=["source","protocol","authority","userInfo","user","password","host","port","relative","path","directory","file","query","anchor"];function Ma(r){if(r.length>8e3)throw"URI too long";const t=r,e=r.indexOf("["),n=r.indexOf("]");e!=-1&&n!=-1&&(r=r.substring(0,e)+r.substring(e,n).replace(/:/g,";")+r.substring(n,r.length));let i=Y_.exec(r||""),s={},o=14;for(;o--;)s[j_[o]]=i[o]||"";return e!=-1&&n!=-1&&(s.source=t,s.host=s.host.substring(1,s.host.length-1).replace(/;/g,":"),s.authority=s.authority.replace("[","").replace("]","").replace(/;/g,":"),s.ipv6uri=!0),s.pathNames=K_(s,s.path),s.queryKey=Z_(s,s.query),s}function K_(r,t){const e=/\/{2,9}/g,n=t.replace(e,"/").split("/");return(t.slice(0,1)=="/"||t.length===0)&&n.splice(0,1),t.slice(-1)=="/"&&n.splice(n.length-1,1),n}function Z_(r,t){const e={};return t.replace(/(?:^|&)([^&=]*)=?([^&]*)/g,function(n,i,s){i&&(e[i]=s)}),e}const wa=typeof addEventListener=="function"&&typeof removeEventListener=="function",Nr=[];wa&&addEventListener("offline",()=>{Nr.forEach(r=>r())},!1);class jn extends ye{constructor(t,e){if(super(),this.binaryType=R_,this.writeBuffer=[],this._prevBufferLen=0,this._pingInterval=-1,this._pingTimeout=-1,this._maxPayload=-1,this._pingTimeoutTime=1/0,t&&typeof t=="object"&&(e=t,t=null),t){const n=Ma(t);e.hostname=n.host,e.secure=n.protocol==="https"||n.protocol==="wss",e.port=n.port,n.query&&(e.query=n.query)}else e.host&&(e.hostname=Ma(e.host).host);io(this,e),this.secure=e.secure!=null?e.secure:typeof location<"u"&&location.protocol==="https:",e.hostname&&!e.port&&(e.port=this.secure?"443":"80"),this.hostname=e.hostname||(typeof location<"u"?location.hostname:"localhost"),this.port=e.port||(typeof location<"u"&&location.port?location.port:this.secure?"443":"80"),this.transports=[],this._transportsByName={},e.transports.forEach(n=>{const i=n.prototype.name;this.transports.push(i),this._transportsByName[i]=n}),this.opts=Object.assign({path:"/engine.io",agent:!1,withCredentials:!1,upgrade:!0,timestampParam:"t",rememberUpgrade:!1,addTrailingSlash:!0,rejectUnauthorized:!0,perMessageDeflate:{threshold:1024},transportOptions:{},closeOnBeforeunload:!1},e),this.opts.path=this.opts.path.replace(/\/$/,"")+(this.opts.addTrailingSlash?"/":""),typeof this.opts.query=="string"&&(this.opts.query=O_(this.opts.query)),wa&&(this.opts.closeOnBeforeunload&&(this._beforeunloadEventListener=()=>{this.transport&&(this.transport.removeAllListeners(),this.transport.close())},addEventListener("beforeunload",this._beforeunloadEventListener,!1)),this.hostname!=="localhost"&&(this._offlineEventListener=()=>{this._onClose("transport close",{description:"network connection lost"})},Nr.push(this._offlineEventListener))),this.opts.withCredentials&&(this._cookieJar=void 0),this._open()}createTransport(t){const e=Object.assign({},this.opts.query);e.EIO=ud,e.transport=t,this.id&&(e.sid=this.id);const n=Object.assign({},this.opts,{query:e,socket:this,hostname:this.hostname,secure:this.secure,port:this.port},this.opts.transportOptions[t]);return new this._transportsByName[t](n)}_open(){if(this.transports.length===0){this.setTimeoutFn(()=>{this.emitReserved("error","No transports available")},0);return}const t=this.opts.rememberUpgrade&&jn.priorWebsocketSuccess&&this.transports.indexOf("websocket")!==-1?"websocket":this.transports[0];this.readyState="opening";const e=this.createTransport(t);e.open(),this.setTransport(e)}setTransport(t){this.transport&&this.transport.removeAllListeners(),this.transport=t,t.on("drain",this._onDrain.bind(this)).on("packet",this._onPacket.bind(this)).on("error",this._onError.bind(this)).on("close",e=>this._onClose("transport close",e))}onOpen(){this.readyState="open",jn.priorWebsocketSuccess=this.transport.name==="websocket",this.emitReserved("open"),this.flush()}_onPacket(t){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing")switch(this.emitReserved("packet",t),this.emitReserved("heartbeat"),t.type){case"open":this.onHandshake(JSON.parse(t.data));break;case"ping":this._sendPacket("pong"),this.emitReserved("ping"),this.emitReserved("pong"),this._resetPingTimeout();break;case"error":const e=new Error("server error");e.code=t.data,this._onError(e);break;case"message":this.emitReserved("data",t.data),this.emitReserved("message",t.data);break}}onHandshake(t){this.emitReserved("handshake",t),this.id=t.sid,this.transport.query.sid=t.sid,this._pingInterval=t.pingInterval,this._pingTimeout=t.pingTimeout,this._maxPayload=t.maxPayload,this.onOpen(),this.readyState!=="closed"&&this._resetPingTimeout()}_resetPingTimeout(){this.clearTimeoutFn(this._pingTimeoutTimer);const t=this._pingInterval+this._pingTimeout;this._pingTimeoutTime=Date.now()+t,this._pingTimeoutTimer=this.setTimeoutFn(()=>{this._onClose("ping timeout")},t),this.opts.autoUnref&&this._pingTimeoutTimer.unref()}_onDrain(){this.writeBuffer.splice(0,this._prevBufferLen),this._prevBufferLen=0,this.writeBuffer.length===0?this.emitReserved("drain"):this.flush()}flush(){if(this.readyState!=="closed"&&this.transport.writable&&!this.upgrading&&this.writeBuffer.length){const t=this._getWritablePackets();this.transport.send(t),this._prevBufferLen=t.length,this.emitReserved("flush")}}_getWritablePackets(){if(!(this._maxPayload&&this.transport.name==="polling"&&this.writeBuffer.length>1))return this.writeBuffer;let e=1;for(let n=0;n<this.writeBuffer.length;n++){const i=this.writeBuffer[n].data;if(i&&(e+=D_(i)),n>0&&e>this._maxPayload)return this.writeBuffer.slice(0,n);e+=2}return this.writeBuffer}_hasPingExpired(){if(!this._pingTimeoutTime)return!0;const t=Date.now()>this._pingTimeoutTime;return t&&(this._pingTimeoutTime=0,no(()=>{this._onClose("ping timeout")},this.setTimeoutFn)),t}write(t,e,n){return this._sendPacket("message",t,e,n),this}send(t,e,n){return this._sendPacket("message",t,e,n),this}_sendPacket(t,e,n,i){if(typeof e=="function"&&(i=e,e=void 0),typeof n=="function"&&(i=n,n=null),this.readyState==="closing"||this.readyState==="closed")return;n=n||{},n.compress=n.compress!==!1;const s={type:t,data:e,options:n};this.emitReserved("packetCreate",s),this.writeBuffer.push(s),i&&this.once("flush",i),this.flush()}close(){const t=()=>{this._onClose("forced close"),this.transport.close()},e=()=>{this.off("upgrade",e),this.off("upgradeError",e),t()},n=()=>{this.once("upgrade",e),this.once("upgradeError",e)};return(this.readyState==="opening"||this.readyState==="open")&&(this.readyState="closing",this.writeBuffer.length?this.once("drain",()=>{this.upgrading?n():t()}):this.upgrading?n():t()),this}_onError(t){if(jn.priorWebsocketSuccess=!1,this.opts.tryAllTransports&&this.transports.length>1&&this.readyState==="opening")return this.transports.shift(),this._open();this.emitReserved("error",t),this._onClose("transport error",t)}_onClose(t,e){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing"){if(this.clearTimeoutFn(this._pingTimeoutTimer),this.transport.removeAllListeners("close"),this.transport.close(),this.transport.removeAllListeners(),wa&&(this._beforeunloadEventListener&&removeEventListener("beforeunload",this._beforeunloadEventListener,!1),this._offlineEventListener)){const n=Nr.indexOf(this._offlineEventListener);n!==-1&&Nr.splice(n,1)}this.readyState="closed",this.id=null,this.emitReserved("close",t,e),this.writeBuffer=[],this._prevBufferLen=0}}}jn.protocol=ud;class J_ extends jn{constructor(){super(...arguments),this._upgrades=[]}onOpen(){if(super.onOpen(),this.readyState==="open"&&this.opts.upgrade)for(let t=0;t<this._upgrades.length;t++)this._probe(this._upgrades[t])}_probe(t){let e=this.createTransport(t),n=!1;jn.priorWebsocketSuccess=!1;const i=()=>{n||(e.send([{type:"ping",data:"probe"}]),e.once("packet",u=>{if(!n)if(u.type==="pong"&&u.data==="probe"){if(this.upgrading=!0,this.emitReserved("upgrading",e),!e)return;jn.priorWebsocketSuccess=e.name==="websocket",this.transport.pause(()=>{n||this.readyState!=="closed"&&(h(),this.setTransport(e),e.send([{type:"upgrade"}]),this.emitReserved("upgrade",e),e=null,this.upgrading=!1,this.flush())})}else{const d=new Error("probe error");d.transport=e.name,this.emitReserved("upgradeError",d)}}))};function s(){n||(n=!0,h(),e.close(),e=null)}const o=u=>{const d=new Error("probe error: "+u);d.transport=e.name,s(),this.emitReserved("upgradeError",d)};function a(){o("transport closed")}function l(){o("socket closed")}function c(u){e&&u.name!==e.name&&s()}const h=()=>{e.removeListener("open",i),e.removeListener("error",o),e.removeListener("close",a),this.off("close",l),this.off("upgrading",c)};e.once("open",i),e.once("error",o),e.once("close",a),this.once("close",l),this.once("upgrading",c),this._upgrades.indexOf("webtransport")!==-1&&t!=="webtransport"?this.setTimeoutFn(()=>{n||e.open()},200):e.open()}onHandshake(t){this._upgrades=this._filterUpgrades(t.upgrades),super.onHandshake(t)}_filterUpgrades(t){const e=[];for(let n=0;n<t.length;n++)~this.transports.indexOf(t[n])&&e.push(t[n]);return e}}let Q_=class extends J_{constructor(t,e={}){const n=typeof t=="object",i=n?{...t}:{...e};(!i.transports||i.transports&&typeof i.transports[0]=="string")&&(i.transports=(i.transports||["polling","websocket","webtransport"]).map(s=>$_[s]).filter(s=>!!s)),super(n?i:t,i)}};function tb(r,t="",e){let n=r;e=e||typeof location<"u"&&location,r==null&&(r=e.protocol+"//"+e.host),typeof r=="string"&&(r.charAt(0)==="/"&&(r.charAt(1)==="/"?r=e.protocol+r:r=e.host+r),/^(https?|wss?):\/\//.test(r)||(typeof e<"u"?r=e.protocol+"//"+r:r="https://"+r),n=Ma(r)),n.port||(/^(http|ws)$/.test(n.protocol)?n.port="80":/^(http|ws)s$/.test(n.protocol)&&(n.port="443")),n.path=n.path||"/";const s=n.host.indexOf(":")!==-1?"["+n.host+"]":n.host;return n.id=n.protocol+"://"+s+":"+n.port+t,n.href=n.protocol+"://"+s+(e&&e.port===n.port?"":":"+n.port),n}const eb=typeof ArrayBuffer=="function",nb=r=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(r):r.buffer instanceof ArrayBuffer,yd=Object.prototype.toString,ib=typeof Blob=="function"||typeof Blob<"u"&&yd.call(Blob)==="[object BlobConstructor]",sb=typeof File=="function"||typeof File<"u"&&yd.call(File)==="[object FileConstructor]";function Ya(r){return eb&&(r instanceof ArrayBuffer||nb(r))||ib&&r instanceof Blob||sb&&r instanceof File}function Ur(r,t){if(!r||typeof r!="object")return!1;if(Array.isArray(r)){for(let e=0,n=r.length;e<n;e++)if(Ur(r[e]))return!0;return!1}if(Ya(r))return!0;if(r.toJSON&&typeof r.toJSON=="function"&&arguments.length===1)return Ur(r.toJSON(),!0);for(const e in r)if(Object.prototype.hasOwnProperty.call(r,e)&&Ur(r[e]))return!0;return!1}function rb(r){const t=[],e=r.data,n=r;return n.data=Or(e,t),n.attachments=t.length,{packet:n,buffers:t}}function Or(r,t,e){if(!r)return r;if(Ya(r)){const n={_placeholder:!0,num:t.length};return t.push(r),n}else if(Array.isArray(r)){const n=new Array(r.length);for(let i=0;i<r.length;i++)n[i]=Or(r[i],t);return n}else if(typeof r=="object"&&!(r instanceof Date)){if(r.toJSON&&typeof r.toJSON=="function"&&!e)return Or(r.toJSON(),t,!0);const n={};for(const i in r)Object.prototype.hasOwnProperty.call(r,i)&&(n[i]=Or(r[i],t));return n}return r}function ob(r,t){return r.data=Ea(r.data,t),delete r.attachments,r}function Ea(r,t){if(!r)return r;if(r&&r._placeholder===!0){if(typeof r.num=="number"&&r.num>=0&&r.num<t.length)return t[r.num];throw new Error("illegal attachments")}else if(Array.isArray(r))for(let e=0;e<r.length;e++)r[e]=Ea(r[e],t);else if(typeof r=="object")for(const e in r)Object.prototype.hasOwnProperty.call(r,e)&&(r[e]=Ea(r[e],t));return r}const ab=["connect","connect_error","disconnect","disconnecting","newListener","removeListener"];var Kt;(function(r){r[r.CONNECT=0]="CONNECT",r[r.DISCONNECT=1]="DISCONNECT",r[r.EVENT=2]="EVENT",r[r.ACK=3]="ACK",r[r.CONNECT_ERROR=4]="CONNECT_ERROR",r[r.BINARY_EVENT=5]="BINARY_EVENT",r[r.BINARY_ACK=6]="BINARY_ACK"})(Kt||(Kt={}));class lb{constructor(t){this.replacer=t}encode(t){return(t.type===Kt.EVENT||t.type===Kt.ACK)&&Ur(t)?this.encodeAsBinary({type:t.type===Kt.EVENT?Kt.BINARY_EVENT:Kt.BINARY_ACK,nsp:t.nsp,data:t.data,id:t.id}):[this.encodeAsString(t)]}encodeAsString(t){let e=""+t.type;return(t.type===Kt.BINARY_EVENT||t.type===Kt.BINARY_ACK)&&(e+=t.attachments+"-"),t.nsp&&t.nsp!=="/"&&(e+=t.nsp+","),t.id!=null&&(e+=t.id),t.data!=null&&(e+=JSON.stringify(t.data,this.replacer)),e}encodeAsBinary(t){const e=rb(t),n=this.encodeAsString(e.packet),i=e.buffers;return i.unshift(n),i}}class ja extends ye{constructor(t){super(),this.opts=Object.assign({reviver:void 0,maxAttachments:10},typeof t=="function"?{reviver:t}:t)}add(t){let e;if(typeof t=="string"){if(this.reconstructor)throw new Error("got plaintext data when reconstructing a packet");e=this.decodeString(t);const n=e.type===Kt.BINARY_EVENT;n||e.type===Kt.BINARY_ACK?(e.type=n?Kt.EVENT:Kt.ACK,this.reconstructor=new cb(e)):super.emitReserved("decoded",e)}else if(Ya(t)||t.base64)if(this.reconstructor)e=this.reconstructor.takeBinaryData(t),e&&(this.reconstructor=null,super.emitReserved("decoded",e));else throw new Error("got binary data when not reconstructing a packet");else throw new Error("Unknown type: "+t)}decodeString(t){let e=0;const n={type:Number(t.charAt(0))};if(Kt[n.type]===void 0)throw new Error("unknown packet type "+n.type);if(n.type===Kt.BINARY_EVENT||n.type===Kt.BINARY_ACK){const s=e+1;for(;t.charAt(++e)!=="-"&&e!=t.length;);const o=t.substring(s,e);if(o!=Number(o)||t.charAt(e)!=="-")throw new Error("Illegal attachments");const a=Number(o);if(!hb(a)||a<1)throw new Error("Illegal attachments");if(a>this.opts.maxAttachments)throw new Error("too many attachments");n.attachments=a}if(t.charAt(e+1)==="/"){const s=e+1;for(;++e&&!(t.charAt(e)===","||e===t.length););n.nsp=t.substring(s,e)}else n.nsp="/";const i=t.charAt(e+1);if(i!==""&&Number(i)==i){const s=e+1;for(;++e;){const o=t.charAt(e);if(o==null||Number(o)!=o){--e;break}if(e===t.length)break}n.id=Number(t.substring(s,e+1))}if(t.charAt(++e)){const s=this.tryParse(t.substr(e));if(ja.isPayloadValid(n.type,s))n.data=s;else throw new Error("invalid payload")}return n}tryParse(t){try{return JSON.parse(t,this.opts.reviver)}catch{return!1}}static isPayloadValid(t,e){switch(t){case Kt.CONNECT:return hh(e);case Kt.DISCONNECT:return e===void 0;case Kt.CONNECT_ERROR:return typeof e=="string"||hh(e);case Kt.EVENT:case Kt.BINARY_EVENT:return Array.isArray(e)&&(typeof e[0]=="number"||typeof e[0]=="string"&&ab.indexOf(e[0])===-1);case Kt.ACK:case Kt.BINARY_ACK:return Array.isArray(e)}}destroy(){this.reconstructor&&(this.reconstructor.finishedReconstruction(),this.reconstructor=null)}}class cb{constructor(t){this.packet=t,this.buffers=[],this.reconPack=t}takeBinaryData(t){if(this.buffers.push(t),this.buffers.length===this.reconPack.attachments){const e=ob(this.reconPack,this.buffers);return this.finishedReconstruction(),e}return null}finishedReconstruction(){this.reconPack=null,this.buffers=[]}}const hb=Number.isInteger||function(r){return typeof r=="number"&&isFinite(r)&&Math.floor(r)===r};function hh(r){return Object.prototype.toString.call(r)==="[object Object]"}const db=Object.freeze(Object.defineProperty({__proto__:null,Decoder:ja,Encoder:lb,get PacketType(){return Kt}},Symbol.toStringTag,{value:"Module"}));function sn(r,t,e){return r.on(t,e),function(){r.off(t,e)}}const ub=Object.freeze({connect:1,connect_error:1,disconnect:1,disconnecting:1,newListener:1,removeListener:1});class xd extends ye{constructor(t,e,n){super(),this.connected=!1,this.recovered=!1,this.receiveBuffer=[],this.sendBuffer=[],this._queue=[],this._queueSeq=0,this.ids=0,this.acks={},this.flags={},this.io=t,this.nsp=e,n&&n.auth&&(this.auth=n.auth),this._opts=Object.assign({},n),this.io._autoConnect&&this.open()}get disconnected(){return!this.connected}subEvents(){if(this.subs)return;const t=this.io;this.subs=[sn(t,"open",this.onopen.bind(this)),sn(t,"packet",this.onpacket.bind(this)),sn(t,"error",this.onerror.bind(this)),sn(t,"close",this.onclose.bind(this))]}get active(){return!!this.subs}connect(){return this.connected?this:(this.subEvents(),this.io._reconnecting||this.io.open(),this.io._readyState==="open"&&this.onopen(),this)}open(){return this.connect()}send(...t){return t.unshift("message"),this.emit.apply(this,t),this}emit(t,...e){var n,i,s;if(ub.hasOwnProperty(t))throw new Error('"'+t.toString()+'" is a reserved event name');if(e.unshift(t),this._opts.retries&&!this.flags.fromQueue&&!this.flags.volatile)return this._addToQueue(e),this;const o={type:Kt.EVENT,data:e};if(o.options={},o.options.compress=this.flags.compress!==!1,typeof e[e.length-1]=="function"){const h=this.ids++,u=e.pop();this._registerAckCallback(h,u),o.id=h}const a=(i=(n=this.io.engine)===null||n===void 0?void 0:n.transport)===null||i===void 0?void 0:i.writable,l=this.connected&&!(!((s=this.io.engine)===null||s===void 0)&&s._hasPingExpired());return this.flags.volatile&&!a||(l?(this.notifyOutgoingListeners(o),this.packet(o)):this.sendBuffer.push(o)),this.flags={},this}_registerAckCallback(t,e){var n;const i=(n=this.flags.timeout)!==null&&n!==void 0?n:this._opts.ackTimeout;if(i===void 0){this.acks[t]=e;return}const s=this.io.setTimeoutFn(()=>{delete this.acks[t];for(let a=0;a<this.sendBuffer.length;a++)this.sendBuffer[a].id===t&&this.sendBuffer.splice(a,1);e.call(this,new Error("operation has timed out"))},i),o=(...a)=>{this.io.clearTimeoutFn(s),e.apply(this,a)};o.withError=!0,this.acks[t]=o}emitWithAck(t,...e){return new Promise((n,i)=>{const s=(o,a)=>o?i(o):n(a);s.withError=!0,e.push(s),this.emit(t,...e)})}_addToQueue(t){let e;typeof t[t.length-1]=="function"&&(e=t.pop());const n={id:this._queueSeq++,tryCount:0,pending:!1,args:t,flags:Object.assign({fromQueue:!0},this.flags)};t.push((i,...s)=>(this._queue[0],i!==null?n.tryCount>this._opts.retries&&(this._queue.shift(),e&&e(i)):(this._queue.shift(),e&&e(null,...s)),n.pending=!1,this._drainQueue())),this._queue.push(n),this._drainQueue()}_drainQueue(t=!1){if(!this.connected||this._queue.length===0)return;const e=this._queue[0];e.pending&&!t||(e.pending=!0,e.tryCount++,this.flags=e.flags,this.emit.apply(this,e.args))}packet(t){t.nsp=this.nsp,this.io._packet(t)}onopen(){typeof this.auth=="function"?this.auth(t=>{this._sendConnectPacket(t)}):this._sendConnectPacket(this.auth)}_sendConnectPacket(t){this.packet({type:Kt.CONNECT,data:this._pid?Object.assign({pid:this._pid,offset:this._lastOffset},t):t})}onerror(t){this.connected||this.emitReserved("connect_error",t)}onclose(t,e){this.connected=!1,delete this.id,this.emitReserved("disconnect",t,e),this._clearAcks()}_clearAcks(){Object.keys(this.acks).forEach(t=>{if(!this.sendBuffer.some(n=>String(n.id)===t)){const n=this.acks[t];delete this.acks[t],n.withError&&n.call(this,new Error("socket has been disconnected"))}})}onpacket(t){if(t.nsp===this.nsp)switch(t.type){case Kt.CONNECT:t.data&&t.data.sid?this.onconnect(t.data.sid,t.data.pid):this.emitReserved("connect_error",new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));break;case Kt.EVENT:case Kt.BINARY_EVENT:this.onevent(t);break;case Kt.ACK:case Kt.BINARY_ACK:this.onack(t);break;case Kt.DISCONNECT:this.ondisconnect();break;case Kt.CONNECT_ERROR:this.destroy();const n=new Error(t.data.message);n.data=t.data.data,this.emitReserved("connect_error",n);break}}onevent(t){const e=t.data||[];t.id!=null&&e.push(this.ack(t.id)),this.connected?this.emitEvent(e):this.receiveBuffer.push(Object.freeze(e))}emitEvent(t){if(this._anyListeners&&this._anyListeners.length){const e=this._anyListeners.slice();for(const n of e)n.apply(this,t)}super.emit.apply(this,t),this._pid&&t.length&&typeof t[t.length-1]=="string"&&(this._lastOffset=t[t.length-1])}ack(t){const e=this;let n=!1;return function(...i){n||(n=!0,e.packet({type:Kt.ACK,id:t,data:i}))}}onack(t){const e=this.acks[t.id];typeof e=="function"&&(delete this.acks[t.id],e.withError&&t.data.unshift(null),e.apply(this,t.data))}onconnect(t,e){this.id=t,this.recovered=e&&this._pid===e,this._pid=e,this.connected=!0,this.emitBuffered(),this._drainQueue(!0),this.emitReserved("connect")}emitBuffered(){this.receiveBuffer.forEach(t=>this.emitEvent(t)),this.receiveBuffer=[],this.sendBuffer.forEach(t=>{this.notifyOutgoingListeners(t),this.packet(t)}),this.sendBuffer=[]}ondisconnect(){this.destroy(),this.onclose("io server disconnect")}destroy(){this.subs&&(this.subs.forEach(t=>t()),this.subs=void 0),this.io._destroy(this)}disconnect(){return this.connected&&this.packet({type:Kt.DISCONNECT}),this.destroy(),this.connected&&this.onclose("io client disconnect"),this}close(){return this.disconnect()}compress(t){return this.flags.compress=t,this}get volatile(){return this.flags.volatile=!0,this}timeout(t){return this.flags.timeout=t,this}onAny(t){return this._anyListeners=this._anyListeners||[],this._anyListeners.push(t),this}prependAny(t){return this._anyListeners=this._anyListeners||[],this._anyListeners.unshift(t),this}offAny(t){if(!this._anyListeners)return this;if(t){const e=this._anyListeners;for(let n=0;n<e.length;n++)if(t===e[n])return e.splice(n,1),this}else this._anyListeners=[];return this}listenersAny(){return this._anyListeners||[]}onAnyOutgoing(t){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.push(t),this}prependAnyOutgoing(t){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.unshift(t),this}offAnyOutgoing(t){if(!this._anyOutgoingListeners)return this;if(t){const e=this._anyOutgoingListeners;for(let n=0;n<e.length;n++)if(t===e[n])return e.splice(n,1),this}else this._anyOutgoingListeners=[];return this}listenersAnyOutgoing(){return this._anyOutgoingListeners||[]}notifyOutgoingListeners(t){if(this._anyOutgoingListeners&&this._anyOutgoingListeners.length){const e=this._anyOutgoingListeners.slice();for(const n of e)n.apply(this,t.data)}}}function as(r){r=r||{},this.ms=r.min||100,this.max=r.max||1e4,this.factor=r.factor||2,this.jitter=r.jitter>0&&r.jitter<=1?r.jitter:0,this.attempts=0}as.prototype.duration=function(){var r=this.ms*Math.pow(this.factor,this.attempts++);if(this.jitter){var t=Math.random(),e=Math.floor(t*this.jitter*r);r=Math.floor(t*10)&1?r+e:r-e}return Math.min(r,this.max)|0};as.prototype.reset=function(){this.attempts=0};as.prototype.setMin=function(r){this.ms=r};as.prototype.setMax=function(r){this.max=r};as.prototype.setJitter=function(r){this.jitter=r};class Ta extends ye{constructor(t,e){var n;super(),this.nsps={},this.subs=[],t&&typeof t=="object"&&(e=t,t=void 0),e=e||{},e.path=e.path||"/socket.io",this.opts=e,io(this,e),this.reconnection(e.reconnection!==!1),this.reconnectionAttempts(e.reconnectionAttempts||1/0),this.reconnectionDelay(e.reconnectionDelay||1e3),this.reconnectionDelayMax(e.reconnectionDelayMax||5e3),this.randomizationFactor((n=e.randomizationFactor)!==null&&n!==void 0?n:.5),this.backoff=new as({min:this.reconnectionDelay(),max:this.reconnectionDelayMax(),jitter:this.randomizationFactor()}),this.timeout(e.timeout==null?2e4:e.timeout),this._readyState="closed",this.uri=t;const i=e.parser||db;this.encoder=new i.Encoder,this.decoder=new i.Decoder,this._autoConnect=e.autoConnect!==!1,this._autoConnect&&this.open()}reconnection(t){return arguments.length?(this._reconnection=!!t,t||(this.skipReconnect=!0),this):this._reconnection}reconnectionAttempts(t){return t===void 0?this._reconnectionAttempts:(this._reconnectionAttempts=t,this)}reconnectionDelay(t){var e;return t===void 0?this._reconnectionDelay:(this._reconnectionDelay=t,(e=this.backoff)===null||e===void 0||e.setMin(t),this)}randomizationFactor(t){var e;return t===void 0?this._randomizationFactor:(this._randomizationFactor=t,(e=this.backoff)===null||e===void 0||e.setJitter(t),this)}reconnectionDelayMax(t){var e;return t===void 0?this._reconnectionDelayMax:(this._reconnectionDelayMax=t,(e=this.backoff)===null||e===void 0||e.setMax(t),this)}timeout(t){return arguments.length?(this._timeout=t,this):this._timeout}maybeReconnectOnOpen(){!this._reconnecting&&this._reconnection&&this.backoff.attempts===0&&this.reconnect()}open(t){if(~this._readyState.indexOf("open"))return this;this.engine=new Q_(this.uri,this.opts);const e=this.engine,n=this;this._readyState="opening",this.skipReconnect=!1;const i=sn(e,"open",function(){n.onopen(),t&&t()}),s=a=>{this.cleanup(),this._readyState="closed",this.emitReserved("error",a),t?t(a):this.maybeReconnectOnOpen()},o=sn(e,"error",s);if(this._timeout!==!1){const a=this._timeout,l=this.setTimeoutFn(()=>{i(),s(new Error("timeout")),e.close()},a);this.opts.autoUnref&&l.unref(),this.subs.push(()=>{this.clearTimeoutFn(l)})}return this.subs.push(i),this.subs.push(o),this}connect(t){return this.open(t)}onopen(){this.cleanup(),this._readyState="open",this.emitReserved("open");const t=this.engine;this.subs.push(sn(t,"ping",this.onping.bind(this)),sn(t,"data",this.ondata.bind(this)),sn(t,"error",this.onerror.bind(this)),sn(t,"close",this.onclose.bind(this)),sn(this.decoder,"decoded",this.ondecoded.bind(this)))}onping(){this.emitReserved("ping")}ondata(t){try{this.decoder.add(t)}catch(e){this.onclose("parse error",e)}}ondecoded(t){no(()=>{this.emitReserved("packet",t)},this.setTimeoutFn)}onerror(t){this.emitReserved("error",t)}socket(t,e){let n=this.nsps[t];return n?this._autoConnect&&!n.active&&n.connect():(n=new xd(this,t,e),this.nsps[t]=n),n}_destroy(t){const e=Object.keys(this.nsps);for(const n of e)if(this.nsps[n].active)return;this._close()}_packet(t){const e=this.encoder.encode(t);for(let n=0;n<e.length;n++)this.engine.write(e[n],t.options)}cleanup(){this.subs.forEach(t=>t()),this.subs.length=0,this.decoder.destroy()}_close(){this.skipReconnect=!0,this._reconnecting=!1,this.onclose("forced close")}disconnect(){return this._close()}onclose(t,e){var n;this.cleanup(),(n=this.engine)===null||n===void 0||n.close(),this.backoff.reset(),this._readyState="closed",this.emitReserved("close",t,e),this._reconnection&&!this.skipReconnect&&this.reconnect()}reconnect(){if(this._reconnecting||this.skipReconnect)return this;const t=this;if(this.backoff.attempts>=this._reconnectionAttempts)this.backoff.reset(),this.emitReserved("reconnect_failed"),this._reconnecting=!1;else{const e=this.backoff.duration();this._reconnecting=!0;const n=this.setTimeoutFn(()=>{t.skipReconnect||(this.emitReserved("reconnect_attempt",t.backoff.attempts),!t.skipReconnect&&t.open(i=>{i?(t._reconnecting=!1,t.reconnect(),this.emitReserved("reconnect_error",i)):t.onreconnect()}))},e);this.opts.autoUnref&&n.unref(),this.subs.push(()=>{this.clearTimeoutFn(n)})}}onreconnect(){const t=this.backoff.attempts;this._reconnecting=!1,this.backoff.reset(),this.emitReserved("reconnect",t)}}const Ms={};function Fr(r,t){typeof r=="object"&&(t=r,r=void 0),t=t||{};const e=tb(r,t.path||"/socket.io"),n=e.source,i=e.id,s=e.path,o=Ms[i]&&s in Ms[i].nsps,a=t.forceNew||t["force new connection"]||t.multiplex===!1||o;let l;return a?l=new Ta(n,t):(Ms[i]||(Ms[i]=new Ta(n,t)),l=Ms[i]),e.query&&!t.query&&(t.query=e.queryKey),l.socket(e.path,t)}Object.assign(Fr,{Manager:Ta,Socket:xd,io:Fr,connect:Fr});const sa={};class fb{constructor(t=null){this.url=t||(sa==null?void 0:sa.VITE_SOCKET_URL)||window.location.origin,this.socket=null,this.handlers=new Map,this.roomId=null,this.connected=!1}connect(){if(this.socket)return this;this.socket=Fr(this.url,{transports:["websocket","polling"],reconnectionAttempts:8}),this.socket.on("connect",()=>{this.connected=!0,this.roomId&&this.joinRoom(this.roomId,this.faction),this._emitLocal("connected")}),this.socket.on("disconnect",()=>{this.connected=!1,this._emitLocal("disconnected")});for(const[t,e]of this.handlers)for(const n of e)this.socket.on(t,n);return this}on(t,e){return this.handlers.has(t)||this.handlers.set(t,[]),this.handlers.get(t).push(e),this.socket&&this.socket.on(t,e),this}_emitLocal(t,e){const n=this.handlers.get(t)||[];for(const i of n)i(e)}joinRoom(t,e="Attacker"){this.roomId=t,this.faction=e,this.socket&&this.connected&&this.socket.emit("join_match",{roomId:t,faction:e})}launchBall(t,e){this.socket&&this.socket.emit("launch_ball",{roomId:this.roomId,impulse:t,position:e})}placeSpiritTrap(t,e){this.socket&&this.socket.emit("place_spirit_trap",{roomId:this.roomId,trapId:t,position:e})}sendEmote(t){this.socket&&this.socket.emit("emote",{roomId:this.roomId,emote:t})}disconnect(){this.socket&&this.socket.disconnect(),this.socket=null,this.connected=!1}}const pb=new fb;class mb{constructor(t){this.scene=t,this.remoteBalls=new Map}_getOrCreateBall(t){if(this.remoteBalls.has(t))return this.remoteBalls.get(t);const e=new Yt(new zs(.5,24,24),new Oe({color:16724838,metalness:.8,roughness:.2,emissive:3342353}));e.castShadow=!0,this.scene.add(e);const n={mesh:e,target:new N(0,1,-8),impulse:null};return this.remoteBalls.set(t,n),n}onBallLaunched({playerId:t,impulse:e,position:n}){const i=this._getOrCreateBall(t);i.mesh.position.set(n.x,n.y,n.z),i.target.set(n.x,n.y,n.z),i.impulse=e?new S(e.x,e.y,e.z):null,i.velocity=i.impulse?i.impulse.scale(1/1.5):new S(0,0,0),i.launchedAt=performance.now()}update(t){for(const n of this.remoteBalls.values())n.velocity&&(n.velocity.y+=-9.81*t,n.mesh.position.x+=n.velocity.x*t,n.mesh.position.y+=n.velocity.y*t,n.mesh.position.z+=n.velocity.z*t,n.mesh.position.y<.5&&(n.mesh.position.y=.5,n.velocity.y=-n.velocity.y*.85,n.velocity.x*=.92,n.velocity.z*=.92,Math.abs(n.velocity.y)<.5&&(n.velocity=null)))}removePlayer(t){const e=this.remoteBalls.get(t);e&&(this.scene.remove(e.mesh),this.remoteBalls.delete(t))}}class gb{constructor(t){this.camera=t,this.target=null,this.offset=new N(0,8,12),this.lerpFactor=.06,this.enabled=!1}follow(t){this.target=t,this.enabled=!!t}unfollow(){this.target=null,this.enabled=!1}update(){if(!this.enabled||!this.target)return;const t=this.target.position.clone().add(this.offset);this.camera.position.lerp(t,this.lerpFactor),this.camera.lookAt(this.target.position)}}const vb={DISCO_LIGHTS:"DISCO_LIGHTS"};class yb{constructor(t){this.socketManager=t,this.lastEmoteSent=0,this.lastDistractionSent=0,this.socketManager&&this.setupListeners()}setupListeners(){this.socketManager.on("emote_triggered",t=>{console.log(`[DistractionSync] Emote received from ${t.playerId}:`,t),this.onEmoteCallback&&this.onEmoteCallback(t)}),this.socketManager.on("distraction_triggered",t=>{console.log(`⚡ [DistractionSync] Distraction triggered (${t.distractionType}) by ${t.playerId}:`,t),this.onDistractionCallback&&this.onDistractionCallback(t)}),this.socketManager.on("emote_rate_limited",t=>{console.warn("[DistractionSync] Emote rate limited by server:",t)}),this.socketManager.on("distraction_rate_limited",t=>{console.warn("[DistractionSync] Distraction rate limited by server:",t)})}sendEmote(t,e,n={x:0,y:0,z:0}){const i=Date.now();return i-this.lastEmoteSent<500?(console.warn("[DistractionSync] Local emote cooldown active."),!1):(this.lastEmoteSent=i,this.socketManager?(this.socketManager.emit("trigger_emote",{roomId:t||this.socketManager.currentRoomId,emoteId:e,position:n,timestamp:i}),!0):!1)}triggerDistraction(t,e=vb.DISCO_LIGHTS,n=1,i=2e3){const s=Date.now();return s-this.lastDistractionSent<3e3?(console.warn("[DistractionSync] Local distraction cooldown active."),!1):(this.lastDistractionSent=s,this.socketManager?(this.socketManager.emit("trigger_distraction",{roomId:t||this.socketManager.currentRoomId,distractionType:e,intensity:n,duration:i,timestamp:s}),!0):!1)}onEmote(t){this.onEmoteCallback=t}onDistraction(t){this.onDistractionCallback=t}}const ra={LOBBY:"LOBBY",BUILDING_PHASE:"BUILDING_PHASE",CLOSED:"CLOSED"};class xb{constructor(t){this.socketManager=t,this.currentPhase=ra.LOBBY,this.phaseEndsAt=0,this.roomData=null,this.phaseChangeCallbacks=[],this.roomStateCallbacks=[],this.matchFoundCallbacks=[],this.socketManager&&this.setupListeners()}setupListeners(){this.socketManager.on("match_found",t=>{var e;console.log(`⚡ [LobbyStateMachine] Match Found! Room: ${t.roomId}`),this.roomData=t,this.setPhase(t.phase||ra.BUILDING_PHASE,t.phaseEndsAt),this.socketManager.onRoomStateUpdate&&this.socketManager.onRoomStateUpdate(t,(e=this.socketManager.playerData)==null?void 0:e.playerId),this.matchFoundCallbacks.forEach(n=>n(t))}),this.socketManager.on("room_state",t=>{this.roomData=t,t.phase&&t.phase!==this.currentPhase&&this.setPhase(t.phase,t.phaseEndsAt),this.roomStateCallbacks.forEach(e=>e(t))}),this.socketManager.on("phase_changed",t=>{console.log(`[LobbyStateMachine] Phase changed: ${this.currentPhase} -> ${t.phase}`),t.roomState&&(this.roomData=t.roomState),this.setPhase(t.phase,t.phaseEndsAt)}),this.socketManager.on("room_rehydrated",t=>{console.log(`⚡ [LobbyStateMachine] Room re-hydrated cleanly into phase ${t.phase}!`),this.roomData=t.roomState,this.setPhase(t.phase,t.phaseEndsAt)}),this.socketManager.on("room_closed",()=>{this.setPhase(ra.CLOSED,0)})}setPhase(t,e=0){const n=this.currentPhase;this.currentPhase=t,this.phaseEndsAt=e;const i={previousPhase:n,currentPhase:t,phaseEndsAt:e,remainingMs:Math.max(0,e-Date.now()),roomData:this.roomData};this.phaseChangeCallbacks.forEach(s=>s(i))}getRemainingSeconds(){return this.phaseEndsAt?Math.max(0,Math.ceil((this.phaseEndsAt-Date.now())/1e3)):0}getCurrentPhase(){return this.currentPhase}getRoomData(){return this.roomData}onPhaseChange(t){typeof t=="function"&&this.phaseChangeCallbacks.push(t)}onRoomState(t){typeof t=="function"&&this.roomStateCallbacks.push(t)}onMatchFound(t){typeof t=="function"&&this.matchFoundCallbacks.push(t)}}const di={FIRE:"fire",SLIME:"slime",MATRIX:"matrix",TORNADO:"tornado"};class _b{constructor(t,e=300){this.scene=t,this.maxParticles=e,this.currentMode=di.FIRE,this.positions=new Float32Array(e*3),this.velocities=new Float32Array(e*3),this.colors=new Float32Array(e*3),this.sizes=new Float32Array(e),this.lifespan=new Float32Array(e),this.maxLifespan=new Float32Array(e),this.activeCount=0,this.geometry=new Se,this.geometry.setAttribute("position",new Le(this.positions,3)),this.geometry.setAttribute("color",new Le(this.colors,3)),this.geometry.setAttribute("size",new Le(this.sizes,1)),this.material=new Oa({size:.35,vertexColors:!0,transparent:!0,opacity:.85,blending:Ns,depthWrite:!1}),this.particleMesh=new Hh(this.geometry,this.material),this.scene.add(this.particleMesh)}setMode(t){Object.values(di).includes(t)&&(this.currentMode=t)}emit(t,e,n=2){for(let i=0;i<n&&!(this.activeCount>=this.maxParticles);i++){const s=this.activeCount,o=s*3;this.positions[o]=t.x+(Math.random()-.5)*.2,this.positions[o+1]=t.y+(Math.random()-.5)*.2,this.positions[o+2]=t.z+(Math.random()-.5)*.2;const a=.4+Math.random()*.4;switch(this.lifespan[s]=a,this.maxLifespan[s]=a,this.sizes[s]=.3+Math.random()*.25,this.currentMode){case di.FIRE:this.velocities[o]=-e.x*.1+(Math.random()-.5)*.8,this.velocities[o+1]=1.2+Math.random()*1.5,this.velocities[o+2]=-e.z*.1+(Math.random()-.5)*.8,this.colors[o]=1,this.colors[o+1]=.5,this.colors[o+2]=.1;break;case di.SLIME:this.velocities[o]=(Math.random()-.5)*.5,this.velocities[o+1]=-1.5-Math.random()*1,this.velocities[o+2]=(Math.random()-.5)*.5,this.colors[o]=.1,this.colors[o+1]=1,this.colors[o+2]=.2;break;case di.MATRIX:this.velocities[o]=0,this.velocities[o+1]=-2-Math.random()*1.5,this.velocities[o+2]=0,this.colors[o]=.2,this.colors[o+1]=.95,this.colors[o+2]=.5;break;case di.TORNADO:const l=Math.random()*Math.PI*2,c=2.5;this.velocities[o]=Math.cos(l)*c,this.velocities[o+1]=(Math.random()-.5)*1,this.velocities[o+2]=Math.sin(l)*c,this.colors[o]=0,this.colors[o+1]=.8+Math.random()*.2,this.colors[o+2]=1;break}this.activeCount++}}update(t){let e=0;for(;e<this.activeCount;){if(this.lifespan[e]-=t,this.lifespan[e]<=0){const s=this.activeCount-1;if(e!==s){for(let o=0;o<3;o++)this.positions[e*3+o]=this.positions[s*3+o],this.velocities[e*3+o]=this.velocities[s*3+o],this.colors[e*3+o]=this.colors[s*3+o];this.sizes[e]=this.sizes[s],this.lifespan[e]=this.lifespan[s],this.maxLifespan[e]=this.maxLifespan[s]}this.activeCount--;continue}const n=e*3,i=this.lifespan[e]/this.maxLifespan[e];this.positions[n]+=this.velocities[n]*t,this.positions[n+1]+=this.velocities[n+1]*t,this.positions[n+2]+=this.velocities[n+2]*t,this.sizes[e]=.1+.3*i,this.currentMode===di.FIRE&&(this.colors[n+1]=i*.6),e++}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.color.needsUpdate=!0,this.geometry.attributes.size.needsUpdate=!0,this.geometry.setDrawRange(0,this.activeCount)}dispose(){this.particleMesh&&(this.scene.remove(this.particleMesh),this.geometry.dispose(),this.material.dispose())}}class bb{constructor(t){this.camera=t,this.isActive=!1,this.defaultFov=t.fov,this.clutchFov=38,this.currentFov=t.fov,this.timeScale=1,this.targetTimeScale=1,this.slowMoFactor=.25,this.originalPosition=new N,this.originalLookAt=new N(0,0,0),this.targetLookAt=new N,this.orbitAngle=0,this.orbitRadius=4.5,this.orbitHeight=2.5,this.lerpSpeed=4}activate(t){this.isActive=!0,this.targetTimeScale=this.slowMoFactor,this.targetLookAt.copy(t),this.originalPosition.copy(this.camera.position)}deactivate(){this.isActive=!1,this.targetTimeScale=1}update(t,e=null){if(this.timeScale+=(this.targetTimeScale-this.timeScale)*Math.min(1,t*6),this.isActive&&e){this.targetLookAt.copy(e),this.orbitAngle+=t*.8;const n=new N(e.x+Math.sin(this.orbitAngle)*this.orbitRadius,e.y+this.orbitHeight,e.z+Math.cos(this.orbitAngle)*this.orbitRadius);this.camera.position.lerp(n,Math.min(1,t*this.lerpSpeed)),this.currentFov+=(this.clutchFov-this.currentFov)*Math.min(1,t*this.lerpSpeed),this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix(),this.camera.lookAt(this.targetLookAt)}else!this.isActive&&Math.abs(this.currentFov-this.defaultFov)>.1&&(this.currentFov+=(this.defaultFov-this.currentFov)*Math.min(1,t*this.lerpSpeed),this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix())}getScaledDelta(t){return t*this.timeScale}}const Sb=`
varying vec2 vUv;
varying vec3 vNormal;

void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Mb=`
uniform vec3 uColor;
uniform float uTime;
uniform float uIntensity;

varying vec2 vUv;
varying vec3 vNormal;

void main() {
    // Glowing beam core with soft edge fade
    float core = pow(1.0 - abs(vUv.x - 0.5) * 2.0, 3.0);
    float pulse = 0.8 + 0.2 * sin(uTime * 10.0);
    vec3 finalColor = uColor * core * pulse * uIntensity;
    gl_FragColor = vec4(finalColor, core * 0.9);
}
`;class wb{constructor(t,e=null){this.scene=t,this.ambientLight=e,this.isActive=!1,this.duration=0,this.elapsed=0,this.laserGroup=new He,this.scene.add(this.laserGroup),this.laserBeams=[],this.laserColors=[new It(65535),new It(16711935),new It(65280),new It(16776960)],this.createLaserBeams(8),this.laserGroup.visible=!1}createLaserBeams(t){const e=new xi(.04,.25,25,12,1,!0);e.rotateX(Math.PI/2);for(let n=0;n<t;n++){const i=new $e({vertexShader:Sb,fragmentShader:Mb,uniforms:{uColor:{value:this.laserColors[n%this.laserColors.length]},uTime:{value:0},uIntensity:{value:2}},transparent:!0,blending:Ns,depthWrite:!1,side:We}),s=new Yt(e,i);s.position.set((Math.random()-.5)*12,8+Math.random()*4,(Math.random()-.5)*12),this.laserGroup.add(s),this.laserBeams.push({mesh:s,mat:i,baseRot:new Xe(Math.PI*.2,n/t*Math.PI*2,0),speed:1.5+Math.random()*2})}}activate(t=5){this.isActive=!0,this.duration=t,this.elapsed=0,this.laserGroup.visible=!0}deactivate(){this.isActive=!1,this.laserGroup.visible=!1,this.ambientLight&&this.ambientLight.color.setHex(16777215)}update(t,e){if(this.isActive){if(this.elapsed+=t,this.duration>0&&this.elapsed>=this.duration){this.deactivate();return}if(this.ambientLight){const n=e*.5%1;this.ambientLight.color.setHSL(n,.9,.6)}this.laserBeams.forEach((n,i)=>{n.mat.uniforms.uTime.value=e;const s=Math.sin(e*n.speed+i)*.6,o=Math.cos(e*n.speed*.8+i)*.8;n.mesh.rotation.x=n.baseRot.x+s,n.mesh.rotation.y=n.baseRot.y+o})}}dispose(){this.laserGroup&&(this.scene.remove(this.laserGroup),this.laserBeams.forEach(t=>{t.mesh.geometry.dispose(),t.mat.dispose()}))}}class Eb{constructor(t){this.camera=t,this.trauma=0,this.decayRate=1.4,this.maxPositionOffset=.6,this.maxAngleOffset=.08,this.time=0,this.offset=new N,this.rotationOffset=new Xe,this.basePosition=t.position.clone(),this.baseRotation=t.rotation.clone()}addTrauma(t){this.trauma=Math.min(1,this.trauma+t)}triggerImpact(t,e=5){if(t>e){const n=Math.min(1,(t-e)/20+.2);this.addTrauma(n)}}noise(t){return Math.sin(t*12.9898+78.233)*2-1}update(t){if(this.trauma<=0)return;this.time+=t*30;const e=Math.pow(this.trauma,2),n=this.noise(this.time)*this.maxPositionOffset*e,i=this.noise(this.time+10)*this.maxPositionOffset*e,s=this.noise(this.time+20)*this.maxPositionOffset*e;this.offset.set(n,i,s),this.camera.position.add(this.offset);const o=this.noise(this.time+30)*this.maxAngleOffset*e,a=this.noise(this.time+40)*this.maxAngleOffset*e,l=this.noise(this.time+50)*this.maxAngleOffset*e;this.camera.rotation.x+=a,this.camera.rotation.y+=l,this.camera.rotation.z+=o,this.trauma=Math.max(0,this.trauma-this.decayRate*t)}}const Tb=`
varying vec2 vUv;
void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Ab=`
uniform float uOpacity;
uniform float uTime;
varying vec2 vUv;

// Procedural splatter noise
float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
}

void main() {
    vec2 center = vUv - vec2(0.5);
    float dist = length(center);
    
    // Irregular gooey splat border
    float angle = atan(center.y, center.x);
    float blob = 0.35 + 0.1 * sin(angle * 6.0) + 0.05 * cos(angle * 12.0);
    
    if (dist > blob) discard;

    vec3 chocoDark = vec3(0.18, 0.09, 0.04);
    vec3 chocoLight = vec3(0.35, 0.18, 0.08);
    float shine = pow(1.0 - dist / blob, 2.0);
    
    vec3 finalColor = mix(chocoDark, chocoLight, shine);
    gl_FragColor = vec4(finalColor, uOpacity * 0.9);
}
`;class Cb{constructor(t){this.scene=t,this.decals=[],this.particles=[],this.maxDroplets=100,this.positions=new Float32Array(this.maxDroplets*3),this.velocities=new Float32Array(this.maxDroplets*3),this.lifespan=new Float32Array(this.maxDroplets),this.activeCount=0,this.geometry=new Se,this.geometry.setAttribute("position",new Le(this.positions,3)),this.particleMaterial=new Oa({color:4859153,size:.3,transparent:!0,opacity:.95}),this.particleMesh=new Hh(this.geometry,this.particleMaterial),this.scene.add(this.particleMesh)}triggerSplat(t,e=new N(0,1,0)){this.createDecal(t,e),this.emitDroplets(t,e)}createDecal(t,e){const n=1+Math.random()*.8,i=new On(n,n),s=new $e({vertexShader:Tb,fragmentShader:Ab,uniforms:{uOpacity:{value:1},uTime:{value:Math.random()*10}},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),o=new Yt(i,s);o.position.copy(t).addScaledVector(e,.02),o.quaternion.setFromUnitVectors(new N(0,0,1),e),o.rotateZ(Math.PI*2*Math.random()),this.scene.add(o),this.decals.push({mesh:o,mat:s,life:8,maxLife:8})}emitDroplets(t,e){for(let i=0;i<15&&!(this.activeCount>=this.maxDroplets);i++){const s=this.activeCount,o=s*3;this.positions[o]=t.x,this.positions[o+1]=t.y,this.positions[o+2]=t.z;const a=new N((Math.random()-.5)*2,Math.random()*2,(Math.random()-.5)*2).addScaledVector(e,2.5);this.velocities[o]=a.x,this.velocities[o+1]=a.y,this.velocities[o+2]=a.z,this.lifespan[s]=1+Math.random()*.5,this.activeCount++}}update(t){let e=0;for(;e<this.activeCount;){if(this.lifespan[e]-=t,this.lifespan[e]<=0){const i=this.activeCount-1;if(e!==i){for(let s=0;s<3;s++)this.positions[e*3+s]=this.positions[i*3+s],this.velocities[e*3+s]=this.velocities[i*3+s];this.lifespan[e]=this.lifespan[i]}this.activeCount--;continue}const n=e*3;this.velocities[n+1]-=9.81*t*.5,this.positions[n]+=this.velocities[n]*t,this.positions[n+1]+=this.velocities[n+1]*t,this.positions[n+2]+=this.velocities[n+2]*t,e++}this.geometry.attributes.position.needsUpdate=!0,this.geometry.setDrawRange(0,this.activeCount);for(let n=this.decals.length-1;n>=0;n--){const i=this.decals[n];i.life-=t,i.life<2&&(i.mat.uniforms.uOpacity.value=Math.max(0,i.life/2)),i.life<=0&&(this.scene.remove(i.mesh),i.mesh.geometry.dispose(),i.mat.dispose(),this.decals.splice(n,1))}}dispose(){this.particleMesh&&(this.scene.remove(this.particleMesh),this.geometry.dispose(),this.particleMaterial.dispose()),this.decals.forEach(t=>{this.scene.remove(t.mesh),t.mesh.geometry.dispose(),t.mat.dispose()})}}const Rb=`
varying vec2 vUv;
void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Pb=`
uniform float uProgress; // 0.0 to 1.0
uniform vec3 uColor;
varying vec2 vUv;

void main() {
    vec2 center = vUv - vec2(0.5);
    float dist = length(center) * 2.0; // 0 to 1
    
    // Expanding ring pattern
    float ringRadius = uProgress;
    float ringWidth = 0.15 * (1.0 - uProgress);
    float ring = smoothstep(ringRadius - ringWidth, ringRadius, dist) - smoothstep(ringRadius, ringRadius + ringWidth, dist);
    
    float alpha = ring * (1.0 - uProgress);
    gl_FragColor = vec4(uColor * 1.5, alpha);
}
`;class Lb{constructor(t,e=200){this.scene=t,this.maxConfetti=e;const n=new On(.15,.25),i=new Oe({side:We,metalness:.3,roughness:.4});this.instancedMesh=new H0(n,i,e),this.instancedMesh.instanceMatrix.setUsage(Au),this.instancedMesh.count=0,this.scene.add(this.instancedMesh),this.positions=[],this.velocities=[],this.rotations=[],this.rotSpeeds=[],this.lifespan=[],this.maxLifespan=[],this.colors=[],this.palette=[new It(16766720),new It(58879),new It(16711807),new It(65382),new It(16724736)],this.shockwaves=[]}triggerWinConfetti(t){new pe;const e=Math.min(150,this.maxConfetti);for(let n=0;n<e;n++){const i=Math.random()*Math.PI*2,s=Math.PI*.15+Math.random()*Math.PI*.35,o=6+Math.random()*8,a=Math.cos(i)*Math.cos(s)*o,l=Math.sin(s)*o+3,c=Math.sin(i)*Math.cos(s)*o,h=t.clone().add(new N((Math.random()-.5)*.4,.2,(Math.random()-.5)*.4)),u=this.palette[Math.floor(Math.random()*this.palette.length)];this.positions.push(h),this.velocities.push(new N(a,l,c)),this.rotations.push(new Xe(Math.random()*Math.PI,Math.random()*Math.PI,0)),this.rotSpeeds.push(new N((Math.random()-.5)*10,(Math.random()-.5)*10,(Math.random()-.5)*10));const d=2.5+Math.random()*1.5;this.lifespan.push(d),this.maxLifespan.push(d),this.colors.push(u),this.instancedMesh.setColorAt(n,u)}this.instancedMesh.count=e,this.instancedMesh.instanceColor.needsUpdate=!0,this.spawnShockwave(t)}spawnShockwave(t){const e=new On(6,6);e.rotateX(-Math.PI/2);const n=new $e({vertexShader:Rb,fragmentShader:Pb,uniforms:{uProgress:{value:0},uColor:{value:new It(58879)}},transparent:!0,depthWrite:!1,blending:Ns}),i=new Yt(e,n);i.position.copy(t).add(new N(0,.05,0)),this.scene.add(i),this.shockwaves.push({mesh:i,mat:n,progress:0,speed:1.5})}update(t){const e=new pe;let n=0;for(let i=0;i<this.positions.length;i++){if(this.lifespan[i]-=t,this.lifespan[i]<=0)continue;const s=this.positions[i],o=this.velocities[i],a=this.rotations[i],l=this.rotSpeeds[i];o.x*=1-t*.8,o.z*=1-t*.8,o.y-=9.81*t*.6,s.addScaledVector(o,t),a.x+=l.x*t,a.y+=l.y*t,a.z+=l.z*t,e.position.copy(s),e.rotation.copy(a),e.scale.setScalar(Math.min(1,this.lifespan[i])),e.updateMatrix(),this.instancedMesh.setMatrixAt(n,e.matrix),this.instancedMesh.setColorAt(n,this.colors[i]),n++}n>0?(this.instancedMesh.count=n,this.instancedMesh.instanceMatrix.needsUpdate=!0,this.instancedMesh.instanceColor.needsUpdate=!0):(this.instancedMesh.count=0,this.positions=[],this.velocities=[],this.rotations=[],this.rotSpeeds=[],this.lifespan=[],this.colors=[]);for(let i=this.shockwaves.length-1;i>=0;i--){const s=this.shockwaves[i];s.progress+=s.speed*t,s.mat.uniforms.uProgress.value=Math.min(1,s.progress),s.progress>=1&&(this.scene.remove(s.mesh),s.mesh.geometry.dispose(),s.mat.dispose(),this.shockwaves.splice(i,1))}}dispose(){this.instancedMesh&&(this.scene.remove(this.instancedMesh),this.instancedMesh.geometry.dispose(),this.instancedMesh.material.dispose()),this.shockwaves.forEach(t=>{this.scene.remove(t.mesh),t.mesh.geometry.dispose(),t.mat.dispose()})}}class Ib{constructor(){this.ctx=null,this.masterGain=null,this.isMuted=!1,this.masterVolume=.8,this.isInitialized=!1,this.stretchOsc=null,this.stretchGain=null}init(){if(this.isInitialized&&this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;t&&(this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.setValueAtTime(this.masterVolume,this.ctx.currentTime),this.masterGain.connect(this.ctx.destination),this.isInitialized=!0)}ensureContext(){this.isInitialized?this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume():this.init()}setMuted(t){this.isMuted=t,this.masterGain&&this.ctx&&this.masterGain.gain.setValueAtTime(t?0:this.masterVolume,this.ctx.currentTime)}setVolume(t){this.masterVolume=Math.max(0,Math.min(1,t)),this.masterGain&&this.ctx&&!this.isMuted&&this.masterGain.gain.setValueAtTime(this.masterVolume,this.ctx.currentTime)}playBounce(t=5,e="rubber"){if(this.ensureContext(),!this.ctx||this.isMuted)return;const n=this.ctx.currentTime,i=Math.min(1,Math.max(.1,t/15)),s=this.ctx.createOscillator(),o=this.ctx.createGain();let a=140,l=.12;e==="metal"?(a=320,s.type="triangle"):e==="wood"?(a=200,s.type="square"):(a=160+i*100,s.type="sine"),s.frequency.setValueAtTime(a,n),s.frequency.exponentialRampToValueAtTime(a*.4,n+l),o.gain.setValueAtTime(i*.9,n),o.gain.exponentialRampToValueAtTime(.001,n+l),s.connect(o),o.connect(this.masterGain),s.start(n),s.stop(n+l)}playSlingshotStretch(t){if(this.ensureContext(),!this.ctx||this.isMuted)return;const e=this.ctx.currentTime;if(!this.stretchOsc){this.stretchOsc=this.ctx.createOscillator(),this.stretchGain=this.ctx.createGain(),this.stretchOsc.type="sawtooth",this.stretchOsc.frequency.setValueAtTime(100,e),this.stretchGain.gain.setValueAtTime(.01,e);const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(600,e),this.stretchOsc.connect(o),o.connect(this.stretchGain),this.stretchGain.connect(this.masterGain),this.stretchOsc.start(e)}const n=Math.max(0,Math.min(1,t)),i=120+n*480,s=.05+n*.25;this.stretchOsc.frequency.setTargetAtTime(i,e,.03),this.stretchGain.gain.setTargetAtTime(s,e,.03)}playSlingshotRelease(){if(this.ensureContext(),this.stretchOsc&&this.ctx){const i=this.ctx.currentTime;this.stretchGain.gain.setValueAtTime(.001,i),this.stretchOsc.stop(i+.05),this.stretchOsc=null,this.stretchGain=null}if(!this.ctx||this.isMuted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="triangle",e.frequency.setValueAtTime(800,t),e.frequency.exponentialRampToValueAtTime(150,t+.08),n.gain.setValueAtTime(.7,t),n.gain.exponentialRampToValueAtTime(.001,t+.08),e.connect(n),n.connect(this.masterGain),e.start(t),e.stop(t+.08)}playWinFanfare(){if(this.ensureContext(),!this.ctx||this.isMuted)return;const t=[261.63,329.63,392,523.25,659.25,783.99],e=.12;t.forEach((n,i)=>{const s=this.ctx.currentTime+i*e,o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type="triangle",o.frequency.setValueAtTime(n,s);const c=i===t.length-1?.8:e*1.5;a.gain.setValueAtTime(.4,s),a.gain.exponentialRampToValueAtTime(.001,s+c),o.connect(a),a.connect(this.masterGain),o.start(s),o.stop(s+c)})}playExplosion(){if(this.ensureContext(),!this.ctx||this.isMuted)return;const t=this.ctx.currentTime,e=this.ctx.sampleRate*.4,n=this.ctx.createBuffer(1,e,this.ctx.sampleRate),i=n.getChannelData(0);for(let l=0;l<e;l++)i[l]=Math.random()*2-1;const s=this.ctx.createBufferSource();s.buffer=n;const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(1200,t),o.frequency.exponentialRampToValueAtTime(60,t+.4);const a=this.ctx.createGain();a.gain.setValueAtTime(1,t),a.gain.exponentialRampToValueAtTime(.001,t+.4),s.connect(o),o.connect(a),a.connect(this.masterGain),s.start(t)}}const Db=`
varying vec3 vNormal;
varying vec3 vWorldPosition;
varying vec2 vUv;

void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
}
`,Nb=`
uniform float uTime;
uniform vec3 uCameraPosition;
uniform vec3 uRevealCenter;
uniform float uRevealRadius; // expands from 0 to 8
uniform float uIsRevealed;   // 0.0 (ghost) to 1.0 (revealed)

varying vec3 vNormal;
varying vec3 vWorldPosition;
varying vec2 vUv;

void main() {
    vec3 viewDir = normalize(uCameraPosition - vWorldPosition);
    vec3 normal = normalize(vNormal);
    
    // Fresnel rim glow
    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 3.0);
    
    // Wireframe grid lines
    vec2 grid = abs(fract(vUv * 10.0 - 0.5) - 0.5) / fwidth(vUv * 10.0);
    float line = min(grid.x, grid.y);
    float wireframe = 1.0 - min(line, 1.0);
    
    // Ghost cyan color
    vec3 ghostColor = vec3(0.0, 0.9, 1.0);
    float pulse = 0.5 + 0.5 * sin(uTime * 4.0);
    
    // Ripple wave expansion from impact point
    float dist = length(vWorldPosition - uRevealCenter);
    float waveWidth = 0.8;
    float wave = smoothstep(uRevealRadius - waveWidth, uRevealRadius, dist) - 
                 smoothstep(uRevealRadius, uRevealRadius + waveWidth, dist);
    
    vec3 revealColor = vec3(1.0, 0.1, 0.4); // Red/Pink shockwave
    
    vec3 finalColor = mix(ghostColor * (fresnel + wireframe * 0.5) * (0.6 + 0.4 * pulse),
                          revealColor * 2.0,
                          wave * uIsRevealed);
    
    float alpha = mix(fresnel * 0.6 + wireframe * 0.3, 0.9, wave * uIsRevealed);
    
    gl_FragColor = vec4(finalColor, alpha);
}
`;class Ub{static createMaterial(){return new $e({vertexShader:Db,fragmentShader:Nb,uniforms:{uTime:{value:0},uCameraPosition:{value:new N(0,10,15)},uRevealCenter:{value:new N(0,0,0)},uRevealRadius:{value:0},uIsRevealed:{value:0}},transparent:!0,depthWrite:!1,side:We})}static triggerReveal(t,e){!t||!t.uniforms||(t.uniforms.uRevealCenter.value.copy(e),t.uniforms.uRevealRadius.value=0,t.uniforms.uIsRevealed.value=1,t.userData={...t.userData,isRevealing:!0,radius:0})}static update(t,e,n,i=null){!t||!t.uniforms||(t.uniforms.uTime.value=n,i&&t.uniforms.uCameraPosition.value.copy(i.position),t.userData&&t.userData.isRevealing&&(t.userData.radius+=e*10,t.uniforms.uRevealRadius.value=t.userData.radius,t.userData.radius>8&&(t.userData.isRevealing=!1)))}}const Ob=`
varying vec2 vUv;
void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,Fb=`
uniform sampler2D tDiffuse;
uniform float uBloomIntensity;
uniform float uVignetteIntensity;
uniform float uChromaticAberration;
uniform vec2 uResolution;

varying vec2 vUv;

void main() {
    vec2 uv = vUv;
    
    // Chromatic Aberration
    vec2 offset = vec2(uChromaticAberration * 0.003);
    float r = texture2D(tDiffuse, uv + offset).r;
    float g = texture2D(tDiffuse, uv).g;
    float b = texture2D(tDiffuse, uv - offset).b;
    vec3 baseColor = vec3(r, g, b);
    
    // Fast single-pass pseudo-bloom glow sampling 4 neighboring texels
    vec2 texel = 1.5 / uResolution;
    vec3 bloomSample = (
        texture2D(tDiffuse, uv + vec2(-texel.x, -texel.y)).rgb +
        texture2D(tDiffuse, uv + vec2( texel.x, -texel.y)).rgb +
        texture2D(tDiffuse, uv + vec2(-texel.x,  texel.y)).rgb +
        texture2D(tDiffuse, uv + vec2( texel.x,  texel.y)).rgb
    ) * 0.25;
    
    float brightness = max(bloomSample.r, max(bloomSample.g, bloomSample.b));
    vec3 bloom = bloomSample * smoothstep(0.6, 1.0, brightness) * uBloomIntensity;
    
    // Vignette
    vec2 center = uv - vec2(0.5);
    float dist = length(center);
    float vignette = 1.0 - smoothstep(0.4, 0.8, dist) * uVignetteIntensity;
    
    vec3 finalColor = (baseColor + bloom) * vignette;
    gl_FragColor = vec4(finalColor, 1.0);
}
`,ws={LOW:{bloom:.2,chromatic:0,pixelRatioScale:.75},MEDIUM:{bloom:.5,chromatic:.5,pixelRatioScale:1},HIGH:{bloom:.8,chromatic:1,pixelRatioScale:1},ULTRA:{bloom:1.2,chromatic:1.5,pixelRatioScale:1}};class Bb{constructor(t,e,n){this.renderer=t,this.scene=e,this.camera=n,this.enabled=!0,this.autoScaleEnabled=!0;const i=window.innerWidth,s=window.innerHeight;this.renderTarget=new Jn(i,s,{minFilter:qe,magFilter:qe,format:on}),this.postCamera=new Ia(-1,1,1,-1,0,1),this.postMaterial=new $e({vertexShader:Ob,fragmentShader:Fb,uniforms:{tDiffuse:{value:this.renderTarget.texture},uBloomIntensity:{value:.8},uVignetteIntensity:{value:.4},uChromaticAberration:{value:1},uResolution:{value:new ot(i,s)}},depthTest:!1,depthWrite:!1});const o=new On(2,2);this.postQuad=new Yt(o,this.postMaterial),this.postScene=new zh,this.postScene.add(this.postQuad),this.frameCount=0,this.fps=60,this.lastTime=performance.now(),this.frameTimeAccumulator=0,this.currentQuality=ws.HIGH,this.setQuality("HIGH")}setQuality(t){const e=ws[t]||ws.HIGH;this.currentQuality=e,this.postMaterial.uniforms.uBloomIntensity.value=e.bloom,this.postMaterial.uniforms.uChromaticAberration.value=e.chromatic;const n=Math.min(window.devicePixelRatio,2);this.renderer.setPixelRatio(n*e.pixelRatioScale)}setSize(t,e){this.renderTarget.setSize(t,e),this.postMaterial.uniforms.uResolution.value.set(t,e)}render(t=.016){const e=performance.now(),n=e-this.lastTime;if(this.lastTime=e,this.frameCount++,this.frameTimeAccumulator+=n,this.frameCount>=30){const i=this.frameTimeAccumulator/30;this.fps=1e3/Math.max(1,i),this.autoScaleEnabled&&(this.fps<50&&this.currentQuality!==ws.LOW?this.setQuality("LOW"):this.fps>58&&this.currentQuality===ws.LOW&&this.setQuality("HIGH")),this.frameCount=0,this.frameTimeAccumulator=0}if(!this.enabled){this.renderer.render(this.scene,this.camera);return}this.renderer.setRenderTarget(this.renderTarget),this.renderer.render(this.scene,this.camera),this.renderer.setRenderTarget(null),this.renderer.render(this.postScene,this.postCamera)}dispose(){this.renderTarget&&this.renderTarget.dispose(),this.postQuad&&(this.postQuad.geometry.dispose(),this.postMaterial.dispose())}}const Vt=Object.freeze({IDLE:"IDLE",BUILD:"BUILD",RAID:"RAID",VOTE:"VOTE",PODIUM:"PODIUM",FINISHED:"FINISHED"}),zb=Object.freeze({[Vt.BUILD]:60,[Vt.RAID]:120,[Vt.VOTE]:20,[Vt.PODIUM]:15}),kb=Object.freeze({[Vt.IDLE]:[Vt.BUILD],[Vt.BUILD]:[Vt.RAID,Vt.FINISHED],[Vt.RAID]:[Vt.VOTE,Vt.FINISHED],[Vt.VOTE]:[Vt.PODIUM,Vt.FINISHED],[Vt.PODIUM]:[Vt.FINISHED,Vt.BUILD,Vt.IDLE],[Vt.FINISHED]:[Vt.IDLE,Vt.BUILD]});class Gb{constructor(t={}){this.durations={...zb,...t.durations||{}},this.currentState=Vt.IDLE,this.previousState=null,this.timeRemaining=0,this.phaseDuration=0,this.isPaused=!1,this.listeners={stateChange:[],tick:[],phaseEnd:[]},this.scores={attackers:0,defenders:0},this.matchMetaData={matchId:t.matchId||`match_${Date.now()}`,currentRound:1,maxRounds:t.maxRounds||3}}on(t,e){this.listeners[t]&&this.listeners[t].push(e)}off(t,e){this.listeners[t]&&(this.listeners[t]=this.listeners[t].filter(n=>n!==e))}startMatch(){return this.scores={attackers:0,defenders:0},this.matchMetaData.currentRound=1,this.transitionTo(Vt.BUILD)}transitionTo(t,e=!1){if(!Object.values(Vt).includes(t))throw new Error(`Invalid match state: ${t}`);const n=kb[this.currentState]||[];if(!e&&!n.includes(t))throw new Error(`Invalid transition from ${this.currentState} to ${t}`);return this.previousState=this.currentState,this.currentState=t,this.phaseDuration=this.durations[t]||0,this.timeRemaining=this.phaseDuration,this.isPaused=!1,this._emit("stateChange",{currentState:this.currentState,previousState:this.previousState,duration:this.phaseDuration,scores:{...this.scores}}),this.currentState}nextPhase(){switch(this.currentState){case Vt.IDLE:return this.transitionTo(Vt.BUILD);case Vt.BUILD:return this.transitionTo(Vt.RAID);case Vt.RAID:return this.transitionTo(Vt.VOTE);case Vt.VOTE:return this.transitionTo(Vt.PODIUM);case Vt.PODIUM:return this.matchMetaData.currentRound<this.matchMetaData.maxRounds?(this.matchMetaData.currentRound+=1,this.transitionTo(Vt.BUILD)):this.transitionTo(Vt.FINISHED);case Vt.FINISHED:return this.transitionTo(Vt.IDLE);default:return this.currentState}}tick(t){this.isPaused||this.timeRemaining<=0||this.currentState===Vt.IDLE||this.currentState===Vt.FINISHED||(this.timeRemaining=Math.max(0,this.timeRemaining-t),this._emit("tick",{state:this.currentState,timeRemaining:this.timeRemaining,phaseDuration:this.phaseDuration,progress:this.phaseDuration>0?1-this.timeRemaining/this.phaseDuration:1}),this.timeRemaining<=0&&(this._emit("phaseEnd",{state:this.currentState}),this.nextPhase()))}pause(){this.isPaused=!0}resume(){this.isPaused=!1}reset(){this.currentState=Vt.IDLE,this.previousState=null,this.timeRemaining=0,this.phaseDuration=0,this.isPaused=!1,this.scores={attackers:0,defenders:0}}updateScore(t=0,e=0){this.scores.attackers+=t,this.scores.defenders+=e}_emit(t,e){this.listeners[t]&&this.listeners[t].forEach(n=>n(e))}}class Vb{constructor(t=[],e=2){this.shotsPerPlayer=Math.max(1,Math.min(2,e)),this.players=[],this.currentIndex=0,this.shotsRemainingForActivePlayer=this.shotsPerPlayer,this.totalShotsTaken=0,this.shotHistory=[],this.isComplete=!1,t.length>0&&this.setPlayers(t)}setPlayers(t){if(!Array.isArray(t)||t.length===0)throw new Error("Players array must not be empty");this.players=t.map(e=>({id:e.id,name:e.name||`Player_${e.id}`,team:e.team||"attackers",totalShotsTaken:0,shotsRemaining:this.shotsPerPlayer,isFinished:!1})),this.currentIndex=0,this.shotsRemainingForActivePlayer=this.players[0]?this.players[0].shotsRemaining:0,this.totalShotsTaken=0,this.shotHistory=[],this.isComplete=!1}getActivePlayer(){return this.isComplete||this.players.length===0?null:this.players[this.currentIndex]||null}recordShot(t={}){if(this.isComplete)throw new Error("Cannot record shot: match turn queue is completed");const e=this.getActivePlayer();if(!e)return null;e.totalShotsTaken+=1,e.shotsRemaining-=1,this.shotsRemainingForActivePlayer=e.shotsRemaining,this.totalShotsTaken+=1;const n={playerId:e.id,playerName:e.name,shotNumber:e.totalShotsTaken,shotData:t,timestamp:Date.now()};return this.shotHistory.push(n),e.shotsRemaining<=0&&(e.isFinished=!0,this._advanceToNextPlayer()),{shotRecorded:n,activePlayer:this.getActivePlayer(),isQueueComplete:this.isComplete}}skipActivePlayer(t="timeout"){if(this.isComplete)return null;const e=this.getActivePlayer();return e?(e.shotsRemaining=0,e.isFinished=!0,this.shotsRemainingForActivePlayer=0,this.shotHistory.push({playerId:e.id,playerName:e.name,skipped:!0,reason:t,timestamp:Date.now()}),this._advanceToNextPlayer(),this.getActivePlayer()):null}_advanceToNextPlayer(){if(this.players.filter(i=>!i.isFinished).length===0){this.isComplete=!0;return}let e=(this.currentIndex+1)%this.players.length,n=0;for(;this.players[e].isFinished&&n<this.players.length;)e=(e+1)%this.players.length,n++;n>=this.players.length?this.isComplete=!0:(this.currentIndex=e,this.shotsRemainingForActivePlayer=this.players[this.currentIndex].shotsRemaining)}getQueueState(){return{activePlayer:this.getActivePlayer(),currentIndex:this.currentIndex,shotsRemainingForActivePlayer:this.shotsRemainingForActivePlayer,totalShotsTaken:this.totalShotsTaken,isComplete:this.isComplete,players:this.players.map(t=>({...t}))}}}const Es="raidball_player_progress_v1",$i="raidball_unsynced_changes_v1",Lr=Object.freeze({playerId:"guest_user",playerName:"Striker_Guest",gold:500,elo:1e3,league:"Bronze",faction:"NEON_REBELS",blueprints:[],inventory:["skin_neon_standard"],stats:{raidsAttempted:0,raidsWon:0,defensesPlayed:0,defensesWon:0},baseLayouts:[],lastUpdated:0}),oa=new Map;function ui(){if(typeof localStorage<"u"&&typeof localStorage.getItem=="function"&&typeof localStorage.setItem=="function"&&typeof localStorage.removeItem=="function")try{return{getItem:r=>localStorage.getItem(r),setItem:(r,t)=>localStorage.setItem(r,t),removeItem:r=>localStorage.removeItem(r)}}catch{}return{getItem:r=>oa.get(r)||null,setItem:(r,t)=>oa.set(r,String(t)),removeItem:r=>oa.delete(r)}}class Ds{static saveLocal(t){const e=ui(),n={...Lr,...t,lastUpdated:Date.now()};return e.setItem(Es,JSON.stringify(n)),Ds._queueUnsyncedChange({type:"UPDATE_PROGRESS",payload:n}),n}static loadLocal(){const e=ui().getItem(Es);if(!e)return{...Lr,lastUpdated:Date.now()};try{return{...Lr,...JSON.parse(e)}}catch(n){return console.error("Failed to parse local progress, returning default state:",n),{...Lr,lastUpdated:Date.now()}}}static clearLocal(){const t=ui();t.removeItem(Es),t.removeItem($i)}static _queueUnsyncedChange(t){const e=ui(),n=e.getItem($i);let i=[];if(n)try{i=JSON.parse(n)}catch{i=[]}i.push({...t,timestamp:Date.now()}),e.setItem($i,JSON.stringify(i))}static getUnsyncedChanges(){const e=ui().getItem($i);if(!e)return[];try{return JSON.parse(e)}catch{return[]}}static async syncWithServer(t){const e=Ds.loadLocal(),n=Ds.getUnsyncedChanges();if(typeof t=="function"){const i=await t({playerData:e,unsyncedChanges:n});if(i&&i.success){const s={...e,...i.serverData,lastUpdated:Date.now()},o=ui();return o.setItem(Es,JSON.stringify(s)),o.removeItem($i),{success:!0,data:s,syncedCount:n.length}}return{success:!1,data:e,syncedCount:0}}if(typeof t=="string"&&typeof fetch<"u")try{const i=await fetch(t,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({playerData:e,unsyncedChanges:n})}),s=await i.json();if(i.ok&&s.success){const o={...e,...s.serverData,lastUpdated:Date.now()},a=ui();return a.setItem(Es,JSON.stringify(o)),a.removeItem($i),{success:!0,data:o,syncedCount:n.length}}}catch(i){console.warn("Server sync request failed (network or server offline):",i)}return{success:!1,data:e,syncedCount:0}}}const Ln=Object.freeze({BRONZE:"Bronze",GOLD:"Gold",DIAMOND:"Diamond"});Ln.BRONZE,Ln.GOLD,Ln.DIAMOND;Object.freeze({[Ln.BRONZE]:{name:Ln.BRONZE,objectBudget:10,shader:"LeagueShaders.BronzeStone",color:"#cd7f32",minWinRateToPromote:.65,maxWinRateToDemote:.35},[Ln.GOLD]:{name:Ln.GOLD,objectBudget:20,shader:"LeagueShaders.GoldGlow",color:"#ffd700",minWinRateToPromote:.65,maxWinRateToDemote:.35},[Ln.DIAMOND]:{name:Ln.DIAMOND,objectBudget:35,shader:"LeagueShaders.DiamondNeon",color:"#b9f2ff",minWinRateToPromote:.65,maxWinRateToDemote:.35}});class Hb{constructor(t={}){this.container=t.container||document.body,this.injectStyles(),this.element=document.createElement("div"),this.element.className="leaderboard-ticker-panel",this.header=document.createElement("div"),this.header.className="leaderboard-header",this.header.innerHTML="<h3>GLOBAL FACTION LEADERBOARD</h3>",this.searchInput=document.createElement("input"),this.searchInput.type="text",this.searchInput.placeholder="Search Factions...",this.searchInput.className="leaderboard-search",this.searchInput.addEventListener("input",e=>this.filterList(e.target.value)),this.header.appendChild(this.searchInput),this.listContainer=document.createElement("div"),this.listContainer.className="leaderboard-list",this.element.appendChild(this.header),this.element.appendChild(this.listContainer),this.container.appendChild(this.element),this.factions=this.generateMockData(),this.renderList(this.factions),this.interval=setInterval(()=>this.simulateRankChanges(),5e3)}injectStyles(){if(document.getElementById("leaderboard-ticker-styles"))return;const t=document.createElement("style");t.id="leaderboard-ticker-styles",t.textContent=`
            .leaderboard-ticker-panel {
                position: absolute;
                right: 20px;
                top: 80px;
                width: 320px;
                max-height: 400px;
                background: rgba(10, 15, 30, 0.85);
                border: 1px solid rgba(0, 229, 255, 0.3);
                border-radius: 12px;
                backdrop-filter: blur(10px);
                color: #fff;
                font-family: 'Inter', sans-serif;
                display: flex;
                flex-direction: column;
                z-index: 1000;
                overflow: hidden;
                box-shadow: 0 4px 20px rgba(0, 229, 255, 0.15);
            }
            .leaderboard-header {
                padding: 15px;
                border-bottom: 1px solid rgba(0, 229, 255, 0.2);
                background: rgba(0, 229, 255, 0.05);
            }
            .leaderboard-header h3 {
                margin: 0 0 10px 0;
                font-size: 14px;
                color: #00e5ff;
                text-transform: uppercase;
                letter-spacing: 1px;
            }
            .leaderboard-search {
                width: 100%;
                background: rgba(0, 0, 0, 0.5);
                border: 1px solid rgba(255, 255, 255, 0.1);
                color: #fff;
                padding: 8px 12px;
                border-radius: 6px;
                outline: none;
                font-size: 12px;
                box-sizing: border-box;
            }
            .leaderboard-search:focus {
                border-color: #00e5ff;
            }
            .leaderboard-list {
                flex: 1;
                overflow-y: auto;
                padding: 10px;
            }
            .leaderboard-list::-webkit-scrollbar {
                width: 6px;
            }
            .leaderboard-list::-webkit-scrollbar-thumb {
                background: rgba(0, 229, 255, 0.3);
                border-radius: 3px;
            }
            .faction-row {
                display: flex;
                align-items: center;
                padding: 8px 10px;
                margin-bottom: 5px;
                background: rgba(255, 255, 255, 0.03);
                border-radius: 6px;
                transition: transform 0.3s ease, background 0.3s ease;
            }
            .faction-row:hover {
                background: rgba(0, 229, 255, 0.1);
            }
            .faction-rank {
                font-weight: bold;
                width: 30px;
                color: #888;
                font-size: 14px;
            }
            .faction-row.top-3 .faction-rank {
                color: #ffd700;
                text-shadow: 0 0 8px rgba(255, 215, 0, 0.5);
            }
            .faction-name {
                flex: 1;
                font-size: 13px;
                font-weight: 600;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }
            .faction-badge {
                font-size: 11px;
                padding: 3px 6px;
                border-radius: 4px;
                background: rgba(0, 255, 128, 0.1);
                color: #00ff80;
                border: 1px solid rgba(0, 255, 128, 0.3);
                margin-left: 10px;
            }
            .rank-change {
                margin-left: 8px;
                font-size: 12px;
                width: 16px;
                text-align: center;
            }
            .change-up {
                color: #00ff80;
                animation: popUp 0.5s ease;
            }
            .change-down {
                color: #ff3366;
                animation: popDown 0.5s ease;
            }
            .change-none {
                color: #555;
            }
            @keyframes popUp {
                0% { transform: translateY(5px) scale(0.5); opacity: 0; }
                50% { transform: translateY(-3px) scale(1.2); }
                100% { transform: translateY(0) scale(1); opacity: 1; }
            }
            @keyframes popDown {
                0% { transform: translateY(-5px) scale(0.5); opacity: 0; }
                50% { transform: translateY(3px) scale(1.2); }
                100% { transform: translateY(0) scale(1); opacity: 1; }
            }
        `,document.head.appendChild(t)}generateMockData(){const t=["Neon Knights","Cyber Samurais","Void Runners","Quantum Lords","Plasma Syndicate","Astro Punks","Solar Flare","Lunar Eclipse","Nebula Cartel","Starship Troopers"],e=[];for(let n=1;n<=100;n++)e.push({id:n,rank:n,name:`${t[Math.floor(Math.random()*t.length)]} ${Math.floor(Math.random()*100)}`,winRate:(50+Math.random()*40).toFixed(1),change:0});return e}simulateRankChanges(){for(let t=0;t<5;t++){const e=Math.floor(Math.random()*50),n=e+Math.floor(Math.random()*5)+1;if(this.factions[n]){const i=this.factions[e];this.factions[e]=this.factions[n],this.factions[n]=i,this.factions[e].change=1,this.factions[n].change=-1}}this.factions.forEach((t,e)=>{t.rank=e+1}),this.renderList(this.factions)}filterList(t){const e=t.toLowerCase(),n=this.factions.filter(i=>i.name.toLowerCase().includes(e));this.renderList(n)}renderList(t){this.listContainer.innerHTML="",t.slice(0,100).forEach(e=>{const n=document.createElement("div");n.className=`faction-row ${e.rank<=3?"top-3":""}`;let i="-",s="change-none";e.change>0?(i="▲",s="change-up"):e.change<0&&(i="▼",s="change-down"),n.innerHTML=`
                <div class="faction-rank">#${e.rank}</div>
                <div class="faction-name">${e.name}</div>
                <div class="faction-badge">${e.winRate}% WR</div>
                <div class="rank-change ${s}">${i}</div>
            `,this.listContainer.appendChild(n)})}destroy(){this.interval&&clearInterval(this.interval),this.element&&this.element.parentElement&&this.element.parentElement.removeChild(this.element)}}class Wb{constructor(t,e){this.ball=t,this.particles=e,this.settings={hue:190,metalness:.8,roughness:.2,pulseRate:5,trailIntensity:5},this.time=0,this.initUI(),this.applySettings()}initUI(){this.panel=document.createElement("div"),Object.assign(this.panel.style,{position:"absolute",top:"20px",right:"20px",width:"250px",background:"rgba(5, 8, 17, 0.85)",border:"1px solid #00e5ff",boxShadow:"0 0 10px rgba(0, 229, 255, 0.5)",color:"#fff",fontFamily:"monospace",padding:"15px",borderRadius:"8px",zIndex:"1000",backdropFilter:"blur(5px)"});const t=document.createElement("h3");t.innerText="SHADER STUDIO",t.style.margin="0 0 15px 0",t.style.color="#00e5ff",t.style.textAlign="center",this.panel.appendChild(t),this.createSlider("Hue","hue",0,360,1),this.createSlider("Metalness","metalness",0,1,.01),this.createSlider("Roughness","roughness",0,1,.01),this.createSlider("Pulse Rate","pulseRate",0,20,.1),this.createSlider("Trail Intensity","trailIntensity",0,10,1),document.body.appendChild(this.panel)}createSlider(t,e,n,i,s){const o=document.createElement("div");o.style.marginBottom="10px";const a=document.createElement("div");a.innerText=`${t}: ${this.settings[e]}`,a.style.fontSize="12px",a.style.marginBottom="5px";const l=document.createElement("input");l.type="range",l.min=n,l.max=i,l.step=s,l.value=this.settings[e],l.style.width="100%",l.addEventListener("input",c=>{this.settings[e]=parseFloat(c.target.value),a.innerText=`${t}: ${this.settings[e]}`,this.applySettings()}),o.appendChild(a),o.appendChild(l),this.panel.appendChild(o)}applySettings(){if(!this.ball||!this.ball.mesh||!this.ball.mesh.material)return;const t=this.ball.mesh.material;t.color.setHSL(this.settings.hue/360,1,.5),t.emissive.setHSL(this.settings.hue/360,1,.2),t.metalness=this.settings.metalness,t.roughness=this.settings.roughness}update(t){if(this.time+=t,this.ball&&this.ball.mesh&&this.ball.mesh.material){const e=(Math.sin(this.time*this.settings.pulseRate)+1)/2;this.ball.mesh.material.emissiveIntensity=.5+e*1.5}if(this.ball&&this.particles&&this.settings.trailIntensity>0){const e=this.ball.body.velocity,n=e.length();if(n>1){const i=Math.max(1,Math.floor(this.settings.trailIntensity*(n/10)));this.particles.emit(this.ball.mesh.position,e,i)}}}}class qb{constructor(t,e,n){this.camera=t,this.domElement=e,this.ball=n,this.enabled=!0,this.touchStates={},this.initialPinchDistance=null,this.initialCameraZ=null,this.initialCameraY=null,this.createVirtualJoystick(),this.addEventListeners()}createVirtualJoystick(){this.joystickContainer=document.createElement("div"),this.joystickContainer.id="virtual-joystick",this.joystickContainer.style.position="absolute",this.joystickContainer.style.bottom="40px",this.joystickContainer.style.left="40px",this.joystickContainer.style.width="120px",this.joystickContainer.style.height="120px",this.joystickContainer.style.borderRadius="50%",this.joystickContainer.style.background="rgba(255, 255, 255, 0.05)",this.joystickContainer.style.border="2px solid rgba(0, 229, 255, 0.3)",this.joystickContainer.style.touchAction="none",this.joystickContainer.style.display="none",this.joystickContainer.style.zIndex="1000",this.joystickKnob=document.createElement("div"),this.joystickKnob.style.position="absolute",this.joystickKnob.style.top="50%",this.joystickKnob.style.left="50%",this.joystickKnob.style.width="40px",this.joystickKnob.style.height="40px",this.joystickKnob.style.borderRadius="50%",this.joystickKnob.style.background="rgba(0, 229, 255, 0.6)",this.joystickKnob.style.transform="translate(-50%, -50%)",this.joystickKnob.style.pointerEvents="none",this.joystickKnob.style.boxShadow="0 0 10px rgba(0, 229, 255, 0.8)",this.joystickContainer.appendChild(this.joystickKnob),document.body.appendChild(this.joystickContainer),("ontouchstart"in window||navigator.maxTouchPoints>0)&&(this.joystickContainer.style.display="block"),this.joystickContainer.addEventListener("touchstart",this.onJoystickTouchStart.bind(this),{passive:!1}),this.joystickContainer.addEventListener("touchmove",this.onJoystickTouchMove.bind(this),{passive:!1}),this.joystickContainer.addEventListener("touchend",this.onJoystickTouchEnd.bind(this)),this.joystickActive=!1,this.joystickCenter={x:0,y:0}}onJoystickTouchStart(t){t.preventDefault(),this.joystickActive=!0;const e=this.joystickContainer.getBoundingClientRect();this.joystickCenter={x:e.left+e.width/2,y:e.top+e.height/2},this.onJoystickTouchMove(t)}onJoystickTouchMove(t){if(t.preventDefault(),!this.joystickActive)return;const e=t.targetTouches[0];let n=e.clientX-this.joystickCenter.x,i=e.clientY-this.joystickCenter.y;const s=40,o=Math.sqrt(n*n+i*i);o>s&&(n=n/o*s,i=i/o*s),this.joystickKnob.style.transform=`translate(calc(-50% + ${n}px), calc(-50% + ${i}px))`,this.camera&&(this.camera.position.x+=n*.005,this.camera.position.z+=i*.005)}onJoystickTouchEnd(t){t.preventDefault(),this.joystickActive=!1,this.joystickKnob.style.transform="translate(-50%, -50%)"}addEventListeners(){this.domElement.addEventListener("touchstart",this.onTouchStart.bind(this),{passive:!1}),this.domElement.addEventListener("touchmove",this.onTouchMove.bind(this),{passive:!1}),this.domElement.addEventListener("touchend",this.onTouchEnd.bind(this))}onTouchStart(t){if(this.enabled&&!(t.target===this.joystickContainer||this.joystickContainer.contains(t.target))){if(t.touches.length===2)t.preventDefault(),this.initialPinchDistance=this.getPinchDistance(t.touches),this.initialCameraZ=this.camera.position.z,this.initialCameraY=this.camera.position.y;else if(t.touches.length===1&&this.ball&&typeof this.ball.onPointerDown=="function"){const e=t.touches[0];this.ball.onPointerDown({clientX:e.clientX,clientY:e.clientY,preventDefault:()=>{}})}}}onTouchMove(t){if(this.enabled){if(t.touches.length===2&&this.initialPinchDistance!==null){t.preventDefault();const e=this.getPinchDistance(t.touches),n=this.initialPinchDistance/e;this.camera.position.z=this.initialCameraZ*n,this.camera.position.y=this.initialCameraY*n,this.camera.position.z=Math.max(5,Math.min(40,this.camera.position.z)),this.camera.position.y=Math.max(5,Math.min(30,this.camera.position.y)),this.camera.lookAt(0,0,0)}else if(t.touches.length===1&&this.ball&&typeof this.ball.onPointerMove=="function"){const e=t.touches[0];this.ball.onPointerMove({clientX:e.clientX,clientY:e.clientY,preventDefault:()=>{}})}}}onTouchEnd(t){if(this.enabled&&(t.touches.length<2&&(this.initialPinchDistance=null,this.initialCameraZ=null,this.initialCameraY=null),t.changedTouches.length===1&&t.touches.length===0&&this.ball&&typeof this.ball.onPointerUp=="function")){const e=t.changedTouches[0];this.ball.onPointerUp({clientX:e.clientX,clientY:e.clientY,preventDefault:()=>{}})}}getPinchDistance(t){const e=t[0].clientX-t[1].clientX,n=t[0].clientY-t[1].clientY;return Math.sqrt(e*e+n*n)}}class Xb{constructor(){const t=window.AudioContext||window.webkitAudioContext;if(!t){console.warn("Web Audio API not supported in this browser");return}this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=.5,this.masterGain.connect(this.ctx.destination)}_createOscillator(t,e,n,i,s,o=null){if(!this.ctx)return;const a=this.ctx.createOscillator(),l=this.ctx.createGain();if(a.type=t,a.frequency.setValueAtTime(e,n),l.gain.setValueAtTime(s,n),l.gain.exponentialRampToValueAtTime(.01,n+i),a.connect(l),o){const c=this.ctx.createPanner();c.panningModel="HRTF",c.distanceModel="inverse",c.refDistance=1,c.maxDistance=1e4,c.rolloffFactor=1,c.positionX.value=o.x||0,c.positionY.value=o.y||0,c.positionZ.value=o.z||0,l.connect(c),c.connect(this.masterGain)}else l.connect(this.masterGain);return a.start(n),a.stop(n+i),{osc:a,gain:l}}playBounce(t=0,e=0,n=0,i=1){if(!this.ctx)return;this.ctx.state==="suspended"&&this.ctx.resume();const s=this.ctx.currentTime,o=Math.min(Math.max(i,.1),2);this._createOscillator("triangle",150*o,s,.1,.8,{x:t,y:e,z:n}),this._createOscillator("sine",300*o,s,.15,.5,{x:t,y:e,z:n})}playSpeedRamp(t=0,e=0,n=0){if(!this.ctx)return;this.ctx.state==="suspended"&&this.ctx.resume();const i=this.ctx.currentTime,s=this.ctx.createOscillator(),o=this.ctx.createGain();s.type="sawtooth",s.frequency.setValueAtTime(200,i),s.frequency.linearRampToValueAtTime(800,i+.3),o.gain.setValueAtTime(0,i),o.gain.linearRampToValueAtTime(.6,i+.1),o.gain.linearRampToValueAtTime(0,i+.4);const a=this.ctx.createPanner();a.panningModel="HRTF",a.positionX.value=t,a.positionY.value=e,a.positionZ.value=n,s.connect(o),o.connect(a),a.connect(this.masterGain),s.start(i),s.stop(i+.4)}playPortalWarp(t=0,e=0,n=0){if(!this.ctx)return;this.ctx.state==="suspended"&&this.ctx.resume();const i=this.ctx.currentTime,s=this.ctx.createOscillator(),o=this.ctx.createGain();s.type="sine",s.frequency.setValueAtTime(600,i),s.frequency.exponentialRampToValueAtTime(50,i+.5),o.gain.setValueAtTime(.8,i),o.gain.exponentialRampToValueAtTime(.01,i+.5);const a=this.ctx.createPanner();a.panningModel="HRTF",a.positionX.value=t,a.positionY.value=e,a.positionZ.value=n,s.connect(o),o.connect(a),a.connect(this.masterGain),s.start(i),s.stop(i+.5)}playLootWheelTick(){if(!this.ctx)return;this.ctx.state==="suspended"&&this.ctx.resume();const t=this.ctx.currentTime;this._createOscillator("square",800,t,.05,.3)}playVictoryFanfare(){if(!this.ctx)return;this.ctx.state==="suspended"&&this.ctx.resume();const t=this.ctx.currentTime;[{freq:440,time:0},{freq:554.37,time:.15},{freq:659.25,time:.3},{freq:880,time:.5}].forEach(n=>{this._createOscillator("square",n.freq,t+n.time,.2,.4)})}updateListener(t){if(!this.ctx||!t)return;const e=this.ctx.listener,n=t.position;e.positionX!==void 0?(e.positionX.value=n.x,e.positionY.value=n.y,e.positionZ.value=n.z):e.setPosition&&e.setPosition(n.x,n.y,n.z);const i=new N;t.getWorldDirection(i),e.forwardX!==void 0?(e.forwardX.value=i.x,e.forwardY.value=i.y,e.forwardZ.value=i.z,e.upX.value=t.up.x,e.upY.value=t.up.y,e.upZ.value=t.up.z):e.setOrientation&&e.setOrientation(i.x,i.y,i.z,t.up.x,t.up.y,t.up.z)}}class $b{constructor(){this.streak=parseInt(localStorage.getItem("raidball_daily_streak")||"0",10),this.lastClaimDate=localStorage.getItem("raidball_last_claim_date")||null,this.rewards=[{day:1,type:"gold",amount:100,name:"100 Gold"},{day:2,type:"xp",amount:500,name:"500 XP"},{day:3,type:"gold",amount:300,name:"300 Gold"},{day:4,type:"blueprint",blueprintId:"chocolate_cow",name:"Blueprint: Chocolate Cow"},{day:5,type:"xp",amount:1500,name:"1500 XP"},{day:6,type:"blueprint",blueprintId:"disco_mode",name:"Blueprint: Disco Mode"},{day:7,type:"blueprint",blueprintId:"invisiball",name:"Blueprint: Invisiball"}],this.init()}init(){this.canClaimToday()&&this.renderModal()}canClaimToday(){if(!this.lastClaimDate)return!0;const t=new Date(this.lastClaimDate),e=new Date,n=new Date(t.getFullYear(),t.getMonth(),t.getDate()),i=new Date(e.getFullYear(),e.getMonth(),e.getDate()),s=Math.abs(i-n),o=Math.floor(s/(1e3*60*60*24));return o===1?!0:o>1?(this.streak=0,!0):!1}claimReward(){if(!this.canClaimToday())return;const t=this.streak%7,e=this.rewards[t];console.log(`[DailyLootCalendar] Claimed: ${e.name}`),this.streak+=1,this.lastClaimDate=new Date().toISOString(),localStorage.setItem("raidball_daily_streak",this.streak.toString()),localStorage.setItem("raidball_last_claim_date",this.lastClaimDate),this.closeModal()}renderModal(){this.container=document.createElement("div"),this.container.id="daily-loot-calendar",this.container.style.position="absolute",this.container.style.top="50%",this.container.style.left="50%",this.container.style.transform="translate(-50%, -50%)",this.container.style.backgroundColor="rgba(20, 20, 30, 0.95)",this.container.style.border="2px solid #00e5ff",this.container.style.borderRadius="12px",this.container.style.padding="24px",this.container.style.color="#fff",this.container.style.fontFamily="monospace",this.container.style.zIndex="9999",this.container.style.textAlign="center",this.container.style.boxShadow="0 0 20px #00e5ff";let t=`<h2>Daily Streak: ${this.streak}</h2><div style="display:flex; gap:10px; margin: 20px 0;">`;this.rewards.forEach((e,n)=>{const i=n===this.streak%7,s=n<this.streak%7;t+=`
                <div style="padding:10px; background:${i?"#00e5ff":s?"#444":"#222"}; border:${i?"2px solid #fff":"2px solid transparent"}; border-radius:8px; width:80px;">
                    <div>Day ${e.day}</div>
                    <div style="font-size:0.8em; margin-top:5px;">${e.name}</div>
                </div>
            `}),t+='</div><button id="claim-btn" style="padding:10px 20px; font-size:16px; background:#00e5ff; color:#000; border:none; border-radius:4px; cursor:pointer;">Claim Reward</button>',this.container.innerHTML=t,document.body.appendChild(this.container),document.getElementById("claim-btn").addEventListener("click",()=>this.claimReward())}closeModal(){this.container&&this.container.parentNode&&this.container.parentNode.removeChild(this.container)}}class Yb{constructor(t=null){this.socket=t,this.currentMatchId=null,this.roomId=null,this.recording=!1,this.matchData={frames:[],events:[]},this.playbackState={playing:!1,currentTime:0,duration:0,frameIndex:0},this.loadLocalHistory()}startRecording(t){this.currentMatchId=`match_${Date.now()}`,this.roomId=t,this.recording=!0,this.matchData={frames:[],events:[]},this.startTime=performance.now()}stopRecording(){this.recording&&(this.recording=!1,this.playbackState.duration=performance.now()-this.startTime,this.saveToLocal(),this.syncToServer())}recordFrame(t,e){if(!this.recording)return;const n=performance.now()-this.startTime;this.matchData.frames.push({time:n,p:{x:t.x,y:t.y,z:t.z},v:e?{x:e.x,y:e.y,z:e.z}:{x:0,y:0,z:0}})}recordEvent(t,e){if(!this.recording)return;const n=performance.now()-this.startTime;this.matchData.events.push({time:n,type:t,data:e})}saveToLocal(){if(this.currentMatchId)try{const t=JSON.parse(localStorage.getItem("raidball_match_history")||"{}");t[this.currentMatchId]={roomId:this.roomId,data:this.matchData,duration:this.playbackState.duration,timestamp:Date.now()},localStorage.setItem("raidball_match_history",JSON.stringify(t))}catch(t){console.warn("[MatchHistoryStore] Failed to save local history:",t)}}syncToServer(){this.socket&&typeof this.socket.emit=="function"&&this.currentMatchId&&this.socket.emit("match_history_sync",{matchId:this.currentMatchId,roomId:this.roomId,data:this.matchData})}loadLocalHistory(){try{this.history=JSON.parse(localStorage.getItem("raidball_match_history")||"{}")}catch{this.history={}}}loadReplay(t){const e=this.history[t];return e?(this.matchData=e.data,this.playbackState.duration=e.duration,this.playbackState.currentTime=0,this.playbackState.frameIndex=0,this.playbackState.playing=!1,!0):!1}play(){this.playbackState.playing=!0}pause(){this.playbackState.playing=!1}seek(t){this.playbackState.currentTime=Math.max(0,Math.min(t,this.playbackState.duration)),this.playbackState.frameIndex=this.matchData.frames.findIndex(e=>e.time>=this.playbackState.currentTime),this.playbackState.frameIndex===-1&&(this.playbackState.frameIndex=Math.max(0,this.matchData.frames.length-1))}getPlaybackFrame(){return this.matchData.frames.length===0?null:this.matchData.frames[this.playbackState.frameIndex]}}class jb{constructor(t,e,n){this.scene=t,this.camera=e,this.socket=n,this.pings=[],this.raycaster=new Cv,this.mouse=new ot,this.initUI(),this.setupSocketListeners(),this.setupPingListener()}initUI(){this.container=document.createElement("div"),this.container.style.position="absolute",this.container.style.bottom="20px",this.container.style.left="20px",this.container.style.width="300px",this.container.style.height="200px",this.container.style.display="flex",this.container.style.flexDirection="column",this.container.style.background="rgba(0, 0, 0, 0.7)",this.container.style.border="1px solid #00e5ff",this.container.style.borderRadius="8px",this.container.style.color="#fff",this.container.style.fontFamily="monospace",this.container.style.zIndex="100",this.container.style.pointerEvents="auto",document.body.appendChild(this.container),this.chatLog=document.createElement("div"),this.chatLog.style.flex="1",this.chatLog.style.overflowY="auto",this.chatLog.style.padding="10px",this.container.appendChild(this.chatLog),this.inputRow=document.createElement("div"),this.inputRow.style.display="flex",this.inputRow.style.borderTop="1px solid #00e5ff",this.container.appendChild(this.inputRow),this.input=document.createElement("input"),this.input.type="text",this.input.placeholder="Type to chat...",this.input.style.flex="1",this.input.style.background="transparent",this.input.style.border="none",this.input.style.color="#fff",this.input.style.padding="8px",this.input.style.outline="none",this.inputRow.appendChild(this.input),this.input.addEventListener("keypress",e=>{e.key==="Enter"&&this.input.value.trim()!==""&&(this.sendChat(this.input.value.trim()),this.input.value="")}),this.container.addEventListener("pointerdown",e=>e.stopPropagation()),this.pingToolbar=document.createElement("div"),this.pingToolbar.style.position="absolute",this.pingToolbar.style.bottom="230px",this.pingToolbar.style.left="20px",this.pingToolbar.style.display="flex",this.pingToolbar.style.gap="10px",this.pingToolbar.style.zIndex="100",this.pingToolbar.addEventListener("pointerdown",e=>e.stopPropagation()),document.body.appendChild(this.pingToolbar),this.activePingType=null,[{type:"defend",label:"🛡️ Defend Here",color:"#3b82f6"},{type:"attack",label:"⚔️ Attack Slot",color:"#ef4444"},{type:"trap",label:"👻 Place Trap",color:"#8b5cf6"}].forEach(e=>{const n=document.createElement("button");n.innerText=e.label,n.style.background="rgba(0, 0, 0, 0.7)",n.style.border=`1px solid ${e.color}`,n.style.color=e.color,n.style.padding="5px 10px",n.style.cursor="pointer",n.style.borderRadius="4px",n.style.outline="none",n.onclick=()=>{this.activePingType=e.type,this.addLog(`Ping mode: ${e.label}. Click in world!`,"#aaa")},this.pingToolbar.appendChild(n)})}sendChat(t){this.socket&&typeof this.socket.emit=="function"&&this.socket.emit("faction:chat",{text:t}),this.addLog(`You: ${t}`,"#fff")}addLog(t,e="#fff"){const n=document.createElement("div");n.innerText=t,n.style.color=e,n.style.marginBottom="4px",this.chatLog.appendChild(n),this.chatLog.scrollTop=this.chatLog.scrollHeight}setupSocketListeners(){!this.socket||typeof this.socket.on!="function"||(this.socket.on("faction:chat",t=>{t.senderId!==this.socket.id&&this.addLog(`Teammate: ${t.text}`,"#00e5ff")}),this.socket.on("faction:ping",t=>{this.spawnPing3D(t.type,t.position),this.addLog(`Teammate pinged: ${t.type}`,"#ffaa00")}))}setupPingListener(){window.addEventListener("pointerdown",t=>{if(!this.activePingType)return;this.mouse.x=t.clientX/window.innerWidth*2-1,this.mouse.y=-(t.clientY/window.innerHeight)*2+1,this.raycaster.setFromCamera(this.mouse,this.camera);const e=new qn(new N(0,1,0),0),n=new N;this.raycaster.ray.intersectPlane(e,n)&&(this.sendPing(this.activePingType,n),this.spawnPing3D(this.activePingType,n),this.activePingType=null)})}sendPing(t,e){this.socket&&typeof this.socket.emit=="function"&&this.socket.emit("faction:ping",{type:t,position:{x:e.x,y:e.y,z:e.z}})}spawnPing3D(t,e){let n=16777215,i="?";t==="defend"&&(n=3900150,i="D"),t==="attack"&&(n=15680580,i="A"),t==="trap"&&(n=9133302,i="T");const s=document.createElement("canvas");s.width=64,s.height=64;const o=s.getContext("2d");o.fillStyle=`#${n.toString(16).padStart(6,"0")}`,o.beginPath(),o.arc(32,32,28,0,Math.PI*2),o.fill(),o.fillStyle="#fff",o.font="bold 32px sans-serif",o.textAlign="center",o.textBaseline="middle",o.fillText(i,32,32);const a=new q0(s),l=new kh({map:a,color:16777215,transparent:!0}),c=new k0(l);c.position.set(e.x,e.y+1,e.z),c.scale.set(1.5,1.5,1.5),this.scene.add(c),this.pings.push({mesh:c,time:Date.now()}),setTimeout(()=>{this.scene.remove(c),c.material.map&&c.material.map.dispose(),c.material.dispose()},5e3)}}class Kb{constructor(t=document.body){this.container=t,this.factions=[],this.bracketType="single",this.rounds=[],this.prizePool=0,this.uiElement=null,this.initUI()}initUI(){this.uiElement=document.createElement("div"),this.uiElement.id="tournament-bracket-overlay",this.uiElement.style.position="absolute",this.uiElement.style.top="0",this.uiElement.style.left="0",this.uiElement.style.width="100%",this.uiElement.style.height="100%",this.uiElement.style.backgroundColor="rgba(5, 8, 17, 0.95)",this.uiElement.style.color="#00e5ff",this.uiElement.style.fontFamily="monospace",this.uiElement.style.display="none",this.uiElement.style.zIndex="1000",this.uiElement.style.padding="40px",this.uiElement.style.boxSizing="border-box",this.container.appendChild(this.uiElement)}show(){this.uiElement||this.initUI(),this.uiElement.style.display="block",this.render()}hide(){this.uiElement&&(this.uiElement.style.display="none")}seedTournament(t,e="single",n=5e4){this.factions=t,this.bracketType=e,this.prizePool=n,this.generateRounds(),this.render()}generateRounds(){this.rounds=[];let t=[...this.factions];for(;t.length>1;){const e=[];for(let n=0;n<t.length;n+=2)t[n+1]?e.push({p1:t[n],p2:t[n+1],winner:null}):e.push({p1:t[n],p2:{name:"BYE",id:"bye"},winner:t[n]});this.rounds.push(e),t=e.map(n=>({name:"TBD",id:"tbd"}))}}progressMatch(t,e,n){if(this.rounds[t]&&this.rounds[t][e]){const i=this.rounds[t][e];if(i.p1.id===n?i.winner=i.p1:i.p2.id===n&&(i.winner=i.p2),this.rounds[t+1]){const s=Math.floor(e/2),o=this.rounds[t+1][s];e%2===0?o.p1=i.winner:o.p2=i.winner}this.render()}}distributePrizes(){const t={1:this.prizePool*.6,2:this.prizePool*.25,3:this.prizePool*.15};return console.log(`[TournamentBracketEngine] Prize Distributed: ${JSON.stringify(t)}`),t}render(){if(!this.uiElement)return;const t=`FACTION TOURNAMENT - ${this.bracketType.toUpperCase()} ELIMINATION`;this.uiElement.innerHTML=`
            <h1 style="text-align: center; text-shadow: 0 0 15px #00e5ff; font-size: 2.5em; margin-bottom: 10px; text-transform: uppercase;">${t}</h1>
            <h3 style="text-align: center; color: #ff0055; text-shadow: 0 0 10px #ff0055; margin-bottom: 40px;">PRIZE POOL: ${this.prizePool.toLocaleString()} GOLD</h3>
            
            <div style="display: flex; justify-content: space-around; overflow-x: auto; padding-bottom: 60px;">
                ${this.rounds.map((n,i)=>`
                    <div style="display: flex; flex-direction: column; justify-content: space-around; min-width: 200px; margin: 0 20px;">
                        <h4 style="text-align: center; border-bottom: 2px solid rgba(0, 229, 255, 0.5); padding-bottom: 10px; margin-bottom: 20px; color: #fff;">Round ${i+1}</h4>
                        ${n.map(s=>`
                            <div style="background: rgba(0, 229, 255, 0.05); border: 1px solid rgba(0, 229, 255, 0.3); margin: 10px 0; padding: 15px; border-radius: 8px; box-shadow: 0 4px 15px rgba(0,0,0,0.5);">
                                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
                                    <span style="color: ${s.winner&&s.winner.id===s.p1.id?"#00ffaa":s.winner?"#555":"#fff"}; font-weight: ${s.winner&&s.winner.id===s.p1.id?"bold":"normal"};">
                                        ${s.p1?s.p1.name:"TBD"}
                                    </span>
                                </div>
                                <div style="height: 1px; background: rgba(255,255,255,0.1); margin: 5px 0;"></div>
                                <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 10px;">
                                    <span style="color: ${s.winner&&s.winner.id===s.p2.id?"#00ffaa":s.winner?"#555":"#fff"}; font-weight: ${s.winner&&s.winner.id===s.p2.id?"bold":"normal"};">
                                        ${s.p2?s.p2.name:"TBD"}
                                    </span>
                                </div>
                            </div>
                        `).join("")}
                    </div>
                `).join("")}
            </div>
            
            <button id="tb-close-btn" style="position: absolute; bottom: 30px; left: 50%; transform: translateX(-50%); padding: 15px 40px; background: transparent; border: 2px solid #ff0055; color: #ff0055; font-family: monospace; font-size: 1.2em; font-weight: bold; cursor: pointer; border-radius: 5px; text-shadow: 0 0 8px rgba(255,0,85,0.5); box-shadow: inset 0 0 10px rgba(255,0,85,0.2), 0 0 15px rgba(255,0,85,0.3); transition: all 0.2s;">
                CLOSE BRACKET
            </button>
        `;const e=this.uiElement.querySelector("#tb-close-btn");e&&(e.addEventListener("mouseover",()=>{e.style.background="rgba(255, 0, 85, 0.1)"}),e.addEventListener("mouseout",()=>{e.style.background="transparent"}),e.addEventListener("click",()=>this.hide()))}}const aa={},Zb=(aa==null?void 0:aa.VITE_SERVER_URL)||`${location.protocol}//${location.hostname}:8083`;class Jb{constructor(){this.container=document.getElementById("app"),this.ui=new y_({container:document.body}),this.leaderboardTicker=new Hb({container:document.body}),this.scene=new zh,this.scene.background=new It(329745),this.scene.fog=new Na(329745,.03),this.camera=new Ze(60,window.innerWidth/window.innerHeight,.1,1e3),this.camera.position.set(0,12,16),this.camera.lookAt(0,0,0),this.renderer=new B0({antialias:!0}),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.shadowMap.enabled=!0,this.container.appendChild(this.renderer.domElement),this.ambientLight=new Av(16777215,.6),this.scene.add(this.ambientLight);const t=new Tv(58879,1.5);t.position.set(10,20,10),t.castShadow=!0,this.scene.add(t),this.world=new Kx,this.world.gravity.set(0,-9.81,0),this.grid=new o_(this.scene),this.ball=new i_(this.scene,this.world,this.camera,this.renderer.domElement),this.particles=new _b(this.scene),this.cameraShake=new Eb(this.camera),this.disco=new wb(this.scene,this.ambientLight),this.clutchCam=new bb(this.camera),this.confetti=new Lb(this.scene),this.splat=new Cb(this.scene),this.sound=new Ib,this.soundFX=new Xb,this.spiritTrapFX=Ub;try{this.postProcessing=new Bb(this.renderer,this.scene,this.camera)}catch(e){console.warn("[INT] post-processing unavailable, falling back to direct render",e),this.postProcessing=null}this.gameLoop=new Gb,this.turnManager=new Vb([],2),this.storage=Ds,this.mobileControls=new qb(this.camera,this.renderer.domElement,this.ball),this.dailyLoot=new $b,this.networkConnected=!1,this.bootstrapNetwork(),this.shaderStudio=new Wb(this.ball,this.particles),this.matchHistory=new Yb(this.socket),this.tournamentBracket=new Kb(document.body),this.grid.placePrefab("hole",5,8),this.grid.placePrefab("wall",3,4),this.grid.placePrefab("wall",6,4),this.grid.placePrefab("ramp",5,2,0),this.tutorial=new x_(document.body),this.tutorial.start(),window.addEventListener("resize",()=>this.onWindowResize()),this.animate()}bootstrapNetwork(){try{if(this.socket=pb||null,!this.socket)return;this.stateSync=new mb(this.scene),this.lobby=new xb(this.socket),this.spectator=new gb(this.camera),this.distractions=new yb(this.socket),this.factionChat=new jb(this.scene,this.camera,this.socket),typeof this.socket.connect=="function"&&(this.socket.connect(Zb),this.networkConnected=!0)}catch(t){console.warn("[INT] network layer offline — running standalone",t),this.networkConnected=!1}}onWindowResize(){this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight)}animate(){requestAnimationFrame(()=>this.animate()),this.world.step(1/60),this.ball.updateMeshPosition(),typeof this.particles.update=="function"&&this.particles.update(1/60),typeof this.cameraShake.update=="function"&&this.cameraShake.update(1/60),typeof this.disco.update=="function"&&this.disco.update(performance.now()/1e3),typeof this.confetti.update=="function"&&this.confetti.update(1/60),this.shaderStudio&&this.shaderStudio.update(1/60),this.soundFX&&this.soundFX.updateListener(this.camera),this.postProcessing&&typeof this.postProcessing.render=="function"?this.postProcessing.render():this.renderer.render(this.scene,this.camera)}}new Jb;
