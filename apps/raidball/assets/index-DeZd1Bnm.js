(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(n){if(n.ep)return;n.ep=!0;const s=e(n);fetch(n.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const za="165",ig={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ng={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},yf=0,xc=1,xf=2,sg=3,rg=0,ch=1,hh=2,Bi=3,hn=0,Je=1,Ce=2,on=0,as=1,hs=2,vc=3,_c=4,vf=5,An=100,_f=101,bf=102,wf=103,Mf=104,Sf=200,Ef=201,Tf=202,Af=203,La=204,Na=205,Cf=206,Rf=207,Pf=208,If=209,Lf=210,Nf=211,Df=212,Uf=213,Of=214,Bf=0,Ff=1,zf=2,Nr=3,kf=4,Vf=5,Gf=6,Hf=7,eo=0,Wf=1,qf=2,an=0,Xf=1,$f=2,Yf=3,dh=4,Zf=5,jf=6,Kf=7,bc="attached",Jf="detached",ka=300,dn=301,Pn=302,Dr=303,Ur=304,Qs=306,Or=1e3,vi=1001,Br=1002,ke=1003,uh=1004,og=1004,Hs=1005,ag=1005,Pe=1006,Ar=1007,lg=1007,Fi=1008,cg=1008,un=1009,Qf=1010,tp=1011,Fr=1012,fh=1013,ds=1014,ui=1015,io=1016,ph=1017,mh=1018,us=1020,ep=35902,ip=1021,np=1022,si=1023,sp=1024,rp=1025,ls=1026,fs=1027,gh=1028,yh=1029,op=1030,xh=1031,vh=1033,va=33776,_a=33777,ba=33778,wa=33779,wc=35840,Mc=35841,Sc=35842,Ec=35843,Tc=36196,Ac=37492,Cc=37496,Rc=37808,Pc=37809,Ic=37810,Lc=37811,Nc=37812,Dc=37813,Uc=37814,Oc=37815,Bc=37816,Fc=37817,zc=37818,kc=37819,Vc=37820,Gc=37821,Ma=36492,Hc=36494,Wc=36495,ap=36283,qc=36284,Xc=36285,$c=36286,lp=2200,cp=2201,hp=2202,zr=2300,Da=2301,Sa=2302,ns=2400,ss=2401,kr=2402,Va=2500,_h=2501,hg=0,dg=1,ug=2,dp=3200,up=3201,In=0,fp=1,nn="",hi="srgb",mn="srgb-linear",Ga="display-p3",no="display-p3-linear",Vr="linear",ue="srgb",Gr="rec709",Hr="p3",fg=0,Qn=7680,pg=7681,mg=7682,gg=7683,yg=34055,xg=34056,vg=5386,_g=512,bg=513,wg=514,Mg=515,Sg=516,Eg=517,Tg=518,Yc=519,pp=512,mp=513,gp=514,bh=515,yp=516,xp=517,vp=518,_p=519,Wr=35044,bp=35048,Ag=35040,Cg=35045,Rg=35049,Pg=35041,Ig=35046,Lg=35050,Ng=35042,Dg="100",Zc="300 es",zi=2e3,qr=2001;class gn{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const n=this._listeners[t];if(n!==void 0){const s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let s=0,r=n.length;s<r;s++)n[s].call(this,t);t.target=null}}}const Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let fd=1234567;const cs=Math.PI/180,js=180/Math.PI;function fi(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ve[o&255]+Ve[o>>8&255]+Ve[o>>16&255]+Ve[o>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[i&255]+Ve[i>>8&255]+Ve[i>>16&255]+Ve[i>>24&255]).toLowerCase()}function be(o,t,e){return Math.max(t,Math.min(e,o))}function wh(o,t){return(o%t+t)%t}function Ug(o,t,e,i,n){return i+(o-t)*(n-i)/(e-t)}function Og(o,t,e){return o!==t?(e-o)/(t-o):0}function Cr(o,t,e){return(1-e)*o+e*t}function Bg(o,t,e,i){return Cr(o,t,1-Math.exp(-e*i))}function Fg(o,t=1){return t-Math.abs(wh(o,t*2)-t)}function zg(o,t,e){return o<=t?0:o>=e?1:(o=(o-t)/(e-t),o*o*(3-2*o))}function kg(o,t,e){return o<=t?0:o>=e?1:(o=(o-t)/(e-t),o*o*o*(o*(o*6-15)+10))}function Vg(o,t){return o+Math.floor(Math.random()*(t-o+1))}function Gg(o,t){return o+Math.random()*(t-o)}function Hg(o){return o*(.5-Math.random())}function Wg(o){o!==void 0&&(fd=o);let t=fd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function qg(o){return o*cs}function Xg(o){return o*js}function $g(o){return(o&o-1)===0&&o!==0}function Yg(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function Zg(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function jg(o,t,e,i,n){const s=Math.cos,r=Math.sin,a=s(e/2),l=r(e/2),c=s((t+i)/2),h=r((t+i)/2),u=s((t-i)/2),d=r((t-i)/2),f=s((i-t)/2),p=r((i-t)/2);switch(n){case"XYX":o.set(a*h,l*u,l*d,a*c);break;case"YZY":o.set(l*d,a*h,l*u,a*c);break;case"ZXZ":o.set(l*u,l*d,a*h,a*c);break;case"XZX":o.set(a*h,l*p,l*f,a*c);break;case"YXY":o.set(l*f,a*h,l*p,a*c);break;case"ZYZ":o.set(l*p,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Ke(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function qt(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const Kg={DEG2RAD:cs,RAD2DEG:js,generateUUID:fi,clamp:be,euclideanModulo:wh,mapLinear:Ug,inverseLerp:Og,lerp:Cr,damp:Bg,pingpong:Fg,smoothstep:zg,smootherstep:kg,randInt:Vg,randFloat:Gg,randFloatSpread:Hg,seededRandom:Wg,degToRad:qg,radToDeg:Xg,isPowerOfTwo:$g,ceilPowerOfTwo:Yg,floorPowerOfTwo:Zg,setQuaternionFromProperEuler:jg,normalize:qt,denormalize:Ke};class j{constructor(t=0,e=0){j.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(be(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*i-r*n+t.x,this.y=s*n+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Wt{constructor(t,e,i,n,s,r,a,l,c){Wt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,r,a,l,c)}set(t,e,i,n,s,r,a,l,c){const h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,r=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],y=n[0],m=n[3],g=n[6],x=n[1],v=n[4],_=n[7],A=n[2],w=n[5],T=n[8];return s[0]=r*y+a*x+l*A,s[3]=r*m+a*v+l*w,s[6]=r*g+a*_+l*T,s[1]=c*y+h*x+u*A,s[4]=c*m+h*v+u*w,s[7]=c*g+h*_+u*T,s[2]=d*y+f*x+p*A,s[5]=d*m+f*v+p*w,s[8]=d*g+f*_+p*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*a*c-i*s*h+i*a*l+n*s*c-n*r*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*r-a*c,d=a*l-h*s,f=c*s-r*l,p=e*u+i*d+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/p;return t[0]=u*y,t[1]=(n*c-h*i)*y,t[2]=(a*i-n*r)*y,t[3]=d*y,t[4]=(h*e-n*l)*y,t[5]=(n*s-a*e)*y,t[6]=f*y,t[7]=(i*l-c*e)*y,t[8]=(r*e-i*s)*y,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,r,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*r+c*a)+r+t,-n*c,n*l,-n*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(xl.makeScale(t,e)),this}rotate(t){return this.premultiply(xl.makeRotation(-t)),this}translate(t,e){return this.premultiply(xl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const xl=new Wt;function wp(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}const Jg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function Ws(o,t){return new Jg[o](t)}function Xr(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function Mp(){const o=Xr("canvas");return o.style.display="block",o}const pd={};function Mh(o){o in pd||(pd[o]=!0,console.warn(o))}function Qg(o,t,e){return new Promise(function(i,n){function s(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:n();break;case o.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}const md=new Wt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),gd=new Wt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),vo={[mn]:{transfer:Vr,primaries:Gr,toReference:o=>o,fromReference:o=>o},[hi]:{transfer:ue,primaries:Gr,toReference:o=>o.convertSRGBToLinear(),fromReference:o=>o.convertLinearToSRGB()},[no]:{transfer:Vr,primaries:Hr,toReference:o=>o.applyMatrix3(gd),fromReference:o=>o.applyMatrix3(md)},[Ga]:{transfer:ue,primaries:Hr,toReference:o=>o.convertSRGBToLinear().applyMatrix3(gd),fromReference:o=>o.applyMatrix3(md).convertLinearToSRGB()}},t0=new Set([mn,no]),oe={enabled:!0,_workingColorSpace:mn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(o){if(!t0.has(o))throw new Error(`Unsupported working color space, "${o}".`);this._workingColorSpace=o},convert:function(o,t,e){if(this.enabled===!1||t===e||!t||!e)return o;const i=vo[t].toReference,n=vo[e].fromReference;return n(i(o))},fromWorkingColorSpace:function(o,t){return this.convert(o,this._workingColorSpace,t)},toWorkingColorSpace:function(o,t){return this.convert(o,t,this._workingColorSpace)},getPrimaries:function(o){return vo[o].primaries},getTransfer:function(o){return o===nn?Vr:vo[o].transfer}};function $s(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function vl(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let xs;class Sp{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{xs===void 0&&(xs=Xr("canvas")),xs.width=t.width,xs.height=t.height;const i=xs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=xs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Xr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let r=0;r<s.length;r++)s[r]=$s(s[r]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor($s(e[i]/255)*255):e[i]=$s(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let e0=0;class rs{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=fi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let r=0,a=n.length;r<a;r++)n[r].isDataTexture?s.push(_l(n[r].image)):s.push(_l(n[r]))}else s=_l(n);i.url=s}return e||(t.images[this.uuid]=i),i}}function _l(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?Sp.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let i0=0;class we extends gn{constructor(t=we.DEFAULT_IMAGE,e=we.DEFAULT_MAPPING,i=vi,n=vi,s=Pe,r=Fi,a=si,l=un,c=we.DEFAULT_ANISOTROPY,h=nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=fi(),this.name="",this.source=new rs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new j(0,0),this.repeat=new j(1,1),this.center=new j(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ka)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Or:t.x=t.x-Math.floor(t.x);break;case vi:t.x=t.x<0?0:1;break;case Br:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Or:t.y=t.y-Math.floor(t.y);break;case vi:t.y=t.y<0?0:1;break;case Br:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}we.DEFAULT_IMAGE=null;we.DEFAULT_MAPPING=ka;we.DEFAULT_ANISOTROPY=1;class ce{constructor(t=0,e=0,i=0,n=1){ce.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n+r[12]*s,this.y=r[1]*e+r[5]*i+r[9]*n+r[13]*s,this.z=r[2]*e+r[6]*i+r[10]*n+r[14]*s,this.w=r[3]*e+r[7]*i+r[11]*n+r[15]*s,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],y=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(c+1)/2,_=(f+1)/2,A=(g+1)/2,w=(h+d)/4,T=(u+y)/4,P=(p+m)/4;return v>_&&v>A?v<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(v),n=w/i,s=T/i):_>A?_<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(_),i=w/n,s=P/n):A<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(A),i=T/s,n=P/s),this.set(i,n,s,e),this}let x=Math.sqrt((m-p)*(m-p)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(u-y)/x,this.z=(d-h)/x,this.w=Math.acos((c+f+g-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ep extends gn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e);const n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new we(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const r=i.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new rs(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ci extends Ep{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Ha extends we{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ke,this.minFilter=ke,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class n0 extends Ci{constructor(t=1,e=1,i=1,n={}){super(t,e,n),this.isWebGLArrayRenderTarget=!0,this.depth=i,this.texture=new Ha(null,t,e,i),this.texture.isRenderTargetTexture=!0}}class Sh extends we{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ke,this.minFilter=ke,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class s0 extends Ci{constructor(t=1,e=1,i=1,n={}){super(t,e,n),this.isWebGL3DRenderTarget=!0,this.depth=i,this.texture=new Sh(null,t,e,i),this.texture.isRenderTargetTexture=!0}}let ri=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,r,a){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3];const d=s[r+0],f=s[r+1],p=s[r+2],y=s[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=y;return}if(u!==y||l!==d||c!==f||h!==p){let m=1-a;const g=l*d+c*f+h*p+u*y,x=g>=0?1:-1,v=1-g*g;if(v>Number.EPSILON){const A=Math.sqrt(v),w=Math.atan2(A,g*x);m=Math.sin(m*w)/A,a=Math.sin(a*w)/A}const _=a*x;if(l=l*m+d*_,c=c*m+f*_,h=h*m+p*_,u=u*m+y*_,m===1-a){const A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,s,r){const a=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=s[r],d=s[r+1],f=s[r+2],p=s[r+3];return t[e]=a*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-a*f,t[e+2]=c*p+h*f+a*d-l*u,t[e+3]=h*p-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,s=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(n/2),u=a(s/2),d=l(i/2),f=l(n/2),p=l(s/2);switch(r){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],s=e[8],r=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(r-n)*f}else if(i>a&&i>u){const f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+r)/f,this._z=(s+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-i-u);this._w=(s-c)/f,this._x=(n+r)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-i-a);this._w=(r-n)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(be(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,s=t._z,r=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+r*a+n*c-s*l,this._y=n*h+r*l+s*a-i*c,this._z=s*h+r*c+i*l-n*a,this._w=r*h-i*a-n*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,n=this._y,s=this._z,r=this._w;let a=r*t._w+i*t._x+n*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=i,this._y=n,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*i+e*this._x,this._y=f*n+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=r*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};class R{constructor(t=0,e=0,i=0){R.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yd.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=t.elements,r=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*r,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*r,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,s=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*n-a*i),h=2*(a*e-s*n),u=2*(s*i-r*e);return this.x=e+l*c+r*u-a*h,this.y=i+l*h+a*c-s*u,this.z=n+l*u+s*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,s=t.z,r=e.x,a=e.y,l=e.z;return this.x=n*l-s*a,this.y=s*r-i*l,this.z=i*a-n*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return bl.copy(this).projectOnVector(t),this.sub(bl)}reflect(t){return this.sub(bl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(be(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const bl=new R,yd=new ri;class Qe{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(_i.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(_i.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=_i.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,_i):_i.fromBufferAttribute(s,r),_i.applyMatrix4(t.matrixWorld),this.expandByPoint(_i);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_o.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_o.copy(i.boundingBox)),_o.applyMatrix4(t.matrixWorld),this.union(_o)}const n=t.children;for(let s=0,r=n.length;s<r;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,_i),_i.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(rr),bo.subVectors(this.max,rr),vs.subVectors(t.a,rr),_s.subVectors(t.b,rr),bs.subVectors(t.c,rr),xn.subVectors(_s,vs),vn.subVectors(bs,_s),Bn.subVectors(vs,bs);let e=[0,-xn.z,xn.y,0,-vn.z,vn.y,0,-Bn.z,Bn.y,xn.z,0,-xn.x,vn.z,0,-vn.x,Bn.z,0,-Bn.x,-xn.y,xn.x,0,-vn.y,vn.x,0,-Bn.y,Bn.x,0];return!wl(e,vs,_s,bs,bo)||(e=[1,0,0,0,1,0,0,0,1],!wl(e,vs,_s,bs,bo))?!1:(wo.crossVectors(xn,vn),e=[wo.x,wo.y,wo.z],wl(e,vs,_s,bs,bo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_i).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_i).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Wi=[new R,new R,new R,new R,new R,new R,new R,new R],_i=new R,_o=new Qe,vs=new R,_s=new R,bs=new R,xn=new R,vn=new R,Bn=new R,rr=new R,bo=new R,wo=new R,Fn=new R;function wl(o,t,e,i,n){for(let s=0,r=o.length-3;s<=r;s+=3){Fn.fromArray(o,s);const a=n.x*Math.abs(Fn.x)+n.y*Math.abs(Fn.y)+n.z*Math.abs(Fn.z),l=t.dot(Fn),c=e.dot(Fn),h=i.dot(Fn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const r0=new Qe,or=new R,Ml=new R;let We=class{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):r0.setFromPoints(t).getCenter(i);let n=0;for(let s=0,r=t.length;s<r;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;or.subVectors(t,this.center);const e=or.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(or,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ml.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(or.copy(t.center).add(Ml)),this.expandByPoint(or.copy(t.center).sub(Ml))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}};const qi=new R,Sl=new R,Mo=new R,_n=new R,El=new R,So=new R,Tl=new R;let tr=class{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=qi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qi.copy(this.origin).addScaledVector(this.direction,e),qi.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Sl.copy(t).add(e).multiplyScalar(.5),Mo.copy(e).sub(t).normalize(),_n.copy(this.origin).sub(Sl);const s=t.distanceTo(e)*.5,r=-this.direction.dot(Mo),a=_n.dot(this.direction),l=-_n.dot(Mo),c=_n.lengthSq(),h=Math.abs(1-r*r);let u,d,f,p;if(h>0)if(u=r*l-a,d=r*a-l,p=s*h,u>=0)if(d>=-p)if(d<=p){const y=1/h;u*=y,d*=y,f=u*(u+r*d+2*a)+d*(r*u+d+2*l)+c}else d=s,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-r*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(r*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=r>0?-s:s,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Sl).addScaledVector(Mo,d),f}intersectSphere(t,e){qi.subVectors(t.center,this.origin);const i=qi.dot(this.direction),n=qi.dot(qi)-i*i,s=t.radius*t.radius;if(n>s)return null;const r=Math.sqrt(s-n),a=i-r,l=i+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,r,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),i>r||s>n||((s>i||isNaN(i))&&(i=s),(r<n||isNaN(n))&&(n=r),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,qi)!==null}intersectTriangle(t,e,i,n,s){El.subVectors(e,t),So.subVectors(i,t),Tl.crossVectors(El,So);let r=this.direction.dot(Tl),a;if(r>0){if(n)return null;a=1}else if(r<0)a=-1,r=-r;else return null;_n.subVectors(this.origin,t);const l=a*this.direction.dot(So.crossVectors(_n,So));if(l<0)return null;const c=a*this.direction.dot(El.cross(_n));if(c<0||l+c>r)return null;const h=-a*_n.dot(Tl);return h<0?null:this.at(h/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};class Ut{constructor(t,e,i,n,s,r,a,l,c,h,u,d,f,p,y,m){Ut.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,r,a,l,c,h,u,d,f,p,y,m)}set(t,e,i,n,s,r,a,l,c,h,u,d,f,p,y,m){const g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=s,g[5]=r,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ut().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,n=1/ws.setFromMatrixColumn(t,0).length(),s=1/ws.setFromMatrixColumn(t,1).length(),r=1/ws.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,s=t.z,r=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const d=r*h,f=r*u,p=a*h,y=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-y*c,e[9]=-a*l,e[2]=y-d*c,e[6]=p+f*c,e[10]=r*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,p=c*h,y=c*u;e[0]=d+y*a,e[4]=p*a-f,e[8]=r*c,e[1]=r*u,e[5]=r*h,e[9]=-a,e[2]=f*a-p,e[6]=y+d*a,e[10]=r*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,p=c*h,y=c*u;e[0]=d-y*a,e[4]=-r*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=r*h,e[9]=y-d*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const d=r*h,f=r*u,p=a*h,y=a*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+y,e[1]=l*u,e[5]=y*c+d,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,f=r*c,p=a*l,y=a*c;e[0]=l*h,e[4]=y-d*u,e[8]=p*u+f,e[1]=u,e[5]=r*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-y*u}else if(t.order==="XZY"){const d=r*l,f=r*c,p=a*l,y=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+y,e[5]=r*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*h,e[10]=y*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(o0,t,a0)}lookAt(t,e,i){const n=this.elements;return li.subVectors(t,e),li.lengthSq()===0&&(li.z=1),li.normalize(),bn.crossVectors(i,li),bn.lengthSq()===0&&(Math.abs(i.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),bn.crossVectors(i,li)),bn.normalize(),Eo.crossVectors(li,bn),n[0]=bn.x,n[4]=Eo.x,n[8]=li.x,n[1]=bn.y,n[5]=Eo.y,n[9]=li.y,n[2]=bn.z,n[6]=Eo.z,n[10]=li.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,r=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],y=i[6],m=i[10],g=i[14],x=i[3],v=i[7],_=i[11],A=i[15],w=n[0],T=n[4],P=n[8],M=n[12],b=n[1],I=n[5],k=n[9],N=n[13],B=n[2],F=n[6],D=n[10],$=n[14],G=n[3],Q=n[7],mt=n[11],dt=n[15];return s[0]=r*w+a*b+l*B+c*G,s[4]=r*T+a*I+l*F+c*Q,s[8]=r*P+a*k+l*D+c*mt,s[12]=r*M+a*N+l*$+c*dt,s[1]=h*w+u*b+d*B+f*G,s[5]=h*T+u*I+d*F+f*Q,s[9]=h*P+u*k+d*D+f*mt,s[13]=h*M+u*N+d*$+f*dt,s[2]=p*w+y*b+m*B+g*G,s[6]=p*T+y*I+m*F+g*Q,s[10]=p*P+y*k+m*D+g*mt,s[14]=p*M+y*N+m*$+g*dt,s[3]=x*w+v*b+_*B+A*G,s[7]=x*T+v*I+_*F+A*Q,s[11]=x*P+v*k+_*D+A*mt,s[15]=x*M+v*N+_*$+A*dt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],r=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],y=t[7],m=t[11],g=t[15];return p*(+s*l*u-n*c*u-s*a*d+i*c*d+n*a*f-i*l*f)+y*(+e*l*f-e*c*d+s*r*d-n*r*f+n*c*h-s*l*h)+m*(+e*c*u-e*a*f-s*r*u+i*r*f+s*a*h-i*c*h)+g*(-n*a*h-e*l*u+e*a*d+n*r*u-i*r*d+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],y=t[13],m=t[14],g=t[15],x=u*m*c-y*d*c+y*l*f-a*m*f-u*l*g+a*d*g,v=p*d*c-h*m*c-p*l*f+r*m*f+h*l*g-r*d*g,_=h*y*c-p*u*c+p*a*f-r*y*f-h*a*g+r*u*g,A=p*u*l-h*y*l-p*a*d+r*y*d+h*a*m-r*u*m,w=e*x+i*v+n*_+s*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/w;return t[0]=x*T,t[1]=(y*d*s-u*m*s-y*n*f+i*m*f+u*n*g-i*d*g)*T,t[2]=(a*m*s-y*l*s+y*n*c-i*m*c-a*n*g+i*l*g)*T,t[3]=(u*l*s-a*d*s-u*n*c+i*d*c+a*n*f-i*l*f)*T,t[4]=v*T,t[5]=(h*m*s-p*d*s+p*n*f-e*m*f-h*n*g+e*d*g)*T,t[6]=(p*l*s-r*m*s-p*n*c+e*m*c+r*n*g-e*l*g)*T,t[7]=(r*d*s-h*l*s+h*n*c-e*d*c-r*n*f+e*l*f)*T,t[8]=_*T,t[9]=(p*u*s-h*y*s-p*i*f+e*y*f+h*i*g-e*u*g)*T,t[10]=(r*y*s-p*a*s+p*i*c-e*y*c-r*i*g+e*a*g)*T,t[11]=(h*a*s-r*u*s-h*i*c+e*u*c+r*i*f-e*a*f)*T,t[12]=A*T,t[13]=(h*y*n-p*u*n+p*i*d-e*y*d-h*i*m+e*u*m)*T,t[14]=(p*a*n-r*y*n-p*i*l+e*y*l+r*i*m-e*a*m)*T,t[15]=(r*u*n-h*a*n+h*i*l-e*u*l-r*i*d+e*a*d)*T,this}scale(t){const e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),s=1-i,r=t.x,a=t.y,l=t.z,c=s*r,h=s*a;return this.set(c*r+i,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+i,h*l-n*r,0,c*l-n*a,h*l+n*r,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,r){return this.set(1,i,s,0,t,1,r,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,s=e._x,r=e._y,a=e._z,l=e._w,c=s+s,h=r+r,u=a+a,d=s*c,f=s*h,p=s*u,y=r*h,m=r*u,g=a*u,x=l*c,v=l*h,_=l*u,A=i.x,w=i.y,T=i.z;return n[0]=(1-(y+g))*A,n[1]=(f+_)*A,n[2]=(p-v)*A,n[3]=0,n[4]=(f-_)*w,n[5]=(1-(d+g))*w,n[6]=(m+x)*w,n[7]=0,n[8]=(p+v)*T,n[9]=(m-x)*T,n[10]=(1-(d+y))*T,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;let s=ws.set(n[0],n[1],n[2]).length();const r=ws.set(n[4],n[5],n[6]).length(),a=ws.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),t.x=n[12],t.y=n[13],t.z=n[14],bi.copy(this);const c=1/s,h=1/r,u=1/a;return bi.elements[0]*=c,bi.elements[1]*=c,bi.elements[2]*=c,bi.elements[4]*=h,bi.elements[5]*=h,bi.elements[6]*=h,bi.elements[8]*=u,bi.elements[9]*=u,bi.elements[10]*=u,e.setFromRotationMatrix(bi),i.x=s,i.y=r,i.z=a,this}makePerspective(t,e,i,n,s,r,a=zi){const l=this.elements,c=2*s/(e-t),h=2*s/(i-n),u=(e+t)/(e-t),d=(i+n)/(i-n);let f,p;if(a===zi)f=-(r+s)/(r-s),p=-2*r*s/(r-s);else if(a===qr)f=-r/(r-s),p=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,s,r,a=zi){const l=this.elements,c=1/(e-t),h=1/(i-n),u=1/(r-s),d=(e+t)*c,f=(i+n)*h;let p,y;if(a===zi)p=(r+s)*u,y=-2*u;else if(a===qr)p=s*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=y,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const ws=new R,bi=new Ut,o0=new R(0,0,0),a0=new R(1,1,1),bn=new R,Eo=new R,li=new R,xd=new Ut,vd=new ri;class qe{constructor(t=0,e=0,i=0,n=qe.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,s=n[0],r=n[4],a=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-be(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(be(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-be(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-be(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return xd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vd.setFromEuler(this),this.setFromQuaternion(vd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}qe.DEFAULT_ORDER="XYZ";class Wa{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let l0=0;const _d=new R,Ms=new ri,Xi=new Ut,To=new R,ar=new R,c0=new R,h0=new ri,bd=new R(1,0,0),wd=new R(0,1,0),Md=new R(0,0,1),Sd={type:"added"},d0={type:"removed"},Ss={type:"childadded",child:null},Al={type:"childremoved",child:null};class ee extends gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ee.DEFAULT_UP.clone();const t=new R,e=new qe,i=new ri,n=new R(1,1,1);function s(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Ut},normalMatrix:{value:new Wt}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=ee.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.premultiply(Ms),this}rotateX(t){return this.rotateOnAxis(bd,t)}rotateY(t){return this.rotateOnAxis(wd,t)}rotateZ(t){return this.rotateOnAxis(Md,t)}translateOnAxis(t,e){return _d.copy(t).applyQuaternion(this.quaternion),this.position.add(_d.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bd,t)}translateY(t){return this.translateOnAxis(wd,t)}translateZ(t){return this.translateOnAxis(Md,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?To.copy(t):To.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(ar,To,this.up):Xi.lookAt(To,ar,this.up),this.quaternion.setFromRotationMatrix(Xi),n&&(Xi.extractRotation(n.matrixWorld),Ms.setFromRotationMatrix(Xi),this.quaternion.premultiply(Ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Sd),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(d0),Al.child=t,this.dispatchEvent(Al),Al.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Sd),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,t,c0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,h0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++){const s=e[i];(s.matrixWorldAutoUpdate===!0||t===!0)&&s.updateMatrixWorld(t)}}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){const n=this.children;for(let s=0,r=n.length;s<r;s++){const a=n[s];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),n.maxGeometryCount=this._maxGeometryCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));n.material=a}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];n.animations.push(s(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),u=r(t.shapes),d=r(t.skeletons),f=r(t.animations),p=r(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function r(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}}ee.DEFAULT_UP=new R(0,1,0);ee.DEFAULT_MATRIX_AUTO_UPDATE=!0;ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const wi=new R,$i=new R,Cl=new R,Yi=new R,Es=new R,Ts=new R,Ed=new R,Rl=new R,Pl=new R,Il=new R;class di{constructor(t=new R,e=new R,i=new R){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),wi.subVectors(t,e),n.cross(wi);const s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){wi.subVectors(n,e),$i.subVectors(i,e),Cl.subVectors(t,e);const r=wi.dot(wi),a=wi.dot($i),l=wi.dot(Cl),c=$i.dot($i),h=$i.dot(Cl),u=r*c-a*a;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,p=(r*h-a*l)*d;return s.set(1-f-p,p,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(t,e,i,n,s,r,a,l){return this.getBarycoord(t,e,i,n,Yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Yi.x),l.addScaledVector(r,Yi.y),l.addScaledVector(a,Yi.z),l)}static isFrontFacing(t,e,i,n){return wi.subVectors(i,e),$i.subVectors(t,e),wi.cross($i).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wi.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),wi.cross($i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return di.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return di.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return di.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return di.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return di.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,s=this.c;let r,a;Es.subVectors(n,i),Ts.subVectors(s,i),Rl.subVectors(t,i);const l=Es.dot(Rl),c=Ts.dot(Rl);if(l<=0&&c<=0)return e.copy(i);Pl.subVectors(t,n);const h=Es.dot(Pl),u=Ts.dot(Pl);if(h>=0&&u<=h)return e.copy(n);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(i).addScaledVector(Es,r);Il.subVectors(t,s);const f=Es.dot(Il),p=Ts.dot(Il);if(p>=0&&f<=p)return e.copy(s);const y=f*c-l*p;if(y<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(Ts,a);const m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return Ed.subVectors(s,n),a=(u-h)/(u-h+(f-p)),e.copy(n).addScaledVector(Ed,a);const g=1/(m+y+d);return r=y*g,a=d*g,e.copy(i).addScaledVector(Es,r).addScaledVector(Ts,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Tp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wn={h:0,s:0,l:0},Ao={h:0,s:0,l:0};function Ll(o,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?o+(t-o)*6*e:e<1/2?t:e<2/3?o+(t-o)*6*(2/3-e):o}class pt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=oe.workingColorSpace){return this.r=t,this.g=e,this.b=i,oe.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=oe.workingColorSpace){if(t=wh(t,1),e=be(e,0,1),i=be(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,r=2*i-s;this.r=Ll(r,s,t+1/3),this.g=Ll(r,s,t),this.b=Ll(r,s,t-1/3)}return oe.toWorkingColorSpace(this,n),this}setStyle(t,e=hi){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=n[1],a=n[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=n[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hi){const i=Tp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$s(t.r),this.g=$s(t.g),this.b=$s(t.b),this}copyLinearToSRGB(t){return this.r=vl(t.r),this.g=vl(t.g),this.b=vl(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hi){return oe.fromWorkingColorSpace(Ge.copy(this),t),Math.round(be(Ge.r*255,0,255))*65536+Math.round(be(Ge.g*255,0,255))*256+Math.round(be(Ge.b*255,0,255))}getHexString(t=hi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.fromWorkingColorSpace(Ge.copy(this),e);const i=Ge.r,n=Ge.g,s=Ge.b,r=Math.max(i,n,s),a=Math.min(i,n,s);let l,c;const h=(a+r)/2;if(a===r)l=0,c=0;else{const u=r-a;switch(c=h<=.5?u/(r+a):u/(2-r-a),r){case i:l=(n-s)/u+(n<s?6:0);break;case n:l=(s-i)/u+2;break;case s:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.fromWorkingColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=hi){oe.fromWorkingColorSpace(Ge.copy(this),t);const e=Ge.r,i=Ge.g,n=Ge.b;return t!==hi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(wn),this.setHSL(wn.h+t,wn.s+e,wn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(wn),t.getHSL(Ao);const i=Cr(wn.h,Ao.h,e),n=Cr(wn.s,Ao.s,e),s=Cr(wn.l,Ao.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ge=new pt;pt.NAMES=Tp;let u0=0,Xe=class extends gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=fi(),this.name="",this.type="Material",this.blending=as,this.side=hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=La,this.blendDst=Na,this.blendEquation=An,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=Nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qn,this.stencilZFail=Qn,this.stencilZPass=Qn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==as&&(i.blending=this.blending),this.side!==hn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==La&&(i.blendSrc=this.blendSrc),this.blendDst!==Na&&(i.blendDst=this.blendDst),this.blendEquation!==An&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Nr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Qn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Qn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){const r=[];for(const a in s){const l=s[a];delete l.metadata,r.push(l)}return r}if(e){const s=n(t.textures),r=n(t.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};class ge extends Xe{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.combine=eo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const sn=f0();function f0(){const o=new ArrayBuffer(4),t=new Float32Array(o),e=new Uint32Array(o),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(i[l]=0,i[l|256]=32768,n[l]=24,n[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,n[l]=-c-1,n[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,n[l]=13,n[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,n[l]=24,n[l|256]=24):(i[l]=31744,i[l|256]=64512,n[l]=13,n[l|256]=13)}const s=new Uint32Array(2048),r=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(c&8388608);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)r[l]=l<<23;r[31]=1199570944,r[32]=2147483648;for(let l=33;l<63;++l)r[l]=2147483648+(l-32<<23);r[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:s,exponentTable:r,offsetTable:a}}function ni(o){Math.abs(o)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),o=be(o,-65504,65504),sn.floatView[0]=o;const t=sn.uint32View[0],e=t>>23&511;return sn.baseTable[e]+((t&8388607)>>sn.shiftTable[e])}function Sr(o){const t=o>>10;return sn.uint32View[0]=sn.mantissaTable[sn.offsetTable[t]+(o&1023)]+sn.exponentTable[t],sn.floatView[0]}const p0={toHalfFloat:ni,fromHalfFloat:Sr},Te=new R,Co=new j;class ie{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Wr,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ui,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return Mh("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Co.fromBufferAttribute(this,e),Co.applyMatrix3(t),this.setXY(e,Co.x,Co.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ke(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=qt(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ke(e,this.array)),e}setX(t,e){return this.normalized&&(e=qt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ke(e,this.array)),e}setY(t,e){return this.normalized&&(e=qt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ke(e,this.array)),e}setZ(t,e){return this.normalized&&(e=qt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ke(e,this.array)),e}setW(t,e){return this.normalized&&(e=qt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=qt(e,this.array),i=qt(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=qt(e,this.array),i=qt(i,this.array),n=qt(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=qt(e,this.array),i=qt(i,this.array),n=qt(n,this.array),s=qt(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Wr&&(t.usage=this.usage),t}}class m0 extends ie{constructor(t,e,i){super(new Int8Array(t),e,i)}}class g0 extends ie{constructor(t,e,i){super(new Uint8Array(t),e,i)}}class y0 extends ie{constructor(t,e,i){super(new Uint8ClampedArray(t),e,i)}}class x0 extends ie{constructor(t,e,i){super(new Int16Array(t),e,i)}}class Eh extends ie{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class v0 extends ie{constructor(t,e,i){super(new Int32Array(t),e,i)}}class Th extends ie{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class _0 extends ie{constructor(t,e,i){super(new Uint16Array(t),e,i),this.isFloat16BufferAttribute=!0}getX(t){let e=Sr(this.array[t*this.itemSize]);return this.normalized&&(e=Ke(e,this.array)),e}setX(t,e){return this.normalized&&(e=qt(e,this.array)),this.array[t*this.itemSize]=ni(e),this}getY(t){let e=Sr(this.array[t*this.itemSize+1]);return this.normalized&&(e=Ke(e,this.array)),e}setY(t,e){return this.normalized&&(e=qt(e,this.array)),this.array[t*this.itemSize+1]=ni(e),this}getZ(t){let e=Sr(this.array[t*this.itemSize+2]);return this.normalized&&(e=Ke(e,this.array)),e}setZ(t,e){return this.normalized&&(e=qt(e,this.array)),this.array[t*this.itemSize+2]=ni(e),this}getW(t){let e=Sr(this.array[t*this.itemSize+3]);return this.normalized&&(e=Ke(e,this.array)),e}setW(t,e){return this.normalized&&(e=qt(e,this.array)),this.array[t*this.itemSize+3]=ni(e),this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=qt(e,this.array),i=qt(i,this.array)),this.array[t+0]=ni(e),this.array[t+1]=ni(i),this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=qt(e,this.array),i=qt(i,this.array),n=qt(n,this.array)),this.array[t+0]=ni(e),this.array[t+1]=ni(i),this.array[t+2]=ni(n),this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=qt(e,this.array),i=qt(i,this.array),n=qt(n,this.array),s=qt(s,this.array)),this.array[t+0]=ni(e),this.array[t+1]=ni(i),this.array[t+2]=ni(n),this.array[t+3]=ni(s),this}}class Rt extends ie{constructor(t,e,i){super(new Float32Array(t),e,i)}}let b0=0;const yi=new Ut,Nl=new ee,As=new R,ci=new Qe,lr=new Qe,Be=new R;class kt extends gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=fi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wp(t)?Th:Eh)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Wt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return yi.makeRotationFromQuaternion(t),this.applyMatrix4(yi),this}rotateX(t){return yi.makeRotationX(t),this.applyMatrix4(yi),this}rotateY(t){return yi.makeRotationY(t),this.applyMatrix4(yi),this}rotateZ(t){return yi.makeRotationZ(t),this.applyMatrix4(yi),this}translate(t,e,i){return yi.makeTranslation(t,e,i),this.applyMatrix4(yi),this}scale(t,e,i){return yi.makeScale(t,e,i),this.applyMatrix4(yi),this}lookAt(t){return Nl.lookAt(t),Nl.updateMatrix(),this.applyMatrix4(Nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(As).negate(),this.translate(As.x,As.y,As.z),this}setFromPoints(t){const e=[];for(let i=0,n=t.length;i<n;i++){const s=t[i];e.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Rt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qe);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const s=e[i];ci.setFromBufferAttribute(s),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,ci.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new We);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const i=this.boundingSphere.center;if(ci.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const a=e[s];lr.setFromBufferAttribute(a),this.morphTargetsRelative?(Be.addVectors(ci.min,lr.min),ci.expandByPoint(Be),Be.addVectors(ci.max,lr.max),ci.expandByPoint(Be)):(ci.expandByPoint(lr.min),ci.expandByPoint(lr.max))}ci.getCenter(i);let n=0;for(let s=0,r=t.count;s<r;s++)Be.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(Be));if(e)for(let s=0,r=e.length;s<r;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Be.fromBufferAttribute(a,c),l&&(As.fromBufferAttribute(t,c),Be.add(As)),n=Math.max(n,i.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ie(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<i.count;P++)a[P]=new R,l[P]=new R;const c=new R,h=new R,u=new R,d=new j,f=new j,p=new j,y=new R,m=new R;function g(P,M,b){c.fromBufferAttribute(i,P),h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,b),d.fromBufferAttribute(s,P),f.fromBufferAttribute(s,M),p.fromBufferAttribute(s,b),h.sub(c),u.sub(c),f.sub(d),p.sub(d);const I=1/(f.x*p.y-p.x*f.y);isFinite(I)&&(y.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(I),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(I),a[P].add(y),a[M].add(y),a[b].add(y),l[P].add(m),l[M].add(m),l[b].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let P=0,M=x.length;P<M;++P){const b=x[P],I=b.start,k=b.count;for(let N=I,B=I+k;N<B;N+=3)g(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const v=new R,_=new R,A=new R,w=new R;function T(P){A.fromBufferAttribute(n,P),w.copy(A);const M=a[P];v.copy(M),v.sub(A.multiplyScalar(A.dot(M))).normalize(),_.crossVectors(w,M);const I=_.dot(l[P])<0?-1:1;r.setXYZW(P,v.x,v.y,v.z,I)}for(let P=0,M=x.length;P<M;++P){const b=x[P],I=b.start,k=b.count;for(let N=I,B=I+k;N<B;N+=3)T(t.getX(N+0)),T(t.getX(N+1)),T(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ie(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const n=new R,s=new R,r=new R,a=new R,l=new R,c=new R,h=new R,u=new R;if(t)for(let d=0,f=t.count;d<f;d+=3){const p=t.getX(d+0),y=t.getX(d+1),m=t.getX(d+2);n.fromBufferAttribute(e,p),s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,m),h.subVectors(r,s),u.subVectors(n,s),h.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,s),u.subVectors(n,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,p=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?f=l[y]*a.data.stride+a.offset:f=l[y]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new ie(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new kt,i=this.index.array,n=this.attributes;for(const a in n){const l=n[a],c=t(l,i);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const n={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const n=t.attributes;for(const c in n){const h=n[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Td=new Ut,zn=new tr,Ro=new We,Ad=new R,Cs=new R,Rs=new R,Ps=new R,Dl=new R,Po=new R,Io=new j,Lo=new j,No=new j,Cd=new R,Rd=new R,Pd=new R,Do=new R,Uo=new R;class Ct extends ee{constructor(t=new kt,e=new ge){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){const a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const a=this.morphTargetInfluences;if(s&&a){Po.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],u=s[l];h!==0&&(Dl.fromBufferAttribute(u,t),r?Po.addScaledVector(Dl,h):Po.addScaledVector(Dl.sub(e),h))}e.add(Po)}return e}raycast(t,e){const i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ro.copy(i.boundingSphere),Ro.applyMatrix4(s),zn.copy(t.ray).recast(t.near),!(Ro.containsPoint(zn.origin)===!1&&(zn.intersectSphere(Ro,Ad)===null||zn.origin.distanceToSquared(Ad)>(t.far-t.near)**2))&&(Td.copy(s).invert(),zn.copy(t.ray).applyMatrix4(Td),!(i.boundingBox!==null&&zn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,zn)))}_computeIntersections(t,e,i){let n;const s=this.geometry,r=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(r))for(let p=0,y=d.length;p<y;p++){const m=d[p],g=r[m.materialIndex],x=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=x,A=v;_<A;_+=3){const w=a.getX(_),T=a.getX(_+1),P=a.getX(_+2);n=Oo(this,g,t,i,c,h,u,w,T,P),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const p=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let m=p,g=y;m<g;m+=3){const x=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);n=Oo(this,r,t,i,c,h,u,x,v,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,y=d.length;p<y;p++){const m=d[p],g=r[m.materialIndex],x=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=x,A=v;_<A;_+=3){const w=_,T=_+1,P=_+2;n=Oo(this,g,t,i,c,h,u,w,T,P),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const p=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=p,g=y;m<g;m+=3){const x=m,v=m+1,_=m+2;n=Oo(this,r,t,i,c,h,u,x,v,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}}function w0(o,t,e,i,n,s,r,a){let l;if(t.side===Je?l=i.intersectTriangle(r,s,n,!0,a):l=i.intersectTriangle(n,s,r,t.side===hn,a),l===null)return null;Uo.copy(a),Uo.applyMatrix4(o.matrixWorld);const c=e.ray.origin.distanceTo(Uo);return c<e.near||c>e.far?null:{distance:c,point:Uo.clone(),object:o}}function Oo(o,t,e,i,n,s,r,a,l,c){o.getVertexPosition(a,Cs),o.getVertexPosition(l,Rs),o.getVertexPosition(c,Ps);const h=w0(o,t,e,i,Cs,Rs,Ps,Do);if(h){n&&(Io.fromBufferAttribute(n,a),Lo.fromBufferAttribute(n,l),No.fromBufferAttribute(n,c),h.uv=di.getInterpolation(Do,Cs,Rs,Ps,Io,Lo,No,new j)),s&&(Io.fromBufferAttribute(s,a),Lo.fromBufferAttribute(s,l),No.fromBufferAttribute(s,c),h.uv1=di.getInterpolation(Do,Cs,Rs,Ps,Io,Lo,No,new j)),r&&(Cd.fromBufferAttribute(r,a),Rd.fromBufferAttribute(r,l),Pd.fromBufferAttribute(r,c),h.normal=di.getInterpolation(Do,Cs,Rs,Ps,Cd,Rd,Pd,new R),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new R,materialIndex:0};di.getNormal(Cs,Rs,Ps,u.normal),h.face=u}return h}class fe extends kt{constructor(t=1,e=1,i=1,n=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:r};const a=this;n=Math.floor(n),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],h=[],u=[];let d=0,f=0;p("z","y","x",-1,-1,i,e,t,r,s,0),p("z","y","x",1,-1,i,e,-t,r,s,1),p("x","z","y",1,1,t,i,e,n,r,2),p("x","z","y",1,-1,t,i,-e,n,r,3),p("x","y","z",1,-1,t,e,i,n,s,4),p("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new Rt(c,3)),this.setAttribute("normal",new Rt(h,3)),this.setAttribute("uv",new Rt(u,2));function p(y,m,g,x,v,_,A,w,T,P,M){const b=_/T,I=A/P,k=_/2,N=A/2,B=w/2,F=T+1,D=P+1;let $=0,G=0;const Q=new R;for(let mt=0;mt<D;mt++){const dt=mt*I-N;for(let ct=0;ct<F;ct++){const Kt=ct*b-k;Q[y]=Kt*x,Q[m]=dt*v,Q[g]=B,c.push(Q.x,Q.y,Q.z),Q[y]=0,Q[m]=0,Q[g]=w>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(ct/T),u.push(1-mt/P),$+=1}}for(let mt=0;mt<P;mt++)for(let dt=0;dt<T;dt++){const ct=d+dt+F*mt,Kt=d+dt+F*(mt+1),Y=d+(dt+1)+F*(mt+1),rt=d+(dt+1)+F*mt;l.push(ct,Kt,rt),l.push(Kt,Y,rt),G+=6}a.addGroup(f,G,M),f+=G,d+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fe(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ks(o){const t={};for(const e in o){t[e]={};for(const i in o[e]){const n=o[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function je(o){const t={};for(let e=0;e<o.length;e++){const i=Ks(o[e]);for(const n in i)t[n]=i[n]}return t}function M0(o){const t=[];for(let e=0;e<o.length;e++)t.push(o[e].clone());return t}function Ap(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}const Cp={clone:Ks,merge:je};var S0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,E0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ti extends Xe{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=S0,this.fragmentShader=E0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ks(t.uniforms),this.uniformsGroups=M0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const r=this.uniforms[n].value;r&&r.isTexture?e.uniforms[n]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[n]={type:"m4",value:r.toArray()}:e.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class qa extends ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=zi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Mn=new R,Id=new j,Ld=new j;class ze extends qa{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=js*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(cs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return js*2*Math.atan(Math.tan(cs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Mn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Mn.x,Mn.y).multiplyScalar(-t/Mn.z),Mn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Mn.x,Mn.y).multiplyScalar(-t/Mn.z)}getViewSize(t,e){return this.getViewBounds(t,Id,Ld),e.subVectors(Ld,Id)}setViewOffset(t,e,i,n,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(cs*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*n/l,e-=r.offsetY*i/c,n*=r.width/l,i*=r.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Is=-90,Ls=1;class Rp extends ee{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new ze(Is,Ls,t,e);n.layers=this.layers,this.add(n);const s=new ze(Is,Ls,t,e);s.layers=this.layers,this.add(s);const r=new ze(Is,Ls,t,e);r.layers=this.layers,this.add(r);const a=new ze(Is,Ls,t,e);a.layers=this.layers,this.add(a);const l=new ze(Is,Ls,t,e);l.layers=this.layers,this.add(l);const c=new ze(Is,Ls,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,s,r,a,l]=e;for(const c of e)this.remove(c);if(t===zi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===qr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,s),t.setRenderTarget(i,1,n),t.render(e,r),t.setRenderTarget(i,2,n),t.render(e,a),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=y,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class so extends we{constructor(t,e,i,n,s,r,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:dn,super(t,e,i,n,s,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Pp extends Ci{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new so(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Pe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new fe(5,5,5),s=new ti({name:"CubemapFromEquirect",uniforms:Ks(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Je,blending:on});s.uniforms.tEquirect.value=e;const r=new Ct(n,s),a=e.minFilter;return e.minFilter===Fi&&(e.minFilter=Pe),new Rp(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,i,n){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,n);t.setRenderTarget(s)}}const Ul=new R,T0=new R,A0=new Wt;class tn{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=Ul.subVectors(i,e).cross(T0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Ul),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||A0.getNormalMatrix(t),n=this.coplanarPoint(Ul).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const kn=new We,Bo=new R;class ro{constructor(t=new tn,e=new tn,i=new tn,n=new tn,s=new tn,r=new tn){this.planes=[t,e,i,n,s,r]}set(t,e,i,n,s,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(s),a[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=zi){const i=this.planes,n=t.elements,s=n[0],r=n[1],a=n[2],l=n[3],c=n[4],h=n[5],u=n[6],d=n[7],f=n[8],p=n[9],y=n[10],m=n[11],g=n[12],x=n[13],v=n[14],_=n[15];if(i[0].setComponents(l-s,d-c,m-f,_-g).normalize(),i[1].setComponents(l+s,d+c,m+f,_+g).normalize(),i[2].setComponents(l+r,d+h,m+p,_+x).normalize(),i[3].setComponents(l-r,d-h,m-p,_-x).normalize(),i[4].setComponents(l-a,d-u,m-y,_-v).normalize(),e===zi)i[5].setComponents(l+a,d+u,m+y,_+v).normalize();else if(e===qr)i[5].setComponents(a,u,y,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),kn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),kn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(kn)}intersectsSprite(t){return kn.center.set(0,0,0),kn.radius=.7071067811865476,kn.applyMatrix4(t.matrixWorld),this.intersectsSphere(kn)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(Bo.x=n.normal.x>0?t.max.x:t.min.x,Bo.y=n.normal.y>0?t.max.y:t.min.y,Bo.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Bo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Ip(){let o=null,t=!1,e=null,i=null;function n(s,r){e(s,r),i=o.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=o.requestAnimationFrame(n),t=!0)},stop:function(){o.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){o=s}}}function C0(o){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=o.createBuffer();o.bindBuffer(l,d),o.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=o.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=o.HALF_FLOAT:f=o.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=o.SHORT;else if(c instanceof Uint32Array)f=o.UNSIGNED_INT;else if(c instanceof Int32Array)f=o.INT;else if(c instanceof Int8Array)f=o.BYTE;else if(c instanceof Uint8Array)f=o.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){const h=l.array,u=l._updateRange,d=l.updateRanges;if(o.bindBuffer(c,a),u.count===-1&&d.length===0&&o.bufferSubData(c,0,h),d.length!==0){for(let f=0,p=d.length;f<p;f++){const y=d[f];o.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}u.count!==-1&&(o.bufferSubData(c,u.offset*h.BYTES_PER_ELEMENT,h,u.offset,u.count),u.count=-1),l.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(o.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:n,remove:s,update:r}}class pi extends kt{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const s=t/2,r=e/2,a=Math.floor(i),l=Math.floor(n),c=a+1,h=l+1,u=t/a,d=e/l,f=[],p=[],y=[],m=[];for(let g=0;g<h;g++){const x=g*d-r;for(let v=0;v<c;v++){const _=v*u-s;p.push(_,-x,0),y.push(0,0,1),m.push(v/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<a;x++){const v=x+c*g,_=x+c*(g+1),A=x+1+c*(g+1),w=x+1+c*g;f.push(v,_,w),f.push(_,A,w)}this.setIndex(f),this.setAttribute("position",new Rt(p,3)),this.setAttribute("normal",new Rt(y,3)),this.setAttribute("uv",new Rt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pi(t.width,t.height,t.widthSegments,t.heightSegments)}}var R0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,P0=`#ifdef USE_ALPHAHASH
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
#endif`,I0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,L0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,N0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,D0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,U0=`#ifdef USE_AOMAP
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
#endif`,O0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,B0=`#ifdef USE_BATCHING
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
#endif`,F0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,z0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,k0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,V0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,G0=`#ifdef USE_IRIDESCENCE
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
#endif`,H0=`#ifdef USE_BUMPMAP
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
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Y0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Z0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,j0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,K0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,J0=`#define PI 3.141592653589793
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
} // validated`,Q0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ty=`vec3 transformedNormal = objectNormal;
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
#endif`,ey=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,iy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ny=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ry="gl_FragColor = linearToOutputTexel( gl_FragColor );",oy=`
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
}`,ay=`#ifdef USE_ENVMAP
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
#endif`,ly=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cy=`#ifdef USE_ENVMAP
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
#endif`,hy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dy=`#ifdef USE_ENVMAP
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
#endif`,uy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,py=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,my=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gy=`#ifdef USE_GRADIENTMAP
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
}`,yy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_y=`uniform bool receiveShadow;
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
#endif`,by=`#ifdef USE_ENVMAP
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
#endif`,wy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,My=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ey=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ty=`PhysicalMaterial material;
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
#endif`,Ay=`struct PhysicalMaterial {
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
}`,Cy=`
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
#endif`,Ry=`#if defined( RE_IndirectDiffuse )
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
#endif`,Py=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Iy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ly=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ny=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Uy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Oy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,By=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fy=`#if defined( USE_POINTS_UV )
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
#endif`,zy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ky=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wy=`#ifdef USE_MORPHTARGETS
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
#endif`,qy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$y=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ky=`#ifdef USE_NORMALMAP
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
#endif`,Jy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ex=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ix=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ox=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ax=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ux=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fx=`float getShadowMask() {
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
}`,px=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mx=`#ifdef USE_SKINNING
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
#endif`,gx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yx=`#ifdef USE_SKINNING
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
#endif`,xx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_x=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wx=`#ifdef USE_TRANSMISSION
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
#endif`,Mx=`#ifdef USE_TRANSMISSION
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
#endif`,Sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ax=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Cx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rx=`uniform sampler2D t2D;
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
}`,Px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ix=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dx=`#include <common>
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
}`,Ux=`#if DEPTH_PACKING == 3200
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
}`,Ox=`#define DISTANCE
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
}`,Bx=`#define DISTANCE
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
}`,Fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kx=`uniform float scale;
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
}`,Vx=`uniform vec3 diffuse;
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
}`,Gx=`#include <common>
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
}`,Hx=`uniform vec3 diffuse;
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
}`,Wx=`#define LAMBERT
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
}`,qx=`#define LAMBERT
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
}`,Xx=`#define MATCAP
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
}`,$x=`#define MATCAP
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
}`,Yx=`#define NORMAL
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
}`,Zx=`#define NORMAL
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
}`,jx=`#define PHONG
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
}`,Kx=`#define PHONG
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
}`,Jx=`#define STANDARD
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
}`,Qx=`#define STANDARD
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
}`,tv=`#define TOON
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
}`,ev=`#define TOON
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
}`,iv=`uniform float size;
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
}`,nv=`uniform vec3 diffuse;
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
}`,sv=`#include <common>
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
}`,rv=`uniform vec3 color;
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
}`,ov=`uniform float rotation;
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
}`,av=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:R0,alphahash_pars_fragment:P0,alphamap_fragment:I0,alphamap_pars_fragment:L0,alphatest_fragment:N0,alphatest_pars_fragment:D0,aomap_fragment:U0,aomap_pars_fragment:O0,batching_pars_vertex:B0,batching_vertex:F0,begin_vertex:z0,beginnormal_vertex:k0,bsdfs:V0,iridescence_fragment:G0,bumpmap_pars_fragment:H0,clipping_planes_fragment:W0,clipping_planes_pars_fragment:q0,clipping_planes_pars_vertex:X0,clipping_planes_vertex:$0,color_fragment:Y0,color_pars_fragment:Z0,color_pars_vertex:j0,color_vertex:K0,common:J0,cube_uv_reflection_fragment:Q0,defaultnormal_vertex:ty,displacementmap_pars_vertex:ey,displacementmap_vertex:iy,emissivemap_fragment:ny,emissivemap_pars_fragment:sy,colorspace_fragment:ry,colorspace_pars_fragment:oy,envmap_fragment:ay,envmap_common_pars_fragment:ly,envmap_pars_fragment:cy,envmap_pars_vertex:hy,envmap_physical_pars_fragment:by,envmap_vertex:dy,fog_vertex:uy,fog_pars_vertex:fy,fog_fragment:py,fog_pars_fragment:my,gradientmap_pars_fragment:gy,lightmap_pars_fragment:yy,lights_lambert_fragment:xy,lights_lambert_pars_fragment:vy,lights_pars_begin:_y,lights_toon_fragment:wy,lights_toon_pars_fragment:My,lights_phong_fragment:Sy,lights_phong_pars_fragment:Ey,lights_physical_fragment:Ty,lights_physical_pars_fragment:Ay,lights_fragment_begin:Cy,lights_fragment_maps:Ry,lights_fragment_end:Py,logdepthbuf_fragment:Iy,logdepthbuf_pars_fragment:Ly,logdepthbuf_pars_vertex:Ny,logdepthbuf_vertex:Dy,map_fragment:Uy,map_pars_fragment:Oy,map_particle_fragment:By,map_particle_pars_fragment:Fy,metalnessmap_fragment:zy,metalnessmap_pars_fragment:ky,morphinstance_vertex:Vy,morphcolor_vertex:Gy,morphnormal_vertex:Hy,morphtarget_pars_vertex:Wy,morphtarget_vertex:qy,normal_fragment_begin:Xy,normal_fragment_maps:$y,normal_pars_fragment:Yy,normal_pars_vertex:Zy,normal_vertex:jy,normalmap_pars_fragment:Ky,clearcoat_normal_fragment_begin:Jy,clearcoat_normal_fragment_maps:Qy,clearcoat_pars_fragment:tx,iridescence_pars_fragment:ex,opaque_fragment:ix,packing:nx,premultiplied_alpha_fragment:sx,project_vertex:rx,dithering_fragment:ox,dithering_pars_fragment:ax,roughnessmap_fragment:lx,roughnessmap_pars_fragment:cx,shadowmap_pars_fragment:hx,shadowmap_pars_vertex:dx,shadowmap_vertex:ux,shadowmask_pars_fragment:fx,skinbase_vertex:px,skinning_pars_vertex:mx,skinning_vertex:gx,skinnormal_vertex:yx,specularmap_fragment:xx,specularmap_pars_fragment:vx,tonemapping_fragment:_x,tonemapping_pars_fragment:bx,transmission_fragment:wx,transmission_pars_fragment:Mx,uv_pars_fragment:Sx,uv_pars_vertex:Ex,uv_vertex:Tx,worldpos_vertex:Ax,background_vert:Cx,background_frag:Rx,backgroundCube_vert:Px,backgroundCube_frag:Ix,cube_vert:Lx,cube_frag:Nx,depth_vert:Dx,depth_frag:Ux,distanceRGBA_vert:Ox,distanceRGBA_frag:Bx,equirect_vert:Fx,equirect_frag:zx,linedashed_vert:kx,linedashed_frag:Vx,meshbasic_vert:Gx,meshbasic_frag:Hx,meshlambert_vert:Wx,meshlambert_frag:qx,meshmatcap_vert:Xx,meshmatcap_frag:$x,meshnormal_vert:Yx,meshnormal_frag:Zx,meshphong_vert:jx,meshphong_frag:Kx,meshphysical_vert:Jx,meshphysical_frag:Qx,meshtoon_vert:tv,meshtoon_frag:ev,points_vert:iv,points_frag:nv,shadow_vert:sv,shadow_frag:rv,sprite_vert:ov,sprite_frag:av},gt={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new j(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new j(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},Ei={basic:{uniforms:je([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:je([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new pt(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:je([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:je([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:je([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new pt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:je([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:je([gt.points,gt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:je([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:je([gt.common,gt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:je([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:je([gt.sprite,gt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:je([gt.common,gt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:je([gt.lights,gt.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};Ei.physical={uniforms:je([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new j(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new j},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new j},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};const Fo={r:0,b:0,g:0},Vn=new qe,lv=new Ut;function cv(o,t,e,i,n,s,r){const a=new pt(0);let l=s===!0?0:1,c,h,u=null,d=0,f=null;function p(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?e:t).get(v)),v}function y(x){let v=!1;const _=p(x);_===null?g(a,l):_&&_.isColor&&(g(_,1),v=!0);const A=o.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(o.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function m(x,v){const _=p(v);_&&(_.isCubeTexture||_.mapping===Qs)?(h===void 0&&(h=new Ct(new fe(1,1,1),new ti({name:"BackgroundCubeMaterial",uniforms:Ks(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),Vn.copy(v.backgroundRotation),Vn.x*=-1,Vn.y*=-1,Vn.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Vn.y*=-1,Vn.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(lv.makeRotationFromEuler(Vn)),h.material.toneMapped=oe.getTransfer(_.colorSpace)!==ue,(u!==_||d!==_.version||f!==o.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=o.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Ct(new pi(2,2),new ti({name:"BackgroundMaterial",uniforms:Ks(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=oe.getTransfer(_.colorSpace)!==ue,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==o.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=o.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function g(x,v){x.getRGB(Fo,Ap(o)),i.buffers.color.setClear(Fo.r,Fo.g,Fo.b,v,r)}return{getClearColor:function(){return a},setClearColor:function(x,v=1){a.set(x),l=v,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,g(a,l)},render:y,addToRenderList:m}}function hv(o,t){const e=o.getParameter(o.MAX_VERTEX_ATTRIBS),i={},n=d(null);let s=n,r=!1;function a(b,I,k,N,B){let F=!1;const D=u(N,k,I);s!==D&&(s=D,c(s.object)),F=f(b,N,k,B),F&&p(b,N,k,B),B!==null&&t.update(B,o.ELEMENT_ARRAY_BUFFER),(F||r)&&(r=!1,_(b,I,k,N),B!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return o.createVertexArray()}function c(b){return o.bindVertexArray(b)}function h(b){return o.deleteVertexArray(b)}function u(b,I,k){const N=k.wireframe===!0;let B=i[b.id];B===void 0&&(B={},i[b.id]=B);let F=B[I.id];F===void 0&&(F={},B[I.id]=F);let D=F[N];return D===void 0&&(D=d(l()),F[N]=D),D}function d(b){const I=[],k=[],N=[];for(let B=0;B<e;B++)I[B]=0,k[B]=0,N[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:k,attributeDivisors:N,object:b,attributes:{},index:null}}function f(b,I,k,N){const B=s.attributes,F=I.attributes;let D=0;const $=k.getAttributes();for(const G in $)if($[G].location>=0){const mt=B[G];let dt=F[G];if(dt===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(dt=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(dt=b.instanceColor)),mt===void 0||mt.attribute!==dt||dt&&mt.data!==dt.data)return!0;D++}return s.attributesNum!==D||s.index!==N}function p(b,I,k,N){const B={},F=I.attributes;let D=0;const $=k.getAttributes();for(const G in $)if($[G].location>=0){let mt=F[G];mt===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(mt=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(mt=b.instanceColor));const dt={};dt.attribute=mt,mt&&mt.data&&(dt.data=mt.data),B[G]=dt,D++}s.attributes=B,s.attributesNum=D,s.index=N}function y(){const b=s.newAttributes;for(let I=0,k=b.length;I<k;I++)b[I]=0}function m(b){g(b,0)}function g(b,I){const k=s.newAttributes,N=s.enabledAttributes,B=s.attributeDivisors;k[b]=1,N[b]===0&&(o.enableVertexAttribArray(b),N[b]=1),B[b]!==I&&(o.vertexAttribDivisor(b,I),B[b]=I)}function x(){const b=s.newAttributes,I=s.enabledAttributes;for(let k=0,N=I.length;k<N;k++)I[k]!==b[k]&&(o.disableVertexAttribArray(k),I[k]=0)}function v(b,I,k,N,B,F,D){D===!0?o.vertexAttribIPointer(b,I,k,B,F):o.vertexAttribPointer(b,I,k,N,B,F)}function _(b,I,k,N){y();const B=N.attributes,F=k.getAttributes(),D=I.defaultAttributeValues;for(const $ in F){const G=F[$];if(G.location>=0){let Q=B[$];if(Q===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(Q=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(Q=b.instanceColor)),Q!==void 0){const mt=Q.normalized,dt=Q.itemSize,ct=t.get(Q);if(ct===void 0)continue;const Kt=ct.buffer,Y=ct.type,rt=ct.bytesPerElement,bt=Y===o.INT||Y===o.UNSIGNED_INT||Q.gpuType===fh;if(Q.isInterleavedBufferAttribute){const ht=Q.data,Ht=ht.stride,Xt=Q.offset;if(ht.isInstancedInterleavedBuffer){for(let Vt=0;Vt<G.locationSize;Vt++)g(G.location+Vt,ht.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Vt=0;Vt<G.locationSize;Vt++)m(G.location+Vt);o.bindBuffer(o.ARRAY_BUFFER,Kt);for(let Vt=0;Vt<G.locationSize;Vt++)v(G.location+Vt,dt/G.locationSize,Y,mt,Ht*rt,(Xt+dt/G.locationSize*Vt)*rt,bt)}else{if(Q.isInstancedBufferAttribute){for(let ht=0;ht<G.locationSize;ht++)g(G.location+ht,Q.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ht=0;ht<G.locationSize;ht++)m(G.location+ht);o.bindBuffer(o.ARRAY_BUFFER,Kt);for(let ht=0;ht<G.locationSize;ht++)v(G.location+ht,dt/G.locationSize,Y,mt,dt*rt,dt/G.locationSize*ht*rt,bt)}}else if(D!==void 0){const mt=D[$];if(mt!==void 0)switch(mt.length){case 2:o.vertexAttrib2fv(G.location,mt);break;case 3:o.vertexAttrib3fv(G.location,mt);break;case 4:o.vertexAttrib4fv(G.location,mt);break;default:o.vertexAttrib1fv(G.location,mt)}}}}x()}function A(){P();for(const b in i){const I=i[b];for(const k in I){const N=I[k];for(const B in N)h(N[B].object),delete N[B];delete I[k]}delete i[b]}}function w(b){if(i[b.id]===void 0)return;const I=i[b.id];for(const k in I){const N=I[k];for(const B in N)h(N[B].object),delete N[B];delete I[k]}delete i[b.id]}function T(b){for(const I in i){const k=i[I];if(k[b.id]===void 0)continue;const N=k[b.id];for(const B in N)h(N[B].object),delete N[B];delete k[b.id]}}function P(){M(),r=!0,s!==n&&(s=n,c(s.object))}function M(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:P,resetDefaultState:M,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:y,enableAttribute:m,disableUnusedAttributes:x}}function dv(o,t,e){let i;function n(c){i=c}function s(c,h){o.drawArrays(i,c,h),e.update(h,i,1)}function r(c,h,u){u!==0&&(o.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let f=0;f<u;f++)this.render(c[f],h[f]);else{d.multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];e.update(f,i,1)}}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)r(c[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let p=0;for(let y=0;y<u;y++)p+=h[y];for(let y=0;y<d.length;y++)e.update(p,i,d[y])}}this.setMode=n,this.render=s,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function uv(o,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");n=o.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(w){return!(w!==si&&i.convert(w)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const T=w===io&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==un&&i.convert(w)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==ui&&!T)}function l(w){if(w==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),f=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=o.getParameter(o.MAX_TEXTURE_SIZE),y=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),m=o.getParameter(o.MAX_VERTEX_ATTRIBS),g=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),x=o.getParameter(o.MAX_VARYING_VECTORS),v=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),_=f>0,A=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,maxTextures:d,maxVertexTextures:f,maxTextureSize:p,maxCubemapSize:y,maxAttributes:m,maxVertexUniforms:g,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:_,maxSamples:A}}function fv(o){const t=this;let e=null,i=0,n=!1,s=!1;const r=new tn,a=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const p=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,g=o.get(u);if(!n||p===null||p.length===0||s&&!m)s?h(null):c();else{const x=s?0:i,v=x*4;let _=g.clippingState||null;l.value=_,_=h(p,d,v,f);for(let A=0;A!==v;++A)_[A]=e[A];g.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,p){const y=u!==null?u.length:0;let m=null;if(y!==0){if(m=l.value,p!==!0||m===null){const g=f+y*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let v=0,_=f;v!==y;++v,_+=4)r.copy(u[v]).applyMatrix4(x,a),r.normal.toArray(m,_),m[_+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function pv(o){let t=new WeakMap;function e(r,a){return a===Dr?r.mapping=dn:a===Ur&&(r.mapping=Pn),r}function i(r){if(r&&r.isTexture){const a=r.mapping;if(a===Dr||a===Ur)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Pp(l.height);return c.fromEquirectangularTexture(o,r),t.set(r,c),r.addEventListener("dispose",n),e(c.texture,r.mapping)}else return null}}return r}function n(r){const a=r.target;a.removeEventListener("dispose",n);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}class Xa extends qa{constructor(t=-1,e=1,i=1,n=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let s=i-t,r=i+t,a=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const qs=4,Nd=[.125,.215,.35,.446,.526,.582],es=20,Ol=new Xa,Dd=new pt;let Bl=null,Fl=0,zl=0,kl=!1;const ts=(1+Math.sqrt(5))/2,Ns=1/ts,Ud=[new R(-ts,Ns,0),new R(ts,Ns,0),new R(-Ns,0,ts),new R(Ns,0,ts),new R(0,ts,-Ns),new R(0,ts,Ns),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)];class jc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){Bl=this._renderer.getRenderTarget(),Fl=this._renderer.getActiveCubeFace(),zl=this._renderer.getActiveMipmapLevel(),kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,n,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Bl,Fl,zl),this._renderer.xr.enabled=kl,t.scissorTest=!1,zo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===dn||t.mapping===Pn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Bl=this._renderer.getRenderTarget(),Fl=this._renderer.getActiveCubeFace(),zl=this._renderer.getActiveMipmapLevel(),kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Pe,minFilter:Pe,generateMipmaps:!1,type:io,format:si,colorSpace:mn,depthBuffer:!1},n=Od(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Od(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mv(s)),this._blurMaterial=gv(s,t,e)}return n}_compileMaterial(t){const e=new Ct(this._lodPlanes[0],t);this._renderer.compile(e,Ol)}_sceneToCubeUV(t,e,i,n){const a=new ze(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Dd),h.toneMapping=an,h.autoClear=!1;const f=new ge({name:"PMREM.Background",side:Je,depthWrite:!1,depthTest:!1}),p=new Ct(new fe,f);let y=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,y=!0):(f.color.copy(Dd),y=!0);for(let g=0;g<6;g++){const x=g%3;x===0?(a.up.set(0,l[g],0),a.lookAt(c[g],0,0)):x===1?(a.up.set(0,0,l[g]),a.lookAt(0,c[g],0)):(a.up.set(0,l[g],0),a.lookAt(0,0,c[g]));const v=this._cubeSize;zo(n,x*v,g>2?v:0,v,v),h.setRenderTarget(n),y&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,n=t.mapping===dn||t.mapping===Pn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bd());const s=n?this._cubemapMaterial:this._equirectMaterial,r=new Ct(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;zo(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(r,Ol)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const n=this._lodPlanes.length;for(let s=1;s<n;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Ud[(n-s-1)%Ud.length];this._blur(t,s-1,s,r,a)}e.autoClear=i}_blur(t,e,i,n,s){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,n,"latitudinal",s),this._halfBlur(r,t,i,i,n,"longitudinal",s)}_halfBlur(t,e,i,n,s,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Ct(this._lodPlanes[n],c),d=c.uniforms,f=this._sizeLods[i]-1,p=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*es-1),y=s/p,m=isFinite(s)?1+Math.floor(h*y):es;m>es&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${es}`);const g=[];let x=0;for(let T=0;T<es;++T){const P=T/y,M=Math.exp(-P*P/2);g.push(M),T===0?x+=M:T<m&&(x+=2*M)}for(let T=0;T<g.length;T++)g[T]=g[T]/x;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=g,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:v}=this;d.dTheta.value=p,d.mipInt.value=v-i;const _=this._sizeLods[n],A=3*_*(n>v-qs?n-v+qs:0),w=4*(this._cubeSize-_);zo(e,A,w,3*_,2*_),l.setRenderTarget(e),l.render(u,Ol)}}function mv(o){const t=[],e=[],i=[];let n=o;const s=o-qs+1+Nd.length;for(let r=0;r<s;r++){const a=Math.pow(2,n);e.push(a);let l=1/a;r>o-qs?l=Nd[r-o+qs-1]:r===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,y=3,m=2,g=1,x=new Float32Array(y*p*f),v=new Float32Array(m*p*f),_=new Float32Array(g*p*f);for(let w=0;w<f;w++){const T=w%3*2/3-1,P=w>2?0:-1,M=[T,P,0,T+2/3,P,0,T+2/3,P+1,0,T,P,0,T+2/3,P+1,0,T,P+1,0];x.set(M,y*p*w),v.set(d,m*p*w);const b=[w,w,w,w,w,w];_.set(b,g*p*w)}const A=new kt;A.setAttribute("position",new ie(x,y)),A.setAttribute("uv",new ie(v,m)),A.setAttribute("faceIndex",new ie(_,g)),t.push(A),n>qs&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Od(o,t,e){const i=new Ci(o,t,e);return i.texture.mapping=Qs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function zo(o,t,e,i,n){o.viewport.set(t,e,i,n),o.scissor.set(t,e,i,n)}function gv(o,t,e){const i=new Float32Array(es),n=new R(0,1,0);return new ti({name:"SphericalGaussianBlur",defines:{n:es,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Ah(),fragmentShader:`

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
		`,blending:on,depthTest:!1,depthWrite:!1})}function Bd(){return new ti({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ah(),fragmentShader:`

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
		`,blending:on,depthTest:!1,depthWrite:!1})}function Fd(){return new ti({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ah(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:on,depthTest:!1,depthWrite:!1})}function Ah(){return`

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
	`}function yv(o){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Dr||l===Ur,h=l===dn||l===Pn;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new jc(o)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&n(f)?(e===null&&(e=new jc(o)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function n(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function xv(o){const t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=o.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&Mh("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function vv(o,t,e,i){const n={},s=new WeakMap;function r(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const p in d.attributes)t.remove(d.attributes[p]);for(const p in d.morphAttributes){const y=d.morphAttributes[p];for(let m=0,g=y.length;m<g;m++)t.remove(y[m])}d.removeEventListener("dispose",r),delete n[d.id];const f=s.get(d);f&&(t.remove(f),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return n[d.id]===!0||(d.addEventListener("dispose",r),n[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const p in d)t.update(d[p],o.ARRAY_BUFFER);const f=u.morphAttributes;for(const p in f){const y=f[p];for(let m=0,g=y.length;m<g;m++)t.update(y[m],o.ARRAY_BUFFER)}}function c(u){const d=[],f=u.index,p=u.attributes.position;let y=0;if(f!==null){const x=f.array;y=f.version;for(let v=0,_=x.length;v<_;v+=3){const A=x[v+0],w=x[v+1],T=x[v+2];d.push(A,w,w,T,T,A)}}else if(p!==void 0){const x=p.array;y=p.version;for(let v=0,_=x.length/3-1;v<_;v+=3){const A=v+0,w=v+1,T=v+2;d.push(A,w,w,T,T,A)}}else return;const m=new(wp(d)?Th:Eh)(d,1);m.version=y;const g=s.get(u);g&&t.remove(g),s.set(u,m)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function _v(o,t,e){let i;function n(d){i=d}let s,r;function a(d){s=d.type,r=d.bytesPerElement}function l(d,f){o.drawElements(i,f,s,d*r),e.update(f,i,1)}function c(d,f,p){p!==0&&(o.drawElementsInstanced(i,f,s,d*r,p),e.update(f,i,p))}function h(d,f,p){if(p===0)return;const y=t.get("WEBGL_multi_draw");if(y===null)for(let m=0;m<p;m++)this.render(d[m]/r,f[m]);else{y.multiDrawElementsWEBGL(i,f,0,s,d,0,p);let m=0;for(let g=0;g<p;g++)m+=f[g];e.update(m,i,1)}}function u(d,f,p,y){if(p===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<d.length;g++)c(d[g]/r,f[g],y[g]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,s,d,0,y,0,p);let g=0;for(let x=0;x<p;x++)g+=f[x];for(let x=0;x<y.length;x++)e.update(g,i,y[x])}}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function bv(o){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,a){switch(e.calls++,r){case o.TRIANGLES:e.triangles+=a*(s/3);break;case o.LINES:e.lines+=a*(s/2);break;case o.LINE_STRIP:e.lines+=a*(s-1);break;case o.LINE_LOOP:e.lines+=a*s;break;case o.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function wv(o,t,e){const i=new WeakMap,n=new ce;function s(r,a,l){const c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(a);if(d===void 0||d.count!==u){let b=function(){P.dispose(),i.delete(a),a.removeEventListener("dispose",b)};var f=b;d!==void 0&&d.texture.dispose();const p=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let _=0;p===!0&&(_=1),y===!0&&(_=2),m===!0&&(_=3);let A=a.attributes.position.count*_,w=1;A>t.maxTextureSize&&(w=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const T=new Float32Array(A*w*4*u),P=new Ha(T,A,w,u);P.type=ui,P.needsUpdate=!0;const M=_*4;for(let I=0;I<u;I++){const k=g[I],N=x[I],B=v[I],F=A*w*4*I;for(let D=0;D<k.count;D++){const $=D*M;p===!0&&(n.fromBufferAttribute(k,D),T[F+$+0]=n.x,T[F+$+1]=n.y,T[F+$+2]=n.z,T[F+$+3]=0),y===!0&&(n.fromBufferAttribute(N,D),T[F+$+4]=n.x,T[F+$+5]=n.y,T[F+$+6]=n.z,T[F+$+7]=0),m===!0&&(n.fromBufferAttribute(B,D),T[F+$+8]=n.x,T[F+$+9]=n.y,T[F+$+10]=n.z,T[F+$+11]=B.itemSize===4?n.w:1)}}d={count:u,texture:P,size:new j(A,w)},i.set(a,d),a.addEventListener("dispose",b)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(o,"morphTexture",r.morphTexture,e);else{let p=0;for(let m=0;m<c.length;m++)p+=c[m];const y=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(o,"morphTargetBaseInfluence",y),l.getUniforms().setValue(o,"morphTargetInfluences",c)}l.getUniforms().setValue(o,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(o,"morphTargetsTextureSize",d.size)}return{update:s}}function Mv(o,t,e,i){let n=new WeakMap;function s(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(n.get(u)!==c&&(t.update(u),n.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),n.get(l)!==c&&(e.update(l.instanceMatrix,o.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,o.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;n.get(d)!==c&&(d.update(),n.set(d,c))}return u}function r(){n=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:r}}class Ch extends we{constructor(t,e,i,n,s,r,a,l,c,h=ls){if(h!==ls&&h!==fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ls&&(i=ds),i===void 0&&h===fs&&(i=us),super(null,n,s,r,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ke,this.minFilter=l!==void 0?l:ke,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Lp=new we,Np=new Ch(1,1);Np.compareFunction=bh;const Dp=new Ha,Up=new Sh,Op=new so,zd=[],kd=[],Vd=new Float32Array(16),Gd=new Float32Array(9),Hd=new Float32Array(4);function er(o,t,e){const i=o[0];if(i<=0||i>0)return o;const n=t*e;let s=zd[n];if(s===void 0&&(s=new Float32Array(n),zd[n]=s),t!==0){i.toArray(s,0);for(let r=1,a=0;r!==t;++r)a+=e,o[r].toArray(s,a)}return s}function Ne(o,t){if(o.length!==t.length)return!1;for(let e=0,i=o.length;e<i;e++)if(o[e]!==t[e])return!1;return!0}function De(o,t){for(let e=0,i=t.length;e<i;e++)o[e]=t[e]}function $a(o,t){let e=kd[t];e===void 0&&(e=new Int32Array(t),kd[t]=e);for(let i=0;i!==t;++i)e[i]=o.allocateTextureUnit();return e}function Sv(o,t){const e=this.cache;e[0]!==t&&(o.uniform1f(this.addr,t),e[0]=t)}function Ev(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;o.uniform2fv(this.addr,t),De(e,t)}}function Tv(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;o.uniform3fv(this.addr,t),De(e,t)}}function Av(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;o.uniform4fv(this.addr,t),De(e,t)}}function Cv(o,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;o.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Ne(e,i))return;Hd.set(i),o.uniformMatrix2fv(this.addr,!1,Hd),De(e,i)}}function Rv(o,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;o.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Ne(e,i))return;Gd.set(i),o.uniformMatrix3fv(this.addr,!1,Gd),De(e,i)}}function Pv(o,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;o.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Ne(e,i))return;Vd.set(i),o.uniformMatrix4fv(this.addr,!1,Vd),De(e,i)}}function Iv(o,t){const e=this.cache;e[0]!==t&&(o.uniform1i(this.addr,t),e[0]=t)}function Lv(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;o.uniform2iv(this.addr,t),De(e,t)}}function Nv(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;o.uniform3iv(this.addr,t),De(e,t)}}function Dv(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;o.uniform4iv(this.addr,t),De(e,t)}}function Uv(o,t){const e=this.cache;e[0]!==t&&(o.uniform1ui(this.addr,t),e[0]=t)}function Ov(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;o.uniform2uiv(this.addr,t),De(e,t)}}function Bv(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;o.uniform3uiv(this.addr,t),De(e,t)}}function Fv(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;o.uniform4uiv(this.addr,t),De(e,t)}}function zv(o,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(o.uniform1i(this.addr,n),i[0]=n);const s=this.type===o.SAMPLER_2D_SHADOW?Np:Lp;e.setTexture2D(t||s,n)}function kv(o,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(o.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Up,n)}function Vv(o,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(o.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||Op,n)}function Gv(o,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(o.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Dp,n)}function Hv(o){switch(o){case 5126:return Sv;case 35664:return Ev;case 35665:return Tv;case 35666:return Av;case 35674:return Cv;case 35675:return Rv;case 35676:return Pv;case 5124:case 35670:return Iv;case 35667:case 35671:return Lv;case 35668:case 35672:return Nv;case 35669:case 35673:return Dv;case 5125:return Uv;case 36294:return Ov;case 36295:return Bv;case 36296:return Fv;case 35678:case 36198:case 36298:case 36306:case 35682:return zv;case 35679:case 36299:case 36307:return kv;case 35680:case 36300:case 36308:case 36293:return Vv;case 36289:case 36303:case 36311:case 36292:return Gv}}function Wv(o,t){o.uniform1fv(this.addr,t)}function qv(o,t){const e=er(t,this.size,2);o.uniform2fv(this.addr,e)}function Xv(o,t){const e=er(t,this.size,3);o.uniform3fv(this.addr,e)}function $v(o,t){const e=er(t,this.size,4);o.uniform4fv(this.addr,e)}function Yv(o,t){const e=er(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,e)}function Zv(o,t){const e=er(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,e)}function jv(o,t){const e=er(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,e)}function Kv(o,t){o.uniform1iv(this.addr,t)}function Jv(o,t){o.uniform2iv(this.addr,t)}function Qv(o,t){o.uniform3iv(this.addr,t)}function t_(o,t){o.uniform4iv(this.addr,t)}function e_(o,t){o.uniform1uiv(this.addr,t)}function i_(o,t){o.uniform2uiv(this.addr,t)}function n_(o,t){o.uniform3uiv(this.addr,t)}function s_(o,t){o.uniform4uiv(this.addr,t)}function r_(o,t,e){const i=this.cache,n=t.length,s=$a(e,n);Ne(i,s)||(o.uniform1iv(this.addr,s),De(i,s));for(let r=0;r!==n;++r)e.setTexture2D(t[r]||Lp,s[r])}function o_(o,t,e){const i=this.cache,n=t.length,s=$a(e,n);Ne(i,s)||(o.uniform1iv(this.addr,s),De(i,s));for(let r=0;r!==n;++r)e.setTexture3D(t[r]||Up,s[r])}function a_(o,t,e){const i=this.cache,n=t.length,s=$a(e,n);Ne(i,s)||(o.uniform1iv(this.addr,s),De(i,s));for(let r=0;r!==n;++r)e.setTextureCube(t[r]||Op,s[r])}function l_(o,t,e){const i=this.cache,n=t.length,s=$a(e,n);Ne(i,s)||(o.uniform1iv(this.addr,s),De(i,s));for(let r=0;r!==n;++r)e.setTexture2DArray(t[r]||Dp,s[r])}function c_(o){switch(o){case 5126:return Wv;case 35664:return qv;case 35665:return Xv;case 35666:return $v;case 35674:return Yv;case 35675:return Zv;case 35676:return jv;case 5124:case 35670:return Kv;case 35667:case 35671:return Jv;case 35668:case 35672:return Qv;case 35669:case 35673:return t_;case 5125:return e_;case 36294:return i_;case 36295:return n_;case 36296:return s_;case 35678:case 36198:case 36298:case 36306:case 35682:return r_;case 35679:case 36299:case 36307:return o_;case 35680:case 36300:case 36308:case 36293:return a_;case 36289:case 36303:case 36311:case 36292:return l_}}class h_{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Hv(e.type)}}class d_{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=c_(e.type)}}class u_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let s=0,r=n.length;s!==r;++s){const a=n[s];a.setValue(t,e[a.id],i)}}}const Vl=/(\w+)(\])?(\[|\.)?/g;function Wd(o,t){o.seq.push(t),o.map[t.id]=t}function f_(o,t,e){const i=o.name,n=i.length;for(Vl.lastIndex=0;;){const s=Vl.exec(i),r=Vl.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===n){Wd(e,c===void 0?new h_(a,o,t):new d_(a,o,t));break}else{let u=e.map[a];u===void 0&&(u=new u_(a),Wd(e,u)),e=u}}}class Ea{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const s=t.getActiveUniform(e,n),r=t.getUniformLocation(e,s.name);f_(s,r,this)}}setValue(t,e,i,n){const s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,r=e.length;s!==r;++s){const a=e[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,s=t.length;n!==s;++n){const r=t[n];r.id in e&&i.push(r)}return i}}function qd(o,t,e){const i=o.createShader(t);return o.shaderSource(i,e),o.compileShader(i),i}const p_=37297;let m_=0;function g_(o,t){const e=o.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=n;r<s;r++){const a=r+1;i.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return i.join(`
`)}function y_(o){const t=oe.getPrimaries(oe.workingColorSpace),e=oe.getPrimaries(o);let i;switch(t===e?i="":t===Hr&&e===Gr?i="LinearDisplayP3ToLinearSRGB":t===Gr&&e===Hr&&(i="LinearSRGBToLinearDisplayP3"),o){case mn:case no:return[i,"LinearTransferOETF"];case hi:case Ga:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",o),[i,"LinearTransferOETF"]}}function Xd(o,t,e){const i=o.getShaderParameter(t,o.COMPILE_STATUS),n=o.getShaderInfoLog(t).trim();if(i&&n==="")return"";const s=/ERROR: 0:(\d+)/.exec(n);if(s){const r=parseInt(s[1]);return e.toUpperCase()+`

`+n+`

`+g_(o.getShaderSource(t),r)}else return n}function x_(o,t){const e=y_(t);return`vec4 ${o}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function v_(o,t){let e;switch(t){case Xf:e="Linear";break;case $f:e="Reinhard";break;case Yf:e="OptimizedCineon";break;case dh:e="ACESFilmic";break;case jf:e="AgX";break;case Kf:e="Neutral";break;case Zf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+o+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function __(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Er).join(`
`)}function b_(o){const t=[];for(const e in o){const i=o[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function w_(o,t){const e={},i=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const s=o.getActiveAttrib(t,n),r=s.name;let a=1;s.type===o.FLOAT_MAT2&&(a=2),s.type===o.FLOAT_MAT3&&(a=3),s.type===o.FLOAT_MAT4&&(a=4),e[r]={type:s.type,location:o.getAttribLocation(t,r),locationSize:a}}return e}function Er(o){return o!==""}function $d(o,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Yd(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const M_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kc(o){return o.replace(M_,E_)}const S_=new Map;function E_(o,t){let e=Yt[t];if(e===void 0){const i=S_.get(t);if(i!==void 0)e=Yt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Kc(e)}const T_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zd(o){return o.replace(T_,A_)}function A_(o,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function jd(o){let t=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?t+=`
#define HIGH_PRECISION`:o.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function C_(o){let t="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===ch?t="SHADOWMAP_TYPE_PCF":o.shadowMapType===hh?t="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Bi&&(t="SHADOWMAP_TYPE_VSM"),t}function R_(o){let t="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case dn:case Pn:t="ENVMAP_TYPE_CUBE";break;case Qs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function P_(o){let t="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case Pn:t="ENVMAP_MODE_REFRACTION";break}return t}function I_(o){let t="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case eo:t="ENVMAP_BLENDING_MULTIPLY";break;case Wf:t="ENVMAP_BLENDING_MIX";break;case qf:t="ENVMAP_BLENDING_ADD";break}return t}function L_(o){const t=o.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function N_(o,t,e,i){const n=o.getContext(),s=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=C_(e),c=R_(e),h=P_(e),u=I_(e),d=L_(e),f=__(e),p=b_(s),y=n.createProgram();let m,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Er).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Er).join(`
`),g.length>0&&(g+=`
`)):(m=[jd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Er).join(`
`),g=[jd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==an?"#define TONE_MAPPING":"",e.toneMapping!==an?Yt.tonemapping_pars_fragment:"",e.toneMapping!==an?v_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,x_("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Er).join(`
`)),r=Kc(r),r=$d(r,e),r=Yd(r,e),a=Kc(a),a=$d(a,e),a=Yd(a,e),r=Zd(r),a=Zd(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===Zc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const v=x+m+r,_=x+g+a,A=qd(n,n.VERTEX_SHADER,v),w=qd(n,n.FRAGMENT_SHADER,_);n.attachShader(y,A),n.attachShader(y,w),e.index0AttributeName!==void 0?n.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(y,0,"position"),n.linkProgram(y);function T(I){if(o.debug.checkShaderErrors){const k=n.getProgramInfoLog(y).trim(),N=n.getShaderInfoLog(A).trim(),B=n.getShaderInfoLog(w).trim();let F=!0,D=!0;if(n.getProgramParameter(y,n.LINK_STATUS)===!1)if(F=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(n,y,A,w);else{const $=Xd(n,A,"vertex"),G=Xd(n,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(y,n.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+k+`
`+$+`
`+G)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(N===""||B==="")&&(D=!1);D&&(I.diagnostics={runnable:F,programLog:k,vertexShader:{log:N,prefix:m},fragmentShader:{log:B,prefix:g}})}n.deleteShader(A),n.deleteShader(w),P=new Ea(n,y),M=w_(n,y)}let P;this.getUniforms=function(){return P===void 0&&T(this),P};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=n.getProgramParameter(y,p_)),b},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=m_++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=A,this.fragmentShader=w,this}let D_=0;class U_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),s=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new O_(t),e.set(t,i)),i}}class O_{constructor(t){this.id=D_++,this.code=t,this.usedTimes=0}}function B_(o,t,e,i,n,s,r){const a=new Wa,l=new U_,c=new Set,h=[],u=n.logarithmicDepthBuffer,d=n.vertexTextures;let f=n.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,b,I,k,N){const B=k.fog,F=N.geometry,D=M.isMeshStandardMaterial?k.environment:null,$=(M.isMeshStandardMaterial?e:t).get(M.envMap||D),G=$&&$.mapping===Qs?$.image.height:null,Q=p[M.type];M.precision!==null&&(f=n.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const mt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,dt=mt!==void 0?mt.length:0;let ct=0;F.morphAttributes.position!==void 0&&(ct=1),F.morphAttributes.normal!==void 0&&(ct=2),F.morphAttributes.color!==void 0&&(ct=3);let Kt,Y,rt,bt;if(Q){const he=Ei[Q];Kt=he.vertexShader,Y=he.fragmentShader}else Kt=M.vertexShader,Y=M.fragmentShader,l.update(M),rt=l.getVertexShaderID(M),bt=l.getFragmentShaderID(M);const ht=o.getRenderTarget(),Ht=N.isInstancedMesh===!0,Xt=N.isBatchedMesh===!0,Vt=!!M.map,U=!!M.matcap,K=!!$,it=!!M.aoMap,at=!!M.lightMap,st=!!M.bumpMap,ot=!!M.normalMap,wt=!!M.displacementMap,vt=!!M.emissiveMap,Gt=!!M.metalnessMap,L=!!M.roughnessMap,E=M.anisotropy>0,X=M.clearcoat>0,et=M.dispersion>0,tt=M.iridescence>0,nt=M.sheen>0,Lt=M.transmission>0,yt=E&&!!M.anisotropyMap,xt=X&&!!M.clearcoatMap,$t=X&&!!M.clearcoatNormalMap,lt=X&&!!M.clearcoatRoughnessMap,Pt=tt&&!!M.iridescenceMap,Jt=tt&&!!M.iridescenceThicknessMap,Ft=nt&&!!M.sheenColorMap,_t=nt&&!!M.sheenRoughnessMap,jt=!!M.specularMap,Qt=!!M.specularColorMap,Me=!!M.specularIntensityMap,O=Lt&&!!M.transmissionMap,Mt=Lt&&!!M.thicknessMap,Z=!!M.gradientMap,J=!!M.alphaMap,ft=M.alphaTest>0,zt=!!M.alphaHash,se=!!M.extensions;let Se=an;M.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(Se=o.toneMapping);const Ue={shaderID:Q,shaderType:M.type,shaderName:M.name,vertexShader:Kt,fragmentShader:Y,defines:M.defines,customVertexShaderID:rt,customFragmentShaderID:bt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Xt,batchingColor:Xt&&N._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&N.instanceColor!==null,instancingMorph:Ht&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ht===null?o.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:mn,alphaToCoverage:!!M.alphaToCoverage,map:Vt,matcap:U,envMap:K,envMapMode:K&&$.mapping,envMapCubeUVHeight:G,aoMap:it,lightMap:at,bumpMap:st,normalMap:ot,displacementMap:d&&wt,emissiveMap:vt,normalMapObjectSpace:ot&&M.normalMapType===fp,normalMapTangentSpace:ot&&M.normalMapType===In,metalnessMap:Gt,roughnessMap:L,anisotropy:E,anisotropyMap:yt,clearcoat:X,clearcoatMap:xt,clearcoatNormalMap:$t,clearcoatRoughnessMap:lt,dispersion:et,iridescence:tt,iridescenceMap:Pt,iridescenceThicknessMap:Jt,sheen:nt,sheenColorMap:Ft,sheenRoughnessMap:_t,specularMap:jt,specularColorMap:Qt,specularIntensityMap:Me,transmission:Lt,transmissionMap:O,thicknessMap:Mt,gradientMap:Z,opaque:M.transparent===!1&&M.blending===as&&M.alphaToCoverage===!1,alphaMap:J,alphaTest:ft,alphaHash:zt,combine:M.combine,mapUv:Vt&&y(M.map.channel),aoMapUv:it&&y(M.aoMap.channel),lightMapUv:at&&y(M.lightMap.channel),bumpMapUv:st&&y(M.bumpMap.channel),normalMapUv:ot&&y(M.normalMap.channel),displacementMapUv:wt&&y(M.displacementMap.channel),emissiveMapUv:vt&&y(M.emissiveMap.channel),metalnessMapUv:Gt&&y(M.metalnessMap.channel),roughnessMapUv:L&&y(M.roughnessMap.channel),anisotropyMapUv:yt&&y(M.anisotropyMap.channel),clearcoatMapUv:xt&&y(M.clearcoatMap.channel),clearcoatNormalMapUv:$t&&y(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&y(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&y(M.iridescenceMap.channel),iridescenceThicknessMapUv:Jt&&y(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&y(M.sheenColorMap.channel),sheenRoughnessMapUv:_t&&y(M.sheenRoughnessMap.channel),specularMapUv:jt&&y(M.specularMap.channel),specularColorMapUv:Qt&&y(M.specularColorMap.channel),specularIntensityMapUv:Me&&y(M.specularIntensityMap.channel),transmissionMapUv:O&&y(M.transmissionMap.channel),thicknessMapUv:Mt&&y(M.thicknessMap.channel),alphaMapUv:J&&y(M.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ot||E),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!F.attributes.uv&&(Vt||J),fog:!!B,useFog:M.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:N.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:ct,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:o.shadowMap.enabled&&I.length>0,shadowMapType:o.shadowMap.type,toneMapping:Se,decodeVideoTexture:Vt&&M.map.isVideoTexture===!0&&oe.getTransfer(M.map.colorSpace)===ue,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ce,flipSided:M.side===Je,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:se&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:se&&M.extensions.multiDraw===!0&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ue.vertexUv1s=c.has(1),Ue.vertexUv2s=c.has(2),Ue.vertexUv3s=c.has(3),c.clear(),Ue}function g(M){const b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(const I in M.defines)b.push(I),b.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(x(b,M),v(b,M),b.push(o.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function x(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function v(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.skinning&&a.enable(4),b.morphTargets&&a.enable(5),b.morphNormals&&a.enable(6),b.morphColors&&a.enable(7),b.premultipliedAlpha&&a.enable(8),b.shadowMapEnabled&&a.enable(9),b.doubleSided&&a.enable(10),b.flipSided&&a.enable(11),b.useDepthPacking&&a.enable(12),b.dithering&&a.enable(13),b.transmission&&a.enable(14),b.sheen&&a.enable(15),b.opaque&&a.enable(16),b.pointsUvs&&a.enable(17),b.decodeVideoTexture&&a.enable(18),b.alphaToCoverage&&a.enable(19),M.push(a.mask)}function _(M){const b=p[M.type];let I;if(b){const k=Ei[b];I=Cp.clone(k.uniforms)}else I=M.uniforms;return I}function A(M,b){let I;for(let k=0,N=h.length;k<N;k++){const B=h[k];if(B.cacheKey===b){I=B,++I.usedTimes;break}}return I===void 0&&(I=new N_(o,b,M,s),h.push(I)),I}function w(M){if(--M.usedTimes===0){const b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function T(M){l.remove(M)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:_,acquireProgram:A,releaseProgram:w,releaseShaderCache:T,programs:h,dispose:P}}function F_(){let o=new WeakMap;function t(s){let r=o.get(s);return r===void 0&&(r={},o.set(s,r)),r}function e(s){o.delete(s)}function i(s,r,a){o.get(s)[r]=a}function n(){o=new WeakMap}return{get:t,remove:e,update:i,dispose:n}}function z_(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.z!==t.z?o.z-t.z:o.id-t.id}function Kd(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function Jd(){const o=[];let t=0;const e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function r(u,d,f,p,y,m){let g=o[t];return g===void 0?(g={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:y,group:m},o[t]=g):(g.id=u.id,g.object=u,g.geometry=d,g.material=f,g.groupOrder=p,g.renderOrder=u.renderOrder,g.z=y,g.group=m),t++,g}function a(u,d,f,p,y,m){const g=r(u,d,f,p,y,m);f.transmission>0?i.push(g):f.transparent===!0?n.push(g):e.push(g)}function l(u,d,f,p,y,m){const g=r(u,d,f,p,y,m);f.transmission>0?i.unshift(g):f.transparent===!0?n.unshift(g):e.unshift(g)}function c(u,d){e.length>1&&e.sort(u||z_),i.length>1&&i.sort(d||Kd),n.length>1&&n.sort(d||Kd)}function h(){for(let u=t,d=o.length;u<d;u++){const f=o[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:a,unshift:l,finish:h,sort:c}}function k_(){let o=new WeakMap;function t(i,n){const s=o.get(i);let r;return s===void 0?(r=new Jd,o.set(i,[r])):n>=s.length?(r=new Jd,s.push(r)):r=s[n],r}function e(){o=new WeakMap}return{get:t,dispose:e}}function V_(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new pt};break;case"SpotLight":e={position:new R,direction:new R,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":e={color:new pt,position:new R,halfWidth:new R,halfHeight:new R};break}return o[t.id]=e,e}}}function G_(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new j};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new j};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new j,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=e,e}}}let H_=0;function W_(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function q_(o){const t=new V_,e=G_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new R);const n=new R,s=new Ut,r=new Ut;function a(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let f=0,p=0,y=0,m=0,g=0,x=0,v=0,_=0,A=0,w=0,T=0;c.sort(W_);for(let M=0,b=c.length;M<b;M++){const I=c[M],k=I.color,N=I.intensity,B=I.distance,F=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=k.r*N,u+=k.g*N,d+=k.b*N;else if(I.isLightProbe){for(let D=0;D<9;D++)i.probe[D].addScaledVector(I.sh.coefficients[D],N);T++}else if(I.isDirectionalLight){const D=t.get(I);if(D.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const $=I.shadow,G=e.get(I);G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,i.directionalShadow[f]=G,i.directionalShadowMap[f]=F,i.directionalShadowMatrix[f]=I.shadow.matrix,x++}i.directional[f]=D,f++}else if(I.isSpotLight){const D=t.get(I);D.position.setFromMatrixPosition(I.matrixWorld),D.color.copy(k).multiplyScalar(N),D.distance=B,D.coneCos=Math.cos(I.angle),D.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),D.decay=I.decay,i.spot[y]=D;const $=I.shadow;if(I.map&&(i.spotLightMap[A]=I.map,A++,$.updateMatrices(I),I.castShadow&&w++),i.spotLightMatrix[y]=$.matrix,I.castShadow){const G=e.get(I);G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,i.spotShadow[y]=G,i.spotShadowMap[y]=F,_++}y++}else if(I.isRectAreaLight){const D=t.get(I);D.color.copy(k).multiplyScalar(N),D.halfWidth.set(I.width*.5,0,0),D.halfHeight.set(0,I.height*.5,0),i.rectArea[m]=D,m++}else if(I.isPointLight){const D=t.get(I);if(D.color.copy(I.color).multiplyScalar(I.intensity),D.distance=I.distance,D.decay=I.decay,I.castShadow){const $=I.shadow,G=e.get(I);G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,G.shadowCameraNear=$.camera.near,G.shadowCameraFar=$.camera.far,i.pointShadow[p]=G,i.pointShadowMap[p]=F,i.pointShadowMatrix[p]=I.shadow.matrix,v++}i.point[p]=D,p++}else if(I.isHemisphereLight){const D=t.get(I);D.skyColor.copy(I.color).multiplyScalar(N),D.groundColor.copy(I.groundColor).multiplyScalar(N),i.hemi[g]=D,g++}}m>0&&(o.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=gt.LTC_FLOAT_1,i.rectAreaLTC2=gt.LTC_FLOAT_2):(i.rectAreaLTC1=gt.LTC_HALF_1,i.rectAreaLTC2=gt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const P=i.hash;(P.directionalLength!==f||P.pointLength!==p||P.spotLength!==y||P.rectAreaLength!==m||P.hemiLength!==g||P.numDirectionalShadows!==x||P.numPointShadows!==v||P.numSpotShadows!==_||P.numSpotMaps!==A||P.numLightProbes!==T)&&(i.directional.length=f,i.spot.length=y,i.rectArea.length=m,i.point.length=p,i.hemi.length=g,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=_+A-w,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=T,P.directionalLength=f,P.pointLength=p,P.spotLength=y,P.rectAreaLength=m,P.hemiLength=g,P.numDirectionalShadows=x,P.numPointShadows=v,P.numSpotShadows=_,P.numSpotMaps=A,P.numLightProbes=T,i.version=H_++)}function l(c,h){let u=0,d=0,f=0,p=0,y=0;const m=h.matrixWorldInverse;for(let g=0,x=c.length;g<x;g++){const v=c[g];if(v.isDirectionalLight){const _=i.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(m),u++}else if(v.isSpotLight){const _=i.spot[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(m),f++}else if(v.isRectAreaLight){const _=i.rectArea[p];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),r.identity(),s.copy(v.matrixWorld),s.premultiply(m),r.extractRotation(s),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),p++}else if(v.isPointLight){const _=i.point[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){const _=i.hemi[y];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),y++}}}return{setup:a,setupView:l,state:i}}function Qd(o){const t=new q_(o),e=[],i=[];function n(h){c.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function r(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:r}}function X_(o){let t=new WeakMap;function e(n,s=0){const r=t.get(n);let a;return r===void 0?(a=new Qd(o),t.set(n,[a])):s>=r.length?(a=new Qd(o),r.push(a)):a=r[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}class Rh extends Xe{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Ph extends Xe{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const $_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Y_=`uniform sampler2D shadow_pass;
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
}`;function Z_(o,t,e){let i=new ro;const n=new j,s=new j,r=new ce,a=new Rh({depthPacking:up}),l=new Ph,c={},h=e.maxTextureSize,u={[hn]:Je,[Je]:hn,[Ce]:Ce},d=new ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new j},radius:{value:4}},vertexShader:$_,fragmentShader:Y_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new kt;p.setAttribute("position",new ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new Ct(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ch;let g=this.type;this.render=function(w,T,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const M=o.getRenderTarget(),b=o.getActiveCubeFace(),I=o.getActiveMipmapLevel(),k=o.state;k.setBlending(on),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const N=g!==Bi&&this.type===Bi,B=g===Bi&&this.type!==Bi;for(let F=0,D=w.length;F<D;F++){const $=w[F],G=$.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;n.copy(G.mapSize);const Q=G.getFrameExtents();if(n.multiply(Q),s.copy(G.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/Q.x),n.x=s.x*Q.x,G.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/Q.y),n.y=s.y*Q.y,G.mapSize.y=s.y)),G.map===null||N===!0||B===!0){const dt=this.type!==Bi?{minFilter:ke,magFilter:ke}:{};G.map!==null&&G.map.dispose(),G.map=new Ci(n.x,n.y,dt),G.map.texture.name=$.name+".shadowMap",G.camera.updateProjectionMatrix()}o.setRenderTarget(G.map),o.clear();const mt=G.getViewportCount();for(let dt=0;dt<mt;dt++){const ct=G.getViewport(dt);r.set(s.x*ct.x,s.y*ct.y,s.x*ct.z,s.y*ct.w),k.viewport(r),G.updateMatrices($,dt),i=G.getFrustum(),_(T,P,G.camera,$,this.type)}G.isPointLightShadow!==!0&&this.type===Bi&&x(G,P),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,o.setRenderTarget(M,b,I)};function x(w,T){const P=t.update(y);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ci(n.x,n.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,o.setRenderTarget(w.mapPass),o.clear(),o.renderBufferDirect(T,null,P,d,y,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,o.setRenderTarget(w.map),o.clear(),o.renderBufferDirect(T,null,P,f,y,null)}function v(w,T,P,M){let b=null;const I=P.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)b=I;else if(b=P.isPointLight===!0?l:a,o.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const k=b.uuid,N=T.uuid;let B=c[k];B===void 0&&(B={},c[k]=B);let F=B[N];F===void 0&&(F=b.clone(),B[N]=F,T.addEventListener("dispose",A)),b=F}if(b.visible=T.visible,b.wireframe=T.wireframe,M===Bi?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:u[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,P.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const k=o.properties.get(b);k.light=P}return b}function _(w,T,P,M,b){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===Bi)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,w.matrixWorld);const N=t.update(w),B=w.material;if(Array.isArray(B)){const F=N.groups;for(let D=0,$=F.length;D<$;D++){const G=F[D],Q=B[G.materialIndex];if(Q&&Q.visible){const mt=v(w,Q,M,b);w.onBeforeShadow(o,w,T,P,N,mt,G),o.renderBufferDirect(P,null,N,mt,w,G),w.onAfterShadow(o,w,T,P,N,mt,G)}}}else if(B.visible){const F=v(w,B,M,b);w.onBeforeShadow(o,w,T,P,N,F,null),o.renderBufferDirect(P,null,N,F,w,null),w.onAfterShadow(o,w,T,P,N,F,null)}}const k=w.children;for(let N=0,B=k.length;N<B;N++)_(k[N],T,P,M,b)}function A(w){w.target.removeEventListener("dispose",A);for(const P in c){const M=c[P],b=w.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}function j_(o){function t(){let O=!1;const Mt=new ce;let Z=null;const J=new ce(0,0,0,0);return{setMask:function(ft){Z!==ft&&!O&&(o.colorMask(ft,ft,ft,ft),Z=ft)},setLocked:function(ft){O=ft},setClear:function(ft,zt,se,Se,Ue){Ue===!0&&(ft*=Se,zt*=Se,se*=Se),Mt.set(ft,zt,se,Se),J.equals(Mt)===!1&&(o.clearColor(ft,zt,se,Se),J.copy(Mt))},reset:function(){O=!1,Z=null,J.set(-1,0,0,0)}}}function e(){let O=!1,Mt=null,Z=null,J=null;return{setTest:function(ft){ft?bt(o.DEPTH_TEST):ht(o.DEPTH_TEST)},setMask:function(ft){Mt!==ft&&!O&&(o.depthMask(ft),Mt=ft)},setFunc:function(ft){if(Z!==ft){switch(ft){case Bf:o.depthFunc(o.NEVER);break;case Ff:o.depthFunc(o.ALWAYS);break;case zf:o.depthFunc(o.LESS);break;case Nr:o.depthFunc(o.LEQUAL);break;case kf:o.depthFunc(o.EQUAL);break;case Vf:o.depthFunc(o.GEQUAL);break;case Gf:o.depthFunc(o.GREATER);break;case Hf:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Z=ft}},setLocked:function(ft){O=ft},setClear:function(ft){J!==ft&&(o.clearDepth(ft),J=ft)},reset:function(){O=!1,Mt=null,Z=null,J=null}}}function i(){let O=!1,Mt=null,Z=null,J=null,ft=null,zt=null,se=null,Se=null,Ue=null;return{setTest:function(he){O||(he?bt(o.STENCIL_TEST):ht(o.STENCIL_TEST))},setMask:function(he){Mt!==he&&!O&&(o.stencilMask(he),Mt=he)},setFunc:function(he,Li,Ni){(Z!==he||J!==Li||ft!==Ni)&&(o.stencilFunc(he,Li,Ni),Z=he,J=Li,ft=Ni)},setOp:function(he,Li,Ni){(zt!==he||se!==Li||Se!==Ni)&&(o.stencilOp(he,Li,Ni),zt=he,se=Li,Se=Ni)},setLocked:function(he){O=he},setClear:function(he){Ue!==he&&(o.clearStencil(he),Ue=he)},reset:function(){O=!1,Mt=null,Z=null,J=null,ft=null,zt=null,se=null,Se=null,Ue=null}}}const n=new t,s=new e,r=new i,a=new WeakMap,l=new WeakMap;let c={},h={},u=new WeakMap,d=[],f=null,p=!1,y=null,m=null,g=null,x=null,v=null,_=null,A=null,w=new pt(0,0,0),T=0,P=!1,M=null,b=null,I=null,k=null,N=null;const B=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,D=0;const $=o.getParameter(o.VERSION);$.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec($)[1]),F=D>=1):$.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),F=D>=2);let G=null,Q={};const mt=o.getParameter(o.SCISSOR_BOX),dt=o.getParameter(o.VIEWPORT),ct=new ce().fromArray(mt),Kt=new ce().fromArray(dt);function Y(O,Mt,Z,J){const ft=new Uint8Array(4),zt=o.createTexture();o.bindTexture(O,zt),o.texParameteri(O,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(O,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let se=0;se<Z;se++)O===o.TEXTURE_3D||O===o.TEXTURE_2D_ARRAY?o.texImage3D(Mt,0,o.RGBA,1,1,J,0,o.RGBA,o.UNSIGNED_BYTE,ft):o.texImage2D(Mt+se,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,ft);return zt}const rt={};rt[o.TEXTURE_2D]=Y(o.TEXTURE_2D,o.TEXTURE_2D,1),rt[o.TEXTURE_CUBE_MAP]=Y(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),rt[o.TEXTURE_2D_ARRAY]=Y(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),rt[o.TEXTURE_3D]=Y(o.TEXTURE_3D,o.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),r.setClear(0),bt(o.DEPTH_TEST),s.setFunc(Nr),st(!1),ot(xc),bt(o.CULL_FACE),it(on);function bt(O){c[O]!==!0&&(o.enable(O),c[O]=!0)}function ht(O){c[O]!==!1&&(o.disable(O),c[O]=!1)}function Ht(O,Mt){return h[O]!==Mt?(o.bindFramebuffer(O,Mt),h[O]=Mt,O===o.DRAW_FRAMEBUFFER&&(h[o.FRAMEBUFFER]=Mt),O===o.FRAMEBUFFER&&(h[o.DRAW_FRAMEBUFFER]=Mt),!0):!1}function Xt(O,Mt){let Z=d,J=!1;if(O){Z=u.get(Mt),Z===void 0&&(Z=[],u.set(Mt,Z));const ft=O.textures;if(Z.length!==ft.length||Z[0]!==o.COLOR_ATTACHMENT0){for(let zt=0,se=ft.length;zt<se;zt++)Z[zt]=o.COLOR_ATTACHMENT0+zt;Z.length=ft.length,J=!0}}else Z[0]!==o.BACK&&(Z[0]=o.BACK,J=!0);J&&o.drawBuffers(Z)}function Vt(O){return f!==O?(o.useProgram(O),f=O,!0):!1}const U={[An]:o.FUNC_ADD,[_f]:o.FUNC_SUBTRACT,[bf]:o.FUNC_REVERSE_SUBTRACT};U[wf]=o.MIN,U[Mf]=o.MAX;const K={[Sf]:o.ZERO,[Ef]:o.ONE,[Tf]:o.SRC_COLOR,[La]:o.SRC_ALPHA,[Lf]:o.SRC_ALPHA_SATURATE,[Pf]:o.DST_COLOR,[Cf]:o.DST_ALPHA,[Af]:o.ONE_MINUS_SRC_COLOR,[Na]:o.ONE_MINUS_SRC_ALPHA,[If]:o.ONE_MINUS_DST_COLOR,[Rf]:o.ONE_MINUS_DST_ALPHA,[Nf]:o.CONSTANT_COLOR,[Df]:o.ONE_MINUS_CONSTANT_COLOR,[Uf]:o.CONSTANT_ALPHA,[Of]:o.ONE_MINUS_CONSTANT_ALPHA};function it(O,Mt,Z,J,ft,zt,se,Se,Ue,he){if(O===on){p===!0&&(ht(o.BLEND),p=!1);return}if(p===!1&&(bt(o.BLEND),p=!0),O!==vf){if(O!==y||he!==P){if((m!==An||v!==An)&&(o.blendEquation(o.FUNC_ADD),m=An,v=An),he)switch(O){case as:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case hs:o.blendFunc(o.ONE,o.ONE);break;case vc:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case _c:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case as:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case hs:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case vc:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case _c:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}g=null,x=null,_=null,A=null,w.set(0,0,0),T=0,y=O,P=he}return}ft=ft||Mt,zt=zt||Z,se=se||J,(Mt!==m||ft!==v)&&(o.blendEquationSeparate(U[Mt],U[ft]),m=Mt,v=ft),(Z!==g||J!==x||zt!==_||se!==A)&&(o.blendFuncSeparate(K[Z],K[J],K[zt],K[se]),g=Z,x=J,_=zt,A=se),(Se.equals(w)===!1||Ue!==T)&&(o.blendColor(Se.r,Se.g,Se.b,Ue),w.copy(Se),T=Ue),y=O,P=!1}function at(O,Mt){O.side===Ce?ht(o.CULL_FACE):bt(o.CULL_FACE);let Z=O.side===Je;Mt&&(Z=!Z),st(Z),O.blending===as&&O.transparent===!1?it(on):it(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),s.setFunc(O.depthFunc),s.setTest(O.depthTest),s.setMask(O.depthWrite),n.setMask(O.colorWrite);const J=O.stencilWrite;r.setTest(J),J&&(r.setMask(O.stencilWriteMask),r.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),r.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),vt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?bt(o.SAMPLE_ALPHA_TO_COVERAGE):ht(o.SAMPLE_ALPHA_TO_COVERAGE)}function st(O){M!==O&&(O?o.frontFace(o.CW):o.frontFace(o.CCW),M=O)}function ot(O){O!==yf?(bt(o.CULL_FACE),O!==b&&(O===xc?o.cullFace(o.BACK):O===xf?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):ht(o.CULL_FACE),b=O}function wt(O){O!==I&&(F&&o.lineWidth(O),I=O)}function vt(O,Mt,Z){O?(bt(o.POLYGON_OFFSET_FILL),(k!==Mt||N!==Z)&&(o.polygonOffset(Mt,Z),k=Mt,N=Z)):ht(o.POLYGON_OFFSET_FILL)}function Gt(O){O?bt(o.SCISSOR_TEST):ht(o.SCISSOR_TEST)}function L(O){O===void 0&&(O=o.TEXTURE0+B-1),G!==O&&(o.activeTexture(O),G=O)}function E(O,Mt,Z){Z===void 0&&(G===null?Z=o.TEXTURE0+B-1:Z=G);let J=Q[Z];J===void 0&&(J={type:void 0,texture:void 0},Q[Z]=J),(J.type!==O||J.texture!==Mt)&&(G!==Z&&(o.activeTexture(Z),G=Z),o.bindTexture(O,Mt||rt[O]),J.type=O,J.texture=Mt)}function X(){const O=Q[G];O!==void 0&&O.type!==void 0&&(o.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function et(){try{o.compressedTexImage2D.apply(o,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function tt(){try{o.compressedTexImage3D.apply(o,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function nt(){try{o.texSubImage2D.apply(o,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Lt(){try{o.texSubImage3D.apply(o,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function yt(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function xt(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function $t(){try{o.texStorage2D.apply(o,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function lt(){try{o.texStorage3D.apply(o,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Pt(){try{o.texImage2D.apply(o,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Jt(){try{o.texImage3D.apply(o,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ft(O){ct.equals(O)===!1&&(o.scissor(O.x,O.y,O.z,O.w),ct.copy(O))}function _t(O){Kt.equals(O)===!1&&(o.viewport(O.x,O.y,O.z,O.w),Kt.copy(O))}function jt(O,Mt){let Z=l.get(Mt);Z===void 0&&(Z=new WeakMap,l.set(Mt,Z));let J=Z.get(O);J===void 0&&(J=o.getUniformBlockIndex(Mt,O.name),Z.set(O,J))}function Qt(O,Mt){const J=l.get(Mt).get(O);a.get(Mt)!==J&&(o.uniformBlockBinding(Mt,J,O.__bindingPointIndex),a.set(Mt,J))}function Me(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),c={},G=null,Q={},h={},u=new WeakMap,d=[],f=null,p=!1,y=null,m=null,g=null,x=null,v=null,_=null,A=null,w=new pt(0,0,0),T=0,P=!1,M=null,b=null,I=null,k=null,N=null,ct.set(0,0,o.canvas.width,o.canvas.height),Kt.set(0,0,o.canvas.width,o.canvas.height),n.reset(),s.reset(),r.reset()}return{buffers:{color:n,depth:s,stencil:r},enable:bt,disable:ht,bindFramebuffer:Ht,drawBuffers:Xt,useProgram:Vt,setBlending:it,setMaterial:at,setFlipSided:st,setCullFace:ot,setLineWidth:wt,setPolygonOffset:vt,setScissorTest:Gt,activeTexture:L,bindTexture:E,unbindTexture:X,compressedTexImage2D:et,compressedTexImage3D:tt,texImage2D:Pt,texImage3D:Jt,updateUBOMapping:jt,uniformBlockBinding:Qt,texStorage2D:$t,texStorage3D:lt,texSubImage2D:nt,texSubImage3D:Lt,compressedTexSubImage2D:yt,compressedTexSubImage3D:xt,scissor:Ft,viewport:_t,reset:Me}}function K_(o,t,e,i,n,s,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new j,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,E){return f?new OffscreenCanvas(L,E):Xr("canvas")}function y(L,E,X){let et=1;const tt=Gt(L);if((tt.width>X||tt.height>X)&&(et=X/Math.max(tt.width,tt.height)),et<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const nt=Math.floor(et*tt.width),Lt=Math.floor(et*tt.height);u===void 0&&(u=p(nt,Lt));const yt=E?p(nt,Lt):u;return yt.width=nt,yt.height=Lt,yt.getContext("2d").drawImage(L,0,0,nt,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+nt+"x"+Lt+")."),yt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),L;return L}function m(L){return L.generateMipmaps&&L.minFilter!==ke&&L.minFilter!==Pe}function g(L){o.generateMipmap(L)}function x(L,E,X,et,tt=!1){if(L!==null){if(o[L]!==void 0)return o[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let nt=E;if(E===o.RED&&(X===o.FLOAT&&(nt=o.R32F),X===o.HALF_FLOAT&&(nt=o.R16F),X===o.UNSIGNED_BYTE&&(nt=o.R8)),E===o.RED_INTEGER&&(X===o.UNSIGNED_BYTE&&(nt=o.R8UI),X===o.UNSIGNED_SHORT&&(nt=o.R16UI),X===o.UNSIGNED_INT&&(nt=o.R32UI),X===o.BYTE&&(nt=o.R8I),X===o.SHORT&&(nt=o.R16I),X===o.INT&&(nt=o.R32I)),E===o.RG&&(X===o.FLOAT&&(nt=o.RG32F),X===o.HALF_FLOAT&&(nt=o.RG16F),X===o.UNSIGNED_BYTE&&(nt=o.RG8)),E===o.RG_INTEGER&&(X===o.UNSIGNED_BYTE&&(nt=o.RG8UI),X===o.UNSIGNED_SHORT&&(nt=o.RG16UI),X===o.UNSIGNED_INT&&(nt=o.RG32UI),X===o.BYTE&&(nt=o.RG8I),X===o.SHORT&&(nt=o.RG16I),X===o.INT&&(nt=o.RG32I)),E===o.RGB&&X===o.UNSIGNED_INT_5_9_9_9_REV&&(nt=o.RGB9_E5),E===o.RGBA){const Lt=tt?Vr:oe.getTransfer(et);X===o.FLOAT&&(nt=o.RGBA32F),X===o.HALF_FLOAT&&(nt=o.RGBA16F),X===o.UNSIGNED_BYTE&&(nt=Lt===ue?o.SRGB8_ALPHA8:o.RGBA8),X===o.UNSIGNED_SHORT_4_4_4_4&&(nt=o.RGBA4),X===o.UNSIGNED_SHORT_5_5_5_1&&(nt=o.RGB5_A1)}return(nt===o.R16F||nt===o.R32F||nt===o.RG16F||nt===o.RG32F||nt===o.RGBA16F||nt===o.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function v(L,E){let X;return L?E===null||E===ds||E===us?X=o.DEPTH24_STENCIL8:E===ui?X=o.DEPTH32F_STENCIL8:E===Fr&&(X=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ds||E===us?X=o.DEPTH_COMPONENT24:E===ui?X=o.DEPTH_COMPONENT32F:E===Fr&&(X=o.DEPTH_COMPONENT16),X}function _(L,E){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==ke&&L.minFilter!==Pe?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function A(L){const E=L.target;E.removeEventListener("dispose",A),T(E),E.isVideoTexture&&h.delete(E)}function w(L){const E=L.target;E.removeEventListener("dispose",w),M(E)}function T(L){const E=i.get(L);if(E.__webglInit===void 0)return;const X=L.source,et=d.get(X);if(et){const tt=et[E.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&P(L),Object.keys(et).length===0&&d.delete(X)}i.remove(L)}function P(L){const E=i.get(L);o.deleteTexture(E.__webglTexture);const X=L.source,et=d.get(X);delete et[E.__cacheKey],r.memory.textures--}function M(L){const E=i.get(L);if(L.depthTexture&&L.depthTexture.dispose(),L.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(E.__webglFramebuffer[et]))for(let tt=0;tt<E.__webglFramebuffer[et].length;tt++)o.deleteFramebuffer(E.__webglFramebuffer[et][tt]);else o.deleteFramebuffer(E.__webglFramebuffer[et]);E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer[et])}else{if(Array.isArray(E.__webglFramebuffer))for(let et=0;et<E.__webglFramebuffer.length;et++)o.deleteFramebuffer(E.__webglFramebuffer[et]);else o.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&o.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let et=0;et<E.__webglColorRenderbuffer.length;et++)E.__webglColorRenderbuffer[et]&&o.deleteRenderbuffer(E.__webglColorRenderbuffer[et]);E.__webglDepthRenderbuffer&&o.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const X=L.textures;for(let et=0,tt=X.length;et<tt;et++){const nt=i.get(X[et]);nt.__webglTexture&&(o.deleteTexture(nt.__webglTexture),r.memory.textures--),i.remove(X[et])}i.remove(L)}let b=0;function I(){b=0}function k(){const L=b;return L>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+n.maxTextures),b+=1,L}function N(L){const E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function B(L,E){const X=i.get(L);if(L.isVideoTexture&&wt(L),L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){const et=L.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Kt(X,L,E);return}}e.bindTexture(o.TEXTURE_2D,X.__webglTexture,o.TEXTURE0+E)}function F(L,E){const X=i.get(L);if(L.version>0&&X.__version!==L.version){Kt(X,L,E);return}e.bindTexture(o.TEXTURE_2D_ARRAY,X.__webglTexture,o.TEXTURE0+E)}function D(L,E){const X=i.get(L);if(L.version>0&&X.__version!==L.version){Kt(X,L,E);return}e.bindTexture(o.TEXTURE_3D,X.__webglTexture,o.TEXTURE0+E)}function $(L,E){const X=i.get(L);if(L.version>0&&X.__version!==L.version){Y(X,L,E);return}e.bindTexture(o.TEXTURE_CUBE_MAP,X.__webglTexture,o.TEXTURE0+E)}const G={[Or]:o.REPEAT,[vi]:o.CLAMP_TO_EDGE,[Br]:o.MIRRORED_REPEAT},Q={[ke]:o.NEAREST,[uh]:o.NEAREST_MIPMAP_NEAREST,[Hs]:o.NEAREST_MIPMAP_LINEAR,[Pe]:o.LINEAR,[Ar]:o.LINEAR_MIPMAP_NEAREST,[Fi]:o.LINEAR_MIPMAP_LINEAR},mt={[pp]:o.NEVER,[_p]:o.ALWAYS,[mp]:o.LESS,[bh]:o.LEQUAL,[gp]:o.EQUAL,[vp]:o.GEQUAL,[yp]:o.GREATER,[xp]:o.NOTEQUAL};function dt(L,E){if(E.type===ui&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Pe||E.magFilter===Ar||E.magFilter===Hs||E.magFilter===Fi||E.minFilter===Pe||E.minFilter===Ar||E.minFilter===Hs||E.minFilter===Fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(L,o.TEXTURE_WRAP_S,G[E.wrapS]),o.texParameteri(L,o.TEXTURE_WRAP_T,G[E.wrapT]),(L===o.TEXTURE_3D||L===o.TEXTURE_2D_ARRAY)&&o.texParameteri(L,o.TEXTURE_WRAP_R,G[E.wrapR]),o.texParameteri(L,o.TEXTURE_MAG_FILTER,Q[E.magFilter]),o.texParameteri(L,o.TEXTURE_MIN_FILTER,Q[E.minFilter]),E.compareFunction&&(o.texParameteri(L,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(L,o.TEXTURE_COMPARE_FUNC,mt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ke||E.minFilter!==Hs&&E.minFilter!==Fi||E.type===ui&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");o.texParameterf(L,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,n.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function ct(L,E){let X=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",A));const et=E.source;let tt=d.get(et);tt===void 0&&(tt={},d.set(et,tt));const nt=N(E);if(nt!==L.__cacheKey){tt[nt]===void 0&&(tt[nt]={texture:o.createTexture(),usedTimes:0},r.memory.textures++,X=!0),tt[nt].usedTimes++;const Lt=tt[L.__cacheKey];Lt!==void 0&&(tt[L.__cacheKey].usedTimes--,Lt.usedTimes===0&&P(E)),L.__cacheKey=nt,L.__webglTexture=tt[nt].texture}return X}function Kt(L,E,X){let et=o.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(et=o.TEXTURE_2D_ARRAY),E.isData3DTexture&&(et=o.TEXTURE_3D);const tt=ct(L,E),nt=E.source;e.bindTexture(et,L.__webglTexture,o.TEXTURE0+X);const Lt=i.get(nt);if(nt.version!==Lt.__version||tt===!0){e.activeTexture(o.TEXTURE0+X);const yt=oe.getPrimaries(oe.workingColorSpace),xt=E.colorSpace===nn?null:oe.getPrimaries(E.colorSpace),$t=E.colorSpace===nn||yt===xt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let lt=y(E.image,!1,n.maxTextureSize);lt=vt(E,lt);const Pt=s.convert(E.format,E.colorSpace),Jt=s.convert(E.type);let Ft=x(E.internalFormat,Pt,Jt,E.colorSpace,E.isVideoTexture);dt(et,E);let _t;const jt=E.mipmaps,Qt=E.isVideoTexture!==!0,Me=Lt.__version===void 0||tt===!0,O=nt.dataReady,Mt=_(E,lt);if(E.isDepthTexture)Ft=v(E.format===fs,E.type),Me&&(Qt?e.texStorage2D(o.TEXTURE_2D,1,Ft,lt.width,lt.height):e.texImage2D(o.TEXTURE_2D,0,Ft,lt.width,lt.height,0,Pt,Jt,null));else if(E.isDataTexture)if(jt.length>0){Qt&&Me&&e.texStorage2D(o.TEXTURE_2D,Mt,Ft,jt[0].width,jt[0].height);for(let Z=0,J=jt.length;Z<J;Z++)_t=jt[Z],Qt?O&&e.texSubImage2D(o.TEXTURE_2D,Z,0,0,_t.width,_t.height,Pt,Jt,_t.data):e.texImage2D(o.TEXTURE_2D,Z,Ft,_t.width,_t.height,0,Pt,Jt,_t.data);E.generateMipmaps=!1}else Qt?(Me&&e.texStorage2D(o.TEXTURE_2D,Mt,Ft,lt.width,lt.height),O&&e.texSubImage2D(o.TEXTURE_2D,0,0,0,lt.width,lt.height,Pt,Jt,lt.data)):e.texImage2D(o.TEXTURE_2D,0,Ft,lt.width,lt.height,0,Pt,Jt,lt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Qt&&Me&&e.texStorage3D(o.TEXTURE_2D_ARRAY,Mt,Ft,jt[0].width,jt[0].height,lt.depth);for(let Z=0,J=jt.length;Z<J;Z++)if(_t=jt[Z],E.format!==si)if(Pt!==null)if(Qt){if(O)if(E.layerUpdates.size>0){for(const ft of E.layerUpdates){const zt=_t.width*_t.height;e.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Z,0,0,ft,_t.width,_t.height,1,Pt,_t.data.slice(zt*ft,zt*(ft+1)),0,0)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Z,0,0,0,_t.width,_t.height,lt.depth,Pt,_t.data,0,0)}else e.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Z,Ft,_t.width,_t.height,lt.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qt?O&&e.texSubImage3D(o.TEXTURE_2D_ARRAY,Z,0,0,0,_t.width,_t.height,lt.depth,Pt,Jt,_t.data):e.texImage3D(o.TEXTURE_2D_ARRAY,Z,Ft,_t.width,_t.height,lt.depth,0,Pt,Jt,_t.data)}else{Qt&&Me&&e.texStorage2D(o.TEXTURE_2D,Mt,Ft,jt[0].width,jt[0].height);for(let Z=0,J=jt.length;Z<J;Z++)_t=jt[Z],E.format!==si?Pt!==null?Qt?O&&e.compressedTexSubImage2D(o.TEXTURE_2D,Z,0,0,_t.width,_t.height,Pt,_t.data):e.compressedTexImage2D(o.TEXTURE_2D,Z,Ft,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qt?O&&e.texSubImage2D(o.TEXTURE_2D,Z,0,0,_t.width,_t.height,Pt,Jt,_t.data):e.texImage2D(o.TEXTURE_2D,Z,Ft,_t.width,_t.height,0,Pt,Jt,_t.data)}else if(E.isDataArrayTexture)if(Qt){if(Me&&e.texStorage3D(o.TEXTURE_2D_ARRAY,Mt,Ft,lt.width,lt.height,lt.depth),O)if(E.layerUpdates.size>0){let Z;switch(Jt){case o.UNSIGNED_BYTE:switch(Pt){case o.ALPHA:Z=1;break;case o.LUMINANCE:Z=1;break;case o.LUMINANCE_ALPHA:Z=2;break;case o.RGB:Z=3;break;case o.RGBA:Z=4;break;default:throw new Error(`Unknown texel size for format ${Pt}.`)}break;case o.UNSIGNED_SHORT_4_4_4_4:case o.UNSIGNED_SHORT_5_5_5_1:case o.UNSIGNED_SHORT_5_6_5:Z=1;break;default:throw new Error(`Unknown texel size for type ${Jt}.`)}const J=lt.width*lt.height*Z;for(const ft of E.layerUpdates)e.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,ft,lt.width,lt.height,1,Pt,Jt,lt.data.slice(J*ft,J*(ft+1)));E.clearLayerUpdates()}else e.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Pt,Jt,lt.data)}else e.texImage3D(o.TEXTURE_2D_ARRAY,0,Ft,lt.width,lt.height,lt.depth,0,Pt,Jt,lt.data);else if(E.isData3DTexture)Qt?(Me&&e.texStorage3D(o.TEXTURE_3D,Mt,Ft,lt.width,lt.height,lt.depth),O&&e.texSubImage3D(o.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Pt,Jt,lt.data)):e.texImage3D(o.TEXTURE_3D,0,Ft,lt.width,lt.height,lt.depth,0,Pt,Jt,lt.data);else if(E.isFramebufferTexture){if(Me)if(Qt)e.texStorage2D(o.TEXTURE_2D,Mt,Ft,lt.width,lt.height);else{let Z=lt.width,J=lt.height;for(let ft=0;ft<Mt;ft++)e.texImage2D(o.TEXTURE_2D,ft,Ft,Z,J,0,Pt,Jt,null),Z>>=1,J>>=1}}else if(jt.length>0){if(Qt&&Me){const Z=Gt(jt[0]);e.texStorage2D(o.TEXTURE_2D,Mt,Ft,Z.width,Z.height)}for(let Z=0,J=jt.length;Z<J;Z++)_t=jt[Z],Qt?O&&e.texSubImage2D(o.TEXTURE_2D,Z,0,0,Pt,Jt,_t):e.texImage2D(o.TEXTURE_2D,Z,Ft,Pt,Jt,_t);E.generateMipmaps=!1}else if(Qt){if(Me){const Z=Gt(lt);e.texStorage2D(o.TEXTURE_2D,Mt,Ft,Z.width,Z.height)}O&&e.texSubImage2D(o.TEXTURE_2D,0,0,0,Pt,Jt,lt)}else e.texImage2D(o.TEXTURE_2D,0,Ft,Pt,Jt,lt);m(E)&&g(et),Lt.__version=nt.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function Y(L,E,X){if(E.image.length!==6)return;const et=ct(L,E),tt=E.source;e.bindTexture(o.TEXTURE_CUBE_MAP,L.__webglTexture,o.TEXTURE0+X);const nt=i.get(tt);if(tt.version!==nt.__version||et===!0){e.activeTexture(o.TEXTURE0+X);const Lt=oe.getPrimaries(oe.workingColorSpace),yt=E.colorSpace===nn?null:oe.getPrimaries(E.colorSpace),xt=E.colorSpace===nn||Lt===yt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);const $t=E.isCompressedTexture||E.image[0].isCompressedTexture,lt=E.image[0]&&E.image[0].isDataTexture,Pt=[];for(let J=0;J<6;J++)!$t&&!lt?Pt[J]=y(E.image[J],!0,n.maxCubemapSize):Pt[J]=lt?E.image[J].image:E.image[J],Pt[J]=vt(E,Pt[J]);const Jt=Pt[0],Ft=s.convert(E.format,E.colorSpace),_t=s.convert(E.type),jt=x(E.internalFormat,Ft,_t,E.colorSpace),Qt=E.isVideoTexture!==!0,Me=nt.__version===void 0||et===!0,O=tt.dataReady;let Mt=_(E,Jt);dt(o.TEXTURE_CUBE_MAP,E);let Z;if($t){Qt&&Me&&e.texStorage2D(o.TEXTURE_CUBE_MAP,Mt,jt,Jt.width,Jt.height);for(let J=0;J<6;J++){Z=Pt[J].mipmaps;for(let ft=0;ft<Z.length;ft++){const zt=Z[ft];E.format!==si?Ft!==null?Qt?O&&e.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft,0,0,zt.width,zt.height,Ft,zt.data):e.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft,jt,zt.width,zt.height,0,zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qt?O&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft,0,0,zt.width,zt.height,Ft,_t,zt.data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft,jt,zt.width,zt.height,0,Ft,_t,zt.data)}}}else{if(Z=E.mipmaps,Qt&&Me){Z.length>0&&Mt++;const J=Gt(Pt[0]);e.texStorage2D(o.TEXTURE_CUBE_MAP,Mt,jt,J.width,J.height)}for(let J=0;J<6;J++)if(lt){Qt?O&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Pt[J].width,Pt[J].height,Ft,_t,Pt[J].data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,jt,Pt[J].width,Pt[J].height,0,Ft,_t,Pt[J].data);for(let ft=0;ft<Z.length;ft++){const se=Z[ft].image[J].image;Qt?O&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft+1,0,0,se.width,se.height,Ft,_t,se.data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft+1,jt,se.width,se.height,0,Ft,_t,se.data)}}else{Qt?O&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ft,_t,Pt[J]):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,jt,Ft,_t,Pt[J]);for(let ft=0;ft<Z.length;ft++){const zt=Z[ft];Qt?O&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft+1,0,0,Ft,_t,zt.image[J]):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+J,ft+1,jt,Ft,_t,zt.image[J])}}}m(E)&&g(o.TEXTURE_CUBE_MAP),nt.__version=tt.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function rt(L,E,X,et,tt,nt){const Lt=s.convert(X.format,X.colorSpace),yt=s.convert(X.type),xt=x(X.internalFormat,Lt,yt,X.colorSpace);if(!i.get(E).__hasExternalTextures){const lt=Math.max(1,E.width>>nt),Pt=Math.max(1,E.height>>nt);tt===o.TEXTURE_3D||tt===o.TEXTURE_2D_ARRAY?e.texImage3D(tt,nt,xt,lt,Pt,E.depth,0,Lt,yt,null):e.texImage2D(tt,nt,xt,lt,Pt,0,Lt,yt,null)}e.bindFramebuffer(o.FRAMEBUFFER,L),ot(E)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,et,tt,i.get(X).__webglTexture,0,st(E)):(tt===o.TEXTURE_2D||tt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,et,tt,i.get(X).__webglTexture,nt),e.bindFramebuffer(o.FRAMEBUFFER,null)}function bt(L,E,X){if(o.bindRenderbuffer(o.RENDERBUFFER,L),E.depthBuffer){const et=E.depthTexture,tt=et&&et.isDepthTexture?et.type:null,nt=v(E.stencilBuffer,tt),Lt=E.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,yt=st(E);ot(E)?a.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,yt,nt,E.width,E.height):X?o.renderbufferStorageMultisample(o.RENDERBUFFER,yt,nt,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,nt,E.width,E.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Lt,o.RENDERBUFFER,L)}else{const et=E.textures;for(let tt=0;tt<et.length;tt++){const nt=et[tt],Lt=s.convert(nt.format,nt.colorSpace),yt=s.convert(nt.type),xt=x(nt.internalFormat,Lt,yt,nt.colorSpace),$t=st(E);X&&ot(E)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,$t,xt,E.width,E.height):ot(E)?a.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,$t,xt,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,xt,E.width,E.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function ht(L,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(o.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),B(E.depthTexture,0);const et=i.get(E.depthTexture).__webglTexture,tt=st(E);if(E.depthTexture.format===ls)ot(E)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,et,0,tt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,et,0);else if(E.depthTexture.format===fs)ot(E)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,et,0,tt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Ht(L){const E=i.get(L),X=L.isWebGLCubeRenderTarget===!0;if(L.depthTexture&&!E.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");ht(E.__webglFramebuffer,L)}else if(X){E.__webglDepthbuffer=[];for(let et=0;et<6;et++)e.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[et]),E.__webglDepthbuffer[et]=o.createRenderbuffer(),bt(E.__webglDepthbuffer[et],L,!1)}else e.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer=o.createRenderbuffer(),bt(E.__webglDepthbuffer,L,!1);e.bindFramebuffer(o.FRAMEBUFFER,null)}function Xt(L,E,X){const et=i.get(L);E!==void 0&&rt(et.__webglFramebuffer,L,L.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),X!==void 0&&Ht(L)}function Vt(L){const E=L.texture,X=i.get(L),et=i.get(E);L.addEventListener("dispose",w);const tt=L.textures,nt=L.isWebGLCubeRenderTarget===!0,Lt=tt.length>1;if(Lt||(et.__webglTexture===void 0&&(et.__webglTexture=o.createTexture()),et.__version=E.version,r.memory.textures++),nt){X.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(E.mipmaps&&E.mipmaps.length>0){X.__webglFramebuffer[yt]=[];for(let xt=0;xt<E.mipmaps.length;xt++)X.__webglFramebuffer[yt][xt]=o.createFramebuffer()}else X.__webglFramebuffer[yt]=o.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){X.__webglFramebuffer=[];for(let yt=0;yt<E.mipmaps.length;yt++)X.__webglFramebuffer[yt]=o.createFramebuffer()}else X.__webglFramebuffer=o.createFramebuffer();if(Lt)for(let yt=0,xt=tt.length;yt<xt;yt++){const $t=i.get(tt[yt]);$t.__webglTexture===void 0&&($t.__webglTexture=o.createTexture(),r.memory.textures++)}if(L.samples>0&&ot(L)===!1){X.__webglMultisampledFramebuffer=o.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(o.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let yt=0;yt<tt.length;yt++){const xt=tt[yt];X.__webglColorRenderbuffer[yt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,X.__webglColorRenderbuffer[yt]);const $t=s.convert(xt.format,xt.colorSpace),lt=s.convert(xt.type),Pt=x(xt.internalFormat,$t,lt,xt.colorSpace,L.isXRRenderTarget===!0),Jt=st(L);o.renderbufferStorageMultisample(o.RENDERBUFFER,Jt,Pt,L.width,L.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+yt,o.RENDERBUFFER,X.__webglColorRenderbuffer[yt])}o.bindRenderbuffer(o.RENDERBUFFER,null),L.depthBuffer&&(X.__webglDepthRenderbuffer=o.createRenderbuffer(),bt(X.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(o.FRAMEBUFFER,null)}}if(nt){e.bindTexture(o.TEXTURE_CUBE_MAP,et.__webglTexture),dt(o.TEXTURE_CUBE_MAP,E);for(let yt=0;yt<6;yt++)if(E.mipmaps&&E.mipmaps.length>0)for(let xt=0;xt<E.mipmaps.length;xt++)rt(X.__webglFramebuffer[yt][xt],L,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,xt);else rt(X.__webglFramebuffer[yt],L,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);m(E)&&g(o.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let yt=0,xt=tt.length;yt<xt;yt++){const $t=tt[yt],lt=i.get($t);e.bindTexture(o.TEXTURE_2D,lt.__webglTexture),dt(o.TEXTURE_2D,$t),rt(X.__webglFramebuffer,L,$t,o.COLOR_ATTACHMENT0+yt,o.TEXTURE_2D,0),m($t)&&g(o.TEXTURE_2D)}e.unbindTexture()}else{let yt=o.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(yt=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),e.bindTexture(yt,et.__webglTexture),dt(yt,E),E.mipmaps&&E.mipmaps.length>0)for(let xt=0;xt<E.mipmaps.length;xt++)rt(X.__webglFramebuffer[xt],L,E,o.COLOR_ATTACHMENT0,yt,xt);else rt(X.__webglFramebuffer,L,E,o.COLOR_ATTACHMENT0,yt,0);m(E)&&g(yt),e.unbindTexture()}L.depthBuffer&&Ht(L)}function U(L){const E=L.textures;for(let X=0,et=E.length;X<et;X++){const tt=E[X];if(m(tt)){const nt=L.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:o.TEXTURE_2D,Lt=i.get(tt).__webglTexture;e.bindTexture(nt,Lt),g(nt),e.unbindTexture()}}}const K=[],it=[];function at(L){if(L.samples>0){if(ot(L)===!1){const E=L.textures,X=L.width,et=L.height;let tt=o.COLOR_BUFFER_BIT;const nt=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Lt=i.get(L),yt=E.length>1;if(yt)for(let xt=0;xt<E.length;xt++)e.bindFramebuffer(o.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+xt,o.RENDERBUFFER,null),e.bindFramebuffer(o.FRAMEBUFFER,Lt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+xt,o.TEXTURE_2D,null,0);e.bindFramebuffer(o.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),e.bindFramebuffer(o.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let xt=0;xt<E.length;xt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(tt|=o.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(tt|=o.STENCIL_BUFFER_BIT)),yt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Lt.__webglColorRenderbuffer[xt]);const $t=i.get(E[xt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,$t,0)}o.blitFramebuffer(0,0,X,et,0,0,X,et,tt,o.NEAREST),l===!0&&(K.length=0,it.length=0,K.push(o.COLOR_ATTACHMENT0+xt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(K.push(nt),it.push(nt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,it)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,K))}if(e.bindFramebuffer(o.READ_FRAMEBUFFER,null),e.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),yt)for(let xt=0;xt<E.length;xt++){e.bindFramebuffer(o.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+xt,o.RENDERBUFFER,Lt.__webglColorRenderbuffer[xt]);const $t=i.get(E[xt]).__webglTexture;e.bindFramebuffer(o.FRAMEBUFFER,Lt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+xt,o.TEXTURE_2D,$t,0)}e.bindFramebuffer(o.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const E=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[E])}}}function st(L){return Math.min(n.maxSamples,L.samples)}function ot(L){const E=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function wt(L){const E=r.render.frame;h.get(L)!==E&&(h.set(L,E),L.update())}function vt(L,E){const X=L.colorSpace,et=L.format,tt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||X!==mn&&X!==nn&&(oe.getTransfer(X)===ue?(et!==si||tt!==un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),E}function Gt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=I,this.setTexture2D=B,this.setTexture2DArray=F,this.setTexture3D=D,this.setTextureCube=$,this.rebindTextures=Xt,this.setupRenderTarget=Vt,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=ot}function Bp(o,t){function e(i,n=nn){let s;const r=oe.getTransfer(n);if(i===un)return o.UNSIGNED_BYTE;if(i===ph)return o.UNSIGNED_SHORT_4_4_4_4;if(i===mh)return o.UNSIGNED_SHORT_5_5_5_1;if(i===ep)return o.UNSIGNED_INT_5_9_9_9_REV;if(i===Qf)return o.BYTE;if(i===tp)return o.SHORT;if(i===Fr)return o.UNSIGNED_SHORT;if(i===fh)return o.INT;if(i===ds)return o.UNSIGNED_INT;if(i===ui)return o.FLOAT;if(i===io)return o.HALF_FLOAT;if(i===ip)return o.ALPHA;if(i===np)return o.RGB;if(i===si)return o.RGBA;if(i===sp)return o.LUMINANCE;if(i===rp)return o.LUMINANCE_ALPHA;if(i===ls)return o.DEPTH_COMPONENT;if(i===fs)return o.DEPTH_STENCIL;if(i===gh)return o.RED;if(i===yh)return o.RED_INTEGER;if(i===op)return o.RG;if(i===xh)return o.RG_INTEGER;if(i===vh)return o.RGBA_INTEGER;if(i===va||i===_a||i===ba||i===wa)if(r===ue)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===va)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===_a)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ba)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===va)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===_a)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ba)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===wc||i===Mc||i===Sc||i===Ec)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===wc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Mc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Sc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ec)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Tc||i===Ac||i===Cc)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Tc||i===Ac)return r===ue?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Cc)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Rc||i===Pc||i===Ic||i===Lc||i===Nc||i===Dc||i===Uc||i===Oc||i===Bc||i===Fc||i===zc||i===kc||i===Vc||i===Gc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Rc)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Pc)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ic)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Lc)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Nc)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Dc)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Uc)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Oc)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Bc)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fc)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===zc)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===kc)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Vc)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Gc)return r===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ma||i===Hc||i===Wc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Ma)return r===ue?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Hc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ap||i===qc||i===Xc||i===$c)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ma)return s.COMPRESSED_RED_RGTC1_EXT;if(i===qc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Xc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$c)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===us?o.UNSIGNED_INT_24_8:o[i]!==void 0?o[i]:null}return{convert:e}}class Fp extends ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Fe extends ee{constructor(){super(),this.isGroup=!0,this.type="Group"}}const J_={type:"move"};class Gl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const y of t.hand.values()){const m=e.getJointPose(y,i),g=this._getHandJoint(c,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(J_)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Fe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Q_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tb=`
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

}`;class eb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const n=new we,s=t.properties.get(n);s.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new ti({vertexShader:Q_,fragmentShader:tb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ct(new pi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}}class ib extends gn{constructor(t,e){super();const i=this;let n=null,s=1,r=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null;const y=new eb,m=e.getContextAttributes();let g=null,x=null;const v=[],_=[],A=new j;let w=null;const T=new ze;T.layers.enable(1),T.viewport=new ce;const P=new ze;P.layers.enable(2),P.viewport=new ce;const M=[T,P],b=new Fp;b.layers.enable(1),b.layers.enable(2);let I=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let rt=v[Y];return rt===void 0&&(rt=new Gl,v[Y]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(Y){let rt=v[Y];return rt===void 0&&(rt=new Gl,v[Y]=rt),rt.getGripSpace()},this.getHand=function(Y){let rt=v[Y];return rt===void 0&&(rt=new Gl,v[Y]=rt),rt.getHandSpace()};function N(Y){const rt=_.indexOf(Y.inputSource);if(rt===-1)return;const bt=v[rt];bt!==void 0&&(bt.update(Y.inputSource,Y.frame,c||r),bt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){n.removeEventListener("select",N),n.removeEventListener("selectstart",N),n.removeEventListener("selectend",N),n.removeEventListener("squeeze",N),n.removeEventListener("squeezestart",N),n.removeEventListener("squeezeend",N),n.removeEventListener("end",B),n.removeEventListener("inputsourceschange",F);for(let Y=0;Y<v.length;Y++){const rt=_[Y];rt!==null&&(_[Y]=null,v[Y].disconnect(rt))}I=null,k=null,y.reset(),t.setRenderTarget(g),f=null,d=null,u=null,n=null,x=null,Kt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(Y){if(n=Y,n!==null){if(g=t.getRenderTarget(),n.addEventListener("select",N),n.addEventListener("selectstart",N),n.addEventListener("selectend",N),n.addEventListener("squeeze",N),n.addEventListener("squeezestart",N),n.addEventListener("squeezeend",N),n.addEventListener("end",B),n.addEventListener("inputsourceschange",F),m.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(A),n.renderState.layers===void 0){const rt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(n,e,rt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Ci(f.framebufferWidth,f.framebufferHeight,{format:si,type:un,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let rt=null,bt=null,ht=null;m.depth&&(ht=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=m.stencil?fs:ls,bt=m.stencil?us:ds);const Ht={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:s};u=new XRWebGLBinding(n,e),d=u.createProjectionLayer(Ht),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new Ci(d.textureWidth,d.textureHeight,{format:si,type:un,depthTexture:new Ch(d.textureWidth,d.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await n.requestReferenceSpace(a),Kt.setContext(n),Kt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode};function F(Y){for(let rt=0;rt<Y.removed.length;rt++){const bt=Y.removed[rt],ht=_.indexOf(bt);ht>=0&&(_[ht]=null,v[ht].disconnect(bt))}for(let rt=0;rt<Y.added.length;rt++){const bt=Y.added[rt];let ht=_.indexOf(bt);if(ht===-1){for(let Xt=0;Xt<v.length;Xt++)if(Xt>=_.length){_.push(bt),ht=Xt;break}else if(_[Xt]===null){_[Xt]=bt,ht=Xt;break}if(ht===-1)break}const Ht=v[ht];Ht&&Ht.connect(bt)}}const D=new R,$=new R;function G(Y,rt,bt){D.setFromMatrixPosition(rt.matrixWorld),$.setFromMatrixPosition(bt.matrixWorld);const ht=D.distanceTo($),Ht=rt.projectionMatrix.elements,Xt=bt.projectionMatrix.elements,Vt=Ht[14]/(Ht[10]-1),U=Ht[14]/(Ht[10]+1),K=(Ht[9]+1)/Ht[5],it=(Ht[9]-1)/Ht[5],at=(Ht[8]-1)/Ht[0],st=(Xt[8]+1)/Xt[0],ot=Vt*at,wt=Vt*st,vt=ht/(-at+st),Gt=vt*-at;rt.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Gt),Y.translateZ(vt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert();const L=Vt+vt,E=U+vt,X=ot-Gt,et=wt+(ht-Gt),tt=K*U/E*L,nt=it*U/E*L;Y.projectionMatrix.makePerspective(X,et,tt,nt,L,E),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}function Q(Y,rt){rt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(rt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(n===null)return;y.texture!==null&&(Y.near=y.depthNear,Y.far=y.depthFar),b.near=P.near=T.near=Y.near,b.far=P.far=T.far=Y.far,(I!==b.near||k!==b.far)&&(n.updateRenderState({depthNear:b.near,depthFar:b.far}),I=b.near,k=b.far,T.near=I,T.far=k,P.near=I,P.far=k,T.updateProjectionMatrix(),P.updateProjectionMatrix(),Y.updateProjectionMatrix());const rt=Y.parent,bt=b.cameras;Q(b,rt);for(let ht=0;ht<bt.length;ht++)Q(bt[ht],rt);bt.length===2?G(b,T,P):b.projectionMatrix.copy(T.projectionMatrix),mt(Y,b,rt)};function mt(Y,rt,bt){bt===null?Y.matrix.copy(rt.matrixWorld):(Y.matrix.copy(bt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(rt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(rt.projectionMatrix),Y.projectionMatrixInverse.copy(rt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=js*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(b)};let dt=null;function ct(Y,rt){if(h=rt.getViewerPose(c||r),p=rt,h!==null){const bt=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let ht=!1;bt.length!==b.cameras.length&&(b.cameras.length=0,ht=!0);for(let Xt=0;Xt<bt.length;Xt++){const Vt=bt[Xt];let U=null;if(f!==null)U=f.getViewport(Vt);else{const it=u.getViewSubImage(d,Vt);U=it.viewport,Xt===0&&(t.setRenderTargetTextures(x,it.colorTexture,d.ignoreDepthValues?void 0:it.depthStencilTexture),t.setRenderTarget(x))}let K=M[Xt];K===void 0&&(K=new ze,K.layers.enable(Xt),K.viewport=new ce,M[Xt]=K),K.matrix.fromArray(Vt.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Vt.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(U.x,U.y,U.width,U.height),Xt===0&&(b.matrix.copy(K.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ht===!0&&b.cameras.push(K)}const Ht=n.enabledFeatures;if(Ht&&Ht.includes("depth-sensing")){const Xt=u.getDepthInformation(bt[0]);Xt&&Xt.isValid&&Xt.texture&&y.init(t,Xt,n.renderState)}}for(let bt=0;bt<v.length;bt++){const ht=_[bt],Ht=v[bt];ht!==null&&Ht!==void 0&&Ht.update(ht,rt,c||r)}dt&&dt(Y,rt),rt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:rt}),p=null}const Kt=new Ip;Kt.setAnimationLoop(ct),this.setAnimationLoop=function(Y){dt=Y},this.dispose=function(){}}}const Gn=new qe,nb=new Ut;function sb(o,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Ap(o)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function n(m,g,x,v,_){g.isMeshBasicMaterial||g.isMeshLambertMaterial?s(m,g):g.isMeshToonMaterial?(s(m,g),u(m,g)):g.isMeshPhongMaterial?(s(m,g),h(m,g)):g.isMeshStandardMaterial?(s(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,_)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),y(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(r(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,x,v):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Je&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Je&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const x=t.get(g),v=x.envMap,_=x.envMapRotation;v&&(m.envMap.value=v,Gn.copy(_),Gn.x*=-1,Gn.y*=-1,Gn.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Gn.y*=-1,Gn.z*=-1),m.envMapRotation.value.setFromMatrix4(nb.makeRotationFromEuler(Gn)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function r(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,x,v){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=v*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,x){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Je&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){const x=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function rb(o,t,e,i){let n={},s={},r=[];const a=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,v){const _=v.program;i.uniformBlockBinding(x,_)}function c(x,v){let _=n[x.id];_===void 0&&(p(x),_=h(x),n[x.id]=_,x.addEventListener("dispose",m));const A=v.program;i.updateUBOMapping(x,A);const w=t.render.frame;s[x.id]!==w&&(d(x),s[x.id]=w)}function h(x){const v=u();x.__bindingPointIndex=v;const _=o.createBuffer(),A=x.__size,w=x.usage;return o.bindBuffer(o.UNIFORM_BUFFER,_),o.bufferData(o.UNIFORM_BUFFER,A,w),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,v,_),_}function u(){for(let x=0;x<a;x++)if(r.indexOf(x)===-1)return r.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const v=n[x.id],_=x.uniforms,A=x.__cache;o.bindBuffer(o.UNIFORM_BUFFER,v);for(let w=0,T=_.length;w<T;w++){const P=Array.isArray(_[w])?_[w]:[_[w]];for(let M=0,b=P.length;M<b;M++){const I=P[M];if(f(I,w,M,A)===!0){const k=I.__offset,N=Array.isArray(I.value)?I.value:[I.value];let B=0;for(let F=0;F<N.length;F++){const D=N[F],$=y(D);typeof D=="number"||typeof D=="boolean"?(I.__data[0]=D,o.bufferSubData(o.UNIFORM_BUFFER,k+B,I.__data)):D.isMatrix3?(I.__data[0]=D.elements[0],I.__data[1]=D.elements[1],I.__data[2]=D.elements[2],I.__data[3]=0,I.__data[4]=D.elements[3],I.__data[5]=D.elements[4],I.__data[6]=D.elements[5],I.__data[7]=0,I.__data[8]=D.elements[6],I.__data[9]=D.elements[7],I.__data[10]=D.elements[8],I.__data[11]=0):(D.toArray(I.__data,B),B+=$.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,k,I.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function f(x,v,_,A){const w=x.value,T=v+"_"+_;if(A[T]===void 0)return typeof w=="number"||typeof w=="boolean"?A[T]=w:A[T]=w.clone(),!0;{const P=A[T];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return A[T]=w,!0}else if(P.equals(w)===!1)return P.copy(w),!0}return!1}function p(x){const v=x.uniforms;let _=0;const A=16;for(let T=0,P=v.length;T<P;T++){const M=Array.isArray(v[T])?v[T]:[v[T]];for(let b=0,I=M.length;b<I;b++){const k=M[b],N=Array.isArray(k.value)?k.value:[k.value];for(let B=0,F=N.length;B<F;B++){const D=N[B],$=y(D),G=_%A;G!==0&&A-G<$.boundary&&(_+=A-G),k.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=_,_+=$.storage}}}const w=_%A;return w>0&&(_+=A-w),x.__size=_,x.__cache={},this}function y(x){const v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),v}function m(x){const v=x.target;v.removeEventListener("dispose",m);const _=r.indexOf(v.__bindingPointIndex);r.splice(_,1),o.deleteBuffer(n[v.id]),delete n[v.id],delete s[v.id]}function g(){for(const x in n)o.deleteBuffer(n[x]);r=[],n={},s={}}return{bind:l,update:c,dispose:g}}class zp{constructor(t={}){const{canvas:e=Mp(),context:i=null,depth:n=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=r;const f=new Uint32Array(4),p=new Int32Array(4);let y=null,m=null;const g=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=hi,this.toneMapping=an,this.toneMappingExposure=1;const v=this;let _=!1,A=0,w=0,T=null,P=-1,M=null;const b=new ce,I=new ce;let k=null;const N=new pt(0);let B=0,F=e.width,D=e.height,$=1,G=null,Q=null;const mt=new ce(0,0,F,D),dt=new ce(0,0,F,D);let ct=!1;const Kt=new ro;let Y=!1,rt=!1;const bt=new Ut,ht=new R,Ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xt=!1;function Vt(){return T===null?$:1}let U=i;function K(C,z){return e.getContext(C,z)}try{const C={alpha:!0,depth:n,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${za}`),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",Z,!1),e.addEventListener("webglcontextcreationerror",J,!1),U===null){const z="webgl2";if(U=K(z,C),U===null)throw K(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let it,at,st,ot,wt,vt,Gt,L,E,X,et,tt,nt,Lt,yt,xt,$t,lt,Pt,Jt,Ft,_t,jt,Qt;function Me(){it=new xv(U),it.init(),_t=new Bp(U,it),at=new uv(U,it,t,_t),st=new j_(U),ot=new bv(U),wt=new F_,vt=new K_(U,it,st,wt,at,_t,ot),Gt=new pv(v),L=new yv(v),E=new C0(U),jt=new hv(U,E),X=new vv(U,E,ot,jt),et=new Mv(U,X,E,ot),Pt=new wv(U,at,vt),xt=new fv(wt),tt=new B_(v,Gt,L,it,at,jt,xt),nt=new sb(v,wt),Lt=new k_,yt=new X_(it),lt=new cv(v,Gt,L,st,et,d,l),$t=new Z_(v,et,at),Qt=new rb(U,ot,at,st),Jt=new dv(U,it,ot),Ft=new _v(U,it,ot),ot.programs=tt.programs,v.capabilities=at,v.extensions=it,v.properties=wt,v.renderLists=Lt,v.shadowMap=$t,v.state=st,v.info=ot}Me();const O=new ib(v,U);this.xr=O,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const C=it.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=it.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(C){C!==void 0&&($=C,this.setSize(F,D,!1))},this.getSize=function(C){return C.set(F,D)},this.setSize=function(C,z,W=!0){if(O.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=C,D=z,e.width=Math.floor(C*$),e.height=Math.floor(z*$),W===!0&&(e.style.width=C+"px",e.style.height=z+"px"),this.setViewport(0,0,C,z)},this.getDrawingBufferSize=function(C){return C.set(F*$,D*$).floor()},this.setDrawingBufferSize=function(C,z,W){F=C,D=z,$=W,e.width=Math.floor(C*W),e.height=Math.floor(z*W),this.setViewport(0,0,C,z)},this.getCurrentViewport=function(C){return C.copy(b)},this.getViewport=function(C){return C.copy(mt)},this.setViewport=function(C,z,W,q){C.isVector4?mt.set(C.x,C.y,C.z,C.w):mt.set(C,z,W,q),st.viewport(b.copy(mt).multiplyScalar($).round())},this.getScissor=function(C){return C.copy(dt)},this.setScissor=function(C,z,W,q){C.isVector4?dt.set(C.x,C.y,C.z,C.w):dt.set(C,z,W,q),st.scissor(I.copy(dt).multiplyScalar($).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(C){st.setScissorTest(ct=C)},this.setOpaqueSort=function(C){G=C},this.setTransparentSort=function(C){Q=C},this.getClearColor=function(C){return C.copy(lt.getClearColor())},this.setClearColor=function(){lt.setClearColor.apply(lt,arguments)},this.getClearAlpha=function(){return lt.getClearAlpha()},this.setClearAlpha=function(){lt.setClearAlpha.apply(lt,arguments)},this.clear=function(C=!0,z=!0,W=!0){let q=0;if(C){let V=!1;if(T!==null){const ut=T.texture.format;V=ut===vh||ut===xh||ut===yh}if(V){const ut=T.texture.type,St=ut===un||ut===ds||ut===Fr||ut===us||ut===ph||ut===mh,At=lt.getClearColor(),It=lt.getClearAlpha(),Ot=At.r,Bt=At.g,Dt=At.b;St?(f[0]=Ot,f[1]=Bt,f[2]=Dt,f[3]=It,U.clearBufferuiv(U.COLOR,0,f)):(p[0]=Ot,p[1]=Bt,p[2]=Dt,p[3]=It,U.clearBufferiv(U.COLOR,0,p))}else q|=U.COLOR_BUFFER_BIT}z&&(q|=U.DEPTH_BUFFER_BIT),W&&(q|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",Z,!1),e.removeEventListener("webglcontextcreationerror",J,!1),Lt.dispose(),yt.dispose(),wt.dispose(),Gt.dispose(),L.dispose(),et.dispose(),jt.dispose(),Qt.dispose(),tt.dispose(),O.dispose(),O.removeEventListener("sessionstart",Li),O.removeEventListener("sessionend",Ni),Un.stop()};function Mt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function Z(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;const C=ot.autoReset,z=$t.enabled,W=$t.autoUpdate,q=$t.needsUpdate,V=$t.type;Me(),ot.autoReset=C,$t.enabled=z,$t.autoUpdate=W,$t.needsUpdate=q,$t.type=V}function J(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ft(C){const z=C.target;z.removeEventListener("dispose",ft),zt(z)}function zt(C){se(C),wt.remove(C)}function se(C){const z=wt.get(C).programs;z!==void 0&&(z.forEach(function(W){tt.releaseProgram(W)}),C.isShaderMaterial&&tt.releaseShaderCache(C))}this.renderBufferDirect=function(C,z,W,q,V,ut){z===null&&(z=Ht);const St=V.isMesh&&V.matrixWorld.determinant()<0,At=Jm(C,z,W,q,V);st.setMaterial(q,St);let It=W.index,Ot=1;if(q.wireframe===!0){if(It=X.getWireframeAttribute(W),It===void 0)return;Ot=2}const Bt=W.drawRange,Dt=W.attributes.position;let ae=Bt.start*Ot,xe=(Bt.start+Bt.count)*Ot;ut!==null&&(ae=Math.max(ae,ut.start*Ot),xe=Math.min(xe,(ut.start+ut.count)*Ot)),It!==null?(ae=Math.max(ae,0),xe=Math.min(xe,It.count)):Dt!=null&&(ae=Math.max(ae,0),xe=Math.min(xe,Dt.count));const ve=xe-ae;if(ve<0||ve===1/0)return;jt.setup(V,q,At,W,It);let ai,le=Jt;if(It!==null&&(ai=E.get(It),le=Ft,le.setIndex(ai)),V.isMesh)q.wireframe===!0?(st.setLineWidth(q.wireframeLinewidth*Vt()),le.setMode(U.LINES)):le.setMode(U.TRIANGLES);else if(V.isLine){let Nt=q.linewidth;Nt===void 0&&(Nt=1),st.setLineWidth(Nt*Vt()),V.isLineSegments?le.setMode(U.LINES):V.isLineLoop?le.setMode(U.LINE_LOOP):le.setMode(U.LINE_STRIP)}else V.isPoints?le.setMode(U.POINTS):V.isSprite&&le.setMode(U.TRIANGLES);if(V.isBatchedMesh)V._multiDrawInstances!==null?le.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances):le.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else if(V.isInstancedMesh)le.renderInstances(ae,ve,V.count);else if(W.isInstancedBufferGeometry){const Nt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ye=Math.min(W.instanceCount,Nt);le.renderInstances(ae,ve,Ye)}else le.render(ae,ve)};function Se(C,z,W){C.transparent===!0&&C.side===Ce&&C.forceSinglePass===!1?(C.side=Je,C.needsUpdate=!0,yo(C,z,W),C.side=hn,C.needsUpdate=!0,yo(C,z,W),C.side=Ce):yo(C,z,W)}this.compile=function(C,z,W=null){W===null&&(W=C),m=yt.get(W),m.init(z),x.push(m),W.traverseVisible(function(V){V.isLight&&V.layers.test(z.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),C!==W&&C.traverseVisible(function(V){V.isLight&&V.layers.test(z.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),m.setupLights();const q=new Set;return C.traverse(function(V){const ut=V.material;if(ut)if(Array.isArray(ut))for(let St=0;St<ut.length;St++){const At=ut[St];Se(At,W,V),q.add(At)}else Se(ut,W,V),q.add(ut)}),x.pop(),m=null,q},this.compileAsync=function(C,z,W=null){const q=this.compile(C,z,W);return new Promise(V=>{function ut(){if(q.forEach(function(St){wt.get(St).currentProgram.isReady()&&q.delete(St)}),q.size===0){V(C);return}setTimeout(ut,10)}it.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let Ue=null;function he(C){Ue&&Ue(C)}function Li(){Un.stop()}function Ni(){Un.start()}const Un=new Ip;Un.setAnimationLoop(he),typeof self<"u"&&Un.setContext(self),this.setAnimationLoop=function(C){Ue=C,O.setAnimationLoop(C),C===null?Un.stop():Un.start()},O.addEventListener("sessionstart",Li),O.addEventListener("sessionend",Ni),this.render=function(C,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),O.enabled===!0&&O.isPresenting===!0&&(O.cameraAutoUpdate===!0&&O.updateCamera(z),z=O.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,z,T),m=yt.get(C,x.length),m.init(z),x.push(m),bt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Kt.setFromProjectionMatrix(bt),rt=this.localClippingEnabled,Y=xt.init(this.clippingPlanes,rt),y=Lt.get(C,g.length),y.init(),g.push(y),O.enabled===!0&&O.isPresenting===!0){const ut=v.xr.getDepthSensingMesh();ut!==null&&pl(ut,z,-1/0,v.sortObjects)}pl(C,z,0,v.sortObjects),y.finish(),v.sortObjects===!0&&y.sort(G,Q),Xt=O.enabled===!1||O.isPresenting===!1||O.hasDepthSensing()===!1,Xt&&lt.addToRenderList(y,C),this.info.render.frame++,Y===!0&&xt.beginShadows();const W=m.state.shadowsArray;$t.render(W,C,z),Y===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=y.opaque,V=y.transmissive;if(m.setupLights(),z.isArrayCamera){const ut=z.cameras;if(V.length>0)for(let St=0,At=ut.length;St<At;St++){const It=ut[St];ld(q,V,C,It)}Xt&&lt.render(C);for(let St=0,At=ut.length;St<At;St++){const It=ut[St];ad(y,C,It,It.viewport)}}else V.length>0&&ld(q,V,C,z),Xt&&lt.render(C),ad(y,C,z);T!==null&&(vt.updateMultisampleRenderTarget(T),vt.updateRenderTargetMipmap(T)),C.isScene===!0&&C.onAfterRender(v,C,z),jt.resetDefaultState(),P=-1,M=null,x.pop(),x.length>0?(m=x[x.length-1],Y===!0&&xt.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,g.pop(),g.length>0?y=g[g.length-1]:y=null};function pl(C,z,W,q){if(C.visible===!1)return;if(C.layers.test(z.layers)){if(C.isGroup)W=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(z);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Kt.intersectsSprite(C)){q&&ht.setFromMatrixPosition(C.matrixWorld).applyMatrix4(bt);const St=et.update(C),At=C.material;At.visible&&y.push(C,St,At,W,ht.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Kt.intersectsObject(C))){const St=et.update(C),At=C.material;if(q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ht.copy(C.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),ht.copy(St.boundingSphere.center)),ht.applyMatrix4(C.matrixWorld).applyMatrix4(bt)),Array.isArray(At)){const It=St.groups;for(let Ot=0,Bt=It.length;Ot<Bt;Ot++){const Dt=It[Ot],ae=At[Dt.materialIndex];ae&&ae.visible&&y.push(C,St,ae,W,ht.z,Dt)}}else At.visible&&y.push(C,St,At,W,ht.z,null)}}const ut=C.children;for(let St=0,At=ut.length;St<At;St++)pl(ut[St],z,W,q)}function ad(C,z,W,q){const V=C.opaque,ut=C.transmissive,St=C.transparent;m.setupLightsView(W),Y===!0&&xt.setGlobalState(v.clippingPlanes,W),q&&st.viewport(b.copy(q)),V.length>0&&go(V,z,W),ut.length>0&&go(ut,z,W),St.length>0&&go(St,z,W),st.buffers.depth.setTest(!0),st.buffers.depth.setMask(!0),st.buffers.color.setMask(!0),st.setPolygonOffset(!1)}function ld(C,z,W,q){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[q.id]===void 0&&(m.state.transmissionRenderTarget[q.id]=new Ci(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?io:un,minFilter:Fi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));const ut=m.state.transmissionRenderTarget[q.id],St=q.viewport||b;ut.setSize(St.z,St.w);const At=v.getRenderTarget();v.setRenderTarget(ut),v.getClearColor(N),B=v.getClearAlpha(),B<1&&v.setClearColor(16777215,.5),Xt?lt.render(W):v.clear();const It=v.toneMapping;v.toneMapping=an;const Ot=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),m.setupLightsView(q),Y===!0&&xt.setGlobalState(v.clippingPlanes,q),go(C,W,q),vt.updateMultisampleRenderTarget(ut),vt.updateRenderTargetMipmap(ut),it.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let Dt=0,ae=z.length;Dt<ae;Dt++){const xe=z[Dt],ve=xe.object,ai=xe.geometry,le=xe.material,Nt=xe.group;if(le.side===Ce&&ve.layers.test(q.layers)){const Ye=le.side;le.side=Je,le.needsUpdate=!0,cd(ve,W,q,ai,le,Nt),le.side=Ye,le.needsUpdate=!0,Bt=!0}}Bt===!0&&(vt.updateMultisampleRenderTarget(ut),vt.updateRenderTargetMipmap(ut))}v.setRenderTarget(At),v.setClearColor(N,B),Ot!==void 0&&(q.viewport=Ot),v.toneMapping=It}function go(C,z,W){const q=z.isScene===!0?z.overrideMaterial:null;for(let V=0,ut=C.length;V<ut;V++){const St=C[V],At=St.object,It=St.geometry,Ot=q===null?St.material:q,Bt=St.group;At.layers.test(W.layers)&&cd(At,z,W,It,Ot,Bt)}}function cd(C,z,W,q,V,ut){C.onBeforeRender(v,z,W,q,V,ut),C.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),V.onBeforeRender(v,z,W,q,C,ut),V.transparent===!0&&V.side===Ce&&V.forceSinglePass===!1?(V.side=Je,V.needsUpdate=!0,v.renderBufferDirect(W,z,q,V,C,ut),V.side=hn,V.needsUpdate=!0,v.renderBufferDirect(W,z,q,V,C,ut),V.side=Ce):v.renderBufferDirect(W,z,q,V,C,ut),C.onAfterRender(v,z,W,q,V,ut)}function yo(C,z,W){z.isScene!==!0&&(z=Ht);const q=wt.get(C),V=m.state.lights,ut=m.state.shadowsArray,St=V.state.version,At=tt.getParameters(C,V.state,ut,z,W),It=tt.getProgramCacheKey(At);let Ot=q.programs;q.environment=C.isMeshStandardMaterial?z.environment:null,q.fog=z.fog,q.envMap=(C.isMeshStandardMaterial?L:Gt).get(C.envMap||q.environment),q.envMapRotation=q.environment!==null&&C.envMap===null?z.environmentRotation:C.envMapRotation,Ot===void 0&&(C.addEventListener("dispose",ft),Ot=new Map,q.programs=Ot);let Bt=Ot.get(It);if(Bt!==void 0){if(q.currentProgram===Bt&&q.lightsStateVersion===St)return dd(C,At),Bt}else At.uniforms=tt.getUniforms(C),C.onBuild(W,At,v),C.onBeforeCompile(At,v),Bt=tt.acquireProgram(At,It),Ot.set(It,Bt),q.uniforms=At.uniforms;const Dt=q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Dt.clippingPlanes=xt.uniform),dd(C,At),q.needsLights=tg(C),q.lightsStateVersion=St,q.needsLights&&(Dt.ambientLightColor.value=V.state.ambient,Dt.lightProbe.value=V.state.probe,Dt.directionalLights.value=V.state.directional,Dt.directionalLightShadows.value=V.state.directionalShadow,Dt.spotLights.value=V.state.spot,Dt.spotLightShadows.value=V.state.spotShadow,Dt.rectAreaLights.value=V.state.rectArea,Dt.ltc_1.value=V.state.rectAreaLTC1,Dt.ltc_2.value=V.state.rectAreaLTC2,Dt.pointLights.value=V.state.point,Dt.pointLightShadows.value=V.state.pointShadow,Dt.hemisphereLights.value=V.state.hemi,Dt.directionalShadowMap.value=V.state.directionalShadowMap,Dt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Dt.spotShadowMap.value=V.state.spotShadowMap,Dt.spotLightMatrix.value=V.state.spotLightMatrix,Dt.spotLightMap.value=V.state.spotLightMap,Dt.pointShadowMap.value=V.state.pointShadowMap,Dt.pointShadowMatrix.value=V.state.pointShadowMatrix),q.currentProgram=Bt,q.uniformsList=null,Bt}function hd(C){if(C.uniformsList===null){const z=C.currentProgram.getUniforms();C.uniformsList=Ea.seqWithValue(z.seq,C.uniforms)}return C.uniformsList}function dd(C,z){const W=wt.get(C);W.outputColorSpace=z.outputColorSpace,W.batching=z.batching,W.batchingColor=z.batchingColor,W.instancing=z.instancing,W.instancingColor=z.instancingColor,W.instancingMorph=z.instancingMorph,W.skinning=z.skinning,W.morphTargets=z.morphTargets,W.morphNormals=z.morphNormals,W.morphColors=z.morphColors,W.morphTargetsCount=z.morphTargetsCount,W.numClippingPlanes=z.numClippingPlanes,W.numIntersection=z.numClipIntersection,W.vertexAlphas=z.vertexAlphas,W.vertexTangents=z.vertexTangents,W.toneMapping=z.toneMapping}function Jm(C,z,W,q,V){z.isScene!==!0&&(z=Ht),vt.resetTextureUnits();const ut=z.fog,St=q.isMeshStandardMaterial?z.environment:null,At=T===null?v.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:mn,It=(q.isMeshStandardMaterial?L:Gt).get(q.envMap||St),Ot=q.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Bt=!!W.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Dt=!!W.morphAttributes.position,ae=!!W.morphAttributes.normal,xe=!!W.morphAttributes.color;let ve=an;q.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(ve=v.toneMapping);const ai=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,le=ai!==void 0?ai.length:0,Nt=wt.get(q),Ye=m.state.lights;if(Y===!0&&(rt===!0||C!==M)){const gi=C===M&&q.id===P;xt.setState(q,C,gi)}let de=!1;q.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==Ye.state.version||Nt.outputColorSpace!==At||V.isBatchedMesh&&Nt.batching===!1||!V.isBatchedMesh&&Nt.batching===!0||V.isBatchedMesh&&Nt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Nt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Nt.instancing===!1||!V.isInstancedMesh&&Nt.instancing===!0||V.isSkinnedMesh&&Nt.skinning===!1||!V.isSkinnedMesh&&Nt.skinning===!0||V.isInstancedMesh&&Nt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Nt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Nt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Nt.instancingMorph===!1&&V.morphTexture!==null||Nt.envMap!==It||q.fog===!0&&Nt.fog!==ut||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==xt.numPlanes||Nt.numIntersection!==xt.numIntersection)||Nt.vertexAlphas!==Ot||Nt.vertexTangents!==Bt||Nt.morphTargets!==Dt||Nt.morphNormals!==ae||Nt.morphColors!==xe||Nt.toneMapping!==ve||Nt.morphTargetsCount!==le)&&(de=!0):(de=!0,Nt.__version=q.version);let Hi=Nt.currentProgram;de===!0&&(Hi=yo(q,z,V));let xo=!1,On=!1,ml=!1;const Oe=Hi.getUniforms(),yn=Nt.uniforms;if(st.useProgram(Hi.program)&&(xo=!0,On=!0,ml=!0),q.id!==P&&(P=q.id,On=!0),xo||M!==C){Oe.setValue(U,"projectionMatrix",C.projectionMatrix),Oe.setValue(U,"viewMatrix",C.matrixWorldInverse);const gi=Oe.map.cameraPosition;gi!==void 0&&gi.setValue(U,ht.setFromMatrixPosition(C.matrixWorld)),at.logarithmicDepthBuffer&&Oe.setValue(U,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Oe.setValue(U,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,On=!0,ml=!0)}if(V.isSkinnedMesh){Oe.setOptional(U,V,"bindMatrix"),Oe.setOptional(U,V,"bindMatrixInverse");const gi=V.skeleton;gi&&(gi.boneTexture===null&&gi.computeBoneTexture(),Oe.setValue(U,"boneTexture",gi.boneTexture,vt))}V.isBatchedMesh&&(Oe.setOptional(U,V,"batchingTexture"),Oe.setValue(U,"batchingTexture",V._matricesTexture,vt),Oe.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null&&Oe.setValue(U,"batchingColorTexture",V._colorsTexture,vt));const gl=W.morphAttributes;if((gl.position!==void 0||gl.normal!==void 0||gl.color!==void 0)&&Pt.update(V,W,Hi),(On||Nt.receiveShadow!==V.receiveShadow)&&(Nt.receiveShadow=V.receiveShadow,Oe.setValue(U,"receiveShadow",V.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(yn.envMap.value=It,yn.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&z.environment!==null&&(yn.envMapIntensity.value=z.environmentIntensity),On&&(Oe.setValue(U,"toneMappingExposure",v.toneMappingExposure),Nt.needsLights&&Qm(yn,ml),ut&&q.fog===!0&&nt.refreshFogUniforms(yn,ut),nt.refreshMaterialUniforms(yn,q,$,D,m.state.transmissionRenderTarget[C.id]),Ea.upload(U,hd(Nt),yn,vt)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ea.upload(U,hd(Nt),yn,vt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Oe.setValue(U,"center",V.center),Oe.setValue(U,"modelViewMatrix",V.modelViewMatrix),Oe.setValue(U,"normalMatrix",V.normalMatrix),Oe.setValue(U,"modelMatrix",V.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const gi=q.uniformsGroups;for(let yl=0,eg=gi.length;yl<eg;yl++){const ud=gi[yl];Qt.update(ud,Hi),Qt.bind(ud,Hi)}}return Hi}function Qm(C,z){C.ambientLightColor.needsUpdate=z,C.lightProbe.needsUpdate=z,C.directionalLights.needsUpdate=z,C.directionalLightShadows.needsUpdate=z,C.pointLights.needsUpdate=z,C.pointLightShadows.needsUpdate=z,C.spotLights.needsUpdate=z,C.spotLightShadows.needsUpdate=z,C.rectAreaLights.needsUpdate=z,C.hemisphereLights.needsUpdate=z}function tg(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(C,z,W){wt.get(C.texture).__webglTexture=z,wt.get(C.depthTexture).__webglTexture=W;const q=wt.get(C);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=W===void 0,q.__autoAllocateDepthBuffer||it.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,z){const W=wt.get(C);W.__webglFramebuffer=z,W.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(C,z=0,W=0){T=C,A=z,w=W;let q=!0,V=null,ut=!1,St=!1;if(C){const It=wt.get(C);It.__useDefaultFramebuffer!==void 0?(st.bindFramebuffer(U.FRAMEBUFFER,null),q=!1):It.__webglFramebuffer===void 0?vt.setupRenderTarget(C):It.__hasExternalTextures&&vt.rebindTextures(C,wt.get(C.texture).__webglTexture,wt.get(C.depthTexture).__webglTexture);const Ot=C.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(St=!0);const Bt=wt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Bt[z])?V=Bt[z][W]:V=Bt[z],ut=!0):C.samples>0&&vt.useMultisampledRTT(C)===!1?V=wt.get(C).__webglMultisampledFramebuffer:Array.isArray(Bt)?V=Bt[W]:V=Bt,b.copy(C.viewport),I.copy(C.scissor),k=C.scissorTest}else b.copy(mt).multiplyScalar($).floor(),I.copy(dt).multiplyScalar($).floor(),k=ct;if(st.bindFramebuffer(U.FRAMEBUFFER,V)&&q&&st.drawBuffers(C,V),st.viewport(b),st.scissor(I),st.setScissorTest(k),ut){const It=wt.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+z,It.__webglTexture,W)}else if(St){const It=wt.get(C.texture),Ot=z||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,It.__webglTexture,W||0,Ot)}P=-1},this.readRenderTargetPixels=function(C,z,W,q,V,ut,St){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=wt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&St!==void 0&&(At=At[St]),At){st.bindFramebuffer(U.FRAMEBUFFER,At);try{const It=C.texture,Ot=It.format,Bt=It.type;if(!at.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!at.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=C.width-q&&W>=0&&W<=C.height-V&&U.readPixels(z,W,q,V,_t.convert(Ot),_t.convert(Bt),ut)}finally{const It=T!==null?wt.get(T).__webglFramebuffer:null;st.bindFramebuffer(U.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(C,z,W,q,V,ut,St){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=wt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&St!==void 0&&(At=At[St]),At){st.bindFramebuffer(U.FRAMEBUFFER,At);try{const It=C.texture,Ot=It.format,Bt=It.type;if(!at.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!at.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=C.width-q&&W>=0&&W<=C.height-V){const Dt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Dt),U.bufferData(U.PIXEL_PACK_BUFFER,ut.byteLength,U.STREAM_READ),U.readPixels(z,W,q,V,_t.convert(Ot),_t.convert(Bt),0),U.flush();const ae=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);await Qg(U,ae,4);try{U.bindBuffer(U.PIXEL_PACK_BUFFER,Dt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ut)}finally{U.deleteBuffer(Dt),U.deleteSync(ae)}return ut}}finally{const It=T!==null?wt.get(T).__webglFramebuffer:null;st.bindFramebuffer(U.FRAMEBUFFER,It)}}},this.copyFramebufferToTexture=function(C,z=null,W=0){C.isTexture!==!0&&(console.warn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,C=arguments[1]);const q=Math.pow(2,-W),V=Math.floor(C.image.width*q),ut=Math.floor(C.image.height*q),St=z!==null?z.x:0,At=z!==null?z.y:0;vt.setTexture2D(C,0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,St,At,V,ut),st.unbindTexture()},this.copyTextureToTexture=function(C,z,W=null,q=null,V=0){C.isTexture!==!0&&(console.warn("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,C=arguments[1],z=arguments[2],V=arguments[3]||0,W=null);let ut,St,At,It,Ot,Bt;W!==null?(ut=W.max.x-W.min.x,St=W.max.y-W.min.y,At=W.min.x,It=W.min.y):(ut=C.image.width,St=C.image.height,At=0,It=0),q!==null?(Ot=q.x,Bt=q.y):(Ot=0,Bt=0);const Dt=_t.convert(z.format),ae=_t.convert(z.type);vt.setTexture2D(z,0),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,z.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,z.unpackAlignment);const xe=U.getParameter(U.UNPACK_ROW_LENGTH),ve=U.getParameter(U.UNPACK_IMAGE_HEIGHT),ai=U.getParameter(U.UNPACK_SKIP_PIXELS),le=U.getParameter(U.UNPACK_SKIP_ROWS),Nt=U.getParameter(U.UNPACK_SKIP_IMAGES),Ye=C.isCompressedTexture?C.mipmaps[V]:C.image;U.pixelStorei(U.UNPACK_ROW_LENGTH,Ye.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ye.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,At),U.pixelStorei(U.UNPACK_SKIP_ROWS,It),C.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,V,Ot,Bt,ut,St,Dt,ae,Ye.data):C.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,V,Ot,Bt,Ye.width,Ye.height,Dt,Ye.data):U.texSubImage2D(U.TEXTURE_2D,V,Ot,Bt,Dt,ae,Ye),U.pixelStorei(U.UNPACK_ROW_LENGTH,xe),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ve),U.pixelStorei(U.UNPACK_SKIP_PIXELS,ai),U.pixelStorei(U.UNPACK_SKIP_ROWS,le),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Nt),V===0&&z.generateMipmaps&&U.generateMipmap(U.TEXTURE_2D),st.unbindTexture()},this.copyTextureToTexture3D=function(C,z,W=null,q=null,V=0){C.isTexture!==!0&&(console.warn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,q=arguments[1]||null,C=arguments[2],z=arguments[3],V=arguments[4]||0);let ut,St,At,It,Ot,Bt,Dt,ae,xe;const ve=C.isCompressedTexture?C.mipmaps[V]:C.image;W!==null?(ut=W.max.x-W.min.x,St=W.max.y-W.min.y,At=W.max.z-W.min.z,It=W.min.x,Ot=W.min.y,Bt=W.min.z):(ut=ve.width,St=ve.height,At=ve.depth,It=0,Ot=0,Bt=0),q!==null?(Dt=q.x,ae=q.y,xe=q.z):(Dt=0,ae=0,xe=0);const ai=_t.convert(z.format),le=_t.convert(z.type);let Nt;if(z.isData3DTexture)vt.setTexture3D(z,0),Nt=U.TEXTURE_3D;else if(z.isDataArrayTexture||z.isCompressedArrayTexture)vt.setTexture2DArray(z,0),Nt=U.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,z.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,z.unpackAlignment);const Ye=U.getParameter(U.UNPACK_ROW_LENGTH),de=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Hi=U.getParameter(U.UNPACK_SKIP_PIXELS),xo=U.getParameter(U.UNPACK_SKIP_ROWS),On=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,ve.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ve.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,It),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ot),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Bt),C.isDataTexture||C.isData3DTexture?U.texSubImage3D(Nt,V,Dt,ae,xe,ut,St,At,ai,le,ve.data):z.isCompressedArrayTexture?U.compressedTexSubImage3D(Nt,V,Dt,ae,xe,ut,St,At,ai,ve.data):U.texSubImage3D(Nt,V,Dt,ae,xe,ut,St,At,ai,le,ve),U.pixelStorei(U.UNPACK_ROW_LENGTH,Ye),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,de),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Hi),U.pixelStorei(U.UNPACK_SKIP_ROWS,xo),U.pixelStorei(U.UNPACK_SKIP_IMAGES,On),V===0&&z.generateMipmaps&&U.generateMipmap(Nt),st.unbindTexture()},this.initRenderTarget=function(C){wt.get(C).__webglFramebuffer===void 0&&vt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?vt.setTextureCube(C,0):C.isData3DTexture?vt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?vt.setTexture2DArray(C,0):vt.setTexture2D(C,0),st.unbindTexture()},this.resetState=function(){A=0,w=0,T=null,st.reset(),jt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===Ga?"display-p3":"srgb",e.unpackColorSpace=oe.workingColorSpace===no?"display-p3":"srgb"}}class Ya{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new pt(t),this.density=e}clone(){return new Ya(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Za{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new pt(t),this.near=e,this.far=i}clone(){return new Za(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Ih extends ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qe,this.environmentIntensity=1,this.environmentRotation=new qe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ja{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Wr,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=fi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return Mh("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,s=this.stride;n<s;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ze=new R;class ps{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Ke(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=qt(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=qt(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=qt(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=qt(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=qt(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ke(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ke(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ke(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ke(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=qt(e,this.array),i=qt(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=qt(e,this.array),i=qt(i,this.array),n=qt(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=qt(e,this.array),i=qt(i,this.array),n=qt(n,this.array),s=qt(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return new ie(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ps(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ka extends Xe{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ds;const cr=new R,Us=new R,Os=new R,Bs=new j,hr=new j,kp=new Ut,ko=new R,dr=new R,Vo=new R,tu=new j,Hl=new j,eu=new j;class Lh extends ee{constructor(t=new Ka){if(super(),this.isSprite=!0,this.type="Sprite",Ds===void 0){Ds=new kt;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ja(e,5);Ds.setIndex([0,1,2,0,2,3]),Ds.setAttribute("position",new ps(i,3,0,!1)),Ds.setAttribute("uv",new ps(i,2,3,!1))}this.geometry=Ds,this.material=t,this.center=new j(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Us.setFromMatrixScale(this.matrixWorld),kp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Os.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Us.multiplyScalar(-Os.z);const i=this.material.rotation;let n,s;i!==0&&(s=Math.cos(i),n=Math.sin(i));const r=this.center;Go(ko.set(-.5,-.5,0),Os,r,Us,n,s),Go(dr.set(.5,-.5,0),Os,r,Us,n,s),Go(Vo.set(.5,.5,0),Os,r,Us,n,s),tu.set(0,0),Hl.set(1,0),eu.set(1,1);let a=t.ray.intersectTriangle(ko,dr,Vo,!1,cr);if(a===null&&(Go(dr.set(-.5,.5,0),Os,r,Us,n,s),Hl.set(0,1),a=t.ray.intersectTriangle(ko,Vo,dr,!1,cr),a===null))return;const l=t.ray.origin.distanceTo(cr);l<t.near||l>t.far||e.push({distance:l,point:cr.clone(),uv:di.getInterpolation(cr,ko,dr,Vo,tu,Hl,eu,new j),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Go(o,t,e,i,n,s){Bs.subVectors(o,e).addScalar(.5).multiply(i),n!==void 0?(hr.x=s*Bs.x-n*Bs.y,hr.y=n*Bs.x+s*Bs.y):hr.copy(Bs),o.copy(t),o.x+=hr.x,o.y+=hr.y,o.applyMatrix4(kp)}const Ho=new R,iu=new R;class Vp extends ee{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);const e=t.levels;for(let i=0,n=e.length;i<n;i++){const s=e[i];this.addLevel(s.object.clone(),s.distance,s.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,i=0){e=Math.abs(e);const n=this.levels;let s;for(s=0;s<n.length&&!(e<n[s].distance);s++);return n.splice(s,0,{distance:e,hysteresis:i,object:t}),this.add(t),this}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){const e=this.levels;if(e.length>0){let i,n;for(i=1,n=e.length;i<n;i++){let s=e[i].distance;if(e[i].object.visible&&(s-=s*e[i].hysteresis),t<s)break}return e[i-1].object}return null}raycast(t,e){if(this.levels.length>0){Ho.setFromMatrixPosition(this.matrixWorld);const n=t.ray.origin.distanceTo(Ho);this.getObjectForDistance(n).raycast(t,e)}}update(t){const e=this.levels;if(e.length>1){Ho.setFromMatrixPosition(t.matrixWorld),iu.setFromMatrixPosition(this.matrixWorld);const i=Ho.distanceTo(iu)/t.zoom;e[0].object.visible=!0;let n,s;for(n=1,s=e.length;n<s;n++){let r=e[n].distance;if(e[n].object.visible&&(r-=r*e[n].hysteresis),i>=r)e[n-1].object.visible=!1,e[n].object.visible=!0;else break}for(this._currentLevel=n-1;n<s;n++)e[n].object.visible=!1}}toJSON(t){const e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];const i=this.levels;for(let n=0,s=i.length;n<s;n++){const r=i[n];e.object.levels.push({object:r.object.uuid,distance:r.distance,hysteresis:r.hysteresis})}return e}}const nu=new R,su=new ce,ru=new ce,ob=new R,ou=new Ut,Wo=new R,Wl=new We,au=new Ut,ql=new tr;class Gp extends Ct{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=bc,this.bindMatrix=new Ut,this.bindMatrixInverse=new Ut,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Qe),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Wo),this.boundingBox.expandByPoint(Wo)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new We),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Wo),this.boundingSphere.expandByPoint(Wo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wl.copy(this.boundingSphere),Wl.applyMatrix4(n),t.ray.intersectsSphere(Wl)!==!1&&(au.copy(n).invert(),ql.copy(t.ray).applyMatrix4(au),!(this.boundingBox!==null&&ql.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ql)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new ce,e=this.geometry.attributes.skinWeight;for(let i=0,n=e.count;i<n;i++){t.fromBufferAttribute(e,i);const s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===bc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Jf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const i=this.skeleton,n=this.geometry;su.fromBufferAttribute(n.attributes.skinIndex,t),ru.fromBufferAttribute(n.attributes.skinWeight,t),nu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){const r=ru.getComponent(s);if(r!==0){const a=su.getComponent(s);ou.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),e.addScaledVector(ob.copy(nu).applyMatrix4(ou),r)}}return e.applyMatrix4(this.bindMatrixInverse)}}class Nh extends ee{constructor(){super(),this.isBone=!0,this.type="Bone"}}class ln extends we{constructor(t=null,e=1,i=1,n,s,r,a,l,c=ke,h=ke,u,d){super(null,r,a,l,c,h,n,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const lu=new Ut,ab=new Ut;class Ja{constructor(t=[],e=[]){this.uuid=fi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new Ut)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const i=new Ut;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const t=this.bones,e=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let s=0,r=t.length;s<r;s++){const a=t[s]?t[s].matrixWorld:ab;lu.multiplyMatrices(a,e[s]),lu.toArray(i,s*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new Ja(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const i=new ln(e,t,t,si,ui);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){const n=this.bones[e];if(n.name===t)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,n=t.bones.length;i<n;i++){const s=t.bones[i];let r=e[s];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),r=new Nh),this.bones.push(r),this.boneInverses.push(new Ut().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,i=this.boneInverses;for(let n=0,s=e.length;n<s;n++){const r=e[n];t.bones.push(r.uuid);const a=i[n];t.boneInverses.push(a.toArray())}return t}}class Js extends ie{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Fs=new Ut,cu=new Ut,qo=[],hu=new Qe,lb=new Ut,ur=new Ct,fr=new We;class Dh extends Ct{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Js(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,lb)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Qe),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Fs),hu.copy(t.boundingBox).applyMatrix4(Fs),this.boundingBox.union(hu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new We),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Fs),fr.copy(t.boundingSphere).applyMatrix4(Fs),this.boundingSphere.union(fr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,r=t*s+1;for(let a=0;a<i.length;a++)i[a]=n[r+a]}raycast(t,e){const i=this.matrixWorld,n=this.count;if(ur.geometry=this.geometry,ur.material=this.material,ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fr.copy(this.boundingSphere),fr.applyMatrix4(i),t.ray.intersectsSphere(fr)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,Fs),cu.multiplyMatrices(i,Fs),ur.matrixWorld=cu,ur.raycast(t,qo);for(let r=0,a=qo.length;r<a;r++){const l=qo[r];l.instanceId=s,l.object=this,e.push(l)}qo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Js(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new ln(new Float32Array(n*this.count),n,this.count,gh,ui));const s=this.morphTexture.source.data.data;let r=0;for(let c=0;c<i.length;c++)r+=i[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=n*t;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}function cb(o,t){return o.z-t.z}function hb(o,t){return t.z-o.z}class db{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e){const i=this.pool,n=this.list;this.index>=i.length&&i.push({start:-1,count:-1,z:-1});const s=i[this.index];n.push(s),this.index++,s.start=t.start,s.count=t.count,s.z=e}reset(){this.list.length=0,this.index=0}}const zs="batchId",Sn=new Ut,Xl=new Ut,ub=new Ut,fb=new pt(1,1,1),du=new Ut,$l=new ro,Xo=new Qe,Hn=new We,pr=new R,uu=new R,pb=new R,Yl=new db,He=new Ct,$o=[];function mb(o,t,e=0){const i=t.itemSize;if(o.isInterleavedBufferAttribute||o.array.constructor!==t.array.constructor){const n=o.count;for(let s=0;s<n;s++)for(let r=0;r<i;r++)t.setComponent(s+e,r,o.getComponent(s,r))}else t.array.set(o.array,e*i);t.needsUpdate=!0}class Hp extends Ct{get maxGeometryCount(){return this._maxGeometryCount}constructor(t,e,i=e*2,n){super(new kt,n),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._drawRanges=[],this._reservedRanges=[],this._visibility=[],this._active=[],this._bounds=[],this._maxGeometryCount=t,this._maxVertexCount=e,this._maxIndexCount=i,this._geometryInitialized=!1,this._geometryCount=0,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawInstances=null,this._visibilityChanged=!0,this._matricesTexture=null,this._initMatricesTexture(),this._colorsTexture=null}_initMatricesTexture(){let t=Math.sqrt(this._maxGeometryCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4),i=new ln(e,t,t,si,ui);this._matricesTexture=i}_initColorsTexture(){let t=Math.sqrt(this._maxGeometryCount);t=Math.ceil(t);const e=new Float32Array(t*t*4).fill(1),i=new ln(e,t,t,si,ui);i.colorSpace=oe.workingColorSpace,this._colorsTexture=i}_initializeGeometry(t){const e=this.geometry,i=this._maxVertexCount,n=this._maxGeometryCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(const a in t.attributes){const l=t.getAttribute(a),{array:c,itemSize:h,normalized:u}=l,d=new c.constructor(i*h),f=new ie(d,h,u);e.setAttribute(a,f)}if(t.getIndex()!==null){const a=i>65536?new Uint32Array(s):new Uint16Array(s);e.setIndex(new ie(a,1))}const r=n>65536?new Uint32Array(i):new Uint16Array(i);e.setAttribute(zs,new ie(r,1)),this._geometryInitialized=!0}}_validateGeometry(t){if(t.getAttribute(zs))throw new Error(`BatchedMesh: Geometry cannot use attribute "${zs}"`);const e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('BatchedMesh: All geometries must consistently have "index".');for(const i in e.attributes){if(i===zs)continue;if(!t.hasAttribute(i))throw new Error(`BatchedMesh: Added geometry missing "${i}". All geometries must have consistent attributes.`);const n=t.getAttribute(i),s=e.getAttribute(i);if(n.itemSize!==s.itemSize||n.normalized!==s.normalized)throw new Error("BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qe);const t=this._geometryCount,e=this.boundingBox,i=this._active;e.makeEmpty();for(let n=0;n<t;n++)i[n]!==!1&&(this.getMatrixAt(n,Sn),this.getBoundingBoxAt(n,Xo).applyMatrix4(Sn),e.union(Xo))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new We);const t=this._geometryCount,e=this.boundingSphere,i=this._active;e.makeEmpty();for(let n=0;n<t;n++)i[n]!==!1&&(this.getMatrixAt(n,Sn),this.getBoundingSphereAt(n,Hn).applyMatrix4(Sn),e.union(Hn))}addGeometry(t,e=-1,i=-1){if(this._initializeGeometry(t),this._validateGeometry(t),this._geometryCount>=this._maxGeometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");const n={vertexStart:-1,vertexCount:-1,indexStart:-1,indexCount:-1};let s=null;const r=this._reservedRanges,a=this._drawRanges,l=this._bounds;this._geometryCount!==0&&(s=r[r.length-1]),e===-1?n.vertexCount=t.getAttribute("position").count:n.vertexCount=e,s===null?n.vertexStart=0:n.vertexStart=s.vertexStart+s.vertexCount;const c=t.getIndex(),h=c!==null;if(h&&(i===-1?n.indexCount=c.count:n.indexCount=i,s===null?n.indexStart=0:n.indexStart=s.indexStart+s.indexCount),n.indexStart!==-1&&n.indexStart+n.indexCount>this._maxIndexCount||n.vertexStart+n.vertexCount>this._maxVertexCount)throw new Error("BatchedMesh: Reserved space request exceeds the maximum buffer size.");const u=this._visibility,d=this._active,f=this._matricesTexture,p=this._matricesTexture.image.data,y=this._colorsTexture;u.push(!0),d.push(!0);const m=this._geometryCount;this._geometryCount++,ub.toArray(p,m*16),f.needsUpdate=!0,y!==null&&(fb.toArray(y.image.data,m*4),y.needsUpdate=!0),r.push(n),a.push({start:h?n.indexStart:n.vertexStart,count:-1}),l.push({boxInitialized:!1,box:new Qe,sphereInitialized:!1,sphere:new We});const g=this.geometry.getAttribute(zs);for(let x=0;x<n.vertexCount;x++)g.setX(n.vertexStart+x,m);return g.needsUpdate=!0,this.setGeometryAt(m,t),m}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);const i=this.geometry,n=i.getIndex()!==null,s=i.getIndex(),r=e.getIndex(),a=this._reservedRanges[t];if(n&&r.count>a.indexCount||e.attributes.position.count>a.vertexCount)throw new Error("BatchedMesh: Reserved space not large enough for provided geometry.");const l=a.vertexStart,c=a.vertexCount;for(const f in i.attributes){if(f===zs)continue;const p=e.getAttribute(f),y=i.getAttribute(f);mb(p,y,l);const m=p.itemSize;for(let g=p.count,x=c;g<x;g++){const v=l+g;for(let _=0;_<m;_++)y.setComponent(v,_,0)}y.needsUpdate=!0,y.addUpdateRange(l*m,c*m)}if(n){const f=a.indexStart;for(let p=0;p<r.count;p++)s.setX(f+p,l+r.getX(p));for(let p=r.count,y=a.indexCount;p<y;p++)s.setX(f+p,l);s.needsUpdate=!0,s.addUpdateRange(f,a.indexCount)}const h=this._bounds[t];e.boundingBox!==null?(h.box.copy(e.boundingBox),h.boxInitialized=!0):h.boxInitialized=!1,e.boundingSphere!==null?(h.sphere.copy(e.boundingSphere),h.sphereInitialized=!0):h.sphereInitialized=!1;const u=this._drawRanges[t],d=e.getAttribute("position");return u.count=n?r.count:d.count,this._visibilityChanged=!0,t}deleteGeometry(t){const e=this._active;return t>=e.length||e[t]===!1?this:(e[t]=!1,this._visibilityChanged=!0,this)}getInstanceCountAt(t){return this._multiDrawInstances===null?null:this._multiDrawInstances[t]}setInstanceCountAt(t,e){return this._multiDrawInstances===null&&(this._multiDrawInstances=new Int32Array(this._maxGeometryCount).fill(1)),this._multiDrawInstances[t]=e,t}getBoundingBoxAt(t,e){if(this._active[t]===!1)return null;const n=this._bounds[t],s=n.box,r=this.geometry;if(n.boxInitialized===!1){s.makeEmpty();const a=r.index,l=r.attributes.position,c=this._drawRanges[t];for(let h=c.start,u=c.start+c.count;h<u;h++){let d=h;a&&(d=a.getX(d)),s.expandByPoint(pr.fromBufferAttribute(l,d))}n.boxInitialized=!0}return e.copy(s),e}getBoundingSphereAt(t,e){if(this._active[t]===!1)return null;const n=this._bounds[t],s=n.sphere,r=this.geometry;if(n.sphereInitialized===!1){s.makeEmpty(),this.getBoundingBoxAt(t,Xo),Xo.getCenter(s.center);const a=r.index,l=r.attributes.position,c=this._drawRanges[t];let h=0;for(let u=c.start,d=c.start+c.count;u<d;u++){let f=u;a&&(f=a.getX(f)),pr.fromBufferAttribute(l,f),h=Math.max(h,s.center.distanceToSquared(pr))}s.radius=Math.sqrt(h),n.sphereInitialized=!0}return e.copy(s),e}setMatrixAt(t,e){const i=this._active,n=this._matricesTexture,s=this._matricesTexture.image.data,r=this._geometryCount;return t>=r||i[t]===!1?this:(e.toArray(s,t*16),n.needsUpdate=!0,this)}getMatrixAt(t,e){const i=this._active,n=this._matricesTexture.image.data,s=this._geometryCount;return t>=s||i[t]===!1?null:e.fromArray(n,t*16)}setColorAt(t,e){this._colorsTexture===null&&this._initColorsTexture();const i=this._active,n=this._colorsTexture,s=this._colorsTexture.image.data,r=this._geometryCount;return t>=r||i[t]===!1?this:(e.toArray(s,t*4),n.needsUpdate=!0,this)}getColorAt(t,e){const i=this._active,n=this._colorsTexture.image.data,s=this._geometryCount;return t>=s||i[t]===!1?null:e.fromArray(n,t*4)}setVisibleAt(t,e){const i=this._visibility,n=this._active,s=this._geometryCount;return t>=s||n[t]===!1||i[t]===e?this:(i[t]=e,this._visibilityChanged=!0,this)}getVisibleAt(t){const e=this._visibility,i=this._active,n=this._geometryCount;return t>=n||i[t]===!1?!1:e[t]}raycast(t,e){const i=this._visibility,n=this._active,s=this._drawRanges,r=this._geometryCount,a=this.matrixWorld,l=this.geometry;He.material=this.material,He.geometry.index=l.index,He.geometry.attributes=l.attributes,He.geometry.boundingBox===null&&(He.geometry.boundingBox=new Qe),He.geometry.boundingSphere===null&&(He.geometry.boundingSphere=new We);for(let c=0;c<r;c++){if(!i[c]||!n[c])continue;const h=s[c];He.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(c,He.matrixWorld).premultiply(a),this.getBoundingBoxAt(c,He.geometry.boundingBox),this.getBoundingSphereAt(c,He.geometry.boundingSphere),He.raycast(t,$o);for(let u=0,d=$o.length;u<d;u++){const f=$o[u];f.object=this,f.batchId=c,e.push(f)}$o.length=0}He.material=null,He.geometry.index=null,He.geometry.attributes={},He.geometry.setDrawRange(0,1/0)}copy(t){return super.copy(t),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this._drawRanges=t._drawRanges.map(e=>({...e})),this._reservedRanges=t._reservedRanges.map(e=>({...e})),this._visibility=t._visibility.slice(),this._active=t._active.slice(),this._bounds=t._bounds.map(e=>({boxInitialized:e.boxInitialized,box:e.box.clone(),sphereInitialized:e.sphereInitialized,sphere:e.sphere.clone()})),this._maxGeometryCount=t._maxGeometryCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._geometryCount=t._geometryCount,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.slice(),this._colorsTexture!==null&&(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.slice()),this}dispose(){return this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this}onBeforeRender(t,e,i,n,s){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;const r=n.getIndex(),a=r===null?1:r.array.BYTES_PER_ELEMENT,l=this._active,c=this._visibility,h=this._multiDrawStarts,u=this._multiDrawCounts,d=this._drawRanges,f=this.perObjectFrustumCulled;f&&(du.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(this.matrixWorld),$l.setFromProjectionMatrix(du,t.coordinateSystem));let p=0;if(this.sortObjects){Xl.copy(this.matrixWorld).invert(),pr.setFromMatrixPosition(i.matrixWorld).applyMatrix4(Xl),uu.set(0,0,-1).transformDirection(i.matrixWorld).transformDirection(Xl);for(let g=0,x=c.length;g<x;g++)if(c[g]&&l[g]){this.getMatrixAt(g,Sn),this.getBoundingSphereAt(g,Hn).applyMatrix4(Sn);let v=!1;if(f&&(v=!$l.intersectsSphere(Hn)),!v){const _=pb.subVectors(Hn.center,pr).dot(uu);Yl.push(d[g],_)}}const y=Yl.list,m=this.customSort;m===null?y.sort(s.transparent?hb:cb):m.call(this,y,i);for(let g=0,x=y.length;g<x;g++){const v=y[g];h[p]=v.start*a,u[p]=v.count,p++}Yl.reset()}else for(let y=0,m=c.length;y<m;y++)if(c[y]&&l[y]){let g=!1;if(f&&(this.getMatrixAt(y,Sn),this.getBoundingSphereAt(y,Hn).applyMatrix4(Sn),g=!$l.intersectsSphere(Hn)),!g){const x=d[y];h[p]=x.start*a,u[p]=x.count,p++}}this._multiDrawCount=p,this._visibilityChanged=!1}onBeforeShadow(t,e,i,n,s,r){this.onBeforeRender(t,null,n,s,r)}}class $e extends Xe{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ua=new R,Oa=new R,fu=new Ut,mr=new tr,Yo=new We,Zl=new R,pu=new R;class fn extends ee{constructor(t=new kt,e=new $e){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let n=1,s=e.count;n<s;n++)Ua.fromBufferAttribute(e,n-1),Oa.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=Ua.distanceTo(Oa);t.setAttribute("lineDistance",new Rt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,s=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Yo.copy(i.boundingSphere),Yo.applyMatrix4(n),Yo.radius+=s,t.ray.intersectsSphere(Yo)===!1)return;fu.copy(n).invert(),mr.copy(t.ray).applyMatrix4(fu);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){const f=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let y=f,m=p-1;y<m;y+=c){const g=h.getX(y),x=h.getX(y+1),v=Zo(this,t,mr,l,g,x);v&&e.push(v)}if(this.isLineLoop){const y=h.getX(p-1),m=h.getX(f),g=Zo(this,t,mr,l,y,m);g&&e.push(g)}}else{const f=Math.max(0,r.start),p=Math.min(d.count,r.start+r.count);for(let y=f,m=p-1;y<m;y+=c){const g=Zo(this,t,mr,l,y,y+1);g&&e.push(g)}if(this.isLineLoop){const y=Zo(this,t,mr,l,p-1,f);y&&e.push(y)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){const a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Zo(o,t,e,i,n,s){const r=o.geometry.attributes.position;if(Ua.fromBufferAttribute(r,n),Oa.fromBufferAttribute(r,s),e.distanceSqToSegment(Ua,Oa,Zl,pu)>i)return;Zl.applyMatrix4(o.matrixWorld);const l=t.ray.origin.distanceTo(Zl);if(!(l<t.near||l>t.far))return{distance:l,point:pu.clone().applyMatrix4(o.matrixWorld),index:n,face:null,faceIndex:null,object:o}}const mu=new R,gu=new R;class Gi extends fn{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let n=0,s=e.count;n<s;n+=2)mu.fromBufferAttribute(e,n),gu.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+mu.distanceTo(gu);t.setAttribute("lineDistance",new Rt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Wp extends fn{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class ir extends Xe{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const yu=new Ut,Jc=new tr,jo=new We,Ko=new R;class oo extends ee{constructor(t=new kt,e=new ir){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,s=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),jo.copy(i.boundingSphere),jo.applyMatrix4(n),jo.radius+=s,t.ray.intersectsSphere(jo)===!1)return;yu.copy(n).invert(),Jc.copy(t.ray).applyMatrix4(yu);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){const d=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let p=d,y=f;p<y;p++){const m=c.getX(p);Ko.fromBufferAttribute(u,m),xu(Ko,m,l,n,t,e,this)}}else{const d=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let p=d,y=f;p<y;p++)Ko.fromBufferAttribute(u,p),xu(Ko,p,l,n,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){const a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function xu(o,t,e,i,n,s,r){const a=Jc.distanceSqToPoint(o);if(a<e){const l=new R;Jc.closestPointToPoint(o,l),l.applyMatrix4(i);const c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,object:r})}}class gb extends we{constructor(t,e,i,n,s,r,a,l,c){super(t,e,i,n,s,r,a,l,c),this.isVideoTexture=!0,this.minFilter=r!==void 0?r:Pe,this.magFilter=s!==void 0?s:Pe,this.generateMipmaps=!1;const h=this;function u(){h.needsUpdate=!0,t.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in t&&t.requestVideoFrameCallback(u)}clone(){return new this.constructor(this.image).copy(this)}update(){const t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}}class yb extends we{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=ke,this.minFilter=ke,this.generateMipmaps=!1,this.needsUpdate=!0}}class Qa extends we{constructor(t,e,i,n,s,r,a,l,c,h,u,d){super(null,r,a,l,c,h,n,s,u,d),this.isCompressedTexture=!0,this.image={width:e,height:i},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}}class xb extends Qa{constructor(t,e,i,n,s,r){super(t,e,i,s,r),this.isCompressedArrayTexture=!0,this.image.depth=n,this.wrapR=vi,this.layerUpdates=new Set}addLayerUpdates(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class vb extends Qa{constructor(t,e,i){super(void 0,t[0].width,t[0].height,e,i,dn),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}}class qp extends we{constructor(t,e,i,n,s,r,a,l,c){super(t,e,i,n,s,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ri{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,n=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),s+=i.distanceTo(n),e.push(s),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let n=0;const s=i.length;let r;e?r=e:r=t*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(n=Math.floor(a+(l-a)/2),c=i[n]-r,c<0)a=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===r)return n/(s-1);const h=i[n],d=i[n+1]-h,f=(r-h)/d;return(n+f)/(s-1)}getTangent(t,e){let n=t-1e-4,s=t+1e-4;n<0&&(n=0),s>1&&(s=1);const r=this.getPoint(n),a=this.getPoint(s),l=e||(r.isVector2?new j:new R);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new R,n=[],s=[],r=[],a=new R,l=new Ut;for(let f=0;f<=t;f++){const p=f/t;n[f]=this.getTangentAt(p,new R)}s[0]=new R,r[0]=new R;let c=Number.MAX_VALUE;const h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],a),r[0].crossVectors(n[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(n[f-1],n[f]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(be(n[f-1].dot(n[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,p))}r[f].crossVectors(n[f],s[f])}if(e===!0){let f=Math.acos(be(s[0].dot(s[t]),-1,1));f/=t,n[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(n[p],f*p)),r[p].crossVectors(n[p],s[p])}return{tangents:n,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class tl extends Ri{constructor(t=0,e=0,i=1,n=1,s=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new j){const i=e,n=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(r?s=0:s=n),this.aClockwise===!0&&!r&&(s===n?s=-n:s=s-n);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Xp extends tl{constructor(t,e,i,n,s,r){super(t,e,i,i,n,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Uh(){let o=0,t=0,e=0,i=0;function n(s,r,a,l){o=s,t=a,e=-3*s+3*r-2*a-l,i=2*s-2*r+a+l}return{initCatmullRom:function(s,r,a,l,c){n(r,a,c*(a-s),c*(l-r))},initNonuniformCatmullRom:function(s,r,a,l,c,h,u){let d=(r-s)/c-(a-s)/(c+h)+(a-r)/h,f=(a-r)/h-(l-r)/(h+u)+(l-a)/u;d*=h,f*=h,n(r,a,d,f)},calc:function(s){const r=s*s,a=r*s;return o+t*s+e*r+i*a}}}const Jo=new R,jl=new Uh,Kl=new Uh,Jl=new Uh;class $p extends Ri{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new R){const i=e,n=this.points,s=n.length,r=(s-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=n[(a-1)%s]:(Jo.subVectors(n[0],n[1]).add(n[0]),c=Jo);const u=n[a%s],d=n[(a+1)%s];if(this.closed||a+2<s?h=n[(a+2)%s]:(Jo.subVectors(n[s-1],n[s-2]).add(n[s-1]),h=Jo),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),p<1e-4&&(p=y),m<1e-4&&(m=y),jl.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,y,m),Kl.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,y,m),Jl.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,y,m)}else this.curveType==="catmullrom"&&(jl.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Kl.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Jl.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(jl.calc(l),Kl.calc(l),Jl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new R().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function vu(o,t,e,i,n){const s=(i-t)*.5,r=(n-e)*.5,a=o*o,l=o*a;return(2*e-2*i+s+r)*l+(-3*e+3*i-2*s-r)*a+s*o+e}function _b(o,t){const e=1-o;return e*e*t}function bb(o,t){return 2*(1-o)*o*t}function wb(o,t){return o*o*t}function Rr(o,t,e,i){return _b(o,t)+bb(o,e)+wb(o,i)}function Mb(o,t){const e=1-o;return e*e*e*t}function Sb(o,t){const e=1-o;return 3*e*e*o*t}function Eb(o,t){return 3*(1-o)*o*o*t}function Tb(o,t){return o*o*o*t}function Pr(o,t,e,i,n){return Mb(o,t)+Sb(o,e)+Eb(o,i)+Tb(o,n)}class Oh extends Ri{constructor(t=new j,e=new j,i=new j,n=new j){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new j){const i=e,n=this.v0,s=this.v1,r=this.v2,a=this.v3;return i.set(Pr(t,n.x,s.x,r.x,a.x),Pr(t,n.y,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Yp extends Ri{constructor(t=new R,e=new R,i=new R,n=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new R){const i=e,n=this.v0,s=this.v1,r=this.v2,a=this.v3;return i.set(Pr(t,n.x,s.x,r.x,a.x),Pr(t,n.y,s.y,r.y,a.y),Pr(t,n.z,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Bh extends Ri{constructor(t=new j,e=new j){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new j){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new j){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Zp extends Ri{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Fh extends Ri{constructor(t=new j,e=new j,i=new j){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new j){const i=e,n=this.v0,s=this.v1,r=this.v2;return i.set(Rr(t,n.x,s.x,r.x),Rr(t,n.y,s.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class zh extends Ri{constructor(t=new R,e=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new R){const i=e,n=this.v0,s=this.v1,r=this.v2;return i.set(Rr(t,n.x,s.x,r.x),Rr(t,n.y,s.y,r.y),Rr(t,n.z,s.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class kh extends Ri{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new j){const i=e,n=this.points,s=(n.length-1)*t,r=Math.floor(s),a=s-r,l=n[r===0?r:r-1],c=n[r],h=n[r>n.length-2?n.length-1:r+1],u=n[r>n.length-3?n.length-1:r+2];return i.set(vu(a,l.x,c.x,h.x,u.x),vu(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new j().fromArray(n))}return this}}var Ba=Object.freeze({__proto__:null,ArcCurve:Xp,CatmullRomCurve3:$p,CubicBezierCurve:Oh,CubicBezierCurve3:Yp,EllipseCurve:tl,LineCurve:Bh,LineCurve3:Zp,QuadraticBezierCurve:Fh,QuadraticBezierCurve3:zh,SplineCurve:kh});class jp extends Ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ba[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),n=this.getCurveLengths();let s=0;for(;s<n.length;){if(n[s]>=i){const r=n[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let n=0,s=this.curves;n<s.length;n++){const r=s[n],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const n=t.curves[e];this.curves.push(new Ba[n.type]().fromJSON(n))}return this}}class $r extends jp{constructor(t){super(),this.type="Path",this.currentPoint=new j,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Bh(this.currentPoint.clone(),new j(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){const s=new Fh(this.currentPoint.clone(),new j(t,e),new j(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,s,r){const a=new Oh(this.currentPoint.clone(),new j(t,e),new j(i,n),new j(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new kh(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,s,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,n,s,r),this}absarc(t,e,i,n,s,r){return this.absellipse(t,e,i,i,n,s,r),this}ellipse(t,e,i,n,s,r,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,n,s,r,a,l),this}absellipse(t,e,i,n,s,r,a,l){const c=new tl(t,e,i,n,s,r,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ao extends kt{constructor(t=[new j(0,-.5),new j(.5,0),new j(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=be(n,0,Math.PI*2);const s=[],r=[],a=[],l=[],c=[],h=1/e,u=new R,d=new j,f=new R,p=new R,y=new R;let m=0,g=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,f.x=g*1,f.y=-m,f.z=g*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(y.x,y.y,y.z);break;default:m=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(p)}for(let x=0;x<=e;x++){const v=i+x*h*n,_=Math.sin(v),A=Math.cos(v);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*_,u.y=t[w].y,u.z=t[w].x*A,r.push(u.x,u.y,u.z),d.x=x/e,d.y=w/(t.length-1),a.push(d.x,d.y);const T=l[3*w+0]*_,P=l[3*w+1],M=l[3*w+0]*A;c.push(T,P,M)}}for(let x=0;x<e;x++)for(let v=0;v<t.length-1;v++){const _=v+x*t.length,A=_,w=_+t.length,T=_+t.length+1,P=_+1;s.push(A,w,P),s.push(T,P,w)}this.setIndex(s),this.setAttribute("position",new Rt(r,3)),this.setAttribute("uv",new Rt(a,2)),this.setAttribute("normal",new Rt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ao(t.points,t.segments,t.phiStart,t.phiLength)}}class el extends ao{constructor(t=1,e=1,i=4,n=8){const s=new $r;s.absarc(0,-e/2,t,Math.PI*1.5,0),s.absarc(0,e/2,t,0,Math.PI*.5),super(s.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:n}}static fromJSON(t){return new el(t.radius,t.length,t.capSegments,t.radialSegments)}}class lo extends kt{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);const s=[],r=[],a=[],l=[],c=new R,h=new j;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=i+u/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[d]/t+1)/2,h.y=(r[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Rt(r,3)),this.setAttribute("normal",new Rt(a,3)),this.setAttribute("uv",new Rt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new lo(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ti extends kt{constructor(t=1,e=1,i=1,n=32,s=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l};const c=this;n=Math.floor(n),s=Math.floor(s);const h=[],u=[],d=[],f=[];let p=0;const y=[],m=i/2;let g=0;x(),r===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Rt(u,3)),this.setAttribute("normal",new Rt(d,3)),this.setAttribute("uv",new Rt(f,2));function x(){const _=new R,A=new R;let w=0;const T=(e-t)/i;for(let P=0;P<=s;P++){const M=[],b=P/s,I=b*(e-t)+t;for(let k=0;k<=n;k++){const N=k/n,B=N*l+a,F=Math.sin(B),D=Math.cos(B);A.x=I*F,A.y=-b*i+m,A.z=I*D,u.push(A.x,A.y,A.z),_.set(F,T,D).normalize(),d.push(_.x,_.y,_.z),f.push(N,1-b),M.push(p++)}y.push(M)}for(let P=0;P<n;P++)for(let M=0;M<s;M++){const b=y[M][P],I=y[M+1][P],k=y[M+1][P+1],N=y[M][P+1];h.push(b,I,N),h.push(I,k,N),w+=6}c.addGroup(g,w,0),g+=w}function v(_){const A=p,w=new j,T=new R;let P=0;const M=_===!0?t:e,b=_===!0?1:-1;for(let k=1;k<=n;k++)u.push(0,m*b,0),d.push(0,b,0),f.push(.5,.5),p++;const I=p;for(let k=0;k<=n;k++){const B=k/n*l+a,F=Math.cos(B),D=Math.sin(B);T.x=M*D,T.y=m*b,T.z=M*F,u.push(T.x,T.y,T.z),d.push(0,b,0),w.x=F*.5+.5,w.y=D*.5*b+.5,f.push(w.x,w.y),p++}for(let k=0;k<n;k++){const N=A+k,B=I+k;_===!0?h.push(B,B+1,N):h.push(B+1,B,N),P+=3}c.addGroup(g,P,_===!0?1:2),g+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ti(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class co extends Ti{constructor(t=1,e=1,i=32,n=1,s=!1,r=0,a=Math.PI*2){super(0,t,e,i,n,s,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(t){return new co(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ln extends kt{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};const s=[],r=[];a(n),c(i),h(),this.setAttribute("position",new Rt(s,3)),this.setAttribute("normal",new Rt(s.slice(),3)),this.setAttribute("uv",new Rt(r,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const v=new R,_=new R,A=new R;for(let w=0;w<e.length;w+=3)f(e[w+0],v),f(e[w+1],_),f(e[w+2],A),l(v,_,A,x)}function l(x,v,_,A){const w=A+1,T=[];for(let P=0;P<=w;P++){T[P]=[];const M=x.clone().lerp(_,P/w),b=v.clone().lerp(_,P/w),I=w-P;for(let k=0;k<=I;k++)k===0&&P===w?T[P][k]=M:T[P][k]=M.clone().lerp(b,k/I)}for(let P=0;P<w;P++)for(let M=0;M<2*(w-P)-1;M++){const b=Math.floor(M/2);M%2===0?(d(T[P][b+1]),d(T[P+1][b]),d(T[P][b])):(d(T[P][b+1]),d(T[P+1][b+1]),d(T[P+1][b]))}}function c(x){const v=new R;for(let _=0;_<s.length;_+=3)v.x=s[_+0],v.y=s[_+1],v.z=s[_+2],v.normalize().multiplyScalar(x),s[_+0]=v.x,s[_+1]=v.y,s[_+2]=v.z}function h(){const x=new R;for(let v=0;v<s.length;v+=3){x.x=s[v+0],x.y=s[v+1],x.z=s[v+2];const _=m(x)/2/Math.PI+.5,A=g(x)/Math.PI+.5;r.push(_,1-A)}p(),u()}function u(){for(let x=0;x<r.length;x+=6){const v=r[x+0],_=r[x+2],A=r[x+4],w=Math.max(v,_,A),T=Math.min(v,_,A);w>.9&&T<.1&&(v<.2&&(r[x+0]+=1),_<.2&&(r[x+2]+=1),A<.2&&(r[x+4]+=1))}}function d(x){s.push(x.x,x.y,x.z)}function f(x,v){const _=x*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function p(){const x=new R,v=new R,_=new R,A=new R,w=new j,T=new j,P=new j;for(let M=0,b=0;M<s.length;M+=9,b+=6){x.set(s[M+0],s[M+1],s[M+2]),v.set(s[M+3],s[M+4],s[M+5]),_.set(s[M+6],s[M+7],s[M+8]),w.set(r[b+0],r[b+1]),T.set(r[b+2],r[b+3]),P.set(r[b+4],r[b+5]),A.copy(x).add(v).add(_).divideScalar(3);const I=m(A);y(w,b+0,x,I),y(T,b+2,v,I),y(P,b+4,_,I)}}function y(x,v,_,A){A<0&&x.x===1&&(r[v]=x.x-1),_.x===0&&_.z===0&&(r[v]=A/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ln(t.vertices,t.indices,t.radius,t.details)}}class il extends Ln{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new il(t.radius,t.detail)}}const Qo=new R,ta=new R,Ql=new R,ea=new di;class Kp extends kt{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const n=Math.pow(10,4),s=Math.cos(cs*e),r=t.getIndex(),a=t.getAttribute("position"),l=r?r.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let p=0;p<l;p+=3){r?(c[0]=r.getX(p),c[1]=r.getX(p+1),c[2]=r.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);const{a:y,b:m,c:g}=ea;if(y.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),g.fromBufferAttribute(a,c[2]),ea.getNormal(Ql),u[0]=`${Math.round(y.x*n)},${Math.round(y.y*n)},${Math.round(y.z*n)}`,u[1]=`${Math.round(m.x*n)},${Math.round(m.y*n)},${Math.round(m.z*n)}`,u[2]=`${Math.round(g.x*n)},${Math.round(g.y*n)},${Math.round(g.z*n)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let x=0;x<3;x++){const v=(x+1)%3,_=u[x],A=u[v],w=ea[h[x]],T=ea[h[v]],P=`${_}_${A}`,M=`${A}_${_}`;M in d&&d[M]?(Ql.dot(d[M].normal)<=s&&(f.push(w.x,w.y,w.z),f.push(T.x,T.y,T.z)),d[M]=null):P in d||(d[P]={index0:c[x],index1:c[v],normal:Ql.clone()})}}for(const p in d)if(d[p]){const{index0:y,index1:m}=d[p];Qo.fromBufferAttribute(a,y),ta.fromBufferAttribute(a,m),f.push(Qo.x,Qo.y,Qo.z),f.push(ta.x,ta.y,ta.z)}this.setAttribute("position",new Rt(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}let Cn=class extends $r{constructor(t){super(t),this.uuid=fi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const n=t.holes[e];this.holes.push(new $r().fromJSON(n))}return this}};const Ab={triangulate:function(o,t,e=2){const i=t&&t.length,n=i?t[0]*e:o.length;let s=Jp(o,0,n,e,!0);const r=[];if(!s||s.next===s.prev)return r;let a,l,c,h,u,d,f;if(i&&(s=Lb(o,t,s,e)),o.length>80*e){a=c=o[0],l=h=o[1];for(let p=e;p<n;p+=e)u=o[p],d=o[p+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return Yr(s,r,e,a,l,f,0),r}};function Jp(o,t,e,i,n){let s,r;if(n===Hb(o,t,e,i)>0)for(s=t;s<e;s+=i)r=_u(s,o[s],o[s+1],r);else for(s=e-i;s>=t;s-=i)r=_u(s,o[s],o[s+1],r);return r&&nl(r,r.next)&&(jr(r),r=r.next),r}function ms(o,t){if(!o)return o;t||(t=o);let e=o,i;do if(i=!1,!e.steiner&&(nl(e,e.next)||ye(e.prev,e,e.next)===0)){if(jr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Yr(o,t,e,i,n,s,r){if(!o)return;!r&&s&&Bb(o,i,n,s);let a=o,l,c;for(;o.prev!==o.next;){if(l=o.prev,c=o.next,s?Rb(o,i,n,s):Cb(o)){t.push(l.i/e|0),t.push(o.i/e|0),t.push(c.i/e|0),jr(o),o=c.next,a=c.next;continue}if(o=c,o===a){r?r===1?(o=Pb(ms(o),t,e),Yr(o,t,e,i,n,s,2)):r===2&&Ib(o,t,e,i,n,s):Yr(ms(o),t,e,i,n,s,1);break}}}function Cb(o){const t=o.prev,e=o,i=o.next;if(ye(t,e,i)>=0)return!1;const n=t.x,s=e.x,r=i.x,a=t.y,l=e.y,c=i.y,h=n<s?n<r?n:r:s<r?s:r,u=a<l?a<c?a:c:l<c?l:c,d=n>s?n>r?n:r:s>r?s:r,f=a>l?a>c?a:c:l>c?l:c;let p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Xs(n,a,s,l,r,c,p.x,p.y)&&ye(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Rb(o,t,e,i){const n=o.prev,s=o,r=o.next;if(ye(n,s,r)>=0)return!1;const a=n.x,l=s.x,c=r.x,h=n.y,u=s.y,d=r.y,f=a<l?a<c?a:c:l<c?l:c,p=h<u?h<d?h:d:u<d?u:d,y=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,g=Qc(f,p,t,e,i),x=Qc(y,m,t,e,i);let v=o.prevZ,_=o.nextZ;for(;v&&v.z>=g&&_&&_.z<=x;){if(v.x>=f&&v.x<=y&&v.y>=p&&v.y<=m&&v!==n&&v!==r&&Xs(a,h,l,u,c,d,v.x,v.y)&&ye(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=f&&_.x<=y&&_.y>=p&&_.y<=m&&_!==n&&_!==r&&Xs(a,h,l,u,c,d,_.x,_.y)&&ye(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=y&&v.y>=p&&v.y<=m&&v!==n&&v!==r&&Xs(a,h,l,u,c,d,v.x,v.y)&&ye(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=x;){if(_.x>=f&&_.x<=y&&_.y>=p&&_.y<=m&&_!==n&&_!==r&&Xs(a,h,l,u,c,d,_.x,_.y)&&ye(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Pb(o,t,e){let i=o;do{const n=i.prev,s=i.next.next;!nl(n,s)&&Qp(n,i,i.next,s)&&Zr(n,s)&&Zr(s,n)&&(t.push(n.i/e|0),t.push(i.i/e|0),t.push(s.i/e|0),jr(i),jr(i.next),i=o=s),i=i.next}while(i!==o);return ms(i)}function Ib(o,t,e,i,n,s){let r=o;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&kb(r,a)){let l=tm(r,a);r=ms(r,r.next),l=ms(l,l.next),Yr(r,t,e,i,n,s,0),Yr(l,t,e,i,n,s,0);return}a=a.next}r=r.next}while(r!==o)}function Lb(o,t,e,i){const n=[];let s,r,a,l,c;for(s=0,r=t.length;s<r;s++)a=t[s]*i,l=s<r-1?t[s+1]*i:o.length,c=Jp(o,a,l,i,!1),c===c.next&&(c.steiner=!0),n.push(zb(c));for(n.sort(Nb),s=0;s<n.length;s++)e=Db(n[s],e);return e}function Nb(o,t){return o.x-t.x}function Db(o,t){const e=Ub(o,t);if(!e)return t;const i=tm(e,o);return ms(i,i.next),ms(e,e.next)}function Ub(o,t){let e=t,i=-1/0,n;const s=o.x,r=o.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const d=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=s&&d>i&&(i=d,n=e.x<e.next.x?e:e.next,d===s))return n}e=e.next}while(e!==t);if(!n)return null;const a=n,l=n.x,c=n.y;let h=1/0,u;e=n;do s>=e.x&&e.x>=l&&s!==e.x&&Xs(r<c?s:i,r,l,c,r<c?i:s,r,e.x,e.y)&&(u=Math.abs(r-e.y)/(s-e.x),Zr(e,o)&&(u<h||u===h&&(e.x>n.x||e.x===n.x&&Ob(n,e)))&&(n=e,h=u)),e=e.next;while(e!==a);return n}function Ob(o,t){return ye(o.prev,o,t.prev)<0&&ye(t.next,o,o.next)<0}function Bb(o,t,e,i){let n=o;do n.z===0&&(n.z=Qc(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==o);n.prevZ.nextZ=null,n.prevZ=null,Fb(n)}function Fb(o){let t,e,i,n,s,r,a,l,c=1;do{for(e=o,o=null,s=null,r=0;e;){for(r++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(n=e,e=e.nextZ,a--):(n=i,i=i.nextZ,l--),s?s.nextZ=n:o=n,n.prevZ=s,s=n;e=i}s.nextZ=null,c*=2}while(r>1);return o}function Qc(o,t,e,i,n){return o=(o-e)*n|0,t=(t-i)*n|0,o=(o|o<<8)&16711935,o=(o|o<<4)&252645135,o=(o|o<<2)&858993459,o=(o|o<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,o|t<<1}function zb(o){let t=o,e=o;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==o);return e}function Xs(o,t,e,i,n,s,r,a){return(n-r)*(t-a)>=(o-r)*(s-a)&&(o-r)*(i-a)>=(e-r)*(t-a)&&(e-r)*(s-a)>=(n-r)*(i-a)}function kb(o,t){return o.next.i!==t.i&&o.prev.i!==t.i&&!Vb(o,t)&&(Zr(o,t)&&Zr(t,o)&&Gb(o,t)&&(ye(o.prev,o,t.prev)||ye(o,t.prev,t))||nl(o,t)&&ye(o.prev,o,o.next)>0&&ye(t.prev,t,t.next)>0)}function ye(o,t,e){return(t.y-o.y)*(e.x-t.x)-(t.x-o.x)*(e.y-t.y)}function nl(o,t){return o.x===t.x&&o.y===t.y}function Qp(o,t,e,i){const n=na(ye(o,t,e)),s=na(ye(o,t,i)),r=na(ye(e,i,o)),a=na(ye(e,i,t));return!!(n!==s&&r!==a||n===0&&ia(o,e,t)||s===0&&ia(o,i,t)||r===0&&ia(e,o,i)||a===0&&ia(e,t,i))}function ia(o,t,e){return t.x<=Math.max(o.x,e.x)&&t.x>=Math.min(o.x,e.x)&&t.y<=Math.max(o.y,e.y)&&t.y>=Math.min(o.y,e.y)}function na(o){return o>0?1:o<0?-1:0}function Vb(o,t){let e=o;do{if(e.i!==o.i&&e.next.i!==o.i&&e.i!==t.i&&e.next.i!==t.i&&Qp(e,e.next,o,t))return!0;e=e.next}while(e!==o);return!1}function Zr(o,t){return ye(o.prev,o,o.next)<0?ye(o,t,o.next)>=0&&ye(o,o.prev,t)>=0:ye(o,t,o.prev)<0||ye(o,o.next,t)<0}function Gb(o,t){let e=o,i=!1;const n=(o.x+t.x)/2,s=(o.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&n<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==o);return i}function tm(o,t){const e=new th(o.i,o.x,o.y),i=new th(t.i,t.x,t.y),n=o.next,s=t.prev;return o.next=t,t.prev=o,e.next=n,n.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function _u(o,t,e,i){const n=new th(o,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function jr(o){o.next.prev=o.prev,o.prev.next=o.next,o.prevZ&&(o.prevZ.nextZ=o.nextZ),o.nextZ&&(o.nextZ.prevZ=o.prevZ)}function th(o,t,e){this.i=o,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Hb(o,t,e,i){let n=0;for(let s=t,r=e-i;s<e;s+=i)n+=(o[r]-o[s])*(o[s+1]+o[r+1]),r=s;return n}class ki{static area(t){const e=t.length;let i=0;for(let n=e-1,s=0;s<e;n=s++)i+=t[n].x*t[s].y-t[s].x*t[n].y;return i*.5}static isClockWise(t){return ki.area(t)<0}static triangulateShape(t,e){const i=[],n=[],s=[];bu(t),wu(i,t);let r=t.length;e.forEach(bu);for(let l=0;l<e.length;l++)n.push(r),r+=e[l].length,wu(i,e[l]);const a=Ab.triangulate(i,n);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function bu(o){const t=o.length;t>2&&o[t-1].equals(o[0])&&o.pop()}function wu(o,t){for(let e=0;e<t.length;e++)o.push(t[e].x),o.push(t[e].y)}class ho extends kt{constructor(t=new Cn([new j(.5,.5),new j(-.5,.5),new j(-.5,-.5),new j(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,n=[],s=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];r(c)}this.setAttribute("position",new Rt(n,3)),this.setAttribute("uv",new Rt(s,2)),this.computeVertexNormals();function r(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const g=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:Wb;let v,_=!1,A,w,T,P;g&&(v=g.getSpacedPoints(h),_=!0,d=!1,A=g.computeFrenetFrames(h,!1),w=new R,T=new R,P=new R),d||(m=0,f=0,p=0,y=0);const M=a.extractPoints(c);let b=M.shape;const I=M.holes;if(!ki.isClockWise(b)){b=b.reverse();for(let K=0,it=I.length;K<it;K++){const at=I[K];ki.isClockWise(at)&&(I[K]=at.reverse())}}const N=ki.triangulateShape(b,I),B=b;for(let K=0,it=I.length;K<it;K++){const at=I[K];b=b.concat(at)}function F(K,it,at){return it||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(it,at)}const D=b.length,$=N.length;function G(K,it,at){let st,ot,wt;const vt=K.x-it.x,Gt=K.y-it.y,L=at.x-K.x,E=at.y-K.y,X=vt*vt+Gt*Gt,et=vt*E-Gt*L;if(Math.abs(et)>Number.EPSILON){const tt=Math.sqrt(X),nt=Math.sqrt(L*L+E*E),Lt=it.x-Gt/tt,yt=it.y+vt/tt,xt=at.x-E/nt,$t=at.y+L/nt,lt=((xt-Lt)*E-($t-yt)*L)/(vt*E-Gt*L);st=Lt+vt*lt-K.x,ot=yt+Gt*lt-K.y;const Pt=st*st+ot*ot;if(Pt<=2)return new j(st,ot);wt=Math.sqrt(Pt/2)}else{let tt=!1;vt>Number.EPSILON?L>Number.EPSILON&&(tt=!0):vt<-Number.EPSILON?L<-Number.EPSILON&&(tt=!0):Math.sign(Gt)===Math.sign(E)&&(tt=!0),tt?(st=-Gt,ot=vt,wt=Math.sqrt(X)):(st=vt,ot=Gt,wt=Math.sqrt(X/2))}return new j(st/wt,ot/wt)}const Q=[];for(let K=0,it=B.length,at=it-1,st=K+1;K<it;K++,at++,st++)at===it&&(at=0),st===it&&(st=0),Q[K]=G(B[K],B[at],B[st]);const mt=[];let dt,ct=Q.concat();for(let K=0,it=I.length;K<it;K++){const at=I[K];dt=[];for(let st=0,ot=at.length,wt=ot-1,vt=st+1;st<ot;st++,wt++,vt++)wt===ot&&(wt=0),vt===ot&&(vt=0),dt[st]=G(at[st],at[wt],at[vt]);mt.push(dt),ct=ct.concat(dt)}for(let K=0;K<m;K++){const it=K/m,at=f*Math.cos(it*Math.PI/2),st=p*Math.sin(it*Math.PI/2)+y;for(let ot=0,wt=B.length;ot<wt;ot++){const vt=F(B[ot],Q[ot],st);ht(vt.x,vt.y,-at)}for(let ot=0,wt=I.length;ot<wt;ot++){const vt=I[ot];dt=mt[ot];for(let Gt=0,L=vt.length;Gt<L;Gt++){const E=F(vt[Gt],dt[Gt],st);ht(E.x,E.y,-at)}}}const Kt=p+y;for(let K=0;K<D;K++){const it=d?F(b[K],ct[K],Kt):b[K];_?(T.copy(A.normals[0]).multiplyScalar(it.x),w.copy(A.binormals[0]).multiplyScalar(it.y),P.copy(v[0]).add(T).add(w),ht(P.x,P.y,P.z)):ht(it.x,it.y,0)}for(let K=1;K<=h;K++)for(let it=0;it<D;it++){const at=d?F(b[it],ct[it],Kt):b[it];_?(T.copy(A.normals[K]).multiplyScalar(at.x),w.copy(A.binormals[K]).multiplyScalar(at.y),P.copy(v[K]).add(T).add(w),ht(P.x,P.y,P.z)):ht(at.x,at.y,u/h*K)}for(let K=m-1;K>=0;K--){const it=K/m,at=f*Math.cos(it*Math.PI/2),st=p*Math.sin(it*Math.PI/2)+y;for(let ot=0,wt=B.length;ot<wt;ot++){const vt=F(B[ot],Q[ot],st);ht(vt.x,vt.y,u+at)}for(let ot=0,wt=I.length;ot<wt;ot++){const vt=I[ot];dt=mt[ot];for(let Gt=0,L=vt.length;Gt<L;Gt++){const E=F(vt[Gt],dt[Gt],st);_?ht(E.x,E.y+v[h-1].y,v[h-1].x+at):ht(E.x,E.y,u+at)}}}Y(),rt();function Y(){const K=n.length/3;if(d){let it=0,at=D*it;for(let st=0;st<$;st++){const ot=N[st];Ht(ot[2]+at,ot[1]+at,ot[0]+at)}it=h+m*2,at=D*it;for(let st=0;st<$;st++){const ot=N[st];Ht(ot[0]+at,ot[1]+at,ot[2]+at)}}else{for(let it=0;it<$;it++){const at=N[it];Ht(at[2],at[1],at[0])}for(let it=0;it<$;it++){const at=N[it];Ht(at[0]+D*h,at[1]+D*h,at[2]+D*h)}}i.addGroup(K,n.length/3-K,0)}function rt(){const K=n.length/3;let it=0;bt(B,it),it+=B.length;for(let at=0,st=I.length;at<st;at++){const ot=I[at];bt(ot,it),it+=ot.length}i.addGroup(K,n.length/3-K,1)}function bt(K,it){let at=K.length;for(;--at>=0;){const st=at;let ot=at-1;ot<0&&(ot=K.length-1);for(let wt=0,vt=h+m*2;wt<vt;wt++){const Gt=D*wt,L=D*(wt+1),E=it+st+Gt,X=it+ot+Gt,et=it+ot+L,tt=it+st+L;Xt(E,X,et,tt)}}}function ht(K,it,at){l.push(K),l.push(it),l.push(at)}function Ht(K,it,at){Vt(K),Vt(it),Vt(at);const st=n.length/3,ot=x.generateTopUV(i,n,st-3,st-2,st-1);U(ot[0]),U(ot[1]),U(ot[2])}function Xt(K,it,at,st){Vt(K),Vt(it),Vt(st),Vt(it),Vt(at),Vt(st);const ot=n.length/3,wt=x.generateSideWallUV(i,n,ot-6,ot-3,ot-2,ot-1);U(wt[0]),U(wt[1]),U(wt[3]),U(wt[1]),U(wt[2]),U(wt[3])}function Vt(K){n.push(l[K*3+0]),n.push(l[K*3+1]),n.push(l[K*3+2])}function U(K){s.push(K.x),s.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return qb(e,i,t)}static fromJSON(t,e){const i=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=e[t.shapes[s]];i.push(a)}const n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new Ba[n.type]().fromJSON(n)),new ho(i,t.options)}}const Wb={generateTopUV:function(o,t,e,i,n){const s=t[e*3],r=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[n*3],h=t[n*3+1];return[new j(s,r),new j(a,l),new j(c,h)]},generateSideWallUV:function(o,t,e,i,n,s){const r=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[n*3],f=t[n*3+1],p=t[n*3+2],y=t[s*3],m=t[s*3+1],g=t[s*3+2];return Math.abs(a-h)<Math.abs(r-c)?[new j(r,1-l),new j(c,1-u),new j(d,1-p),new j(y,1-g)]:[new j(a,1-l),new j(h,1-u),new j(f,1-p),new j(m,1-g)]}};function qb(o,t,e){if(e.shapes=[],Array.isArray(o))for(let i=0,n=o.length;i<n;i++){const s=o[i];e.shapes.push(s.uuid)}else e.shapes.push(o.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class sl extends Ln{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new sl(t.radius,t.detail)}}class nr extends Ln{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new nr(t.radius,t.detail)}}class rl extends kt{constructor(t=.5,e=1,i=32,n=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:r},i=Math.max(3,i),n=Math.max(1,n);const a=[],l=[],c=[],h=[];let u=t;const d=(e-t)/n,f=new R,p=new j;for(let y=0;y<=n;y++){for(let m=0;m<=i;m++){const g=s+m/i*r;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let y=0;y<n;y++){const m=y*(i+1);for(let g=0;g<i;g++){const x=g+m,v=x,_=x+i+1,A=x+i+2,w=x+1;a.push(v,_,w),a.push(_,A,w)}}this.setIndex(a),this.setAttribute("position",new Rt(l,3)),this.setAttribute("normal",new Rt(c,3)),this.setAttribute("uv",new Rt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rl(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ol extends kt{constructor(t=new Cn([new j(0,.5),new j(-.5,-.5),new j(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],n=[],s=[],r=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Rt(n,3)),this.setAttribute("normal",new Rt(s,3)),this.setAttribute("uv",new Rt(r,2));function c(h){const u=n.length/3,d=h.extractPoints(e);let f=d.shape;const p=d.holes;ki.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){const x=p[m];ki.isClockWise(x)===!0&&(p[m]=x.reverse())}const y=ki.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){const x=p[m];f=f.concat(x)}for(let m=0,g=f.length;m<g;m++){const x=f[m];n.push(x.x,x.y,0),s.push(0,0,1),r.push(x.x,x.y)}for(let m=0,g=y.length;m<g;m++){const x=y[m],v=x[0]+u,_=x[1]+u,A=x[2]+u;i.push(v,_,A),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Xb(e,t)}static fromJSON(t,e){const i=[];for(let n=0,s=t.shapes.length;n<s;n++){const r=e[t.shapes[n]];i.push(r)}return new ol(i,t.curveSegments)}}function Xb(o,t){if(t.shapes=[],Array.isArray(o))for(let e=0,i=o.length;e<i;e++){const n=o[e];t.shapes.push(n.uuid)}else t.shapes.push(o.uuid);return t}class Nn extends kt{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(r+a,Math.PI);let c=0;const h=[],u=new R,d=new R,f=[],p=[],y=[],m=[];for(let g=0;g<=i;g++){const x=[],v=g/i;let _=0;g===0&&r===0?_=.5/e:g===i&&l===Math.PI&&(_=-.5/e);for(let A=0;A<=e;A++){const w=A/e;u.x=-t*Math.cos(n+w*s)*Math.sin(r+v*a),u.y=t*Math.cos(r+v*a),u.z=t*Math.sin(n+w*s)*Math.sin(r+v*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),m.push(w+_,1-v),x.push(c++)}h.push(x)}for(let g=0;g<i;g++)for(let x=0;x<e;x++){const v=h[g][x+1],_=h[g][x],A=h[g+1][x],w=h[g+1][x+1];(g!==0||r>0)&&f.push(v,_,w),(g!==i-1||l<Math.PI)&&f.push(_,A,w)}this.setIndex(f),this.setAttribute("position",new Rt(p,3)),this.setAttribute("normal",new Rt(y,3)),this.setAttribute("uv",new Rt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class al extends Ln{constructor(t=1,e=0){const i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],n=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,n,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new al(t.radius,t.detail)}}class cn extends kt{constructor(t=1,e=.4,i=12,n=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);const r=[],a=[],l=[],c=[],h=new R,u=new R,d=new R;for(let f=0;f<=i;f++)for(let p=0;p<=n;p++){const y=p/n*s,m=f/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(y),u.y=(t+e*Math.cos(m))*Math.sin(y),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(p/n),c.push(f/i)}for(let f=1;f<=i;f++)for(let p=1;p<=n;p++){const y=(n+1)*f+p-1,m=(n+1)*(f-1)+p-1,g=(n+1)*(f-1)+p,x=(n+1)*f+p;r.push(y,m,x),r.push(m,g,x)}this.setIndex(r),this.setAttribute("position",new Rt(a,3)),this.setAttribute("normal",new Rt(l,3)),this.setAttribute("uv",new Rt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ll extends kt{constructor(t=1,e=.4,i=64,n=8,s=2,r=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:i,radialSegments:n,p:s,q:r},i=Math.floor(i),n=Math.floor(n);const a=[],l=[],c=[],h=[],u=new R,d=new R,f=new R,p=new R,y=new R,m=new R,g=new R;for(let v=0;v<=i;++v){const _=v/i*s*Math.PI*2;x(_,s,r,t,f),x(_+.01,s,r,t,p),m.subVectors(p,f),g.addVectors(p,f),y.crossVectors(m,g),g.crossVectors(y,m),y.normalize(),g.normalize();for(let A=0;A<=n;++A){const w=A/n*Math.PI*2,T=-e*Math.cos(w),P=e*Math.sin(w);u.x=f.x+(T*g.x+P*y.x),u.y=f.y+(T*g.y+P*y.y),u.z=f.z+(T*g.z+P*y.z),l.push(u.x,u.y,u.z),d.subVectors(u,f).normalize(),c.push(d.x,d.y,d.z),h.push(v/i),h.push(A/n)}}for(let v=1;v<=i;v++)for(let _=1;_<=n;_++){const A=(n+1)*(v-1)+(_-1),w=(n+1)*v+(_-1),T=(n+1)*v+_,P=(n+1)*(v-1)+_;a.push(A,w,P),a.push(w,T,P)}this.setIndex(a),this.setAttribute("position",new Rt(l,3)),this.setAttribute("normal",new Rt(c,3)),this.setAttribute("uv",new Rt(h,2));function x(v,_,A,w,T){const P=Math.cos(v),M=Math.sin(v),b=A/_*v,I=Math.cos(b);T.x=w*(2+I)*.5*P,T.y=w*(2+I)*M*.5,T.z=w*Math.sin(b)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ll(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}}class cl extends kt{constructor(t=new zh(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),e=64,i=1,n=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:s};const r=t.computeFrenetFrames(e,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new R,l=new R,c=new j;let h=new R;const u=[],d=[],f=[],p=[];y(),this.setIndex(p),this.setAttribute("position",new Rt(u,3)),this.setAttribute("normal",new Rt(d,3)),this.setAttribute("uv",new Rt(f,2));function y(){for(let v=0;v<e;v++)m(v);m(s===!1?e:0),x(),g()}function m(v){h=t.getPointAt(v/e,h);const _=r.normals[v],A=r.binormals[v];for(let w=0;w<=n;w++){const T=w/n*Math.PI*2,P=Math.sin(T),M=-Math.cos(T);l.x=M*_.x+P*A.x,l.y=M*_.y+P*A.y,l.z=M*_.z+P*A.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let v=1;v<=e;v++)for(let _=1;_<=n;_++){const A=(n+1)*(v-1)+(_-1),w=(n+1)*v+(_-1),T=(n+1)*v+_,P=(n+1)*(v-1)+_;p.push(A,w,P),p.push(w,T,P)}}function x(){for(let v=0;v<=e;v++)for(let _=0;_<=n;_++)c.x=v/e,c.y=_/n,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new cl(new Ba[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class em extends kt{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){const e=[],i=new Set,n=new R,s=new R;if(t.index!==null){const r=t.attributes.position,a=t.index;let l=t.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){const u=l[c],d=u.start,f=u.count;for(let p=d,y=d+f;p<y;p+=3)for(let m=0;m<3;m++){const g=a.getX(p+m),x=a.getX(p+(m+1)%3);n.fromBufferAttribute(r,g),s.fromBufferAttribute(r,x),Mu(n,s,i)===!0&&(e.push(n.x,n.y,n.z),e.push(s.x,s.y,s.z))}}}else{const r=t.attributes.position;for(let a=0,l=r.count/3;a<l;a++)for(let c=0;c<3;c++){const h=3*a+c,u=3*a+(c+1)%3;n.fromBufferAttribute(r,h),s.fromBufferAttribute(r,u),Mu(n,s,i)===!0&&(e.push(n.x,n.y,n.z),e.push(s.x,s.y,s.z))}}this.setAttribute("position",new Rt(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}function Mu(o,t,e){const i=`${o.x},${o.y},${o.z}-${t.x},${t.y},${t.z}`,n=`${t.x},${t.y},${t.z}-${o.x},${o.y},${o.z}`;return e.has(i)===!0||e.has(n)===!0?!1:(e.add(i),e.add(n),!0)}var Su=Object.freeze({__proto__:null,BoxGeometry:fe,CapsuleGeometry:el,CircleGeometry:lo,ConeGeometry:co,CylinderGeometry:Ti,DodecahedronGeometry:il,EdgesGeometry:Kp,ExtrudeGeometry:ho,IcosahedronGeometry:sl,LatheGeometry:ao,OctahedronGeometry:nr,PlaneGeometry:pi,PolyhedronGeometry:Ln,RingGeometry:rl,ShapeGeometry:ol,SphereGeometry:Nn,TetrahedronGeometry:al,TorusGeometry:cn,TorusKnotGeometry:ll,TubeGeometry:cl,WireframeGeometry:em});class im extends Xe{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new pt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}}class nm extends ti{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class me extends Xe{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=In,this.normalScale=new j(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class sm extends me{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new j(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return be(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new pt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new pt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new pt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class rm extends Xe{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new pt(16777215),this.specular=new pt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=In,this.normalScale=new j(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.combine=eo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class om extends Xe{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new pt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=In,this.normalScale=new j(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}class am extends Xe{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=In,this.normalScale=new j(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}}class lm extends Xe{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=In,this.normalScale=new j(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.combine=eo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class cm extends Xe{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new pt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=In,this.normalScale=new j(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.flatShading=t.flatShading,this.fog=t.fog,this}}class hm extends $e{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}}function os(o,t,e){return!o||!e&&o.constructor===t?o:typeof t.BYTES_PER_ELEMENT=="number"?new t(o):Array.prototype.slice.call(o)}function dm(o){return ArrayBuffer.isView(o)&&!(o instanceof DataView)}function um(o){function t(n,s){return o[n]-o[s]}const e=o.length,i=new Array(e);for(let n=0;n!==e;++n)i[n]=n;return i.sort(t),i}function eh(o,t,e){const i=o.length,n=new o.constructor(i);for(let s=0,r=0;r!==i;++s){const a=e[s]*t;for(let l=0;l!==t;++l)n[r++]=o[a+l]}return n}function Vh(o,t,e,i){let n=1,s=o[0];for(;s!==void 0&&s[i]===void 0;)s=o[n++];if(s===void 0)return;let r=s[i];if(r!==void 0)if(Array.isArray(r))do r=s[i],r!==void 0&&(t.push(s.time),e.push.apply(e,r)),s=o[n++];while(s!==void 0);else if(r.toArray!==void 0)do r=s[i],r!==void 0&&(t.push(s.time),r.toArray(e,e.length)),s=o[n++];while(s!==void 0);else do r=s[i],r!==void 0&&(t.push(s.time),e.push(r)),s=o[n++];while(s!==void 0)}function $b(o,t,e,i,n=30){const s=o.clone();s.name=t;const r=[];for(let l=0;l<s.tracks.length;++l){const c=s.tracks[l],h=c.getValueSize(),u=[],d=[];for(let f=0;f<c.times.length;++f){const p=c.times[f]*n;if(!(p<e||p>=i)){u.push(c.times[f]);for(let y=0;y<h;++y)d.push(c.values[f*h+y])}}u.length!==0&&(c.times=os(u,c.times.constructor),c.values=os(d,c.values.constructor),r.push(c))}s.tracks=r;let a=1/0;for(let l=0;l<s.tracks.length;++l)a>s.tracks[l].times[0]&&(a=s.tracks[l].times[0]);for(let l=0;l<s.tracks.length;++l)s.tracks[l].shift(-1*a);return s.resetDuration(),s}function Yb(o,t=0,e=o,i=30){i<=0&&(i=30);const n=e.tracks.length,s=t/i;for(let r=0;r<n;++r){const a=e.tracks[r],l=a.ValueTypeName;if(l==="bool"||l==="string")continue;const c=o.tracks.find(function(g){return g.name===a.name&&g.ValueTypeName===l});if(c===void 0)continue;let h=0;const u=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let d=0;const f=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(d=f/3);const p=a.times.length-1;let y;if(s<=a.times[0]){const g=h,x=u-h;y=a.values.slice(g,x)}else if(s>=a.times[p]){const g=p*u+h,x=g+u-h;y=a.values.slice(g,x)}else{const g=a.createInterpolant(),x=h,v=u-h;g.evaluate(s),y=g.resultBuffer.slice(x,v)}l==="quaternion"&&new ri().fromArray(y).normalize().conjugate().toArray(y);const m=c.times.length;for(let g=0;g<m;++g){const x=g*f+d;if(l==="quaternion")ri.multiplyQuaternionsFlat(c.values,x,y,0,c.values,x);else{const v=f-d*2;for(let _=0;_<v;++_)c.values[x+_]-=y[_]}}}return o.blendMode=_h,o}const Zb={convertArray:os,isTypedArray:dm,getKeyframeOrder:um,sortedArray:eh,flattenJSON:Vh,subclip:$b,makeClipAdditive:Yb};class uo{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let i=this._cachedIndex,n=e[i],s=e[i-1];t:{e:{let r;i:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=n,n=e[++i],t<n)break e}r=e.length;break i}if(!(t>=s)){const a=e[1];t<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=e[--i-1],t>=s)break e}r=i,i=0;break i}break t}for(;i<r;){const a=i+r>>>1;t<e[a]?r=a:i=a+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let r=0;r!==n;++r)e[r]=i[s+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class fm extends uo{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ns,endingEnd:ns}}intervalChanged_(t,e,i){const n=this.parameterPositions;let s=t-2,r=t+1,a=n[s],l=n[r];if(a===void 0)switch(this.getSettings_().endingStart){case ss:s=t,a=2*e-i;break;case kr:s=n.length-2,a=e+n[s]-n[s+1];break;default:s=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ss:r=t,l=2*i-e;break;case kr:r=1,l=i+n[1]-n[0];break;default:r=t-1,l=e}const c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(t,e,i,n){const s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-e)/(n-e),y=p*p,m=y*p,g=-d*m+2*d*y-d*p,x=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*p+1,v=(-1-f)*m+(1.5+f)*y+.5*p,_=f*m-f*y;for(let A=0;A!==a;++A)s[A]=g*r[h+A]+x*r[c+A]+v*r[l+A]+_*r[u+A];return s}}class Gh extends uo{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){const s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==a;++d)s[d]=r[c+d]*u+r[l+d]*h;return s}}class pm extends uo{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}}class Pi{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=os(e,this.TimeBufferType),this.values=os(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:os(t.times,Array),values:os(t.values,Array)};const n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new pm(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Gh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new fm(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case zr:e=this.InterpolantFactoryMethodDiscrete;break;case Da:e=this.InterpolantFactoryMethodLinear;break;case Sa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zr;case this.InterpolantFactoryMethodLinear:return Da;case this.InterpolantFactoryMethodSmooth:return Sa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){const i=this.times,n=i.length;let s=0,r=n-1;for(;s!==n&&i[s]<t;)++s;for(;r!==-1&&i[r]>e;)--r;if(++r,s!==0||r!==n){s>=r&&(r=Math.max(r,1),s=r-1);const a=this.getValueSize();this.times=i.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let a=0;a!==s;a++){const l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,r),t=!1;break}r=l}if(n!==void 0&&dm(n))for(let a=0,l=n.length;a!==l;++a){const c=n[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Sa,s=t.length-1;let r=1;for(let a=1;a<s;++a){let l=!1;const c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(n)l=!0;else{const u=a*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){const y=e[u+p];if(y!==e[d+p]||y!==e[f+p]){l=!0;break}}}if(l){if(a!==r){t[r]=t[a];const u=a*i,d=r*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++r}}if(s>0){t[r]=t[s];for(let a=s*i,l=r*i,c=0;c!==i;++c)e[l+c]=e[a+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*i)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}}Pi.prototype.TimeBufferType=Float32Array;Pi.prototype.ValueBufferType=Float32Array;Pi.prototype.DefaultInterpolation=Da;class gs extends Pi{constructor(t,e,i){super(t,e,i)}}gs.prototype.ValueTypeName="bool";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=zr;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;class Hh extends Pi{}Hh.prototype.ValueTypeName="color";class Kr extends Pi{}Kr.prototype.ValueTypeName="number";class mm extends uo{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){const s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=(i-e)/(n-e);let c=t*a;for(let h=c+a;c!==h;c+=4)ri.slerpFlat(s,0,r,c-a,r,c,l);return s}}class fo extends Pi{InterpolantFactoryMethodLinear(t){return new mm(this.times,this.values,this.getValueSize(),t)}}fo.prototype.ValueTypeName="quaternion";fo.prototype.InterpolantFactoryMethodSmooth=void 0;class ys extends Pi{constructor(t,e,i){super(t,e,i)}}ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=zr;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;class Jr extends Pi{}Jr.prototype.ValueTypeName="vector";class Qr{constructor(t="",e=-1,i=[],n=Va){this.name=t,this.tracks=i,this.duration=e,this.blendMode=n,this.uuid=fi(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],i=t.tracks,n=1/(t.fps||1);for(let r=0,a=i.length;r!==a;++r)e.push(Kb(i[r]).scale(n));const s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s}static toJSON(t){const e=[],i=t.tracks,n={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let s=0,r=i.length;s!==r;++s)e.push(Pi.toJSON(i[s]));return n}static CreateFromMorphTargetSequence(t,e,i,n){const s=e.length,r=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);const h=um(l);l=eh(l,1,h),c=eh(c,1,h),!n&&l[0]===0&&(l.push(s),c.push(c[0])),r.push(new Kr(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/i))}return new this(t,-1,r)}static findByName(t,e){let i=t;if(!Array.isArray(t)){const n=t;i=n.geometry&&n.geometry.animations||n.animations}for(let n=0;n<i.length;n++)if(i[n].name===e)return i[n];return null}static CreateClipsFromMorphTargetSequences(t,e,i){const n={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){const c=t[a],h=c.name.match(s);if(h&&h.length>1){const u=h[1];let d=n[u];d||(n[u]=d=[]),d.push(c)}}const r=[];for(const a in n)r.push(this.CreateFromMorphTargetSequence(a,n[a],e,i));return r}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const i=function(u,d,f,p,y){if(f.length!==0){const m=[],g=[];Vh(f,m,g,p),m.length!==0&&y.push(new u(d,m,g))}},n=[],s=t.name||"default",r=t.fps||30,a=t.blendMode;let l=t.length||-1;const c=t.hierarchy||[];for(let u=0;u<c.length;u++){const d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let p;for(p=0;p<d.length;p++)if(d[p].morphTargets)for(let y=0;y<d[p].morphTargets.length;y++)f[d[p].morphTargets[y]]=-1;for(const y in f){const m=[],g=[];for(let x=0;x!==d[p].morphTargets.length;++x){const v=d[p];m.push(v.time),g.push(v.morphTarget===y?1:0)}n.push(new Kr(".morphTargetInfluence["+y+"]",m,g))}l=f.length*r}else{const f=".bones["+e[u].name+"]";i(Jr,f+".position",d,"pos",n),i(fo,f+".quaternion",d,"rot",n),i(Jr,f+".scale",d,"scl",n)}}return n.length===0?null:new this(s,l,n,a)}resetDuration(){const t=this.tracks;let e=0;for(let i=0,n=t.length;i!==n;++i){const s=this.tracks[i];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function jb(o){switch(o.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Kr;case"vector":case"vector2":case"vector3":case"vector4":return Jr;case"color":return Hh;case"quaternion":return fo;case"bool":case"boolean":return gs;case"string":return ys}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+o)}function Kb(o){if(o.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=jb(o.type);if(o.times===void 0){const e=[],i=[];Vh(o.keys,e,i,"value"),o.times=e,o.values=i}return t.parse!==void 0?t.parse(o):new t(o.name,o.times,o.values,o.interpolation)}const rn={enabled:!1,files:{},add:function(o,t){this.enabled!==!1&&(this.files[o]=t)},get:function(o){if(this.enabled!==!1)return this.files[o]},remove:function(o){delete this.files[o]},clear:function(){this.files={}}};class Wh{constructor(t,e,i){const n=this;let s=!1,r=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,s===!1&&n.onStart!==void 0&&n.onStart(h,r,a),s=!0},this.itemEnd=function(h){r++,n.onProgress!==void 0&&n.onProgress(h,r,a),r===a&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null}}}const gm=new Wh;class oi{constructor(t){this.manager=t!==void 0?t:gm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}oi.DEFAULT_MATERIAL_NAME="__DEFAULT";const Zi={};class Jb extends Error{constructor(t,e){super(t),this.response=e}}class pn extends oi{constructor(t){super(t)}load(t,e,i,n){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=rn.get(t);if(s!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0),s;if(Zi[t]!==void 0){Zi[t].push({onLoad:e,onProgress:i,onError:n});return}Zi[t]=[],Zi[t].push({onLoad:e,onProgress:i,onError:n});const r=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(r).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Zi[t],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0;let y=0;const m=new ReadableStream({start(g){x();function x(){u.read().then(({done:v,value:_})=>{if(v)g.close();else{y+=_.byteLength;const A=new ProgressEvent("progress",{lengthComputable:p,loaded:y,total:f});for(let w=0,T=h.length;w<T;w++){const P=h[w];P.onProgress&&P.onProgress(A)}g.enqueue(_),x()}},v=>{g.error(v)})}}});return new Response(m)}else throw new Jb(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{rn.add(t,c);const h=Zi[t];delete Zi[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=Zi[t];if(h===void 0)throw this.manager.itemError(t),c;delete Zi[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class Qb extends oi{constructor(t){super(t)}load(t,e,i,n){const s=this,r=new pn(this.manager);r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials),r.load(t,function(a){try{e(s.parse(JSON.parse(a)))}catch(l){n?n(l):console.error(l),s.manager.itemError(t)}},i,n)}parse(t){const e=[];for(let i=0;i<t.length;i++){const n=Qr.parse(t[i]);e.push(n)}return e}}class tw extends oi{constructor(t){super(t)}load(t,e,i,n){const s=this,r=[],a=new Qa,l=new pn(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(s.withCredentials);let c=0;function h(u){l.load(t[u],function(d){const f=s.parse(d,!0);r[u]={width:f.width,height:f.height,format:f.format,mipmaps:f.mipmaps},c+=1,c===6&&(f.mipmapCount===1&&(a.minFilter=Pe),a.image=r,a.format=f.format,a.needsUpdate=!0,e&&e(a))},i,n)}if(Array.isArray(t))for(let u=0,d=t.length;u<d;++u)h(u);else l.load(t,function(u){const d=s.parse(u,!0);if(d.isCubemap){const f=d.mipmaps.length/d.mipmapCount;for(let p=0;p<f;p++){r[p]={mipmaps:[]};for(let y=0;y<d.mipmapCount;y++)r[p].mipmaps.push(d.mipmaps[p*d.mipmapCount+y]),r[p].format=d.format,r[p].width=d.width,r[p].height=d.height}a.image=r}else a.image.width=d.width,a.image.height=d.height,a.mipmaps=d.mipmaps;d.mipmapCount===1&&(a.minFilter=Pe),a.format=d.format,a.needsUpdate=!0,e&&e(a)},i,n);return a}}class to extends oi{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,r=rn.get(t);if(r!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(r),s.manager.itemEnd(t)},0),r;const a=Xr("img");function l(){h(),rn.add(t,this),e&&e(this),s.manager.itemEnd(t)}function c(u){h(),n&&n(u),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(t),a.src=t,a}}class ew extends oi{constructor(t){super(t)}load(t,e,i,n){const s=new so;s.colorSpace=hi;const r=new to(this.manager);r.setCrossOrigin(this.crossOrigin),r.setPath(this.path);let a=0;function l(c){r.load(t[c],function(h){s.images[c]=h,a++,a===6&&(s.needsUpdate=!0,e&&e(s))},void 0,n)}for(let c=0;c<t.length;++c)l(c);return s}}class iw extends oi{constructor(t){super(t)}load(t,e,i,n){const s=this,r=new ln,a=new pn(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(s.withCredentials),a.load(t,function(l){let c;try{c=s.parse(l)}catch(h){if(n!==void 0)n(h);else{console.error(h);return}}c.image!==void 0?r.image=c.image:c.data!==void 0&&(r.image.width=c.width,r.image.height=c.height,r.image.data=c.data),r.wrapS=c.wrapS!==void 0?c.wrapS:vi,r.wrapT=c.wrapT!==void 0?c.wrapT:vi,r.magFilter=c.magFilter!==void 0?c.magFilter:Pe,r.minFilter=c.minFilter!==void 0?c.minFilter:Pe,r.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(r.colorSpace=c.colorSpace),c.flipY!==void 0&&(r.flipY=c.flipY),c.format!==void 0&&(r.format=c.format),c.type!==void 0&&(r.type=c.type),c.mipmaps!==void 0&&(r.mipmaps=c.mipmaps,r.minFilter=Fi),c.mipmapCount===1&&(r.minFilter=Pe),c.generateMipmaps!==void 0&&(r.generateMipmaps=c.generateMipmaps),r.needsUpdate=!0,e&&e(r,c)},i,n),r}}class nw extends oi{constructor(t){super(t)}load(t,e,i,n){const s=new we,r=new to(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},i,n),s}}class Dn extends ee{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new pt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}}class qh extends Dn{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ee.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const tc=new Ut,Eu=new R,Tu=new R;class Xh{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new j(512,512),this.map=null,this.mapPass=null,this.matrix=new Ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ro,this._frameExtents=new j(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Eu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Eu),Tu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Tu),e.updateMatrixWorld(),tc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(tc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class sw extends Xh{constructor(){super(new ze(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,i=js*2*t.angle*this.focus,n=this.mapSize.width/this.mapSize.height,s=t.distance||e.far;(i!==e.fov||n!==e.aspect||s!==e.far)&&(e.fov=i,e.aspect=n,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class ym extends Dn{constructor(t,e,i=0,n=Math.PI/3,s=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ee.DEFAULT_UP),this.updateMatrix(),this.target=new ee,this.distance=i,this.angle=n,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new sw}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Au=new Ut,gr=new R,ec=new R;class rw extends Xh{constructor(){super(new ze(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new j(4,2),this._viewportCount=6,this._viewports=[new ce(2,1,1,1),new ce(0,1,1,1),new ce(3,1,1,1),new ce(1,1,1,1),new ce(3,0,1,1),new ce(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,n=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),gr.setFromMatrixPosition(t.matrixWorld),i.position.copy(gr),ec.copy(i.position),ec.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(ec),i.updateMatrixWorld(),n.makeTranslation(-gr.x,-gr.y,-gr.z),Au.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Au)}}class Ys extends Dn{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new rw}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class ow extends Xh{constructor(){super(new Xa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class xm extends Dn{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ee.DEFAULT_UP),this.updateMatrix(),this.target=new ee,this.shadow=new ow}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class $h extends Dn{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class vm extends Dn{constructor(t,e,i=10,n=10){super(t,e),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=i,this.height=n}get power(){return this.intensity*this.width*this.height*Math.PI}set power(t){this.intensity=t/(this.width*this.height*Math.PI)}copy(t){return super.copy(t),this.width=t.width,this.height=t.height,this}toJSON(t){const e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}}class _m{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let t=0;t<9;t++)this.coefficients.push(new R)}set(t){for(let e=0;e<9;e++)this.coefficients[e].copy(t[e]);return this}zero(){for(let t=0;t<9;t++)this.coefficients[t].set(0,0,0);return this}getAt(t,e){const i=t.x,n=t.y,s=t.z,r=this.coefficients;return e.copy(r[0]).multiplyScalar(.282095),e.addScaledVector(r[1],.488603*n),e.addScaledVector(r[2],.488603*s),e.addScaledVector(r[3],.488603*i),e.addScaledVector(r[4],1.092548*(i*n)),e.addScaledVector(r[5],1.092548*(n*s)),e.addScaledVector(r[6],.315392*(3*s*s-1)),e.addScaledVector(r[7],1.092548*(i*s)),e.addScaledVector(r[8],.546274*(i*i-n*n)),e}getIrradianceAt(t,e){const i=t.x,n=t.y,s=t.z,r=this.coefficients;return e.copy(r[0]).multiplyScalar(.886227),e.addScaledVector(r[1],2*.511664*n),e.addScaledVector(r[2],2*.511664*s),e.addScaledVector(r[3],2*.511664*i),e.addScaledVector(r[4],2*.429043*i*n),e.addScaledVector(r[5],2*.429043*n*s),e.addScaledVector(r[6],.743125*s*s-.247708),e.addScaledVector(r[7],2*.429043*i*s),e.addScaledVector(r[8],.429043*(i*i-n*n)),e}add(t){for(let e=0;e<9;e++)this.coefficients[e].add(t.coefficients[e]);return this}addScaledSH(t,e){for(let i=0;i<9;i++)this.coefficients[i].addScaledVector(t.coefficients[i],e);return this}scale(t){for(let e=0;e<9;e++)this.coefficients[e].multiplyScalar(t);return this}lerp(t,e){for(let i=0;i<9;i++)this.coefficients[i].lerp(t.coefficients[i],e);return this}equals(t){for(let e=0;e<9;e++)if(!this.coefficients[e].equals(t.coefficients[e]))return!1;return!0}copy(t){return this.set(t.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(t,e=0){const i=this.coefficients;for(let n=0;n<9;n++)i[n].fromArray(t,e+n*3);return this}toArray(t=[],e=0){const i=this.coefficients;for(let n=0;n<9;n++)i[n].toArray(t,e+n*3);return t}static getBasisAt(t,e){const i=t.x,n=t.y,s=t.z;e[0]=.282095,e[1]=.488603*n,e[2]=.488603*s,e[3]=.488603*i,e[4]=1.092548*i*n,e[5]=1.092548*n*s,e[6]=.315392*(3*s*s-1),e[7]=1.092548*i*s,e[8]=.546274*(i*i-n*n)}}class bm extends Dn{constructor(t=new _m,e=1){super(void 0,e),this.isLightProbe=!0,this.sh=t}copy(t){return super.copy(t),this.sh.copy(t.sh),this}fromJSON(t){return this.intensity=t.intensity,this.sh.fromArray(t.sh),this}toJSON(t){const e=super.toJSON(t);return e.object.sh=this.sh.toArray(),e}}class hl extends oi{constructor(t){super(t),this.textures={}}load(t,e,i,n){const s=this,r=new pn(s.manager);r.setPath(s.path),r.setRequestHeader(s.requestHeader),r.setWithCredentials(s.withCredentials),r.load(t,function(a){try{e(s.parse(JSON.parse(a)))}catch(l){n?n(l):console.error(l),s.manager.itemError(t)}},i,n)}parse(t){const e=this.textures;function i(s){return e[s]===void 0&&console.warn("THREE.MaterialLoader: Undefined texture",s),e[s]}const n=hl.createMaterialFromType(t.type);if(t.uuid!==void 0&&(n.uuid=t.uuid),t.name!==void 0&&(n.name=t.name),t.color!==void 0&&n.color!==void 0&&n.color.setHex(t.color),t.roughness!==void 0&&(n.roughness=t.roughness),t.metalness!==void 0&&(n.metalness=t.metalness),t.sheen!==void 0&&(n.sheen=t.sheen),t.sheenColor!==void 0&&(n.sheenColor=new pt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(n.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&n.emissive!==void 0&&n.emissive.setHex(t.emissive),t.specular!==void 0&&n.specular!==void 0&&n.specular.setHex(t.specular),t.specularIntensity!==void 0&&(n.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&n.specularColor!==void 0&&n.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(n.shininess=t.shininess),t.clearcoat!==void 0&&(n.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(n.dispersion=t.dispersion),t.iridescence!==void 0&&(n.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(n.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(n.transmission=t.transmission),t.thickness!==void 0&&(n.thickness=t.thickness),t.attenuationDistance!==void 0&&(n.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&n.attenuationColor!==void 0&&n.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(n.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(n.fog=t.fog),t.flatShading!==void 0&&(n.flatShading=t.flatShading),t.blending!==void 0&&(n.blending=t.blending),t.combine!==void 0&&(n.combine=t.combine),t.side!==void 0&&(n.side=t.side),t.shadowSide!==void 0&&(n.shadowSide=t.shadowSide),t.opacity!==void 0&&(n.opacity=t.opacity),t.transparent!==void 0&&(n.transparent=t.transparent),t.alphaTest!==void 0&&(n.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(n.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(n.depthFunc=t.depthFunc),t.depthTest!==void 0&&(n.depthTest=t.depthTest),t.depthWrite!==void 0&&(n.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(n.colorWrite=t.colorWrite),t.blendSrc!==void 0&&(n.blendSrc=t.blendSrc),t.blendDst!==void 0&&(n.blendDst=t.blendDst),t.blendEquation!==void 0&&(n.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(n.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(n.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(n.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&n.blendColor!==void 0&&n.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(n.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(n.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(n.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(n.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(n.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(n.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(n.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(n.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(n.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(n.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(n.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(n.rotation=t.rotation),t.linewidth!==void 0&&(n.linewidth=t.linewidth),t.dashSize!==void 0&&(n.dashSize=t.dashSize),t.gapSize!==void 0&&(n.gapSize=t.gapSize),t.scale!==void 0&&(n.scale=t.scale),t.polygonOffset!==void 0&&(n.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(n.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(n.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(n.dithering=t.dithering),t.alphaToCoverage!==void 0&&(n.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(n.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(n.forceSinglePass=t.forceSinglePass),t.visible!==void 0&&(n.visible=t.visible),t.toneMapped!==void 0&&(n.toneMapped=t.toneMapped),t.userData!==void 0&&(n.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?n.vertexColors=t.vertexColors>0:n.vertexColors=t.vertexColors),t.uniforms!==void 0)for(const s in t.uniforms){const r=t.uniforms[s];switch(n.uniforms[s]={},r.type){case"t":n.uniforms[s].value=i(r.value);break;case"c":n.uniforms[s].value=new pt().setHex(r.value);break;case"v2":n.uniforms[s].value=new j().fromArray(r.value);break;case"v3":n.uniforms[s].value=new R().fromArray(r.value);break;case"v4":n.uniforms[s].value=new ce().fromArray(r.value);break;case"m3":n.uniforms[s].value=new Wt().fromArray(r.value);break;case"m4":n.uniforms[s].value=new Ut().fromArray(r.value);break;default:n.uniforms[s].value=r.value}}if(t.defines!==void 0&&(n.defines=t.defines),t.vertexShader!==void 0&&(n.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(n.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(n.glslVersion=t.glslVersion),t.extensions!==void 0)for(const s in t.extensions)n.extensions[s]=t.extensions[s];if(t.lights!==void 0&&(n.lights=t.lights),t.clipping!==void 0&&(n.clipping=t.clipping),t.size!==void 0&&(n.size=t.size),t.sizeAttenuation!==void 0&&(n.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(n.map=i(t.map)),t.matcap!==void 0&&(n.matcap=i(t.matcap)),t.alphaMap!==void 0&&(n.alphaMap=i(t.alphaMap)),t.bumpMap!==void 0&&(n.bumpMap=i(t.bumpMap)),t.bumpScale!==void 0&&(n.bumpScale=t.bumpScale),t.normalMap!==void 0&&(n.normalMap=i(t.normalMap)),t.normalMapType!==void 0&&(n.normalMapType=t.normalMapType),t.normalScale!==void 0){let s=t.normalScale;Array.isArray(s)===!1&&(s=[s,s]),n.normalScale=new j().fromArray(s)}return t.displacementMap!==void 0&&(n.displacementMap=i(t.displacementMap)),t.displacementScale!==void 0&&(n.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(n.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(n.roughnessMap=i(t.roughnessMap)),t.metalnessMap!==void 0&&(n.metalnessMap=i(t.metalnessMap)),t.emissiveMap!==void 0&&(n.emissiveMap=i(t.emissiveMap)),t.emissiveIntensity!==void 0&&(n.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(n.specularMap=i(t.specularMap)),t.specularIntensityMap!==void 0&&(n.specularIntensityMap=i(t.specularIntensityMap)),t.specularColorMap!==void 0&&(n.specularColorMap=i(t.specularColorMap)),t.envMap!==void 0&&(n.envMap=i(t.envMap)),t.envMapRotation!==void 0&&n.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(n.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(n.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(n.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(n.lightMap=i(t.lightMap)),t.lightMapIntensity!==void 0&&(n.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(n.aoMap=i(t.aoMap)),t.aoMapIntensity!==void 0&&(n.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(n.gradientMap=i(t.gradientMap)),t.clearcoatMap!==void 0&&(n.clearcoatMap=i(t.clearcoatMap)),t.clearcoatRoughnessMap!==void 0&&(n.clearcoatRoughnessMap=i(t.clearcoatRoughnessMap)),t.clearcoatNormalMap!==void 0&&(n.clearcoatNormalMap=i(t.clearcoatNormalMap)),t.clearcoatNormalScale!==void 0&&(n.clearcoatNormalScale=new j().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(n.iridescenceMap=i(t.iridescenceMap)),t.iridescenceThicknessMap!==void 0&&(n.iridescenceThicknessMap=i(t.iridescenceThicknessMap)),t.transmissionMap!==void 0&&(n.transmissionMap=i(t.transmissionMap)),t.thicknessMap!==void 0&&(n.thicknessMap=i(t.thicknessMap)),t.anisotropyMap!==void 0&&(n.anisotropyMap=i(t.anisotropyMap)),t.sheenColorMap!==void 0&&(n.sheenColorMap=i(t.sheenColorMap)),t.sheenRoughnessMap!==void 0&&(n.sheenRoughnessMap=i(t.sheenRoughnessMap)),n}setTextures(t){return this.textures=t,this}static createMaterialFromType(t){const e={ShadowMaterial:im,SpriteMaterial:Ka,RawShaderMaterial:nm,ShaderMaterial:ti,PointsMaterial:ir,MeshPhysicalMaterial:sm,MeshStandardMaterial:me,MeshPhongMaterial:rm,MeshToonMaterial:om,MeshNormalMaterial:am,MeshLambertMaterial:lm,MeshDepthMaterial:Rh,MeshDistanceMaterial:Ph,MeshBasicMaterial:ge,MeshMatcapMaterial:cm,LineDashedMaterial:hm,LineBasicMaterial:$e,Material:Xe};return new e[t]}}class ih{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let i=0,n=t.length;i<n;i++)e+=String.fromCharCode(t[i]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class wm extends kt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class Mm extends oi{constructor(t){super(t)}load(t,e,i,n){const s=this,r=new pn(s.manager);r.setPath(s.path),r.setRequestHeader(s.requestHeader),r.setWithCredentials(s.withCredentials),r.load(t,function(a){try{e(s.parse(JSON.parse(a)))}catch(l){n?n(l):console.error(l),s.manager.itemError(t)}},i,n)}parse(t){const e={},i={};function n(f,p){if(e[p]!==void 0)return e[p];const m=f.interleavedBuffers[p],g=s(f,m.buffer),x=Ws(m.type,g),v=new ja(x,m.stride);return v.uuid=m.uuid,e[p]=v,v}function s(f,p){if(i[p]!==void 0)return i[p];const m=f.arrayBuffers[p],g=new Uint32Array(m).buffer;return i[p]=g,g}const r=t.isInstancedBufferGeometry?new wm:new kt,a=t.data.index;if(a!==void 0){const f=Ws(a.type,a.array);r.setIndex(new ie(f,1))}const l=t.data.attributes;for(const f in l){const p=l[f];let y;if(p.isInterleavedBufferAttribute){const m=n(t.data,p.data);y=new ps(m,p.itemSize,p.offset,p.normalized)}else{const m=Ws(p.type,p.array),g=p.isInstancedBufferAttribute?Js:ie;y=new g(m,p.itemSize,p.normalized)}p.name!==void 0&&(y.name=p.name),p.usage!==void 0&&y.setUsage(p.usage),r.setAttribute(f,y)}const c=t.data.morphAttributes;if(c)for(const f in c){const p=c[f],y=[];for(let m=0,g=p.length;m<g;m++){const x=p[m];let v;if(x.isInterleavedBufferAttribute){const _=n(t.data,x.data);v=new ps(_,x.itemSize,x.offset,x.normalized)}else{const _=Ws(x.type,x.array);v=new ie(_,x.itemSize,x.normalized)}x.name!==void 0&&(v.name=x.name),y.push(v)}r.morphAttributes[f]=y}t.data.morphTargetsRelative&&(r.morphTargetsRelative=!0);const u=t.data.groups||t.data.drawcalls||t.data.offsets;if(u!==void 0)for(let f=0,p=u.length;f!==p;++f){const y=u[f];r.addGroup(y.start,y.count,y.materialIndex)}const d=t.data.boundingSphere;if(d!==void 0){const f=new R;d.center!==void 0&&f.fromArray(d.center),r.boundingSphere=new We(f,d.radius)}return t.name&&(r.name=t.name),t.userData&&(r.userData=t.userData),r}}class aw extends oi{constructor(t){super(t)}load(t,e,i,n){const s=this,r=this.path===""?ih.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||r;const a=new pn(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(l){let c=null;try{c=JSON.parse(l)}catch(u){n!==void 0&&n(u),console.error("THREE:ObjectLoader: Can't parse "+t+".",u.message);return}const h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){n!==void 0&&n(new Error("THREE.ObjectLoader: Can't load "+t)),console.error("THREE.ObjectLoader: Can't load "+t);return}s.parse(c,e)},i,n)}async loadAsync(t,e){const i=this,n=this.path===""?ih.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||n;const s=new pn(this.manager);s.setPath(this.path),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials);const r=await s.loadAsync(t,e),a=JSON.parse(r),l=a.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+t);return await i.parseAsync(a)}parse(t,e){const i=this.parseAnimations(t.animations),n=this.parseShapes(t.shapes),s=this.parseGeometries(t.geometries,n),r=this.parseImages(t.images,function(){e!==void 0&&e(c)}),a=this.parseTextures(t.textures,r),l=this.parseMaterials(t.materials,a),c=this.parseObject(t.object,s,l,a,i),h=this.parseSkeletons(t.skeletons,c);if(this.bindSkeletons(c,h),e!==void 0){let u=!1;for(const d in r)if(r[d].data instanceof HTMLImageElement){u=!0;break}u===!1&&e(c)}return c}async parseAsync(t){const e=this.parseAnimations(t.animations),i=this.parseShapes(t.shapes),n=this.parseGeometries(t.geometries,i),s=await this.parseImagesAsync(t.images),r=this.parseTextures(t.textures,s),a=this.parseMaterials(t.materials,r),l=this.parseObject(t.object,n,a,r,e),c=this.parseSkeletons(t.skeletons,l);return this.bindSkeletons(l,c),l}parseShapes(t){const e={};if(t!==void 0)for(let i=0,n=t.length;i<n;i++){const s=new Cn().fromJSON(t[i]);e[s.uuid]=s}return e}parseSkeletons(t,e){const i={},n={};if(e.traverse(function(s){s.isBone&&(n[s.uuid]=s)}),t!==void 0)for(let s=0,r=t.length;s<r;s++){const a=new Ja().fromJSON(t[s],n);i[a.uuid]=a}return i}parseGeometries(t,e){const i={};if(t!==void 0){const n=new Mm;for(let s=0,r=t.length;s<r;s++){let a;const l=t[s];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":a=n.parse(l);break;default:l.type in Su?a=Su[l.type].fromJSON(l,e):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${l.type}"`)}a.uuid=l.uuid,l.name!==void 0&&(a.name=l.name),l.userData!==void 0&&(a.userData=l.userData),i[l.uuid]=a}}return i}parseMaterials(t,e){const i={},n={};if(t!==void 0){const s=new hl;s.setTextures(e);for(let r=0,a=t.length;r<a;r++){const l=t[r];i[l.uuid]===void 0&&(i[l.uuid]=s.parse(l)),n[l.uuid]=i[l.uuid]}}return n}parseAnimations(t){const e={};if(t!==void 0)for(let i=0;i<t.length;i++){const n=t[i],s=Qr.parse(n);e[s.uuid]=s}return e}parseImages(t,e){const i=this,n={};let s;function r(l){return i.manager.itemStart(l),s.load(l,function(){i.manager.itemEnd(l)},void 0,function(){i.manager.itemError(l),i.manager.itemEnd(l)})}function a(l){if(typeof l=="string"){const c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:i.resourcePath+c;return r(h)}else return l.data?{data:Ws(l.type,l.data),width:l.width,height:l.height}:null}if(t!==void 0&&t.length>0){const l=new Wh(e);s=new to(l),s.setCrossOrigin(this.crossOrigin);for(let c=0,h=t.length;c<h;c++){const u=t[c],d=u.url;if(Array.isArray(d)){const f=[];for(let p=0,y=d.length;p<y;p++){const m=d[p],g=a(m);g!==null&&(g instanceof HTMLImageElement?f.push(g):f.push(new ln(g.data,g.width,g.height)))}n[u.uuid]=new rs(f)}else{const f=a(u.url);n[u.uuid]=new rs(f)}}}return n}async parseImagesAsync(t){const e=this,i={};let n;async function s(r){if(typeof r=="string"){const a=r,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(a)?a:e.resourcePath+a;return await n.loadAsync(l)}else return r.data?{data:Ws(r.type,r.data),width:r.width,height:r.height}:null}if(t!==void 0&&t.length>0){n=new to(this.manager),n.setCrossOrigin(this.crossOrigin);for(let r=0,a=t.length;r<a;r++){const l=t[r],c=l.url;if(Array.isArray(c)){const h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u],p=await s(f);p!==null&&(p instanceof HTMLImageElement?h.push(p):h.push(new ln(p.data,p.width,p.height)))}i[l.uuid]=new rs(h)}else{const h=await s(l.url);i[l.uuid]=new rs(h)}}}return i}parseTextures(t,e){function i(s,r){return typeof s=="number"?s:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",s),r[s])}const n={};if(t!==void 0)for(let s=0,r=t.length;s<r;s++){const a=t[s];a.image===void 0&&console.warn('THREE.ObjectLoader: No "image" specified for',a.uuid),e[a.image]===void 0&&console.warn("THREE.ObjectLoader: Undefined image",a.image);const l=e[a.image],c=l.data;let h;Array.isArray(c)?(h=new so,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new ln:h=new we,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=a.uuid,a.name!==void 0&&(h.name=a.name),a.mapping!==void 0&&(h.mapping=i(a.mapping,lw)),a.channel!==void 0&&(h.channel=a.channel),a.offset!==void 0&&h.offset.fromArray(a.offset),a.repeat!==void 0&&h.repeat.fromArray(a.repeat),a.center!==void 0&&h.center.fromArray(a.center),a.rotation!==void 0&&(h.rotation=a.rotation),a.wrap!==void 0&&(h.wrapS=i(a.wrap[0],Cu),h.wrapT=i(a.wrap[1],Cu)),a.format!==void 0&&(h.format=a.format),a.internalFormat!==void 0&&(h.internalFormat=a.internalFormat),a.type!==void 0&&(h.type=a.type),a.colorSpace!==void 0&&(h.colorSpace=a.colorSpace),a.minFilter!==void 0&&(h.minFilter=i(a.minFilter,Ru)),a.magFilter!==void 0&&(h.magFilter=i(a.magFilter,Ru)),a.anisotropy!==void 0&&(h.anisotropy=a.anisotropy),a.flipY!==void 0&&(h.flipY=a.flipY),a.generateMipmaps!==void 0&&(h.generateMipmaps=a.generateMipmaps),a.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=a.premultiplyAlpha),a.unpackAlignment!==void 0&&(h.unpackAlignment=a.unpackAlignment),a.compareFunction!==void 0&&(h.compareFunction=a.compareFunction),a.userData!==void 0&&(h.userData=a.userData),n[a.uuid]=h}return n}parseObject(t,e,i,n,s){let r;function a(d){return e[d]===void 0&&console.warn("THREE.ObjectLoader: Undefined geometry",d),e[d]}function l(d){if(d!==void 0){if(Array.isArray(d)){const f=[];for(let p=0,y=d.length;p<y;p++){const m=d[p];i[m]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",m),f.push(i[m])}return f}return i[d]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",d),i[d]}}function c(d){return n[d]===void 0&&console.warn("THREE.ObjectLoader: Undefined texture",d),n[d]}let h,u;switch(t.type){case"Scene":r=new Ih,t.background!==void 0&&(Number.isInteger(t.background)?r.background=new pt(t.background):r.background=c(t.background)),t.environment!==void 0&&(r.environment=c(t.environment)),t.fog!==void 0&&(t.fog.type==="Fog"?r.fog=new Za(t.fog.color,t.fog.near,t.fog.far):t.fog.type==="FogExp2"&&(r.fog=new Ya(t.fog.color,t.fog.density)),t.fog.name!==""&&(r.fog.name=t.fog.name)),t.backgroundBlurriness!==void 0&&(r.backgroundBlurriness=t.backgroundBlurriness),t.backgroundIntensity!==void 0&&(r.backgroundIntensity=t.backgroundIntensity),t.backgroundRotation!==void 0&&r.backgroundRotation.fromArray(t.backgroundRotation),t.environmentIntensity!==void 0&&(r.environmentIntensity=t.environmentIntensity),t.environmentRotation!==void 0&&r.environmentRotation.fromArray(t.environmentRotation);break;case"PerspectiveCamera":r=new ze(t.fov,t.aspect,t.near,t.far),t.focus!==void 0&&(r.focus=t.focus),t.zoom!==void 0&&(r.zoom=t.zoom),t.filmGauge!==void 0&&(r.filmGauge=t.filmGauge),t.filmOffset!==void 0&&(r.filmOffset=t.filmOffset),t.view!==void 0&&(r.view=Object.assign({},t.view));break;case"OrthographicCamera":r=new Xa(t.left,t.right,t.top,t.bottom,t.near,t.far),t.zoom!==void 0&&(r.zoom=t.zoom),t.view!==void 0&&(r.view=Object.assign({},t.view));break;case"AmbientLight":r=new $h(t.color,t.intensity);break;case"DirectionalLight":r=new xm(t.color,t.intensity);break;case"PointLight":r=new Ys(t.color,t.intensity,t.distance,t.decay);break;case"RectAreaLight":r=new vm(t.color,t.intensity,t.width,t.height);break;case"SpotLight":r=new ym(t.color,t.intensity,t.distance,t.angle,t.penumbra,t.decay);break;case"HemisphereLight":r=new qh(t.color,t.groundColor,t.intensity);break;case"LightProbe":r=new bm().fromJSON(t);break;case"SkinnedMesh":h=a(t.geometry),u=l(t.material),r=new Gp(h,u),t.bindMode!==void 0&&(r.bindMode=t.bindMode),t.bindMatrix!==void 0&&r.bindMatrix.fromArray(t.bindMatrix),t.skeleton!==void 0&&(r.skeleton=t.skeleton);break;case"Mesh":h=a(t.geometry),u=l(t.material),r=new Ct(h,u);break;case"InstancedMesh":h=a(t.geometry),u=l(t.material);const d=t.count,f=t.instanceMatrix,p=t.instanceColor;r=new Dh(h,u,d),r.instanceMatrix=new Js(new Float32Array(f.array),16),p!==void 0&&(r.instanceColor=new Js(new Float32Array(p.array),p.itemSize));break;case"BatchedMesh":h=a(t.geometry),u=l(t.material),r=new Hp(t.maxGeometryCount,t.maxVertexCount,t.maxIndexCount,u),r.geometry=h,r.perObjectFrustumCulled=t.perObjectFrustumCulled,r.sortObjects=t.sortObjects,r._drawRanges=t.drawRanges,r._reservedRanges=t.reservedRanges,r._visibility=t.visibility,r._active=t.active,r._bounds=t.bounds.map(y=>{const m=new Qe;m.min.fromArray(y.boxMin),m.max.fromArray(y.boxMax);const g=new We;return g.radius=y.sphereRadius,g.center.fromArray(y.sphereCenter),{boxInitialized:y.boxInitialized,box:m,sphereInitialized:y.sphereInitialized,sphere:g}}),r._maxGeometryCount=t.maxGeometryCount,r._maxVertexCount=t.maxVertexCount,r._maxIndexCount=t.maxIndexCount,r._geometryInitialized=t.geometryInitialized,r._geometryCount=t.geometryCount,r._matricesTexture=c(t.matricesTexture.uuid),t.colorsTexture!==void 0&&(r._colorsTexture=c(t.colorsTexture.uuid));break;case"LOD":r=new Vp;break;case"Line":r=new fn(a(t.geometry),l(t.material));break;case"LineLoop":r=new Wp(a(t.geometry),l(t.material));break;case"LineSegments":r=new Gi(a(t.geometry),l(t.material));break;case"PointCloud":case"Points":r=new oo(a(t.geometry),l(t.material));break;case"Sprite":r=new Lh(l(t.material));break;case"Group":r=new Fe;break;case"Bone":r=new Nh;break;default:r=new ee}if(r.uuid=t.uuid,t.name!==void 0&&(r.name=t.name),t.matrix!==void 0?(r.matrix.fromArray(t.matrix),t.matrixAutoUpdate!==void 0&&(r.matrixAutoUpdate=t.matrixAutoUpdate),r.matrixAutoUpdate&&r.matrix.decompose(r.position,r.quaternion,r.scale)):(t.position!==void 0&&r.position.fromArray(t.position),t.rotation!==void 0&&r.rotation.fromArray(t.rotation),t.quaternion!==void 0&&r.quaternion.fromArray(t.quaternion),t.scale!==void 0&&r.scale.fromArray(t.scale)),t.up!==void 0&&r.up.fromArray(t.up),t.castShadow!==void 0&&(r.castShadow=t.castShadow),t.receiveShadow!==void 0&&(r.receiveShadow=t.receiveShadow),t.shadow&&(t.shadow.bias!==void 0&&(r.shadow.bias=t.shadow.bias),t.shadow.normalBias!==void 0&&(r.shadow.normalBias=t.shadow.normalBias),t.shadow.radius!==void 0&&(r.shadow.radius=t.shadow.radius),t.shadow.mapSize!==void 0&&r.shadow.mapSize.fromArray(t.shadow.mapSize),t.shadow.camera!==void 0&&(r.shadow.camera=this.parseObject(t.shadow.camera))),t.visible!==void 0&&(r.visible=t.visible),t.frustumCulled!==void 0&&(r.frustumCulled=t.frustumCulled),t.renderOrder!==void 0&&(r.renderOrder=t.renderOrder),t.userData!==void 0&&(r.userData=t.userData),t.layers!==void 0&&(r.layers.mask=t.layers),t.children!==void 0){const d=t.children;for(let f=0;f<d.length;f++)r.add(this.parseObject(d[f],e,i,n,s))}if(t.animations!==void 0){const d=t.animations;for(let f=0;f<d.length;f++){const p=d[f];r.animations.push(s[p])}}if(t.type==="LOD"){t.autoUpdate!==void 0&&(r.autoUpdate=t.autoUpdate);const d=t.levels;for(let f=0;f<d.length;f++){const p=d[f],y=r.getObjectByProperty("uuid",p.object);y!==void 0&&r.addLevel(y,p.distance,p.hysteresis)}}return r}bindSkeletons(t,e){Object.keys(e).length!==0&&t.traverse(function(i){if(i.isSkinnedMesh===!0&&i.skeleton!==void 0){const n=e[i.skeleton];n===void 0?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",i.skeleton):i.bind(n,i.bindMatrix)}})}}const lw={UVMapping:ka,CubeReflectionMapping:dn,CubeRefractionMapping:Pn,EquirectangularReflectionMapping:Dr,EquirectangularRefractionMapping:Ur,CubeUVReflectionMapping:Qs},Cu={RepeatWrapping:Or,ClampToEdgeWrapping:vi,MirroredRepeatWrapping:Br},Ru={NearestFilter:ke,NearestMipmapNearestFilter:uh,NearestMipmapLinearFilter:Hs,LinearFilter:Pe,LinearMipmapNearestFilter:Ar,LinearMipmapLinearFilter:Fi};class cw extends oi{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,i,n){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,r=rn.get(t);if(r!==void 0){if(s.manager.itemStart(t),r.then){r.then(c=>{e&&e(c),s.manager.itemEnd(t)}).catch(c=>{n&&n(c)});return}return setTimeout(function(){e&&e(r),s.manager.itemEnd(t)},0),r}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return rn.add(t,c),e&&e(c),s.manager.itemEnd(t),c}).catch(function(c){n&&n(c),rn.remove(t),s.manager.itemError(t),s.manager.itemEnd(t)});rn.add(t,l),s.manager.itemStart(t)}}let sa;class Yh{static getContext(){return sa===void 0&&(sa=new(window.AudioContext||window.webkitAudioContext)),sa}static setContext(t){sa=t}}class hw extends oi{constructor(t){super(t)}load(t,e,i,n){const s=this,r=new pn(this.manager);r.setResponseType("arraybuffer"),r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials),r.load(t,function(l){try{const c=l.slice(0);Yh.getContext().decodeAudioData(c,function(u){e(u)}).catch(a)}catch(c){a(c)}},i,n);function a(l){n?n(l):console.error(l),s.manager.itemError(t)}}}const Pu=new Ut,Iu=new Ut,Wn=new Ut;class dw{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new ze,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new ze,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(t){const e=this._cache;if(e.focus!==t.focus||e.fov!==t.fov||e.aspect!==t.aspect*this.aspect||e.near!==t.near||e.far!==t.far||e.zoom!==t.zoom||e.eyeSep!==this.eyeSep){e.focus=t.focus,e.fov=t.fov,e.aspect=t.aspect*this.aspect,e.near=t.near,e.far=t.far,e.zoom=t.zoom,e.eyeSep=this.eyeSep,Wn.copy(t.projectionMatrix);const n=e.eyeSep/2,s=n*e.near/e.focus,r=e.near*Math.tan(cs*e.fov*.5)/e.zoom;let a,l;Iu.elements[12]=-n,Pu.elements[12]=n,a=-r*e.aspect+s,l=r*e.aspect+s,Wn.elements[0]=2*e.near/(l-a),Wn.elements[8]=(l+a)/(l-a),this.cameraL.projectionMatrix.copy(Wn),a=-r*e.aspect-s,l=r*e.aspect-s,Wn.elements[0]=2*e.near/(l-a),Wn.elements[8]=(l+a)/(l-a),this.cameraR.projectionMatrix.copy(Wn)}this.cameraL.matrixWorld.copy(t.matrixWorld).multiply(Iu),this.cameraR.matrixWorld.copy(t.matrixWorld).multiply(Pu)}}class Sm{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Lu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Lu();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Lu(){return(typeof performance>"u"?Date:performance).now()}const qn=new R,Nu=new ri,uw=new R,Xn=new R;class fw extends ee{constructor(){super(),this.type="AudioListener",this.context=Yh.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new Sm}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(t){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=t,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}updateMatrixWorld(t){super.updateMatrixWorld(t);const e=this.context.listener,i=this.up;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(qn,Nu,uw),Xn.set(0,0,-1).applyQuaternion(Nu),e.positionX){const n=this.context.currentTime+this.timeDelta;e.positionX.linearRampToValueAtTime(qn.x,n),e.positionY.linearRampToValueAtTime(qn.y,n),e.positionZ.linearRampToValueAtTime(qn.z,n),e.forwardX.linearRampToValueAtTime(Xn.x,n),e.forwardY.linearRampToValueAtTime(Xn.y,n),e.forwardZ.linearRampToValueAtTime(Xn.z,n),e.upX.linearRampToValueAtTime(i.x,n),e.upY.linearRampToValueAtTime(i.y,n),e.upZ.linearRampToValueAtTime(i.z,n)}else e.setPosition(qn.x,qn.y,qn.z),e.setOrientation(Xn.x,Xn.y,Xn.z,i.x,i.y,i.z)}}class Em extends ee{constructor(t){super(),this.type="Audio",this.listener=t,this.context=t.context,this.gain=this.context.createGain(),this.gain.connect(t.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(t){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=t,this.connect(),this}setMediaElementSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(t),this.connect(),this}setMediaStreamSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(t),this.connect(),this}setBuffer(t){return this.buffer=t,this.sourceType="buffer",this.autoplay&&this.play(),this}play(t=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+t;const e=this.context.createBufferSource();return e.buffer=this.buffer,e.loop=this.loop,e.loopStart=this.loopStart,e.loopEnd=this.loopEnd,e.onended=this.onEnded.bind(this),e.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=e,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].connect(this.filters[t]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].disconnect(this.filters[t]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(t){return t||(t=[]),this._connected===!0?(this.disconnect(),this.filters=t.slice(),this.connect()):this.filters=t.slice(),this}setDetune(t){return this.detune=t,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(t){return this.setFilters(t?[t]:[])}setPlaybackRate(t){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=t,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(t){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=t,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(t){return this.loopStart=t,this}setLoopEnd(t){return this.loopEnd=t,this}getVolume(){return this.gain.gain.value}setVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}}const $n=new R,Du=new ri,pw=new R,Yn=new R;class mw extends Em{constructor(t){super(t),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){super.connect(),this.panner.connect(this.gain)}disconnect(){super.disconnect(),this.panner.disconnect(this.gain)}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(t){return this.panner.refDistance=t,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(t){return this.panner.rolloffFactor=t,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(t){return this.panner.distanceModel=t,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(t){return this.panner.maxDistance=t,this}setDirectionalCone(t,e,i){return this.panner.coneInnerAngle=t,this.panner.coneOuterAngle=e,this.panner.coneOuterGain=i,this}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose($n,Du,pw),Yn.set(0,0,1).applyQuaternion(Du);const e=this.panner;if(e.positionX){const i=this.context.currentTime+this.listener.timeDelta;e.positionX.linearRampToValueAtTime($n.x,i),e.positionY.linearRampToValueAtTime($n.y,i),e.positionZ.linearRampToValueAtTime($n.z,i),e.orientationX.linearRampToValueAtTime(Yn.x,i),e.orientationY.linearRampToValueAtTime(Yn.y,i),e.orientationZ.linearRampToValueAtTime(Yn.z,i)}else e.setPosition($n.x,$n.y,$n.z),e.setOrientation(Yn.x,Yn.y,Yn.z)}}class gw{constructor(t,e=2048){this.analyser=t.context.createAnalyser(),this.analyser.fftSize=e,this.data=new Uint8Array(this.analyser.frequencyBinCount),t.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let t=0;const e=this.getFrequencyData();for(let i=0;i<e.length;i++)t+=e[i];return t/e.length}}class Tm{constructor(t,e,i){this.binding=t,this.valueSize=i;let n,s,r;switch(e){case"quaternion":n=this._slerp,s=this._slerpAdditive,r=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":n=this._select,s=this._select,r=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:n=this._lerp,s=this._lerpAdditive,r=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=n,this._mixBufferRegionAdditive=s,this._setIdentity=r,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const i=this.buffer,n=this.valueSize,s=t*n+n;let r=this.cumulativeWeight;if(r===0){for(let a=0;a!==n;++a)i[s+a]=i[a];r=e}else{r+=e;const a=e/r;this._mixBufferRegion(i,s,0,a,n)}this.cumulativeWeight=r}accumulateAdditive(t){const e=this.buffer,i=this.valueSize,n=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,n,0,t,i),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,i=this.buffer,n=t*e+e,s=this.cumulativeWeight,r=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){const l=e*this._origIndex;this._mixBufferRegion(i,n,l,1-s,e)}r>0&&this._mixBufferRegionAdditive(i,n,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(i[l]!==i[l+e]){a.setValue(i,n);break}}saveOriginalState(){const t=this.binding,e=this.buffer,i=this.valueSize,n=i*this._origIndex;t.getValue(e,n);for(let s=i,r=n;s!==r;++s)e[s]=e[n+s%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let i=t;i<e;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[e+i]=this.buffer[t+i]}_select(t,e,i,n,s){if(n>=.5)for(let r=0;r!==s;++r)t[e+r]=t[i+r]}_slerp(t,e,i,n){ri.slerpFlat(t,e,t,e,t,i,n)}_slerpAdditive(t,e,i,n,s){const r=this._workIndex*s;ri.multiplyQuaternionsFlat(t,r,t,e,t,i),ri.slerpFlat(t,e,t,e,t,r,n)}_lerp(t,e,i,n,s){const r=1-n;for(let a=0;a!==s;++a){const l=e+a;t[l]=t[l]*r+t[i+a]*n}}_lerpAdditive(t,e,i,n,s){for(let r=0;r!==s;++r){const a=e+r;t[a]=t[a]+t[i+r]*n}}}const Zh="\\[\\]\\.:\\/",yw=new RegExp("["+Zh+"]","g"),jh="[^"+Zh+"]",xw="[^"+Zh.replace("\\.","")+"]",vw=/((?:WC+[\/:])*)/.source.replace("WC",jh),_w=/(WCOD+)?/.source.replace("WCOD",xw),bw=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jh),ww=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jh),Mw=new RegExp("^"+vw+_w+bw+ww+"$"),Sw=["material","materials","bones","map"];class Ew{constructor(t,e,i){const n=i||ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();const i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){const i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}}class ne{constructor(t,e,i){this.path=e,this.parsedPath=i||ne.parseTrackName(e),this.node=ne.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new ne.Composite(t,e,i):new ne(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(yw,"")}static parseTrackName(t){const e=Mw.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){const s=i.nodeName.substring(n+1);Sw.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){const i=function(s){for(let r=0;r<s.length;r++){const a=s[r];if(a.name===e||a.uuid===e)return a;const l=i(a.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,i=e.objectName,n=e.propertyName;let s=e.propertyIndex;if(t||(t=ne.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const r=t[n];if(r===void 0){const c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ne.Composite=Ew;ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ne.prototype.GetterByBindingType=[ne.prototype._getValue_direct,ne.prototype._getValue_array,ne.prototype._getValue_arrayElement,ne.prototype._getValue_toArray];ne.prototype.SetterByBindingTypeAndVersioning=[[ne.prototype._setValue_direct,ne.prototype._setValue_direct_setNeedsUpdate,ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_array,ne.prototype._setValue_array_setNeedsUpdate,ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_arrayElement,ne.prototype._setValue_arrayElement_setNeedsUpdate,ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_fromArray,ne.prototype._setValue_fromArray_setNeedsUpdate,ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Tw{constructor(){this.isAnimationObjectGroup=!0,this.uuid=fi(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;const t={};this._indicesByUUID=t;for(let i=0,n=arguments.length;i!==n;++i)t[arguments[i].uuid]=i;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};const e=this;this.stats={objects:{get total(){return e._objects.length},get inUse(){return this.total-e.nCachedObjects_}},get bindingsPerObject(){return e._bindings.length}}}add(){const t=this._objects,e=this._indicesByUUID,i=this._paths,n=this._parsedPaths,s=this._bindings,r=s.length;let a,l=t.length,c=this.nCachedObjects_;for(let h=0,u=arguments.length;h!==u;++h){const d=arguments[h],f=d.uuid;let p=e[f];if(p===void 0){p=l++,e[f]=p,t.push(d);for(let y=0,m=r;y!==m;++y)s[y].push(new ne(d,i[y],n[y]))}else if(p<c){a=t[p];const y=--c,m=t[y];e[m.uuid]=p,t[p]=m,e[f]=y,t[y]=d;for(let g=0,x=r;g!==x;++g){const v=s[g],_=v[y];let A=v[p];v[p]=_,A===void 0&&(A=new ne(d,i[g],n[g])),v[y]=A}}else t[p]!==a&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){const t=this._objects,e=this._indicesByUUID,i=this._bindings,n=i.length;let s=this.nCachedObjects_;for(let r=0,a=arguments.length;r!==a;++r){const l=arguments[r],c=l.uuid,h=e[c];if(h!==void 0&&h>=s){const u=s++,d=t[u];e[d.uuid]=h,t[h]=d,e[c]=u,t[u]=l;for(let f=0,p=n;f!==p;++f){const y=i[f],m=y[u],g=y[h];y[h]=m,y[u]=g}}}this.nCachedObjects_=s}uncache(){const t=this._objects,e=this._indicesByUUID,i=this._bindings,n=i.length;let s=this.nCachedObjects_,r=t.length;for(let a=0,l=arguments.length;a!==l;++a){const c=arguments[a],h=c.uuid,u=e[h];if(u!==void 0)if(delete e[h],u<s){const d=--s,f=t[d],p=--r,y=t[p];e[f.uuid]=u,t[u]=f,e[y.uuid]=d,t[d]=y,t.pop();for(let m=0,g=n;m!==g;++m){const x=i[m],v=x[d],_=x[p];x[u]=v,x[d]=_,x.pop()}}else{const d=--r,f=t[d];d>0&&(e[f.uuid]=u),t[u]=f,t.pop();for(let p=0,y=n;p!==y;++p){const m=i[p];m[u]=m[d],m.pop()}}}this.nCachedObjects_=s}subscribe_(t,e){const i=this._bindingsIndicesByPath;let n=i[t];const s=this._bindings;if(n!==void 0)return s[n];const r=this._paths,a=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,u=new Array(c);n=s.length,i[t]=n,r.push(t),a.push(e),s.push(u);for(let d=h,f=l.length;d!==f;++d){const p=l[d];u[d]=new ne(p,t,e)}return u}unsubscribe_(t){const e=this._bindingsIndicesByPath,i=e[t];if(i!==void 0){const n=this._paths,s=this._parsedPaths,r=this._bindings,a=r.length-1,l=r[a],c=t[a];e[c]=i,r[i]=l,r.pop(),s[i]=s[a],s.pop(),n[i]=n[a],n.pop()}}}class Am{constructor(t,e,i=null,n=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=i,this.blendMode=n;const s=e.tracks,r=s.length,a=new Array(r),l={endingStart:ns,endingEnd:ns};for(let c=0;c!==r;++c){const h=s[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(r),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=cp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,i){if(t.fadeOut(e),this.fadeIn(e),i){const n=this._clip.duration,s=t._clip.duration,r=s/n,a=n/s;t.warp(1,r,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,i){return t.crossFadeFrom(this,e,i)}stopFading(){const t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,i){const n=this._mixer,s=n.time,r=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=n._lendControlInterpolant(),this._timeScaleInterpolant=a);const l=a.parameterPositions,c=a.sampleValues;return l[0]=s,l[1]=s+i,c[0]=t/r,c[1]=e/r,this}stopWarping(){const t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,i,n){if(!this.enabled){this._updateWeight(t);return}const s=this._startTime;if(s!==null){const l=(t-s)*i;l<0||i===0?e=0:(this._startTime=null,e=i*l)}e*=this._updateTimeScale(t);const r=this._updateTime(e),a=this._updateWeight(t);if(a>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case _h:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(r),c[h].accumulateAdditive(a);break;case Va:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(r),c[h].accumulate(n,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const i=this._weightInterpolant;if(i!==null){const n=i.evaluate(t)[0];e*=n,t>i.parameterPositions[1]&&(this.stopFading(),n===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const i=this._timeScaleInterpolant;if(i!==null){const n=i.evaluate(t)[0];e*=n,t>i.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,i=this.loop;let n=this.time+t,s=this._loopCount;const r=i===hp;if(t===0)return s===-1?n:r&&(s&1)===1?e-n:n;if(i===lp){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(n>=e)n=e;else if(n<0)n=0;else{this.time=n;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=n,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(s===-1&&(t>=0?(s=0,this._setEndings(!0,this.repetitions===0,r)):this._setEndings(this.repetitions===0,!0,r)),n>=e||n<0){const a=Math.floor(n/e);n-=e*a,s+=Math.abs(a);const l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,n=t>0?e:0,this.time=n,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){const c=t<0;this._setEndings(c,!c,r)}else this._setEndings(!1,!1,r);this._loopCount=s,this.time=n,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=n;if(r&&(s&1)===1)return e-n}return n}_setEndings(t,e,i){const n=this._interpolantSettings;i?(n.endingStart=ss,n.endingEnd=ss):(t?n.endingStart=this.zeroSlopeAtStart?ss:ns:n.endingStart=kr,e?n.endingEnd=this.zeroSlopeAtEnd?ss:ns:n.endingEnd=kr)}_scheduleFading(t,e,i){const n=this._mixer,s=n.time;let r=this._weightInterpolant;r===null&&(r=n._lendControlInterpolant(),this._weightInterpolant=r);const a=r.parameterPositions,l=r.sampleValues;return a[0]=s,l[0]=e,a[1]=s+t,l[1]=i,this}}const Aw=new Float32Array(1);class Cw extends gn{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){const i=t._localRoot||this._root,n=t._clip.tracks,s=n.length,r=t._propertyBindings,a=t._interpolants,l=i.uuid,c=this._bindingsByRootAndName;let h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==s;++u){const d=n[u],f=d.name;let p=h[f];if(p!==void 0)++p.referenceCount,r[u]=p;else{if(p=r[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}const y=e&&e._propertyBindings[u].binding.parsedPath;p=new Tm(ne.create(i,f,y),d.ValueTypeName,d.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),r[u]=p}a[u].resultBuffer=p.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){const i=(t._localRoot||this._root).uuid,n=t._clip.uuid,s=this._actionsByClip[n];this._bindAction(t,s&&s.knownActions[0]),this._addInactiveAction(t,n,i)}const e=t._propertyBindings;for(let i=0,n=e.length;i!==n;++i){const s=e[i];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let i=0,n=e.length;i!==n;++i){const s=e[i];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,i){const n=this._actions,s=this._actionsByClip;let r=s[e];if(r===void 0)r={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,s[e]=r;else{const a=r.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=n.length,n.push(t),r.actionByRoot[i]=t}_removeInactiveAction(t){const e=this._actions,i=e[e.length-1],n=t._cacheIndex;i._cacheIndex=n,e[n]=i,e.pop(),t._cacheIndex=null;const s=t._clip.uuid,r=this._actionsByClip,a=r[s],l=a.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;const u=a.actionByRoot,d=(t._localRoot||this._root).uuid;delete u[d],l.length===0&&delete r[s],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let i=0,n=e.length;i!==n;++i){const s=e[i];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(t){const e=this._actions,i=t._cacheIndex,n=this._nActiveActions++,s=e[n];t._cacheIndex=n,e[n]=t,s._cacheIndex=i,e[i]=s}_takeBackAction(t){const e=this._actions,i=t._cacheIndex,n=--this._nActiveActions,s=e[n];t._cacheIndex=n,e[n]=t,s._cacheIndex=i,e[i]=s}_addInactiveBinding(t,e,i){const n=this._bindingsByRootAndName,s=this._bindings;let r=n[e];r===void 0&&(r={},n[e]=r),r[i]=t,t._cacheIndex=s.length,s.push(t)}_removeInactiveBinding(t){const e=this._bindings,i=t.binding,n=i.rootNode.uuid,s=i.path,r=this._bindingsByRootAndName,a=r[n],l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),delete a[s],Object.keys(a).length===0&&delete r[n]}_lendBinding(t){const e=this._bindings,i=t._cacheIndex,n=this._nActiveBindings++,s=e[n];t._cacheIndex=n,e[n]=t,s._cacheIndex=i,e[i]=s}_takeBackBinding(t){const e=this._bindings,i=t._cacheIndex,n=--this._nActiveBindings,s=e[n];t._cacheIndex=n,e[n]=t,s._cacheIndex=i,e[i]=s}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let i=t[e];return i===void 0&&(i=new Gh(new Float32Array(2),new Float32Array(2),1,Aw),i.__cacheIndex=e,t[e]=i),i}_takeBackControlInterpolant(t){const e=this._controlInterpolants,i=t.__cacheIndex,n=--this._nActiveControlInterpolants,s=e[n];t.__cacheIndex=n,e[n]=t,s.__cacheIndex=i,e[i]=s}clipAction(t,e,i){const n=e||this._root,s=n.uuid;let r=typeof t=="string"?Qr.findByName(n,t):t;const a=r!==null?r.uuid:t,l=this._actionsByClip[a];let c=null;if(i===void 0&&(r!==null?i=r.blendMode:i=Va),l!==void 0){const u=l.actionByRoot[s];if(u!==void 0&&u.blendMode===i)return u;c=l.knownActions[0],r===null&&(r=c._clip)}if(r===null)return null;const h=new Am(this,r,e,i);return this._bindAction(h,c),this._addInactiveAction(h,a,s),h}existingAction(t,e){const i=e||this._root,n=i.uuid,s=typeof t=="string"?Qr.findByName(i,t):t,r=s?s.uuid:t,a=this._actionsByClip[r];return a!==void 0&&a.actionByRoot[n]||null}stopAllAction(){const t=this._actions,e=this._nActiveActions;for(let i=e-1;i>=0;--i)t[i].stop();return this}update(t){t*=this.timeScale;const e=this._actions,i=this._nActiveActions,n=this.time+=t,s=Math.sign(t),r=this._accuIndex^=1;for(let c=0;c!==i;++c)e[c]._update(n,t,s,r);const a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(r);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,i=t.uuid,n=this._actionsByClip,s=n[i];if(s!==void 0){const r=s.knownActions;for(let a=0,l=r.length;a!==l;++a){const c=r[a];this._deactivateAction(c);const h=c._cacheIndex,u=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,e[h]=u,e.pop(),this._removeInactiveBindingsForAction(c)}delete n[i]}}uncacheRoot(t){const e=t.uuid,i=this._actionsByClip;for(const r in i){const a=i[r].actionByRoot,l=a[e];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const n=this._bindingsByRootAndName,s=n[e];if(s!==void 0)for(const r in s){const a=s[r];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){const i=this.existingAction(t,e);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}}class Kh{constructor(t){this.value=t}clone(){return new Kh(this.value.clone===void 0?this.value:this.value.clone())}}let Rw=0;class Pw extends gn{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:Rw++}),this.name="",this.usage=Wr,this.uniforms=[]}add(t){return this.uniforms.push(t),this}remove(t){const e=this.uniforms.indexOf(t);return e!==-1&&this.uniforms.splice(e,1),this}setName(t){return this.name=t,this}setUsage(t){return this.usage=t,this}dispose(){return this.dispatchEvent({type:"dispose"}),this}copy(t){this.name=t.name,this.usage=t.usage;const e=t.uniforms;this.uniforms.length=0;for(let i=0,n=e.length;i<n;i++){const s=Array.isArray(e[i])?e[i]:[e[i]];for(let r=0;r<s.length;r++)this.uniforms.push(s[r].clone())}return this}clone(){return new this.constructor().copy(this)}}class Iw extends ja{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){const e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){const e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}}class Lw{constructor(t,e,i,n,s){this.isGLBufferAttribute=!0,this.name="",this.buffer=t,this.type=e,this.itemSize=i,this.elementSize=n,this.count=s,this.version=0}set needsUpdate(t){t===!0&&this.version++}setBuffer(t){return this.buffer=t,this}setType(t,e){return this.type=t,this.elementSize=e,this}setItemSize(t){return this.itemSize=t,this}setCount(t){return this.count=t,this}}const Uu=new Ut;class Cm{constructor(t,e,i=0,n=1/0){this.ray=new tr(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new Wa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Uu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Uu),this}intersectObject(t,e=!0,i=[]){return nh(t,this,i,e),i.sort(Ou),i}intersectObjects(t,e=!0,i=[]){for(let n=0,s=t.length;n<s;n++)nh(t[n],this,i,e);return i.sort(Ou),i}}function Ou(o,t){return o.distance-t.distance}function nh(o,t,e,i){let n=!0;if(o.layers.test(t.layers)&&o.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){const s=o.children;for(let r=0,a=s.length;r<a;r++)nh(s[r],t,e,!0)}}class Nw{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(be(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Dw{constructor(t=1,e=0,i=0){return this.radius=t,this.theta=e,this.y=i,this}set(t,e,i){return this.radius=t,this.theta=e,this.y=i,this}copy(t){return this.radius=t.radius,this.theta=t.theta,this.y=t.y,this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+i*i),this.theta=Math.atan2(t,i),this.y=e,this}clone(){return new this.constructor().copy(this)}}const Bu=new j;class Uw{constructor(t=new j(1/0,1/0),e=new j(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Bu.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y)}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bu).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Fu=new R,ra=new R;class Ow{constructor(t=new R,e=new R){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Fu.subVectors(t,this.start),ra.subVectors(this.end,this.start);const i=ra.dot(ra);let s=ra.dot(Fu)/i;return e&&(s=be(s,0,1)),s}closestPointToPoint(t,e,i){const n=this.closestPointToPointParameter(t,e);return this.delta(i).multiplyScalar(n).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}const zu=new R;class Bw extends ee{constructor(t,e){super(),this.light=t,this.matrixAutoUpdate=!1,this.color=e,this.type="SpotLightHelper";const i=new kt,n=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let r=0,a=1,l=32;r<l;r++,a++){const c=r/l*Math.PI*2,h=a/l*Math.PI*2;n.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}i.setAttribute("position",new Rt(n,3));const s=new $e({fog:!1,toneMapped:!1});this.cone=new Gi(i,s),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorld.copy(this.light.matrixWorld);const t=this.light.distance?this.light.distance:1e3,e=t*Math.tan(this.light.angle);this.cone.scale.set(e,e,t),zu.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(zu),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}}const En=new R,oa=new Ut,ic=new Ut;class Fw extends Gi{constructor(t){const e=Rm(t),i=new kt,n=[],s=[],r=new pt(0,0,1),a=new pt(0,1,0);for(let c=0;c<e.length;c++){const h=e[c];h.parent&&h.parent.isBone&&(n.push(0,0,0),n.push(0,0,0),s.push(r.r,r.g,r.b),s.push(a.r,a.g,a.b))}i.setAttribute("position",new Rt(n,3)),i.setAttribute("color",new Rt(s,3));const l=new $e({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(i,l),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=t,this.bones=e,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1}updateMatrixWorld(t){const e=this.bones,i=this.geometry,n=i.getAttribute("position");ic.copy(this.root.matrixWorld).invert();for(let s=0,r=0;s<e.length;s++){const a=e[s];a.parent&&a.parent.isBone&&(oa.multiplyMatrices(ic,a.matrixWorld),En.setFromMatrixPosition(oa),n.setXYZ(r,En.x,En.y,En.z),oa.multiplyMatrices(ic,a.parent.matrixWorld),En.setFromMatrixPosition(oa),n.setXYZ(r+1,En.x,En.y,En.z),r+=2)}i.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(t)}dispose(){this.geometry.dispose(),this.material.dispose()}}function Rm(o){const t=[];o.isBone===!0&&t.push(o);for(let e=0;e<o.children.length;e++)t.push.apply(t,Rm(o.children[e]));return t}class zw extends Ct{constructor(t,e,i){const n=new Nn(e,4,2),s=new ge({wireframe:!0,fog:!1,toneMapped:!1});super(n,s),this.light=t,this.color=i,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}}const kw=new R,ku=new pt,Vu=new pt;class Vw extends ee{constructor(t,e,i){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=i,this.type="HemisphereLightHelper";const n=new nr(e);n.rotateY(Math.PI*.5),this.material=new ge({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);const s=n.getAttribute("position"),r=new Float32Array(s.count*3);n.setAttribute("color",new ie(r,3)),this.add(new Ct(n,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){const t=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{const e=t.geometry.getAttribute("color");ku.copy(this.light.color),Vu.copy(this.light.groundColor);for(let i=0,n=e.count;i<n;i++){const s=i<n/2?ku:Vu;e.setXYZ(i,s.r,s.g,s.b)}e.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),t.lookAt(kw.setFromMatrixPosition(this.light.matrixWorld).negate())}}class Pm extends Gi{constructor(t=10,e=10,i=4473924,n=8947848){i=new pt(i),n=new pt(n);const s=e/2,r=t/e,a=t/2,l=[],c=[];for(let d=0,f=0,p=-a;d<=e;d++,p+=r){l.push(-a,0,p,a,0,p),l.push(p,0,-a,p,0,a);const y=d===s?i:n;y.toArray(c,f),f+=3,y.toArray(c,f),f+=3,y.toArray(c,f),f+=3,y.toArray(c,f),f+=3}const h=new kt;h.setAttribute("position",new Rt(l,3)),h.setAttribute("color",new Rt(c,3));const u=new $e({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class Gw extends Gi{constructor(t=10,e=16,i=8,n=64,s=4473924,r=8947848){s=new pt(s),r=new pt(r);const a=[],l=[];if(e>1)for(let u=0;u<e;u++){const d=u/e*(Math.PI*2),f=Math.sin(d)*t,p=Math.cos(d)*t;a.push(0,0,0),a.push(f,0,p);const y=u&1?s:r;l.push(y.r,y.g,y.b),l.push(y.r,y.g,y.b)}for(let u=0;u<i;u++){const d=u&1?s:r,f=t-t/i*u;for(let p=0;p<n;p++){let y=p/n*(Math.PI*2),m=Math.sin(y)*f,g=Math.cos(y)*f;a.push(m,0,g),l.push(d.r,d.g,d.b),y=(p+1)/n*(Math.PI*2),m=Math.sin(y)*f,g=Math.cos(y)*f,a.push(m,0,g),l.push(d.r,d.g,d.b)}}const c=new kt;c.setAttribute("position",new Rt(a,3)),c.setAttribute("color",new Rt(l,3));const h=new $e({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}const Gu=new R,aa=new R,Hu=new R;class Hw extends ee{constructor(t,e,i){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=i,this.type="DirectionalLightHelper",e===void 0&&(e=1);let n=new kt;n.setAttribute("position",new Rt([-e,e,0,e,e,0,e,-e,0,-e,-e,0,-e,e,0],3));const s=new $e({fog:!1,toneMapped:!1});this.lightPlane=new fn(n,s),this.add(this.lightPlane),n=new kt,n.setAttribute("position",new Rt([0,0,0,0,0,1],3)),this.targetLine=new fn(n,s),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),Gu.setFromMatrixPosition(this.light.matrixWorld),aa.setFromMatrixPosition(this.light.target.matrixWorld),Hu.subVectors(aa,Gu),this.lightPlane.lookAt(aa),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(aa),this.targetLine.scale.z=Hu.length()}}const la=new R,_e=new qa;class Ww extends Gi{constructor(t){const e=new kt,i=new $e({color:16777215,vertexColors:!0,toneMapped:!1}),n=[],s=[],r={};a("n1","n2"),a("n2","n4"),a("n4","n3"),a("n3","n1"),a("f1","f2"),a("f2","f4"),a("f4","f3"),a("f3","f1"),a("n1","f1"),a("n2","f2"),a("n3","f3"),a("n4","f4"),a("p","n1"),a("p","n2"),a("p","n3"),a("p","n4"),a("u1","u2"),a("u2","u3"),a("u3","u1"),a("c","t"),a("p","c"),a("cn1","cn2"),a("cn3","cn4"),a("cf1","cf2"),a("cf3","cf4");function a(p,y){l(p),l(y)}function l(p){n.push(0,0,0),s.push(0,0,0),r[p]===void 0&&(r[p]=[]),r[p].push(n.length/3-1)}e.setAttribute("position",new Rt(n,3)),e.setAttribute("color",new Rt(s,3)),super(e,i),this.type="CameraHelper",this.camera=t,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=r,this.update();const c=new pt(16755200),h=new pt(16711680),u=new pt(43775),d=new pt(16777215),f=new pt(3355443);this.setColors(c,h,u,d,f)}setColors(t,e,i,n,s){const a=this.geometry.getAttribute("color");a.setXYZ(0,t.r,t.g,t.b),a.setXYZ(1,t.r,t.g,t.b),a.setXYZ(2,t.r,t.g,t.b),a.setXYZ(3,t.r,t.g,t.b),a.setXYZ(4,t.r,t.g,t.b),a.setXYZ(5,t.r,t.g,t.b),a.setXYZ(6,t.r,t.g,t.b),a.setXYZ(7,t.r,t.g,t.b),a.setXYZ(8,t.r,t.g,t.b),a.setXYZ(9,t.r,t.g,t.b),a.setXYZ(10,t.r,t.g,t.b),a.setXYZ(11,t.r,t.g,t.b),a.setXYZ(12,t.r,t.g,t.b),a.setXYZ(13,t.r,t.g,t.b),a.setXYZ(14,t.r,t.g,t.b),a.setXYZ(15,t.r,t.g,t.b),a.setXYZ(16,t.r,t.g,t.b),a.setXYZ(17,t.r,t.g,t.b),a.setXYZ(18,t.r,t.g,t.b),a.setXYZ(19,t.r,t.g,t.b),a.setXYZ(20,t.r,t.g,t.b),a.setXYZ(21,t.r,t.g,t.b),a.setXYZ(22,t.r,t.g,t.b),a.setXYZ(23,t.r,t.g,t.b),a.setXYZ(24,e.r,e.g,e.b),a.setXYZ(25,e.r,e.g,e.b),a.setXYZ(26,e.r,e.g,e.b),a.setXYZ(27,e.r,e.g,e.b),a.setXYZ(28,e.r,e.g,e.b),a.setXYZ(29,e.r,e.g,e.b),a.setXYZ(30,e.r,e.g,e.b),a.setXYZ(31,e.r,e.g,e.b),a.setXYZ(32,i.r,i.g,i.b),a.setXYZ(33,i.r,i.g,i.b),a.setXYZ(34,i.r,i.g,i.b),a.setXYZ(35,i.r,i.g,i.b),a.setXYZ(36,i.r,i.g,i.b),a.setXYZ(37,i.r,i.g,i.b),a.setXYZ(38,n.r,n.g,n.b),a.setXYZ(39,n.r,n.g,n.b),a.setXYZ(40,s.r,s.g,s.b),a.setXYZ(41,s.r,s.g,s.b),a.setXYZ(42,s.r,s.g,s.b),a.setXYZ(43,s.r,s.g,s.b),a.setXYZ(44,s.r,s.g,s.b),a.setXYZ(45,s.r,s.g,s.b),a.setXYZ(46,s.r,s.g,s.b),a.setXYZ(47,s.r,s.g,s.b),a.setXYZ(48,s.r,s.g,s.b),a.setXYZ(49,s.r,s.g,s.b),a.needsUpdate=!0}update(){const t=this.geometry,e=this.pointMap,i=1,n=1;_e.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),Ee("c",e,t,_e,0,0,-1),Ee("t",e,t,_e,0,0,1),Ee("n1",e,t,_e,-i,-n,-1),Ee("n2",e,t,_e,i,-n,-1),Ee("n3",e,t,_e,-i,n,-1),Ee("n4",e,t,_e,i,n,-1),Ee("f1",e,t,_e,-i,-n,1),Ee("f2",e,t,_e,i,-n,1),Ee("f3",e,t,_e,-i,n,1),Ee("f4",e,t,_e,i,n,1),Ee("u1",e,t,_e,i*.7,n*1.1,-1),Ee("u2",e,t,_e,-i*.7,n*1.1,-1),Ee("u3",e,t,_e,0,n*2,-1),Ee("cf1",e,t,_e,-i,0,1),Ee("cf2",e,t,_e,i,0,1),Ee("cf3",e,t,_e,0,-n,1),Ee("cf4",e,t,_e,0,n,1),Ee("cn1",e,t,_e,-i,0,-1),Ee("cn2",e,t,_e,i,0,-1),Ee("cn3",e,t,_e,0,-n,-1),Ee("cn4",e,t,_e,0,n,-1),t.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}}function Ee(o,t,e,i,n,s,r){la.set(n,s,r).unproject(i);const a=t[o];if(a!==void 0){const l=e.getAttribute("position");for(let c=0,h=a.length;c<h;c++)l.setXYZ(a[c],la.x,la.y,la.z)}}const ca=new Qe;class qw extends Gi{constructor(t,e=16776960){const i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),n=new Float32Array(8*3),s=new kt;s.setIndex(new ie(i,1)),s.setAttribute("position",new ie(n,3)),super(s,new $e({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(t){if(t!==void 0&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),this.object!==void 0&&ca.setFromObject(this.object),ca.isEmpty())return;const e=ca.min,i=ca.max,n=this.geometry.attributes.position,s=n.array;s[0]=i.x,s[1]=i.y,s[2]=i.z,s[3]=e.x,s[4]=i.y,s[5]=i.z,s[6]=e.x,s[7]=e.y,s[8]=i.z,s[9]=i.x,s[10]=e.y,s[11]=i.z,s[12]=i.x,s[13]=i.y,s[14]=e.z,s[15]=e.x,s[16]=i.y,s[17]=e.z,s[18]=e.x,s[19]=e.y,s[20]=e.z,s[21]=i.x,s[22]=e.y,s[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class Xw extends Gi{constructor(t,e=16776960){const i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),n=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],s=new kt;s.setIndex(new ie(i,1)),s.setAttribute("position",new Rt(n,3)),super(s,new $e({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){const e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){this.geometry.dispose(),this.material.dispose()}}class $w extends fn{constructor(t,e=1,i=16776960){const n=i,s=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],r=new kt;r.setAttribute("position",new Rt(s,3)),r.computeBoundingSphere(),super(r,new $e({color:n,toneMapped:!1})),this.type="PlaneHelper",this.plane=t,this.size=e;const a=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new kt;l.setAttribute("position",new Rt(a,3)),l.computeBoundingSphere(),this.add(new Ct(l,new ge({color:n,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(t){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(t)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}}const Wu=new R;let ha,nc;class Yw extends ee{constructor(t=new R(0,0,1),e=new R(0,0,0),i=1,n=16776960,s=i*.2,r=s*.2){super(),this.type="ArrowHelper",ha===void 0&&(ha=new kt,ha.setAttribute("position",new Rt([0,0,0,0,1,0],3)),nc=new Ti(0,.5,1,5,1),nc.translate(0,-.5,0)),this.position.copy(e),this.line=new fn(ha,new $e({color:n,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Ct(nc,new ge({color:n,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(i,s,r)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{Wu.set(t.z,0,-t.x).normalize();const e=Math.acos(t.y);this.quaternion.setFromAxisAngle(Wu,e)}}setLength(t,e=t*.2,i=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(i,e,i),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}}class Zw extends Gi{constructor(t=1){const e=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],i=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],n=new kt;n.setAttribute("position",new Rt(e,3)),n.setAttribute("color",new Rt(i,3));const s=new $e({vertexColors:!0,toneMapped:!1});super(n,s),this.type="AxesHelper"}setColors(t,e,i){const n=new pt,s=this.geometry.attributes.color.array;return n.set(t),n.toArray(s,0),n.toArray(s,3),n.set(e),n.toArray(s,6),n.toArray(s,9),n.set(i),n.toArray(s,12),n.toArray(s,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class jw{constructor(){this.type="ShapePath",this.color=new pt,this.subPaths=[],this.currentPath=null}moveTo(t,e){return this.currentPath=new $r,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,i,n){return this.currentPath.quadraticCurveTo(t,e,i,n),this}bezierCurveTo(t,e,i,n,s,r){return this.currentPath.bezierCurveTo(t,e,i,n,s,r),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(t){function e(g){const x=[];for(let v=0,_=g.length;v<_;v++){const A=g[v],w=new Cn;w.curves=A.curves,x.push(w)}return x}function i(g,x){const v=x.length;let _=!1;for(let A=v-1,w=0;w<v;A=w++){let T=x[A],P=x[w],M=P.x-T.x,b=P.y-T.y;if(Math.abs(b)>Number.EPSILON){if(b<0&&(T=x[w],M=-M,P=x[A],b=-b),g.y<T.y||g.y>P.y)continue;if(g.y===T.y){if(g.x===T.x)return!0}else{const I=b*(g.x-T.x)-M*(g.y-T.y);if(I===0)return!0;if(I<0)continue;_=!_}}else{if(g.y!==T.y)continue;if(P.x<=g.x&&g.x<=T.x||T.x<=g.x&&g.x<=P.x)return!0}}return _}const n=ki.isClockWise,s=this.subPaths;if(s.length===0)return[];let r,a,l;const c=[];if(s.length===1)return a=s[0],l=new Cn,l.curves=a.curves,c.push(l),c;let h=!n(s[0].getPoints());h=t?!h:h;const u=[],d=[];let f=[],p=0,y;d[p]=void 0,f[p]=[];for(let g=0,x=s.length;g<x;g++)a=s[g],y=a.getPoints(),r=n(y),r=t?!r:r,r?(!h&&d[p]&&p++,d[p]={s:new Cn,p:y},d[p].s.curves=a.curves,h&&p++,f[p]=[]):f[p].push({h:a,p:y[0]});if(!d[0])return e(s);if(d.length>1){let g=!1,x=0;for(let v=0,_=d.length;v<_;v++)u[v]=[];for(let v=0,_=d.length;v<_;v++){const A=f[v];for(let w=0;w<A.length;w++){const T=A[w];let P=!0;for(let M=0;M<d.length;M++)i(T.p,d[M].p)&&(v!==M&&x++,P?(P=!1,u[M].push(T)):g=!0);P&&u[v].push(T)}}x>0&&g===!1&&(f=u)}let m;for(let g=0,x=d.length;g<x;g++){l=d[g].s,c.push(l),m=f[g];for(let v=0,_=m.length;v<_;v++)l.holes.push(m[v].h)}return c}}class Kw extends Ci{constructor(t=1,e=1,i=1,n={}){console.warn('THREE.WebGLMultipleRenderTargets has been deprecated and will be removed in r172. Use THREE.WebGLRenderTarget and set the "count" parameter to enable MRT.'),super(t,e,{...n,count:i}),this.isWebGLMultipleRenderTargets=!0}get texture(){return this.textures}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:za}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=za);const Jw=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:dh,AddEquation:An,AddOperation:qf,AdditiveAnimationBlendMode:_h,AdditiveBlending:hs,AgXToneMapping:jf,AlphaFormat:ip,AlwaysCompare:_p,AlwaysDepth:Ff,AlwaysStencilFunc:Yc,AmbientLight:$h,AnimationAction:Am,AnimationClip:Qr,AnimationLoader:Qb,AnimationMixer:Cw,AnimationObjectGroup:Tw,AnimationUtils:Zb,ArcCurve:Xp,ArrayCamera:Fp,ArrowHelper:Yw,AttachedBindMode:bc,Audio:Em,AudioAnalyser:gw,AudioContext:Yh,AudioListener:fw,AudioLoader:hw,AxesHelper:Zw,BackSide:Je,BasicDepthPacking:dp,BasicShadowMap:rg,BatchedMesh:Hp,Bone:Nh,BooleanKeyframeTrack:gs,Box2:Uw,Box3:Qe,Box3Helper:Xw,BoxGeometry:fe,BoxHelper:qw,BufferAttribute:ie,BufferGeometry:kt,BufferGeometryLoader:Mm,ByteType:Qf,Cache:rn,Camera:qa,CameraHelper:Ww,CanvasTexture:qp,CapsuleGeometry:el,CatmullRomCurve3:$p,CineonToneMapping:Yf,CircleGeometry:lo,ClampToEdgeWrapping:vi,Clock:Sm,Color:pt,ColorKeyframeTrack:Hh,ColorManagement:oe,CompressedArrayTexture:xb,CompressedCubeTexture:vb,CompressedTexture:Qa,CompressedTextureLoader:tw,ConeGeometry:co,ConstantAlphaFactor:Uf,ConstantColorFactor:Nf,CubeCamera:Rp,CubeReflectionMapping:dn,CubeRefractionMapping:Pn,CubeTexture:so,CubeTextureLoader:ew,CubeUVReflectionMapping:Qs,CubicBezierCurve:Oh,CubicBezierCurve3:Yp,CubicInterpolant:fm,CullFaceBack:xc,CullFaceFront:xf,CullFaceFrontBack:sg,CullFaceNone:yf,Curve:Ri,CurvePath:jp,CustomBlending:vf,CustomToneMapping:Zf,CylinderGeometry:Ti,Cylindrical:Dw,Data3DTexture:Sh,DataArrayTexture:Ha,DataTexture:ln,DataTextureLoader:iw,DataUtils:p0,DecrementStencilOp:gg,DecrementWrapStencilOp:xg,DefaultLoadingManager:gm,DepthFormat:ls,DepthStencilFormat:fs,DepthTexture:Ch,DetachedBindMode:Jf,DirectionalLight:xm,DirectionalLightHelper:Hw,DiscreteInterpolant:pm,DisplayP3ColorSpace:Ga,DodecahedronGeometry:il,DoubleSide:Ce,DstAlphaFactor:Cf,DstColorFactor:Pf,DynamicCopyUsage:Lg,DynamicDrawUsage:bp,DynamicReadUsage:Rg,EdgesGeometry:Kp,EllipseCurve:tl,EqualCompare:gp,EqualDepth:kf,EqualStencilFunc:wg,EquirectangularReflectionMapping:Dr,EquirectangularRefractionMapping:Ur,Euler:qe,EventDispatcher:gn,ExtrudeGeometry:ho,FileLoader:pn,Float16BufferAttribute:_0,Float32BufferAttribute:Rt,FloatType:ui,Fog:Za,FogExp2:Ya,FramebufferTexture:yb,FrontSide:hn,Frustum:ro,GLBufferAttribute:Lw,GLSL1:Dg,GLSL3:Zc,GreaterCompare:yp,GreaterDepth:Gf,GreaterEqualCompare:vp,GreaterEqualDepth:Vf,GreaterEqualStencilFunc:Tg,GreaterStencilFunc:Sg,GridHelper:Pm,Group:Fe,HalfFloatType:io,HemisphereLight:qh,HemisphereLightHelper:Vw,IcosahedronGeometry:sl,ImageBitmapLoader:cw,ImageLoader:to,ImageUtils:Sp,IncrementStencilOp:mg,IncrementWrapStencilOp:yg,InstancedBufferAttribute:Js,InstancedBufferGeometry:wm,InstancedInterleavedBuffer:Iw,InstancedMesh:Dh,Int16BufferAttribute:x0,Int32BufferAttribute:v0,Int8BufferAttribute:m0,IntType:fh,InterleavedBuffer:ja,InterleavedBufferAttribute:ps,Interpolant:uo,InterpolateDiscrete:zr,InterpolateLinear:Da,InterpolateSmooth:Sa,InvertStencilOp:vg,KeepStencilOp:Qn,KeyframeTrack:Pi,LOD:Vp,LatheGeometry:ao,Layers:Wa,LessCompare:mp,LessDepth:zf,LessEqualCompare:bh,LessEqualDepth:Nr,LessEqualStencilFunc:Mg,LessStencilFunc:bg,Light:Dn,LightProbe:bm,Line:fn,Line3:Ow,LineBasicMaterial:$e,LineCurve:Bh,LineCurve3:Zp,LineDashedMaterial:hm,LineLoop:Wp,LineSegments:Gi,LinearDisplayP3ColorSpace:no,LinearFilter:Pe,LinearInterpolant:Gh,LinearMipMapLinearFilter:cg,LinearMipMapNearestFilter:lg,LinearMipmapLinearFilter:Fi,LinearMipmapNearestFilter:Ar,LinearSRGBColorSpace:mn,LinearToneMapping:Xf,LinearTransfer:Vr,Loader:oi,LoaderUtils:ih,LoadingManager:Wh,LoopOnce:lp,LoopPingPong:hp,LoopRepeat:cp,LuminanceAlphaFormat:rp,LuminanceFormat:sp,MOUSE:ig,Material:Xe,MaterialLoader:hl,MathUtils:Kg,Matrix3:Wt,Matrix4:Ut,MaxEquation:Mf,Mesh:Ct,MeshBasicMaterial:ge,MeshDepthMaterial:Rh,MeshDistanceMaterial:Ph,MeshLambertMaterial:lm,MeshMatcapMaterial:cm,MeshNormalMaterial:am,MeshPhongMaterial:rm,MeshPhysicalMaterial:sm,MeshStandardMaterial:me,MeshToonMaterial:om,MinEquation:wf,MirroredRepeatWrapping:Br,MixOperation:Wf,MultiplyBlending:_c,MultiplyOperation:eo,NearestFilter:ke,NearestMipMapLinearFilter:ag,NearestMipMapNearestFilter:og,NearestMipmapLinearFilter:Hs,NearestMipmapNearestFilter:uh,NeutralToneMapping:Kf,NeverCompare:pp,NeverDepth:Bf,NeverStencilFunc:_g,NoBlending:on,NoColorSpace:nn,NoToneMapping:an,NormalAnimationBlendMode:Va,NormalBlending:as,NotEqualCompare:xp,NotEqualDepth:Hf,NotEqualStencilFunc:Eg,NumberKeyframeTrack:Kr,Object3D:ee,ObjectLoader:aw,ObjectSpaceNormalMap:fp,OctahedronGeometry:nr,OneFactor:Ef,OneMinusConstantAlphaFactor:Of,OneMinusConstantColorFactor:Df,OneMinusDstAlphaFactor:Rf,OneMinusDstColorFactor:If,OneMinusSrcAlphaFactor:Na,OneMinusSrcColorFactor:Af,OrthographicCamera:Xa,P3Primaries:Hr,PCFShadowMap:ch,PCFSoftShadowMap:hh,PMREMGenerator:jc,Path:$r,PerspectiveCamera:ze,Plane:tn,PlaneGeometry:pi,PlaneHelper:$w,PointLight:Ys,PointLightHelper:zw,Points:oo,PointsMaterial:ir,PolarGridHelper:Gw,PolyhedronGeometry:Ln,PositionalAudio:mw,PropertyBinding:ne,PropertyMixer:Tm,QuadraticBezierCurve:Fh,QuadraticBezierCurve3:zh,Quaternion:ri,QuaternionKeyframeTrack:fo,QuaternionLinearInterpolant:mm,RED_GREEN_RGTC2_Format:Xc,RED_RGTC1_Format:ap,REVISION:za,RGBADepthPacking:up,RGBAFormat:si,RGBAIntegerFormat:vh,RGBA_ASTC_10x10_Format:kc,RGBA_ASTC_10x5_Format:Bc,RGBA_ASTC_10x6_Format:Fc,RGBA_ASTC_10x8_Format:zc,RGBA_ASTC_12x10_Format:Vc,RGBA_ASTC_12x12_Format:Gc,RGBA_ASTC_4x4_Format:Rc,RGBA_ASTC_5x4_Format:Pc,RGBA_ASTC_5x5_Format:Ic,RGBA_ASTC_6x5_Format:Lc,RGBA_ASTC_6x6_Format:Nc,RGBA_ASTC_8x5_Format:Dc,RGBA_ASTC_8x6_Format:Uc,RGBA_ASTC_8x8_Format:Oc,RGBA_BPTC_Format:Ma,RGBA_ETC2_EAC_Format:Cc,RGBA_PVRTC_2BPPV1_Format:Ec,RGBA_PVRTC_4BPPV1_Format:Sc,RGBA_S3TC_DXT1_Format:_a,RGBA_S3TC_DXT3_Format:ba,RGBA_S3TC_DXT5_Format:wa,RGBFormat:np,RGB_BPTC_SIGNED_Format:Hc,RGB_BPTC_UNSIGNED_Format:Wc,RGB_ETC1_Format:Tc,RGB_ETC2_Format:Ac,RGB_PVRTC_2BPPV1_Format:Mc,RGB_PVRTC_4BPPV1_Format:wc,RGB_S3TC_DXT1_Format:va,RGFormat:op,RGIntegerFormat:xh,RawShaderMaterial:nm,Ray:tr,Raycaster:Cm,Rec709Primaries:Gr,RectAreaLight:vm,RedFormat:gh,RedIntegerFormat:yh,ReinhardToneMapping:$f,RenderTarget:Ep,RepeatWrapping:Or,ReplaceStencilOp:pg,ReverseSubtractEquation:bf,RingGeometry:rl,SIGNED_RED_GREEN_RGTC2_Format:$c,SIGNED_RED_RGTC1_Format:qc,SRGBColorSpace:hi,SRGBTransfer:ue,Scene:Ih,ShaderChunk:Yt,ShaderLib:Ei,ShaderMaterial:ti,ShadowMaterial:im,Shape:Cn,ShapeGeometry:ol,ShapePath:jw,ShapeUtils:ki,ShortType:tp,Skeleton:Ja,SkeletonHelper:Fw,SkinnedMesh:Gp,Source:rs,Sphere:We,SphereGeometry:Nn,Spherical:Nw,SphericalHarmonics3:_m,SplineCurve:kh,SpotLight:ym,SpotLightHelper:Bw,Sprite:Lh,SpriteMaterial:Ka,SrcAlphaFactor:La,SrcAlphaSaturateFactor:Lf,SrcColorFactor:Tf,StaticCopyUsage:Ig,StaticDrawUsage:Wr,StaticReadUsage:Cg,StereoCamera:dw,StreamCopyUsage:Ng,StreamDrawUsage:Ag,StreamReadUsage:Pg,StringKeyframeTrack:ys,SubtractEquation:_f,SubtractiveBlending:vc,TOUCH:ng,TangentSpaceNormalMap:In,TetrahedronGeometry:al,Texture:we,TextureLoader:nw,TorusGeometry:cn,TorusKnotGeometry:ll,Triangle:di,TriangleFanDrawMode:ug,TriangleStripDrawMode:dg,TrianglesDrawMode:hg,TubeGeometry:cl,UVMapping:ka,Uint16BufferAttribute:Eh,Uint32BufferAttribute:Th,Uint8BufferAttribute:g0,Uint8ClampedBufferAttribute:y0,Uniform:Kh,UniformsGroup:Pw,UniformsLib:gt,UniformsUtils:Cp,UnsignedByteType:un,UnsignedInt248Type:us,UnsignedInt5999Type:ep,UnsignedIntType:ds,UnsignedShort4444Type:ph,UnsignedShort5551Type:mh,UnsignedShortType:Fr,VSMShadowMap:Bi,Vector2:j,Vector3:R,Vector4:ce,VectorKeyframeTrack:Jr,VideoTexture:gb,WebGL3DRenderTarget:s0,WebGLArrayRenderTarget:n0,WebGLCoordinateSystem:zi,WebGLCubeRenderTarget:Pp,WebGLMultipleRenderTargets:Kw,WebGLRenderTarget:Ci,WebGLRenderer:zp,WebGLUtils:Bp,WebGPUCoordinateSystem:qr,WireframeGeometry:em,WrapAroundEnding:kr,ZeroCurvatureEnding:ns,ZeroFactor:Sf,ZeroSlopeEnding:ss,ZeroStencilOp:fg,createCanvasElement:Mp},Symbol.toStringTag,{value:"Module"}));class Ai{constructor(t){t===void 0&&(t=[0,0,0,0,0,0,0,0,0]),this.elements=t}identity(){const t=this.elements;t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1}setZero(){const t=this.elements;t[0]=0,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=0,t[6]=0,t[7]=0,t[8]=0}setTrace(t){const e=this.elements;e[0]=t.x,e[4]=t.y,e[8]=t.z}getTrace(t){t===void 0&&(t=new S);const e=this.elements;return t.x=e[0],t.y=e[4],t.z=e[8],t}vmult(t,e){e===void 0&&(e=new S);const i=this.elements,n=t.x,s=t.y,r=t.z;return e.x=i[0]*n+i[1]*s+i[2]*r,e.y=i[3]*n+i[4]*s+i[5]*r,e.z=i[6]*n+i[7]*s+i[8]*r,e}smult(t){for(let e=0;e<this.elements.length;e++)this.elements[e]*=t}mmult(t,e){e===void 0&&(e=new Ai);const i=this.elements,n=t.elements,s=e.elements,r=i[0],a=i[1],l=i[2],c=i[3],h=i[4],u=i[5],d=i[6],f=i[7],p=i[8],y=n[0],m=n[1],g=n[2],x=n[3],v=n[4],_=n[5],A=n[6],w=n[7],T=n[8];return s[0]=r*y+a*x+l*A,s[1]=r*m+a*v+l*w,s[2]=r*g+a*_+l*T,s[3]=c*y+h*x+u*A,s[4]=c*m+h*v+u*w,s[5]=c*g+h*_+u*T,s[6]=d*y+f*x+p*A,s[7]=d*m+f*v+p*w,s[8]=d*g+f*_+p*T,e}scale(t,e){e===void 0&&(e=new Ai);const i=this.elements,n=e.elements;for(let s=0;s!==3;s++)n[3*s+0]=t.x*i[3*s+0],n[3*s+1]=t.y*i[3*s+1],n[3*s+2]=t.z*i[3*s+2];return e}solve(t,e){e===void 0&&(e=new S);const i=3,n=4,s=[];let r,a;for(r=0;r<i*n;r++)s.push(0);for(r=0;r<3;r++)for(a=0;a<3;a++)s[r+n*a]=this.elements[r+3*a];s[3+4*0]=t.x,s[3+4*1]=t.y,s[3+4*2]=t.z;let l=3;const c=l;let h;const u=4;let d;do{if(r=c-l,s[r+n*r]===0){for(a=r+1;a<c;a++)if(s[r+n*a]!==0){h=u;do d=u-h,s[d+n*r]+=s[d+n*a];while(--h);break}}if(s[r+n*r]!==0)for(a=r+1;a<c;a++){const f=s[r+n*a]/s[r+n*r];h=u;do d=u-h,s[d+n*a]=d<=r?0:s[d+n*a]-s[d+n*r]*f;while(--h)}}while(--l);if(e.z=s[2*n+3]/s[2*n+2],e.y=(s[1*n+3]-s[1*n+2]*e.z)/s[1*n+1],e.x=(s[0*n+3]-s[0*n+2]*e.z-s[0*n+1]*e.y)/s[0*n+0],isNaN(e.x)||isNaN(e.y)||isNaN(e.z)||e.x===1/0||e.y===1/0||e.z===1/0)throw`Could not solve equation! Got x=[${e.toString()}], b=[${t.toString()}], A=[${this.toString()}]`;return e}e(t,e,i){if(i===void 0)return this.elements[e+3*t];this.elements[e+3*t]=i}copy(t){for(let e=0;e<t.elements.length;e++)this.elements[e]=t.elements[e];return this}toString(){let t="";const e=",";for(let i=0;i<9;i++)t+=this.elements[i]+e;return t}reverse(t){t===void 0&&(t=new Ai);const e=3,i=6,n=Qw;let s,r;for(s=0;s<3;s++)for(r=0;r<3;r++)n[s+i*r]=this.elements[s+3*r];n[3+6*0]=1,n[3+6*1]=0,n[3+6*2]=0,n[4+6*0]=0,n[4+6*1]=1,n[4+6*2]=0,n[5+6*0]=0,n[5+6*1]=0,n[5+6*2]=1;let a=3;const l=a;let c;const h=i;let u;do{if(s=l-a,n[s+i*s]===0){for(r=s+1;r<l;r++)if(n[s+i*r]!==0){c=h;do u=h-c,n[u+i*s]+=n[u+i*r];while(--c);break}}if(n[s+i*s]!==0)for(r=s+1;r<l;r++){const d=n[s+i*r]/n[s+i*s];c=h;do u=h-c,n[u+i*r]=u<=s?0:n[u+i*r]-n[u+i*s]*d;while(--c)}}while(--a);s=2;do{r=s-1;do{const d=n[s+i*r]/n[s+i*s];c=i;do u=i-c,n[u+i*r]=n[u+i*r]-n[u+i*s]*d;while(--c)}while(r--)}while(--s);s=2;do{const d=1/n[s+i*s];c=i;do u=i-c,n[u+i*s]=n[u+i*s]*d;while(--c)}while(s--);s=2;do{r=2;do{if(u=n[e+r+i*s],isNaN(u)||u===1/0)throw`Could not reverse! A=[${this.toString()}]`;t.e(s,r,u)}while(r--)}while(s--);return t}setRotationFromQuaternion(t){const e=t.x,i=t.y,n=t.z,s=t.w,r=e+e,a=i+i,l=n+n,c=e*r,h=e*a,u=e*l,d=i*a,f=i*l,p=n*l,y=s*r,m=s*a,g=s*l,x=this.elements;return x[3*0+0]=1-(d+p),x[3*0+1]=h-g,x[3*0+2]=u+m,x[3*1+0]=h+g,x[3*1+1]=1-(c+p),x[3*1+2]=f-y,x[3*2+0]=u-m,x[3*2+1]=f+y,x[3*2+2]=1-(c+d),this}transpose(t){t===void 0&&(t=new Ai);const e=this.elements,i=t.elements;let n;return i[0]=e[0],i[4]=e[4],i[8]=e[8],n=e[1],i[1]=e[3],i[3]=n,n=e[2],i[2]=e[6],i[6]=n,n=e[5],i[5]=e[7],i[7]=n,t}}const Qw=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];class S{constructor(t,e,i){t===void 0&&(t=0),e===void 0&&(e=0),i===void 0&&(i=0),this.x=t,this.y=e,this.z=i}cross(t,e){e===void 0&&(e=new S);const i=t.x,n=t.y,s=t.z,r=this.x,a=this.y,l=this.z;return e.x=a*s-l*n,e.y=l*i-r*s,e.z=r*n-a*i,e}set(t,e,i){return this.x=t,this.y=e,this.z=i,this}setZero(){this.x=this.y=this.z=0}vadd(t,e){if(e)e.x=t.x+this.x,e.y=t.y+this.y,e.z=t.z+this.z;else return new S(this.x+t.x,this.y+t.y,this.z+t.z)}vsub(t,e){if(e)e.x=this.x-t.x,e.y=this.y-t.y,e.z=this.z-t.z;else return new S(this.x-t.x,this.y-t.y,this.z-t.z)}crossmat(){return new Ai([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){const t=this.x,e=this.y,i=this.z,n=Math.sqrt(t*t+e*e+i*i);if(n>0){const s=1/n;this.x*=s,this.y*=s,this.z*=s}else this.x=0,this.y=0,this.z=0;return n}unit(t){t===void 0&&(t=new S);const e=this.x,i=this.y,n=this.z;let s=Math.sqrt(e*e+i*i+n*n);return s>0?(s=1/s,t.x=e*s,t.y=i*s,t.z=n*s):(t.x=1,t.y=0,t.z=0),t}length(){const t=this.x,e=this.y,i=this.z;return Math.sqrt(t*t+e*e+i*i)}lengthSquared(){return this.dot(this)}distanceTo(t){const e=this.x,i=this.y,n=this.z,s=t.x,r=t.y,a=t.z;return Math.sqrt((s-e)*(s-e)+(r-i)*(r-i)+(a-n)*(a-n))}distanceSquared(t){const e=this.x,i=this.y,n=this.z,s=t.x,r=t.y,a=t.z;return(s-e)*(s-e)+(r-i)*(r-i)+(a-n)*(a-n)}scale(t,e){e===void 0&&(e=new S);const i=this.x,n=this.y,s=this.z;return e.x=t*i,e.y=t*n,e.z=t*s,e}vmul(t,e){return e===void 0&&(e=new S),e.x=t.x*this.x,e.y=t.y*this.y,e.z=t.z*this.z,e}addScaledVector(t,e,i){return i===void 0&&(i=new S),i.x=this.x+t*e.x,i.y=this.y+t*e.y,i.z=this.z+t*e.z,i}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(t){return t===void 0&&(t=new S),t.x=-this.x,t.y=-this.y,t.z=-this.z,t}tangents(t,e){const i=this.length();if(i>0){const n=tM,s=1/i;n.set(this.x*s,this.y*s,this.z*s);const r=eM;Math.abs(n.x)<.9?(r.set(1,0,0),n.cross(r,t)):(r.set(0,1,0),n.cross(r,t)),n.cross(t,e)}else t.set(1,0,0),e.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}lerp(t,e,i){const n=this.x,s=this.y,r=this.z;i.x=n+(t.x-n)*e,i.y=s+(t.y-s)*e,i.z=r+(t.z-r)*e}almostEquals(t,e){return e===void 0&&(e=1e-6),!(Math.abs(this.x-t.x)>e||Math.abs(this.y-t.y)>e||Math.abs(this.z-t.z)>e)}almostZero(t){return t===void 0&&(t=1e-6),!(Math.abs(this.x)>t||Math.abs(this.y)>t||Math.abs(this.z)>t)}isAntiparallelTo(t,e){return this.negate(qu),qu.almostEquals(t,e)}clone(){return new S(this.x,this.y,this.z)}}S.ZERO=new S(0,0,0);S.UNIT_X=new S(1,0,0);S.UNIT_Y=new S(0,1,0);S.UNIT_Z=new S(0,0,1);const tM=new S,eM=new S,qu=new S;class mi{constructor(t){t===void 0&&(t={}),this.lowerBound=new S,this.upperBound=new S,t.lowerBound&&this.lowerBound.copy(t.lowerBound),t.upperBound&&this.upperBound.copy(t.upperBound)}setFromPoints(t,e,i,n){const s=this.lowerBound,r=this.upperBound,a=i;s.copy(t[0]),a&&a.vmult(s,s),r.copy(s);for(let l=1;l<t.length;l++){let c=t[l];a&&(a.vmult(c,Xu),c=Xu),c.x>r.x&&(r.x=c.x),c.x<s.x&&(s.x=c.x),c.y>r.y&&(r.y=c.y),c.y<s.y&&(s.y=c.y),c.z>r.z&&(r.z=c.z),c.z<s.z&&(s.z=c.z)}return e&&(e.vadd(s,s),e.vadd(r,r)),n&&(s.x-=n,s.y-=n,s.z-=n,r.x+=n,r.y+=n,r.z+=n),this}copy(t){return this.lowerBound.copy(t.lowerBound),this.upperBound.copy(t.upperBound),this}clone(){return new mi().copy(this)}extend(t){this.lowerBound.x=Math.min(this.lowerBound.x,t.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,t.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,t.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,t.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,t.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,t.upperBound.z)}overlaps(t){const e=this.lowerBound,i=this.upperBound,n=t.lowerBound,s=t.upperBound,r=n.x<=i.x&&i.x<=s.x||e.x<=s.x&&s.x<=i.x,a=n.y<=i.y&&i.y<=s.y||e.y<=s.y&&s.y<=i.y,l=n.z<=i.z&&i.z<=s.z||e.z<=s.z&&s.z<=i.z;return r&&a&&l}volume(){const t=this.lowerBound,e=this.upperBound;return(e.x-t.x)*(e.y-t.y)*(e.z-t.z)}contains(t){const e=this.lowerBound,i=this.upperBound,n=t.lowerBound,s=t.upperBound;return e.x<=n.x&&i.x>=s.x&&e.y<=n.y&&i.y>=s.y&&e.z<=n.z&&i.z>=s.z}getCorners(t,e,i,n,s,r,a,l){const c=this.lowerBound,h=this.upperBound;t.copy(c),e.set(h.x,c.y,c.z),i.set(h.x,h.y,c.z),n.set(c.x,h.y,h.z),s.set(h.x,c.y,h.z),r.set(c.x,h.y,c.z),a.set(c.x,c.y,h.z),l.copy(h)}toLocalFrame(t,e){const i=$u,n=i[0],s=i[1],r=i[2],a=i[3],l=i[4],c=i[5],h=i[6],u=i[7];this.getCorners(n,s,r,a,l,c,h,u);for(let d=0;d!==8;d++){const f=i[d];t.pointToLocal(f,f)}return e.setFromPoints(i)}toWorldFrame(t,e){const i=$u,n=i[0],s=i[1],r=i[2],a=i[3],l=i[4],c=i[5],h=i[6],u=i[7];this.getCorners(n,s,r,a,l,c,h,u);for(let d=0;d!==8;d++){const f=i[d];t.pointToWorld(f,f)}return e.setFromPoints(i)}overlapsRay(t){const{direction:e,from:i}=t,n=1/e.x,s=1/e.y,r=1/e.z,a=(this.lowerBound.x-i.x)*n,l=(this.upperBound.x-i.x)*n,c=(this.lowerBound.y-i.y)*s,h=(this.upperBound.y-i.y)*s,u=(this.lowerBound.z-i.z)*r,d=(this.upperBound.z-i.z)*r,f=Math.max(Math.max(Math.min(a,l),Math.min(c,h)),Math.min(u,d)),p=Math.min(Math.min(Math.max(a,l),Math.max(c,h)),Math.max(u,d));return!(p<0||f>p)}}const Xu=new S,$u=[new S,new S,new S,new S,new S,new S,new S,new S];class Yu{constructor(){this.matrix=[]}get(t,e){let{index:i}=t,{index:n}=e;if(n>i){const s=n;n=i,i=s}return this.matrix[(i*(i+1)>>1)+n-1]}set(t,e,i){let{index:n}=t,{index:s}=e;if(s>n){const r=s;s=n,n=r}this.matrix[(n*(n+1)>>1)+s-1]=i?1:0}reset(){for(let t=0,e=this.matrix.length;t!==e;t++)this.matrix[t]=0}setNumObjects(t){this.matrix.length=t*(t-1)>>1}}class Im{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;return i[t]===void 0&&(i[t]=[]),i[t].includes(e)||i[t].push(e),this}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return!!(i[t]!==void 0&&i[t].includes(e))}hasAnyEventListener(t){return this._listeners===void 0?!1:this._listeners[t]!==void 0}removeEventListener(t,e){if(this._listeners===void 0)return this;const i=this._listeners;if(i[t]===void 0)return this;const n=i[t].indexOf(e);return n!==-1&&i[t].splice(n,1),this}dispatchEvent(t){if(this._listeners===void 0)return this;const i=this._listeners[t.type];if(i!==void 0){t.target=this;for(let n=0,s=i.length;n<s;n++)i[n].call(this,t)}return this}}class Re{constructor(t,e,i,n){t===void 0&&(t=0),e===void 0&&(e=0),i===void 0&&(i=0),n===void 0&&(n=1),this.x=t,this.y=e,this.z=i,this.w=n}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(t,e){const i=Math.sin(e*.5);return this.x=t.x*i,this.y=t.y*i,this.z=t.z*i,this.w=Math.cos(e*.5),this}toAxisAngle(t){t===void 0&&(t=new S),this.normalize();const e=2*Math.acos(this.w),i=Math.sqrt(1-this.w*this.w);return i<.001?(t.x=this.x,t.y=this.y,t.z=this.z):(t.x=this.x/i,t.y=this.y/i,t.z=this.z/i),[t,e]}setFromVectors(t,e){if(t.isAntiparallelTo(e)){const i=iM,n=nM;t.tangents(i,n),this.setFromAxisAngle(i,Math.PI)}else{const i=t.cross(e);this.x=i.x,this.y=i.y,this.z=i.z,this.w=Math.sqrt(t.length()**2*e.length()**2)+t.dot(e),this.normalize()}return this}mult(t,e){e===void 0&&(e=new Re);const i=this.x,n=this.y,s=this.z,r=this.w,a=t.x,l=t.y,c=t.z,h=t.w;return e.x=i*h+r*a+n*c-s*l,e.y=n*h+r*l+s*a-i*c,e.z=s*h+r*c+i*l-n*a,e.w=r*h-i*a-n*l-s*c,e}inverse(t){t===void 0&&(t=new Re);const e=this.x,i=this.y,n=this.z,s=this.w;this.conjugate(t);const r=1/(e*e+i*i+n*n+s*s);return t.x*=r,t.y*=r,t.z*=r,t.w*=r,t}conjugate(t){return t===void 0&&(t=new Re),t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}normalize(){let t=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(t=1/t,this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}normalizeFast(){const t=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}vmult(t,e){e===void 0&&(e=new S);const i=t.x,n=t.y,s=t.z,r=this.x,a=this.y,l=this.z,c=this.w,h=c*i+a*s-l*n,u=c*n+l*i-r*s,d=c*s+r*n-a*i,f=-r*i-a*n-l*s;return e.x=h*c+f*-r+u*-l-d*-a,e.y=u*c+f*-a+d*-r-h*-l,e.z=d*c+f*-l+h*-a-u*-r,e}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}toEuler(t,e){e===void 0&&(e="YZX");let i,n,s;const r=this.x,a=this.y,l=this.z,c=this.w;switch(e){case"YZX":const h=r*a+l*c;if(h>.499&&(i=2*Math.atan2(r,c),n=Math.PI/2,s=0),h<-.499&&(i=-2*Math.atan2(r,c),n=-Math.PI/2,s=0),i===void 0){const u=r*r,d=a*a,f=l*l;i=Math.atan2(2*a*c-2*r*l,1-2*d-2*f),n=Math.asin(2*h),s=Math.atan2(2*r*c-2*a*l,1-2*u-2*f)}break;default:throw new Error(`Euler order ${e} not supported yet.`)}t.y=i,t.z=n,t.x=s}setFromEuler(t,e,i,n){n===void 0&&(n="XYZ");const s=Math.cos(t/2),r=Math.cos(e/2),a=Math.cos(i/2),l=Math.sin(t/2),c=Math.sin(e/2),h=Math.sin(i/2);return n==="XYZ"?(this.x=l*r*a+s*c*h,this.y=s*c*a-l*r*h,this.z=s*r*h+l*c*a,this.w=s*r*a-l*c*h):n==="YXZ"?(this.x=l*r*a+s*c*h,this.y=s*c*a-l*r*h,this.z=s*r*h-l*c*a,this.w=s*r*a+l*c*h):n==="ZXY"?(this.x=l*r*a-s*c*h,this.y=s*c*a+l*r*h,this.z=s*r*h+l*c*a,this.w=s*r*a-l*c*h):n==="ZYX"?(this.x=l*r*a-s*c*h,this.y=s*c*a+l*r*h,this.z=s*r*h-l*c*a,this.w=s*r*a+l*c*h):n==="YZX"?(this.x=l*r*a+s*c*h,this.y=s*c*a+l*r*h,this.z=s*r*h-l*c*a,this.w=s*r*a-l*c*h):n==="XZY"&&(this.x=l*r*a-s*c*h,this.y=s*c*a-l*r*h,this.z=s*r*h+l*c*a,this.w=s*r*a+l*c*h),this}clone(){return new Re(this.x,this.y,this.z,this.w)}slerp(t,e,i){i===void 0&&(i=new Re);const n=this.x,s=this.y,r=this.z,a=this.w;let l=t.x,c=t.y,h=t.z,u=t.w,d,f,p,y,m;return f=n*l+s*c+r*h+a*u,f<0&&(f=-f,l=-l,c=-c,h=-h,u=-u),1-f>1e-6?(d=Math.acos(f),p=Math.sin(d),y=Math.sin((1-e)*d)/p,m=Math.sin(e*d)/p):(y=1-e,m=e),i.x=y*n+m*l,i.y=y*s+m*c,i.z=y*r+m*h,i.w=y*a+m*u,i}integrate(t,e,i,n){n===void 0&&(n=new Re);const s=t.x*i.x,r=t.y*i.y,a=t.z*i.z,l=this.x,c=this.y,h=this.z,u=this.w,d=e*.5;return n.x+=d*(s*u+r*h-a*c),n.y+=d*(r*u+a*l-s*h),n.z+=d*(a*u+s*c-r*l),n.w+=d*(-s*l-r*c-a*h),n}}const iM=new S,nM=new S,sM={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256};class Et{constructor(t){t===void 0&&(t={}),this.id=Et.idCounter++,this.type=t.type||0,this.boundingSphereRadius=0,this.collisionResponse=t.collisionResponse?t.collisionResponse:!0,this.collisionFilterGroup=t.collisionFilterGroup!==void 0?t.collisionFilterGroup:1,this.collisionFilterMask=t.collisionFilterMask!==void 0?t.collisionFilterMask:-1,this.material=t.material?t.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(t,e){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(t,e,i,n){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}}Et.idCounter=0;Et.types=sM;class re{constructor(t){t===void 0&&(t={}),this.position=new S,this.quaternion=new Re,t.position&&this.position.copy(t.position),t.quaternion&&this.quaternion.copy(t.quaternion)}pointToLocal(t,e){return re.pointToLocalFrame(this.position,this.quaternion,t,e)}pointToWorld(t,e){return re.pointToWorldFrame(this.position,this.quaternion,t,e)}vectorToWorldFrame(t,e){return e===void 0&&(e=new S),this.quaternion.vmult(t,e),e}static pointToLocalFrame(t,e,i,n){return n===void 0&&(n=new S),i.vsub(t,n),e.conjugate(Zu),Zu.vmult(n,n),n}static pointToWorldFrame(t,e,i,n){return n===void 0&&(n=new S),e.vmult(i,n),n.vadd(t,n),n}static vectorToWorldFrame(t,e,i){return i===void 0&&(i=new S),t.vmult(e,i),i}static vectorToLocalFrame(t,e,i,n){return n===void 0&&(n=new S),e.w*=-1,e.vmult(i,n),e.w*=-1,n}}const Zu=new Re;class Ir extends Et{constructor(t){t===void 0&&(t={});const{vertices:e=[],faces:i=[],normals:n=[],axes:s,boundingSphereRadius:r}=t;super({type:Et.types.CONVEXPOLYHEDRON}),this.vertices=e,this.faces=i,this.faceNormals=n,this.faceNormals.length===0&&this.computeNormals(),r?this.boundingSphereRadius=r:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=s?s.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){const t=this.faces,e=this.vertices,i=this.uniqueEdges;i.length=0;const n=new S;for(let s=0;s!==t.length;s++){const r=t[s],a=r.length;for(let l=0;l!==a;l++){const c=(l+1)%a;e[r[l]].vsub(e[r[c]],n),n.normalize();let h=!1;for(let u=0;u!==i.length;u++)if(i[u].almostEquals(n)||i[u].almostEquals(n)){h=!0;break}h||i.push(n.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let t=0;t<this.faces.length;t++){for(let n=0;n<this.faces[t].length;n++)if(!this.vertices[this.faces[t][n]])throw new Error(`Vertex ${this.faces[t][n]} not found!`);const e=this.faceNormals[t]||new S;this.getFaceNormal(t,e),e.negate(e),this.faceNormals[t]=e;const i=this.vertices[this.faces[t][0]];if(e.dot(i)<0){console.error(`.faceNormals[${t}] = Vec3(${e.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let n=0;n<this.faces[t].length;n++)console.warn(`.vertices[${this.faces[t][n]}] = Vec3(${this.vertices[this.faces[t][n]].toString()})`)}}}getFaceNormal(t,e){const i=this.faces[t],n=this.vertices[i[0]],s=this.vertices[i[1]],r=this.vertices[i[2]];Ir.computeNormal(n,s,r,e)}static computeNormal(t,e,i,n){const s=new S,r=new S;e.vsub(t,r),i.vsub(e,s),s.cross(r,n),n.isZero()||n.normalize()}clipAgainstHull(t,e,i,n,s,r,a,l,c){const h=new S;let u=-1,d=-Number.MAX_VALUE;for(let p=0;p<i.faces.length;p++){h.copy(i.faceNormals[p]),s.vmult(h,h);const y=h.dot(r);y>d&&(d=y,u=p)}const f=[];for(let p=0;p<i.faces[u].length;p++){const y=i.vertices[i.faces[u][p]],m=new S;m.copy(y),s.vmult(m,m),n.vadd(m,m),f.push(m)}u>=0&&this.clipFaceAgainstHull(r,t,e,f,a,l,c)}findSeparatingAxis(t,e,i,n,s,r,a,l){const c=new S,h=new S,u=new S,d=new S,f=new S,p=new S;let y=Number.MAX_VALUE;const m=this;if(m.uniqueAxes)for(let g=0;g!==m.uniqueAxes.length;g++){i.vmult(m.uniqueAxes[g],c);const x=m.testSepAxis(c,t,e,i,n,s);if(x===!1)return!1;x<y&&(y=x,r.copy(c))}else{const g=a?a.length:m.faces.length;for(let x=0;x<g;x++){const v=a?a[x]:x;c.copy(m.faceNormals[v]),i.vmult(c,c);const _=m.testSepAxis(c,t,e,i,n,s);if(_===!1)return!1;_<y&&(y=_,r.copy(c))}}if(t.uniqueAxes)for(let g=0;g!==t.uniqueAxes.length;g++){s.vmult(t.uniqueAxes[g],h);const x=m.testSepAxis(h,t,e,i,n,s);if(x===!1)return!1;x<y&&(y=x,r.copy(h))}else{const g=l?l.length:t.faces.length;for(let x=0;x<g;x++){const v=l?l[x]:x;h.copy(t.faceNormals[v]),s.vmult(h,h);const _=m.testSepAxis(h,t,e,i,n,s);if(_===!1)return!1;_<y&&(y=_,r.copy(h))}}for(let g=0;g!==m.uniqueEdges.length;g++){i.vmult(m.uniqueEdges[g],d);for(let x=0;x!==t.uniqueEdges.length;x++)if(s.vmult(t.uniqueEdges[x],f),d.cross(f,p),!p.almostZero()){p.normalize();const v=m.testSepAxis(p,t,e,i,n,s);if(v===!1)return!1;v<y&&(y=v,r.copy(p))}}return n.vsub(e,u),u.dot(r)>0&&r.negate(r),!0}testSepAxis(t,e,i,n,s,r){const a=this;Ir.project(a,t,i,n,sc),Ir.project(e,t,s,r,rc);const l=sc[0],c=sc[1],h=rc[0],u=rc[1];if(l<u||h<c)return!1;const d=l-u,f=h-c;return d<f?d:f}calculateLocalInertia(t,e){const i=new S,n=new S;this.computeLocalAABB(n,i);const s=i.x-n.x,r=i.y-n.y,a=i.z-n.z;e.x=1/12*t*(2*r*2*r+2*a*2*a),e.y=1/12*t*(2*s*2*s+2*a*2*a),e.z=1/12*t*(2*r*2*r+2*s*2*s)}getPlaneConstantOfFace(t){const e=this.faces[t],i=this.faceNormals[t],n=this.vertices[e[0]];return-i.dot(n)}clipFaceAgainstHull(t,e,i,n,s,r,a){const l=new S,c=new S,h=new S,u=new S,d=new S,f=new S,p=new S,y=new S,m=this,g=[],x=n,v=g;let _=-1,A=Number.MAX_VALUE;for(let b=0;b<m.faces.length;b++){l.copy(m.faceNormals[b]),i.vmult(l,l);const I=l.dot(t);I<A&&(A=I,_=b)}if(_<0)return;const w=m.faces[_];w.connectedFaces=[];for(let b=0;b<m.faces.length;b++)for(let I=0;I<m.faces[b].length;I++)w.indexOf(m.faces[b][I])!==-1&&b!==_&&w.connectedFaces.indexOf(b)===-1&&w.connectedFaces.push(b);const T=w.length;for(let b=0;b<T;b++){const I=m.vertices[w[b]],k=m.vertices[w[(b+1)%T]];I.vsub(k,c),h.copy(c),i.vmult(h,h),e.vadd(h,h),u.copy(this.faceNormals[_]),i.vmult(u,u),e.vadd(u,u),h.cross(u,d),d.negate(d),f.copy(I),i.vmult(f,f),e.vadd(f,f);const N=w.connectedFaces[b];p.copy(this.faceNormals[N]);const B=this.getPlaneConstantOfFace(N);y.copy(p),i.vmult(y,y);const F=B-y.dot(e);for(this.clipFaceAgainstPlane(x,v,y,F);x.length;)x.shift();for(;v.length;)x.push(v.shift())}p.copy(this.faceNormals[_]);const P=this.getPlaneConstantOfFace(_);y.copy(p),i.vmult(y,y);const M=P-y.dot(e);for(let b=0;b<x.length;b++){let I=y.dot(x[b])+M;if(I<=s&&(console.log(`clamped: depth=${I} to minDist=${s}`),I=s),I<=r){const k=x[b];if(I<=1e-6){const N={point:k,normal:y,depth:I};a.push(N)}}}}clipFaceAgainstPlane(t,e,i,n){let s,r;const a=t.length;if(a<2)return e;let l=t[t.length-1],c=t[0];s=i.dot(l)+n;for(let h=0;h<a;h++){if(c=t[h],r=i.dot(c)+n,s<0)if(r<0){const u=new S;u.copy(c),e.push(u)}else{const u=new S;l.lerp(c,s/(s-r),u),e.push(u)}else if(r<0){const u=new S;l.lerp(c,s/(s-r),u),e.push(u),e.push(c)}l=c,s=r}return e}computeWorldVertices(t,e){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new S);const i=this.vertices,n=this.worldVertices;for(let s=0;s!==this.vertices.length;s++)e.vmult(i[s],n[s]),t.vadd(n[s],n[s]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(t,e){const i=this.vertices;t.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),e.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let n=0;n<this.vertices.length;n++){const s=i[n];s.x<t.x?t.x=s.x:s.x>e.x&&(e.x=s.x),s.y<t.y?t.y=s.y:s.y>e.y&&(e.y=s.y),s.z<t.z?t.z=s.z:s.z>e.z&&(e.z=s.z)}}computeWorldFaceNormals(t){const e=this.faceNormals.length;for(;this.worldFaceNormals.length<e;)this.worldFaceNormals.push(new S);const i=this.faceNormals,n=this.worldFaceNormals;for(let s=0;s!==e;s++)t.vmult(i[s],n[s]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let t=0;const e=this.vertices;for(let i=0;i!==e.length;i++){const n=e[i].lengthSquared();n>t&&(t=n)}this.boundingSphereRadius=Math.sqrt(t)}calculateWorldAABB(t,e,i,n){const s=this.vertices;let r,a,l,c,h,u,d=new S;for(let f=0;f<s.length;f++){d.copy(s[f]),e.vmult(d,d),t.vadd(d,d);const p=d;(r===void 0||p.x<r)&&(r=p.x),(c===void 0||p.x>c)&&(c=p.x),(a===void 0||p.y<a)&&(a=p.y),(h===void 0||p.y>h)&&(h=p.y),(l===void 0||p.z<l)&&(l=p.z),(u===void 0||p.z>u)&&(u=p.z)}i.set(r,a,l),n.set(c,h,u)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(t){t===void 0&&(t=new S);const e=this.vertices;for(let i=0;i<e.length;i++)t.vadd(e[i],t);return t.scale(1/e.length,t),t}transformAllPoints(t,e){const i=this.vertices.length,n=this.vertices;if(e){for(let s=0;s<i;s++){const r=n[s];e.vmult(r,r)}for(let s=0;s<this.faceNormals.length;s++){const r=this.faceNormals[s];e.vmult(r,r)}}if(t)for(let s=0;s<i;s++){const r=n[s];r.vadd(t,r)}}pointIsInside(t){const e=this.vertices,i=this.faces,n=this.faceNormals,s=new S;this.getAveragePointLocal(s);for(let r=0;r<this.faces.length;r++){let a=n[r];const l=e[i[r][0]],c=new S;t.vsub(l,c);const h=a.dot(c),u=new S;s.vsub(l,u);const d=a.dot(u);if(h<0&&d>0||h>0&&d<0)return!1}return-1}static project(t,e,i,n,s){const r=t.vertices.length,a=rM;let l=0,c=0;const h=oM,u=t.vertices;h.setZero(),re.vectorToLocalFrame(i,n,e,a),re.pointToLocalFrame(i,n,h,h);const d=h.dot(a);c=l=u[0].dot(a);for(let f=1;f<r;f++){const p=u[f].dot(a);p>l&&(l=p),p<c&&(c=p)}if(c-=d,l-=d,c>l){const f=c;c=l,l=f}s[0]=l,s[1]=c}}const sc=[],rc=[];new S;const rM=new S,oM=new S;class Jh extends Et{constructor(t){super({type:Et.types.BOX}),this.halfExtents=t,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){const t=this.halfExtents.x,e=this.halfExtents.y,i=this.halfExtents.z,n=S,s=[new n(-t,-e,-i),new n(t,-e,-i),new n(t,e,-i),new n(-t,e,-i),new n(-t,-e,i),new n(t,-e,i),new n(t,e,i),new n(-t,e,i)],r=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new n(0,0,1),new n(0,1,0),new n(1,0,0)],l=new Ir({vertices:s,faces:r,axes:a});this.convexPolyhedronRepresentation=l,l.material=this.material}calculateLocalInertia(t,e){return e===void 0&&(e=new S),Jh.calculateInertia(this.halfExtents,t,e),e}static calculateInertia(t,e,i){const n=t;i.x=1/12*e*(2*n.y*2*n.y+2*n.z*2*n.z),i.y=1/12*e*(2*n.x*2*n.x+2*n.z*2*n.z),i.z=1/12*e*(2*n.y*2*n.y+2*n.x*2*n.x)}getSideNormals(t,e){const i=t,n=this.halfExtents;if(i[0].set(n.x,0,0),i[1].set(0,n.y,0),i[2].set(0,0,n.z),i[3].set(-n.x,0,0),i[4].set(0,-n.y,0),i[5].set(0,0,-n.z),e!==void 0)for(let s=0;s!==i.length;s++)e.vmult(i[s],i[s]);return i}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(t,e,i){const n=this.halfExtents,s=[[n.x,n.y,n.z],[-n.x,n.y,n.z],[-n.x,-n.y,n.z],[-n.x,-n.y,-n.z],[n.x,-n.y,-n.z],[n.x,n.y,-n.z],[-n.x,n.y,-n.z],[n.x,-n.y,n.z]];for(let r=0;r<s.length;r++)Tn.set(s[r][0],s[r][1],s[r][2]),e.vmult(Tn,Tn),t.vadd(Tn,Tn),i(Tn.x,Tn.y,Tn.z)}calculateWorldAABB(t,e,i,n){const s=this.halfExtents;Di[0].set(s.x,s.y,s.z),Di[1].set(-s.x,s.y,s.z),Di[2].set(-s.x,-s.y,s.z),Di[3].set(-s.x,-s.y,-s.z),Di[4].set(s.x,-s.y,-s.z),Di[5].set(s.x,s.y,-s.z),Di[6].set(-s.x,s.y,-s.z),Di[7].set(s.x,-s.y,s.z);const r=Di[0];e.vmult(r,r),t.vadd(r,r),n.copy(r),i.copy(r);for(let a=1;a<8;a++){const l=Di[a];e.vmult(l,l),t.vadd(l,l);const c=l.x,h=l.y,u=l.z;c>n.x&&(n.x=c),h>n.y&&(n.y=h),u>n.z&&(n.z=u),c<i.x&&(i.x=c),h<i.y&&(i.y=h),u<i.z&&(i.z=u)}}}const Tn=new S,Di=[new S,new S,new S,new S,new S,new S,new S,new S],Qh={DYNAMIC:1,STATIC:2,KINEMATIC:4},td={AWAKE:0,SLEEPY:1,SLEEPING:2};class Tt extends Im{constructor(t){t===void 0&&(t={}),super(),this.id=Tt.idCounter++,this.index=-1,this.world=null,this.vlambda=new S,this.collisionFilterGroup=typeof t.collisionFilterGroup=="number"?t.collisionFilterGroup:1,this.collisionFilterMask=typeof t.collisionFilterMask=="number"?t.collisionFilterMask:-1,this.collisionResponse=typeof t.collisionResponse=="boolean"?t.collisionResponse:!0,this.position=new S,this.previousPosition=new S,this.interpolatedPosition=new S,this.initPosition=new S,t.position&&(this.position.copy(t.position),this.previousPosition.copy(t.position),this.interpolatedPosition.copy(t.position),this.initPosition.copy(t.position)),this.velocity=new S,t.velocity&&this.velocity.copy(t.velocity),this.initVelocity=new S,this.force=new S;const e=typeof t.mass=="number"?t.mass:0;this.mass=e,this.invMass=e>0?1/e:0,this.material=t.material||null,this.linearDamping=typeof t.linearDamping=="number"?t.linearDamping:.01,this.type=e<=0?Tt.STATIC:Tt.DYNAMIC,typeof t.type==typeof Tt.STATIC&&(this.type=t.type),this.allowSleep=typeof t.allowSleep<"u"?t.allowSleep:!0,this.sleepState=Tt.AWAKE,this.sleepSpeedLimit=typeof t.sleepSpeedLimit<"u"?t.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof t.sleepTimeLimit<"u"?t.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new S,this.quaternion=new Re,this.initQuaternion=new Re,this.previousQuaternion=new Re,this.interpolatedQuaternion=new Re,t.quaternion&&(this.quaternion.copy(t.quaternion),this.initQuaternion.copy(t.quaternion),this.previousQuaternion.copy(t.quaternion),this.interpolatedQuaternion.copy(t.quaternion)),this.angularVelocity=new S,t.angularVelocity&&this.angularVelocity.copy(t.angularVelocity),this.initAngularVelocity=new S,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new S,this.invInertia=new S,this.invInertiaWorld=new Ai,this.invMassSolve=0,this.invInertiaSolve=new S,this.invInertiaWorldSolve=new Ai,this.fixedRotation=typeof t.fixedRotation<"u"?t.fixedRotation:!1,this.angularDamping=typeof t.angularDamping<"u"?t.angularDamping:.01,this.linearFactor=new S(1,1,1),t.linearFactor&&this.linearFactor.copy(t.linearFactor),this.angularFactor=new S(1,1,1),t.angularFactor&&this.angularFactor.copy(t.angularFactor),this.aabb=new mi,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new S,this.isTrigger=!!t.isTrigger,t.shape&&this.addShape(t.shape),this.updateMassProperties()}wakeUp(){const t=this.sleepState;this.sleepState=Tt.AWAKE,this.wakeUpAfterNarrowphase=!1,t===Tt.SLEEPING&&this.dispatchEvent(Tt.wakeupEvent)}sleep(){this.sleepState=Tt.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(t){if(this.allowSleep){const e=this.sleepState,i=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),n=this.sleepSpeedLimit**2;e===Tt.AWAKE&&i<n?(this.sleepState=Tt.SLEEPY,this.timeLastSleepy=t,this.dispatchEvent(Tt.sleepyEvent)):e===Tt.SLEEPY&&i>n?this.wakeUp():e===Tt.SLEEPY&&t-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(Tt.sleepEvent))}}updateSolveMassProperties(){this.sleepState===Tt.SLEEPING||this.type===Tt.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(t,e){return e===void 0&&(e=new S),t.vsub(this.position,e),this.quaternion.conjugate().vmult(e,e),e}vectorToLocalFrame(t,e){return e===void 0&&(e=new S),this.quaternion.conjugate().vmult(t,e),e}pointToWorldFrame(t,e){return e===void 0&&(e=new S),this.quaternion.vmult(t,e),e.vadd(this.position,e),e}vectorToWorldFrame(t,e){return e===void 0&&(e=new S),this.quaternion.vmult(t,e),e}addShape(t,e,i){const n=new S,s=new Re;return e&&n.copy(e),i&&s.copy(i),this.shapes.push(t),this.shapeOffsets.push(n),this.shapeOrientations.push(s),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=this,this}removeShape(t){const e=this.shapes.indexOf(t);return e===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(e,1),this.shapeOffsets.splice(e,1),this.shapeOrientations.splice(e,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=null,this)}updateBoundingRadius(){const t=this.shapes,e=this.shapeOffsets,i=t.length;let n=0;for(let s=0;s!==i;s++){const r=t[s];r.updateBoundingSphereRadius();const a=e[s].length(),l=r.boundingSphereRadius;a+l>n&&(n=a+l)}this.boundingRadius=n}updateAABB(){const t=this.shapes,e=this.shapeOffsets,i=this.shapeOrientations,n=t.length,s=aM,r=lM,a=this.quaternion,l=this.aabb,c=cM;for(let h=0;h!==n;h++){const u=t[h];a.vmult(e[h],s),s.vadd(this.position,s),a.mult(i[h],r),u.calculateWorldAABB(s,r,c.lowerBound,c.upperBound),h===0?l.copy(c):l.extend(c)}this.aabbNeedsUpdate=!1}updateInertiaWorld(t){const e=this.invInertia;if(!(e.x===e.y&&e.y===e.z&&!t)){const i=hM,n=dM;i.setRotationFromQuaternion(this.quaternion),i.transpose(n),i.scale(e,i),i.mmult(n,this.invInertiaWorld)}}applyForce(t,e){if(e===void 0&&(e=new S),this.type!==Tt.DYNAMIC)return;this.sleepState===Tt.SLEEPING&&this.wakeUp();const i=uM;e.cross(t,i),this.force.vadd(t,this.force),this.torque.vadd(i,this.torque)}applyLocalForce(t,e){if(e===void 0&&(e=new S),this.type!==Tt.DYNAMIC)return;const i=fM,n=pM;this.vectorToWorldFrame(t,i),this.vectorToWorldFrame(e,n),this.applyForce(i,n)}applyTorque(t){this.type===Tt.DYNAMIC&&(this.sleepState===Tt.SLEEPING&&this.wakeUp(),this.torque.vadd(t,this.torque))}applyImpulse(t,e){if(e===void 0&&(e=new S),this.type!==Tt.DYNAMIC)return;this.sleepState===Tt.SLEEPING&&this.wakeUp();const i=e,n=mM;n.copy(t),n.scale(this.invMass,n),this.velocity.vadd(n,this.velocity);const s=gM;i.cross(t,s),this.invInertiaWorld.vmult(s,s),this.angularVelocity.vadd(s,this.angularVelocity)}applyLocalImpulse(t,e){if(e===void 0&&(e=new S),this.type!==Tt.DYNAMIC)return;const i=yM,n=xM;this.vectorToWorldFrame(t,i),this.vectorToWorldFrame(e,n),this.applyImpulse(i,n)}updateMassProperties(){const t=vM;this.invMass=this.mass>0?1/this.mass:0;const e=this.inertia,i=this.fixedRotation;this.updateAABB(),t.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),Jh.calculateInertia(t,this.mass,e),this.invInertia.set(e.x>0&&!i?1/e.x:0,e.y>0&&!i?1/e.y:0,e.z>0&&!i?1/e.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(t,e){const i=new S;return t.vsub(this.position,i),this.angularVelocity.cross(i,e),this.velocity.vadd(e,e),e}integrate(t,e,i){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===Tt.DYNAMIC||this.type===Tt.KINEMATIC)||this.sleepState===Tt.SLEEPING)return;const n=this.velocity,s=this.angularVelocity,r=this.position,a=this.force,l=this.torque,c=this.quaternion,h=this.invMass,u=this.invInertiaWorld,d=this.linearFactor,f=h*t;n.x+=a.x*f*d.x,n.y+=a.y*f*d.y,n.z+=a.z*f*d.z;const p=u.elements,y=this.angularFactor,m=l.x*y.x,g=l.y*y.y,x=l.z*y.z;s.x+=t*(p[0]*m+p[1]*g+p[2]*x),s.y+=t*(p[3]*m+p[4]*g+p[5]*x),s.z+=t*(p[6]*m+p[7]*g+p[8]*x),r.x+=n.x*t,r.y+=n.y*t,r.z+=n.z*t,c.integrate(this.angularVelocity,t,this.angularFactor,c),e&&(i?c.normalizeFast():c.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}}Tt.idCounter=0;Tt.COLLIDE_EVENT_NAME="collide";Tt.DYNAMIC=Qh.DYNAMIC;Tt.STATIC=Qh.STATIC;Tt.KINEMATIC=Qh.KINEMATIC;Tt.AWAKE=td.AWAKE;Tt.SLEEPY=td.SLEEPY;Tt.SLEEPING=td.SLEEPING;Tt.wakeupEvent={type:"wakeup"};Tt.sleepyEvent={type:"sleepy"};Tt.sleepEvent={type:"sleep"};const aM=new S,lM=new Re,cM=new mi,hM=new Ai,dM=new Ai;new Ai;const uM=new S,fM=new S,pM=new S,mM=new S,gM=new S,yM=new S,xM=new S,vM=new S;class _M{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(t,e,i){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(t,e){return!(!(t.collisionFilterGroup&e.collisionFilterMask)||!(e.collisionFilterGroup&t.collisionFilterMask)||(t.type&Tt.STATIC||t.sleepState===Tt.SLEEPING)&&(e.type&Tt.STATIC||e.sleepState===Tt.SLEEPING))}intersectionTest(t,e,i,n){this.useBoundingBoxes?this.doBoundingBoxBroadphase(t,e,i,n):this.doBoundingSphereBroadphase(t,e,i,n)}doBoundingSphereBroadphase(t,e,i,n){const s=bM;e.position.vsub(t.position,s);const r=(t.boundingRadius+e.boundingRadius)**2;s.lengthSquared()<r&&(i.push(t),n.push(e))}doBoundingBoxBroadphase(t,e,i,n){t.aabbNeedsUpdate&&t.updateAABB(),e.aabbNeedsUpdate&&e.updateAABB(),t.aabb.overlaps(e.aabb)&&(i.push(t),n.push(e))}makePairsUnique(t,e){const i=wM,n=MM,s=SM,r=t.length;for(let a=0;a!==r;a++)n[a]=t[a],s[a]=e[a];t.length=0,e.length=0;for(let a=0;a!==r;a++){const l=n[a].id,c=s[a].id,h=l<c?`${l},${c}`:`${c},${l}`;i[h]=a,i.keys.push(h)}for(let a=0;a!==i.keys.length;a++){const l=i.keys.pop(),c=i[l];t.push(n[c]),e.push(s[c]),delete i[l]}}setWorld(t){}static boundingSphereCheck(t,e){const i=new S;t.position.vsub(e.position,i);const n=t.shapes[0],s=e.shapes[0];return Math.pow(n.boundingSphereRadius+s.boundingSphereRadius,2)>i.lengthSquared()}aabbQuery(t,e,i){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}}const bM=new S;new S;new Re;new S;const wM={keys:[]},MM=[],SM=[];new S;new S;new S;class EM extends _M{constructor(){super()}collisionPairs(t,e,i){const n=t.bodies,s=n.length;let r,a;for(let l=0;l!==s;l++)for(let c=0;c!==l;c++)r=n[l],a=n[c],this.needBroadphaseCollision(r,a)&&this.intersectionTest(r,a,e,i)}aabbQuery(t,e,i){i===void 0&&(i=[]);for(let n=0;n<t.bodies.length;n++){const s=t.bodies[n];s.aabbNeedsUpdate&&s.updateAABB(),s.aabb.overlaps(e)&&i.push(s)}return i}}class Fa{constructor(){this.rayFromWorld=new S,this.rayToWorld=new S,this.hitNormalWorld=new S,this.hitPointWorld=new S,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(t,e,i,n,s,r,a){this.rayFromWorld.copy(t),this.rayToWorld.copy(e),this.hitNormalWorld.copy(i),this.hitPointWorld.copy(n),this.shape=s,this.body=r,this.distance=a}}let Lm,Nm,Dm,Um,Om,Bm,Fm;const ed={CLOSEST:1,ANY:2,ALL:4};Lm=Et.types.SPHERE;Nm=Et.types.PLANE;Dm=Et.types.BOX;Um=Et.types.CYLINDER;Om=Et.types.CONVEXPOLYHEDRON;Bm=Et.types.HEIGHTFIELD;Fm=Et.types.TRIMESH;class Ae{get[Lm](){return this._intersectSphere}get[Nm](){return this._intersectPlane}get[Dm](){return this._intersectBox}get[Um](){return this._intersectConvex}get[Om](){return this._intersectConvex}get[Bm](){return this._intersectHeightfield}get[Fm](){return this._intersectTrimesh}constructor(t,e){t===void 0&&(t=new S),e===void 0&&(e=new S),this.from=t.clone(),this.to=e.clone(),this.direction=new S,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=Ae.ANY,this.result=new Fa,this.hasHit=!1,this.callback=i=>{}}intersectWorld(t,e){return this.mode=e.mode||Ae.ANY,this.result=e.result||new Fa,this.skipBackfaces=!!e.skipBackfaces,this.collisionFilterMask=typeof e.collisionFilterMask<"u"?e.collisionFilterMask:-1,this.collisionFilterGroup=typeof e.collisionFilterGroup<"u"?e.collisionFilterGroup:-1,this.checkCollisionResponse=typeof e.checkCollisionResponse<"u"?e.checkCollisionResponse:!0,e.from&&this.from.copy(e.from),e.to&&this.to.copy(e.to),this.callback=e.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(ju),oc.length=0,t.broadphase.aabbQuery(t,ju,oc),this.intersectBodies(oc),this.hasHit}intersectBody(t,e){e&&(this.result=e,this.updateDirection());const i=this.checkCollisionResponse;if(i&&!t.collisionResponse||!(this.collisionFilterGroup&t.collisionFilterMask)||!(t.collisionFilterGroup&this.collisionFilterMask))return;const n=TM,s=AM;for(let r=0,a=t.shapes.length;r<a;r++){const l=t.shapes[r];if(!(i&&!l.collisionResponse)&&(t.quaternion.mult(t.shapeOrientations[r],s),t.quaternion.vmult(t.shapeOffsets[r],n),n.vadd(t.position,n),this.intersectShape(l,s,n,t),this.result.shouldStop))break}}intersectBodies(t,e){e&&(this.result=e,this.updateDirection());for(let i=0,n=t.length;!this.result.shouldStop&&i<n;i++)this.intersectBody(t[i])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(t,e,i,n){const s=this.from;if(VM(s,this.direction,i)>t.boundingSphereRadius)return;const a=this[t.type];a&&a.call(this,t,e,i,n,t)}_intersectBox(t,e,i,n,s){return this._intersectConvex(t.convexPolyhedronRepresentation,e,i,n,s)}_intersectPlane(t,e,i,n,s){const r=this.from,a=this.to,l=this.direction,c=new S(0,0,1);e.vmult(c,c);const h=new S;r.vsub(i,h);const u=h.dot(c);a.vsub(i,h);const d=h.dot(c);if(u*d>0||r.distanceTo(a)<u)return;const f=c.dot(l);if(Math.abs(f)<this.precision)return;const p=new S,y=new S,m=new S;r.vsub(i,p);const g=-c.dot(p)/f;l.scale(g,y),r.vadd(y,m),this.reportIntersection(c,m,s,n,-1)}getAABB(t){const{lowerBound:e,upperBound:i}=t,n=this.to,s=this.from;e.x=Math.min(n.x,s.x),e.y=Math.min(n.y,s.y),e.z=Math.min(n.z,s.z),i.x=Math.max(n.x,s.x),i.y=Math.max(n.y,s.y),i.z=Math.max(n.z,s.z)}_intersectHeightfield(t,e,i,n,s){t.data,t.elementSize;const r=CM;r.from.copy(this.from),r.to.copy(this.to),re.pointToLocalFrame(i,e,r.from,r.from),re.pointToLocalFrame(i,e,r.to,r.to),r.updateDirection();const a=RM;let l,c,h,u;l=c=0,h=u=t.data.length-1;const d=new mi;r.getAABB(d),t.getIndexOfPosition(d.lowerBound.x,d.lowerBound.y,a,!0),l=Math.max(l,a[0]),c=Math.max(c,a[1]),t.getIndexOfPosition(d.upperBound.x,d.upperBound.y,a,!0),h=Math.min(h,a[0]+1),u=Math.min(u,a[1]+1);for(let f=l;f<h;f++)for(let p=c;p<u;p++){if(this.result.shouldStop)return;if(t.getAabbAtIndex(f,p,d),!!d.overlapsRay(r)){if(t.getConvexTrianglePillar(f,p,!1),re.pointToWorldFrame(i,e,t.pillarOffset,da),this._intersectConvex(t.pillarConvex,e,da,n,s,Ku),this.result.shouldStop)return;t.getConvexTrianglePillar(f,p,!0),re.pointToWorldFrame(i,e,t.pillarOffset,da),this._intersectConvex(t.pillarConvex,e,da,n,s,Ku)}}}_intersectSphere(t,e,i,n,s){const r=this.from,a=this.to,l=t.radius,c=(a.x-r.x)**2+(a.y-r.y)**2+(a.z-r.z)**2,h=2*((a.x-r.x)*(r.x-i.x)+(a.y-r.y)*(r.y-i.y)+(a.z-r.z)*(r.z-i.z)),u=(r.x-i.x)**2+(r.y-i.y)**2+(r.z-i.z)**2-l**2,d=h**2-4*c*u,f=PM,p=IM;if(!(d<0))if(d===0)r.lerp(a,d,f),f.vsub(i,p),p.normalize(),this.reportIntersection(p,f,s,n,-1);else{const y=(-h-Math.sqrt(d))/(2*c),m=(-h+Math.sqrt(d))/(2*c);if(y>=0&&y<=1&&(r.lerp(a,y,f),f.vsub(i,p),p.normalize(),this.reportIntersection(p,f,s,n,-1)),this.result.shouldStop)return;m>=0&&m<=1&&(r.lerp(a,m,f),f.vsub(i,p),p.normalize(),this.reportIntersection(p,f,s,n,-1))}}_intersectConvex(t,e,i,n,s,r){const a=LM,l=Ju,c=r&&r.faceList||null,h=t.faces,u=t.vertices,d=t.faceNormals,f=this.direction,p=this.from,y=this.to,m=p.distanceTo(y),g=c?c.length:h.length,x=this.result;for(let v=0;!x.shouldStop&&v<g;v++){const _=c?c[v]:v,A=h[_],w=d[_],T=e,P=i;l.copy(u[A[0]]),T.vmult(l,l),l.vadd(P,l),l.vsub(p,l),T.vmult(w,a);const M=f.dot(a);if(Math.abs(M)<this.precision)continue;const b=a.dot(l)/M;if(!(b<0)){f.scale(b,ei),ei.vadd(p,ei),Mi.copy(u[A[0]]),T.vmult(Mi,Mi),P.vadd(Mi,Mi);for(let I=1;!x.shouldStop&&I<A.length-1;I++){Ui.copy(u[A[I]]),Oi.copy(u[A[I+1]]),T.vmult(Ui,Ui),T.vmult(Oi,Oi),P.vadd(Ui,Ui),P.vadd(Oi,Oi);const k=ei.distanceTo(p);!(Ae.pointInTriangle(ei,Mi,Ui,Oi)||Ae.pointInTriangle(ei,Ui,Mi,Oi))||k>m||this.reportIntersection(a,ei,s,n,_)}}}}_intersectTrimesh(t,e,i,n,s,r){const a=NM,l=zM,c=kM,h=Ju,u=DM,d=UM,f=OM,p=FM,y=BM,m=t.indices;t.vertices;const g=this.from,x=this.to,v=this.direction;c.position.copy(i),c.quaternion.copy(e),re.vectorToLocalFrame(i,e,v,u),re.pointToLocalFrame(i,e,g,d),re.pointToLocalFrame(i,e,x,f),f.x*=t.scale.x,f.y*=t.scale.y,f.z*=t.scale.z,d.x*=t.scale.x,d.y*=t.scale.y,d.z*=t.scale.z,f.vsub(d,u),u.normalize();const _=d.distanceSquared(f);t.tree.rayQuery(this,c,l);for(let A=0,w=l.length;!this.result.shouldStop&&A!==w;A++){const T=l[A];t.getNormal(T,a),t.getVertex(m[T*3],Mi),Mi.vsub(d,h);const P=u.dot(a),M=a.dot(h)/P;if(M<0)continue;u.scale(M,ei),ei.vadd(d,ei),t.getVertex(m[T*3+1],Ui),t.getVertex(m[T*3+2],Oi);const b=ei.distanceSquared(d);!(Ae.pointInTriangle(ei,Ui,Mi,Oi)||Ae.pointInTriangle(ei,Mi,Ui,Oi))||b>_||(re.vectorToWorldFrame(e,a,y),re.pointToWorldFrame(i,e,ei,p),this.reportIntersection(y,p,s,n,T))}l.length=0}reportIntersection(t,e,i,n,s){const r=this.from,a=this.to,l=r.distanceTo(e),c=this.result;if(!(this.skipBackfaces&&t.dot(this.direction)>0))switch(c.hitFaceIndex=typeof s<"u"?s:-1,this.mode){case Ae.ALL:this.hasHit=!0,c.set(r,a,t,e,i,n,l),c.hasHit=!0,this.callback(c);break;case Ae.CLOSEST:(l<c.distance||!c.hasHit)&&(this.hasHit=!0,c.hasHit=!0,c.set(r,a,t,e,i,n,l));break;case Ae.ANY:this.hasHit=!0,c.hasHit=!0,c.set(r,a,t,e,i,n,l),c.shouldStop=!0;break}}static pointInTriangle(t,e,i,n){n.vsub(e,is),i.vsub(e,yr),t.vsub(e,ac);const s=is.dot(is),r=is.dot(yr),a=is.dot(ac),l=yr.dot(yr),c=yr.dot(ac);let h,u;return(h=l*a-r*c)>=0&&(u=s*c-r*a)>=0&&h+u<s*l-r*r}}Ae.CLOSEST=ed.CLOSEST;Ae.ANY=ed.ANY;Ae.ALL=ed.ALL;const ju=new mi,oc=[],yr=new S,ac=new S,TM=new S,AM=new Re,ei=new S,Mi=new S,Ui=new S,Oi=new S;new S;new Fa;const Ku={faceList:[0]},da=new S,CM=new Ae,RM=[],PM=new S,IM=new S,LM=new S;new S;new S;const Ju=new S,NM=new S,DM=new S,UM=new S,OM=new S,BM=new S,FM=new S;new mi;const zM=[],kM=new re,is=new S,ua=new S;function VM(o,t,e){e.vsub(o,is);const i=is.dot(t);return t.scale(i,ua),ua.vadd(o,ua),e.distanceTo(ua)}class GM{static defaults(t,e){t===void 0&&(t={});for(let i in e)i in t||(t[i]=e[i]);return t}}class Qu{constructor(){this.spatial=new S,this.rotational=new S}multiplyElement(t){return t.spatial.dot(this.spatial)+t.rotational.dot(this.rotational)}multiplyVectors(t,e){return t.dot(this.spatial)+e.dot(this.rotational)}}class po{constructor(t,e,i,n){i===void 0&&(i=-1e6),n===void 0&&(n=1e6),this.id=po.idCounter++,this.minForce=i,this.maxForce=n,this.bi=t,this.bj=e,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new Qu,this.jacobianElementB=new Qu,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(t,e,i){const n=e,s=t,r=i;this.a=4/(r*(1+4*n)),this.b=4*n/(1+4*n),this.eps=4/(r*r*s*(1+4*n))}computeB(t,e,i){const n=this.computeGW(),s=this.computeGq(),r=this.computeGiMf();return-s*t-n*e-r*i}computeGq(){const t=this.jacobianElementA,e=this.jacobianElementB,i=this.bi,n=this.bj,s=i.position,r=n.position;return t.spatial.dot(s)+e.spatial.dot(r)}computeGW(){const t=this.jacobianElementA,e=this.jacobianElementB,i=this.bi,n=this.bj,s=i.velocity,r=n.velocity,a=i.angularVelocity,l=n.angularVelocity;return t.multiplyVectors(s,a)+e.multiplyVectors(r,l)}computeGWlambda(){const t=this.jacobianElementA,e=this.jacobianElementB,i=this.bi,n=this.bj,s=i.vlambda,r=n.vlambda,a=i.wlambda,l=n.wlambda;return t.multiplyVectors(s,a)+e.multiplyVectors(r,l)}computeGiMf(){const t=this.jacobianElementA,e=this.jacobianElementB,i=this.bi,n=this.bj,s=i.force,r=i.torque,a=n.force,l=n.torque,c=i.invMassSolve,h=n.invMassSolve;return s.scale(c,tf),a.scale(h,ef),i.invInertiaWorldSolve.vmult(r,nf),n.invInertiaWorldSolve.vmult(l,sf),t.multiplyVectors(tf,nf)+e.multiplyVectors(ef,sf)}computeGiMGt(){const t=this.jacobianElementA,e=this.jacobianElementB,i=this.bi,n=this.bj,s=i.invMassSolve,r=n.invMassSolve,a=i.invInertiaWorldSolve,l=n.invInertiaWorldSolve;let c=s+r;return a.vmult(t.rotational,fa),c+=fa.dot(t.rotational),l.vmult(e.rotational,fa),c+=fa.dot(e.rotational),c}addToWlambda(t){const e=this.jacobianElementA,i=this.jacobianElementB,n=this.bi,s=this.bj,r=HM;n.vlambda.addScaledVector(n.invMassSolve*t,e.spatial,n.vlambda),s.vlambda.addScaledVector(s.invMassSolve*t,i.spatial,s.vlambda),n.invInertiaWorldSolve.vmult(e.rotational,r),n.wlambda.addScaledVector(t,r,n.wlambda),s.invInertiaWorldSolve.vmult(i.rotational,r),s.wlambda.addScaledVector(t,r,s.wlambda)}computeC(){return this.computeGiMGt()+this.eps}}po.idCounter=0;const tf=new S,ef=new S,nf=new S,sf=new S,fa=new S,HM=new S;class WM extends po{constructor(t,e,i){i===void 0&&(i=1e6),super(t,e,0,i),this.restitution=0,this.ri=new S,this.rj=new S,this.ni=new S}computeB(t){const e=this.a,i=this.b,n=this.bi,s=this.bj,r=this.ri,a=this.rj,l=qM,c=XM,h=n.velocity,u=n.angularVelocity;n.force,n.torque;const d=s.velocity,f=s.angularVelocity;s.force,s.torque;const p=$M,y=this.jacobianElementA,m=this.jacobianElementB,g=this.ni;r.cross(g,l),a.cross(g,c),g.negate(y.spatial),l.negate(y.rotational),m.spatial.copy(g),m.rotational.copy(c),p.copy(s.position),p.vadd(a,p),p.vsub(n.position,p),p.vsub(r,p);const x=g.dot(p),v=this.restitution+1,_=v*d.dot(g)-v*h.dot(g)+f.dot(c)-u.dot(l),A=this.computeGiMf();return-x*e-_*i-t*A}getImpactVelocityAlongNormal(){const t=YM,e=ZM,i=jM,n=KM,s=JM;return this.bi.position.vadd(this.ri,i),this.bj.position.vadd(this.rj,n),this.bi.getVelocityAtWorldPoint(i,t),this.bj.getVelocityAtWorldPoint(n,e),t.vsub(e,s),this.ni.dot(s)}}const qM=new S,XM=new S,$M=new S,YM=new S,ZM=new S,jM=new S,KM=new S,JM=new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;class rf extends po{constructor(t,e,i){super(t,e,-i,i),this.ri=new S,this.rj=new S,this.t=new S}computeB(t){this.a;const e=this.b;this.bi,this.bj;const i=this.ri,n=this.rj,s=QM,r=tS,a=this.t;i.cross(a,s),n.cross(a,r);const l=this.jacobianElementA,c=this.jacobianElementB;a.negate(l.spatial),s.negate(l.rotational),c.spatial.copy(a),c.rotational.copy(r);const h=this.computeGW(),u=this.computeGiMf();return-h*e-t*u}}const QM=new S,tS=new S;class dl{constructor(t,e,i){i=GM.defaults(i,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=dl.idCounter++,this.materials=[t,e],this.friction=i.friction,this.restitution=i.restitution,this.contactEquationStiffness=i.contactEquationStiffness,this.contactEquationRelaxation=i.contactEquationRelaxation,this.frictionEquationStiffness=i.frictionEquationStiffness,this.frictionEquationRelaxation=i.frictionEquationRelaxation}}dl.idCounter=0;class mo{constructor(t){t===void 0&&(t={});let e="";typeof t=="string"&&(e=t,t={}),this.name=e,this.id=mo.idCounter++,this.friction=typeof t.friction<"u"?t.friction:-1,this.restitution=typeof t.restitution<"u"?t.restitution:-1}}mo.idCounter=0;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new Ae;new S;new S;new S;new S(1,0,0),new S(0,1,0),new S(0,0,1);new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;class eS extends Et{constructor(t){if(super({type:Et.types.SPHERE}),this.radius=t!==void 0?t:1,this.radius<0)throw new Error("The sphere radius cannot be negative.");this.updateBoundingSphereRadius()}calculateLocalInertia(t,e){e===void 0&&(e=new S);const i=2*t*this.radius*this.radius/5;return e.x=i,e.y=i,e.z=i,e}volume(){return 4*Math.PI*Math.pow(this.radius,3)/3}updateBoundingSphereRadius(){this.boundingSphereRadius=this.radius}calculateWorldAABB(t,e,i,n){const s=this.radius,r=["x","y","z"];for(let a=0;a<r.length;a++){const l=r[a];i[l]=t[l]-s,n[l]=t[l]+s}}}new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new S;new mi;new S;new mi;new S;new S;new S;new S;new S;new S;new S;new mi;new S;new re;new mi;class iS{constructor(){this.equations=[]}solve(t,e){return 0}addEquation(t){t.enabled&&!t.bi.isTrigger&&!t.bj.isTrigger&&this.equations.push(t)}removeEquation(t){const e=this.equations,i=e.indexOf(t);i!==-1&&e.splice(i,1)}removeAllEquations(){this.equations.length=0}}class nS extends iS{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(t,e){let i=0;const n=this.iterations,s=this.tolerance*this.tolerance,r=this.equations,a=r.length,l=e.bodies,c=l.length,h=t;let u,d,f,p,y,m;if(a!==0)for(let _=0;_!==c;_++)l[_].updateSolveMassProperties();const g=rS,x=oS,v=sS;g.length=a,x.length=a,v.length=a;for(let _=0;_!==a;_++){const A=r[_];v[_]=0,x[_]=A.computeB(h),g[_]=1/A.computeC()}if(a!==0){for(let w=0;w!==c;w++){const T=l[w],P=T.vlambda,M=T.wlambda;P.set(0,0,0),M.set(0,0,0)}for(i=0;i!==n;i++){p=0;for(let w=0;w!==a;w++){const T=r[w];u=x[w],d=g[w],m=v[w],y=T.computeGWlambda(),f=d*(u-y-T.eps*m),m+f<T.minForce?f=T.minForce-m:m+f>T.maxForce&&(f=T.maxForce-m),v[w]+=f,p+=f>0?f:-f,T.addToWlambda(f)}if(p*p<s)break}for(let w=0;w!==c;w++){const T=l[w],P=T.velocity,M=T.angularVelocity;T.vlambda.vmul(T.linearFactor,T.vlambda),P.vadd(T.vlambda,P),T.wlambda.vmul(T.angularFactor,T.wlambda),M.vadd(T.wlambda,M)}let _=r.length;const A=1/h;for(;_--;)r[_].multiplier=v[_]*A}return i}}const sS=[],rS=[],oS=[];class aS{constructor(){this.objects=[],this.type=Object}release(){const t=arguments.length;for(let e=0;e!==t;e++)this.objects.push(e<0||arguments.length<=e?void 0:arguments[e]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(t){const e=this.objects;for(;e.length>t;)e.pop();for(;e.length<t;)e.push(this.constructObject());return this}}class lS extends aS{constructor(){super(...arguments),this.type=S}constructObject(){return new S}}const pe={sphereSphere:Et.types.SPHERE,spherePlane:Et.types.SPHERE|Et.types.PLANE,boxBox:Et.types.BOX|Et.types.BOX,sphereBox:Et.types.SPHERE|Et.types.BOX,planeBox:Et.types.PLANE|Et.types.BOX,convexConvex:Et.types.CONVEXPOLYHEDRON,sphereConvex:Et.types.SPHERE|Et.types.CONVEXPOLYHEDRON,planeConvex:Et.types.PLANE|Et.types.CONVEXPOLYHEDRON,boxConvex:Et.types.BOX|Et.types.CONVEXPOLYHEDRON,sphereHeightfield:Et.types.SPHERE|Et.types.HEIGHTFIELD,boxHeightfield:Et.types.BOX|Et.types.HEIGHTFIELD,convexHeightfield:Et.types.CONVEXPOLYHEDRON|Et.types.HEIGHTFIELD,sphereParticle:Et.types.PARTICLE|Et.types.SPHERE,planeParticle:Et.types.PLANE|Et.types.PARTICLE,boxParticle:Et.types.BOX|Et.types.PARTICLE,convexParticle:Et.types.PARTICLE|Et.types.CONVEXPOLYHEDRON,cylinderCylinder:Et.types.CYLINDER,sphereCylinder:Et.types.SPHERE|Et.types.CYLINDER,planeCylinder:Et.types.PLANE|Et.types.CYLINDER,boxCylinder:Et.types.BOX|Et.types.CYLINDER,convexCylinder:Et.types.CONVEXPOLYHEDRON|Et.types.CYLINDER,heightfieldCylinder:Et.types.HEIGHTFIELD|Et.types.CYLINDER,particleCylinder:Et.types.PARTICLE|Et.types.CYLINDER,sphereTrimesh:Et.types.SPHERE|Et.types.TRIMESH,planeTrimesh:Et.types.PLANE|Et.types.TRIMESH};class cS{get[pe.sphereSphere](){return this.sphereSphere}get[pe.spherePlane](){return this.spherePlane}get[pe.boxBox](){return this.boxBox}get[pe.sphereBox](){return this.sphereBox}get[pe.planeBox](){return this.planeBox}get[pe.convexConvex](){return this.convexConvex}get[pe.sphereConvex](){return this.sphereConvex}get[pe.planeConvex](){return this.planeConvex}get[pe.boxConvex](){return this.boxConvex}get[pe.sphereHeightfield](){return this.sphereHeightfield}get[pe.boxHeightfield](){return this.boxHeightfield}get[pe.convexHeightfield](){return this.convexHeightfield}get[pe.sphereParticle](){return this.sphereParticle}get[pe.planeParticle](){return this.planeParticle}get[pe.boxParticle](){return this.boxParticle}get[pe.convexParticle](){return this.convexParticle}get[pe.cylinderCylinder](){return this.convexConvex}get[pe.sphereCylinder](){return this.sphereConvex}get[pe.planeCylinder](){return this.planeConvex}get[pe.boxCylinder](){return this.boxConvex}get[pe.convexCylinder](){return this.convexConvex}get[pe.heightfieldCylinder](){return this.heightfieldCylinder}get[pe.particleCylinder](){return this.particleCylinder}get[pe.sphereTrimesh](){return this.sphereTrimesh}get[pe.planeTrimesh](){return this.planeTrimesh}constructor(t){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new lS,this.world=t,this.currentContactMaterial=t.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(t,e,i,n,s,r){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=t,a.bj=e):a=new WM(t,e),a.enabled=t.collisionResponse&&e.collisionResponse&&i.collisionResponse&&n.collisionResponse;const l=this.currentContactMaterial;a.restitution=l.restitution,a.setSpookParams(l.contactEquationStiffness,l.contactEquationRelaxation,this.world.dt);const c=i.material||t.material,h=n.material||e.material;return c&&h&&c.restitution>=0&&h.restitution>=0&&(a.restitution=c.restitution*h.restitution),a.si=s||i,a.sj=r||n,a}createFrictionEquationsFromContact(t,e){const i=t.bi,n=t.bj,s=t.si,r=t.sj,a=this.world,l=this.currentContactMaterial;let c=l.friction;const h=s.material||i.material,u=r.material||n.material;if(h&&u&&h.friction>=0&&u.friction>=0&&(c=h.friction*u.friction),c>0){const d=c*(a.frictionGravity||a.gravity).length();let f=i.invMass+n.invMass;f>0&&(f=1/f);const p=this.frictionEquationPool,y=p.length?p.pop():new rf(i,n,d*f),m=p.length?p.pop():new rf(i,n,d*f);return y.bi=m.bi=i,y.bj=m.bj=n,y.minForce=m.minForce=-d*f,y.maxForce=m.maxForce=d*f,y.ri.copy(t.ri),y.rj.copy(t.rj),m.ri.copy(t.ri),m.rj.copy(t.rj),t.ni.tangents(y.t,m.t),y.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),m.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),y.enabled=m.enabled=t.enabled,e.push(y,m),!0}return!1}createFrictionFromAverage(t){let e=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(e,this.frictionResult)||t===1)return;const i=this.frictionResult[this.frictionResult.length-2],n=this.frictionResult[this.frictionResult.length-1];Zn.setZero(),ks.setZero(),Vs.setZero();const s=e.bi;e.bj;for(let a=0;a!==t;a++)e=this.result[this.result.length-1-a],e.bi!==s?(Zn.vadd(e.ni,Zn),ks.vadd(e.ri,ks),Vs.vadd(e.rj,Vs)):(Zn.vsub(e.ni,Zn),ks.vadd(e.rj,ks),Vs.vadd(e.ri,Vs));const r=1/t;ks.scale(r,i.ri),Vs.scale(r,i.rj),n.ri.copy(i.ri),n.rj.copy(i.rj),Zn.normalize(),Zn.tangents(i.t,n.t)}getContacts(t,e,i,n,s,r,a){this.contactPointPool=s,this.frictionEquationPool=a,this.result=n,this.frictionResult=r;const l=uS,c=fS,h=hS,u=dS;for(let d=0,f=t.length;d!==f;d++){const p=t[d],y=e[d];let m=null;p.material&&y.material&&(m=i.getContactMaterial(p.material,y.material)||null);const g=p.type&Tt.KINEMATIC&&y.type&Tt.STATIC||p.type&Tt.STATIC&&y.type&Tt.KINEMATIC||p.type&Tt.KINEMATIC&&y.type&Tt.KINEMATIC;for(let x=0;x<p.shapes.length;x++){p.quaternion.mult(p.shapeOrientations[x],l),p.quaternion.vmult(p.shapeOffsets[x],h),h.vadd(p.position,h);const v=p.shapes[x];for(let _=0;_<y.shapes.length;_++){y.quaternion.mult(y.shapeOrientations[_],c),y.quaternion.vmult(y.shapeOffsets[_],u),u.vadd(y.position,u);const A=y.shapes[_];if(!(v.collisionFilterMask&A.collisionFilterGroup&&A.collisionFilterMask&v.collisionFilterGroup)||h.distanceTo(u)>v.boundingSphereRadius+A.boundingSphereRadius)continue;let w=null;v.material&&A.material&&(w=i.getContactMaterial(v.material,A.material)||null),this.currentContactMaterial=w||m||i.defaultContactMaterial;const T=v.type|A.type,P=this[T];if(P){let M=!1;v.type<A.type?M=P.call(this,v,A,h,u,l,c,p,y,v,A,g):M=P.call(this,A,v,u,h,c,l,y,p,v,A,g),M&&g&&(i.shapeOverlapKeeper.set(v.id,A.id),i.bodyOverlapKeeper.set(p.id,y.id))}}}}}sphereSphere(t,e,i,n,s,r,a,l,c,h,u){if(u)return i.distanceSquared(n)<(t.radius+e.radius)**2;const d=this.createContactEquation(a,l,t,e,c,h);n.vsub(i,d.ni),d.ni.normalize(),d.ri.copy(d.ni),d.rj.copy(d.ni),d.ri.scale(t.radius,d.ri),d.rj.scale(-e.radius,d.rj),d.ri.vadd(i,d.ri),d.ri.vsub(a.position,d.ri),d.rj.vadd(n,d.rj),d.rj.vsub(l.position,d.rj),this.result.push(d),this.createFrictionEquationsFromContact(d,this.frictionResult)}spherePlane(t,e,i,n,s,r,a,l,c,h,u){const d=this.createContactEquation(a,l,t,e,c,h);if(d.ni.set(0,0,1),r.vmult(d.ni,d.ni),d.ni.negate(d.ni),d.ni.normalize(),d.ni.scale(t.radius,d.ri),i.vsub(n,pa),d.ni.scale(d.ni.dot(pa),of),pa.vsub(of,d.rj),-pa.dot(d.ni)<=t.radius){if(u)return!0;const f=d.ri,p=d.rj;f.vadd(i,f),f.vsub(a.position,f),p.vadd(n,p),p.vsub(l.position,p),this.result.push(d),this.createFrictionEquationsFromContact(d,this.frictionResult)}}boxBox(t,e,i,n,s,r,a,l,c,h,u){return t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e.convexPolyhedronRepresentation,i,n,s,r,a,l,t,e,u)}sphereBox(t,e,i,n,s,r,a,l,c,h,u){const d=this.v3pool,f=zS;i.vsub(n,ma),e.getSideNormals(f,r);const p=t.radius;let y=!1;const m=VS,g=GS,x=HS;let v=null,_=0,A=0,w=0,T=null;for(let D=0,$=f.length;D!==$&&y===!1;D++){const G=OS;G.copy(f[D]);const Q=G.length();G.normalize();const mt=ma.dot(G);if(mt<Q+p&&mt>0){const dt=BS,ct=FS;dt.copy(f[(D+1)%3]),ct.copy(f[(D+2)%3]);const Kt=dt.length(),Y=ct.length();dt.normalize(),ct.normalize();const rt=ma.dot(dt),bt=ma.dot(ct);if(rt<Kt&&rt>-Kt&&bt<Y&&bt>-Y){const ht=Math.abs(mt-Q-p);if((T===null||ht<T)&&(T=ht,A=rt,w=bt,v=Q,m.copy(G),g.copy(dt),x.copy(ct),_++,u))return!0}}}if(_){y=!0;const D=this.createContactEquation(a,l,t,e,c,h);m.scale(-p,D.ri),D.ni.copy(m),D.ni.negate(D.ni),m.scale(v,m),g.scale(A,g),m.vadd(g,m),x.scale(w,x),m.vadd(x,D.rj),D.ri.vadd(i,D.ri),D.ri.vsub(a.position,D.ri),D.rj.vadd(n,D.rj),D.rj.vsub(l.position,D.rj),this.result.push(D),this.createFrictionEquationsFromContact(D,this.frictionResult)}let P=d.get();const M=kS;for(let D=0;D!==2&&!y;D++)for(let $=0;$!==2&&!y;$++)for(let G=0;G!==2&&!y;G++)if(P.set(0,0,0),D?P.vadd(f[0],P):P.vsub(f[0],P),$?P.vadd(f[1],P):P.vsub(f[1],P),G?P.vadd(f[2],P):P.vsub(f[2],P),n.vadd(P,M),M.vsub(i,M),M.lengthSquared()<p*p){if(u)return!0;y=!0;const Q=this.createContactEquation(a,l,t,e,c,h);Q.ri.copy(M),Q.ri.normalize(),Q.ni.copy(Q.ri),Q.ri.scale(p,Q.ri),Q.rj.copy(P),Q.ri.vadd(i,Q.ri),Q.ri.vsub(a.position,Q.ri),Q.rj.vadd(n,Q.rj),Q.rj.vsub(l.position,Q.rj),this.result.push(Q),this.createFrictionEquationsFromContact(Q,this.frictionResult)}d.release(P),P=null;const b=d.get(),I=d.get(),k=d.get(),N=d.get(),B=d.get(),F=f.length;for(let D=0;D!==F&&!y;D++)for(let $=0;$!==F&&!y;$++)if(D%3!==$%3){f[$].cross(f[D],b),b.normalize(),f[D].vadd(f[$],I),k.copy(i),k.vsub(I,k),k.vsub(n,k);const G=k.dot(b);b.scale(G,N);let Q=0;for(;Q===D%3||Q===$%3;)Q++;B.copy(i),B.vsub(N,B),B.vsub(I,B),B.vsub(n,B);const mt=Math.abs(G),dt=B.length();if(mt<f[Q].length()&&dt<p){if(u)return!0;y=!0;const ct=this.createContactEquation(a,l,t,e,c,h);I.vadd(N,ct.rj),ct.rj.copy(ct.rj),B.negate(ct.ni),ct.ni.normalize(),ct.ri.copy(ct.rj),ct.ri.vadd(n,ct.ri),ct.ri.vsub(i,ct.ri),ct.ri.normalize(),ct.ri.scale(p,ct.ri),ct.ri.vadd(i,ct.ri),ct.ri.vsub(a.position,ct.ri),ct.rj.vadd(n,ct.rj),ct.rj.vsub(l.position,ct.rj),this.result.push(ct),this.createFrictionEquationsFromContact(ct,this.frictionResult)}}d.release(b,I,k,N,B)}planeBox(t,e,i,n,s,r,a,l,c,h,u){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,e.convexPolyhedronRepresentation.id=e.id,this.planeConvex(t,e.convexPolyhedronRepresentation,i,n,s,r,a,l,t,e,u)}convexConvex(t,e,i,n,s,r,a,l,c,h,u,d,f){const p=sE;if(!(i.distanceTo(n)>t.boundingSphereRadius+e.boundingSphereRadius)&&t.findSeparatingAxis(e,i,s,n,r,p,d,f)){const y=[],m=rE;t.clipAgainstHull(i,s,e,n,r,p,-100,100,y);let g=0;for(let x=0;x!==y.length;x++){if(u)return!0;const v=this.createContactEquation(a,l,t,e,c,h),_=v.ri,A=v.rj;p.negate(v.ni),y[x].normal.negate(m),m.scale(y[x].depth,m),y[x].point.vadd(m,_),A.copy(y[x].point),_.vsub(i,_),A.vsub(n,A),_.vadd(i,_),_.vsub(a.position,_),A.vadd(n,A),A.vsub(l.position,A),this.result.push(v),g++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(v,this.frictionResult)}this.enableFrictionReduction&&g&&this.createFrictionFromAverage(g)}}sphereConvex(t,e,i,n,s,r,a,l,c,h,u){const d=this.v3pool;i.vsub(n,WS);const f=e.faceNormals,p=e.faces,y=e.vertices,m=t.radius;let g=!1;for(let x=0;x!==y.length;x++){const v=y[x],_=YS;r.vmult(v,_),n.vadd(_,_);const A=$S;if(_.vsub(i,A),A.lengthSquared()<m*m){if(u)return!0;g=!0;const w=this.createContactEquation(a,l,t,e,c,h);w.ri.copy(A),w.ri.normalize(),w.ni.copy(w.ri),w.ri.scale(m,w.ri),_.vsub(n,w.rj),w.ri.vadd(i,w.ri),w.ri.vsub(a.position,w.ri),w.rj.vadd(n,w.rj),w.rj.vsub(l.position,w.rj),this.result.push(w),this.createFrictionEquationsFromContact(w,this.frictionResult);return}}for(let x=0,v=p.length;x!==v&&g===!1;x++){const _=f[x],A=p[x],w=ZS;r.vmult(_,w);const T=jS;r.vmult(y[A[0]],T),T.vadd(n,T);const P=KS;w.scale(-m,P),i.vadd(P,P);const M=JS;P.vsub(T,M);const b=M.dot(w),I=QS;if(i.vsub(T,I),b<0&&I.dot(w)>0){const k=[];for(let N=0,B=A.length;N!==B;N++){const F=d.get();r.vmult(y[A[N]],F),n.vadd(F,F),k.push(F)}if(US(k,w,i)){if(u)return!0;g=!0;const N=this.createContactEquation(a,l,t,e,c,h);w.scale(-m,N.ri),w.negate(N.ni);const B=d.get();w.scale(-b,B);const F=d.get();w.scale(-m,F),i.vsub(n,N.rj),N.rj.vadd(F,N.rj),N.rj.vadd(B,N.rj),N.rj.vadd(n,N.rj),N.rj.vsub(l.position,N.rj),N.ri.vadd(i,N.ri),N.ri.vsub(a.position,N.ri),d.release(B),d.release(F),this.result.push(N),this.createFrictionEquationsFromContact(N,this.frictionResult);for(let D=0,$=k.length;D!==$;D++)d.release(k[D]);return}else for(let N=0;N!==A.length;N++){const B=d.get(),F=d.get();r.vmult(y[A[(N+1)%A.length]],B),r.vmult(y[A[(N+2)%A.length]],F),n.vadd(B,B),n.vadd(F,F);const D=qS;F.vsub(B,D);const $=XS;D.unit($);const G=d.get(),Q=d.get();i.vsub(B,Q);const mt=Q.dot($);$.scale(mt,G),G.vadd(B,G);const dt=d.get();if(G.vsub(i,dt),mt>0&&mt*mt<D.lengthSquared()&&dt.lengthSquared()<m*m){if(u)return!0;const ct=this.createContactEquation(a,l,t,e,c,h);G.vsub(n,ct.rj),G.vsub(i,ct.ni),ct.ni.normalize(),ct.ni.scale(m,ct.ri),ct.rj.vadd(n,ct.rj),ct.rj.vsub(l.position,ct.rj),ct.ri.vadd(i,ct.ri),ct.ri.vsub(a.position,ct.ri),this.result.push(ct),this.createFrictionEquationsFromContact(ct,this.frictionResult);for(let Kt=0,Y=k.length;Kt!==Y;Kt++)d.release(k[Kt]);d.release(B),d.release(F),d.release(G),d.release(dt),d.release(Q);return}d.release(B),d.release(F),d.release(G),d.release(dt),d.release(Q)}for(let N=0,B=k.length;N!==B;N++)d.release(k[N])}}}planeConvex(t,e,i,n,s,r,a,l,c,h,u){const d=tE,f=eE;f.set(0,0,1),s.vmult(f,f);let p=0;const y=iE;for(let m=0;m!==e.vertices.length;m++)if(d.copy(e.vertices[m]),r.vmult(d,d),n.vadd(d,d),d.vsub(i,y),f.dot(y)<=0){if(u)return!0;const x=this.createContactEquation(a,l,t,e,c,h),v=nE;f.scale(f.dot(y),v),d.vsub(v,v),v.vsub(i,x.ri),x.ni.copy(f),d.vsub(n,x.rj),x.ri.vadd(i,x.ri),x.ri.vsub(a.position,x.ri),x.rj.vadd(n,x.rj),x.rj.vsub(l.position,x.rj),this.result.push(x),p++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(x,this.frictionResult)}this.enableFrictionReduction&&p&&this.createFrictionFromAverage(p)}boxConvex(t,e,i,n,s,r,a,l,c,h,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e,i,n,s,r,a,l,t,e,u)}sphereHeightfield(t,e,i,n,s,r,a,l,c,h,u){const d=e.data,f=t.radius,p=e.elementSize,y=yE,m=gE;re.pointToLocalFrame(n,r,i,m);let g=Math.floor((m.x-f)/p)-1,x=Math.ceil((m.x+f)/p)+1,v=Math.floor((m.y-f)/p)-1,_=Math.ceil((m.y+f)/p)+1;if(x<0||_<0||g>d.length||v>d[0].length)return;g<0&&(g=0),x<0&&(x=0),v<0&&(v=0),_<0&&(_=0),g>=d.length&&(g=d.length-1),x>=d.length&&(x=d.length-1),_>=d[0].length&&(_=d[0].length-1),v>=d[0].length&&(v=d[0].length-1);const A=[];e.getRectMinMax(g,v,x,_,A);const w=A[0],T=A[1];if(m.z-f>T||m.z+f<w)return;const P=this.result;for(let M=g;M<x;M++)for(let b=v;b<_;b++){const I=P.length;let k=!1;if(e.getConvexTrianglePillar(M,b,!1),re.pointToWorldFrame(n,r,e.pillarOffset,y),i.distanceTo(y)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(k=this.sphereConvex(t,e.pillarConvex,i,y,s,r,a,l,t,e,u)),u&&k||(e.getConvexTrianglePillar(M,b,!0),re.pointToWorldFrame(n,r,e.pillarOffset,y),i.distanceTo(y)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(k=this.sphereConvex(t,e.pillarConvex,i,y,s,r,a,l,t,e,u)),u&&k))return!0;if(P.length-I>2)return}}boxHeightfield(t,e,i,n,s,r,a,l,c,h,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexHeightfield(t.convexPolyhedronRepresentation,e,i,n,s,r,a,l,t,e,u)}convexHeightfield(t,e,i,n,s,r,a,l,c,h,u){const d=e.data,f=e.elementSize,p=t.boundingSphereRadius,y=pE,m=mE,g=fE;re.pointToLocalFrame(n,r,i,g);let x=Math.floor((g.x-p)/f)-1,v=Math.ceil((g.x+p)/f)+1,_=Math.floor((g.y-p)/f)-1,A=Math.ceil((g.y+p)/f)+1;if(v<0||A<0||x>d.length||_>d[0].length)return;x<0&&(x=0),v<0&&(v=0),_<0&&(_=0),A<0&&(A=0),x>=d.length&&(x=d.length-1),v>=d.length&&(v=d.length-1),A>=d[0].length&&(A=d[0].length-1),_>=d[0].length&&(_=d[0].length-1);const w=[];e.getRectMinMax(x,_,v,A,w);const T=w[0],P=w[1];if(!(g.z-p>P||g.z+p<T))for(let M=x;M<v;M++)for(let b=_;b<A;b++){let I=!1;if(e.getConvexTrianglePillar(M,b,!1),re.pointToWorldFrame(n,r,e.pillarOffset,y),i.distanceTo(y)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(I=this.convexConvex(t,e.pillarConvex,i,y,s,r,a,l,null,null,u,m,null)),u&&I||(e.getConvexTrianglePillar(M,b,!0),re.pointToWorldFrame(n,r,e.pillarOffset,y),i.distanceTo(y)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(I=this.convexConvex(t,e.pillarConvex,i,y,s,r,a,l,null,null,u,m,null)),u&&I))return!0}}sphereParticle(t,e,i,n,s,r,a,l,c,h,u){const d=cE;if(d.set(0,0,1),n.vsub(i,d),d.lengthSquared()<=t.radius*t.radius){if(u)return!0;const p=this.createContactEquation(l,a,e,t,c,h);d.normalize(),p.rj.copy(d),p.rj.scale(t.radius,p.rj),p.ni.copy(d),p.ni.negate(p.ni),p.ri.set(0,0,0),this.result.push(p),this.createFrictionEquationsFromContact(p,this.frictionResult)}}planeParticle(t,e,i,n,s,r,a,l,c,h,u){const d=oE;d.set(0,0,1),a.quaternion.vmult(d,d);const f=aE;if(n.vsub(a.position,f),d.dot(f)<=0){if(u)return!0;const y=this.createContactEquation(l,a,e,t,c,h);y.ni.copy(d),y.ni.negate(y.ni),y.ri.set(0,0,0);const m=lE;d.scale(d.dot(n),m),n.vsub(m,m),y.rj.copy(m),this.result.push(y),this.createFrictionEquationsFromContact(y,this.frictionResult)}}boxParticle(t,e,i,n,s,r,a,l,c,h,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexParticle(t.convexPolyhedronRepresentation,e,i,n,s,r,a,l,t,e,u)}convexParticle(t,e,i,n,s,r,a,l,c,h,u){let d=-1;const f=dE,p=uE;let y=null;const m=hE;if(m.copy(n),m.vsub(i,m),s.conjugate(af),af.vmult(m,m),t.pointIsInside(m)){t.worldVerticesNeedsUpdate&&t.computeWorldVertices(i,s),t.worldFaceNormalsNeedsUpdate&&t.computeWorldFaceNormals(s);for(let g=0,x=t.faces.length;g!==x;g++){const v=[t.worldVertices[t.faces[g][0]]],_=t.worldFaceNormals[g];n.vsub(v[0],lf);const A=-_.dot(lf);if(y===null||Math.abs(A)<Math.abs(y)){if(u)return!0;y=A,d=g,f.copy(_)}}if(d!==-1){const g=this.createContactEquation(l,a,e,t,c,h);f.scale(y,p),p.vadd(n,p),p.vsub(i,p),g.rj.copy(p),f.negate(g.ni),g.ri.set(0,0,0);const x=g.ri,v=g.rj;x.vadd(n,x),x.vsub(l.position,x),v.vadd(i,v),v.vsub(a.position,v),this.result.push(g),this.createFrictionEquationsFromContact(g,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(t,e,i,n,s,r,a,l,c,h,u){return this.convexHeightfield(e,t,n,i,r,s,l,a,c,h,u)}particleCylinder(t,e,i,n,s,r,a,l,c,h,u){return this.convexParticle(e,t,n,i,r,s,l,a,c,h,u)}sphereTrimesh(t,e,i,n,s,r,a,l,c,h,u){const d=bS,f=wS,p=MS,y=SS,m=ES,g=TS,x=PS,v=_S,_=xS,A=IS;re.pointToLocalFrame(n,r,i,m);const w=t.radius;x.lowerBound.set(m.x-w,m.y-w,m.z-w),x.upperBound.set(m.x+w,m.y+w,m.z+w),e.getTrianglesInAABB(x,A);const T=vS,P=t.radius*t.radius;for(let N=0;N<A.length;N++)for(let B=0;B<3;B++)if(e.getVertex(e.indices[A[N]*3+B],T),T.vsub(m,_),_.lengthSquared()<=P){if(v.copy(T),re.pointToWorldFrame(n,r,v,T),T.vsub(i,_),u)return!0;let F=this.createContactEquation(a,l,t,e,c,h);F.ni.copy(_),F.ni.normalize(),F.ri.copy(F.ni),F.ri.scale(t.radius,F.ri),F.ri.vadd(i,F.ri),F.ri.vsub(a.position,F.ri),F.rj.copy(T),F.rj.vsub(l.position,F.rj),this.result.push(F),this.createFrictionEquationsFromContact(F,this.frictionResult)}for(let N=0;N<A.length;N++)for(let B=0;B<3;B++){e.getVertex(e.indices[A[N]*3+B],d),e.getVertex(e.indices[A[N]*3+(B+1)%3],f),f.vsub(d,p),m.vsub(f,g);const F=g.dot(p);m.vsub(d,g);let D=g.dot(p);if(D>0&&F<0&&(m.vsub(d,g),y.copy(p),y.normalize(),D=g.dot(y),y.scale(D,g),g.vadd(d,g),g.distanceTo(m)<t.radius)){if(u)return!0;const G=this.createContactEquation(a,l,t,e,c,h);g.vsub(m,G.ni),G.ni.normalize(),G.ni.scale(t.radius,G.ri),G.ri.vadd(i,G.ri),G.ri.vsub(a.position,G.ri),re.pointToWorldFrame(n,r,g,g),g.vsub(l.position,G.rj),re.vectorToWorldFrame(r,G.ni,G.ni),re.vectorToWorldFrame(r,G.ri,G.ri),this.result.push(G),this.createFrictionEquationsFromContact(G,this.frictionResult)}}const M=AS,b=CS,I=RS,k=yS;for(let N=0,B=A.length;N!==B;N++){e.getTriangleVertices(A[N],M,b,I),e.getNormal(A[N],k),m.vsub(M,g);let F=g.dot(k);if(k.scale(F,g),m.vsub(g,g),F=g.distanceTo(m),Ae.pointInTriangle(g,M,b,I)&&F<t.radius){if(u)return!0;let D=this.createContactEquation(a,l,t,e,c,h);g.vsub(m,D.ni),D.ni.normalize(),D.ni.scale(t.radius,D.ri),D.ri.vadd(i,D.ri),D.ri.vsub(a.position,D.ri),re.pointToWorldFrame(n,r,g,g),g.vsub(l.position,D.rj),re.vectorToWorldFrame(r,D.ni,D.ni),re.vectorToWorldFrame(r,D.ri,D.ri),this.result.push(D),this.createFrictionEquationsFromContact(D,this.frictionResult)}}A.length=0}planeTrimesh(t,e,i,n,s,r,a,l,c,h,u){const d=new S,f=pS;f.set(0,0,1),s.vmult(f,f);for(let p=0;p<e.vertices.length/3;p++){e.getVertex(p,d);const y=new S;y.copy(d),re.pointToWorldFrame(n,r,y,d);const m=mS;if(d.vsub(i,m),f.dot(m)<=0){if(u)return!0;const x=this.createContactEquation(a,l,t,e,c,h);x.ni.copy(f);const v=gS;f.scale(m.dot(f),v),d.vsub(v,v),x.ri.copy(v),x.ri.vsub(a.position,x.ri),x.rj.copy(d),x.rj.vsub(l.position,x.rj),this.result.push(x),this.createFrictionEquationsFromContact(x,this.frictionResult)}}}}const Zn=new S,ks=new S,Vs=new S,hS=new S,dS=new S,uS=new Re,fS=new Re,pS=new S,mS=new S,gS=new S,yS=new S,xS=new S;new S;const vS=new S,_S=new S,bS=new S,wS=new S,MS=new S,SS=new S,ES=new S,TS=new S,AS=new S,CS=new S,RS=new S,PS=new mi,IS=[],pa=new S,of=new S,LS=new S,NS=new S,DS=new S;function US(o,t,e){let i=null;const n=o.length;for(let s=0;s!==n;s++){const r=o[s],a=LS;o[(s+1)%n].vsub(r,a);const l=NS;a.cross(t,l);const c=DS;e.vsub(r,c);const h=l.dot(c);if(i===null||h>0&&i===!0||h<=0&&i===!1){i===null&&(i=h>0);continue}else return!1}return!0}const ma=new S,OS=new S,BS=new S,FS=new S,zS=[new S,new S,new S,new S,new S,new S],kS=new S,VS=new S,GS=new S,HS=new S,WS=new S,qS=new S,XS=new S,$S=new S,YS=new S,ZS=new S,jS=new S,KS=new S,JS=new S,QS=new S;new S;new S;const tE=new S,eE=new S,iE=new S,nE=new S,sE=new S,rE=new S,oE=new S,aE=new S,lE=new S,cE=new S,af=new Re,hE=new S;new S;const dE=new S,lf=new S,uE=new S,fE=new S,pE=new S,mE=[0],gE=new S,yE=new S;class cf{constructor(){this.current=[],this.previous=[]}getKey(t,e){if(e<t){const i=e;e=t,t=i}return t<<16|e}set(t,e){const i=this.getKey(t,e),n=this.current;let s=0;for(;i>n[s];)s++;if(i!==n[s]){for(let r=n.length-1;r>=s;r--)n[r+1]=n[r];n[s]=i}}tick(){const t=this.current;this.current=this.previous,this.previous=t,this.current.length=0}getDiff(t,e){const i=this.current,n=this.previous,s=i.length,r=n.length;let a=0;for(let l=0;l<s;l++){let c=!1;const h=i[l];for(;h>n[a];)a++;c=h===n[a],c||hf(t,h)}a=0;for(let l=0;l<r;l++){let c=!1;const h=n[l];for(;h>i[a];)a++;c=i[a]===h,c||hf(e,h)}}}function hf(o,t){o.push((t&4294901760)>>16,t&65535)}const lc=(o,t)=>o<t?`${o}-${t}`:`${t}-${o}`;class xE{constructor(){this.data={keys:[]}}get(t,e){const i=lc(t,e);return this.data[i]}set(t,e,i){const n=lc(t,e);this.get(t,e)||this.data.keys.push(n),this.data[n]=i}delete(t,e){const i=lc(t,e),n=this.data.keys.indexOf(i);n!==-1&&this.data.keys.splice(n,1),delete this.data[i]}reset(){const t=this.data,e=t.keys;for(;e.length>0;){const i=e.pop();delete t[i]}}}class vE extends Im{constructor(t){t===void 0&&(t={}),super(),this.dt=-1,this.allowSleep=!!t.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=t.quatNormalizeSkip!==void 0?t.quatNormalizeSkip:0,this.quatNormalizeFast=t.quatNormalizeFast!==void 0?t.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new S,t.gravity&&this.gravity.copy(t.gravity),t.frictionGravity&&(this.frictionGravity=new S,this.frictionGravity.copy(t.frictionGravity)),this.broadphase=t.broadphase!==void 0?t.broadphase:new EM,this.bodies=[],this.hasActiveBodies=!1,this.solver=t.solver!==void 0?t.solver:new nS,this.constraints=[],this.narrowphase=new cS(this),this.collisionMatrix=new Yu,this.collisionMatrixPrevious=new Yu,this.bodyOverlapKeeper=new cf,this.shapeOverlapKeeper=new cf,this.contactmaterials=[],this.contactMaterialTable=new xE,this.defaultMaterial=new mo("default"),this.defaultContactMaterial=new dl(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(t,e){return this.contactMaterialTable.get(t.id,e.id)}collisionMatrixTick(){const t=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=t,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(t){this.constraints.push(t)}removeConstraint(t){const e=this.constraints.indexOf(t);e!==-1&&this.constraints.splice(e,1)}rayTest(t,e,i){i instanceof Fa?this.raycastClosest(t,e,{skipBackfaces:!0},i):this.raycastAll(t,e,{skipBackfaces:!0},i)}raycastAll(t,e,i,n){return i===void 0&&(i={}),i.mode=Ae.ALL,i.from=t,i.to=e,i.callback=n,cc.intersectWorld(this,i)}raycastAny(t,e,i,n){return i===void 0&&(i={}),i.mode=Ae.ANY,i.from=t,i.to=e,i.result=n,cc.intersectWorld(this,i)}raycastClosest(t,e,i,n){return i===void 0&&(i={}),i.mode=Ae.CLOSEST,i.from=t,i.to=e,i.result=n,cc.intersectWorld(this,i)}addBody(t){this.bodies.includes(t)||(t.index=this.bodies.length,this.bodies.push(t),t.world=this,t.initPosition.copy(t.position),t.initVelocity.copy(t.velocity),t.timeLastSleepy=this.time,t instanceof Tt&&(t.initAngularVelocity.copy(t.angularVelocity),t.initQuaternion.copy(t.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=t,this.idToBodyMap[t.id]=t,this.dispatchEvent(this.addBodyEvent))}removeBody(t){t.world=null;const e=this.bodies.length-1,i=this.bodies,n=i.indexOf(t);if(n!==-1){i.splice(n,1);for(let s=0;s!==i.length;s++)i[s].index=s;this.collisionMatrix.setNumObjects(e),this.removeBodyEvent.body=t,delete this.idToBodyMap[t.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(t){return this.idToBodyMap[t]}getShapeById(t){const e=this.bodies;for(let i=0;i<e.length;i++){const n=e[i].shapes;for(let s=0;s<n.length;s++){const r=n[s];if(r.id===t)return r}}return null}addContactMaterial(t){this.contactmaterials.push(t),this.contactMaterialTable.set(t.materials[0].id,t.materials[1].id,t)}removeContactMaterial(t){const e=this.contactmaterials.indexOf(t);e!==-1&&(this.contactmaterials.splice(e,1),this.contactMaterialTable.delete(t.materials[0].id,t.materials[1].id))}fixedStep(t,e){t===void 0&&(t=1/60),e===void 0&&(e=10);const i=Le.now()/1e3;if(!this.lastCallTime)this.step(t,void 0,e);else{const n=i-this.lastCallTime;this.step(t,n,e)}this.lastCallTime=i}step(t,e,i){if(i===void 0&&(i=10),e===void 0)this.internalStep(t),this.time+=t;else{this.accumulator+=e;const n=Le.now();let s=0;for(;this.accumulator>=t&&s<i&&(this.internalStep(t),this.accumulator-=t,s++,!(Le.now()-n>t*1e3)););this.accumulator=this.accumulator%t;const r=this.accumulator/t;for(let a=0;a!==this.bodies.length;a++){const l=this.bodies[a];l.previousPosition.lerp(l.position,r,l.interpolatedPosition),l.previousQuaternion.slerp(l.quaternion,r,l.interpolatedQuaternion),l.previousQuaternion.normalize()}this.time+=e}}internalStep(t){this.dt=t;const e=this.contacts,i=SE,n=EE,s=this.bodies.length,r=this.bodies,a=this.solver,l=this.gravity,c=this.doProfiling,h=this.profile,u=Tt.DYNAMIC;let d=-1/0;const f=this.constraints,p=ME;l.length();const y=l.x,m=l.y,g=l.z;let x=0;for(c&&(d=Le.now()),x=0;x!==s;x++){const N=r[x];if(N.type===u){const B=N.force,F=N.mass;B.x+=F*y,B.y+=F*m,B.z+=F*g}}for(let N=0,B=this.subsystems.length;N!==B;N++)this.subsystems[N].update();c&&(d=Le.now()),i.length=0,n.length=0,this.broadphase.collisionPairs(this,i,n),c&&(h.broadphase=Le.now()-d);let v=f.length;for(x=0;x!==v;x++){const N=f[x];if(!N.collideConnected)for(let B=i.length-1;B>=0;B-=1)(N.bodyA===i[B]&&N.bodyB===n[B]||N.bodyB===i[B]&&N.bodyA===n[B])&&(i.splice(B,1),n.splice(B,1))}this.collisionMatrixTick(),c&&(d=Le.now());const _=wE,A=e.length;for(x=0;x!==A;x++)_.push(e[x]);e.length=0;const w=this.frictionEquations.length;for(x=0;x!==w;x++)p.push(this.frictionEquations[x]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(i,n,this,e,_,this.frictionEquations,p),c&&(h.narrowphase=Le.now()-d),c&&(d=Le.now()),x=0;x<this.frictionEquations.length;x++)a.addEquation(this.frictionEquations[x]);const T=e.length;for(let N=0;N!==T;N++){const B=e[N],F=B.bi,D=B.bj,$=B.si,G=B.sj;let Q;if(F.material&&D.material?Q=this.getContactMaterial(F.material,D.material)||this.defaultContactMaterial:Q=this.defaultContactMaterial,Q.friction,F.material&&D.material&&(F.material.friction>=0&&D.material.friction>=0&&F.material.friction*D.material.friction,F.material.restitution>=0&&D.material.restitution>=0&&(B.restitution=F.material.restitution*D.material.restitution)),a.addEquation(B),F.allowSleep&&F.type===Tt.DYNAMIC&&F.sleepState===Tt.SLEEPING&&D.sleepState===Tt.AWAKE&&D.type!==Tt.STATIC){const mt=D.velocity.lengthSquared()+D.angularVelocity.lengthSquared(),dt=D.sleepSpeedLimit**2;mt>=dt*2&&(F.wakeUpAfterNarrowphase=!0)}if(D.allowSleep&&D.type===Tt.DYNAMIC&&D.sleepState===Tt.SLEEPING&&F.sleepState===Tt.AWAKE&&F.type!==Tt.STATIC){const mt=F.velocity.lengthSquared()+F.angularVelocity.lengthSquared(),dt=F.sleepSpeedLimit**2;mt>=dt*2&&(D.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(F,D,!0),this.collisionMatrixPrevious.get(F,D)||(xr.body=D,xr.contact=B,F.dispatchEvent(xr),xr.body=F,D.dispatchEvent(xr)),this.bodyOverlapKeeper.set(F.id,D.id),this.shapeOverlapKeeper.set($.id,G.id)}for(this.emitContactEvents(),c&&(h.makeContactConstraints=Le.now()-d,d=Le.now()),x=0;x!==s;x++){const N=r[x];N.wakeUpAfterNarrowphase&&(N.wakeUp(),N.wakeUpAfterNarrowphase=!1)}for(v=f.length,x=0;x!==v;x++){const N=f[x];N.update();for(let B=0,F=N.equations.length;B!==F;B++){const D=N.equations[B];a.addEquation(D)}}a.solve(t,this),c&&(h.solve=Le.now()-d),a.removeAllEquations();const P=Math.pow;for(x=0;x!==s;x++){const N=r[x];if(N.type&u){const B=P(1-N.linearDamping,t),F=N.velocity;F.scale(B,F);const D=N.angularVelocity;if(D){const $=P(1-N.angularDamping,t);D.scale($,D)}}}this.dispatchEvent(bE),c&&(d=Le.now());const b=this.stepnumber%(this.quatNormalizeSkip+1)===0,I=this.quatNormalizeFast;for(x=0;x!==s;x++)r[x].integrate(t,b,I);this.clearForces(),this.broadphase.dirty=!0,c&&(h.integrate=Le.now()-d),this.stepnumber+=1,this.dispatchEvent(_E);let k=!0;if(this.allowSleep)for(k=!1,x=0;x!==s;x++){const N=r[x];N.sleepTick(this.time),N.sleepState!==Tt.SLEEPING&&(k=!0)}this.hasActiveBodies=k}emitContactEvents(){const t=this.hasAnyEventListener("beginContact"),e=this.hasAnyEventListener("endContact");if((t||e)&&this.bodyOverlapKeeper.getDiff(ji,Ki),t){for(let s=0,r=ji.length;s<r;s+=2)vr.bodyA=this.getBodyById(ji[s]),vr.bodyB=this.getBodyById(ji[s+1]),this.dispatchEvent(vr);vr.bodyA=vr.bodyB=null}if(e){for(let s=0,r=Ki.length;s<r;s+=2)_r.bodyA=this.getBodyById(Ki[s]),_r.bodyB=this.getBodyById(Ki[s+1]),this.dispatchEvent(_r);_r.bodyA=_r.bodyB=null}ji.length=Ki.length=0;const i=this.hasAnyEventListener("beginShapeContact"),n=this.hasAnyEventListener("endShapeContact");if((i||n)&&this.shapeOverlapKeeper.getDiff(ji,Ki),i){for(let s=0,r=ji.length;s<r;s+=2){const a=this.getShapeById(ji[s]),l=this.getShapeById(ji[s+1]);Ji.shapeA=a,Ji.shapeB=l,a&&(Ji.bodyA=a.body),l&&(Ji.bodyB=l.body),this.dispatchEvent(Ji)}Ji.bodyA=Ji.bodyB=Ji.shapeA=Ji.shapeB=null}if(n){for(let s=0,r=Ki.length;s<r;s+=2){const a=this.getShapeById(Ki[s]),l=this.getShapeById(Ki[s+1]);Qi.shapeA=a,Qi.shapeB=l,a&&(Qi.bodyA=a.body),l&&(Qi.bodyB=l.body),this.dispatchEvent(Qi)}Qi.bodyA=Qi.bodyB=Qi.shapeA=Qi.shapeB=null}}clearForces(){const t=this.bodies,e=t.length;for(let i=0;i!==e;i++){const n=t[i];n.force,n.torque,n.force.set(0,0,0),n.torque.set(0,0,0)}}}new mi;const cc=new Ae,Le=globalThis.performance||{};if(!Le.now){let o=Date.now();Le.timing&&Le.timing.navigationStart&&(o=Le.timing.navigationStart),Le.now=()=>Date.now()-o}new S;const _E={type:"postStep"},bE={type:"preStep"},xr={type:Tt.COLLIDE_EVENT_NAME,body:null,contact:null},wE=[],ME=[],SE=[],EE=[],ji=[],Ki=[],vr={type:"beginContact",bodyA:null,bodyB:null},_r={type:"endContact",bodyA:null,bodyB:null},Ji={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},Qi={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null};class TE{constructor(t,e,i,n){this.scene=t,this.world=e,this.camera=i,this.domElement=n,this.radius=.5,this.mass=1.5,this.createBall(),this.isDragging=!1,this.dragStart=new j,this.dragCurrent=new j,this.maxForce=25,this.forceMultiplier=.15,this.trajectoryPoints=30,this.trajectoryGeometry=new kt,this.trajectoryMaterial=new $e({color:65484,linewidth:3}),this.trajectoryLine=new fn(this.trajectoryGeometry,this.trajectoryMaterial),this.scene&&this.scene.add(this.trajectoryLine),this.trajectoryLine.visible=!1,this.initEventListeners()}createBall(){const t=new Nn(this.radius,32,32),e=new me({color:58879,metalness:.8,roughness:.2,emissive:13158});this.mesh=new Ct(t,e),this.mesh.castShadow=!0,this.scene&&this.scene.add(this.mesh);const i=new eS(this.radius),n=new mo({restitution:.85,friction:.2});this.body=new Tt({mass:this.mass,shape:i,material:n,position:new S(0,1,-8)}),this.world.addBody(this.body),this.updateMeshPosition()}updateMeshPosition(){this.mesh.position.copy(this.body.position),this.mesh.quaternion.copy(this.body.quaternion)}initEventListeners(){!this.domElement||typeof this.domElement.addEventListener!="function"||(this.domElement.addEventListener("pointerdown",t=>this.onPointerDown(t)),this.domElement.addEventListener("pointermove",t=>this.onPointerMove(t)),this.domElement.addEventListener("pointerup",()=>this.onPointerUp()))}onPointerDown(t){this.body.velocity.length()<.2&&(this.isDragging=!0,this.dragStart.set(t.clientX,t.clientY),this.dragCurrent.set(t.clientX,t.clientY),this.trajectoryLine.visible=!0)}onPointerMove(t){this.isDragging&&(this.dragCurrent.set(t.clientX,t.clientY),this.updateTrajectoryLine())}calculateForceVector(t,e){const i=new j().subVectors(t,e),n=i.length();if(n<5)return{x:0,y:0,z:0};const s=Math.min(n*this.forceMultiplier,this.maxForce),r=s/n;return{x:i.x*r,y:Math.max(s*.4,2),z:i.y*r}}onPointerUp(){if(!this.isDragging)return;this.isDragging=!1,this.trajectoryLine.visible=!1;const t=this.calculateForceVector(this.dragStart,this.dragCurrent);if(Math.hypot(t.x,t.y,t.z)>.5){const e=new S(t.x,t.y,t.z);this.body.applyImpulse(e,this.body.position)}}updateTrajectoryLine(){const t=new j().subVectors(this.dragStart,this.dragCurrent),e=Math.min(t.length()*this.forceMultiplier,this.maxForce),i=new R(t.x*.08/this.mass,Math.max(e*.4,2)/this.mass,-t.y*.08/this.mass),n=[];let s=new R().copy(this.body.position),r=i.clone();const a=new R(0,-9.81,0),l=.05;for(let c=0;c<this.trajectoryPoints;c++)n.push(s.clone()),s.addScaledVector(r,l),r.addScaledVector(a,l),s.y<this.radius&&(s.y=this.radius,r.y=-r.y*.85);this.trajectoryGeometry.setFromPoints(n)}applySlingshotImpulse(t){if(!t)return;const e=new S(t.x,t.y,t.z);this.body.applyImpulse(e,this.body.position)}resetBall(t={x:0,y:1,z:-8}){this.body.position.set(t.x,t.y,t.z),this.body.velocity.set(0,0,0),this.body.angularVelocity.set(0,0,0),this.updateMeshPosition()}}const jn={wall:2,bump:3,ramp:5,disco_lights:6,chocolate_cow:8,portal:10,hole:0},br={wall:{id:"wall",name:"Barrier Wall",category:"Structures",cost:jn.wall,description:"Solid cyber barrier wall block. Bounces incoming balls.",color:16711765,rotatable:!0,icon:"🧱",createMesh:(o=0)=>{const t=new Fe,e=new fe(1.8,1.8,1.8),i=new me({color:16711765,metalness:.7,roughness:.2,emissive:3342353}),n=new Ct(e,i);return n.position.y=.9,n.castShadow=!0,n.receiveShadow=!0,t.add(n),t.rotation.y=o*Math.PI/180,t}},ramp:{id:"ramp",name:"Speed Launch Ramp",category:"Physics",cost:jn.ramp,description:"Launches ball upward with high vertical velocity.",color:16755200,rotatable:!0,icon:"📐",createMesh:(o=0)=>{const t=new Fe,e=new Cn;e.moveTo(-.9,0),e.lineTo(.9,0),e.lineTo(.9,1.2),e.closePath();const i={depth:1.8,bevelEnabled:!1},n=new ho(e,i);n.center();const s=new me({color:16755200,metalness:.8,roughness:.2,emissive:4465152}),r=new Ct(n,s);return r.position.y=.6,r.castShadow=!0,r.receiveShadow=!0,t.add(r),t.rotation.y=o*Math.PI/180,t}},bump:{id:"bump",name:"Bumper Dome",category:"Physics",cost:jn.bump,description:"High-restitution bumper dome that reflects balls with extra force.",color:58879,rotatable:!1,icon:"🔘",createMesh:(o=0)=>{const t=new Fe,e=new Ti(.8,.9,.8,16),i=new me({color:58879,metalness:.9,roughness:.1,emissive:13124}),n=new Ct(e,i);n.position.y=.4,n.castShadow=!0,n.receiveShadow=!0,t.add(n);const s=new cn(.85,.05,8,24),r=new ge({color:65535}),a=new Ct(s,r);return a.rotation.x=Math.PI/2,a.position.y=.4,t.add(a),t.rotation.y=o*Math.PI/180,t}},portal:{id:"portal",name:"Portal Gateway",category:"Special",cost:jn.portal,description:"Teleports incoming balls to paired exit portal.",color:11141375,rotatable:!0,icon:"🌀",createMesh:(o=0)=>{const t=new Fe,e=new cn(.8,.12,16,32),i=new me({color:11141375,emissive:6684876,metalness:.8}),n=new Ct(e,i);n.position.y=.9,t.add(n);const s=new lo(.7,32),r=new ge({color:14483711,side:Ce,transparent:!0,opacity:.75}),a=new Ct(s,r);return a.position.y=.9,t.add(a),t.rotation.y=o*Math.PI/180,t}},chocolate_cow:{id:"chocolate_cow",name:"Chocolate Cow Hazard",category:"Hazards",cost:jn.chocolate_cow,description:"Spawns sticky chocolate splat zone that slows down incoming balls.",color:9127187,rotatable:!0,icon:"🐄",createMesh:(o=0)=>{const t=new Fe,e=new fe(1.4,1,1),i=new me({color:6041099,roughness:.8}),n=new Ct(e,i);n.position.y=.6,n.castShadow=!0,t.add(n);const s=new fe(.4,.4,1.02),r=new me({color:13808780}),a=new Ct(s,r);a.position.set(-.2,.6,0),t.add(a);const l=new Ti(.9,.9,.05,16),c=new me({color:4005383,roughness:.1}),h=new Ct(l,c);return h.position.y=.025,t.add(h),t.rotation.y=o*Math.PI/180,t}},disco_lights:{id:"disco_lights",name:"Disco Lights Tower",category:"Hazards",cost:jn.disco_lights,description:"Emits flashing laser beams and disco lighting to blind and distract attackers.",color:16776960,rotatable:!0,icon:"🪩",createMesh:(o=0)=>{const t=new Fe,e=new Ti(.1,.1,1.6,12),i=new me({color:8947848,metalness:.9}),n=new Ct(e,i);n.position.y=.8,t.add(n);const s=new Nn(.4,16,16),r=new me({color:16777215,metalness:1,roughness:0,emissive:4473856}),a=new Ct(s,r);return a.position.y=1.7,t.add(a),t.rotation.y=o*Math.PI/180,t}},hole:{id:"hole",name:"Target Hole",category:"Objectives",cost:jn.hole,description:"Winning target hole. Attacker must sink ball here to score.",color:65484,rotatable:!1,icon:"🕳️",createMesh:(o=0)=>{const t=new Fe,e=new Ti(.85,.85,.2,32),i=new ge({color:0}),n=new Ct(e,i);n.position.y=.05,t.add(n);const s=new cn(.85,.08,16,32),r=new ge({color:65484}),a=new Ct(s,r);return a.rotation.x=Math.PI/2,a.position.y=.11,t.add(a),t.rotation.y=o*Math.PI/180,t}}};class AE{constructor(){this.selectedItemId="wall"}selectItem(t){return br[t]?(this.selectedItemId=t,!0):!1}getSelectedItem(){return br[this.selectedItemId]}getItem(t){return br[t]||null}getAllItems(){return Object.values(br)}getItemsByCategory(t){return Object.values(br).filter(e=>e.category===t)}createMesh(t,e=0){const i=this.getItem(t);return i&&typeof i.createMesh=="function"?i.createMesh(e):null}}class CE{static buildBoundaryWalls(t=null,e=10,i=2,n={}){const s=n.wallHeight||7,r=n.wallThickness||.4;n.wallColor;const a=n.neonCyan||65484,l=n.neonMagenta||16711765,c=e*i/2,h=e*i,u=new Fe;u.name="BoundaryWallsGroup";const d=new me({color:2766160,metalness:.5,roughness:.5,emissive:1120295,emissiveIntensity:.4}),f=new ge({color:a}),p=new ge({color:l}),y=[{name:"NorthWall",pos:[0,s/2,-c],size:[h+r*2,s,r]},{name:"SouthWall",pos:[0,s/2,c],size:[h+r*2,s,r]},{name:"WestWall",pos:[-c,s/2,0],size:[r,s,h]},{name:"EastWall",pos:[c,s/2,0],size:[r,s,h]}];y.forEach((x,v)=>{const _=new fe(x.size[0],x.size[1],x.size[2]),A=new Ct(_,d);A.position.set(x.pos[0],x.pos[1],x.pos[2]),A.castShadow=!0,A.receiveShadow=!0,A.name=x.name,u.add(A);const w=x.size[0]>x.size[2],T=w?x.size[0]:x.size[2],P=w?new fe(T,.08,r*1.1):new fe(r*1.1,.08,T),M=v%2===0?f:p,b=new Ct(P,M);b.position.set(x.pos[0],s+.04,x.pos[1]),u.add(b)});const m=new fe(r*1.6,s*1.1,r*1.6);return[[-c,-c],[c,-c],[-c,c],[c,c]].forEach(([x,v])=>{const _=new Ct(m,d);_.position.set(x,s*1.1/2,v),_.castShadow=!0,u.add(_);const A=new fe(r*1.8,.15,r*1.8),w=new Ct(A,f);w.position.set(x,s*1.1+.075,v),u.add(w)}),t&&typeof t.add=="function"&&t.add(u),{group:u,wallsData:y}}}const hc=[{gx:5,gz:8},{gx:2,gz:8},{gx:7,gz:8},{gx:5,gz:5},{gx:2,gz:2},{gx:7,gz:2}];class RE{constructor(t=null,e=10,i=2){this.scene=t,this.roomSize=e,this.cellSize=i,this.gridMap=new Map,this.itemPalette=new AE,this.activeRotation=0,this.highlightMesh=null,this.boundaryGroup=null,this.scene&&(this.createFloorGrid(),this.createBoundaryWalls(),this.createHighlightCursor())}createFloorGrid(){if(!this.scene)return;const t=this.roomSize*this.cellSize,e=new Pm(t,this.roomSize,65484,1976635);e.position.set(0,.01,0),e.name="FloorGridHelper",this.scene.add(e);const i=new pi(t,t),n=new me({color:857120,roughness:.15,metalness:.92}),s=new Ct(i,n);s.rotation.x=-Math.PI/2,s.receiveShadow=!0,s.name="FloorPlane",this.scene.add(s)}createBoundaryWalls(){if(!this.scene)return;const t=CE.buildBoundaryWalls(this.scene,this.roomSize,this.cellSize);this.boundaryGroup=t.group}createHighlightCursor(){if(!this.scene)return;const t=new fe(this.cellSize*.95,.1,this.cellSize*.95),e=new ge({color:65484,wireframe:!0,transparent:!0,opacity:.8});this.highlightMesh=new Ct(t,e),this.highlightMesh.position.set(0,-100,0),this.scene.add(this.highlightMesh)}gridToWorld(t,e){const i=this.roomSize*this.cellSize/2-this.cellSize/2;return{x:t*this.cellSize-i,z:e*this.cellSize-i}}worldToGrid(t,e){const i=this.roomSize*this.cellSize/2-this.cellSize/2,n=Math.round((t+i)/this.cellSize),s=Math.round((e+i)/this.cellSize);return{gx:Math.max(0,Math.min(this.roomSize-1,n)),gz:Math.max(0,Math.min(this.roomSize-1,s))}}snapToGrid(t,e){const i=this.worldToGrid(t,e),n=this.gridToWorld(i.gx,i.gz);return{worldX:n.x,worldZ:n.z,gx:i.gx,gz:i.gz}}isWithinBounds(t,e){return Number.isInteger(t)&&Number.isInteger(e)&&t>=0&&t<this.roomSize&&e>=0&&e<this.roomSize}isPredefinedHoleSlot(t,e){return hc.some(i=>i.gx===t&&i.gz===e)}getPredefinedHoleSlots(){return[...hc]}setRotation(t){let e=Math.round(t)%360;e<0&&(e+=360),[0,90,180,270].includes(e)||(e=Math.round(e/90)*90%360),this.activeRotation=e}rotateActive(t=90){const e=t>=0?90:270;return this.setRotation(this.activeRotation+e),this.activeRotation}placePrefab(t,e,i,n=this.activeRotation){if(!this.isWithinBounds(e,i))return{success:!1,reason:`Grid position (${e}, ${i}) is out of bounds (0..${this.roomSize-1}).`};const s=this.itemPalette.getItem(t);if(!s)return{success:!1,reason:`Unknown prefab item type '${t}'.`};if(t==="hole"){if(!this.isPredefinedHoleSlot(e,i))return{success:!1,reason:`Target hole can only be placed on predefined target slots: ${JSON.stringify(hc)}`};this.gridMap.forEach((u,d)=>{if(u.type==="hole"){const[f,p]=d.split(",").map(Number);this.removePrefab(f,p)}})}const r=`${e},${i}`;this.gridMap.has(r)&&this.removePrefab(e,i);const a=[0,90,180,270].includes(n)?n:0,l=this.gridToWorld(e,i);let c=null;this.scene&&(c=this.itemPalette.createMesh(t,a),c&&(c.position.set(l.x,c.position.y||0,l.z),this.scene.add(c)));const h={id:r,type:t,gx:e,gz:i,rotation:a,cost:s.cost,mesh:c};return this.gridMap.set(r,h),{success:!0,item:h}}removePrefab(t,e){const i=`${t},${e}`;if(!this.gridMap.has(i))return!1;const n=this.gridMap.get(i);return n.mesh&&this.scene&&(this.scene.remove(n.mesh),n.mesh.traverse&&n.mesh.traverse(s=>{s.geometry&&s.geometry.dispose(),s.material&&(Array.isArray(s.material)?s.material.forEach(r=>r.dispose()):s.material.dispose())})),this.gridMap.delete(i),!0}movePrefab(t,e,i,n){const s=this.getItem(t,e);if(!s)return{success:!1,reason:"Source cell is empty."};const r=s.type,a=s.rotation;this.removePrefab(t,e);const l=this.placePrefab(r,i,n,a);return l.success?{success:!0}:(this.placePrefab(r,t,e,a),l)}rotatePrefab(t,e,i=90){const n=this.getItem(t,e);if(!n)return!1;const s=this.itemPalette.getItem(n.type);if(s&&!s.rotatable)return!1;const r=(n.rotation+(i>=0?90:270))%360;return this.placePrefab(n.type,t,e,r).success}getItem(t,e){return this.gridMap.get(`${t},${e}`)||null}getTargetHole(){for(const t of this.gridMap.values())if(t.type==="hole")return t;return null}clearGrid(){Array.from(this.gridMap.keys()).forEach(e=>{const[i,n]=e.split(",").map(Number);this.removePrefab(i,n)})}getAllItems(){return Array.from(this.gridMap.values()).map(t=>({type:t.type,gx:t.gx,gz:t.gz,rotation:t.rotation,cost:t.cost}))}updateHighlight(t,e,i=this.itemPalette.selectedItemId){if(!this.highlightMesh)return;const n=this.snapToGrid(t,e);this.highlightMesh.position.set(n.worldX,.06,n.worldZ);let s=this.isWithinBounds(n.gx,n.gz);i==="hole"&&(s=s&&this.isPredefinedHoleSlot(n.gx,n.gz)),this.highlightMesh.material&&this.highlightMesh.material.color.setHex(s?65484:16711765)}exportLayout(){return this.getAllItems()}loadLayout(t=[]){this.clearGrid();const e=[];let i=0;return Array.isArray(t)?(t.forEach((n,s)=>{if(!n||typeof n.type!="string"){e.push(`Item at index ${s} is missing a valid type.`);return}const r=this.placePrefab(n.type,n.gx,n.gz,n.rotation||0);r.success?i++:e.push(`Failed to place ${n.type} at (${n.gx}, ${n.gz}): ${r.reason}`)}),{success:e.length===0,loadedCount:i,errors:e}):{success:!1,loadedCount:0,errors:["Items must be an array."]}}}const df="strike-lords-ui-styles",H={bgCard:"rgba(12, 18, 34, 0.75)",borderNeonCyan:"rgba(0, 229, 255, 0.4)",borderNeonPink:"rgba(255, 0, 127, 0.4)",borderNeonGold:"rgba(255, 200, 0, 0.4)",textPrimary:"#ffffff",textCyan:"#00e5ff",textPink:"#ff007f",textGold:"#ffc800",textMuted:"#88aacc",fontMain:"'Inter', system-ui, -apple-system, sans-serif",shadowNeonCyan:"0 0 15px rgba(0, 229, 255, 0.35)",shadowNeonPink:"0 0 15px rgba(255, 0, 127, 0.35)",shadowNeonGold:"0 0 15px rgba(255, 200, 0, 0.35)",blurFilter:"blur(12px)"};function Ii(){if(document.getElementById(df))return;const o=document.createElement("style");o.id=df,o.textContent=`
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
    `,document.head.appendChild(o)}class PE{constructor(t={}){Ii(),this.container=t.container||document.body,this.maxShots=t.maxShots||5,this.remainingShots=t.remainingShots||5,this.raiderScore=t.raiderScore||0,this.defenderScore=t.defenderScore||0,this.leagueTier=t.leagueTier||"GOLD",this.turnPlayer=t.turnPlayer||"Player 1",this.isMyTurn=t.isMyTurn!==void 0?t.isMyTurn:!0,this.turnTimerSec=t.turnTimerSec||30,this.leaderboard=t.leaderboard||[{name:"CyberLord_99",faction:"Cyber Lords",sinks:4,points:1200},{name:"ViperX",faction:"Neon Vipers",sinks:3,points:950},{name:"RaidBoss_Alpha",faction:"Cyber Lords",sinks:2,points:700}],this.timerInterval=null,this.element=null,this.init()}init(){this.element=document.createElement("div"),this.element.id="sl-hud-overlay",this.element.style.cssText=`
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
        `,this.container.appendChild(this.element),this.renderShots(),this.renderLeaderboard(),this.startTimer()}renderShots(){const t=this.element.querySelector("#sl-shot-dots");if(!t)return;t.innerHTML="";for(let i=0;i<this.maxShots;i++){const n=document.createElement("div"),s=i<this.remainingShots;n.style.cssText=`
                flex: 1;
                height: 10px;
                border-radius: 4px;
                background: ${s?`linear-gradient(135deg, ${H.textCyan}, #0077ff)`:"rgba(255,255,255,0.1)"};
                border: 1px solid ${s?H.textCyan:"rgba(255,255,255,0.2)"};
                box-shadow: ${s?"0 0 8px rgba(0, 229, 255, 0.6)":"none"};
                transition: all 0.3s ease;
            `,t.appendChild(n)}const e=this.element.querySelector("#sl-shot-count-text");e&&(e.textContent=`${this.remainingShots}/${this.maxShots}`)}renderLeaderboard(){const t=this.element.querySelector("#sl-leaderboard-list");t&&(t.innerHTML="",this.leaderboard.forEach((e,i)=>{const n=document.createElement("div");n.style.cssText=`
                display: flex;
                justify-content: space-between;
                align-items: center;
                color: ${i===0?H.textGold:H.textPrimary};
            `,n.innerHTML=`
                <span style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 130px;">
                    ${i+1}. ${e.name}
                </span>
                <span class="sl-font-display" style="font-size: 0.75rem; color: ${H.textCyan}; font-weight: bold;">
                    ${e.points} pts
                </span>
            `,t.appendChild(n)}))}updateShots(t,e=this.maxShots){this.remainingShots=Math.max(0,t),this.maxShots=e,this.renderShots()}setTurn(t,e=!0,i=30){this.turnPlayer=t,this.isMyTurn=e,this.turnTimerSec=i;const n=this.element.querySelector("#sl-turn-title");n&&(n.textContent=e?"⚡ YOUR TURN (RAIDER)":`🛡️ ${t.toUpperCase()}'S TURN`,n.style.color=e?H.textCyan:H.textPink),this.startTimer()}startTimer(){this.timerInterval&&clearInterval(this.timerInterval);const t=this.element.querySelector("#sl-timer-bar"),e=this.element.querySelector("#sl-timer-text");let i=this.turnTimerSec;const n=()=>{if(e&&(e.textContent=`${i}s`),t){const s=i/this.turnTimerSec*100;t.style.width=`${s}%`,t.style.background=i<=5?H.textPink:H.textCyan}};n(),this.timerInterval=setInterval(()=>{i--,i<=0&&(i=0,clearInterval(this.timerInterval)),n()},1e3)}updateScore(t,e){this.raiderScore=t,this.defenderScore=e;const i=this.element.querySelector("#sl-score-raiders"),n=this.element.querySelector("#sl-score-defenders");i&&(i.textContent=t),n&&(n.textContent=e)}setLeaderboard(t){this.leaderboard=t,this.renderLeaderboard()}showMessage(t,e=3e3){const i=this.element.querySelector("#sl-hud-message"),n=this.element.querySelector("#sl-hud-message-text");!i||!n||(n.textContent=t,i.style.opacity="1",setTimeout(()=>{i.style.opacity="0"},e))}show(){this.element&&(this.element.style.display="flex")}hide(){this.element&&(this.element.style.display="none")}destroy(){this.timerInterval&&clearInterval(this.timerInterval),this.element&&this.element.parentNode&&this.element.parentNode.removeChild(this.element)}}class IE{constructor(t={}){Ii(),this.container=t.container||document.body,this.power=0,this.angle=0,this.visible=!1,this.locked=!1,this.element=null,this.init()}init(){this.element=document.createElement("div"),this.element.id="sl-slingshot-ui",this.element.style.cssText=`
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
        `,this.container.appendChild(this.element)}setCharge(t,e=0,i={x:0,y:0}){this.power=Math.min(100,Math.max(0,t)),this.angle=e;const n=this.element.querySelector("#sl-slingshot-fill"),s=this.element.querySelector("#sl-slingshot-pct"),r=this.element.querySelector("#sl-slingshot-angle"),a=this.element.querySelector("#sl-slingshot-arrow"),l=this.element.querySelector("#sl-slingshot-status");n&&(n.style.width=`${this.power}%`,this.power>=90?n.style.boxShadow=`0 0 18px ${H.textPink}`:this.power>=50?n.style.boxShadow=`0 0 14px ${H.textGold}`:n.style.boxShadow=`0 0 10px ${H.textCyan}`),s&&(s.textContent=`${Math.round(this.power)}%`,s.style.color=this.power>=90?H.textPink:this.power>=50?H.textGold:H.textCyan),r&&(r.textContent=`${Math.round(this.angle)}°`),a&&(a.style.transform=`rotate(${this.angle}deg)`),l&&(this.power>=95?(l.textContent="🔥 MAX POWER!",l.style.color=H.textPink):this.power>=60?(l.textContent="🎯 OPTIMAL",l.style.color=H.textGold):(l.textContent="CHARGING...",l.style.color=H.textCyan)),!this.visible&&this.power>0&&this.setVisible(!0)}setVisible(t){this.visible=t,this.element&&(this.element.style.opacity=t?"1":"0",this.element.style.transform=t?"translateX(-50%) translateY(0)":"translateX(-50%) translateY(20px)")}setLocked(t){this.locked=t;const e=this.element.querySelector("#sl-slingshot-status");e&&t&&(e.textContent="🔒 LAUNCHING!",e.style.color=H.textPink)}reset(){this.setCharge(0,0),this.setVisible(!1),this.locked=!1}destroy(){this.element&&this.element.parentNode&&this.element.parentNode.removeChild(this.element)}}class LE{constructor(t={}){Ii(),this.container=t.container||document.body,this.onSpinComplete=t.onSpinComplete||null,this.onTick=t.onTick||null,this.slices=[{label:"50 Gold",rarity:"Common",color:"#4a6572",pct:"50%"},{label:"Neon Cyber Skin",rarity:"Rare",color:"#00e5ff",pct:"30%"},{label:"Fire Trail FX",rarity:"Epic",color:"#a000ff",pct:"15%"},{label:"250 Gold",rarity:"Common",color:"#34495e",pct:"50%"},{label:"Legendary Ball",rarity:"Legendary",color:"#ffc800",pct:"4%"},{label:"Slime Trail",rarity:"Rare",color:"#00e5ff",pct:"30%"},{label:"MYTHIC CROWN SKIN",rarity:"Mythic",color:"#ff007f",pct:"1%"},{label:"100 Gold",rarity:"Common",color:"#4a6572",pct:"50%"}],this.spinning=!1,this.currentRotation=0,this.element=null,this.init()}init(){this.element=document.createElement("div"),this.element.id="sl-loot-wheel-modal",this.element.style.cssText=`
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
        `,this.container.appendChild(this.element),this.drawWheel(),this.element.querySelector("#sl-spin-btn").addEventListener("click",()=>this.spin()),this.element.querySelector("#sl-claim-btn").addEventListener("click",()=>{this.hide()})}drawWheel(){const t=this.element.querySelector("#sl-wheel-canvas");if(!t)return;const e=t.getContext("2d"),i=t.width/2,n=t.height/2,s=i-4,r=this.slices.length,a=Math.PI*2/r;e.clearRect(0,0,t.width,t.height),this.slices.forEach((l,c)=>{const h=c*a,u=h+a;e.beginPath(),e.moveTo(i,n),e.arc(i,n,s,h,u),e.closePath(),e.fillStyle=l.color,e.fill(),e.lineWidth=2,e.strokeStyle="rgba(5, 8, 17, 0.8)",e.stroke(),e.save(),e.translate(i,n),e.rotate(h+a/2),e.textAlign="right",e.fillStyle="#ffffff",e.font="bold 11px Orbitron, sans-serif",e.shadowColor="black",e.shadowBlur=4,e.fillText(l.label,s-15,4),e.restore()}),e.beginPath(),e.arc(i,n,25,0,Math.PI*2),e.fillStyle="#0c1222",e.fill(),e.lineWidth=3,e.strokeStyle="#00e5ff",e.stroke()}spin(t=null,e=null){if(this.spinning)return;this.spinning=!0;const i=this.element.querySelector("#sl-spin-btn"),n=this.element.querySelector("#sl-prize-box");i&&(i.style.display="none"),n&&(n.style.display="none");let s=0;if(t)s=this.slices.findIndex(m=>m.rarity.toLowerCase()===t.toLowerCase()),s===-1&&(s=0);else{const m=Math.random()*100;m<1?s=6:m<5?s=4:m<20?s=2:m<50?s=Math.random()>.5?1:5:s=Math.random()>.5?0:3}const r=360/this.slices.length,a=270-(s*r+r/2),l=5*360,c=this.currentRotation+l+(a-this.currentRotation%360),h=this.element.querySelector("#sl-wheel-canvas"),u=performance.now(),d=4e3,f=this.currentRotation;let p=f;const y=m=>{const g=m-u,x=Math.min(1,g/d),v=1-Math.pow(1-x,3);this.currentRotation=f+(c-f)*v,h&&(h.style.transform=`rotate(${this.currentRotation}deg)`),Math.abs(this.currentRotation-p)>=r&&(p=this.currentRotation,this.onTick&&this.onTick()),x<1?requestAnimationFrame(y):(this.spinning=!1,this.showReward(this.slices[s],e))};requestAnimationFrame(y)}showReward(t,e){const i=this.element.querySelector("#sl-prize-box"),n=this.element.querySelector("#sl-prize-rarity"),s=this.element.querySelector("#sl-prize-name");if(!i||!n||!s)return;const r=e?e.name:t.label,a=e?e.rarity:t.rarity;s.textContent=r,n.textContent=a.toUpperCase();const l={common:"sl-badge-bronze",rare:"sl-badge-gold",epic:"sl-badge-gold",legendary:"sl-badge-gold",mythic:"sl-badge-diamond"};n.className=`sl-badge ${l[a.toLowerCase()]||"sl-badge-bronze"}`,i.style.display="flex",this.onSpinComplete&&this.onSpinComplete({label:r,rarity:a})}show(){if(!this.element)return;this.element.style.display="flex";const t=this.element.querySelector("#sl-spin-btn"),e=this.element.querySelector("#sl-prize-box");t&&(t.style.display="block"),e&&(e.style.display="none"),this.spinning=!1}hide(){this.element&&(this.element.style.display="none")}destroy(){this.element&&this.element.parentNode&&this.element.parentNode.removeChild(this.element)}}class NE{constructor(t={}){Ii(),this.container=t.container||document.body,this.onNextMatch=t.onNextMatch||null,this.onMenuReturn=t.onMenuReturn||null,this.element=null,this.init()}init(){this.element=document.createElement("div"),this.element.id="sl-podium-view",this.element.style.cssText=`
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
        `,this.container.appendChild(this.element),this.element.querySelector("#sl-podium-next-btn").addEventListener("click",()=>{this.onNextMatch&&this.onNextMatch()}),this.element.querySelector("#sl-podium-menu-btn").addEventListener("click",()=>{this.onMenuReturn&&this.onMenuReturn()})}show(t="CYBER LORDS",e="NEON VIPERS",i=[]){if(!this.element)return;const n=this.element.querySelector("#sl-podium-header"),s=this.element.querySelector("#sl-podium-subheader"),r=t.toLowerCase().includes("cyber");if(n&&(n.textContent=r?"🏆 FACTION VICTORIOUS!":"💀 FACTION DEFEATED!",n.style.color=r?H.textGold:H.textPink,n.style.textShadow=r?H.shadowNeonGold:H.shadowNeonPink),s&&(s.textContent=`${t.toUpperCase()} DEFEATED ${e.toUpperCase()} IN THE ARENA!`),i.length>0){const a=i[0]||{name:"Player 1",points:0},l=i[1]||{name:"Player 2",points:0},c=i[2]||{name:"Player 3",points:0},h=(u,d)=>{const f=this.element.querySelector(`#sl-p${u}-name`),p=this.element.querySelector(`#sl-p${u}-score`);f&&(f.textContent=d.name),p&&(p.textContent=`${d.points||d.score||0} pts`)};h(1,a),h(2,l),h(3,c)}this.element.style.display="flex"}hide(){this.element&&(this.element.style.display="none")}destroy(){this.element&&this.element.parentNode&&this.element.parentNode.removeChild(this.element)}}class DE{constructor(t={}){Ii(),this.container=t.container||document.body,this.onBaseSelect=t.onBaseSelect||null,this.onBaseEdit=t.onBaseEdit||null,this.onExportJSON=t.onExportJSON||null,this.activeSlotId=1,this.bases=t.bases||[{id:1,name:"Fortress Alpha",winRate:"78%",budgetUsed:"18/20",validated:!0,theme:"Cyber Fortress"},{id:2,name:"Death Trap Grid",winRate:"62%",budgetUsed:"15/20",validated:!0,theme:"Neon Grid"},{id:3,name:"Lava Gauntlet",winRate:"85%",budgetUsed:"20/20",validated:!0,theme:"Lava Pit"},{id:4,name:"Empty Slot",winRate:"0%",budgetUsed:"0/20",validated:!1,theme:"Void Matrix"},{id:5,name:"Empty Slot",winRate:"0%",budgetUsed:"0/20",validated:!1,theme:"Void Matrix"}],this.element=null,this.init()}init(){this.element=document.createElement("div"),this.element.id="sl-base-selector-modal",this.element.style.cssText=`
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
        `,this.container.appendChild(this.element),this.renderSlots(),this.element.querySelector("#sl-base-close-btn").addEventListener("click",()=>this.hide()),this.element.querySelector("#sl-base-export-btn").addEventListener("click",()=>{const n=this.bases.find(s=>s.id===this.activeSlotId);this.onExportJSON&&n&&this.onExportJSON(n)}),this.element.querySelector("#sl-base-edit-btn").addEventListener("click",()=>{const n=this.bases.find(s=>s.id===this.activeSlotId);this.onBaseEdit&&n&&this.onBaseEdit(n),this.hide()})}renderSlots(){const t=this.element.querySelector("#sl-base-slots-grid");t&&(t.innerHTML="",this.bases.forEach(e=>{const i=e.id===this.activeSlotId,n=document.createElement("div");n.className="sl-glass-panel",n.style.cssText=`
                padding: 16px;
                display: flex;
                flex-direction: column;
                justify-content: space-between;
                gap: 12px;
                cursor: pointer;
                border-color: ${i?H.textCyan:"rgba(255,255,255,0.1)"};
                background: ${i?"rgba(0, 229, 255, 0.12)":H.bgCard};
                box-shadow: ${i?H.shadowNeonCyan:"none"};
            `,n.innerHTML=`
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

                <button class="sl-btn ${i?"sl-btn-gold":""}" style="width: 100%; padding: 8px;">
                    ${i?"ACTIVE DEFENSE":"SELECT SLOT"}
                </button>
            `,n.addEventListener("click",()=>{this.setActiveBase(e.id)}),t.appendChild(n)}))}setActiveBase(t){if(this.activeSlotId=t,this.renderSlots(),this.onBaseSelect){const e=this.bases.find(i=>i.id===t);this.onBaseSelect(e)}}setBases(t){this.bases=t,this.renderSlots()}show(){this.element&&(this.element.style.display="flex")}hide(){this.element&&(this.element.style.display="none")}destroy(){this.element&&this.element.parentNode&&this.element.parentNode.removeChild(this.element)}}class UE{constructor(t={}){Ii(),this.container=t.container||document.body,this.onEmote=t.onEmote||null,this.onDistraction=t.onDistraction||null,this.spiritTrapAvailable=t.spiritTrapAvailable!==void 0?t.spiritTrapAvailable:!0,this.emotes=["GG","NOOB","EZ","BOOM","🔥 LAVA","🐮 COW"],this.distractionCooldowns={disco:0,fog:0,cow:0},this.element=null,this.init()}init(){this.element=document.createElement("div"),this.element.id="sl-emote-wheel-container",this.element.style.cssText=`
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
        `,this.container.appendChild(this.element),this.renderEmoteSlices(),window.addEventListener("keydown",i=>{(i.key==="e"||i.key==="E")&&this.toggleEmoteWheel()}),this.element.querySelector("#sl-emote-toggle-btn").addEventListener("click",()=>this.toggleEmoteWheel());const e=this.element.querySelector("#sl-action-spirit-trap");e.addEventListener("click",()=>{this.spiritTrapAvailable&&(this.spiritTrapAvailable=!1,e.disabled=!0,e.classList.remove("sl-btn-pink"),e.querySelector("span:last-child").textContent="USED",this.onDistraction&&this.onDistraction("spirit_trap"))}),["disco","fog","cow"].forEach(i=>{this.element.querySelector(`#sl-action-${i}`).addEventListener("click",()=>this.triggerDistraction(i))})}renderEmoteSlices(){const t=this.element.querySelector("#sl-emote-slices-container");if(!t)return;t.innerHTML="";const e=this.emotes.length,i=95;this.emotes.forEach((n,s)=>{const r=(s*(360/e)-90)*(Math.PI/180),a=Math.round(i*Math.cos(r)),l=Math.round(i*Math.sin(r)),c=document.createElement("button");c.className="sl-btn sl-btn-pink",c.style.cssText=`
                position: absolute;
                top: calc(50% + ${l}px - 18px);
                left: calc(50% + ${a}px - 40px);
                width: 80px;
                height: 36px;
                padding: 4px;
                font-size: 0.75rem;
                white-space: nowrap;
            `,c.textContent=n,c.addEventListener("click",()=>{this.onEmote&&this.onEmote(n),this.hideEmoteWheel()}),t.appendChild(c)})}triggerDistraction(t,e=10){if(this.distractionCooldowns[t]>0)return;this.distractionCooldowns[t]=e,this.onDistraction&&this.onDistraction(t);const i=this.element.querySelector(`#sl-cd-${t}`),n=this.element.querySelector(`#sl-action-${t}`);n&&(n.disabled=!0);const s=setInterval(()=>{this.distractionCooldowns[t]--,i&&(i.textContent=`${this.distractionCooldowns[t]}s`),this.distractionCooldowns[t]<=0&&(clearInterval(s),i&&(i.textContent="READY"),n&&(n.disabled=!1))},1e3)}toggleEmoteWheel(){const t=this.element.querySelector("#sl-radial-emote-modal");if(!t)return;const e=t.style.display==="none";t.style.display=e?"block":"none"}hideEmoteWheel(){const t=this.element.querySelector("#sl-radial-emote-modal");t&&(t.style.display="none")}setSpiritTrapAvailable(t){this.spiritTrapAvailable=t;const e=this.element.querySelector("#sl-action-spirit-trap");e&&(e.disabled=!t,t?e.classList.add("sl-btn-pink"):e.classList.remove("sl-btn-pink"))}show(){this.element&&(this.element.style.display="block")}hide(){this.element&&(this.element.style.display="none"),this.hideEmoteWheel()}destroy(){this.element&&this.element.parentNode&&this.element.parentNode.removeChild(this.element)}}class OE{constructor(t={}){Ii(),this.container=t.container||document.body,this.onStartGame=t.onStartGame||null,this.onOpenBuilder=t.onOpenBuilder||null,this.onOpenCosmetics=t.onOpenCosmetics||null,this.onOpenBases=t.onOpenBases||null,this.playerInfo=t.playerInfo||{name:"CyberLord_99",faction:"Cyber Lords",league:"GOLD",elo:1450,gold:3250},this.element=null,this.init()}init(){this.element=document.createElement("div"),this.element.id="sl-main-menu-screen",this.element.style.cssText=`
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
        `,this.container.appendChild(this.element),this.element.querySelector("#sl-mode-1v1").addEventListener("click",()=>{this.onStartGame&&this.onStartGame("1v1")}),this.element.querySelector("#sl-mode-5v5").addEventListener("click",()=>{this.onStartGame&&this.onStartGame("5v5")}),this.element.querySelector("#sl-mode-builder").addEventListener("click",()=>{this.onOpenBuilder&&this.onOpenBuilder()}),this.element.querySelector("#sl-nav-bases").addEventListener("click",()=>{this.onOpenBases&&this.onOpenBases()}),this.element.querySelector("#sl-nav-cosmetics").addEventListener("click",()=>{this.onOpenCosmetics&&this.onOpenCosmetics()});const t=this.element.querySelector("#sl-standings-modal");this.element.querySelector("#sl-nav-standings").addEventListener("click",()=>{t.style.display="flex"}),this.element.querySelector("#sl-close-standings").addEventListener("click",()=>{t.style.display="none"})}show(){this.element&&(this.element.style.display="flex")}hide(){this.element&&(this.element.style.display="none")}destroy(){this.element&&this.element.parentNode&&this.element.parentNode.removeChild(this.element)}}class BE{constructor(t={}){Ii(),this.container=t.container||document.body,this.onReadyToggle=t.onReadyToggle||null,this.onLeaveLobby=t.onLeaveLobby||null,this.roomState=t.roomState||"BUILDING_PHASE",this.isReady=!1,this.countdownSec=t.countdownSec||10,this.teamA=t.teamA||[{name:"CyberLord_99",ready:!0,ping:"24ms"},{name:"ShadowRaid",ready:!0,ping:"42ms"},{name:"Slot Empty",ready:!1,ping:"-"},{name:"Slot Empty",ready:!1,ping:"-"},{name:"Slot Empty",ready:!1,ping:"-"}],this.teamB=t.teamB||[{name:"NeonViper_X",ready:!0,ping:"31ms"},{name:"PulseDefender",ready:!0,ping:"18ms"},{name:"Slot Empty",ready:!1,ping:"-"},{name:"Slot Empty",ready:!1,ping:"-"},{name:"Slot Empty",ready:!1,ping:"-"}],this.element=null,this.init()}init(){this.element=document.createElement("div"),this.element.id="sl-lobby-ui-modal",this.element.style.cssText=`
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
        `,this.container.appendChild(this.element),this.renderSlots();const t=this.element.querySelector("#sl-lobby-ready-btn");t.addEventListener("click",()=>{this.isReady=!this.isReady,t.textContent=this.isReady?"✓ READY!":"TOGGLE READY",t.style.background=this.isReady?"linear-gradient(135deg, #00e5ff, #0077ff)":"",this.onReadyToggle&&this.onReadyToggle(this.isReady)}),this.element.querySelector("#sl-lobby-leave-btn").addEventListener("click",()=>{this.onLeaveLobby&&this.onLeaveLobby(),this.hide()})}renderSlots(){const t=(e,i)=>{const n=this.element.querySelector(`#${i}`);n&&(n.innerHTML="",e.forEach((s,r)=>{const a=s.name==="Slot Empty",l=document.createElement("div");l.style.cssText=`
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 8px 12px;
                    background: ${a?"rgba(255,255,255,0.03)":"rgba(255,255,255,0.08)"};
                    border-radius: 6px;
                    border: 1px solid ${a?"rgba(255,255,255,0.05)":"rgba(0,229,255,0.2)"};
                `,l.innerHTML=`
                    <span style="font-size: 0.85rem; color: ${a?"rgba(255,255,255,0.3)":"#fff"};">
                        ${r+1}. ${s.name}
                    </span>
                    <div style="display: flex; align-items: center; gap: 8px;">
                        <span style="font-size: 0.7rem; color: ${H.textMuted};">${s.ping}</span>
                        <span class="sl-badge ${s.ready?"sl-badge-gold":"sl-badge-bronze"}">
                            ${s.ready?"READY":"WAITING"}
                        </span>
                    </div>
                `,n.appendChild(l)}))};t(this.teamA,"sl-teamA-slots"),t(this.teamB,"sl-teamB-slots")}setRoomState(t){this.roomState=t;const e=this.element.querySelector("#sl-phase-build"),i=this.element.querySelector("#sl-phase-raid"),n=this.element.querySelector("#sl-phase-victory");e&&(e.style.color=t==="BUILDING_PHASE"?H.textCyan:H.textMuted),i&&(i.style.color=t==="RAID_PHASE"?H.textCyan:H.textMuted),n&&(n.style.color=t==="VICTORY_PHASE"?H.textGold:H.textMuted)}show(){this.element&&(this.element.style.display="flex")}hide(){this.element&&(this.element.style.display="none")}destroy(){this.element&&this.element.parentNode&&this.element.parentNode.removeChild(this.element)}}class FE{constructor(t={}){Ii(),this.container=t.container||document.body,this.onVoteComplete=t.onVoteComplete||null,this.mapInfo=t.mapInfo||{creator:"ViperX",name:"Death Trap Grid",currentVotes:{easy:12,creative:45,insane:88}},this.selectedVote=null,this.element=null,this.init()}init(){this.element=document.createElement("div"),this.element.id="sl-match-voting-modal",this.element.style.cssText=`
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
        `,this.container.appendChild(this.element);const t=this.element.querySelector("#sl-submit-vote-btn");["easy","creative","insane"].forEach(e=>{const i=this.element.querySelector(`#sl-vote-${e}`);i.addEventListener("click",()=>{this.selectedVote=e,["easy","creative","insane"].forEach(n=>{const s=this.element.querySelector(`#sl-vote-${n}`);s.style.boxShadow="none"}),i.style.boxShadow="0 0 20px #00e5ff",t.disabled=!1,t.textContent=`SUBMIT VOTE: ${e.toUpperCase()}`})}),t.addEventListener("click",()=>{this.selectedVote&&(this.onVoteComplete&&this.onVoteComplete(this.selectedVote),this.hide())})}show(t=null){t&&(this.mapInfo=t),this.element&&(this.element.style.display="flex")}hide(){this.element&&(this.element.style.display="none")}destroy(){this.element&&this.element.parentNode&&this.element.parentNode.removeChild(this.element)}}class zE{constructor(t={}){Ii(),this.container=t.container||document.body,this.onEquip=t.onEquip||null,this.equippedSkin="neon_cyan",this.equippedTrail="energy_tornado",this.gold=t.gold||3250,this.skins=[{id:"neon_cyan",name:"Neon Cyan",color:"#00e5ff",price:0,unlocked:!0},{id:"fire_streak",name:"Fire Streak",color:"#ff4500",price:500,unlocked:!0},{id:"slime_matrix",name:"Slime Matrix",color:"#00ff66",price:1e3,unlocked:!1},{id:"cyber_gold",name:"Cyber Gold",color:"#ffc800",price:2500,unlocked:!1},{id:"plasma_void",name:"Plasma Void",color:"#aa00ff",price:5e3,unlocked:!1}],this.trails=[{id:"fire",name:"Fire Trail",icon:"🔥",unlocked:!0},{id:"slime",name:"Slime Trail",icon:"🧪",unlocked:!0},{id:"matrix_code",name:"Matrix Code",icon:"💻",unlocked:!1},{id:"energy_tornado",name:"Energy Tornado",icon:"⚡",unlocked:!0}],this.element=null,this.init()}init(){this.element=document.createElement("div"),this.element.id="sl-cosmetics-modal",this.element.style.cssText=`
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
        `,this.container.appendChild(this.element),this.renderGrids(),this.element.querySelector("#sl-cosmetics-close-btn").addEventListener("click",()=>this.hide()),this.element.querySelector("#sl-equip-btn").addEventListener("click",()=>{this.onEquip&&this.onEquip({skin:this.equippedSkin,trail:this.equippedTrail}),this.hide()})}renderGrids(){const t=this.element.querySelector("#sl-skins-grid"),e=this.element.querySelector("#sl-trails-grid");!t||!e||(t.innerHTML="",this.skins.forEach(i=>{const n=i.id===this.equippedSkin,s=document.createElement("button");s.className="sl-glass-panel",s.style.cssText=`
                padding: 10px;
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 6px;
                cursor: pointer;
                border-color: ${n?H.textCyan:"rgba(255,255,255,0.1)"};
                background: ${n?"rgba(0,229,255,0.15)":H.bgCard};
            `,s.innerHTML=`
                <div style="width: 32px; height: 32px; border-radius: 50%; background: ${i.color}; box-shadow: 0 0 10px ${i.color};"></div>
                <span style="font-size: 0.75rem; color: #fff; font-weight: bold;">${i.name}</span>
                <span class="sl-badge ${i.unlocked?n?"sl-badge-gold":"sl-badge-bronze":""}">
                    ${i.unlocked?n?"EQUIPPED":"OWNED":`🪙 ${i.price}`}
                </span>
            `,s.addEventListener("click",()=>{this.equippedSkin=i.id,this.updatePreview(),this.renderGrids()}),t.appendChild(s)}),e.innerHTML="",this.trails.forEach(i=>{const n=i.id===this.equippedTrail,s=document.createElement("button");s.className="sl-glass-panel",s.style.cssText=`
                padding: 10px;
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 6px;
                cursor: pointer;
                border-color: ${n?H.textPink:"rgba(255,255,255,0.1)"};
                background: ${n?"rgba(255,0,127,0.15)":H.bgCard};
            `,s.innerHTML=`
                <div style="font-size: 1.5rem;">${i.icon}</div>
                <span style="font-size: 0.75rem; color: #fff; font-weight: bold;">${i.name}</span>
                <span class="sl-badge ${n?"sl-badge-gold":"sl-badge-bronze"}">
                    ${n?"EQUIPPED":"SELECT"}
                </span>
            `,s.addEventListener("click",()=>{this.equippedTrail=i.id,this.updatePreview(),this.renderGrids()}),e.appendChild(s)}),this.updatePreview())}updatePreview(){const t=this.element.querySelector("#sl-preview-ball"),e=this.element.querySelector("#sl-preview-glow"),i=this.element.querySelector("#sl-preview-label"),n=this.skins.find(r=>r.id===this.equippedSkin),s=n?n.color:"#00e5ff";t&&(t.style.background=`radial-gradient(circle at 30% 30%, #ffffff 0%, ${s} 50%, #050811 100%)`,t.style.boxShadow=`0 0 25px ${s}`),e&&(e.style.background=`radial-gradient(circle, ${s} 0%, transparent 70%)`),i&&n&&(i.textContent=`${n.name.toUpperCase()} (${this.equippedTrail.replace("_"," ").toUpperCase()})`)}show(){this.element&&(this.element.style.display="flex")}hide(){this.element&&(this.element.style.display="none")}destroy(){this.element&&this.element.parentNode&&this.element.parentNode.removeChild(this.element)}}class kE{constructor(t={}){Ii(),this.container=t.container||document.body,this.isMobile=!1,this.scaleFactor=1,this.element=null,this.init()}init(){this.checkDevice(),this.element=document.createElement("div"),this.element.id="sl-orientation-overlay",this.element.style.cssText=`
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
        `,this.container.appendChild(this.element),window.addEventListener("resize",()=>this.onResize()),window.addEventListener("orientationchange",()=>this.onResize()),this.onResize()}checkDevice(){this.isMobile="ontouchstart"in window||navigator.maxTouchPoints>0||window.innerWidth<=768,this.isMobile&&document.body.classList.add("sl-mobile-device")}onResize(){const t=window.innerWidth,e=window.innerHeight;this.isMobile&&e>t?this.element.style.display="flex":this.element.style.display="none",t<600?this.scaleFactor=.8:t<900?this.scaleFactor=.9:this.scaleFactor=1,document.documentElement&&document.documentElement.style&&typeof document.documentElement.style.setProperty=="function"&&document.documentElement.style.setProperty("--sl-scale-factor",`${this.scaleFactor}`)}destroy(){this.element&&this.element.parentNode&&this.element.parentNode.removeChild(this.element)}}class VE{constructor(t={}){this.container=t.container||document.body,this.responsive=new kE({container:this.container}),this.hud=new PE({container:this.container}),this.slingshot=new IE({container:this.container}),this.lootWheel=new LE({container:this.container}),this.podium=new NE({container:this.container}),this.baseSelector=new DE({container:this.container}),this.emoteWheel=new UE({container:this.container}),this.mainMenu=new OE({container:this.container}),this.lobby=new BE({container:this.container}),this.matchVoting=new FE({container:this.container}),this.cosmetics=new zE({container:this.container}),this.mainMenu.onOpenBases=()=>this.baseSelector.show(),this.mainMenu.onOpenCosmetics=()=>this.cosmetics.show(),this.podium.onMenuReturn=()=>{this.podium.hide(),this.showMainMenu()},this.showMainMenu()}showMainMenu(){this.hideAll(),this.mainMenu.show()}showLobby(){this.hideAll(),this.lobby.show()}startMatch(){this.hideAll(),this.hud.show(),this.slingshot.setVisible(!1),this.emoteWheel.show()}showPostMatch(t,e,i){this.hideAll(),this.matchVoting.show(null,()=>{this.lootWheel.show(),this.lootWheel.onSpinComplete=()=>{setTimeout(()=>{this.lootWheel.hide(),this.podium.show(t,e,i)},1500)}})}hideAll(){this.hud.hide(),this.slingshot.setVisible(!1),this.lootWheel.hide(),this.podium.hide(),this.baseSelector.hide(),this.emoteWheel.hide(),this.mainMenu.hide(),this.lobby.hide(),this.matchVoting.hide(),this.cosmetics.hide()}destroy(){this.responsive.destroy(),this.hud.destroy(),this.slingshot.destroy(),this.lootWheel.destroy(),this.podium.destroy(),this.baseSelector.destroy(),this.emoteWheel.destroy(),this.mainMenu.destroy(),this.lobby.destroy(),this.matchVoting.destroy(),this.cosmetics.destroy()}}class GE{constructor(t=document.body){this.container=t,this.currentStep=0,this.steps=[{title:"1. Slingshot Aiming",content:"Drag back to aim. The trajectory line shows your path for 1.5s. Release to shoot!",highlight:"slingshot-area"},{title:"2. Grid Building",content:"You must sink the ball twice to validate your base. Drag walls, ramps, and traps onto the 10x10 grid.",highlight:"grid-area"},{title:"3. Spirit Traps",content:"Defenders get 1 invisible trap. Place it wisely to block incoming shots during raids!",highlight:"spirit-trap-btn"}],this.modal=null,this.overlay=null}start(){localStorage.getItem("raidball_tutorial_completed")!=="true"&&(this.createOverlay(),this.renderStep())}createOverlay(){this.overlay=document.createElement("div"),this.overlay.className="tutorial-overlay",this.overlay.style.cssText=`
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
        `;const e=this.modal.querySelector("#tutorial-next-btn");e.addEventListener("mouseenter",()=>e.style.background="#00ffff"),e.addEventListener("mouseleave",()=>e.style.background="#00e5ff"),e.addEventListener("click",()=>{this.currentStep++,this.renderStep()})}finish(){localStorage.setItem("raidball_tutorial_completed","true"),this.overlay&&this.overlay.parentNode&&this.overlay.parentNode.removeChild(this.overlay)}}const Vi=Object.create(null);Vi.open="0";Vi.close="1";Vi.ping="2";Vi.pong="3";Vi.message="4";Vi.upgrade="5";Vi.noop="6";const Ta=Object.create(null);Object.keys(Vi).forEach(o=>{Ta[Vi[o]]=o});const sh={type:"error",data:"parser error"},zm=typeof Blob=="function"||typeof Blob<"u"&&Object.prototype.toString.call(Blob)==="[object BlobConstructor]",km=typeof ArrayBuffer=="function",Vm=o=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(o):o&&o.buffer instanceof ArrayBuffer,id=({type:o,data:t},e,i)=>zm&&t instanceof Blob?e?i(t):uf(t,i):km&&(t instanceof ArrayBuffer||Vm(t))?e?i(t):uf(new Blob([t]),i):i(Vi[o]+(t||"")),uf=(o,t)=>{const e=new FileReader;return e.onload=function(){const i=e.result.split(",")[1];t("b"+(i||""))},e.readAsDataURL(o)};function ff(o){return o instanceof Uint8Array?o:o instanceof ArrayBuffer?new Uint8Array(o):new Uint8Array(o.buffer,o.byteOffset,o.byteLength)}let dc;function HE(o,t){if(zm&&o.data instanceof Blob)return o.data.arrayBuffer().then(ff).then(t);if(km&&(o.data instanceof ArrayBuffer||Vm(o.data)))return t(ff(o.data));id(o,!1,e=>{dc||(dc=new TextEncoder),t(dc.encode(e))})}const pf="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",Tr=typeof Uint8Array>"u"?[]:new Uint8Array(256);for(let o=0;o<pf.length;o++)Tr[pf.charCodeAt(o)]=o;const WE=o=>{let t=o.length*.75,e=o.length,i,n=0,s,r,a,l;o[o.length-1]==="="&&(t--,o[o.length-2]==="="&&t--);const c=new ArrayBuffer(t),h=new Uint8Array(c);for(i=0;i<e;i+=4)s=Tr[o.charCodeAt(i)],r=Tr[o.charCodeAt(i+1)],a=Tr[o.charCodeAt(i+2)],l=Tr[o.charCodeAt(i+3)],h[n++]=s<<2|r>>4,h[n++]=(r&15)<<4|a>>2,h[n++]=(a&3)<<6|l&63;return c},qE=typeof ArrayBuffer=="function",nd=(o,t)=>{if(typeof o!="string")return{type:"message",data:Gm(o,t)};const e=o.charAt(0);return e==="b"?{type:"message",data:XE(o.substring(1),t)}:Ta[e]?o.length>1?{type:Ta[e],data:o.substring(1)}:{type:Ta[e]}:sh},XE=(o,t)=>{if(qE){const e=WE(o);return Gm(e,t)}else return{base64:!0,data:o}},Gm=(o,t)=>{switch(t){case"blob":return o instanceof Blob?o:new Blob([o]);case"arraybuffer":default:return o instanceof ArrayBuffer?o:o.buffer}},Hm="",$E=(o,t)=>{const e=o.length,i=new Array(e);let n=0;o.forEach((s,r)=>{id(s,!1,a=>{i[r]=a,++n===e&&t(i.join(Hm))})})},YE=(o,t)=>{const e=o.split(Hm),i=[];for(let n=0;n<e.length;n++){const s=nd(e[n],t);if(i.push(s),s.type==="error")break}return i};function ZE(){return new TransformStream({transform(o,t){HE(o,e=>{const i=e.length;let n;if(i<126)n=new Uint8Array(1),new DataView(n.buffer).setUint8(0,i);else if(i<65536){n=new Uint8Array(3);const s=new DataView(n.buffer);s.setUint8(0,126),s.setUint16(1,i)}else{n=new Uint8Array(9);const s=new DataView(n.buffer);s.setUint8(0,127),s.setBigUint64(1,BigInt(i))}o.data&&typeof o.data!="string"&&(n[0]|=128),t.enqueue(n),t.enqueue(e)})}})}let uc;function ga(o){return o.reduce((t,e)=>t+e.length,0)}function ya(o,t){if(o[0].length===t)return o.shift();const e=new Uint8Array(t);let i=0;for(let n=0;n<t;n++)e[n]=o[0][i++],i===o[0].length&&(o.shift(),i=0);return o.length&&i<o[0].length&&(o[0]=o[0].slice(i)),e}function jE(o,t){uc||(uc=new TextDecoder);const e=[];let i=0,n=-1,s=!1;return new TransformStream({transform(r,a){for(e.push(r);;){if(i===0){if(ga(e)<1)break;const l=ya(e,1);s=(l[0]&128)===128,n=l[0]&127,n<126?i=3:n===126?i=1:i=2}else if(i===1){if(ga(e)<2)break;const l=ya(e,2);n=new DataView(l.buffer,l.byteOffset,l.length).getUint16(0),i=3}else if(i===2){if(ga(e)<8)break;const l=ya(e,8),c=new DataView(l.buffer,l.byteOffset,l.length),h=c.getUint32(0);if(h>Math.pow(2,21)-1){a.enqueue(sh);break}n=h*Math.pow(2,32)+c.getUint32(4),i=3}else{if(ga(e)<n)break;const l=ya(e,n);a.enqueue(nd(s?l:uc.decode(l),t)),i=0}if(n===0||n>o){a.enqueue(sh);break}}}})}const Wm=4;function Ie(o){if(o)return KE(o)}function KE(o){for(var t in Ie.prototype)o[t]=Ie.prototype[t];return o}Ie.prototype.on=Ie.prototype.addEventListener=function(o,t){return this._callbacks=this._callbacks||{},(this._callbacks["$"+o]=this._callbacks["$"+o]||[]).push(t),this};Ie.prototype.once=function(o,t){function e(){this.off(o,e),t.apply(this,arguments)}return e.fn=t,this.on(o,e),this};Ie.prototype.off=Ie.prototype.removeListener=Ie.prototype.removeAllListeners=Ie.prototype.removeEventListener=function(o,t){if(this._callbacks=this._callbacks||{},arguments.length==0)return this._callbacks={},this;var e=this._callbacks["$"+o];if(!e)return this;if(arguments.length==1)return delete this._callbacks["$"+o],this;for(var i,n=0;n<e.length;n++)if(i=e[n],i===t||i.fn===t){e.splice(n,1);break}return e.length===0&&delete this._callbacks["$"+o],this};Ie.prototype.emit=function(o){this._callbacks=this._callbacks||{};for(var t=new Array(arguments.length-1),e=this._callbacks["$"+o],i=1;i<arguments.length;i++)t[i-1]=arguments[i];if(e){e=e.slice(0);for(var i=0,n=e.length;i<n;++i)e[i].apply(this,t)}return this};Ie.prototype.emitReserved=Ie.prototype.emit;Ie.prototype.listeners=function(o){return this._callbacks=this._callbacks||{},this._callbacks["$"+o]||[]};Ie.prototype.hasListeners=function(o){return!!this.listeners(o).length};const ul=typeof Promise=="function"&&typeof Promise.resolve=="function"?t=>Promise.resolve().then(t):(t,e)=>e(t,0),xi=typeof self<"u"?self:typeof window<"u"?window:Function("return this")(),JE="arraybuffer";function qm(o,...t){return t.reduce((e,i)=>(o.hasOwnProperty(i)&&(e[i]=o[i]),e),{})}const QE=xi.setTimeout,t1=xi.clearTimeout;function fl(o,t){t.useNativeTimers?(o.setTimeoutFn=QE.bind(xi),o.clearTimeoutFn=t1.bind(xi)):(o.setTimeoutFn=xi.setTimeout.bind(xi),o.clearTimeoutFn=xi.clearTimeout.bind(xi))}const e1=1.33;function i1(o){return typeof o=="string"?n1(o):Math.ceil((o.byteLength||o.size)*e1)}function n1(o){let t=0,e=0;for(let i=0,n=o.length;i<n;i++)t=o.charCodeAt(i),t<128?e+=1:t<2048?e+=2:t<55296||t>=57344?e+=3:(i++,e+=4);return e}function Xm(){return Date.now().toString(36).substring(3)+Math.random().toString(36).substring(2,5)}function s1(o){let t="";for(let e in o)o.hasOwnProperty(e)&&(t.length&&(t+="&"),t+=encodeURIComponent(e)+"="+encodeURIComponent(o[e]));return t}function r1(o){let t={},e=o.split("&");for(let i=0,n=e.length;i<n;i++){let s=e[i].split("=");t[decodeURIComponent(s[0])]=decodeURIComponent(s[1])}return t}class o1 extends Error{constructor(t,e,i){super(t),this.description=e,this.context=i,this.type="TransportError"}}class sd extends Ie{constructor(t){super(),this.writable=!1,fl(this,t),this.opts=t,this.query=t.query,this.socket=t.socket,this.supportsBinary=!t.forceBase64}onError(t,e,i){return super.emitReserved("error",new o1(t,e,i)),this}open(){return this.readyState="opening",this.doOpen(),this}close(){return(this.readyState==="opening"||this.readyState==="open")&&(this.doClose(),this.onClose()),this}send(t){this.readyState==="open"&&this.write(t)}onOpen(){this.readyState="open",this.writable=!0,super.emitReserved("open")}onData(t){const e=nd(t,this.socket.binaryType);this.onPacket(e)}onPacket(t){super.emitReserved("packet",t)}onClose(t){this.readyState="closed",super.emitReserved("close",t)}pause(t){}createUri(t,e={}){return t+"://"+this._hostname()+this._port()+this.opts.path+this._query(e)}_hostname(){const t=this.opts.hostname;return t.indexOf(":")===-1?t:"["+t+"]"}_port(){return this.opts.port&&(this.opts.secure&&Number(this.opts.port)!==443||!this.opts.secure&&Number(this.opts.port)!==80)?":"+this.opts.port:""}_query(t){const e=s1(t);return e.length?"?"+e:""}}class a1 extends sd{constructor(){super(...arguments),this._polling=!1}get name(){return"polling"}doOpen(){this._poll()}pause(t){this.readyState="pausing";const e=()=>{this.readyState="paused",t()};if(this._polling||!this.writable){let i=0;this._polling&&(i++,this.once("pollComplete",function(){--i||e()})),this.writable||(i++,this.once("drain",function(){--i||e()}))}else e()}_poll(){this._polling=!0,this.doPoll(),this.emitReserved("poll")}onData(t){const e=i=>{if(this.readyState==="opening"&&i.type==="open"&&this.onOpen(),i.type==="close")return this.onClose({description:"transport closed by the server"}),!1;this.onPacket(i)};YE(t,this.socket.binaryType).forEach(e),this.readyState!=="closed"&&(this._polling=!1,this.emitReserved("pollComplete"),this.readyState==="open"&&this._poll())}doClose(){const t=()=>{this.write([{type:"close"}])};this.readyState==="open"?t():this.once("open",t)}write(t){this.writable=!1,$E(t,e=>{this.doWrite(e,()=>{this.writable=!0,this.emitReserved("drain")})})}uri(){const t=this.opts.secure?"https":"http",e=this.query||{};return this.opts.timestampRequests!==!1&&(e[this.opts.timestampParam]=Xm()),!this.supportsBinary&&!e.sid&&(e.b64=1),this.createUri(t,e)}}let $m=!1;try{$m=typeof XMLHttpRequest<"u"&&"withCredentials"in new XMLHttpRequest}catch{}const l1=$m;function c1(){}class h1 extends a1{constructor(t){if(super(t),typeof location<"u"){const e=location.protocol==="https:";let i=location.port;i||(i=e?"443":"80"),this.xd=typeof location<"u"&&t.hostname!==location.hostname||i!==t.port}}doWrite(t,e){const i=this.request({method:"POST",data:t});i.on("success",e),i.on("error",(n,s)=>{this.onError("xhr post error",n,s)})}doPoll(){const t=this.request();t.on("data",this.onData.bind(this)),t.on("error",(e,i)=>{this.onError("xhr poll error",e,i)}),this.pollXhr=t}}let Zs=class Aa extends Ie{constructor(t,e,i){super(),this.createRequest=t,fl(this,i),this._opts=i,this._method=i.method||"GET",this._uri=e,this._data=i.data!==void 0?i.data:null,this._create()}_create(){var t;const e=qm(this._opts,"agent","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","autoUnref");e.xdomain=!!this._opts.xd;const i=this._xhr=this.createRequest(e);try{i.open(this._method,this._uri,!0);try{if(this._opts.extraHeaders){i.setDisableHeaderCheck&&i.setDisableHeaderCheck(!0);for(let n in this._opts.extraHeaders)this._opts.extraHeaders.hasOwnProperty(n)&&i.setRequestHeader(n,this._opts.extraHeaders[n])}}catch{}if(this._method==="POST")try{i.setRequestHeader("Content-type","text/plain;charset=UTF-8")}catch{}try{i.setRequestHeader("Accept","*/*")}catch{}(t=this._opts.cookieJar)===null||t===void 0||t.addCookies(i),"withCredentials"in i&&(i.withCredentials=this._opts.withCredentials),this._opts.requestTimeout&&(i.timeout=this._opts.requestTimeout),i.onreadystatechange=()=>{var n;i.readyState===3&&((n=this._opts.cookieJar)===null||n===void 0||n.parseCookies(i.getResponseHeader("set-cookie"))),i.readyState===4&&(i.status===200||i.status===1223?this._onLoad():this.setTimeoutFn(()=>{this._onError(typeof i.status=="number"?i.status:0)},0))},i.send(this._data)}catch(n){this.setTimeoutFn(()=>{this._onError(n)},0);return}typeof document<"u"&&(this._index=Aa.requestsCount++,Aa.requests[this._index]=this)}_onError(t){this.emitReserved("error",t,this._xhr),this._cleanup(!0)}_cleanup(t){if(!(typeof this._xhr>"u"||this._xhr===null)){if(this._xhr.onreadystatechange=c1,t)try{this._xhr.abort()}catch{}typeof document<"u"&&delete Aa.requests[this._index],this._xhr=null}}_onLoad(){const t=this._xhr.responseText;t!==null&&(this.emitReserved("data",t),this.emitReserved("success"),this._cleanup())}abort(){this._cleanup()}};Zs.requestsCount=0;Zs.requests={};if(typeof document<"u"){if(typeof attachEvent=="function")attachEvent("onunload",mf);else if(typeof addEventListener=="function"){const o="onpagehide"in xi?"pagehide":"unload";addEventListener(o,mf,!1)}}function mf(){for(let o in Zs.requests)Zs.requests.hasOwnProperty(o)&&Zs.requests[o].abort()}const d1=function(){const o=Ym({xdomain:!1});return o&&o.responseType!==null}();class u1 extends h1{constructor(t){super(t);const e=t&&t.forceBase64;this.supportsBinary=d1&&!e}request(t={}){return Object.assign(t,{xd:this.xd},this.opts),new Zs(Ym,this.uri(),t)}}function Ym(o){const t=o.xdomain;try{if(typeof XMLHttpRequest<"u"&&(!t||l1))return new XMLHttpRequest}catch{}if(!t)try{return new xi[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP")}catch{}}const Zm=typeof navigator<"u"&&typeof navigator.product=="string"&&navigator.product.toLowerCase()==="reactnative";class f1 extends sd{get name(){return"websocket"}doOpen(){const t=this.uri(),e=this.opts.protocols,i=Zm?{}:qm(this.opts,"agent","perMessageDeflate","pfx","key","passphrase","cert","ca","ciphers","rejectUnauthorized","localAddress","protocolVersion","origin","maxPayload","family","checkServerIdentity");this.opts.extraHeaders&&(i.headers=this.opts.extraHeaders);try{this.ws=this.createSocket(t,e,i)}catch(n){return this.emitReserved("error",n)}this.ws.binaryType=this.socket.binaryType,this.addEventListeners()}addEventListeners(){this.ws.onopen=()=>{this.opts.autoUnref&&this.ws._socket.unref(),this.onOpen()},this.ws.onclose=t=>this.onClose({description:"websocket connection closed",context:t}),this.ws.onmessage=t=>this.onData(t.data),this.ws.onerror=t=>this.onError("websocket error",t)}write(t){this.writable=!1;for(let e=0;e<t.length;e++){const i=t[e],n=e===t.length-1;id(i,this.supportsBinary,s=>{try{this.doWrite(i,s)}catch{}n&&ul(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){typeof this.ws<"u"&&(this.ws.onerror=()=>{},this.ws.close(),this.ws=null)}uri(){const t=this.opts.secure?"wss":"ws",e=this.query||{};return this.opts.timestampRequests&&(e[this.opts.timestampParam]=Xm()),this.supportsBinary||(e.b64=1),this.createUri(t,e)}}const fc=xi.WebSocket||xi.MozWebSocket;class p1 extends f1{createSocket(t,e,i){return Zm?new fc(t,e,i):e?new fc(t,e):new fc(t)}doWrite(t,e){this.ws.send(e)}}class m1 extends sd{get name(){return"webtransport"}doOpen(){try{this._transport=new WebTransport(this.createUri("https"),this.opts.transportOptions[this.name])}catch(t){return this.emitReserved("error",t)}this._transport.closed.then(()=>{this.onClose()}).catch(t=>{this.onError("webtransport error",t)}),this._transport.ready.then(()=>{this._transport.createBidirectionalStream().then(t=>{const e=jE(Number.MAX_SAFE_INTEGER,this.socket.binaryType),i=t.readable.pipeThrough(e).getReader(),n=ZE();n.readable.pipeTo(t.writable),this._writer=n.writable.getWriter();const s=()=>{i.read().then(({done:a,value:l})=>{a||(this.onPacket(l),s())}).catch(a=>{})};s();const r={type:"open"};this.query.sid&&(r.data=`{"sid":"${this.query.sid}"}`),this._writer.write(r).then(()=>this.onOpen())})})}write(t){this.writable=!1;for(let e=0;e<t.length;e++){const i=t[e],n=e===t.length-1;this._writer.write(i).then(()=>{n&&ul(()=>{this.writable=!0,this.emitReserved("drain")},this.setTimeoutFn)})}}doClose(){var t;(t=this._transport)===null||t===void 0||t.close()}}const g1={websocket:p1,webtransport:m1,polling:u1},y1=/^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/,x1=["source","protocol","authority","userInfo","user","password","host","port","relative","path","directory","file","query","anchor"];function rh(o){if(o.length>8e3)throw"URI too long";const t=o,e=o.indexOf("["),i=o.indexOf("]");e!=-1&&i!=-1&&(o=o.substring(0,e)+o.substring(e,i).replace(/:/g,";")+o.substring(i,o.length));let n=y1.exec(o||""),s={},r=14;for(;r--;)s[x1[r]]=n[r]||"";return e!=-1&&i!=-1&&(s.source=t,s.host=s.host.substring(1,s.host.length-1).replace(/;/g,":"),s.authority=s.authority.replace("[","").replace("]","").replace(/;/g,":"),s.ipv6uri=!0),s.pathNames=v1(s,s.path),s.queryKey=_1(s,s.query),s}function v1(o,t){const e=/\/{2,9}/g,i=t.replace(e,"/").split("/");return(t.slice(0,1)=="/"||t.length===0)&&i.splice(0,1),t.slice(-1)=="/"&&i.splice(i.length-1,1),i}function _1(o,t){const e={};return t.replace(/(?:^|&)([^&=]*)=?([^&]*)/g,function(i,n,s){n&&(e[n]=s)}),e}const oh=typeof addEventListener=="function"&&typeof removeEventListener=="function",Ca=[];oh&&addEventListener("offline",()=>{Ca.forEach(o=>o())},!1);class Rn extends Ie{constructor(t,e){if(super(),this.binaryType=JE,this.writeBuffer=[],this._prevBufferLen=0,this._pingInterval=-1,this._pingTimeout=-1,this._maxPayload=-1,this._pingTimeoutTime=1/0,t&&typeof t=="object"&&(e=t,t=null),t){const i=rh(t);e.hostname=i.host,e.secure=i.protocol==="https"||i.protocol==="wss",e.port=i.port,i.query&&(e.query=i.query)}else e.host&&(e.hostname=rh(e.host).host);fl(this,e),this.secure=e.secure!=null?e.secure:typeof location<"u"&&location.protocol==="https:",e.hostname&&!e.port&&(e.port=this.secure?"443":"80"),this.hostname=e.hostname||(typeof location<"u"?location.hostname:"localhost"),this.port=e.port||(typeof location<"u"&&location.port?location.port:this.secure?"443":"80"),this.transports=[],this._transportsByName={},e.transports.forEach(i=>{const n=i.prototype.name;this.transports.push(n),this._transportsByName[n]=i}),this.opts=Object.assign({path:"/engine.io",agent:!1,withCredentials:!1,upgrade:!0,timestampParam:"t",rememberUpgrade:!1,addTrailingSlash:!0,rejectUnauthorized:!0,perMessageDeflate:{threshold:1024},transportOptions:{},closeOnBeforeunload:!1},e),this.opts.path=this.opts.path.replace(/\/$/,"")+(this.opts.addTrailingSlash?"/":""),typeof this.opts.query=="string"&&(this.opts.query=r1(this.opts.query)),oh&&(this.opts.closeOnBeforeunload&&(this._beforeunloadEventListener=()=>{this.transport&&(this.transport.removeAllListeners(),this.transport.close())},addEventListener("beforeunload",this._beforeunloadEventListener,!1)),this.hostname!=="localhost"&&(this._offlineEventListener=()=>{this._onClose("transport close",{description:"network connection lost"})},Ca.push(this._offlineEventListener))),this.opts.withCredentials&&(this._cookieJar=void 0),this._open()}createTransport(t){const e=Object.assign({},this.opts.query);e.EIO=Wm,e.transport=t,this.id&&(e.sid=this.id);const i=Object.assign({},this.opts,{query:e,socket:this,hostname:this.hostname,secure:this.secure,port:this.port},this.opts.transportOptions[t]);return new this._transportsByName[t](i)}_open(){if(this.transports.length===0){this.setTimeoutFn(()=>{this.emitReserved("error","No transports available")},0);return}const t=this.opts.rememberUpgrade&&Rn.priorWebsocketSuccess&&this.transports.indexOf("websocket")!==-1?"websocket":this.transports[0];this.readyState="opening";const e=this.createTransport(t);e.open(),this.setTransport(e)}setTransport(t){this.transport&&this.transport.removeAllListeners(),this.transport=t,t.on("drain",this._onDrain.bind(this)).on("packet",this._onPacket.bind(this)).on("error",this._onError.bind(this)).on("close",e=>this._onClose("transport close",e))}onOpen(){this.readyState="open",Rn.priorWebsocketSuccess=this.transport.name==="websocket",this.emitReserved("open"),this.flush()}_onPacket(t){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing")switch(this.emitReserved("packet",t),this.emitReserved("heartbeat"),t.type){case"open":this.onHandshake(JSON.parse(t.data));break;case"ping":this._sendPacket("pong"),this.emitReserved("ping"),this.emitReserved("pong"),this._resetPingTimeout();break;case"error":const e=new Error("server error");e.code=t.data,this._onError(e);break;case"message":this.emitReserved("data",t.data),this.emitReserved("message",t.data);break}}onHandshake(t){this.emitReserved("handshake",t),this.id=t.sid,this.transport.query.sid=t.sid,this._pingInterval=t.pingInterval,this._pingTimeout=t.pingTimeout,this._maxPayload=t.maxPayload,this.onOpen(),this.readyState!=="closed"&&this._resetPingTimeout()}_resetPingTimeout(){this.clearTimeoutFn(this._pingTimeoutTimer);const t=this._pingInterval+this._pingTimeout;this._pingTimeoutTime=Date.now()+t,this._pingTimeoutTimer=this.setTimeoutFn(()=>{this._onClose("ping timeout")},t),this.opts.autoUnref&&this._pingTimeoutTimer.unref()}_onDrain(){this.writeBuffer.splice(0,this._prevBufferLen),this._prevBufferLen=0,this.writeBuffer.length===0?this.emitReserved("drain"):this.flush()}flush(){if(this.readyState!=="closed"&&this.transport.writable&&!this.upgrading&&this.writeBuffer.length){const t=this._getWritablePackets();this.transport.send(t),this._prevBufferLen=t.length,this.emitReserved("flush")}}_getWritablePackets(){if(!(this._maxPayload&&this.transport.name==="polling"&&this.writeBuffer.length>1))return this.writeBuffer;let e=1;for(let i=0;i<this.writeBuffer.length;i++){const n=this.writeBuffer[i].data;if(n&&(e+=i1(n)),i>0&&e>this._maxPayload)return this.writeBuffer.slice(0,i);e+=2}return this.writeBuffer}_hasPingExpired(){if(!this._pingTimeoutTime)return!0;const t=Date.now()>this._pingTimeoutTime;return t&&(this._pingTimeoutTime=0,ul(()=>{this._onClose("ping timeout")},this.setTimeoutFn)),t}write(t,e,i){return this._sendPacket("message",t,e,i),this}send(t,e,i){return this._sendPacket("message",t,e,i),this}_sendPacket(t,e,i,n){if(typeof e=="function"&&(n=e,e=void 0),typeof i=="function"&&(n=i,i=null),this.readyState==="closing"||this.readyState==="closed")return;i=i||{},i.compress=i.compress!==!1;const s={type:t,data:e,options:i};this.emitReserved("packetCreate",s),this.writeBuffer.push(s),n&&this.once("flush",n),this.flush()}close(){const t=()=>{this._onClose("forced close"),this.transport.close()},e=()=>{this.off("upgrade",e),this.off("upgradeError",e),t()},i=()=>{this.once("upgrade",e),this.once("upgradeError",e)};return(this.readyState==="opening"||this.readyState==="open")&&(this.readyState="closing",this.writeBuffer.length?this.once("drain",()=>{this.upgrading?i():t()}):this.upgrading?i():t()),this}_onError(t){if(Rn.priorWebsocketSuccess=!1,this.opts.tryAllTransports&&this.transports.length>1&&this.readyState==="opening")return this.transports.shift(),this._open();this.emitReserved("error",t),this._onClose("transport error",t)}_onClose(t,e){if(this.readyState==="opening"||this.readyState==="open"||this.readyState==="closing"){if(this.clearTimeoutFn(this._pingTimeoutTimer),this.transport.removeAllListeners("close"),this.transport.close(),this.transport.removeAllListeners(),oh&&(this._beforeunloadEventListener&&removeEventListener("beforeunload",this._beforeunloadEventListener,!1),this._offlineEventListener)){const i=Ca.indexOf(this._offlineEventListener);i!==-1&&Ca.splice(i,1)}this.readyState="closed",this.id=null,this.emitReserved("close",t,e),this.writeBuffer=[],this._prevBufferLen=0}}}Rn.protocol=Wm;class b1 extends Rn{constructor(){super(...arguments),this._upgrades=[]}onOpen(){if(super.onOpen(),this.readyState==="open"&&this.opts.upgrade)for(let t=0;t<this._upgrades.length;t++)this._probe(this._upgrades[t])}_probe(t){let e=this.createTransport(t),i=!1;Rn.priorWebsocketSuccess=!1;const n=()=>{i||(e.send([{type:"ping",data:"probe"}]),e.once("packet",u=>{if(!i)if(u.type==="pong"&&u.data==="probe"){if(this.upgrading=!0,this.emitReserved("upgrading",e),!e)return;Rn.priorWebsocketSuccess=e.name==="websocket",this.transport.pause(()=>{i||this.readyState!=="closed"&&(h(),this.setTransport(e),e.send([{type:"upgrade"}]),this.emitReserved("upgrade",e),e=null,this.upgrading=!1,this.flush())})}else{const d=new Error("probe error");d.transport=e.name,this.emitReserved("upgradeError",d)}}))};function s(){i||(i=!0,h(),e.close(),e=null)}const r=u=>{const d=new Error("probe error: "+u);d.transport=e.name,s(),this.emitReserved("upgradeError",d)};function a(){r("transport closed")}function l(){r("socket closed")}function c(u){e&&u.name!==e.name&&s()}const h=()=>{e.removeListener("open",n),e.removeListener("error",r),e.removeListener("close",a),this.off("close",l),this.off("upgrading",c)};e.once("open",n),e.once("error",r),e.once("close",a),this.once("close",l),this.once("upgrading",c),this._upgrades.indexOf("webtransport")!==-1&&t!=="webtransport"?this.setTimeoutFn(()=>{i||e.open()},200):e.open()}onHandshake(t){this._upgrades=this._filterUpgrades(t.upgrades),super.onHandshake(t)}_filterUpgrades(t){const e=[];for(let i=0;i<t.length;i++)~this.transports.indexOf(t[i])&&e.push(t[i]);return e}}let w1=class extends b1{constructor(t,e={}){const i=typeof t=="object",n=i?{...t}:{...e};(!n.transports||n.transports&&typeof n.transports[0]=="string")&&(n.transports=(n.transports||["polling","websocket","webtransport"]).map(s=>g1[s]).filter(s=>!!s)),super(i?n:t,n)}};function M1(o,t="",e){let i=o;e=e||typeof location<"u"&&location,o==null&&(o=e.protocol+"//"+e.host),typeof o=="string"&&(o.charAt(0)==="/"&&(o.charAt(1)==="/"?o=e.protocol+o:o=e.host+o),/^(https?|wss?):\/\//.test(o)||(typeof e<"u"?o=e.protocol+"//"+o:o="https://"+o),i=rh(o)),i.port||(/^(http|ws)$/.test(i.protocol)?i.port="80":/^(http|ws)s$/.test(i.protocol)&&(i.port="443")),i.path=i.path||"/";const s=i.host.indexOf(":")!==-1?"["+i.host+"]":i.host;return i.id=i.protocol+"://"+s+":"+i.port+t,i.href=i.protocol+"://"+s+(e&&e.port===i.port?"":":"+i.port),i}const S1=typeof ArrayBuffer=="function",E1=o=>typeof ArrayBuffer.isView=="function"?ArrayBuffer.isView(o):o.buffer instanceof ArrayBuffer,jm=Object.prototype.toString,T1=typeof Blob=="function"||typeof Blob<"u"&&jm.call(Blob)==="[object BlobConstructor]",A1=typeof File=="function"||typeof File<"u"&&jm.call(File)==="[object FileConstructor]";function rd(o){return S1&&(o instanceof ArrayBuffer||E1(o))||T1&&o instanceof Blob||A1&&o instanceof File}function Ra(o,t){if(!o||typeof o!="object")return!1;if(Array.isArray(o)){for(let e=0,i=o.length;e<i;e++)if(Ra(o[e]))return!0;return!1}if(rd(o))return!0;if(o.toJSON&&typeof o.toJSON=="function"&&arguments.length===1)return Ra(o.toJSON(),!0);for(const e in o)if(Object.prototype.hasOwnProperty.call(o,e)&&Ra(o[e]))return!0;return!1}function C1(o){const t=[],e=o.data,i=o;return i.data=Pa(e,t),i.attachments=t.length,{packet:i,buffers:t}}function Pa(o,t,e){if(!o)return o;if(rd(o)){const i={_placeholder:!0,num:t.length};return t.push(o),i}else if(Array.isArray(o)){const i=new Array(o.length);for(let n=0;n<o.length;n++)i[n]=Pa(o[n],t);return i}else if(typeof o=="object"&&!(o instanceof Date)){if(o.toJSON&&typeof o.toJSON=="function"&&!e)return Pa(o.toJSON(),t,!0);const i={};for(const n in o)Object.prototype.hasOwnProperty.call(o,n)&&(i[n]=Pa(o[n],t));return i}return o}function R1(o,t){return o.data=ah(o.data,t),delete o.attachments,o}function ah(o,t){if(!o)return o;if(o&&o._placeholder===!0){if(typeof o.num=="number"&&o.num>=0&&o.num<t.length)return t[o.num];throw new Error("illegal attachments")}else if(Array.isArray(o))for(let e=0;e<o.length;e++)o[e]=ah(o[e],t);else if(typeof o=="object")for(const e in o)Object.prototype.hasOwnProperty.call(o,e)&&(o[e]=ah(o[e],t));return o}const P1=["connect","connect_error","disconnect","disconnecting","newListener","removeListener"];var te;(function(o){o[o.CONNECT=0]="CONNECT",o[o.DISCONNECT=1]="DISCONNECT",o[o.EVENT=2]="EVENT",o[o.ACK=3]="ACK",o[o.CONNECT_ERROR=4]="CONNECT_ERROR",o[o.BINARY_EVENT=5]="BINARY_EVENT",o[o.BINARY_ACK=6]="BINARY_ACK"})(te||(te={}));class I1{constructor(t){this.replacer=t}encode(t){return(t.type===te.EVENT||t.type===te.ACK)&&Ra(t)?this.encodeAsBinary({type:t.type===te.EVENT?te.BINARY_EVENT:te.BINARY_ACK,nsp:t.nsp,data:t.data,id:t.id}):[this.encodeAsString(t)]}encodeAsString(t){let e=""+t.type;return(t.type===te.BINARY_EVENT||t.type===te.BINARY_ACK)&&(e+=t.attachments+"-"),t.nsp&&t.nsp!=="/"&&(e+=t.nsp+","),t.id!=null&&(e+=t.id),t.data!=null&&(e+=JSON.stringify(t.data,this.replacer)),e}encodeAsBinary(t){const e=C1(t),i=this.encodeAsString(e.packet),n=e.buffers;return n.unshift(i),n}}class od extends Ie{constructor(t){super(),this.opts=Object.assign({reviver:void 0,maxAttachments:10},typeof t=="function"?{reviver:t}:t)}add(t){let e;if(typeof t=="string"){if(this.reconstructor)throw new Error("got plaintext data when reconstructing a packet");e=this.decodeString(t);const i=e.type===te.BINARY_EVENT;i||e.type===te.BINARY_ACK?(e.type=i?te.EVENT:te.ACK,this.reconstructor=new L1(e)):super.emitReserved("decoded",e)}else if(rd(t)||t.base64)if(this.reconstructor)e=this.reconstructor.takeBinaryData(t),e&&(this.reconstructor=null,super.emitReserved("decoded",e));else throw new Error("got binary data when not reconstructing a packet");else throw new Error("Unknown type: "+t)}decodeString(t){let e=0;const i={type:Number(t.charAt(0))};if(te[i.type]===void 0)throw new Error("unknown packet type "+i.type);if(i.type===te.BINARY_EVENT||i.type===te.BINARY_ACK){const s=e+1;for(;t.charAt(++e)!=="-"&&e!=t.length;);const r=t.substring(s,e);if(r!=Number(r)||t.charAt(e)!=="-")throw new Error("Illegal attachments");const a=Number(r);if(!N1(a)||a<1)throw new Error("Illegal attachments");if(a>this.opts.maxAttachments)throw new Error("too many attachments");i.attachments=a}if(t.charAt(e+1)==="/"){const s=e+1;for(;++e&&!(t.charAt(e)===","||e===t.length););i.nsp=t.substring(s,e)}else i.nsp="/";const n=t.charAt(e+1);if(n!==""&&Number(n)==n){const s=e+1;for(;++e;){const r=t.charAt(e);if(r==null||Number(r)!=r){--e;break}if(e===t.length)break}i.id=Number(t.substring(s,e+1))}if(t.charAt(++e)){const s=this.tryParse(t.substr(e));if(od.isPayloadValid(i.type,s))i.data=s;else throw new Error("invalid payload")}return i}tryParse(t){try{return JSON.parse(t,this.opts.reviver)}catch{return!1}}static isPayloadValid(t,e){switch(t){case te.CONNECT:return gf(e);case te.DISCONNECT:return e===void 0;case te.CONNECT_ERROR:return typeof e=="string"||gf(e);case te.EVENT:case te.BINARY_EVENT:return Array.isArray(e)&&(typeof e[0]=="number"||typeof e[0]=="string"&&P1.indexOf(e[0])===-1);case te.ACK:case te.BINARY_ACK:return Array.isArray(e)}}destroy(){this.reconstructor&&(this.reconstructor.finishedReconstruction(),this.reconstructor=null)}}class L1{constructor(t){this.packet=t,this.buffers=[],this.reconPack=t}takeBinaryData(t){if(this.buffers.push(t),this.buffers.length===this.reconPack.attachments){const e=R1(this.reconPack,this.buffers);return this.finishedReconstruction(),e}return null}finishedReconstruction(){this.reconPack=null,this.buffers=[]}}const N1=Number.isInteger||function(o){return typeof o=="number"&&isFinite(o)&&Math.floor(o)===o};function gf(o){return Object.prototype.toString.call(o)==="[object Object]"}const D1=Object.freeze(Object.defineProperty({__proto__:null,Decoder:od,Encoder:I1,get PacketType(){return te}},Symbol.toStringTag,{value:"Module"}));function Si(o,t,e){return o.on(t,e),function(){o.off(t,e)}}const U1=Object.freeze({connect:1,connect_error:1,disconnect:1,disconnecting:1,newListener:1,removeListener:1});class Km extends Ie{constructor(t,e,i){super(),this.connected=!1,this.recovered=!1,this.receiveBuffer=[],this.sendBuffer=[],this._queue=[],this._queueSeq=0,this.ids=0,this.acks={},this.flags={},this.io=t,this.nsp=e,i&&i.auth&&(this.auth=i.auth),this._opts=Object.assign({},i),this.io._autoConnect&&this.open()}get disconnected(){return!this.connected}subEvents(){if(this.subs)return;const t=this.io;this.subs=[Si(t,"open",this.onopen.bind(this)),Si(t,"packet",this.onpacket.bind(this)),Si(t,"error",this.onerror.bind(this)),Si(t,"close",this.onclose.bind(this))]}get active(){return!!this.subs}connect(){return this.connected?this:(this.subEvents(),this.io._reconnecting||this.io.open(),this.io._readyState==="open"&&this.onopen(),this)}open(){return this.connect()}send(...t){return t.unshift("message"),this.emit.apply(this,t),this}emit(t,...e){var i,n,s;if(U1.hasOwnProperty(t))throw new Error('"'+t.toString()+'" is a reserved event name');if(e.unshift(t),this._opts.retries&&!this.flags.fromQueue&&!this.flags.volatile)return this._addToQueue(e),this;const r={type:te.EVENT,data:e};if(r.options={},r.options.compress=this.flags.compress!==!1,typeof e[e.length-1]=="function"){const h=this.ids++,u=e.pop();this._registerAckCallback(h,u),r.id=h}const a=(n=(i=this.io.engine)===null||i===void 0?void 0:i.transport)===null||n===void 0?void 0:n.writable,l=this.connected&&!(!((s=this.io.engine)===null||s===void 0)&&s._hasPingExpired());return this.flags.volatile&&!a||(l?(this.notifyOutgoingListeners(r),this.packet(r)):this.sendBuffer.push(r)),this.flags={},this}_registerAckCallback(t,e){var i;const n=(i=this.flags.timeout)!==null&&i!==void 0?i:this._opts.ackTimeout;if(n===void 0){this.acks[t]=e;return}const s=this.io.setTimeoutFn(()=>{delete this.acks[t];for(let a=0;a<this.sendBuffer.length;a++)this.sendBuffer[a].id===t&&this.sendBuffer.splice(a,1);e.call(this,new Error("operation has timed out"))},n),r=(...a)=>{this.io.clearTimeoutFn(s),e.apply(this,a)};r.withError=!0,this.acks[t]=r}emitWithAck(t,...e){return new Promise((i,n)=>{const s=(r,a)=>r?n(r):i(a);s.withError=!0,e.push(s),this.emit(t,...e)})}_addToQueue(t){let e;typeof t[t.length-1]=="function"&&(e=t.pop());const i={id:this._queueSeq++,tryCount:0,pending:!1,args:t,flags:Object.assign({fromQueue:!0},this.flags)};t.push((n,...s)=>(this._queue[0],n!==null?i.tryCount>this._opts.retries&&(this._queue.shift(),e&&e(n)):(this._queue.shift(),e&&e(null,...s)),i.pending=!1,this._drainQueue())),this._queue.push(i),this._drainQueue()}_drainQueue(t=!1){if(!this.connected||this._queue.length===0)return;const e=this._queue[0];e.pending&&!t||(e.pending=!0,e.tryCount++,this.flags=e.flags,this.emit.apply(this,e.args))}packet(t){t.nsp=this.nsp,this.io._packet(t)}onopen(){typeof this.auth=="function"?this.auth(t=>{this._sendConnectPacket(t)}):this._sendConnectPacket(this.auth)}_sendConnectPacket(t){this.packet({type:te.CONNECT,data:this._pid?Object.assign({pid:this._pid,offset:this._lastOffset},t):t})}onerror(t){this.connected||this.emitReserved("connect_error",t)}onclose(t,e){this.connected=!1,delete this.id,this.emitReserved("disconnect",t,e),this._clearAcks()}_clearAcks(){Object.keys(this.acks).forEach(t=>{if(!this.sendBuffer.some(i=>String(i.id)===t)){const i=this.acks[t];delete this.acks[t],i.withError&&i.call(this,new Error("socket has been disconnected"))}})}onpacket(t){if(t.nsp===this.nsp)switch(t.type){case te.CONNECT:t.data&&t.data.sid?this.onconnect(t.data.sid,t.data.pid):this.emitReserved("connect_error",new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));break;case te.EVENT:case te.BINARY_EVENT:this.onevent(t);break;case te.ACK:case te.BINARY_ACK:this.onack(t);break;case te.DISCONNECT:this.ondisconnect();break;case te.CONNECT_ERROR:this.destroy();const i=new Error(t.data.message);i.data=t.data.data,this.emitReserved("connect_error",i);break}}onevent(t){const e=t.data||[];t.id!=null&&e.push(this.ack(t.id)),this.connected?this.emitEvent(e):this.receiveBuffer.push(Object.freeze(e))}emitEvent(t){if(this._anyListeners&&this._anyListeners.length){const e=this._anyListeners.slice();for(const i of e)i.apply(this,t)}super.emit.apply(this,t),this._pid&&t.length&&typeof t[t.length-1]=="string"&&(this._lastOffset=t[t.length-1])}ack(t){const e=this;let i=!1;return function(...n){i||(i=!0,e.packet({type:te.ACK,id:t,data:n}))}}onack(t){const e=this.acks[t.id];typeof e=="function"&&(delete this.acks[t.id],e.withError&&t.data.unshift(null),e.apply(this,t.data))}onconnect(t,e){this.id=t,this.recovered=e&&this._pid===e,this._pid=e,this.connected=!0,this.emitBuffered(),this._drainQueue(!0),this.emitReserved("connect")}emitBuffered(){this.receiveBuffer.forEach(t=>this.emitEvent(t)),this.receiveBuffer=[],this.sendBuffer.forEach(t=>{this.notifyOutgoingListeners(t),this.packet(t)}),this.sendBuffer=[]}ondisconnect(){this.destroy(),this.onclose("io server disconnect")}destroy(){this.subs&&(this.subs.forEach(t=>t()),this.subs=void 0),this.io._destroy(this)}disconnect(){return this.connected&&this.packet({type:te.DISCONNECT}),this.destroy(),this.connected&&this.onclose("io client disconnect"),this}close(){return this.disconnect()}compress(t){return this.flags.compress=t,this}get volatile(){return this.flags.volatile=!0,this}timeout(t){return this.flags.timeout=t,this}onAny(t){return this._anyListeners=this._anyListeners||[],this._anyListeners.push(t),this}prependAny(t){return this._anyListeners=this._anyListeners||[],this._anyListeners.unshift(t),this}offAny(t){if(!this._anyListeners)return this;if(t){const e=this._anyListeners;for(let i=0;i<e.length;i++)if(t===e[i])return e.splice(i,1),this}else this._anyListeners=[];return this}listenersAny(){return this._anyListeners||[]}onAnyOutgoing(t){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.push(t),this}prependAnyOutgoing(t){return this._anyOutgoingListeners=this._anyOutgoingListeners||[],this._anyOutgoingListeners.unshift(t),this}offAnyOutgoing(t){if(!this._anyOutgoingListeners)return this;if(t){const e=this._anyOutgoingListeners;for(let i=0;i<e.length;i++)if(t===e[i])return e.splice(i,1),this}else this._anyOutgoingListeners=[];return this}listenersAnyOutgoing(){return this._anyOutgoingListeners||[]}notifyOutgoingListeners(t){if(this._anyOutgoingListeners&&this._anyOutgoingListeners.length){const e=this._anyOutgoingListeners.slice();for(const i of e)i.apply(this,t.data)}}}function sr(o){o=o||{},this.ms=o.min||100,this.max=o.max||1e4,this.factor=o.factor||2,this.jitter=o.jitter>0&&o.jitter<=1?o.jitter:0,this.attempts=0}sr.prototype.duration=function(){var o=this.ms*Math.pow(this.factor,this.attempts++);if(this.jitter){var t=Math.random(),e=Math.floor(t*this.jitter*o);o=Math.floor(t*10)&1?o+e:o-e}return Math.min(o,this.max)|0};sr.prototype.reset=function(){this.attempts=0};sr.prototype.setMin=function(o){this.ms=o};sr.prototype.setMax=function(o){this.max=o};sr.prototype.setJitter=function(o){this.jitter=o};class lh extends Ie{constructor(t,e){var i;super(),this.nsps={},this.subs=[],t&&typeof t=="object"&&(e=t,t=void 0),e=e||{},e.path=e.path||"/socket.io",this.opts=e,fl(this,e),this.reconnection(e.reconnection!==!1),this.reconnectionAttempts(e.reconnectionAttempts||1/0),this.reconnectionDelay(e.reconnectionDelay||1e3),this.reconnectionDelayMax(e.reconnectionDelayMax||5e3),this.randomizationFactor((i=e.randomizationFactor)!==null&&i!==void 0?i:.5),this.backoff=new sr({min:this.reconnectionDelay(),max:this.reconnectionDelayMax(),jitter:this.randomizationFactor()}),this.timeout(e.timeout==null?2e4:e.timeout),this._readyState="closed",this.uri=t;const n=e.parser||D1;this.encoder=new n.Encoder,this.decoder=new n.Decoder,this._autoConnect=e.autoConnect!==!1,this._autoConnect&&this.open()}reconnection(t){return arguments.length?(this._reconnection=!!t,t||(this.skipReconnect=!0),this):this._reconnection}reconnectionAttempts(t){return t===void 0?this._reconnectionAttempts:(this._reconnectionAttempts=t,this)}reconnectionDelay(t){var e;return t===void 0?this._reconnectionDelay:(this._reconnectionDelay=t,(e=this.backoff)===null||e===void 0||e.setMin(t),this)}randomizationFactor(t){var e;return t===void 0?this._randomizationFactor:(this._randomizationFactor=t,(e=this.backoff)===null||e===void 0||e.setJitter(t),this)}reconnectionDelayMax(t){var e;return t===void 0?this._reconnectionDelayMax:(this._reconnectionDelayMax=t,(e=this.backoff)===null||e===void 0||e.setMax(t),this)}timeout(t){return arguments.length?(this._timeout=t,this):this._timeout}maybeReconnectOnOpen(){!this._reconnecting&&this._reconnection&&this.backoff.attempts===0&&this.reconnect()}open(t){if(~this._readyState.indexOf("open"))return this;this.engine=new w1(this.uri,this.opts);const e=this.engine,i=this;this._readyState="opening",this.skipReconnect=!1;const n=Si(e,"open",function(){i.onopen(),t&&t()}),s=a=>{this.cleanup(),this._readyState="closed",this.emitReserved("error",a),t?t(a):this.maybeReconnectOnOpen()},r=Si(e,"error",s);if(this._timeout!==!1){const a=this._timeout,l=this.setTimeoutFn(()=>{n(),s(new Error("timeout")),e.close()},a);this.opts.autoUnref&&l.unref(),this.subs.push(()=>{this.clearTimeoutFn(l)})}return this.subs.push(n),this.subs.push(r),this}connect(t){return this.open(t)}onopen(){this.cleanup(),this._readyState="open",this.emitReserved("open");const t=this.engine;this.subs.push(Si(t,"ping",this.onping.bind(this)),Si(t,"data",this.ondata.bind(this)),Si(t,"error",this.onerror.bind(this)),Si(t,"close",this.onclose.bind(this)),Si(this.decoder,"decoded",this.ondecoded.bind(this)))}onping(){this.emitReserved("ping")}ondata(t){try{this.decoder.add(t)}catch(e){this.onclose("parse error",e)}}ondecoded(t){ul(()=>{this.emitReserved("packet",t)},this.setTimeoutFn)}onerror(t){this.emitReserved("error",t)}socket(t,e){let i=this.nsps[t];return i?this._autoConnect&&!i.active&&i.connect():(i=new Km(this,t,e),this.nsps[t]=i),i}_destroy(t){const e=Object.keys(this.nsps);for(const i of e)if(this.nsps[i].active)return;this._close()}_packet(t){const e=this.encoder.encode(t);for(let i=0;i<e.length;i++)this.engine.write(e[i],t.options)}cleanup(){this.subs.forEach(t=>t()),this.subs.length=0,this.decoder.destroy()}_close(){this.skipReconnect=!0,this._reconnecting=!1,this.onclose("forced close")}disconnect(){return this._close()}onclose(t,e){var i;this.cleanup(),(i=this.engine)===null||i===void 0||i.close(),this.backoff.reset(),this._readyState="closed",this.emitReserved("close",t,e),this._reconnection&&!this.skipReconnect&&this.reconnect()}reconnect(){if(this._reconnecting||this.skipReconnect)return this;const t=this;if(this.backoff.attempts>=this._reconnectionAttempts)this.backoff.reset(),this.emitReserved("reconnect_failed"),this._reconnecting=!1;else{const e=this.backoff.duration();this._reconnecting=!0;const i=this.setTimeoutFn(()=>{t.skipReconnect||(this.emitReserved("reconnect_attempt",t.backoff.attempts),!t.skipReconnect&&t.open(n=>{n?(t._reconnecting=!1,t.reconnect(),this.emitReserved("reconnect_error",n)):t.onreconnect()}))},e);this.opts.autoUnref&&i.unref(),this.subs.push(()=>{this.clearTimeoutFn(i)})}}onreconnect(){const t=this.backoff.attempts;this._reconnecting=!1,this.backoff.reset(),this.emitReserved("reconnect",t)}}const wr={};function Ia(o,t){typeof o=="object"&&(t=o,o=void 0),t=t||{};const e=M1(o,t.path||"/socket.io"),i=e.source,n=e.id,s=e.path,r=wr[n]&&s in wr[n].nsps,a=t.forceNew||t["force new connection"]||t.multiplex===!1||r;let l;return a?l=new lh(i,t):(wr[n]||(wr[n]=new lh(i,t)),l=wr[n]),e.query&&!t.query&&(t.query=e.queryKey),l.socket(e.path,t)}Object.assign(Ia,{Manager:lh,Socket:Km,io:Ia,connect:Ia});const pc={};class O1{constructor(t=null){this.url=t||(pc==null?void 0:pc.VITE_SOCKET_URL)||(window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1"?window.location.origin:"https://147-224-158-118.sslip.io"),this.socket=null,this.handlers=new Map,this.roomId=null,this.connected=!1}connect(){if(this.socket)return this;this.socket=Ia(this.url,{transports:["websocket","polling"],reconnectionAttempts:8}),this.socket.on("connect",()=>{this.connected=!0,this.roomId&&this.joinRoom(this.roomId,this.faction),this._emitLocal("connected")}),this.socket.on("disconnect",()=>{this.connected=!1,this._emitLocal("disconnected")});for(const[t,e]of this.handlers)for(const i of e)this.socket.on(t,i);return this}on(t,e){return this.handlers.has(t)||this.handlers.set(t,[]),this.handlers.get(t).push(e),this.socket&&this.socket.on(t,e),this}_emitLocal(t,e){const i=this.handlers.get(t)||[];for(const n of i)n(e)}joinRoom(t,e="Attacker"){this.roomId=t,this.faction=e,this.socket&&this.connected&&this.socket.emit("join_match",{roomId:t,faction:e})}launchBall(t,e){this.socket&&this.socket.emit("launch_ball",{roomId:this.roomId,impulse:t,position:e})}placeSpiritTrap(t,e){this.socket&&this.socket.emit("place_spirit_trap",{roomId:this.roomId,trapId:t,position:e})}sendEmote(t){this.socket&&this.socket.emit("emote",{roomId:this.roomId,emote:t})}disconnect(){this.socket&&this.socket.disconnect(),this.socket=null,this.connected=!1}}const B1=new O1;class F1{constructor(t){this.scene=t,this.remoteBalls=new Map}_getOrCreateBall(t){if(this.remoteBalls.has(t))return this.remoteBalls.get(t);const e=new Ct(new Nn(.5,24,24),new me({color:16724838,metalness:.8,roughness:.2,emissive:3342353}));e.castShadow=!0,this.scene.add(e);const i={mesh:e,target:new R(0,1,-8),impulse:null};return this.remoteBalls.set(t,i),i}onBallLaunched({playerId:t,impulse:e,position:i}){const n=this._getOrCreateBall(t);n.mesh.position.set(i.x,i.y,i.z),n.target.set(i.x,i.y,i.z),n.impulse=e?new S(e.x,e.y,e.z):null,n.velocity=n.impulse?n.impulse.scale(1/1.5):new S(0,0,0),n.launchedAt=performance.now()}update(t){for(const i of this.remoteBalls.values())i.velocity&&(i.velocity.y+=-9.81*t,i.mesh.position.x+=i.velocity.x*t,i.mesh.position.y+=i.velocity.y*t,i.mesh.position.z+=i.velocity.z*t,i.mesh.position.y<.5&&(i.mesh.position.y=.5,i.velocity.y=-i.velocity.y*.85,i.velocity.x*=.92,i.velocity.z*=.92,Math.abs(i.velocity.y)<.5&&(i.velocity=null)))}removePlayer(t){const e=this.remoteBalls.get(t);e&&(this.scene.remove(e.mesh),this.remoteBalls.delete(t))}}class z1{constructor(t){this.camera=t,this.target=null,this.offset=new R(0,8,12),this.lerpFactor=.06,this.enabled=!1}follow(t){this.target=t,this.enabled=!!t}unfollow(){this.target=null,this.enabled=!1}update(){if(!this.enabled||!this.target)return;const t=this.target.position.clone().add(this.offset);this.camera.position.lerp(t,this.lerpFactor),this.camera.lookAt(this.target.position)}}const k1={DISCO_LIGHTS:"DISCO_LIGHTS"};class V1{constructor(t){this.socketManager=t,this.lastEmoteSent=0,this.lastDistractionSent=0,this.socketManager&&this.setupListeners()}setupListeners(){this.socketManager.on("emote_triggered",t=>{console.log(`[DistractionSync] Emote received from ${t.playerId}:`,t),this.onEmoteCallback&&this.onEmoteCallback(t)}),this.socketManager.on("distraction_triggered",t=>{console.log(`⚡ [DistractionSync] Distraction triggered (${t.distractionType}) by ${t.playerId}:`,t),this.onDistractionCallback&&this.onDistractionCallback(t)}),this.socketManager.on("emote_rate_limited",t=>{console.warn("[DistractionSync] Emote rate limited by server:",t)}),this.socketManager.on("distraction_rate_limited",t=>{console.warn("[DistractionSync] Distraction rate limited by server:",t)})}sendEmote(t,e,i={x:0,y:0,z:0}){const n=Date.now();return n-this.lastEmoteSent<500?(console.warn("[DistractionSync] Local emote cooldown active."),!1):(this.lastEmoteSent=n,this.socketManager?(this.socketManager.emit("trigger_emote",{roomId:t||this.socketManager.currentRoomId,emoteId:e,position:i,timestamp:n}),!0):!1)}triggerDistraction(t,e=k1.DISCO_LIGHTS,i=1,n=2e3){const s=Date.now();return s-this.lastDistractionSent<3e3?(console.warn("[DistractionSync] Local distraction cooldown active."),!1):(this.lastDistractionSent=s,this.socketManager?(this.socketManager.emit("trigger_distraction",{roomId:t||this.socketManager.currentRoomId,distractionType:e,intensity:i,duration:n,timestamp:s}),!0):!1)}onEmote(t){this.onEmoteCallback=t}onDistraction(t){this.onDistractionCallback=t}}const mc={LOBBY:"LOBBY",BUILDING_PHASE:"BUILDING_PHASE",CLOSED:"CLOSED"};class G1{constructor(t){this.socketManager=t,this.currentPhase=mc.LOBBY,this.phaseEndsAt=0,this.roomData=null,this.phaseChangeCallbacks=[],this.roomStateCallbacks=[],this.matchFoundCallbacks=[],this.socketManager&&this.setupListeners()}setupListeners(){this.socketManager.on("match_found",t=>{var e;console.log(`⚡ [LobbyStateMachine] Match Found! Room: ${t.roomId}`),this.roomData=t,this.setPhase(t.phase||mc.BUILDING_PHASE,t.phaseEndsAt),this.socketManager.onRoomStateUpdate&&this.socketManager.onRoomStateUpdate(t,(e=this.socketManager.playerData)==null?void 0:e.playerId),this.matchFoundCallbacks.forEach(i=>i(t))}),this.socketManager.on("room_state",t=>{this.roomData=t,t.phase&&t.phase!==this.currentPhase&&this.setPhase(t.phase,t.phaseEndsAt),this.roomStateCallbacks.forEach(e=>e(t))}),this.socketManager.on("phase_changed",t=>{console.log(`[LobbyStateMachine] Phase changed: ${this.currentPhase} -> ${t.phase}`),t.roomState&&(this.roomData=t.roomState),this.setPhase(t.phase,t.phaseEndsAt)}),this.socketManager.on("room_rehydrated",t=>{console.log(`⚡ [LobbyStateMachine] Room re-hydrated cleanly into phase ${t.phase}!`),this.roomData=t.roomState,this.setPhase(t.phase,t.phaseEndsAt)}),this.socketManager.on("room_closed",()=>{this.setPhase(mc.CLOSED,0)})}setPhase(t,e=0){const i=this.currentPhase;this.currentPhase=t,this.phaseEndsAt=e;const n={previousPhase:i,currentPhase:t,phaseEndsAt:e,remainingMs:Math.max(0,e-Date.now()),roomData:this.roomData};this.phaseChangeCallbacks.forEach(s=>s(n))}getRemainingSeconds(){return this.phaseEndsAt?Math.max(0,Math.ceil((this.phaseEndsAt-Date.now())/1e3)):0}getCurrentPhase(){return this.currentPhase}getRoomData(){return this.roomData}onPhaseChange(t){typeof t=="function"&&this.phaseChangeCallbacks.push(t)}onRoomState(t){typeof t=="function"&&this.roomStateCallbacks.push(t)}onMatchFound(t){typeof t=="function"&&this.matchFoundCallbacks.push(t)}}const Kn={FIRE:"fire",SLIME:"slime",MATRIX:"matrix",TORNADO:"tornado"};class H1{constructor(t,e=300){this.scene=t,this.maxParticles=e,this.currentMode=Kn.FIRE,this.positions=new Float32Array(e*3),this.velocities=new Float32Array(e*3),this.colors=new Float32Array(e*3),this.sizes=new Float32Array(e),this.lifespan=new Float32Array(e),this.maxLifespan=new Float32Array(e),this.activeCount=0,this.geometry=new kt,this.geometry.setAttribute("position",new ie(this.positions,3)),this.geometry.setAttribute("color",new ie(this.colors,3)),this.geometry.setAttribute("size",new ie(this.sizes,1)),this.material=new ir({size:.35,vertexColors:!0,transparent:!0,opacity:.85,blending:hs,depthWrite:!1}),this.particleMesh=new oo(this.geometry,this.material),this.scene.add(this.particleMesh)}setMode(t){Object.values(Kn).includes(t)&&(this.currentMode=t)}emit(t,e,i=2){for(let n=0;n<i&&!(this.activeCount>=this.maxParticles);n++){const s=this.activeCount,r=s*3;this.positions[r]=t.x+(Math.random()-.5)*.2,this.positions[r+1]=t.y+(Math.random()-.5)*.2,this.positions[r+2]=t.z+(Math.random()-.5)*.2;const a=.4+Math.random()*.4;switch(this.lifespan[s]=a,this.maxLifespan[s]=a,this.sizes[s]=.3+Math.random()*.25,this.currentMode){case Kn.FIRE:this.velocities[r]=-e.x*.1+(Math.random()-.5)*.8,this.velocities[r+1]=1.2+Math.random()*1.5,this.velocities[r+2]=-e.z*.1+(Math.random()-.5)*.8,this.colors[r]=1,this.colors[r+1]=.5,this.colors[r+2]=.1;break;case Kn.SLIME:this.velocities[r]=(Math.random()-.5)*.5,this.velocities[r+1]=-1.5-Math.random()*1,this.velocities[r+2]=(Math.random()-.5)*.5,this.colors[r]=.1,this.colors[r+1]=1,this.colors[r+2]=.2;break;case Kn.MATRIX:this.velocities[r]=0,this.velocities[r+1]=-2-Math.random()*1.5,this.velocities[r+2]=0,this.colors[r]=.2,this.colors[r+1]=.95,this.colors[r+2]=.5;break;case Kn.TORNADO:const l=Math.random()*Math.PI*2,c=2.5;this.velocities[r]=Math.cos(l)*c,this.velocities[r+1]=(Math.random()-.5)*1,this.velocities[r+2]=Math.sin(l)*c,this.colors[r]=0,this.colors[r+1]=.8+Math.random()*.2,this.colors[r+2]=1;break}this.activeCount++}}update(t){let e=0;for(;e<this.activeCount;){if(this.lifespan[e]-=t,this.lifespan[e]<=0){const s=this.activeCount-1;if(e!==s){for(let r=0;r<3;r++)this.positions[e*3+r]=this.positions[s*3+r],this.velocities[e*3+r]=this.velocities[s*3+r],this.colors[e*3+r]=this.colors[s*3+r];this.sizes[e]=this.sizes[s],this.lifespan[e]=this.lifespan[s],this.maxLifespan[e]=this.maxLifespan[s]}this.activeCount--;continue}const i=e*3,n=this.lifespan[e]/this.maxLifespan[e];this.positions[i]+=this.velocities[i]*t,this.positions[i+1]+=this.velocities[i+1]*t,this.positions[i+2]+=this.velocities[i+2]*t,this.sizes[e]=.1+.3*n,this.currentMode===Kn.FIRE&&(this.colors[i+1]=n*.6),e++}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.color.needsUpdate=!0,this.geometry.attributes.size.needsUpdate=!0,this.geometry.setDrawRange(0,this.activeCount)}dispose(){this.particleMesh&&(this.scene.remove(this.particleMesh),this.geometry.dispose(),this.material.dispose())}}class W1{constructor(t){this.camera=t,this.isActive=!1,this.defaultFov=t.fov,this.clutchFov=38,this.currentFov=t.fov,this.timeScale=1,this.targetTimeScale=1,this.slowMoFactor=.25,this.originalPosition=new R,this.originalLookAt=new R(0,0,0),this.targetLookAt=new R,this.orbitAngle=0,this.orbitRadius=4.5,this.orbitHeight=2.5,this.lerpSpeed=4}activate(t){this.isActive=!0,this.targetTimeScale=this.slowMoFactor,this.targetLookAt.copy(t),this.originalPosition.copy(this.camera.position)}deactivate(){this.isActive=!1,this.targetTimeScale=1}update(t,e=null){if(this.timeScale+=(this.targetTimeScale-this.timeScale)*Math.min(1,t*6),this.isActive&&e){this.targetLookAt.copy(e),this.orbitAngle+=t*.8;const i=new R(e.x+Math.sin(this.orbitAngle)*this.orbitRadius,e.y+this.orbitHeight,e.z+Math.cos(this.orbitAngle)*this.orbitRadius);this.camera.position.lerp(i,Math.min(1,t*this.lerpSpeed)),this.currentFov+=(this.clutchFov-this.currentFov)*Math.min(1,t*this.lerpSpeed),this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix(),this.camera.lookAt(this.targetLookAt)}else!this.isActive&&Math.abs(this.currentFov-this.defaultFov)>.1&&(this.currentFov+=(this.defaultFov-this.currentFov)*Math.min(1,t*this.lerpSpeed),this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix())}getScaledDelta(t){return t*this.timeScale}}const q1=`
varying vec2 vUv;
varying vec3 vNormal;

void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,X1=`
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
`;class $1{constructor(t,e=null){this.scene=t,this.ambientLight=e,this.isActive=!1,this.duration=0,this.elapsed=0,this.laserGroup=new Fe,this.scene.add(this.laserGroup),this.laserBeams=[],this.laserColors=[new pt(65535),new pt(16711935),new pt(65280),new pt(16776960)],this.createLaserBeams(8),this.laserGroup.visible=!1}createLaserBeams(t){const e=new Ti(.04,.25,25,12,1,!0);e.rotateX(Math.PI/2);for(let i=0;i<t;i++){const n=new ti({vertexShader:q1,fragmentShader:X1,uniforms:{uColor:{value:this.laserColors[i%this.laserColors.length]},uTime:{value:0},uIntensity:{value:2}},transparent:!0,blending:hs,depthWrite:!1,side:Ce}),s=new Ct(e,n);s.position.set((Math.random()-.5)*12,8+Math.random()*4,(Math.random()-.5)*12),this.laserGroup.add(s),this.laserBeams.push({mesh:s,mat:n,baseRot:new qe(Math.PI*.2,i/t*Math.PI*2,0),speed:1.5+Math.random()*2})}}activate(t=5){this.isActive=!0,this.duration=t,this.elapsed=0,this.laserGroup.visible=!0}deactivate(){this.isActive=!1,this.laserGroup.visible=!1,this.ambientLight&&this.ambientLight.color.setHex(16777215)}update(t,e){if(this.isActive){if(this.elapsed+=t,this.duration>0&&this.elapsed>=this.duration){this.deactivate();return}if(this.ambientLight){const i=e*.5%1;this.ambientLight.color.setHSL(i,.9,.6)}this.laserBeams.forEach((i,n)=>{i.mat.uniforms.uTime.value=e;const s=Math.sin(e*i.speed+n)*.6,r=Math.cos(e*i.speed*.8+n)*.8;i.mesh.rotation.x=i.baseRot.x+s,i.mesh.rotation.y=i.baseRot.y+r})}}dispose(){this.laserGroup&&(this.scene.remove(this.laserGroup),this.laserBeams.forEach(t=>{t.mesh.geometry.dispose(),t.mat.dispose()}))}}class Y1{constructor(t){this.camera=t,this.trauma=0,this.decayRate=1.4,this.maxPositionOffset=.6,this.maxAngleOffset=.08,this.time=0,this.offset=new R,this.rotationOffset=new qe,this.basePosition=t.position.clone(),this.baseRotation=t.rotation.clone()}addTrauma(t){this.trauma=Math.min(1,this.trauma+t)}triggerImpact(t,e=5){if(t>e){const i=Math.min(1,(t-e)/20+.2);this.addTrauma(i)}}noise(t){return Math.sin(t*12.9898+78.233)*2-1}update(t){if(this.trauma<=0)return;this.time+=t*30;const e=Math.pow(this.trauma,2),i=this.noise(this.time)*this.maxPositionOffset*e,n=this.noise(this.time+10)*this.maxPositionOffset*e,s=this.noise(this.time+20)*this.maxPositionOffset*e;this.offset.set(i,n,s),this.camera.position.add(this.offset);const r=this.noise(this.time+30)*this.maxAngleOffset*e,a=this.noise(this.time+40)*this.maxAngleOffset*e,l=this.noise(this.time+50)*this.maxAngleOffset*e;this.camera.rotation.x+=a,this.camera.rotation.y+=l,this.camera.rotation.z+=r,this.trauma=Math.max(0,this.trauma-this.decayRate*t)}}const Z1=`
varying vec2 vUv;
void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,j1=`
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
`;class K1{constructor(t){this.scene=t,this.decals=[],this.particles=[],this.maxDroplets=100,this.positions=new Float32Array(this.maxDroplets*3),this.velocities=new Float32Array(this.maxDroplets*3),this.lifespan=new Float32Array(this.maxDroplets),this.activeCount=0,this.geometry=new kt,this.geometry.setAttribute("position",new ie(this.positions,3)),this.particleMaterial=new ir({color:4859153,size:.3,transparent:!0,opacity:.95}),this.particleMesh=new oo(this.geometry,this.particleMaterial),this.scene.add(this.particleMesh)}triggerSplat(t,e=new R(0,1,0)){this.createDecal(t,e),this.emitDroplets(t,e)}createDecal(t,e){const i=1+Math.random()*.8,n=new pi(i,i),s=new ti({vertexShader:Z1,fragmentShader:j1,uniforms:{uOpacity:{value:1},uTime:{value:Math.random()*10}},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),r=new Ct(n,s);r.position.copy(t).addScaledVector(e,.02),r.quaternion.setFromUnitVectors(new R(0,0,1),e),r.rotateZ(Math.PI*2*Math.random()),this.scene.add(r),this.decals.push({mesh:r,mat:s,life:8,maxLife:8})}emitDroplets(t,e){for(let n=0;n<15&&!(this.activeCount>=this.maxDroplets);n++){const s=this.activeCount,r=s*3;this.positions[r]=t.x,this.positions[r+1]=t.y,this.positions[r+2]=t.z;const a=new R((Math.random()-.5)*2,Math.random()*2,(Math.random()-.5)*2).addScaledVector(e,2.5);this.velocities[r]=a.x,this.velocities[r+1]=a.y,this.velocities[r+2]=a.z,this.lifespan[s]=1+Math.random()*.5,this.activeCount++}}update(t){let e=0;for(;e<this.activeCount;){if(this.lifespan[e]-=t,this.lifespan[e]<=0){const n=this.activeCount-1;if(e!==n){for(let s=0;s<3;s++)this.positions[e*3+s]=this.positions[n*3+s],this.velocities[e*3+s]=this.velocities[n*3+s];this.lifespan[e]=this.lifespan[n]}this.activeCount--;continue}const i=e*3;this.velocities[i+1]-=9.81*t*.5,this.positions[i]+=this.velocities[i]*t,this.positions[i+1]+=this.velocities[i+1]*t,this.positions[i+2]+=this.velocities[i+2]*t,e++}this.geometry.attributes.position.needsUpdate=!0,this.geometry.setDrawRange(0,this.activeCount);for(let i=this.decals.length-1;i>=0;i--){const n=this.decals[i];n.life-=t,n.life<2&&(n.mat.uniforms.uOpacity.value=Math.max(0,n.life/2)),n.life<=0&&(this.scene.remove(n.mesh),n.mesh.geometry.dispose(),n.mat.dispose(),this.decals.splice(i,1))}}dispose(){this.particleMesh&&(this.scene.remove(this.particleMesh),this.geometry.dispose(),this.particleMaterial.dispose()),this.decals.forEach(t=>{this.scene.remove(t.mesh),t.mesh.geometry.dispose(),t.mat.dispose()})}}const J1=`
varying vec2 vUv;
void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Q1=`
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
`;class tT{constructor(t,e=200){this.scene=t,this.maxConfetti=e;const i=new pi(.15,.25),n=new me({side:Ce,metalness:.3,roughness:.4});this.instancedMesh=new Dh(i,n,e),this.instancedMesh.instanceMatrix.setUsage(bp),this.instancedMesh.count=0,this.scene.add(this.instancedMesh),this.positions=[],this.velocities=[],this.rotations=[],this.rotSpeeds=[],this.lifespan=[],this.maxLifespan=[],this.colors=[],this.palette=[new pt(16766720),new pt(58879),new pt(16711807),new pt(65382),new pt(16724736)],this.shockwaves=[]}triggerWinConfetti(t){new ee;const e=Math.min(150,this.maxConfetti);for(let i=0;i<e;i++){const n=Math.random()*Math.PI*2,s=Math.PI*.15+Math.random()*Math.PI*.35,r=6+Math.random()*8,a=Math.cos(n)*Math.cos(s)*r,l=Math.sin(s)*r+3,c=Math.sin(n)*Math.cos(s)*r,h=t.clone().add(new R((Math.random()-.5)*.4,.2,(Math.random()-.5)*.4)),u=this.palette[Math.floor(Math.random()*this.palette.length)];this.positions.push(h),this.velocities.push(new R(a,l,c)),this.rotations.push(new qe(Math.random()*Math.PI,Math.random()*Math.PI,0)),this.rotSpeeds.push(new R((Math.random()-.5)*10,(Math.random()-.5)*10,(Math.random()-.5)*10));const d=2.5+Math.random()*1.5;this.lifespan.push(d),this.maxLifespan.push(d),this.colors.push(u),this.instancedMesh.setColorAt(i,u)}this.instancedMesh.count=e,this.instancedMesh.instanceColor.needsUpdate=!0,this.spawnShockwave(t)}spawnShockwave(t){const e=new pi(6,6);e.rotateX(-Math.PI/2);const i=new ti({vertexShader:J1,fragmentShader:Q1,uniforms:{uProgress:{value:0},uColor:{value:new pt(58879)}},transparent:!0,depthWrite:!1,blending:hs}),n=new Ct(e,i);n.position.copy(t).add(new R(0,.05,0)),this.scene.add(n),this.shockwaves.push({mesh:n,mat:i,progress:0,speed:1.5})}update(t){const e=new ee;let i=0;for(let n=0;n<this.positions.length;n++){if(this.lifespan[n]-=t,this.lifespan[n]<=0)continue;const s=this.positions[n],r=this.velocities[n],a=this.rotations[n],l=this.rotSpeeds[n];r.x*=1-t*.8,r.z*=1-t*.8,r.y-=9.81*t*.6,s.addScaledVector(r,t),a.x+=l.x*t,a.y+=l.y*t,a.z+=l.z*t,e.position.copy(s),e.rotation.copy(a),e.scale.setScalar(Math.min(1,this.lifespan[n])),e.updateMatrix(),this.instancedMesh.setMatrixAt(i,e.matrix),this.instancedMesh.setColorAt(i,this.colors[n]),i++}i>0?(this.instancedMesh.count=i,this.instancedMesh.instanceMatrix.needsUpdate=!0,this.instancedMesh.instanceColor.needsUpdate=!0):(this.instancedMesh.count=0,this.positions=[],this.velocities=[],this.rotations=[],this.rotSpeeds=[],this.lifespan=[],this.colors=[]);for(let n=this.shockwaves.length-1;n>=0;n--){const s=this.shockwaves[n];s.progress+=s.speed*t,s.mat.uniforms.uProgress.value=Math.min(1,s.progress),s.progress>=1&&(this.scene.remove(s.mesh),s.mesh.geometry.dispose(),s.mat.dispose(),this.shockwaves.splice(n,1))}}dispose(){this.instancedMesh&&(this.scene.remove(this.instancedMesh),this.instancedMesh.geometry.dispose(),this.instancedMesh.material.dispose()),this.shockwaves.forEach(t=>{this.scene.remove(t.mesh),t.mesh.geometry.dispose(),t.mat.dispose()})}}class eT{constructor(){this.ctx=null,this.masterGain=null,this.isMuted=!1,this.masterVolume=.8,this.isInitialized=!1,this.stretchOsc=null,this.stretchGain=null}init(){if(this.isInitialized&&this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;t&&(this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.setValueAtTime(this.masterVolume,this.ctx.currentTime),this.masterGain.connect(this.ctx.destination),this.isInitialized=!0)}ensureContext(){this.isInitialized?this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume():this.init()}setMuted(t){this.isMuted=t,this.masterGain&&this.ctx&&this.masterGain.gain.setValueAtTime(t?0:this.masterVolume,this.ctx.currentTime)}setVolume(t){this.masterVolume=Math.max(0,Math.min(1,t)),this.masterGain&&this.ctx&&!this.isMuted&&this.masterGain.gain.setValueAtTime(this.masterVolume,this.ctx.currentTime)}playBounce(t=5,e="rubber"){if(this.ensureContext(),!this.ctx||this.isMuted)return;const i=this.ctx.currentTime,n=Math.min(1,Math.max(.1,t/15)),s=this.ctx.createOscillator(),r=this.ctx.createGain();let a=140,l=.12;e==="metal"?(a=320,s.type="triangle"):e==="wood"?(a=200,s.type="square"):(a=160+n*100,s.type="sine"),s.frequency.setValueAtTime(a,i),s.frequency.exponentialRampToValueAtTime(a*.4,i+l),r.gain.setValueAtTime(n*.9,i),r.gain.exponentialRampToValueAtTime(.001,i+l),s.connect(r),r.connect(this.masterGain),s.start(i),s.stop(i+l)}playSlingshotStretch(t){if(this.ensureContext(),!this.ctx||this.isMuted)return;const e=this.ctx.currentTime;if(!this.stretchOsc){this.stretchOsc=this.ctx.createOscillator(),this.stretchGain=this.ctx.createGain(),this.stretchOsc.type="sawtooth",this.stretchOsc.frequency.setValueAtTime(100,e),this.stretchGain.gain.setValueAtTime(.01,e);const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(600,e),this.stretchOsc.connect(r),r.connect(this.stretchGain),this.stretchGain.connect(this.masterGain),this.stretchOsc.start(e)}const i=Math.max(0,Math.min(1,t)),n=120+i*480,s=.05+i*.25;this.stretchOsc.frequency.setTargetAtTime(n,e,.03),this.stretchGain.gain.setTargetAtTime(s,e,.03)}playSlingshotRelease(){if(this.ensureContext(),this.stretchOsc&&this.ctx){const n=this.ctx.currentTime;this.stretchGain.gain.setValueAtTime(.001,n),this.stretchOsc.stop(n+.05),this.stretchOsc=null,this.stretchGain=null}if(!this.ctx||this.isMuted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),i=this.ctx.createGain();e.type="triangle",e.frequency.setValueAtTime(800,t),e.frequency.exponentialRampToValueAtTime(150,t+.08),i.gain.setValueAtTime(.7,t),i.gain.exponentialRampToValueAtTime(.001,t+.08),e.connect(i),i.connect(this.masterGain),e.start(t),e.stop(t+.08)}playWinFanfare(){if(this.ensureContext(),!this.ctx||this.isMuted)return;const t=[261.63,329.63,392,523.25,659.25,783.99],e=.12;t.forEach((i,n)=>{const s=this.ctx.currentTime+n*e,r=this.ctx.createOscillator(),a=this.ctx.createGain();r.type="triangle",r.frequency.setValueAtTime(i,s);const c=n===t.length-1?.8:e*1.5;a.gain.setValueAtTime(.4,s),a.gain.exponentialRampToValueAtTime(.001,s+c),r.connect(a),a.connect(this.masterGain),r.start(s),r.stop(s+c)})}playExplosion(){if(this.ensureContext(),!this.ctx||this.isMuted)return;const t=this.ctx.currentTime,e=this.ctx.sampleRate*.4,i=this.ctx.createBuffer(1,e,this.ctx.sampleRate),n=i.getChannelData(0);for(let l=0;l<e;l++)n[l]=Math.random()*2-1;const s=this.ctx.createBufferSource();s.buffer=i;const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(1200,t),r.frequency.exponentialRampToValueAtTime(60,t+.4);const a=this.ctx.createGain();a.gain.setValueAtTime(1,t),a.gain.exponentialRampToValueAtTime(.001,t+.4),s.connect(r),r.connect(a),a.connect(this.masterGain),s.start(t)}}const iT=`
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
`,nT=`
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
`;class sT{static createMaterial(){return new ti({vertexShader:iT,fragmentShader:nT,uniforms:{uTime:{value:0},uCameraPosition:{value:new R(0,10,15)},uRevealCenter:{value:new R(0,0,0)},uRevealRadius:{value:0},uIsRevealed:{value:0}},transparent:!0,depthWrite:!1,side:Ce})}static triggerReveal(t,e){!t||!t.uniforms||(t.uniforms.uRevealCenter.value.copy(e),t.uniforms.uRevealRadius.value=0,t.uniforms.uIsRevealed.value=1,t.userData={...t.userData,isRevealing:!0,radius:0})}static update(t,e,i,n=null){!t||!t.uniforms||(t.uniforms.uTime.value=i,n&&t.uniforms.uCameraPosition.value.copy(n.position),t.userData&&t.userData.isRevealing&&(t.userData.radius+=e*10,t.uniforms.uRevealRadius.value=t.userData.radius,t.userData.radius>8&&(t.userData.isRevealing=!1)))}}const ii={wallBase:2766160,wallPanel:1976900,pillar:3029596,ceiling:1712696,floorTrim:58879,neonCyan:58879,neonMagenta:16711807,neonGold:16762880,lightPanel:16774368};class rT{constructor(t,e=11.5,i=7){this.scene=t,this.extent=e,this.height=i,this.group=new Fe,this.group.name="InteriorEnvironment",this._animated=[],this._dust=null,this._holo=null,this._time=0,this._buildCeiling(),this._buildWallCladding(),this._buildCornerPillars(),this._buildFloorTrim(),this._buildHoloCore(),this._buildDust(),t.add(this.group)}_buildCeiling(){const t=this.extent*2,e=new me({color:ii.ceiling,metalness:.6,roughness:.55,side:Ce}),i=new Ct(new pi(t,t),e);i.rotation.x=Math.PI/2,i.position.y=this.height,i.name="Ceiling",this.group.add(i);const n=new ge({color:ii.lightPanel,side:Ce}),s=new pi(3.2,1.6),r=[[-5,-5],[0,-5],[5,-5],[-5,0],[5,0],[-5,5],[0,5],[5,5]];for(const[l,c]of r){const h=new Ct(s,n);h.rotation.x=Math.PI/2,h.position.set(l,this.height-.02,c),this.group.add(h);const u=new Ct(new pi(3.6,2),new me({color:329485,metalness:.4,roughness:.6,side:Ce}));if(u.rotation.x=Math.PI/2,u.position.set(l,this.height-.01,c),this.group.add(u),l===0||Math.abs(l)===5&&c===0){const d=new Ys(16771524,4,10,1.8);d.position.set(l,this.height-.6,c),this.group.add(d)}}const a=new me({color:856866,metalness:.7,roughness:.4});for(let l=-1;l<=1;l++){const c=new Ct(new fe(t,.35,.5),a);c.position.set(0,this.height-.2,l*6),this.group.add(c);const h=new Ct(new fe(.5,.35,t),a);h.position.set(l*6,this.height-.2,0),this.group.add(h)}}_buildWallCladding(){const t=this.extent,e=this.height,i=new me({color:ii.wallBase,metalness:.75,roughness:.3}),n=new me({color:ii.wallPanel,metalness:.85,roughness:.25}),s=new ge({color:ii.neonCyan}),r=new ge({color:ii.neonMagenta}),a=[{pos:[0,e/2,-t],rotY:0,w:t*2},{pos:[0,e/2,t],rotY:Math.PI,w:t*2},{pos:[-t,e/2,0],rotY:Math.PI/2,w:t*2},{pos:[t,e/2,0],rotY:-Math.PI/2,w:t*2}];for(const l of a){const c=new Fe;c.position.set(...l.pos),c.rotation.y=l.rotY;const h=new Ct(new fe(l.w,e,.3),i);h.receiveShadow=!0,c.add(h);const u=5,d=(l.w-1.2)/u;for(let y=0;y<u;y++){const m=new Ct(new fe(d-.25,e*.55,.08),n);m.position.set(-l.w/2+.6+d*(y+.5),e*.38,.2),c.add(m)}const f=new Ct(new fe(l.w,.06,.06),s);f.position.set(0,.15,.2),c.add(f);const p=new Ct(new fe(l.w,.06,.06),r);p.position.set(0,e-.4,.2),c.add(p);for(let y=0;y<=u;y++){const m=new Ct(new fe(.05,e*.55,.05),y%2?s:r);m.position.set(-l.w/2+.6+d*y,e*.38,.22),c.add(m)}this.group.add(c)}}_buildCornerPillars(){const t=this.extent-.1,e=this.height,i=new me({color:ii.pillar,metalness:.9,roughness:.2}),n=new ge({color:ii.neonGold}),s=[[-t,-t],[t,-t],[-t,t],[t,t]];for(const[r,a]of s){const l=new Ct(new fe(.8,e,.8),i);l.position.set(r,e/2,a),l.castShadow=!0,l.receiveShadow=!0,this.group.add(l);const c=new Ct(new fe(.12,e*.8,.12),n),h=new R(-Math.sign(r),0,-Math.sign(a));c.position.set(r+h.x*.45,e/2,a+h.z*.45),this.group.add(c),this._animated.push({mesh:c,kind:"pillarCore"})}}_buildFloorTrim(){const t=this.extent-.6,e=new ge({color:ii.floorTrim,transparent:!0,opacity:.6}),i=(n,s,r,a)=>{const l=new Ct(new fe(n,.04,s),e);l.position.set(r,.03,a),this.group.add(l)};i(t*2,.12,0,-t),i(t*2,.12,0,t),i(.12,t*2,-t,0),i(.12,t*2,t,0)}_buildHoloCore(){const t=new Fe;t.position.set(0,this.height-2.2,0);const e=new ge({color:ii.neonCyan,transparent:!0,opacity:.55,side:Ce}),i=new Ct(new cn(1.4,.05,12,64),e);i.rotation.x=Math.PI/2,t.add(i);const n=new Ct(new cn(1,.04,12,64),new ge({color:ii.neonMagenta,transparent:!0,opacity:.5,side:Ce}));n.rotation.x=Math.PI/2,t.add(n);const s=new Ct(new nr(.5),new me({color:ii.neonCyan,emissive:ii.neonCyan,emissiveIntensity:.9,metalness:.2,roughness:.1,transparent:!0,opacity:.85}));t.add(s);const r=new Ct(new co(1.6,2.4,24,1,!0),new ge({color:ii.neonCyan,transparent:!0,opacity:.05,side:Ce,depthWrite:!1}));r.position.y=-1.4,t.add(r),this._holo={group:t,ring:i,ring2:n,diamond:s},this.group.add(t)}_buildDust(){const e=new Float32Array(660);for(let s=0;s<220;s++)e[s*3]=(Math.random()-.5)*this.extent*1.8,e[s*3+1]=Math.random()*this.height,e[s*3+2]=(Math.random()-.5)*this.extent*1.8;const i=new kt;i.setAttribute("position",new ie(e,3));const n=new ir({color:8965375,size:.045,transparent:!0,opacity:.35,depthWrite:!1,blending:hs});this._dust=new oo(i,n),this.group.add(this._dust)}update(t=.016){this._time+=t,this._holo&&(this._holo.ring.rotation.z+=t*.6,this._holo.ring2.rotation.z-=t*.9,this._holo.diamond.rotation.y+=t*1.2,this._holo.diamond.position.y=Math.sin(this._time*1.4)*.15),this._dust&&(this._dust.rotation.y+=t*.012);const e=.6+.4*Math.sin(this._time*2);for(const i of this._animated)i.kind==="pillarCore"&&(i.mesh.material.opacity=1,i.mesh.scale.y=1+e*.03)}}const Zt=Object.freeze({IDLE:"IDLE",BUILD:"BUILD",RAID:"RAID",VOTE:"VOTE",PODIUM:"PODIUM",FINISHED:"FINISHED"}),oT=Object.freeze({[Zt.BUILD]:60,[Zt.RAID]:120,[Zt.VOTE]:20,[Zt.PODIUM]:15}),aT=Object.freeze({[Zt.IDLE]:[Zt.BUILD],[Zt.BUILD]:[Zt.RAID,Zt.FINISHED],[Zt.RAID]:[Zt.VOTE,Zt.FINISHED],[Zt.VOTE]:[Zt.PODIUM,Zt.FINISHED],[Zt.PODIUM]:[Zt.FINISHED,Zt.BUILD,Zt.IDLE],[Zt.FINISHED]:[Zt.IDLE,Zt.BUILD]});class lT{constructor(t={}){this.durations={...oT,...t.durations||{}},this.currentState=Zt.IDLE,this.previousState=null,this.timeRemaining=0,this.phaseDuration=0,this.isPaused=!1,this.listeners={stateChange:[],tick:[],phaseEnd:[]},this.scores={attackers:0,defenders:0},this.matchMetaData={matchId:t.matchId||`match_${Date.now()}`,currentRound:1,maxRounds:t.maxRounds||3}}on(t,e){this.listeners[t]&&this.listeners[t].push(e)}off(t,e){this.listeners[t]&&(this.listeners[t]=this.listeners[t].filter(i=>i!==e))}startMatch(){return this.scores={attackers:0,defenders:0},this.matchMetaData.currentRound=1,this.transitionTo(Zt.BUILD)}transitionTo(t,e=!1){if(!Object.values(Zt).includes(t))throw new Error(`Invalid match state: ${t}`);const i=aT[this.currentState]||[];if(!e&&!i.includes(t))throw new Error(`Invalid transition from ${this.currentState} to ${t}`);return this.previousState=this.currentState,this.currentState=t,this.phaseDuration=this.durations[t]||0,this.timeRemaining=this.phaseDuration,this.isPaused=!1,this._emit("stateChange",{currentState:this.currentState,previousState:this.previousState,duration:this.phaseDuration,scores:{...this.scores}}),this.currentState}nextPhase(){switch(this.currentState){case Zt.IDLE:return this.transitionTo(Zt.BUILD);case Zt.BUILD:return this.transitionTo(Zt.RAID);case Zt.RAID:return this.transitionTo(Zt.VOTE);case Zt.VOTE:return this.transitionTo(Zt.PODIUM);case Zt.PODIUM:return this.matchMetaData.currentRound<this.matchMetaData.maxRounds?(this.matchMetaData.currentRound+=1,this.transitionTo(Zt.BUILD)):this.transitionTo(Zt.FINISHED);case Zt.FINISHED:return this.transitionTo(Zt.IDLE);default:return this.currentState}}tick(t){this.isPaused||this.timeRemaining<=0||this.currentState===Zt.IDLE||this.currentState===Zt.FINISHED||(this.timeRemaining=Math.max(0,this.timeRemaining-t),this._emit("tick",{state:this.currentState,timeRemaining:this.timeRemaining,phaseDuration:this.phaseDuration,progress:this.phaseDuration>0?1-this.timeRemaining/this.phaseDuration:1}),this.timeRemaining<=0&&(this._emit("phaseEnd",{state:this.currentState}),this.nextPhase()))}pause(){this.isPaused=!0}resume(){this.isPaused=!1}reset(){this.currentState=Zt.IDLE,this.previousState=null,this.timeRemaining=0,this.phaseDuration=0,this.isPaused=!1,this.scores={attackers:0,defenders:0}}updateScore(t=0,e=0){this.scores.attackers+=t,this.scores.defenders+=e}_emit(t,e){this.listeners[t]&&this.listeners[t].forEach(i=>i(e))}}class cT{constructor(t=[],e=2){this.shotsPerPlayer=Math.max(1,Math.min(2,e)),this.players=[],this.currentIndex=0,this.shotsRemainingForActivePlayer=this.shotsPerPlayer,this.totalShotsTaken=0,this.shotHistory=[],this.isComplete=!1,t.length>0&&this.setPlayers(t)}setPlayers(t){if(!Array.isArray(t)||t.length===0)throw new Error("Players array must not be empty");this.players=t.map(e=>({id:e.id,name:e.name||`Player_${e.id}`,team:e.team||"attackers",totalShotsTaken:0,shotsRemaining:this.shotsPerPlayer,isFinished:!1})),this.currentIndex=0,this.shotsRemainingForActivePlayer=this.players[0]?this.players[0].shotsRemaining:0,this.totalShotsTaken=0,this.shotHistory=[],this.isComplete=!1}getActivePlayer(){return this.isComplete||this.players.length===0?null:this.players[this.currentIndex]||null}recordShot(t={}){if(this.isComplete)throw new Error("Cannot record shot: match turn queue is completed");const e=this.getActivePlayer();if(!e)return null;e.totalShotsTaken+=1,e.shotsRemaining-=1,this.shotsRemainingForActivePlayer=e.shotsRemaining,this.totalShotsTaken+=1;const i={playerId:e.id,playerName:e.name,shotNumber:e.totalShotsTaken,shotData:t,timestamp:Date.now()};return this.shotHistory.push(i),e.shotsRemaining<=0&&(e.isFinished=!0,this._advanceToNextPlayer()),{shotRecorded:i,activePlayer:this.getActivePlayer(),isQueueComplete:this.isComplete}}skipActivePlayer(t="timeout"){if(this.isComplete)return null;const e=this.getActivePlayer();return e?(e.shotsRemaining=0,e.isFinished=!0,this.shotsRemainingForActivePlayer=0,this.shotHistory.push({playerId:e.id,playerName:e.name,skipped:!0,reason:t,timestamp:Date.now()}),this._advanceToNextPlayer(),this.getActivePlayer()):null}_advanceToNextPlayer(){if(this.players.filter(n=>!n.isFinished).length===0){this.isComplete=!0;return}let e=(this.currentIndex+1)%this.players.length,i=0;for(;this.players[e].isFinished&&i<this.players.length;)e=(e+1)%this.players.length,i++;i>=this.players.length?this.isComplete=!0:(this.currentIndex=e,this.shotsRemainingForActivePlayer=this.players[this.currentIndex].shotsRemaining)}getQueueState(){return{activePlayer:this.getActivePlayer(),currentIndex:this.currentIndex,shotsRemainingForActivePlayer:this.shotsRemainingForActivePlayer,totalShotsTaken:this.totalShotsTaken,isComplete:this.isComplete,players:this.players.map(t=>({...t}))}}}const Mr="raidball_player_progress_v1",Gs="raidball_unsynced_changes_v1",xa=Object.freeze({playerId:"guest_user",playerName:"Striker_Guest",gold:500,elo:1e3,league:"Bronze",faction:"NEON_REBELS",blueprints:[],inventory:["skin_neon_standard"],stats:{raidsAttempted:0,raidsWon:0,defensesPlayed:0,defensesWon:0},baseLayouts:[],lastUpdated:0}),gc=new Map;function Jn(){if(typeof localStorage<"u"&&typeof localStorage.getItem=="function"&&typeof localStorage.setItem=="function"&&typeof localStorage.removeItem=="function")try{return{getItem:o=>localStorage.getItem(o),setItem:(o,t)=>localStorage.setItem(o,t),removeItem:o=>localStorage.removeItem(o)}}catch{}return{getItem:o=>gc.get(o)||null,setItem:(o,t)=>gc.set(o,String(t)),removeItem:o=>gc.delete(o)}}class Lr{static saveLocal(t){const e=Jn(),i={...xa,...t,lastUpdated:Date.now()};return e.setItem(Mr,JSON.stringify(i)),Lr._queueUnsyncedChange({type:"UPDATE_PROGRESS",payload:i}),i}static loadLocal(){const e=Jn().getItem(Mr);if(!e)return{...xa,lastUpdated:Date.now()};try{return{...xa,...JSON.parse(e)}}catch(i){return console.error("Failed to parse local progress, returning default state:",i),{...xa,lastUpdated:Date.now()}}}static clearLocal(){const t=Jn();t.removeItem(Mr),t.removeItem(Gs)}static _queueUnsyncedChange(t){const e=Jn(),i=e.getItem(Gs);let n=[];if(i)try{n=JSON.parse(i)}catch{n=[]}n.push({...t,timestamp:Date.now()}),e.setItem(Gs,JSON.stringify(n))}static getUnsyncedChanges(){const e=Jn().getItem(Gs);if(!e)return[];try{return JSON.parse(e)}catch{return[]}}static async syncWithServer(t){const e=Lr.loadLocal(),i=Lr.getUnsyncedChanges();if(typeof t=="function"){const n=await t({playerData:e,unsyncedChanges:i});if(n&&n.success){const s={...e,...n.serverData,lastUpdated:Date.now()},r=Jn();return r.setItem(Mr,JSON.stringify(s)),r.removeItem(Gs),{success:!0,data:s,syncedCount:i.length}}return{success:!1,data:e,syncedCount:0}}if(typeof t=="string"&&typeof fetch<"u")try{const n=await fetch(t,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({playerData:e,unsyncedChanges:i})}),s=await n.json();if(n.ok&&s.success){const r={...e,...s.serverData,lastUpdated:Date.now()},a=Jn();return a.setItem(Mr,JSON.stringify(r)),a.removeItem(Gs),{success:!0,data:r,syncedCount:i.length}}}catch(n){console.warn("Server sync request failed (network or server offline):",n)}return{success:!1,data:e,syncedCount:0}}}const en=Object.freeze({BRONZE:"Bronze",GOLD:"Gold",DIAMOND:"Diamond"});en.BRONZE,en.GOLD,en.DIAMOND;Object.freeze({[en.BRONZE]:{name:en.BRONZE,objectBudget:10,shader:"LeagueShaders.BronzeStone",color:"#cd7f32",minWinRateToPromote:.65,maxWinRateToDemote:.35},[en.GOLD]:{name:en.GOLD,objectBudget:20,shader:"LeagueShaders.GoldGlow",color:"#ffd700",minWinRateToPromote:.65,maxWinRateToDemote:.35},[en.DIAMOND]:{name:en.DIAMOND,objectBudget:35,shader:"LeagueShaders.DiamondNeon",color:"#b9f2ff",minWinRateToPromote:.65,maxWinRateToDemote:.35}});class hT{constructor(t={}){this.container=t.container||document.body,this.injectStyles(),this.element=document.createElement("div"),this.element.className="leaderboard-ticker-panel",this.header=document.createElement("div"),this.header.className="leaderboard-header",this.header.innerHTML="<h3>GLOBAL FACTION LEADERBOARD</h3>",this.searchInput=document.createElement("input"),this.searchInput.type="text",this.searchInput.placeholder="Search Factions...",this.searchInput.className="leaderboard-search",this.searchInput.addEventListener("input",e=>this.filterList(e.target.value)),this.header.appendChild(this.searchInput),this.listContainer=document.createElement("div"),this.listContainer.className="leaderboard-list",this.element.appendChild(this.header),this.element.appendChild(this.listContainer),this.container.appendChild(this.element),this.factions=this.generateMockData(),this.renderList(this.factions),this.interval=setInterval(()=>this.simulateRankChanges(),5e3)}injectStyles(){if(document.getElementById("leaderboard-ticker-styles"))return;const t=document.createElement("style");t.id="leaderboard-ticker-styles",t.textContent=`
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
        `,document.head.appendChild(t)}generateMockData(){const t=["Neon Knights","Cyber Samurais","Void Runners","Quantum Lords","Plasma Syndicate","Astro Punks","Solar Flare","Lunar Eclipse","Nebula Cartel","Starship Troopers"],e=[];for(let i=1;i<=100;i++)e.push({id:i,rank:i,name:`${t[Math.floor(Math.random()*t.length)]} ${Math.floor(Math.random()*100)}`,winRate:(50+Math.random()*40).toFixed(1),change:0});return e}simulateRankChanges(){for(let t=0;t<5;t++){const e=Math.floor(Math.random()*50),i=e+Math.floor(Math.random()*5)+1;if(this.factions[i]){const n=this.factions[e];this.factions[e]=this.factions[i],this.factions[i]=n,this.factions[e].change=1,this.factions[i].change=-1}}this.factions.forEach((t,e)=>{t.rank=e+1}),this.renderList(this.factions)}filterList(t){const e=t.toLowerCase(),i=this.factions.filter(n=>n.name.toLowerCase().includes(e));this.renderList(i)}renderList(t){this.listContainer.innerHTML="",t.slice(0,100).forEach(e=>{const i=document.createElement("div");i.className=`faction-row ${e.rank<=3?"top-3":""}`;let n="-",s="change-none";e.change>0?(n="▲",s="change-up"):e.change<0&&(n="▼",s="change-down"),i.innerHTML=`
                <div class="faction-rank">#${e.rank}</div>
                <div class="faction-name">${e.name}</div>
                <div class="faction-badge">${e.winRate}% WR</div>
                <div class="rank-change ${s}">${n}</div>
            `,this.listContainer.appendChild(i)})}destroy(){this.interval&&clearInterval(this.interval),this.element&&this.element.parentElement&&this.element.parentElement.removeChild(this.element)}}class dT{constructor(t,e){this.ball=t,this.particles=e,this.settings={hue:190,metalness:.8,roughness:.2,pulseRate:5,trailIntensity:5},this.time=0,this.initUI(),this.applySettings()}initUI(){this.panel=document.createElement("div"),Object.assign(this.panel.style,{position:"absolute",top:"20px",right:"20px",width:"250px",background:"rgba(5, 8, 17, 0.85)",border:"1px solid #00e5ff",boxShadow:"0 0 10px rgba(0, 229, 255, 0.5)",color:"#fff",fontFamily:"monospace",padding:"15px",borderRadius:"8px",zIndex:"1000",backdropFilter:"blur(5px)"});const t=document.createElement("h3");t.innerText="SHADER STUDIO",t.style.margin="0 0 15px 0",t.style.color="#00e5ff",t.style.textAlign="center",this.panel.appendChild(t),this.createSlider("Hue","hue",0,360,1),this.createSlider("Metalness","metalness",0,1,.01),this.createSlider("Roughness","roughness",0,1,.01),this.createSlider("Pulse Rate","pulseRate",0,20,.1),this.createSlider("Trail Intensity","trailIntensity",0,10,1),document.body.appendChild(this.panel)}createSlider(t,e,i,n,s){const r=document.createElement("div");r.style.marginBottom="10px";const a=document.createElement("div");a.innerText=`${t}: ${this.settings[e]}`,a.style.fontSize="12px",a.style.marginBottom="5px";const l=document.createElement("input");l.type="range",l.min=i,l.max=n,l.step=s,l.value=this.settings[e],l.style.width="100%",l.addEventListener("input",c=>{this.settings[e]=parseFloat(c.target.value),a.innerText=`${t}: ${this.settings[e]}`,this.applySettings()}),r.appendChild(a),r.appendChild(l),this.panel.appendChild(r)}applySettings(){if(!this.ball||!this.ball.mesh||!this.ball.mesh.material)return;const t=this.ball.mesh.material;t.color.setHSL(this.settings.hue/360,1,.5),t.emissive.setHSL(this.settings.hue/360,1,.2),t.metalness=this.settings.metalness,t.roughness=this.settings.roughness}update(t){if(this.time+=t,this.ball&&this.ball.mesh&&this.ball.mesh.material){const e=(Math.sin(this.time*this.settings.pulseRate)+1)/2;this.ball.mesh.material.emissiveIntensity=.5+e*1.5}if(this.ball&&this.particles&&this.settings.trailIntensity>0){const e=this.ball.body.velocity,i=e.length();if(i>1){const n=Math.max(1,Math.floor(this.settings.trailIntensity*(i/10)));this.particles.emit(this.ball.mesh.position,e,n)}}}}class uT{constructor(t,e,i){this.camera=t,this.domElement=e,this.ball=i,this.enabled=!0,this.touchStates={},this.initialPinchDistance=null,this.initialCameraZ=null,this.initialCameraY=null,this.createVirtualJoystick(),this.addEventListeners()}createVirtualJoystick(){this.joystickContainer=document.createElement("div"),this.joystickContainer.id="virtual-joystick",this.joystickContainer.style.position="absolute",this.joystickContainer.style.bottom="40px",this.joystickContainer.style.left="40px",this.joystickContainer.style.width="120px",this.joystickContainer.style.height="120px",this.joystickContainer.style.borderRadius="50%",this.joystickContainer.style.background="rgba(255, 255, 255, 0.05)",this.joystickContainer.style.border="2px solid rgba(0, 229, 255, 0.3)",this.joystickContainer.style.touchAction="none",this.joystickContainer.style.display="none",this.joystickContainer.style.zIndex="1000",this.joystickKnob=document.createElement("div"),this.joystickKnob.style.position="absolute",this.joystickKnob.style.top="50%",this.joystickKnob.style.left="50%",this.joystickKnob.style.width="40px",this.joystickKnob.style.height="40px",this.joystickKnob.style.borderRadius="50%",this.joystickKnob.style.background="rgba(0, 229, 255, 0.6)",this.joystickKnob.style.transform="translate(-50%, -50%)",this.joystickKnob.style.pointerEvents="none",this.joystickKnob.style.boxShadow="0 0 10px rgba(0, 229, 255, 0.8)",this.joystickContainer.appendChild(this.joystickKnob),document.body.appendChild(this.joystickContainer),("ontouchstart"in window||navigator.maxTouchPoints>0)&&(this.joystickContainer.style.display="block"),this.joystickContainer.addEventListener("touchstart",this.onJoystickTouchStart.bind(this),{passive:!1}),this.joystickContainer.addEventListener("touchmove",this.onJoystickTouchMove.bind(this),{passive:!1}),this.joystickContainer.addEventListener("touchend",this.onJoystickTouchEnd.bind(this)),this.joystickActive=!1,this.joystickCenter={x:0,y:0}}onJoystickTouchStart(t){t.preventDefault(),this.joystickActive=!0;const e=this.joystickContainer.getBoundingClientRect();this.joystickCenter={x:e.left+e.width/2,y:e.top+e.height/2},this.onJoystickTouchMove(t)}onJoystickTouchMove(t){if(t.preventDefault(),!this.joystickActive)return;const e=t.targetTouches[0];let i=e.clientX-this.joystickCenter.x,n=e.clientY-this.joystickCenter.y;const s=40,r=Math.sqrt(i*i+n*n);r>s&&(i=i/r*s,n=n/r*s),this.joystickKnob.style.transform=`translate(calc(-50% + ${i}px), calc(-50% + ${n}px))`,this.camera&&(this.camera.position.x+=i*.005,this.camera.position.z+=n*.005)}onJoystickTouchEnd(t){t.preventDefault(),this.joystickActive=!1,this.joystickKnob.style.transform="translate(-50%, -50%)"}addEventListeners(){this.domElement.addEventListener("touchstart",this.onTouchStart.bind(this),{passive:!1}),this.domElement.addEventListener("touchmove",this.onTouchMove.bind(this),{passive:!1}),this.domElement.addEventListener("touchend",this.onTouchEnd.bind(this))}onTouchStart(t){if(this.enabled&&!(t.target===this.joystickContainer||this.joystickContainer.contains(t.target))){if(t.touches.length===2)t.preventDefault(),this.initialPinchDistance=this.getPinchDistance(t.touches),this.initialCameraZ=this.camera.position.z,this.initialCameraY=this.camera.position.y;else if(t.touches.length===1&&this.ball&&typeof this.ball.onPointerDown=="function"){const e=t.touches[0];this.ball.onPointerDown({clientX:e.clientX,clientY:e.clientY,preventDefault:()=>{}})}}}onTouchMove(t){if(this.enabled){if(t.touches.length===2&&this.initialPinchDistance!==null){t.preventDefault();const e=this.getPinchDistance(t.touches),i=this.initialPinchDistance/e;this.camera.position.z=this.initialCameraZ*i,this.camera.position.y=this.initialCameraY*i,this.camera.position.z=Math.max(5,Math.min(40,this.camera.position.z)),this.camera.position.y=Math.max(5,Math.min(30,this.camera.position.y)),this.camera.lookAt(0,0,0)}else if(t.touches.length===1&&this.ball&&typeof this.ball.onPointerMove=="function"){const e=t.touches[0];this.ball.onPointerMove({clientX:e.clientX,clientY:e.clientY,preventDefault:()=>{}})}}}onTouchEnd(t){if(this.enabled&&(t.touches.length<2&&(this.initialPinchDistance=null,this.initialCameraZ=null,this.initialCameraY=null),t.changedTouches.length===1&&t.touches.length===0&&this.ball&&typeof this.ball.onPointerUp=="function")){const e=t.changedTouches[0];this.ball.onPointerUp({clientX:e.clientX,clientY:e.clientY,preventDefault:()=>{}})}}getPinchDistance(t){const e=t[0].clientX-t[1].clientX,i=t[0].clientY-t[1].clientY;return Math.sqrt(e*e+i*i)}}class fT{constructor(){const t=window.AudioContext||window.webkitAudioContext;if(!t){console.warn("Web Audio API not supported in this browser");return}this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=.5,this.masterGain.connect(this.ctx.destination)}_createOscillator(t,e,i,n,s,r=null){if(!this.ctx)return;const a=this.ctx.createOscillator(),l=this.ctx.createGain();if(a.type=t,a.frequency.setValueAtTime(e,i),l.gain.setValueAtTime(s,i),l.gain.exponentialRampToValueAtTime(.01,i+n),a.connect(l),r){const c=this.ctx.createPanner();c.panningModel="HRTF",c.distanceModel="inverse",c.refDistance=1,c.maxDistance=1e4,c.rolloffFactor=1,c.positionX.value=r.x||0,c.positionY.value=r.y||0,c.positionZ.value=r.z||0,l.connect(c),c.connect(this.masterGain)}else l.connect(this.masterGain);return a.start(i),a.stop(i+n),{osc:a,gain:l}}playBounce(t=0,e=0,i=0,n=1){if(!this.ctx)return;this.ctx.state==="suspended"&&this.ctx.resume();const s=this.ctx.currentTime,r=Math.min(Math.max(n,.1),2);this._createOscillator("triangle",150*r,s,.1,.8,{x:t,y:e,z:i}),this._createOscillator("sine",300*r,s,.15,.5,{x:t,y:e,z:i})}playSpeedRamp(t=0,e=0,i=0){if(!this.ctx)return;this.ctx.state==="suspended"&&this.ctx.resume();const n=this.ctx.currentTime,s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="sawtooth",s.frequency.setValueAtTime(200,n),s.frequency.linearRampToValueAtTime(800,n+.3),r.gain.setValueAtTime(0,n),r.gain.linearRampToValueAtTime(.6,n+.1),r.gain.linearRampToValueAtTime(0,n+.4);const a=this.ctx.createPanner();a.panningModel="HRTF",a.positionX.value=t,a.positionY.value=e,a.positionZ.value=i,s.connect(r),r.connect(a),a.connect(this.masterGain),s.start(n),s.stop(n+.4)}playPortalWarp(t=0,e=0,i=0){if(!this.ctx)return;this.ctx.state==="suspended"&&this.ctx.resume();const n=this.ctx.currentTime,s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="sine",s.frequency.setValueAtTime(600,n),s.frequency.exponentialRampToValueAtTime(50,n+.5),r.gain.setValueAtTime(.8,n),r.gain.exponentialRampToValueAtTime(.01,n+.5);const a=this.ctx.createPanner();a.panningModel="HRTF",a.positionX.value=t,a.positionY.value=e,a.positionZ.value=i,s.connect(r),r.connect(a),a.connect(this.masterGain),s.start(n),s.stop(n+.5)}playLootWheelTick(){if(!this.ctx)return;this.ctx.state==="suspended"&&this.ctx.resume();const t=this.ctx.currentTime;this._createOscillator("square",800,t,.05,.3)}playVictoryFanfare(){if(!this.ctx)return;this.ctx.state==="suspended"&&this.ctx.resume();const t=this.ctx.currentTime;[{freq:440,time:0},{freq:554.37,time:.15},{freq:659.25,time:.3},{freq:880,time:.5}].forEach(i=>{this._createOscillator("square",i.freq,t+i.time,.2,.4)})}updateListener(t){if(!this.ctx||!t)return;const e=this.ctx.listener,i=t.position;e.positionX!==void 0?(e.positionX.value=i.x,e.positionY.value=i.y,e.positionZ.value=i.z):e.setPosition&&e.setPosition(i.x,i.y,i.z);const n=new R;t.getWorldDirection(n),e.forwardX!==void 0?(e.forwardX.value=n.x,e.forwardY.value=n.y,e.forwardZ.value=n.z,e.upX.value=t.up.x,e.upY.value=t.up.y,e.upZ.value=t.up.z):e.setOrientation&&e.setOrientation(n.x,n.y,n.z,t.up.x,t.up.y,t.up.z)}}class pT{constructor(){this.streak=parseInt(localStorage.getItem("raidball_daily_streak")||"0",10),this.lastClaimDate=localStorage.getItem("raidball_last_claim_date")||null,this.rewards=[{day:1,type:"gold",amount:100,name:"100 Gold"},{day:2,type:"xp",amount:500,name:"500 XP"},{day:3,type:"gold",amount:300,name:"300 Gold"},{day:4,type:"blueprint",blueprintId:"chocolate_cow",name:"Blueprint: Chocolate Cow"},{day:5,type:"xp",amount:1500,name:"1500 XP"},{day:6,type:"blueprint",blueprintId:"disco_mode",name:"Blueprint: Disco Mode"},{day:7,type:"blueprint",blueprintId:"invisiball",name:"Blueprint: Invisiball"}],this.init()}init(){this.canClaimToday()&&this.renderModal()}canClaimToday(){if(!this.lastClaimDate)return!0;const t=new Date(this.lastClaimDate),e=new Date,i=new Date(t.getFullYear(),t.getMonth(),t.getDate()),n=new Date(e.getFullYear(),e.getMonth(),e.getDate()),s=Math.abs(n-i),r=Math.floor(s/(1e3*60*60*24));return r===1?!0:r>1?(this.streak=0,!0):!1}claimReward(){if(!this.canClaimToday())return;const t=this.streak%7,e=this.rewards[t];console.log(`[DailyLootCalendar] Claimed: ${e.name}`),this.streak+=1,this.lastClaimDate=new Date().toISOString(),localStorage.setItem("raidball_daily_streak",this.streak.toString()),localStorage.setItem("raidball_last_claim_date",this.lastClaimDate),this.closeModal()}renderModal(){this.container=document.createElement("div"),this.container.id="daily-loot-calendar",this.container.style.position="absolute",this.container.style.top="50%",this.container.style.left="50%",this.container.style.transform="translate(-50%, -50%)",this.container.style.backgroundColor="rgba(20, 20, 30, 0.95)",this.container.style.border="2px solid #00e5ff",this.container.style.borderRadius="12px",this.container.style.padding="24px",this.container.style.color="#fff",this.container.style.fontFamily="monospace",this.container.style.zIndex="9999",this.container.style.textAlign="center",this.container.style.boxShadow="0 0 20px #00e5ff";let t=`<h2>Daily Streak: ${this.streak}</h2><div style="display:flex; gap:10px; margin: 20px 0;">`;this.rewards.forEach((e,i)=>{const n=i===this.streak%7,s=i<this.streak%7;t+=`
                <div style="padding:10px; background:${n?"#00e5ff":s?"#444":"#222"}; border:${n?"2px solid #fff":"2px solid transparent"}; border-radius:8px; width:80px;">
                    <div>Day ${e.day}</div>
                    <div style="font-size:0.8em; margin-top:5px;">${e.name}</div>
                </div>
            `}),t+='</div><button id="claim-btn" style="padding:10px 20px; font-size:16px; background:#00e5ff; color:#000; border:none; border-radius:4px; cursor:pointer;">Claim Reward</button>',this.container.innerHTML=t,document.body.appendChild(this.container),document.getElementById("claim-btn").addEventListener("click",()=>this.claimReward())}closeModal(){this.container&&this.container.parentNode&&this.container.parentNode.removeChild(this.container)}}class mT{constructor(t=null){this.socket=t,this.currentMatchId=null,this.roomId=null,this.recording=!1,this.matchData={frames:[],events:[]},this.playbackState={playing:!1,currentTime:0,duration:0,frameIndex:0},this.loadLocalHistory()}startRecording(t){this.currentMatchId=`match_${Date.now()}`,this.roomId=t,this.recording=!0,this.matchData={frames:[],events:[]},this.startTime=performance.now()}stopRecording(){this.recording&&(this.recording=!1,this.playbackState.duration=performance.now()-this.startTime,this.saveToLocal(),this.syncToServer())}recordFrame(t,e){if(!this.recording)return;const i=performance.now()-this.startTime;this.matchData.frames.push({time:i,p:{x:t.x,y:t.y,z:t.z},v:e?{x:e.x,y:e.y,z:e.z}:{x:0,y:0,z:0}})}recordEvent(t,e){if(!this.recording)return;const i=performance.now()-this.startTime;this.matchData.events.push({time:i,type:t,data:e})}saveToLocal(){if(this.currentMatchId)try{const t=JSON.parse(localStorage.getItem("raidball_match_history")||"{}");t[this.currentMatchId]={roomId:this.roomId,data:this.matchData,duration:this.playbackState.duration,timestamp:Date.now()},localStorage.setItem("raidball_match_history",JSON.stringify(t))}catch(t){console.warn("[MatchHistoryStore] Failed to save local history:",t)}}syncToServer(){this.socket&&typeof this.socket.emit=="function"&&this.currentMatchId&&this.socket.emit("match_history_sync",{matchId:this.currentMatchId,roomId:this.roomId,data:this.matchData})}loadLocalHistory(){try{this.history=JSON.parse(localStorage.getItem("raidball_match_history")||"{}")}catch{this.history={}}}loadReplay(t){const e=this.history[t];return e?(this.matchData=e.data,this.playbackState.duration=e.duration,this.playbackState.currentTime=0,this.playbackState.frameIndex=0,this.playbackState.playing=!1,!0):!1}play(){this.playbackState.playing=!0}pause(){this.playbackState.playing=!1}seek(t){this.playbackState.currentTime=Math.max(0,Math.min(t,this.playbackState.duration)),this.playbackState.frameIndex=this.matchData.frames.findIndex(e=>e.time>=this.playbackState.currentTime),this.playbackState.frameIndex===-1&&(this.playbackState.frameIndex=Math.max(0,this.matchData.frames.length-1))}getPlaybackFrame(){return this.matchData.frames.length===0?null:this.matchData.frames[this.playbackState.frameIndex]}}class gT{constructor(t,e,i){this.scene=t,this.camera=e,this.socket=i,this.pings=[],this.raycaster=new Cm,this.mouse=new j,this.initUI(),this.setupSocketListeners(),this.setupPingListener()}initUI(){this.container=document.createElement("div"),this.container.style.position="absolute",this.container.style.bottom="20px",this.container.style.left="20px",this.container.style.width="300px",this.container.style.height="200px",this.container.style.display="flex",this.container.style.flexDirection="column",this.container.style.background="rgba(0, 0, 0, 0.7)",this.container.style.border="1px solid #00e5ff",this.container.style.borderRadius="8px",this.container.style.color="#fff",this.container.style.fontFamily="monospace",this.container.style.zIndex="100",this.container.style.pointerEvents="auto",document.body.appendChild(this.container),this.chatLog=document.createElement("div"),this.chatLog.style.flex="1",this.chatLog.style.overflowY="auto",this.chatLog.style.padding="10px",this.container.appendChild(this.chatLog),this.inputRow=document.createElement("div"),this.inputRow.style.display="flex",this.inputRow.style.borderTop="1px solid #00e5ff",this.container.appendChild(this.inputRow),this.input=document.createElement("input"),this.input.type="text",this.input.placeholder="Type to chat...",this.input.style.flex="1",this.input.style.background="transparent",this.input.style.border="none",this.input.style.color="#fff",this.input.style.padding="8px",this.input.style.outline="none",this.inputRow.appendChild(this.input),this.input.addEventListener("keypress",e=>{e.key==="Enter"&&this.input.value.trim()!==""&&(this.sendChat(this.input.value.trim()),this.input.value="")}),this.container.addEventListener("pointerdown",e=>e.stopPropagation()),this.pingToolbar=document.createElement("div"),this.pingToolbar.style.position="absolute",this.pingToolbar.style.bottom="230px",this.pingToolbar.style.left="20px",this.pingToolbar.style.display="flex",this.pingToolbar.style.gap="10px",this.pingToolbar.style.zIndex="100",this.pingToolbar.addEventListener("pointerdown",e=>e.stopPropagation()),document.body.appendChild(this.pingToolbar),this.activePingType=null,[{type:"defend",label:"🛡️ Defend Here",color:"#3b82f6"},{type:"attack",label:"⚔️ Attack Slot",color:"#ef4444"},{type:"trap",label:"👻 Place Trap",color:"#8b5cf6"}].forEach(e=>{const i=document.createElement("button");i.innerText=e.label,i.style.background="rgba(0, 0, 0, 0.7)",i.style.border=`1px solid ${e.color}`,i.style.color=e.color,i.style.padding="5px 10px",i.style.cursor="pointer",i.style.borderRadius="4px",i.style.outline="none",i.onclick=()=>{this.activePingType=e.type,this.addLog(`Ping mode: ${e.label}. Click in world!`,"#aaa")},this.pingToolbar.appendChild(i)})}sendChat(t){this.socket&&typeof this.socket.emit=="function"&&this.socket.emit("faction:chat",{text:t}),this.addLog(`You: ${t}`,"#fff")}addLog(t,e="#fff"){const i=document.createElement("div");i.innerText=t,i.style.color=e,i.style.marginBottom="4px",this.chatLog.appendChild(i),this.chatLog.scrollTop=this.chatLog.scrollHeight}setupSocketListeners(){!this.socket||typeof this.socket.on!="function"||(this.socket.on("faction:chat",t=>{t.senderId!==this.socket.id&&this.addLog(`Teammate: ${t.text}`,"#00e5ff")}),this.socket.on("faction:ping",t=>{this.spawnPing3D(t.type,t.position),this.addLog(`Teammate pinged: ${t.type}`,"#ffaa00")}))}setupPingListener(){window.addEventListener("pointerdown",t=>{if(!this.activePingType)return;this.mouse.x=t.clientX/window.innerWidth*2-1,this.mouse.y=-(t.clientY/window.innerHeight)*2+1,this.raycaster.setFromCamera(this.mouse,this.camera);const e=new tn(new R(0,1,0),0),i=new R;this.raycaster.ray.intersectPlane(e,i)&&(this.sendPing(this.activePingType,i),this.spawnPing3D(this.activePingType,i),this.activePingType=null)})}sendPing(t,e){this.socket&&typeof this.socket.emit=="function"&&this.socket.emit("faction:ping",{type:t,position:{x:e.x,y:e.y,z:e.z}})}spawnPing3D(t,e){let i=16777215,n="?";t==="defend"&&(i=3900150,n="D"),t==="attack"&&(i=15680580,n="A"),t==="trap"&&(i=9133302,n="T");const s=document.createElement("canvas");s.width=64,s.height=64;const r=s.getContext("2d");r.fillStyle=`#${i.toString(16).padStart(6,"0")}`,r.beginPath(),r.arc(32,32,28,0,Math.PI*2),r.fill(),r.fillStyle="#fff",r.font="bold 32px sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillText(n,32,32);const a=new qp(s),l=new Ka({map:a,color:16777215,transparent:!0}),c=new Lh(l);c.position.set(e.x,e.y+1,e.z),c.scale.set(1.5,1.5,1.5),this.scene.add(c),this.pings.push({mesh:c,time:Date.now()}),setTimeout(()=>{this.scene.remove(c),c.material.map&&c.material.map.dispose(),c.material.dispose()},5e3)}}class yT{constructor(t=document.body){this.container=t,this.factions=[],this.bracketType="single",this.rounds=[],this.prizePool=0,this.uiElement=null,this.initUI()}initUI(){this.uiElement=document.createElement("div"),this.uiElement.id="tournament-bracket-overlay",this.uiElement.style.position="absolute",this.uiElement.style.top="0",this.uiElement.style.left="0",this.uiElement.style.width="100%",this.uiElement.style.height="100%",this.uiElement.style.backgroundColor="rgba(5, 8, 17, 0.95)",this.uiElement.style.color="#00e5ff",this.uiElement.style.fontFamily="monospace",this.uiElement.style.display="none",this.uiElement.style.zIndex="1000",this.uiElement.style.padding="40px",this.uiElement.style.boxSizing="border-box",this.container.appendChild(this.uiElement)}show(){this.uiElement||this.initUI(),this.uiElement.style.display="block",this.render()}hide(){this.uiElement&&(this.uiElement.style.display="none")}seedTournament(t,e="single",i=5e4){this.factions=t,this.bracketType=e,this.prizePool=i,this.generateRounds(),this.render()}generateRounds(){this.rounds=[];let t=[...this.factions];for(;t.length>1;){const e=[];for(let i=0;i<t.length;i+=2)t[i+1]?e.push({p1:t[i],p2:t[i+1],winner:null}):e.push({p1:t[i],p2:{name:"BYE",id:"bye"},winner:t[i]});this.rounds.push(e),t=e.map(i=>({name:"TBD",id:"tbd"}))}}progressMatch(t,e,i){if(this.rounds[t]&&this.rounds[t][e]){const n=this.rounds[t][e];if(n.p1.id===i?n.winner=n.p1:n.p2.id===i&&(n.winner=n.p2),this.rounds[t+1]){const s=Math.floor(e/2),r=this.rounds[t+1][s];e%2===0?r.p1=n.winner:r.p2=n.winner}this.render()}}distributePrizes(){const t={1:this.prizePool*.6,2:this.prizePool*.25,3:this.prizePool*.15};return console.log(`[TournamentBracketEngine] Prize Distributed: ${JSON.stringify(t)}`),t}render(){if(!this.uiElement)return;const t=`FACTION TOURNAMENT - ${this.bracketType.toUpperCase()} ELIMINATION`;this.uiElement.innerHTML=`
            <h1 style="text-align: center; text-shadow: 0 0 15px #00e5ff; font-size: 2.5em; margin-bottom: 10px; text-transform: uppercase;">${t}</h1>
            <h3 style="text-align: center; color: #ff0055; text-shadow: 0 0 10px #ff0055; margin-bottom: 40px;">PRIZE POOL: ${this.prizePool.toLocaleString()} GOLD</h3>
            
            <div style="display: flex; justify-content: space-around; overflow-x: auto; padding-bottom: 60px;">
                ${this.rounds.map((i,n)=>`
                    <div style="display: flex; flex-direction: column; justify-content: space-around; min-width: 200px; margin: 0 20px;">
                        <h4 style="text-align: center; border-bottom: 2px solid rgba(0, 229, 255, 0.5); padding-bottom: 10px; margin-bottom: 20px; color: #fff;">Round ${n+1}</h4>
                        ${i.map(s=>`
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
        `;const e=this.uiElement.querySelector("#tb-close-btn");e&&(e.addEventListener("mouseover",()=>{e.style.background="rgba(255, 0, 85, 0.1)"}),e.addEventListener("mouseout",()=>{e.style.background="transparent"}),e.addEventListener("click",()=>this.hide()))}}const yc={},xT=(yc==null?void 0:yc.VITE_SERVER_URL)||`${location.protocol}//${location.hostname}:8083`;class vT{constructor(){this.container=document.getElementById("app");const t=document.getElementById("ui-overlay");t&&(t.style.display="none"),this.ui=new VE({container:document.body}),this.ui.mainMenu.onStartGame=r=>{this.ui.startMatch(),this.socket&&this.socket.emit("request_match",{playerId:"local_"+Date.now(),playerName:"RaidLord",faction:"CyberSaints",mode:r})},this.ui.mainMenu.onOpenBuilder=()=>{this.ui.hideAll(),this.ui.hud.show()},this.ui.mainMenu.onOpenBases=()=>{this.ui.hideAll(),this.ui.baseSelector.show()},this.ui.mainMenu.onOpenCosmetics=()=>{this.ui.hideAll(),this.ui.cosmetics.show()},this.leaderboardTicker=new hT({container:document.body}),this.scene=new Ih,this.camera=new ze(60,window.innerWidth/window.innerHeight,.1,200),this.camera.position.set(0,10,13),this.camera.lookAt(0,0,0),this.renderer=new zp({antialias:!0,preserveDrawingBuffer:!0}),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=hh,this.renderer.toneMapping=dh,this.renderer.toneMappingExposure=1.15,this.renderer.outputColorSpace=hi,this.container.appendChild(this.renderer.domElement),this.ambientLight=new $h(8952251,2.5),this.scene.add(this.ambientLight);const e=new qh(11189213,2764350,1.5);this.scene.add(e);const i=new Ys(16769720,150,60,1.2);i.position.set(0,9,0),i.castShadow=!0,i.shadow.mapSize.set(1024,1024),this.scene.add(i);const n=new Ys(58879,60,25,1.5);n.position.set(-8,4,0),this.scene.add(n);const s=new Ys(16711807,60,25,1.5);s.position.set(8,4,0),this.scene.add(s),this.interior=new rT(this.scene,11.5,7),window.__scene=this.scene,window.__camera=this.camera,window.__renderer=this.renderer,window.__app=this,window.__THREE=Jw,this.world=new vE,this.world.gravity.set(0,-9.81,0),this.grid=new RE(this.scene),this.ball=new TE(this.scene,this.world,this.camera,this.renderer.domElement),this.particles=new H1(this.scene),this.cameraShake=new Y1(this.camera),this.disco=new $1(this.scene,this.ambientLight),this.clutchCam=new W1(this.camera),this.confetti=new tT(this.scene),this.splat=new K1(this.scene),this.sound=new eT,this.soundFX=new fT,this.spiritTrapFX=sT,this.postProcessing=null,this.gameLoop=new lT,this.turnManager=new cT([],2),this.storage=Lr,this.mobileControls=new uT(this.camera,this.renderer.domElement,this.ball),this.dailyLoot=new pT,this.networkConnected=!1,this.bootstrapNetwork(),this.shaderStudio=new dT(this.ball,this.particles),this.matchHistory=new mT(this.socket),this.tournamentBracket=new yT(document.body),this.grid.placePrefab("hole",5,8),this.grid.placePrefab("wall",3,4),this.grid.placePrefab("wall",6,4),this.grid.placePrefab("ramp",5,2,0),this.tutorial=new GE(document.body),this.tutorial.start(),window.addEventListener("resize",()=>this.onWindowResize()),this.animate()}bootstrapNetwork(){try{if(this.socket=B1||null,!this.socket)return;this.stateSync=new F1(this.scene),this.lobby=new G1(this.socket),this.spectator=new z1(this.camera),this.distractions=new V1(this.socket),this.factionChat=new gT(this.scene,this.camera,this.socket),typeof this.socket.connect=="function"&&(this.socket.connect(xT),this.networkConnected=!0)}catch(t){console.warn("[INT] network layer offline — running standalone",t),this.networkConnected=!1}}onWindowResize(){this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight),this.postProcessing&&this.postProcessing.setSize(window.innerWidth,window.innerHeight)}animate(){requestAnimationFrame(()=>this.animate()),this.world.step(1/60),this.ball.updateMeshPosition(),this.interior&&this.interior.update(1/60),typeof this.particles.update=="function"&&this.particles.update(1/60),typeof this.cameraShake.update=="function"&&this.cameraShake.update(1/60),typeof this.disco.update=="function"&&this.disco.update(performance.now()/1e3),typeof this.confetti.update=="function"&&this.confetti.update(1/60),this.shaderStudio&&this.shaderStudio.update(1/60),this.soundFX&&this.soundFX.updateListener(this.camera),this.renderer.render(this.scene,this.camera)}}new vT;
