import{C as T}from"./vendor-three-math-fv0enU3x.js";const f="187",d=0,b=1,h=2,A=1,E=2,v=3,G=0,B=1,y=2,D=0,M=1,x=2,N=3,P=4,U=5,w=100,I=101,L=102,O=103,k=104,q=200,V=201,W=202,H=203,X=204,j=205,z=206,K=207,Y=208,Z=209,J=210,Q=211,$=212,aa=213,ta=214,n=0,e=1,c=2,r=3,i=4,l=5,p=6,_=7,sa=0,oa=1,na=2,ea=0,ca=1,ra=2,ia=3,la=4,pa=5,_a=6,ua=7,ma=300,Ca=301,Fa=302,Ta=303,Sa=304,Ra=1e3,ga=1001,fa=1002,da=1003,ba=1004,ha=1005,Aa=1006,Ea=1007,va=1008,Ga=1009,Ba=1010,ya=1011,Da=1012,Ma=1013,xa=1014,Na=1015,Pa=1016,Ua=1017,wa=1018,Ia=1020,La=35902,Oa=35899,ka=1021,qa=1022,Va=1023,Wa=1026,Ha=1027,Xa=1028,ja=1029,za=1030,Ka=1031,Ya=1033,Za=33776,Ja=33777,Qa=33778,$a=33779,at=35840,tt=35841,st=35842,ot=35843,nt=36196,et=37492,ct=37496,rt=37488,it=37489,lt=37490,pt=37491,_t=37808,ut=37809,mt=37810,Ct=37811,Ft=37812,Tt=37813,St=37814,Rt=37815,gt=37816,ft=37817,dt=37818,bt=37819,ht=37820,At=37821,Et=36492,vt=36494,Gt=36495,Bt=36283,yt=36284,Dt=36285,Mt=36286,xt=3200,Nt=0,Pt=1,Ut="",wt="srgb",It="srgb-linear",Lt="linear",Ot="srgb",kt=7680,qt=519,Vt=512,Wt=513,Ht=514,Xt=515,jt=516,zt=517,Kt=518,Yt=519,Zt=35044,Jt="300 es",Qt=2e3,$t=2001;function as(a){for(let t=a.length-1;t>=0;--t)if(a[t]>=65535)return!0;return!1}function S(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function ts(){const a=S("canvas");return a.style.display="block",a}const u={};function ss(...a){const t="THREE."+a.shift();console.log(t,...a)}function m(a){const t=a[0];if(typeof t=="string"&&t.startsWith("TSL:")){const s=a[1];s&&s.isStackTrace?a[0]+=" "+s.getLocation():a[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return a}function R(...a){a=m(a);const t="THREE."+a.shift();{const s=a[0];s&&s.isStackTrace?console.warn(s.getError(t)):console.warn(t,...a)}}function os(...a){a=m(a);const t="THREE."+a.shift();{const s=a[0];s&&s.isStackTrace?console.error(s.getError(t)):console.error(t,...a)}}function ns(...a){const t=a.join(" ");t in u||(u[t]=!0,R(...a))}function es(a,t,s){return new Promise(function(C,F){function o(){switch(a.clientWaitSync(t,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:F();break;case a.TIMEOUT_EXPIRED:setTimeout(o,s);break;default:C()}}setTimeout(o,s)})}const cs={[n]:n,[c]:p,[i]:i,[r]:l,[e]:e,[p]:c,[_]:_,[l]:r},rs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},is={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new T(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};export{qa as $,Ct as A,mt as B,ut as C,_t as D,pt as E,Na as F,lt as G,ct as H,it as I,rt as J,et as K,Aa as L,nt as M,Ut as N,st as O,at as P,ot as Q,Dt as R,Zt as S,tt as T,$a as U,Qa as V,Qt as W,Ja as X,Za as Y,Ya as Z,Va as _,as as a,Z as a$,Ka as a0,za as a1,ja as a2,Xa as a3,ka as a4,Oa as a5,La as a6,Ma as a7,xa as a8,wa as a9,la as aA,ia as aB,ra as aC,ca as aD,Yt as aE,Jt as aF,v as aG,A as aH,na as aI,oa as aJ,sa as aK,y as aL,M as aM,Nt as aN,Pt as aO,E as aP,Kt as aQ,Xt as aR,r as aS,L as aT,I as aU,w as aV,ta as aW,aa as aX,$ as aY,Q as aZ,K as a_,Ua as aa,Pa as ab,ya as ac,Da as ad,Ba as ae,Ga as af,Ca as ag,Fa as ah,va as ai,D as aj,B as ak,ga as al,ma as am,fa as an,Ra as ao,da as ap,Wa as aq,Ha as ar,G as as,Ta as at,Sa as au,Ia as av,ea as aw,pa as ax,ua as ay,_a as az,ns as b,j as b0,H as b1,z as b2,Y as b3,J as b4,X as b5,W as b6,V as b7,q as b8,_ as b9,ss as bA,es as bB,qt as bC,kt as bD,xt as bE,rs as bF,is as bG,p as ba,l as bb,i as bc,c as bd,e as be,n as bf,d as bg,b as bh,h as bi,U as bj,P as bk,N as bl,x as bm,cs as bn,O as bo,k as bp,Ea as bq,ha as br,ba as bs,zt as bt,jt as bu,Ht as bv,Wt as bw,Vt as bx,ts as by,f as bz,It as c,wt as d,os as e,Ot as f,Lt as g,$t as h,S as i,Mt as j,yt as k,Bt as l,Gt as m,vt as n,Et as o,At as p,ht as q,bt as r,dt as s,ft as t,gt as u,Rt as v,R as w,St as x,Tt as y,Ft as z};
//# sourceMappingURL=vendor-three-base-Des3d3--.js.map
