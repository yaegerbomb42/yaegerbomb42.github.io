(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const c of document.querySelectorAll('link[rel="modulepreload"]'))s(c);new MutationObserver(c=>{for(const f of c)if(f.type==="childList")for(const d of f.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function a(c){const f={};return c.integrity&&(f.integrity=c.integrity),c.referrerPolicy&&(f.referrerPolicy=c.referrerPolicy),c.crossOrigin==="use-credentials"?f.credentials="include":c.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(c){if(c.ep)return;c.ep=!0;const f=a(c);fetch(c.href,f)}})();var rh={exports:{}},nl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Z_;function HM(){if(Z_)return nl;Z_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function a(s,c,f){var d=null;if(f!==void 0&&(d=""+f),c.key!==void 0&&(d=""+c.key),"key"in c){f={};for(var h in c)h!=="key"&&(f[h]=c[h])}else f=c;return c=f.ref,{$$typeof:o,type:s,key:d,ref:c!==void 0?c:null,props:f}}return nl.Fragment=e,nl.jsx=a,nl.jsxs=a,nl}var K_;function GM(){return K_||(K_=1,rh.exports=HM()),rh.exports}var z=GM(),sh={exports:{}},re={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Q_;function VM(){if(Q_)return re;Q_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),a=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),c=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),p=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),M=Symbol.iterator;function E(D){return D===null||typeof D!="object"?null:(D=M&&D[M]||D["@@iterator"],typeof D=="function"?D:null)}var A={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,y={};function U(D,Z,_t){this.props=D,this.context=Z,this.refs=y,this.updater=_t||A}U.prototype.isReactComponent={},U.prototype.setState=function(D,Z){if(typeof D!="object"&&typeof D!="function"&&D!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,D,Z,"setState")},U.prototype.forceUpdate=function(D){this.updater.enqueueForceUpdate(this,D,"forceUpdate")};function L(){}L.prototype=U.prototype;function b(D,Z,_t){this.props=D,this.context=Z,this.refs=y,this.updater=_t||A}var k=b.prototype=new L;k.constructor=b,S(k,U.prototype),k.isPureReactComponent=!0;var B=Array.isArray;function P(){}var H={H:null,A:null,T:null,S:null},R=Object.prototype.hasOwnProperty;function w(D,Z,_t){var dt=_t.ref;return{$$typeof:o,type:D,key:Z,ref:dt!==void 0?dt:null,props:_t}}function F(D,Z){return w(D.type,Z,D.props)}function ot(D){return typeof D=="object"&&D!==null&&D.$$typeof===o}function rt(D){var Z={"=":"=0",":":"=2"};return"$"+D.replace(/[=:]/g,function(_t){return Z[_t]})}var Q=/\/+/g;function ut(D,Z){return typeof D=="object"&&D!==null&&D.key!=null?rt(""+D.key):Z.toString(36)}function j(D){switch(D.status){case"fulfilled":return D.value;case"rejected":throw D.reason;default:switch(typeof D.status=="string"?D.then(P,P):(D.status="pending",D.then(function(Z){D.status==="pending"&&(D.status="fulfilled",D.value=Z)},function(Z){D.status==="pending"&&(D.status="rejected",D.reason=Z)})),D.status){case"fulfilled":return D.value;case"rejected":throw D.reason}}throw D}function st(D,Z,_t,dt,bt){var kt=typeof D;(kt==="undefined"||kt==="boolean")&&(D=null);var Nt=!1;if(D===null)Nt=!0;else switch(kt){case"bigint":case"string":case"number":Nt=!0;break;case"object":switch(D.$$typeof){case o:case e:Nt=!0;break;case v:return Nt=D._init,st(Nt(D._payload),Z,_t,dt,bt)}}if(Nt)return bt=bt(D),Nt=dt===""?"."+ut(D,0):dt,B(bt)?(_t="",Nt!=null&&(_t=Nt.replace(Q,"$&/")+"/"),st(bt,Z,_t,"",function(se){return se})):bt!=null&&(ot(bt)&&(bt=F(bt,_t+(bt.key==null||D&&D.key===bt.key?"":(""+bt.key).replace(Q,"$&/")+"/")+Nt)),Z.push(bt)),1;Nt=0;var Rt=dt===""?".":dt+":";if(B(D))for(var zt=0;zt<D.length;zt++)dt=D[zt],kt=Rt+ut(dt,zt),Nt+=st(dt,Z,_t,kt,bt);else if(zt=E(D),typeof zt=="function")for(D=zt.call(D),zt=0;!(dt=D.next()).done;)dt=dt.value,kt=Rt+ut(dt,zt++),Nt+=st(dt,Z,_t,kt,bt);else if(kt==="object"){if(typeof D.then=="function")return st(j(D),Z,_t,dt,bt);throw Z=String(D),Error("Objects are not valid as a React child (found: "+(Z==="[object Object]"?"object with keys {"+Object.keys(D).join(", ")+"}":Z)+"). If you meant to render a collection of children, use an array instead.")}return Nt}function J(D,Z,_t){if(D==null)return D;var dt=[],bt=0;return st(D,dt,"","",function(kt){return Z.call(_t,kt,bt++)}),dt}function xt(D){if(D._status===-1){var Z=D._result,_t=Z();_t.then(function(dt){(D._status===0||D._status===-1)&&(D._status=1,D._result=dt,_t.status===void 0&&(_t.status="fulfilled",_t.value=dt))},function(dt){(D._status===0||D._status===-1)&&(D._status=2,D._result=dt,_t.status===void 0&&(_t.status="rejected",_t.reason=dt))}),D._status===-1&&(D._status=0,D._result=_t)}if(D._status===1)return D._result.default;throw D._result}var St=typeof reportError=="function"?reportError:function(D){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var Z=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof D=="object"&&D!==null&&typeof D.message=="string"?String(D.message):String(D),error:D});if(!window.dispatchEvent(Z))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",D);return}console.error(D)};function Ft(D){var Z=H.T,_t={};_t.types=Z!==null?Z.types:null,H.T=_t;try{var dt=D(),bt=H.S;bt!==null&&bt(_t,dt),typeof dt=="object"&&dt!==null&&typeof dt.then=="function"&&dt.then(P,St)}catch(kt){St(kt)}finally{Z!==null&&_t.types!==null&&(Z.types=_t.types),H.T=Z}}function ae(D){var Z=H.T;if(Z!==null){var _t=Z.types;_t===null?Z.types=[D]:_t.indexOf(D)===-1&&_t.push(D)}else Ft(ae.bind(null,D))}var be={map:J,forEach:function(D,Z,_t){J(D,function(){Z.apply(this,arguments)},_t)},count:function(D){var Z=0;return J(D,function(){Z++}),Z},toArray:function(D){return J(D,function(Z){return Z})||[]},only:function(D){if(!ot(D))throw Error("React.Children.only expected to receive a single React element child.");return D}};return re.Activity=p,re.Children=be,re.Component=U,re.Fragment=a,re.Profiler=c,re.PureComponent=b,re.StrictMode=s,re.Suspense=m,re.ViewTransition=x,re.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=H,re.__COMPILER_RUNTIME={__proto__:null,c:function(D){return H.H.useMemoCache(D)}},re.addTransitionType=ae,re.cache=function(D){return function(){return D.apply(null,arguments)}},re.cacheSignal=function(){return null},re.cloneElement=function(D,Z,_t){if(D==null)throw Error("The argument must be a React element, but you passed "+D+".");var dt=S({},D.props),bt=D.key;if(Z!=null)for(kt in Z.key!==void 0&&(bt=""+Z.key),Z)!R.call(Z,kt)||kt==="key"||kt==="__self"||kt==="__source"||kt==="ref"&&Z.ref===void 0||(dt[kt]=Z[kt]);var kt=arguments.length-2;if(kt===1)dt.children=_t;else if(1<kt){for(var Nt=Array(kt),Rt=0;Rt<kt;Rt++)Nt[Rt]=arguments[Rt+2];dt.children=Nt}return w(D.type,bt,dt)},re.createContext=function(D){return D={$$typeof:d,_currentValue:D,_currentValue2:D,_threadCount:0,Provider:null,Consumer:null},D.Provider=D,D.Consumer={$$typeof:f,_context:D},D},re.createElement=function(D,Z,_t){var dt,bt={},kt=null;if(Z!=null)for(dt in Z.key!==void 0&&(kt=""+Z.key),Z)R.call(Z,dt)&&dt!=="key"&&dt!=="__self"&&dt!=="__source"&&(bt[dt]=Z[dt]);var Nt=arguments.length-2;if(Nt===1)bt.children=_t;else if(1<Nt){for(var Rt=Array(Nt),zt=0;zt<Nt;zt++)Rt[zt]=arguments[zt+2];bt.children=Rt}if(D&&D.defaultProps)for(dt in Nt=D.defaultProps,Nt)bt[dt]===void 0&&(bt[dt]=Nt[dt]);return w(D,kt,bt)},re.createRef=function(){return{current:null}},re.forwardRef=function(D){return{$$typeof:h,render:D}},re.isValidElement=ot,re.lazy=function(D){return{$$typeof:v,_payload:{_status:-1,_result:D},_init:xt}},re.memo=function(D,Z){return{$$typeof:g,type:D,compare:Z===void 0?null:Z}},re.startTransition=Ft,re.unstable_useCacheRefresh=function(){return H.H.useCacheRefresh()},re.use=function(D){return H.H.use(D)},re.useActionState=function(D,Z,_t){return H.H.useActionState(D,Z,_t)},re.useCallback=function(D,Z){return H.H.useCallback(D,Z)},re.useContext=function(D){return H.H.useContext(D)},re.useDebugValue=function(){},re.useDeferredValue=function(D,Z){return H.H.useDeferredValue(D,Z)},re.useEffect=function(D,Z){return H.H.useEffect(D,Z)},re.useEffectEvent=function(D){return H.H.useEffectEvent(D)},re.useId=function(){return H.H.useId()},re.useImperativeHandle=function(D,Z,_t){return H.H.useImperativeHandle(D,Z,_t)},re.useInsertionEffect=function(D,Z){return H.H.useInsertionEffect(D,Z)},re.useLayoutEffect=function(D,Z){return H.H.useLayoutEffect(D,Z)},re.useMemo=function(D,Z){return H.H.useMemo(D,Z)},re.useOptimistic=function(D,Z){return H.H.useOptimistic(D,Z)},re.useReducer=function(D,Z,_t){return H.H.useReducer(D,Z,_t)},re.useRef=function(D){return H.H.useRef(D)},re.useState=function(D){return H.H.useState(D)},re.useSyncExternalStore=function(D,Z,_t){return H.H.useSyncExternalStore(D,Z,_t)},re.useTransition=function(){return H.H.useTransition()},re.version="19.3.1",re}var J_;function Np(){return J_||(J_=1,sh.exports=VM()),sh.exports}var Bt=Np(),oh={exports:{}},il={},lh={exports:{}},ch={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $_;function kM(){return $_||($_=1,(function(o){function e(j,st){var J=j.length;j.push(st);t:for(;0<J;){var xt=J-1>>>1,St=j[xt];if(0<c(St,st))j[xt]=st,j[J]=St,J=xt;else break t}}function a(j){return j.length===0?null:j[0]}function s(j){if(j.length===0)return null;var st=j[0],J=j.pop();if(J!==st){j[0]=J;t:for(var xt=0,St=j.length,Ft=St>>>1;xt<Ft;){var ae=2*(xt+1)-1,be=j[ae],D=ae+1,Z=j[D];if(0>c(be,J))D<St&&0>c(Z,be)?(j[xt]=Z,j[D]=J,xt=D):(j[xt]=be,j[ae]=J,xt=ae);else if(D<St&&0>c(Z,J))j[xt]=Z,j[D]=J,xt=D;else break t}}return st}function c(j,st){var J=j.sortIndex-st.sortIndex;return J!==0?J:j.id-st.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var m=[],g=[],v=1,p=null,x=3,M=!1,E=!1,A=!1,S=!1,y=typeof setTimeout=="function"?setTimeout:null,U=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;function b(j){for(var st=a(g);st!==null;){if(st.callback===null)s(g);else if(st.startTime<=j)s(g),st.sortIndex=st.expirationTime,e(m,st);else break;st=a(g)}}function k(j){if(A=!1,b(j),!E)if(a(m)!==null)E=!0,B||(B=!0,ot());else{var st=a(g);st!==null&&ut(k,st.startTime-j)}}var B=!1,P=-1,H=5,R=-1;function w(){return S?!0:!(o.unstable_now()-R<H)}function F(){if(S=!1,B){var j=o.unstable_now();R=j;var st=!0;try{t:{E=!1,A&&(A=!1,U(P),P=-1),M=!0;var J=x;try{e:{for(b(j),p=a(m);p!==null&&!(p.expirationTime>j&&w());){var xt=p.callback;if(typeof xt=="function"){p.callback=null,x=p.priorityLevel;var St=xt(p.expirationTime<=j);if(j=o.unstable_now(),typeof St=="function"){p.callback=St,b(j),st=!0;break e}p===a(m)&&s(m),b(j)}else s(m);p=a(m)}if(p!==null)st=!0;else{var Ft=a(g);Ft!==null&&ut(k,Ft.startTime-j),st=!1}}break t}finally{p=null,x=J,M=!1}st=void 0}}finally{st?ot():B=!1}}}var ot;if(typeof L=="function")ot=function(){L(F)};else if(typeof MessageChannel<"u"){var rt=new MessageChannel,Q=rt.port2;rt.port1.onmessage=F,ot=function(){Q.postMessage(null)}}else ot=function(){y(F,0)};function ut(j,st){P=y(function(){j(o.unstable_now())},st)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(j){j.callback=null},o.unstable_forceFrameRate=function(j){0>j||125<j?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):H=0<j?Math.floor(1e3/j):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(j){switch(x){case 1:case 2:case 3:var st=3;break;default:st=x}var J=x;x=st;try{return j()}finally{x=J}},o.unstable_requestPaint=function(){S=!0},o.unstable_runWithPriority=function(j,st){switch(j){case 1:case 2:case 3:case 4:case 5:break;default:j=3}var J=x;x=j;try{return st()}finally{x=J}},o.unstable_scheduleCallback=function(j,st,J){var xt=o.unstable_now();switch(typeof J=="object"&&J!==null?(J=J.delay,J=typeof J=="number"&&0<J?xt+J:xt):J=xt,j){case 1:var St=-1;break;case 2:St=250;break;case 5:St=1073741823;break;case 4:St=1e4;break;default:St=5e3}return St=J+St,j={id:v++,callback:st,priorityLevel:j,startTime:J,expirationTime:St,sortIndex:-1},J>xt?(j.sortIndex=J,e(g,j),a(m)===null&&j===a(g)&&(A?(U(P),P=-1):A=!0,ut(k,J-xt))):(j.sortIndex=St,e(m,j),E||M||(E=!0,B||(B=!0,ot()))),j},o.unstable_shouldYield=w,o.unstable_wrapCallback=function(j){var st=x;return function(){var J=x;x=st;try{return j.apply(this,arguments)}finally{x=J}}}})(ch)),ch}var tv;function XM(){return tv||(tv=1,lh.exports=kM()),lh.exports}var uh={exports:{}},Un={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ev;function jM(){if(ev)return Un;ev=1;var o=Np();function e(v){var p="https://react.dev/errors/"+v;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)p+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+v+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function a(){}var s={d:{f:a,r:function(){throw Error(e(522))},D:a,C:a,L:a,m:a,X:a,S:a,M:a},p:0,findDOMNode:null},c=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(v,p,x){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:c,key:M==null?null:M===d?d:""+M,children:v,containerInfo:p,implementation:x}}var m=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function g(v,p){if(v==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return Un.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Un.browser=function(v){return{$$typeof:f,_reason:v}},Un.createPortal=function(v,p){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(e(299));return h(v,p,null,x)},Un.flushSync=function(v){var p=m.T,x=s.p;try{if(m.T=null,s.p=2,v)return v()}finally{m.T=p,s.p=x,s.d.f()}},Un.preconnect=function(v,p){typeof v=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,s.d.C(v,p))},Un.prefetchDNS=function(v){typeof v=="string"&&s.d.D(v)},Un.preinit=function(v,p){if(typeof v=="string"&&p&&typeof p.as=="string"){var x=p.as,M=g(x,p.crossOrigin),E=typeof p.integrity=="string"?p.integrity:void 0,A=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;x==="style"?s.d.S(v,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:M,integrity:E,fetchPriority:A}):x==="script"&&s.d.X(v,{crossOrigin:M,integrity:E,fetchPriority:A,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},Un.preinitModule=function(v,p){if(typeof v=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var x=g(p.as,p.crossOrigin);s.d.M(v,{crossOrigin:x,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}}else p==null&&s.d.M(v)},Un.preload=function(v,p){if(typeof v=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var x=p.as,M=g(x,p.crossOrigin);s.d.L(v,x,{crossOrigin:M,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},Un.preloadModule=function(v,p){if(typeof v=="string")if(p){var x=g(p.as,p.crossOrigin);s.d.m(v,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:x,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}else s.d.m(v)},Un.requestFormReset=function(v){s.d.r(v)},Un.unstable_batchedUpdates=function(v,p){return v(p)},Un.useFormState=function(v,p,x){return m.H.useFormState(v,p,x)},Un.useFormStatus=function(){return m.H.useHostTransitionStatus()},Un.version="19.3.1",Un}var nv;function qM(){if(nv)return uh.exports;nv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),uh.exports=jM(),uh.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var iv;function YM(){if(iv)return il;iv=1;var o=XM(),e=Np(),a=qM();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var i=2;i<arguments.length;i++)n+="&args[]="+encodeURIComponent(arguments[i])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function c(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,i=n;i&&!i.alternate;)n=i,(n.flags&4098)!==0&&(t=n.return),i=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function d(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function m(t){if(f(t)!==t)throw Error(s(188))}function g(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(s(188));return n!==t?null:t}for(var i=t,r=n;;){var l=i.return;if(l===null)break;var u=l.alternate;if(u===null){if(r=l.return,r!==null){i=r;continue}break}if(l.child===u.child){for(u=l.child;u;){if(u===i)return m(l),t;if(u===r)return m(l),n;u=u.sibling}throw Error(s(188))}if(i.return!==r.return)i=l,r=u;else{for(var _=!1,T=l.child;T;){if(T===i){_=!0,i=l,r=u;break}if(T===r){_=!0,r=l,i=u;break}T=T.sibling}if(!_){for(T=u.child;T;){if(T===i){_=!0,i=u,r=l;break}if(T===r){_=!0,r=u,i=l;break}T=T.sibling}if(!_)throw Error(s(189))}}if(i.alternate!==r)throw Error(s(190))}if(i.tag!==3)throw Error(s(188));return i.stateNode.current===i?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function p(t,n,i,r,l,u){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&i(t,r,l,u)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&p(t.child,n,i,r,l,u))return!0;t=t.sibling}return!1}function x(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function E(t){var n=[null,null],i=x(t);return i===null||A(n,t,i.child,{foundSelf:!1}),n}function A(t,n,i,r){for(;i!==null;){if(i===n)r.foundSelf=!0;else if(i.tag===5||i.tag===27||i.tag===6){if(r.foundSelf)return t[1]=i,!0;t[0]=i}else if((i.tag!==22||i.memoizedState===null)&&A(t,n,i.child,r))return!0;i=i.sibling}return!1}function S(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var y=null,U=null;function L(t,n,i){return t===i?!0:t===n?(y=t,!0):!1}function b(t,n,i){return t===i?(U=t,!1):t===n?(U!==null&&(y=t),!0):!1}function k(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function B(t,n,i){for(var r=0,l=t;l;l=i(l))r++;l=0;for(var u=n;u;u=i(u))l++;for(;0<r-l;)t=i(t),r--;for(;0<l-r;)n=i(n),l--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=i(t),n=i(n)}return null}var P=Object.assign,H=Symbol.for("react.element"),R=Symbol.for("react.transitional.element"),w=Symbol.for("react.portal"),F=Symbol.for("react.fragment"),ot=Symbol.for("react.strict_mode"),rt=Symbol.for("react.profiler"),Q=Symbol.for("react.consumer"),ut=Symbol.for("react.context"),j=Symbol.for("react.forward_ref"),st=Symbol.for("react.suspense"),J=Symbol.for("react.suspense_list"),xt=Symbol.for("react.memo"),St=Symbol.for("react.lazy"),Ft=Symbol.for("react.activity"),ae=Symbol.for("react.legacy_hidden"),be=Symbol.for("react.memo_cache_sentinel"),D=Symbol.for("react.view_transition"),Z=Symbol.for("react.recoverable"),_t=Symbol.iterator;function dt(t){return t===null||typeof t!="object"?null:(t=_t&&t[_t]||t["@@iterator"],typeof t=="function"?t:null)}var bt=Symbol.for("react.client.reference");function kt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===bt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case F:return"Fragment";case rt:return"Profiler";case ot:return"StrictMode";case st:return"Suspense";case J:return"SuspenseList";case Ft:return"Activity";case D:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case w:return"Portal";case ut:return t.displayName||"Context";case Q:return(t._context.displayName||"Context")+".Consumer";case j:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case xt:return n=t.displayName||null,n!==null?n:kt(t.type)||"Memo";case St:n=t._payload,t=t._init;try{return kt(t(n))}catch{}}return null}var Nt=Array.isArray,Rt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,zt=a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,se={pending:!1,data:null,method:null,action:null},V=[],hn=-1;function oe(t){return{current:t}}function Qt(t){0>hn||(t.current=V[hn],V[hn]=null,hn--)}function Ct(t,n){hn++,V[hn]=t.current,t.current=n}var xe=oe(null),qt=oe(null),O=oe(null),C=oe(null);function it(t,n){switch(Ct(O,n),Ct(qt,t),Ct(xe,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?a_(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=a_(n),t=r_(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Qt(xe),Ct(xe,t)}function gt(){Qt(xe),Qt(qt),Qt(O)}function yt(t){var n=t.memoizedState;n!==null&&(Ps._currentValue=n.memoizedState,Ct(C,t)),n=xe.current;var i=r_(n,t.type);n!==i&&(Ct(qt,t),Ct(xe,i))}function mt(t){qt.current===t&&(Qt(xe),Qt(qt)),C.current===t&&(Qt(C),Ps._currentValue=se)}var jt,Lt;function Wt(t){if(jt===void 0)try{throw Error()}catch(i){var n=i.stack.trim().match(/\n( *(at )?)/);jt=n&&n[1]||"",Lt=-1<i.stack.indexOf(`
    at`)?" (<anonymous>)":-1<i.stack.indexOf("@")?"@unknown:0:0":""}return`
`+jt+t+Lt}var $t=!1;function Mt(t,n){if(!t||$t)return"";$t=!0;var i=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var pt=function(){throw Error()};if(Object.defineProperty(pt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(pt,[])}catch(wt){var q=wt}Reflect.construct(t,[],pt)}else{try{pt.call()}catch(wt){q=wt}pt=!1;try{var et=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),pt=!0,new t}finally{pt&&(et!==void 0?Object.defineProperty(t.prototype,"props",et):delete t.prototype.props)}}}else{try{throw Error()}catch(wt){q=wt}(pt=t())&&typeof pt.catch=="function"&&pt.catch(function(){})}}catch(wt){if(wt&&q&&typeof wt.stack=="string")return[wt.stack,q.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=r.DetermineComponentFrameRoot(),_=u[0],T=u[1];if(_&&T){var I=_.split(`
`),W=T.split(`
`);for(l=r=0;r<I.length&&!I[r].includes("DetermineComponentFrameRoot");)r++;for(;l<W.length&&!W[l].includes("DetermineComponentFrameRoot");)l++;if(r===I.length||l===W.length)for(r=I.length-1,l=W.length-1;1<=r&&0<=l&&I[r]!==W[l];)l--;for(;1<=r&&0<=l;r--,l--)if(I[r]!==W[l]){if(r!==1||l!==1)do if(r--,l--,0>l||I[r]!==W[l]){var at=`
`+I[r].replace(" at new "," at ");return t.displayName&&at.includes("<anonymous>")&&(at=at.replace("<anonymous>",t.displayName)),at}while(1<=r&&0<=l);break}}}finally{$t=!1,Error.prepareStackTrace=i}return(i=t?t.displayName||t.name:"")?Wt(i):""}function Vt(t,n){switch(t.tag){case 26:case 27:case 5:return Wt(t.type);case 16:return Wt("Lazy");case 13:return t.child!==n&&n!==null?Wt("Suspense Fallback"):Wt("Suspense");case 19:return Wt("SuspenseList");case 0:case 15:return Mt(t.type,!1);case 11:return Mt(t.type.render,!1);case 1:return Mt(t.type,!0);case 31:return Wt("Activity");case 30:return Wt("ViewTransition");default:return""}}function te(t){try{var n="",i=null;do n+=Vt(t,i),i=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var ne=Object.prototype.hasOwnProperty,Gt=o.unstable_scheduleCallback,me=o.unstable_cancelCallback,ce=o.unstable_shouldYield,Fe=o.unstable_requestPaint,X=o.unstable_now,Pt=o.unstable_getCurrentPriorityLevel,ft=o.unstable_ImmediatePriority,vt=o.unstable_UserBlockingPriority,Ot=o.unstable_NormalPriority,It=o.unstable_LowPriority,le=o.unstable_IdlePriority,Ke=o.log,vn=o.unstable_setDisableYieldValue,Te=null,We=null;function xn(t){if(typeof Ke=="function"&&vn(t),We&&typeof We.setStrictMode=="function")try{We.setStrictMode(Te,t)}catch{}}var Pn=Math.clz32?Math.clz32:uo,Sl=Math.log,$i=Math.LN2;function uo(t){return t>>>=0,t===0?32:31-(Sl(t)/$i|0)|0}var pr=256,mr=262144,ta=4194304;function Ii(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function ea(t,n,i){var r=t.pendingLanes;if(r===0)return 0;var l=0,u=t.suspendedLanes,_=t.pingedLanes;t=t.warmLanes;var T=r&134217727;return T!==0?(r=T&~u,r!==0?l=Ii(r):(_&=T,_!==0?l=Ii(_):i||(i=T&~t,i!==0&&(l=Ii(i))))):(T=r&~u,T!==0?l=Ii(T):_!==0?l=Ii(_):i||(i=r&~t,i!==0&&(l=Ii(i)))),l===0?0:n!==0&&n!==l&&(n&u)===0&&(u=l&-l,i=n&-n,u>=i||u===32&&(i&4194048)!==0)?n:l}function Ra(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function fo(t,n){(n&8)!==0&&(n|=n&32);var i=t.entangledLanes;if(i!==0)for(t=t.entanglements,i&=n;0<i;){var r=31-Pn(i),l=1<<r;n|=t[r],i&=~l}return n}function Uu(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ml(){var t=ta;return ta<<=1,(ta&62914560)===0&&(ta=4194304),t}function ho(t){for(var n=[],i=0;31>i;i++)n.push(t);return n}function gr(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Lu(t,n,i,r,l,u){var _=t.pendingLanes;t.pendingLanes=i,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=i,t.entangledLanes&=i,t.errorRecoveryDisabledLanes&=i,t.shellSuspendCounter=0;var T=t.entanglements,I=t.expirationTimes,W=t.hiddenUpdates;for(i=_&~i;0<i;){var at=31-Pn(i),pt=1<<at;T[at]=0,I[at]=-1;var q=W[at];if(q!==null)for(W[at]=null,at=0;at<q.length;at++){var et=q[at];et!==null&&(et.lane&=-536870913)}i&=~pt}r!==0&&El(t,r,0),u!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=u&~(_&~n))}function El(t,n,i){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-Pn(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|i&261930}function N(t,n){var i=t.entangledLanes|=n;for(t=t.entanglements;i;){var r=31-Pn(i),l=1<<r;l&n|t[r]&n&&(t[r]|=n),i&=~l}}function K(t,n){var i=n&-n;return i=(i&42)!==0?1:lt(i),(i&(t.suspendedLanes|n))!==0?0:i}function lt(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function ct(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function $(){var t=zt.p;return t!==0?t:(t=window.event,t===void 0?32:V_(t.type))}function Et(t,n){var i=zt.p;try{return zt.p=t,n()}finally{zt.p=i}}var At=Math.random().toString(36).slice(2),Tt="__reactFiber$"+At,Dt="__reactProps$"+At,Jt="__reactContainer$"+At,ie="__reactEvents$"+At,Kt="__reactListeners$"+At,Ae="__reactHandles$"+At,we="__reactResources$"+At,je="__reactMarker$"+At,Ve="__reactLoad$"+At;function ge(t){delete t[Tt],delete t[Dt],delete t[Kt],delete t[Ae]}function Yt(t){var n;if(n=t[Tt])return n;for(var i=t.parentNode;i;){if(n=i[Jt]||i[Tt]){if(i=n.alternate,n.child!==null||i!==null&&i.child!==null)for(t=M_(t);t!==null;){if(i=t[Tt])return i;t=M_(t)}return n}t=i,i=t.parentNode}return null}function Qe(t){if(t=t[Tt]||t[Jt]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function ye(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function yn(t){var n=t[we];return n||(n=t[we]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ze(t){t[je]=!0}function In(t){t[Ve]=void 0}var Ca=new Set,ke={};function sn(t,n){pn(t,n),pn(t+"Capture",n)}function pn(t,n){for(ke[t]=n,t=0;t<n.length;t++)Ca.add(n[t])}var Tn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),An={},Jr={};function na(t){return ne.call(Jr,t)?!0:ne.call(An,t)?!1:Tn.test(t)?Jr[t]=!0:(An[t]=!0,!1)}var Ne=!1;function Xp(){var t=Ne;return Ne=!1,t}function bl(t,n,i){if(na(n))if(i===null)t.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,i)}}function Tl(t,n,i){if(i===null)t.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,i)}}function ia(t,n,i,r){if(r===null)t.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(i);return}t.setAttributeNS(n,i,r)}}function ti(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function jp(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function sy(t,n,i){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var l=r.get,u=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return l.call(this)},set:function(_){i=""+_,u.call(this,_)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return i},setValue:function(_){i=""+_},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Ou(t){if(!t._valueTracker){var n=jp(t)?"checked":"value";t._valueTracker=sy(t,n,""+t[n])}}function qp(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var i=n.getValue(),r="";return t&&(r=jp(t)?t.checked?"true":"false":t.value),t=r,t!==i?(n.setValue(t),!0):!1}var oy=/[\n"\\]/g;function fi(t){return t.replace(oy,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Pu(t,n,i,r,l,u,_,T){t.name="",_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"?t.type=_:t.removeAttribute("type"),n!=null?_==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ti(n)):t.value!==""+ti(n)&&(t.value=""+ti(n)):_!=="submit"&&_!=="reset"||t.removeAttribute("value"),n!=null?_==="number"&&t.value==n?Iu(t,ti(t.value)):Iu(t,ti(n)):i!=null?Iu(t,ti(i)):r!=null&&t.removeAttribute("value"),l==null&&u!=null&&(t.defaultChecked=!!u),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),T!=null&&typeof T!="function"&&typeof T!="symbol"&&typeof T!="boolean"?t.name=""+ti(T):t.removeAttribute("name")}function Yp(t,n,i,r,l,u,_,T){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(t.type=u),n!=null||i!=null){if(!(u!=="submit"&&u!=="reset"||n!=null)){Ou(t);return}i=i!=null?""+ti(i):"",n=n!=null?""+ti(n):i,T||n===t.value||(t.value=n),t.defaultValue=n}r=r??l,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=T?t.checked:!!r,t.defaultChecked=!!r,_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"&&(t.name=_),Ou(t)}function Iu(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function $r(t,n,i,r){if(t=t.options,n){n={};for(var l=0;l<i.length;l++)n["$"+i[l]]=!0;for(i=0;i<t.length;i++)l=n.hasOwnProperty("$"+t[i].value),t[i].selected!==l&&(t[i].selected=l),l&&r&&(t[i].defaultSelected=!0)}else{for(i=""+ti(i),n=null,l=0;l<t.length;l++){if(t[l].value===i){t[l].selected=!0,r&&(t[l].defaultSelected=!0);return}n!==null||t[l].disabled||(n=t[l])}n!==null&&(n.selected=!0)}}function Wp(t,n,i){if(n!=null&&(n=""+ti(n),n!==t.value&&(t.value=n),i==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=i!=null?""+ti(i):""}function Zp(t,n,i,r){if(n==null){if(r!=null){if(i!=null)throw Error(s(92));if(Nt(r)){if(1<r.length)throw Error(s(93));r=r[0]}i=r}i==null&&(i=""),n=i}i=ti(n),t.defaultValue=i,r=t.textContent,r===i&&r!==""&&r!==null&&(t.value=r),Ou(t)}function ts(t,n){if(n){var i=t.firstChild;if(i&&i===t.lastChild&&i.nodeType===3){i.nodeValue=n;return}}t.textContent=n}var ly=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Kp(t,n,i){var r=n.indexOf("--")===0;i==null||typeof i=="boolean"||i===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,i):typeof i!="number"||i===0||ly.has(n)?n==="float"?t.cssFloat=i:t[n]=(""+i).trim():t[n]=i+"px"}function Qp(t,n,i){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,i!=null){for(var r in i)!i.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",Ne=!0);for(var l in n)r=n[l],n.hasOwnProperty(l)&&i[l]!==r&&(Kp(t,l,r),Ne=!0)}else for(var u in n)n.hasOwnProperty(u)&&Kp(t,u,n[u])}function zu(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var cy=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),uy=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Al(t){return uy.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function zi(){}var Bu=null;function Fu(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var es=null,ns=null;function Jp(t){var n=Qe(t);if(n&&(t=n.stateNode)){var i=t[Dt]||null;t:switch(t=n.stateNode,n.type){case"input":if(Pu(t,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name),n=i.name,i.type==="radio"&&n!=null){for(i=t;i.parentNode;)i=i.parentNode;for(i=i.querySelectorAll('input[name="'+fi(""+n)+'"][type="radio"]'),n=0;n<i.length;n++){var r=i[n];if(r!==t&&r.form===t.form){var l=r[Dt]||null;if(!l)throw Error(s(90));Pu(r,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(n=0;n<i.length;n++)r=i[n],r.form===t.form&&qp(r)}break t;case"textarea":Wp(t,i.value,i.defaultValue);break t;case"select":n=i.value,n!=null&&$r(t,!!i.multiple,n,!1)}}}var Hu=!1;function $p(t,n,i){if(Hu)return t(n,i);Hu=!0;try{var r=t(n);return r}finally{if(Hu=!1,(es!==null||ns!==null)&&(Ac(),es&&(n=es,t=ns,ns=es=null,Jp(n),t)))for(n=0;n<t.length;n++)Jp(t[n])}}function po(t,n){var i=t.stateNode;if(i===null)return null;var r=i[Dt]||null;if(r===null)return null;i=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(i&&typeof i!="function")throw Error(s(231,n,typeof i));return i}var aa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Gu=!1;if(aa)try{var mo={};Object.defineProperty(mo,"passive",{get:function(){Gu=!0}}),window.addEventListener("test",mo,mo),window.removeEventListener("test",mo,mo)}catch{Gu=!1}var wa=null,Vu=null,Rl=null;function tm(){if(Rl)return Rl;var t,n=Vu,i=n.length,r,l="value"in wa?wa.value:wa.textContent,u=l.length;for(t=0;t<i&&n[t]===l[t];t++);var _=i-t;for(r=1;r<=_&&n[i-r]===l[u-r];r++);return Rl=l.slice(t,1<r?1-r:void 0)}function Cl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function wl(){return!0}function em(){return!1}function Hn(t){function n(i,r,l,u,_){this._reactName=i,this._targetInst=l,this.type=r,this.nativeEvent=u,this.target=_,this.currentTarget=null;for(var T in t)t.hasOwnProperty(T)&&(i=t[T],this[T]=i?i(u):u[T]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?wl:em,this.isPropagationStopped=em,this}return P(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var i=this.nativeEvent;i&&(i.preventDefault?i.preventDefault():typeof i.returnValue!="unknown"&&(i.returnValue=!1),this.isDefaultPrevented=wl)},stopPropagation:function(){var i=this.nativeEvent;i&&(i.stopPropagation?i.stopPropagation():typeof i.cancelBubble!="unknown"&&(i.cancelBubble=!0),this.isPropagationStopped=wl)},persist:function(){},isPersistent:wl}),n}var Na={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Nl=Hn(Na),go=P({},Na,{view:0,detail:0}),fy=Hn(go),ku,Xu,_o,Dl=P({},go,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:qu,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==_o&&(_o&&t.type==="mousemove"?(ku=t.screenX-_o.screenX,Xu=t.screenY-_o.screenY):Xu=ku=0,_o=t),ku)},movementY:function(t){return"movementY"in t?t.movementY:Xu}}),nm=Hn(Dl),dy=P({},Dl,{dataTransfer:0}),hy=Hn(dy),py=P({},go,{relatedTarget:0}),ju=Hn(py),my=P({},Na,{animationName:0,elapsedTime:0,pseudoElement:0}),gy=Hn(my),_y=P({},Na,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),vy=Hn(_y),xy=P({},Na,{data:0}),im=Hn(xy),yy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Sy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},My={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Ey(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=My[t])?!!n[t]:!1}function qu(){return Ey}var by=P({},go,{key:function(t){if(t.key){var n=yy[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Cl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Sy[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:qu,charCode:function(t){return t.type==="keypress"?Cl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Cl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Ty=Hn(by),Ay=P({},Dl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),am=Hn(Ay),Ry=P({},Na,{submitter:0}),Cy=Hn(Ry),wy=P({},go,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:qu}),Ny=Hn(wy),Dy=P({},Na,{propertyName:0,elapsedTime:0,pseudoElement:0}),Uy=Hn(Dy),Ly=P({},Dl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Oy=Hn(Ly),Py=P({},Na,{newState:0,oldState:0,source:0}),Iy=Hn(Py),zy=[9,13,27,32],Yu=aa&&"CompositionEvent"in window,vo=null;aa&&"documentMode"in document&&(vo=document.documentMode);var By=aa&&"TextEvent"in window&&!vo,rm=aa&&(!Yu||vo&&8<vo&&11>=vo),sm=" ",om=!1;function lm(t,n){switch(t){case"keyup":return zy.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function cm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var is=!1;function Fy(t,n){switch(t){case"compositionend":return cm(n);case"keypress":return n.which!==32?null:(om=!0,sm);case"textInput":return t=n.data,t===sm&&om?null:t;default:return null}}function Hy(t,n){if(is)return t==="compositionend"||!Yu&&lm(t,n)?(t=tm(),Rl=Vu=wa=null,is=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return rm&&n.locale!=="ko"?null:n.data;default:return null}}var Gy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function um(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!Gy[t.type]:n==="textarea"}function fm(t,n,i,r){es?ns?ns.push(r):ns=[r]:es=r,n=Uc(n,"onChange"),0<n.length&&(i=new Nl("onChange","change",null,i,r),t.push({event:i,listeners:n}))}var xo=null,yo=null;function Vy(t){Jg(t,0)}function Ul(t){var n=ye(t);if(qp(n))return t}function dm(t,n){if(t==="change")return n}var hm=!1;if(aa){var Wu;if(aa){var Zu="oninput"in document;if(!Zu){var pm=document.createElement("div");pm.setAttribute("oninput","return;"),Zu=typeof pm.oninput=="function"}Wu=Zu}else Wu=!1;hm=Wu&&(!document.documentMode||9<document.documentMode)}function mm(){xo&&(xo.detachEvent("onpropertychange",gm),yo=xo=null)}function gm(t){if(t.propertyName==="value"&&Ul(yo)){var n=[];fm(n,yo,t,Fu(t)),$p(Vy,n)}}function ky(t,n,i){t==="focusin"?(mm(),xo=n,yo=i,xo.attachEvent("onpropertychange",gm)):t==="focusout"&&mm()}function Xy(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Ul(yo)}function jy(t,n){if(t==="click")return Ul(n)}function qy(t,n){if(t==="input"||t==="change")return Ul(n)}function Yy(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ei=typeof Object.is=="function"?Object.is:Yy;function So(t,n){if(ei(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var i=Object.keys(t),r=Object.keys(n);if(i.length!==r.length)return!1;for(r=0;r<i.length;r++){var l=i[r];if(!ne.call(n,l)||!ei(t[l],n[l]))return!1}return!0}function Ku(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function _m(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function vm(t,n){var i=_m(t);t=0;for(var r;i;){if(i.nodeType===3){if(r=t+i.textContent.length,t<=n&&r>=n)return{node:i,offset:n-t};t=r}t:{for(;i;){if(i.nextSibling){i=i.nextSibling;break t}i=i.parentNode}i=void 0}i=_m(i)}}function xm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?xm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function ym(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Ku(t.document);n instanceof t.HTMLIFrameElement;){try{var i=typeof n.contentWindow.location.href=="string"}catch{i=!1}if(i)t=n.contentWindow;else break;n=Ku(t.document)}return n}function Qu(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var Wy=aa&&"documentMode"in document&&11>=document.documentMode,as=null,Ju=null,Mo=null,$u=!1;function Sm(t,n,i){var r=i.window===i?i.document:i.nodeType===9?i:i.ownerDocument;$u||as==null||as!==Ku(r)||(r=as,"selectionStart"in r&&Qu(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Mo&&So(Mo,r)||(Mo=r,r=Uc(Ju,"onSelect"),0<r.length&&(n=new Nl("onSelect","select",null,n,i),t.push({event:n,listeners:r}),n.target=as)))}function _r(t,n){var i={};return i[t.toLowerCase()]=n.toLowerCase(),i["Webkit"+t]="webkit"+n,i["Moz"+t]="moz"+n,i}var rs={animationend:_r("Animation","AnimationEnd"),animationiteration:_r("Animation","AnimationIteration"),animationstart:_r("Animation","AnimationStart"),transitionrun:_r("Transition","TransitionRun"),transitionstart:_r("Transition","TransitionStart"),transitioncancel:_r("Transition","TransitionCancel"),transitionend:_r("Transition","TransitionEnd")},tf={},Mm={};aa&&(Mm=document.createElement("div").style,"AnimationEvent"in window||(delete rs.animationend.animation,delete rs.animationiteration.animation,delete rs.animationstart.animation),"TransitionEvent"in window||delete rs.transitionend.transition);function vr(t){if(tf[t])return tf[t];if(!rs[t])return t;var n=rs[t],i;for(i in n)if(n.hasOwnProperty(i)&&i in Mm)return tf[t]=n[i];return t}var Em=vr("animationend"),bm=vr("animationiteration"),Tm=vr("animationstart"),Zy=vr("transitionrun"),Ky=vr("transitionstart"),Qy=vr("transitioncancel"),Am=vr("transitionend"),Rm=new Map,ef="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");ef.push("scrollEnd");function Ei(t,n){Rm.set(t,n),sn(n,[t])}var Jy=0;function ra(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Ri.identifierPrefix;var i=Jy++;return t="_"+t+"t_"+i.toString(32)+"_",n.autoName=t}function Cm(t){if(t==null||typeof t=="string")return t;var n=null,i=Ts;if(i!==null)for(var r=0;r<i.length;r++){var l=t[i[r]];if(l!=null){if(l==="none")return"none";n=n==null?l:n+(" "+l)}}return n??t.default}function sa(t,n){return t=Cm(t),n=Cm(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Ll=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},di=[],ss=0,nf=0;function Ol(){for(var t=ss,n=nf=ss=0;n<t;){var i=di[n];di[n++]=null;var r=di[n];di[n++]=null;var l=di[n];di[n++]=null;var u=di[n];if(di[n++]=null,r!==null&&l!==null){var _=r.pending;_===null?l.next=l:(l.next=_.next,_.next=l),r.pending=l}u!==0&&wm(i,l,u)}}function Pl(t,n,i,r){di[ss++]=t,di[ss++]=n,di[ss++]=i,di[ss++]=r,nf|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function af(t,n,i,r){return Pl(t,n,i,r),Il(t)}function xr(t,n){return Pl(t,null,null,n),Il(t)}function wm(t,n,i){t.lanes|=i;var r=t.alternate;r!==null&&(r.lanes|=i);for(var l=!1,u=t.return;u!==null;)u.childLanes|=i,r=u.alternate,r!==null&&(r.childLanes|=i),u.tag===22&&(t=u.stateNode,t===null||t._visibility&1||(l=!0)),t=u,u=u.return;return t.tag===3?(u=t.stateNode,l&&n!==null&&(l=31-Pn(i),t=u.hiddenUpdates,r=t[l],r===null?t[l]=[n]:r.push(n),n.lane=i|536870912),u):null}function Il(t){if(50<Xo)throw Xo=0,Tc=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var os={};function $y(t,n,i,r){this.tag=t,this.key=i,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function qn(t,n,i,r){return new $y(t,n,i,r)}function rf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function oa(t,n){var i=t.alternate;return i===null?(i=qn(t.tag,n,t.key,t.mode),i.elementType=t.elementType,i.type=t.type,i.stateNode=t.stateNode,i.alternate=t,t.alternate=i):(i.pendingProps=n,i.type=t.type,i.flags=0,i.subtreeFlags=0,i.deletions=null),i.flags=t.flags&1206910976,i.childLanes=t.childLanes,i.lanes=t.lanes,i.child=t.child,i.memoizedProps=t.memoizedProps,i.memoizedState=t.memoizedState,i.updateQueue=t.updateQueue,n=t.dependencies,i.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},i.sibling=t.sibling,i.index=t.index,i.ref=t.ref,i.refCleanup=t.refCleanup,i}function Nm(t,n){t.flags&=1206910978;var i=t.alternate;return i===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=i.childLanes,t.lanes=i.lanes,t.child=i.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=i.memoizedProps,t.memoizedState=i.memoizedState,t.updateQueue=i.updateQueue,t.type=i.type,n=i.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function zl(t,n,i,r,l,u){var _=0;if(r=t,typeof r=="function")rf(r)&&(_=1);else if(typeof r=="string")_=RM(t,i,xe.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case Ft:return t=qn(31,i,n,l),t.elementType=Ft,t.lanes=u,t;case F:return yr(i.children,l,u,n);case ot:_=8,l|=24;break;case rt:return t=qn(12,i,n,l|2),t.elementType=rt,t.lanes=u,t;case st:return t=qn(13,i,n,l),t.elementType=st,t.lanes=u,t;case J:return t=qn(19,i,n,l),t.elementType=J,t.lanes=u,t;case ae:case D:return t=l|32,t=qn(30,i,n,t),t.elementType=D,t.lanes=u,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case ut:_=10;break t;case Q:_=9;break t;case j:_=11;break t;case xt:_=14;break t;case St:_=16,r=null;break t}_=29,i=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=qn(_,i,n,l),n.elementType=t,n.type=r,n.lanes=u,n}function yr(t,n,i,r){return t=qn(7,t,r,n),t.lanes=i,t}function sf(t,n,i){return t=qn(6,t,null,n),t.lanes=i,t}function Dm(t){var n=qn(18,null,null,0);return n.stateNode=t,n}function of(t,n,i){return n=qn(4,t.children!==null?t.children:[],t.key,n),n.lanes=i,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Um=new WeakMap;function hi(t,n){if(typeof t=="object"&&t!==null){var i=Um.get(t);return i!==void 0?i:(n={value:t,source:n,stack:te(n)},Um.set(t,n),n)}return{value:t,source:n,stack:te(n)}}var ls=[],cs=0,Bl=null,Eo=0,pi=[],mi=0,Da=null,Bi=1,Fi="";function la(t,n){ls[cs++]=Eo,ls[cs++]=Bl,Bl=t,Eo=n}function Lm(t,n,i){pi[mi++]=Bi,pi[mi++]=Fi,pi[mi++]=Da,Da=t;var r=Bi;t=Fi;var l=32-Pn(r)-1;r&=~(1<<l),i+=1;var u=32-Pn(n)+l;if(30<u){var _=l-l%5;u=(r&(1<<_)-1).toString(32),r>>=_,l-=_,Bi=1<<32-Pn(n)+l|i<<l|r,Fi=u+t}else Bi=1<<u|i<<l|r,Fi=t}function Fl(t){t.return!==null&&(la(t,1),Lm(t,1,0))}function lf(t){for(;t===Bl;)Bl=ls[--cs],ls[cs]=null,Eo=ls[--cs],ls[cs]=null;for(;t===Da;)Da=pi[--mi],pi[mi]=null,Fi=pi[--mi],pi[mi]=null,Bi=pi[--mi],pi[mi]=null}function Om(t,n){pi[mi++]=Bi,pi[mi++]=Fi,pi[mi++]=Da,Bi=n.id,Fi=n.overflow,Da=t}var Sn=null,qe=null,pe=!1,Ua=null,gi=!1,cf=Error(s(519));function La(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw bo(hi(n,t)),cf}function Pm(t){var n=t.stateNode,i=t.type,r=t.memoizedProps;switch(n[Tt]=t,n[Dt]=r,i){case"dialog":ve("cancel",n),ve("close",n);break;case"iframe":case"object":case"embed":ve("load",n);break;case"video":case"audio":for(i=0;i<qo.length;i++)ve(qo[i],n);break;case"source":ve("error",n);break;case"img":case"image":case"link":ve("error",n),ve("load",n);break;case"details":ve("toggle",n);break;case"input":ve("invalid",n),Yp(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":ve("invalid",n);break;case"textarea":ve("invalid",n),Zp(n,r.value,r.defaultValue,r.children)}i=r.children,typeof i!="string"&&typeof i!="number"&&typeof i!="bigint"||n.textContent===""+i||r.suppressHydrationWarning===!0||n_(n.textContent,i)?(r.popover!=null&&(ve("beforetoggle",n),ve("toggle",n)),r.onScroll!=null&&ve("scroll",n),r.onScrollEnd!=null&&ve("scrollend",n),r.onClick!=null&&(n.onclick=zi),n=!0):n=!1,n||La(t,!0)}function Hl(t){for(Sn=t.return;Sn;)switch(Sn.tag){case 5:case 31:case 13:gi=!1;return;case 27:case 3:gi=!0;return;default:Sn=Sn.return}}function us(t){if(t!==Sn)return!1;if(!pe)return Hl(t),pe=!0,!1;var n=t.tag,i;if((i=n!==3&&n!==27)&&((i=n===5)&&(i=t.type,i=!(i!=="form"&&i!=="button")||Fd(t.type,t.memoizedProps)),i=!i),i&&qe&&La(t),Hl(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));qe=S_(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));qe=S_(t)}else n===27?(n=qe,Za(t.type)?(t=Wd,Wd=null,qe=t):qe=n):qe=Sn?vi(t.stateNode.nextSibling):null;return!0}function Sr(){qe=Sn=null,pe=!1}function uf(){var t=Ua;return t!==null&&(Zn===null?Zn=t:Zn.push.apply(Zn,t),Ua=null),t}function bo(t){Ua===null?Ua=[t]:Ua.push(t)}var ff=oe(null),Mr=null,ca=null;function Oa(t,n,i){Ct(ff,n._currentValue),n._currentValue=i}function ua(t){t._currentValue=ff.current,Qt(ff)}function Gl(t,n,i){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===i)break;t=t.return}}function df(t,n,i,r){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var u=l.dependencies;if(u!==null){var _=l.child;u=u.firstContext;t:for(;u!==null;){var T=u;u=l;for(var I=0;I<n.length;I++)if(T.context===n[I]){u.lanes|=i,T=u.alternate,T!==null&&(T.lanes|=i),Gl(u.return,i,t),r||(_=null);break t}u=T.next}}else if(l.tag===18){if(_=l.return,_===null)throw Error(s(341));_.lanes|=i,u=_.alternate,u!==null&&(u.lanes|=i),Gl(_,i,t),_=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=i,_=l.alternate,_!==null&&(_.lanes|=i),Gl(l.return,i,t),_=l.child,_=_!==null?_.sibling:null):_=l.child;if(_!==null)_.return=l;else for(_=l;_!==null;){if(_===t){_=null;break}if(l=_.sibling,l!==null){l.return=_.return,_=l;break}_=_.return}l=_}}function Er(t,n,i,r){t=null;for(var l=n,u=!1;l!==null;){if(!u){if((l.flags&524288)!==0)u=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var _=l.alternate;if(_===null)throw Error(s(387));if(_=_.memoizedProps,_!==null){var T=l.type;ei(l.pendingProps.value,_.value)||(t!==null?t.push(T):t=[T])}}else if(l===C.current){if(_=l.alternate,_===null)throw Error(s(387));_.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Ps):t=[Ps])}l=l.return}return t!==null&&df(n,t,i,r),n.flags|=262144,t!==null}function Vl(t){for(t=t.firstContext;t!==null;){if(!ei(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function br(t){Mr=t,ca=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Rn(t){return Im(Mr,t)}function kl(t,n){return Mr===null&&br(t),Im(t,n)}function Im(t,n){var i=n._currentValue;if(n={context:n,memoizedValue:i,next:null},ca===null){if(t===null)throw Error(s(308));ca=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else ca=ca.next=n;return i}var tS=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(i,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(i){return i()})}},eS=o.unstable_scheduleCallback,nS=o.unstable_NormalPriority,on={$$typeof:ut,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function hf(){return{controller:new tS,data:new Map,refCount:0}}function To(t){t.refCount--,t.refCount===0&&eS(nS,function(){t.controller.abort()})}function zm(t,n){if((t.pendingLanes&4194048)!==0){var i=t.transitionTypes;for(i===null&&(i=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];i.indexOf(r)===-1&&i.push(r)}}}var Ao=null;function iS(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Ro=null,pf=0,Tr=0,fs=null;function aS(t,n){if(Ro===null){var i=Ro=[];pf=0,Tr=Nd(),fs={status:"pending",value:void 0,then:function(r){i.push(r)}}}return pf++,n.then(Bm,Bm),n}function Bm(){if(--pf===0&&(Ao=null,Ro!==null)){fs!==null&&(fs.status="fulfilled");var t=Ro;Ro=null,Tr=0,fs=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function rS(t,n){var i=[],r={status:"pending",value:null,reason:null,then:function(l){i.push(l)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var l=0;l<i.length;l++)(0,i[l])(n)},function(l){for(r.status="rejected",r.reason=l,l=0;l<i.length;l++)(0,i[l])(void 0)}),r}var Fm=Rt.S;Rt.S=function(t,n){if(Dg=X(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&aS(t,n),Ao!==null)for(var i=ws;i!==null;)zm(i,Ao),i=i.next;if(i=t.types,i!==null){for(var r=ws;r!==null;)zm(r,i),r=r.next;if(Tr!==0){r=Ao,r===null&&(r=Ao=[]);for(var l=0;l<i.length;l++){var u=i[l];r.indexOf(u)===-1&&r.push(u)}}}Fm!==null&&Fm(t,n)};var Ar=oe(null);function mf(){var t=Ar.current;return t!==null?t:Xe.pooledCache}function Xl(t,n){n===null?Ct(Ar,Ar.current):Ct(Ar,n.pool)}function Hm(){var t=mf();return t===null?null:{parent:on._currentValue,pool:t}}var ds=Error(s(460)),gf=Error(s(474)),jl=Error(s(542)),ql={then:function(){}};function Gm(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Vm(t,n,i){switch(i=t[i],i===void 0?t.push(n):i!==n&&(n.then(zi,zi),n=i),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Xm(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(zi,zi);else{if(t=Xe,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var l=n;l.status="fulfilled",l.value=r}},function(r){if(n.status==="pending"){var l=n;l.status="rejected",l.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Xm(t),t}throw Cr=n,ds}}function Rr(t){try{var n=t._init;return n(t._payload)}catch(i){throw i!==null&&typeof i=="object"&&typeof i.then=="function"?(Cr=i,ds):i}}var Cr=null;function km(){if(Cr===null)throw Error(s(459));var t=Cr;return Cr=null,t}function Xm(t){if(t===ds||t===jl)throw Error(s(483))}var hs=null,Co=0;function Yl(t){var n=Co;return Co+=1,hs===null&&(hs=[]),Vm(hs,t,n)}function Pa(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function Wl(t,n){throw n.$$typeof===H?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function jm(t){function n(Y,G){if(t){var tt=Y.deletions;tt===null?(Y.deletions=[G],Y.flags|=16):tt.push(G)}}function i(Y,G){if(!t)return null;for(;G!==null;)n(Y,G),G=G.sibling;return null}function r(Y){for(var G=new Map;Y!==null;)Y.key===null?G.set(Y.index,Y):G.set(Y.key,Y),Y=Y.sibling;return G}function l(Y,G){return Y=oa(Y,G),Y.index=0,Y.sibling=null,Y}function u(Y,G,tt){return Y.index=tt,t?(tt=Y.alternate,tt!==null?(tt=tt.index,tt<G?(Y.flags|=2,G):tt):(Y.flags|=134217730,G)):(Y.flags|=1048576,G)}function _(Y){return t&&Y.alternate===null&&(Y.flags|=134217730),Y}function T(Y,G,tt,ht){return G===null||G.tag!==6?(G=sf(tt,Y.mode,ht),G.return=Y,G):(G=l(G,tt),G.return=Y,G)}function I(Y,G,tt,ht){var Ht=tt.type;return Ht===F?(Y=at(Y,G,tt.props.children,ht,tt.key),Pa(Y,tt),Y):G!==null&&(G.elementType===Ht||typeof Ht=="object"&&Ht!==null&&Ht.$$typeof===St&&Rr(Ht)===G.type)?(G=l(G,tt.props),Pa(G,tt),G.return=Y,G):(G=zl(tt.type,tt.key,tt.props,null,Y.mode,ht),Pa(G,tt),G.return=Y,G)}function W(Y,G,tt,ht){return G===null||G.tag!==4||G.stateNode.containerInfo!==tt.containerInfo||G.stateNode.implementation!==tt.implementation?(G=of(tt,Y.mode,ht),G.return=Y,G):(G=l(G,tt.children||[]),G.return=Y,G)}function at(Y,G,tt,ht,Ht){return G===null||G.tag!==7?(G=yr(tt,Y.mode,ht,Ht),G.return=Y,G):(G=l(G,tt),G.return=Y,G)}function pt(Y,G,tt){if(typeof G=="string"&&G!==""||typeof G=="number"||typeof G=="bigint")return G=sf(""+G,Y.mode,tt),G.return=Y,G;if(typeof G=="object"&&G!==null){switch(G.$$typeof){case R:return tt=zl(G.type,G.key,G.props,null,Y.mode,tt),Pa(tt,G),tt.return=Y,tt;case w:return G=of(G,Y.mode,tt),G.return=Y,G;case St:return G=Rr(G),pt(Y,G,tt)}if(Nt(G)||dt(G))return G=yr(G,Y.mode,tt,null),G.return=Y,G;if(typeof G.then=="function")return pt(Y,Yl(G),tt);if(G.$$typeof===ut)return pt(Y,kl(Y,G),tt);Wl(Y,G)}return null}function q(Y,G,tt,ht){var Ht=G!==null?G.key:null;if(typeof tt=="string"&&tt!==""||typeof tt=="number"||typeof tt=="bigint")return Ht!==null?null:T(Y,G,""+tt,ht);if(typeof tt=="object"&&tt!==null){switch(tt.$$typeof){case R:return tt.key===Ht?I(Y,G,tt,ht):null;case w:return tt.key===Ht?W(Y,G,tt,ht):null;case St:return tt=Rr(tt),q(Y,G,tt,ht)}if(Nt(tt)||dt(tt))return Ht!==null?null:at(Y,G,tt,ht,null);if(typeof tt.then=="function")return q(Y,G,Yl(tt),ht);if(tt.$$typeof===ut)return q(Y,G,kl(Y,tt),ht);Wl(Y,tt)}return null}function et(Y,G,tt,ht,Ht){if(typeof ht=="string"&&ht!==""||typeof ht=="number"||typeof ht=="bigint")return Y=Y.get(tt)||null,T(G,Y,""+ht,Ht);if(typeof ht=="object"&&ht!==null){switch(ht.$$typeof){case R:return Y=Y.get(ht.key===null?tt:ht.key)||null,I(G,Y,ht,Ht);case w:return Y=Y.get(ht.key===null?tt:ht.key)||null,W(G,Y,ht,Ht);case St:return ht=Rr(ht),et(Y,G,tt,ht,Ht)}if(Nt(ht)||dt(ht))return Y=Y.get(tt)||null,at(G,Y,ht,Ht,null);if(typeof ht.then=="function")return et(Y,G,tt,Yl(ht),Ht);if(ht.$$typeof===ut)return et(Y,G,tt,kl(G,ht),Ht);Wl(G,ht)}return null}function wt(Y,G,tt,ht){for(var Ht=null,Me=null,Zt=G,ee=G=0,un=null;Zt!==null&&ee<tt.length;ee++){Zt.index>ee?(un=Zt,Zt=null):un=Zt.sibling;var Ce=q(Y,Zt,tt[ee],ht);if(Ce===null){Zt===null&&(Zt=un);break}t&&Zt&&Ce.alternate===null&&n(Y,Zt),G=u(Ce,G,ee),Me===null?Ht=Ce:Me.sibling=Ce,Me=Ce,Zt=un}if(ee===tt.length)return i(Y,Zt),pe&&la(Y,ee),Ht;if(Zt===null){for(;ee<tt.length;ee++)Zt=pt(Y,tt[ee],ht),Zt!==null&&(G=u(Zt,G,ee),Me===null?Ht=Zt:Me.sibling=Zt,Me=Zt);return pe&&la(Y,ee),Ht}for(Zt=r(Zt);ee<tt.length;ee++)un=et(Zt,Y,ee,tt[ee],ht),un!==null&&(t&&(Ce=un.alternate,Ce!==null&&Zt.delete(Ce.key===null?ee:Ce.key)),G=u(un,G,ee),Me===null?Ht=un:Me.sibling=un,Me=un);return t&&Zt.forEach(function(tr){return n(Y,tr)}),pe&&la(Y,ee),Ht}function Xt(Y,G,tt,ht){if(tt==null)throw Error(s(151));for(var Ht=null,Me=null,Zt=G,ee=G=0,un=null,Ce=tt.next();Zt!==null&&!Ce.done;ee++,Ce=tt.next()){Zt.index>ee?(un=Zt,Zt=null):un=Zt.sibling;var tr=q(Y,Zt,Ce.value,ht);if(tr===null){Zt===null&&(Zt=un);break}t&&Zt&&tr.alternate===null&&n(Y,Zt),G=u(tr,G,ee),Me===null?Ht=tr:Me.sibling=tr,Me=tr,Zt=un}if(Ce.done)return i(Y,Zt),pe&&la(Y,ee),Ht;if(Zt===null){for(;!Ce.done;ee++,Ce=tt.next())Ce=pt(Y,Ce.value,ht),Ce!==null&&(G=u(Ce,G,ee),Me===null?Ht=Ce:Me.sibling=Ce,Me=Ce);return pe&&la(Y,ee),Ht}for(Zt=r(Zt);!Ce.done;ee++,Ce=tt.next())Ce=et(Zt,Y,ee,Ce.value,ht),Ce!==null&&(t&&(un=Ce.alternate,un!==null&&Zt.delete(un.key===null?ee:un.key)),G=u(Ce,G,ee),Me===null?Ht=Ce:Me.sibling=Ce,Me=Ce);return t&&Zt.forEach(function(FM){return n(Y,FM)}),pe&&la(Y,ee),Ht}function fe(Y,G,tt,ht){if(typeof tt=="object"&&tt!==null&&tt.type===F&&tt.key===null&&tt.props.ref===void 0&&(tt=tt.props.children),typeof tt=="object"&&tt!==null){switch(tt.$$typeof){case R:t:{for(var Ht=tt.key;G!==null;){if(G.key===Ht){if(Ht=tt.type,Ht===F){if(G.tag===7){i(Y,G.sibling),ht=l(G,tt.props.children),Pa(ht,tt),ht.return=Y,Y=ht;break t}}else if(G.elementType===Ht||typeof Ht=="object"&&Ht!==null&&Ht.$$typeof===St&&Rr(Ht)===G.type){i(Y,G.sibling),ht=l(G,tt.props),Pa(ht,tt),ht.return=Y,Y=ht;break t}i(Y,G);break}else n(Y,G);G=G.sibling}tt.type===F?(ht=yr(tt.props.children,Y.mode,ht,tt.key),Pa(ht,tt),ht.return=Y,Y=ht):(ht=zl(tt.type,tt.key,tt.props,null,Y.mode,ht),Pa(ht,tt),ht.return=Y,Y=ht)}return _(Y);case w:t:{for(Ht=tt.key;G!==null;){if(G.key===Ht)if(G.tag===4&&G.stateNode.containerInfo===tt.containerInfo&&G.stateNode.implementation===tt.implementation){i(Y,G.sibling),ht=l(G,tt.children||[]),ht.return=Y,Y=ht;break t}else{i(Y,G);break}else n(Y,G);G=G.sibling}ht=of(tt,Y.mode,ht),ht.return=Y,Y=ht}return _(Y);case St:return tt=Rr(tt),fe(Y,G,tt,ht)}if(Nt(tt))return wt(Y,G,tt,ht);if(dt(tt)){if(Ht=dt(tt),typeof Ht!="function")throw Error(s(150));return tt=Ht.call(tt),Xt(Y,G,tt,ht)}if(typeof tt.then=="function")return fe(Y,G,Yl(tt),ht);if(tt.$$typeof===ut)return fe(Y,G,kl(Y,tt),ht);Wl(Y,tt)}return typeof tt=="string"&&tt!==""||typeof tt=="number"||typeof tt=="bigint"?(tt=""+tt,G!==null&&G.tag===6?(i(Y,G.sibling),ht=l(G,tt),ht.return=Y,Y=ht):(i(Y,G),ht=sf(tt,Y.mode,ht),ht.return=Y,Y=ht),_(Y)):i(Y,G)}return function(Y,G,tt,ht){try{Co=0;var Ht=fe(Y,G,tt,ht);return hs=null,Ht}catch(Zt){if(Zt===ds||Zt===jl)throw Zt;var Me=qn(29,Zt,null,Y.mode);return Me.lanes=ht,Me.return=Y,Me}finally{}}}var wr=jm(!0),qm=jm(!1),Ia=!1;function _f(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function vf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function za(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ba(t,n,i){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Ue&2)!==0){var l=r.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),r.pending=n,n=Il(t),wm(t,null,i),n}return Pl(t,r,n,i),Il(t)}function wo(t,n,i){if(n=n.updateQueue,n!==null&&(n=n.shared,(i&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,i|=r,n.lanes=i,N(t,i)}}function xf(t,n){var i=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,i===r)){var l=null,u=null;if(i=i.firstBaseUpdate,i!==null){do{var _={lane:i.lane,tag:i.tag,payload:i.payload,callback:null,next:null};u===null?l=u=_:u=u.next=_,i=i.next}while(i!==null);u===null?l=u=n:u=u.next=n}else l=u=n;i={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:u,shared:r.shared,callbacks:r.callbacks},t.updateQueue=i;return}t=i.lastBaseUpdate,t===null?i.firstBaseUpdate=n:t.next=n,i.lastBaseUpdate=n}var yf=!1;function No(){if(yf){var t=fs;if(t!==null)throw t}}function Do(t,n,i,r){yf=!1;var l=t.updateQueue;Ia=!1;var u=l.firstBaseUpdate,_=l.lastBaseUpdate,T=l.shared.pending;if(T!==null){l.shared.pending=null;var I=T,W=I.next;I.next=null,_===null?u=W:_.next=W,_=I;var at=t.alternate;at!==null&&(at=at.updateQueue,T=at.lastBaseUpdate,T!==_&&(T===null?at.firstBaseUpdate=W:T.next=W,at.lastBaseUpdate=I))}if(u!==null){var pt=l.baseState;_=0,at=W=I=null,T=u;do{var q=T.lane&-536870913,et=q!==T.lane;if(et?(Se&q)===q:(r&q)===q){q!==0&&q===Tr&&(yf=!0),at!==null&&(at=at.next={lane:0,tag:T.tag,payload:T.payload,callback:null,next:null});t:{var wt=t,Xt=T;q=n;var fe=i;switch(Xt.tag){case 1:if(wt=Xt.payload,typeof wt=="function"){pt=wt.call(fe,pt,q);break t}pt=wt;break t;case 3:wt.flags=wt.flags&-65537|128;case 0:if(wt=Xt.payload,q=typeof wt=="function"?wt.call(fe,pt,q):wt,q==null)break t;pt=P({},pt,q);break t;case 2:Ia=!0}}q=T.callback,q!==null&&(t.flags|=64,et&&(t.flags|=8192),et=l.callbacks,et===null?l.callbacks=[q]:et.push(q))}else et={lane:q,tag:T.tag,payload:T.payload,callback:T.callback,next:null},at===null?(W=at=et,I=pt):at=at.next=et,_|=q;if(T=T.next,T===null){if(T=l.shared.pending,T===null)break;et=T,T=et.next,et.next=null,l.lastBaseUpdate=et,l.shared.pending=null}}while(!0);at===null&&(I=pt),l.baseState=I,l.firstBaseUpdate=W,l.lastBaseUpdate=at,u===null&&(l.shared.lanes=0),ja|=_,t.lanes=_,t.memoizedState=pt}}function Ym(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function Wm(t,n){var i=t.callbacks;if(i!==null)for(t.callbacks=null,t=0;t<i.length;t++)Ym(i[t],n)}var Fa=oe(null),Zl=oe(0);function Zm(t,n){t=ma,Ct(Zl,t),Ct(Fa,n),ma=t|n.baseLanes}function Sf(){Ct(Zl,ma),Ct(Fa,Fa.current)}function Mf(){ma=Zl.current,Qt(Fa),Qt(Zl)}var Cn=oe(null),zn=null;function Ha(t){var n=t.alternate;Ct(wn,wn.current&1),Ct(Cn,t),zn===null&&(n===null||Fa.current!==null||n.memoizedState!==null)&&(zn=t)}function Ef(t){Ct(wn,wn.current),Ct(Cn,t),zn===null&&(zn=t)}function Km(t){t.tag===22?(Ct(wn,wn.current),Ct(Cn,t),zn===null&&(zn=t)):Ga()}function Ga(){Ct(wn,wn.current),Ct(Cn,Cn.current)}function ni(t){Qt(Cn),zn===t&&(zn=null),Qt(wn)}var wn=oe(0);function Uo(t,n){Ct(Cn,Cn.current),Ct(wn,n)}function bf(t){Qt(wn),Qt(Cn),zn===t&&(zn=null)}function Kl(t){for(var n=t;n!==null;){if(n.tag===13){var i=n.memoizedState;if(i!==null&&(i=i.dehydrated,i===null||qd(i)||Yd(i)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var fa=0,ue=null,He=null,ln=null,Ql=!1,ps=!1,Nr=!1,Jl=0,Lo=0,ms=null,sS=0;function en(){throw Error(s(321))}function Tf(t,n){if(n===null)return!1;for(var i=0;i<n.length&&i<t.length;i++)if(!ei(t[i],n[i]))return!1;return!0}function Af(t,n,i,r,l,u){return fa=u,ue=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Rt.H=t===null||t.memoizedState===null?L0:O0,Nr=!1,u=i(r,l),Nr=!1,ps&&(u=Jm(n,i,r,l)),Qm(t),u}function Qm(t){Rt.H=rc;var n=He!==null&&He.next!==null;if(fa=0,ln=He=ue=null,Ql=!1,Lo=0,ms=null,n)throw Error(s(300));t===null||cn||(t=t.dependencies,t!==null&&Vl(t)&&(cn=!0))}function Jm(t,n,i,r){ue=t;var l=0;do{if(ps&&(ms=null),Lo=0,ps=!1,25<=l)throw Error(s(301));if(l+=1,ln=He=null,t.updateQueue!=null){var u=t.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}Rt.H=pS,u=n(i,r)}while(ps);return u}function oS(){var t=Rt.H,n=t.useState()[0];return n=typeof n.then=="function"?Oo(n):n,t=t.useState()[0],(He!==null?He.memoizedState:null)!==t&&(ue.flags|=1024),n}function Rf(){var t=Jl!==0;return Jl=0,t}function Cf(t,n,i){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~i}function wf(t){if(Ql){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}Ql=!1}fa=0,ln=He=ue=null,ps=!1,Lo=Jl=0,ms=null}function Gn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ln===null?ue.memoizedState=ln=t:ln=ln.next=t,ln}function rn(){if(He===null){var t=ue.alternate;t=t!==null?t.memoizedState:null}else t=He.next;var n=ln===null?ue.memoizedState:ln.next;if(n!==null)ln=n,He=t;else{if(t===null)throw ue.alternate===null?Error(s(467)):Error(s(310));He=t,t={memoizedState:He.memoizedState,baseState:He.baseState,baseQueue:He.baseQueue,queue:He.queue,next:null},ln===null?ue.memoizedState=ln=t:ln=ln.next=t}return ln}function $l(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Oo(t){var n=Lo;return Lo+=1,ms===null&&(ms=[]),t=Vm(ms,t,n),n=ue,(ln===null?n.memoizedState:ln.next)===null&&(n=n.alternate,Rt.H=n===null||n.memoizedState===null?L0:O0),t}function tc(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Oo(t);if(t.$$typeof===Z)return;if(t.$$typeof===ut)return Rn(t)}throw Error(s(438,String(t)))}function Nf(t){var n=null,i=ue.updateQueue;if(i!==null&&(n=i.memoCache),n==null){var r=ue.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(l){return l.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),i===null&&(i=$l(),ue.updateQueue=i),i.memoCache=n,i=n.data[n.index],i===void 0)for(i=n.data[n.index]=Array(t),r=0;r<t;r++)i[r]=be;return n.index++,i}function da(t,n){return typeof n=="function"?n(t):n}function ec(t){var n=rn();return Df(n,He,t)}function Df(t,n,i){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=i;var l=t.baseQueue,u=r.pending;if(u!==null){if(l!==null){var _=l.next;l.next=u.next,u.next=_}n.baseQueue=l=u,r.pending=null}if(u=t.baseState,l===null)t.memoizedState=u;else{n=l.next;var T=_=null,I=null,W=n,at=!1;do{var pt=W.lane&-536870913;if(pt!==W.lane?(Se&pt)===pt:(fa&pt)===pt){var q=W.revertLane;if(q===0)I!==null&&(I=I.next={lane:0,revertLane:0,gesture:null,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null}),pt===Tr&&(at=!0);else if((fa&q)===q){W=W.next,q===Tr&&(at=!0);continue}else pt={lane:0,revertLane:W.revertLane,gesture:null,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null},I===null?(T=I=pt,_=u):I=I.next=pt,ue.lanes|=q,ja|=q;pt=W.action,Nr&&i(u,pt),u=W.hasEagerState?W.eagerState:i(u,pt)}else q={lane:pt,revertLane:W.revertLane,gesture:W.gesture,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null},I===null?(T=I=q,_=u):I=I.next=q,ue.lanes|=pt,ja|=pt;W=W.next}while(W!==null&&W!==n);if(I===null?_=u:I.next=T,!ei(u,t.memoizedState)&&(cn=!0,at&&(i=fs,i!==null)))throw i;t.memoizedState=u,t.baseState=_,t.baseQueue=I,r.lastRenderedState=u}return l===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function Uf(t){var n=rn(),i=n.queue;if(i===null)throw Error(s(311));i.lastRenderedReducer=t;var r=i.dispatch,l=i.pending,u=n.memoizedState;if(l!==null){i.pending=null;var _=l=l.next;do u=t(u,_.action),_=_.next;while(_!==l);ei(u,n.memoizedState)||(cn=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),i.lastRenderedState=u}return[u,r]}function $m(t,n,i){var r=ue,l=rn(),u=pe;if(u){if(i===void 0)throw Error(s(407));i=i()}else i=n();var _=!ei((He||l).memoizedState,i);if(_&&(l.memoizedState=i,cn=!0),l=l.queue,Pf(n0.bind(null,r,l,t),[t]),t=l.getSnapshot!==n||_||ln!==null&&(ln.memoizedState.tag&1)!==0,gs(t?9:8,{destroy:void 0},e0.bind(null,r,l,i,n),null),t){if(r.flags|=2048,Xe===null)throw Error(s(349));u||(fa&127)!==0||t0(r,n,i)}return i}function t0(t,n,i){t.flags|=16384,t={getSnapshot:n,value:i},n=ue.updateQueue,n===null?(n=$l(),ue.updateQueue=n,n.stores=[t]):(i=n.stores,i===null?n.stores=[t]:i.push(t))}function e0(t,n,i,r){n.value=i,n.getSnapshot=r,i0(n)&&a0(t)}function n0(t,n,i){return i(function(){i0(n)&&a0(t)})}function i0(t){var n=t.getSnapshot;t=t.value;try{var i=n();return!ei(t,i)}catch{return!0}}function a0(t){var n=xr(t,2);n!==null&&Kn(n,t,2)}function Lf(t){var n=Gn();if(typeof t=="function"){var i=t;if(t=i(),Nr){xn(!0);try{i()}finally{xn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:da,lastRenderedState:t},n}function r0(t,n,i,r){return t.baseState=i,Df(t,He,typeof r=="function"?r:da)}function lS(t,n,i,r,l){if(ac(t))throw Error(s(485));if(t=n.action,t!==null){var u={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(_){u.listeners.push(_)}};Rt.T!==null?i(!0):u.isTransition=!1,r(u),i=n.pending,i===null?(u.next=n.pending=u,s0(n,u)):(u.next=i.next,n.pending=i.next=u)}}function s0(t,n){var i=n.action,r=n.payload,l=t.state;if(n.isTransition){var u=Rt.T,_={};_.types=u!==null?u.types:null,Rt.T=_;try{var T=i(l,r),I=Rt.S;I!==null&&I(_,T),o0(t,n,T)}catch(W){Of(t,n,W)}finally{u!==null&&_.types!==null&&(u.types=_.types),Rt.T=u}}else try{u=i(l,r),o0(t,n,u)}catch(W){Of(t,n,W)}}function o0(t,n,i){i!==null&&typeof i=="object"&&typeof i.then=="function"?i.then(function(r){l0(t,n,r)},function(r){return Of(t,n,r)}):l0(t,n,i)}function l0(t,n,i){n.status="fulfilled",n.value=i,c0(n),t.state=i,n=t.pending,n!==null&&(i=n.next,i===n?t.pending=null:(i=i.next,n.next=i,s0(t,i)))}function Of(t,n,i){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=i,c0(n),n=n.next;while(n!==r)}t.action=null}function c0(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function u0(t,n){return n}function f0(t,n){if(pe){var i=Xe.formState;if(i!==null){t:{var r=ue;if(pe){if(qe){e:{for(var l=qe,u=gi;l.nodeType!==8;){if(!u){l=null;break e}if(l=vi(l.nextSibling),l===null){l=null;break e}}u=l.data,l=u==="F!"||u==="F"?l:null}if(l){qe=vi(l.nextSibling),r=l.data==="F!";break t}}La(r)}r=!1}r&&(n=i[0])}}return i=Gn(),i.memoizedState=i.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:u0,lastRenderedState:n},i.queue=r,i=N0.bind(null,ue,r),r.dispatch=i,r=Lf(!1),u=Hf.bind(null,ue,!1,r.queue),r=Gn(),l={state:n,dispatch:null,action:t,pending:null},r.queue=l,i=lS.bind(null,ue,l,u,i),l.dispatch=i,r.memoizedState=t,[n,i,!1]}function d0(t){var n=rn();return h0(n,He,t)}function h0(t,n,i){if(n=Df(t,n,u0)[0],t=ec(da)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=Oo(n)}catch(_){throw _===ds?jl:_}else r=n;n=rn();var l=n.queue,u=l.dispatch;return i!==n.memoizedState&&(ue.flags|=2048,gs(9,{destroy:void 0},cS.bind(null,l,i),null)),[r,u,t]}function cS(t,n){t.action=n}function p0(t){var n=rn(),i=He;if(i!==null)return h0(n,i,t);rn(),n=n.memoizedState,i=rn();var r=i.queue.dispatch;return i.memoizedState=t,[n,r,!1]}function gs(t,n,i,r){return t={tag:t,create:i,deps:r,inst:n,next:null},n=ue.updateQueue,n===null&&(n=$l(),ue.updateQueue=n),i=n.lastEffect,i===null?n.lastEffect=t.next=t:(r=i.next,i.next=t,t.next=r,n.lastEffect=t),t}function m0(){return rn().memoizedState}function nc(t,n,i,r){var l=Gn();ue.flags|=t,l.memoizedState=gs(1|n,{destroy:void 0},i,r===void 0?null:r)}function ic(t,n,i,r){var l=rn();r=r===void 0?null:r;var u=l.memoizedState.inst;He!==null&&r!==null&&Tf(r,He.memoizedState.deps)?l.memoizedState=gs(n,u,i,r):(ue.flags|=t,l.memoizedState=gs(1|n,u,i,r))}function g0(t,n){nc(8390656,8,t,n)}function Pf(t,n){ic(2048,8,t,n)}function uS(t){ue.flags|=4;var n=ue.updateQueue;if(n===null)n=$l(),ue.updateQueue=n,n.events=[t];else{var i=n.events;i===null?n.events=[t]:i.push(t)}}function _0(t){var n=rn().memoizedState;return uS({ref:n,nextImpl:t}),function(){if((Ue&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function v0(t,n){return ic(4,2,t,n)}function x0(t,n){return ic(4,4,t,n)}function y0(t,n){if(typeof n=="function"){t=t();var i=n(t);return function(){typeof i=="function"?i():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function S0(t,n,i){i=i!=null?i.concat([t]):null,ic(4,4,y0.bind(null,n,t),i)}function If(){}function M0(t,n){var i=rn();n=n===void 0?null:n;var r=i.memoizedState;return n!==null&&Tf(n,r[1])?r[0]:(i.memoizedState=[t,n],t)}function E0(t,n){var i=rn();n=n===void 0?null:n;var r=i.memoizedState;if(n!==null&&Tf(n,r[1]))return r[0];if(r=t(),Nr){xn(!0);try{t()}finally{xn(!1)}}return i.memoizedState=[r,n],r}function zf(t,n,i){return i===void 0||(fa&1073741824)!==0&&(Se&261930)===0?t.memoizedState=n:(t.memoizedState=i,t=Lg(),ue.lanes|=t,ja|=t,i)}function b0(t,n,i,r){return ei(i,n)?i:Fa.current!==null?(t=zf(t,i,r),ei(t,n)||(cn=!0),t):(fa&106)===0||(fa&1073741824)!==0&&(Se&261930)===0?(cn=!0,t.memoizedState=i):(t=Lg(),ue.lanes|=t,ja|=t,n)}function T0(t,n,i,r,l){var u=zt.p;zt.p=u!==0&&8>u?u:8;var _=Rt.T,T={};T.types=_!==null?_.types:null,Rt.T=T,Hf(t,!1,n,i);try{var I=l(),W=Rt.S;if(W!==null&&W(T,I),I!==null&&typeof I=="object"&&typeof I.then=="function"){var at=rS(I,r);Po(t,n,at,si(t))}else Po(t,n,r,si(t))}catch(pt){Po(t,n,{then:function(){},status:"rejected",reason:pt},si())}finally{zt.p=u,_!==null&&T.types!==null&&(_.types=T.types),Rt.T=_}}function fS(){}function Bf(t,n,i,r){if(t.tag!==5)throw Error(s(476));var l=A0(t).queue;T0(t,l,n,se,i===null?fS:function(){return R0(t),i(r)})}function A0(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:se,baseState:se,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:da,lastRenderedState:se},next:null};var i={};return n.next={memoizedState:i,baseState:i,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:da,lastRenderedState:i},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function R0(t){var n=A0(t);n.next===null&&(n=t.alternate.memoizedState),Po(t,n.next.queue,{},si())}function Ff(){return Rn(Ps)}function C0(){return rn().memoizedState}function w0(){return rn().memoizedState}function dS(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var i=si();t=za(i);var r=Ba(n,t,i);r!==null&&(Kn(r,n,i),wo(r,n,i)),n={cache:hf()},t.payload=n;return}n=n.return}}function hS(t,n,i){var r=si();i={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},ac(t)?D0(n,i):(i=af(t,n,i,r),i!==null&&(Kn(i,t,r),U0(i,n,r)))}function N0(t,n,i){var r=si();Po(t,n,i,r)}function Po(t,n,i,r){var l={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null};if(ac(t))D0(n,l);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var _=n.lastRenderedState,T=u(_,i);if(l.hasEagerState=!0,l.eagerState=T,ei(T,_))return Pl(t,n,l,0),Xe===null&&Ol(),!1}catch{}finally{}if(i=af(t,n,l,r),i!==null)return Kn(i,t,r),U0(i,n,r),!0}return!1}function Hf(t,n,i,r){if(r={lane:2,revertLane:Nd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},ac(t)){if(n)throw Error(s(479))}else n=af(t,i,r,2),n!==null&&Kn(n,t,2)}function ac(t){var n=t.alternate;return t===ue||n!==null&&n===ue}function D0(t,n){ps=Ql=!0;var i=t.pending;i===null?n.next=n:(n.next=i.next,i.next=n),t.pending=n}function U0(t,n,i){if((i&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,i|=r,n.lanes=i,N(t,i)}}var rc={readContext:Rn,use:tc,useCallback:en,useContext:en,useEffect:en,useImperativeHandle:en,useLayoutEffect:en,useInsertionEffect:en,useMemo:en,useReducer:en,useRef:en,useState:en,useDebugValue:en,useDeferredValue:en,useTransition:en,useSyncExternalStore:en,useId:en,useHostTransitionStatus:en,useFormState:en,useActionState:en,useOptimistic:en,useMemoCache:en,useCacheRefresh:en,useEffectEvent:en},L0={readContext:Rn,use:tc,useCallback:function(t,n){return Gn().memoizedState=[t,n===void 0?null:n],t},useContext:Rn,useEffect:g0,useImperativeHandle:function(t,n,i){i=i!=null?i.concat([t]):null,nc(4194308,4,y0.bind(null,n,t),i)},useLayoutEffect:function(t,n){return nc(4194308,4,t,n)},useInsertionEffect:function(t,n){nc(4,2,t,n)},useMemo:function(t,n){var i=Gn();n=n===void 0?null:n;var r=t();if(Nr){xn(!0);try{t()}finally{xn(!1)}}return i.memoizedState=[r,n],r},useReducer:function(t,n,i){var r=Gn();if(i!==void 0){var l=i(n);if(Nr){xn(!0);try{i(n)}finally{xn(!1)}}}else l=n;return r.memoizedState=r.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},r.queue=t,t=t.dispatch=hS.bind(null,ue,t),[r.memoizedState,t]},useRef:function(t){var n=Gn();return t={current:t},n.memoizedState=t},useState:function(t){t=Lf(t);var n=t.queue,i=N0.bind(null,ue,n);return n.dispatch=i,[t.memoizedState,i]},useDebugValue:If,useDeferredValue:function(t,n){var i=Gn();return zf(i,t,n)},useTransition:function(){var t=Lf(!1);return t=T0.bind(null,ue,t.queue,!0,!1),Gn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,i){var r=ue,l=Gn();if(pe){if(i===void 0)throw Error(s(407));i=i()}else{if(i=n(),Xe===null)throw Error(s(349));(Se&127)!==0||t0(r,n,i)}l.memoizedState=i;var u={value:i,getSnapshot:n};return l.queue=u,g0(n0.bind(null,r,u,t),[t]),r.flags|=2048,gs(9,{destroy:void 0},e0.bind(null,r,u,i,n),null),i},useId:function(){var t=Gn(),n=Xe.identifierPrefix;if(pe){var i=Fi,r=Bi;i=(r&~(1<<32-Pn(r)-1)).toString(32)+i,n="_"+n+"R_"+i,i=Jl++,0<i&&(n+="H"+i.toString(32)),n+="_"}else i=sS++,n="_"+n+"r_"+i.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Ff,useFormState:f0,useActionState:f0,useOptimistic:function(t){var n=Gn();n.memoizedState=n.baseState=t;var i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=i,n=Hf.bind(null,ue,!0,i),i.dispatch=n,[t,n]},useMemoCache:Nf,useCacheRefresh:function(){return Gn().memoizedState=dS.bind(null,ue)},useEffectEvent:function(t){var n=Gn(),i={impl:t};return n.memoizedState=i,function(){if((Ue&2)!==0)throw Error(s(440));return i.impl.apply(void 0,arguments)}}},O0={readContext:Rn,use:tc,useCallback:M0,useContext:Rn,useEffect:Pf,useImperativeHandle:S0,useInsertionEffect:v0,useLayoutEffect:x0,useMemo:E0,useReducer:ec,useRef:m0,useState:function(){return ec(da)},useDebugValue:If,useDeferredValue:function(t,n){var i=rn();return b0(i,He.memoizedState,t,n)},useTransition:function(){var t=ec(da)[0],n=rn().memoizedState;return[typeof t=="boolean"?t:Oo(t),n]},useSyncExternalStore:$m,useId:C0,useHostTransitionStatus:Ff,useFormState:d0,useActionState:d0,useOptimistic:function(t,n){var i=rn();return r0(i,He,t,n)},useMemoCache:Nf,useCacheRefresh:w0,useEffectEvent:_0},pS={readContext:Rn,use:tc,useCallback:M0,useContext:Rn,useEffect:Pf,useImperativeHandle:S0,useInsertionEffect:v0,useLayoutEffect:x0,useMemo:E0,useReducer:Uf,useRef:m0,useState:function(){return Uf(da)},useDebugValue:If,useDeferredValue:function(t,n){var i=rn();return He===null?zf(i,t,n):b0(i,He.memoizedState,t,n)},useTransition:function(){var t=Uf(da)[0],n=rn().memoizedState;return[typeof t=="boolean"?t:Oo(t),n]},useSyncExternalStore:$m,useId:C0,useHostTransitionStatus:Ff,useFormState:p0,useActionState:p0,useOptimistic:function(t,n){var i=rn();return He!==null?r0(i,He,t,n):(i.baseState=t,[t,i.queue.dispatch])},useMemoCache:Nf,useCacheRefresh:w0,useEffectEvent:_0};function Gf(t,n,i,r){n=t.memoizedState,i=i(r,n),i=i==null?n:P({},n,i),t.memoizedState=i,t.lanes===0&&(t.updateQueue.baseState=i)}var Vf={enqueueSetState:function(t,n,i){t=t._reactInternals;var r=si(),l=za(r);l.payload=n,i!=null&&(l.callback=i),n=Ba(t,l,r),n!==null&&(Kn(n,t,r),wo(n,t,r))},enqueueReplaceState:function(t,n,i){t=t._reactInternals;var r=si(),l=za(r);l.tag=1,l.payload=n,i!=null&&(l.callback=i),n=Ba(t,l,r),n!==null&&(Kn(n,t,r),wo(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var i=si(),r=za(i);r.tag=2,n!=null&&(r.callback=n),n=Ba(t,r,i),n!==null&&(Kn(n,t,i),wo(n,t,i))}};function P0(t,n,i,r,l,u,_){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,u,_):n.prototype&&n.prototype.isPureReactComponent?!So(i,r)||!So(l,u):!0}function I0(t,n,i,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(i,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(i,r),n.state!==t&&Vf.enqueueReplaceState(n,n.state,null)}function Dr(t,n){var i=n;if("ref"in n){i={};for(var r in n)r!=="ref"&&(i[r]=n[r])}if(t=t.defaultProps){i===n&&(i=P({},i));for(var l in t)i[l]===void 0&&(i[l]=t[l])}return i}function z0(t){Ll(t)}function B0(t){console.error(t)}function F0(t){Ll(t)}function sc(t,n){try{var i=t.onUncaughtError;i(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function H0(t,n,i){try{var r=t.onCaughtError;r(i.value,{componentStack:i.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function kf(t,n,i){return i=za(i),i.tag=3,i.payload={element:null},i.callback=function(){sc(t,n)},i}function G0(t){return t=za(t),t.tag=3,t}function V0(t,n,i,r){var l=i.type.getDerivedStateFromError;if(typeof l=="function"){var u=r.value;t.payload=function(){return l(u)},t.callback=function(){H0(n,i,r)}}var _=i.stateNode;_!==null&&typeof _.componentDidCatch=="function"&&(t.callback=function(){H0(n,i,r),typeof l!="function"&&(qa===null?qa=new Set([this]):qa.add(this));var T=r.stack;this.componentDidCatch(r.value,{componentStack:T!==null?T:""})})}function mS(t,n,i,r,l){if(i.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=i.alternate,n!==null&&Er(n,i,l,!0),i=Cn.current,i!==null){switch(i.tag){case 31:case 13:case 19:return zn===null?Rc():i.alternate===null&&nn===0&&(nn=3),i.flags&=-257,i.flags|=65536,i.lanes=l,r===ql?i.flags|=16384:(n=i.updateQueue,n===null?i.updateQueue=new Set([r]):n.add(r),Rd(t,r,l)),!1;case 22:return i.flags|=65536,r===ql?i.flags|=16384:(n=i.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},i.updateQueue=n):(i=n.retryQueue,i===null?n.retryQueue=new Set([r]):i.add(r)),Rd(t,r,l)),!1}throw Error(s(435,i.tag))}return Rd(t,r,l),Rc(),!1}if(pe)return n=Cn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=l,r!==cf&&(t=Error(s(422),{cause:r}),bo(hi(t,i)))):(r!==cf&&(n=Error(s(423),{cause:r}),bo(hi(n,i))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,r=hi(r,i),l=kf(t.stateNode,r,l),xf(t,l),nn!==4&&(nn=2)),!1;var u=Error(s(520),{cause:r});if(u=hi(u,i),ko===null?ko=[u]:ko.push(u),nn!==4&&(nn=2),n===null)return!0;r=hi(r,i),i=n;do{switch(i.tag){case 3:return i.flags|=65536,t=l&-l,i.lanes|=t,t=kf(i.stateNode,r,t),xf(i,t),!1;case 1:if(n=i.type,u=i.stateNode,(i.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(qa===null||!qa.has(u))))return i.flags|=65536,l&=-l,i.lanes|=l,l=G0(l),V0(l,t,i,r),xf(i,l),!1;break;case 22:if(i.memoizedState!==null)return i.flags|=65536,!1}i=i.return}while(i!==null);return!1}var Xf=Error(s(461)),cn=!1;function mn(t,n,i,r){n.child=t===null?qm(n,null,i,r):wr(n,t.child,i,r)}function k0(t,n,i,r,l){i=i.render;var u=n.ref;if("ref"in r){var _={};for(var T in r)T!=="ref"&&(_[T]=r[T])}else _=r;return br(n),r=Af(t,n,i,_,u,l),T=Rf(),t!==null&&!cn?(Cf(t,n,l),ha(t,n,l)):(pe&&T&&Fl(n),n.flags|=1,mn(t,n,r,l),n.child)}function X0(t,n,i,r,l){if(t===null){var u=i.type;return typeof u=="function"&&!rf(u)&&u.defaultProps===void 0&&i.compare===null?(n.tag=15,n.type=u,j0(t,n,u,r,l)):(t=zl(i.type,null,r,n,n.mode,l),t.ref=n.ref,t.return=n,n.child=t)}if(u=t.child,!Jf(t,l)){var _=u.memoizedProps;if(i=i.compare,i=i!==null?i:So,i(_,r)&&t.ref===n.ref)return ha(t,n,l)}return n.flags|=1,t=oa(u,r),t.ref=n.ref,t.return=n,n.child=t}function j0(t,n,i,r,l){if(t!==null){var u=t.memoizedProps;if(So(u,r)&&t.ref===n.ref)if(cn=!1,n.pendingProps=r=u,Jf(t,l))(t.flags&131072)!==0&&(cn=!0);else return n.lanes=t.lanes,ha(t,n,l)}return jf(t,n,i,r,l)}function q0(t,n,i,r){var l=r.children,u=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(u=u!==null?u.baseLanes|i:i,t!==null){for(r=n.child=t.child,l=0;r!==null;)l=l|r.lanes|r.childLanes,r=r.sibling;r=l&~u}else r=0,n.child=null;return Y0(t,n,u,i,r)}if((i&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&Xl(n,u!==null?u.cachePool:null),u!==null?Zm(n,u):Sf(),Km(n);else return r=n.lanes=536870912,Y0(t,n,u!==null?u.baseLanes|i:i,i,r)}else u!==null?(Xl(n,u.cachePool),Zm(n,u),Ga(),n.memoizedState=null):(t!==null&&Xl(n,null),Sf(),Ga());return mn(t,n,l,i),n.child}function Io(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Y0(t,n,i,r,l){var u=mf();return u=u===null?null:{parent:on._currentValue,pool:u},n.memoizedState={baseLanes:i,cachePool:u},t!==null&&Xl(n,null),Sf(),Km(n),t!==null&&Er(t,n,r,!0),n.childLanes=l,null}function oc(t,n){return n=lc({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function W0(t,n,i){return wr(n,t.child,null,i),t=oc(n,n.pendingProps),t.flags|=2,ni(n),n.memoizedState=null,t}function gS(t,n,i){var r=n.pendingProps,l=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(pe){if(r.mode==="hidden")return t=oc(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Io(null,t);if(Ef(n),(t=qe)?(t=y_(t,gi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Da!==null?{id:Bi,overflow:Fi}:null,retryLane:536870912,hydrationErrors:null},i=Dm(t),i.return=n,n.child=i,Sn=n,qe=null)):t=null,t===null)throw La(n);return n.lanes=536870912,null}return oc(n,r)}var u=t.memoizedState;if(u!==null){var _=u.dehydrated;if(Ef(n),l)if(n.flags&256)n.flags&=-257,n=W0(t,n,i);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(cn||Er(t,n,i,!1),l=(i&t.childLanes)!==0,cn||l){if(Fa.current===null){if(r=Xe,r!==null&&(_=K(r,i),_!==0&&_!==u.retryLane))throw u.retryLane=_,xr(t,_),Kn(r,t,_),Xf;Rc()}n=W0(t,n,i)}else t=u.treeContext,qe=vi(_.nextSibling),Sn=n,pe=!0,Ua=null,gi=!1,t!==null&&Om(n,t),n=oc(n,r),n.flags|=134221824;return n}return t=oa(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function _s(t,n){var i=n.ref;if(i===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof i!="function"&&typeof i!="object")throw Error(s(284));(t===null||t.ref!==i)&&(n.flags|=4194816)}}function jf(t,n,i,r,l){return br(n),i=Af(t,n,i,r,void 0,l),r=Rf(),t!==null&&!cn?(Cf(t,n,l),ha(t,n,l)):(pe&&r&&Fl(n),n.flags|=1,mn(t,n,i,l),n.child)}function Z0(t,n,i,r,l,u){return br(n),n.updateQueue=null,i=Jm(n,r,i,l),Qm(t),r=Rf(),t!==null&&!cn?(Cf(t,n,u),ha(t,n,u)):(pe&&r&&Fl(n),n.flags|=1,mn(t,n,i,u),n.child)}function K0(t,n,i,r,l){if(br(n),n.stateNode===null){var u=os,_=i.contextType;typeof _=="object"&&_!==null&&(u=Rn(_)),u=new i(r,u),n.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=Vf,n.stateNode=u,u._reactInternals=n,u=n.stateNode,u.props=r,u.state=n.memoizedState,u.refs={},_f(n),_=i.contextType,u.context=typeof _=="object"&&_!==null?Rn(_):os,u.state=n.memoizedState,_=i.getDerivedStateFromProps,typeof _=="function"&&(Gf(n,i,_,r),u.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(_=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),_!==u.state&&Vf.enqueueReplaceState(u,u.state,null),Do(n,r,u,l),No(),u.state=n.memoizedState),typeof u.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){u=n.stateNode;var T=n.memoizedProps,I=Dr(i,T);u.props=I;var W=u.context,at=i.contextType;_=os,typeof at=="object"&&at!==null&&(_=Rn(at));var pt=i.getDerivedStateFromProps;at=typeof pt=="function"||typeof u.getSnapshotBeforeUpdate=="function",T=n.pendingProps!==T,at||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(T||W!==_)&&I0(n,u,r,_),Ia=!1;var q=n.memoizedState;u.state=q,Do(n,r,u,l),No(),W=n.memoizedState,T||q!==W||Ia?(typeof pt=="function"&&(Gf(n,i,pt,r),W=n.memoizedState),(I=Ia||P0(n,i,I,r,q,W,_))?(at||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(n.flags|=4194308)):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=W),u.props=r,u.state=W,u.context=_,r=I):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{u=n.stateNode,vf(t,n),_=n.memoizedProps,at=Dr(i,_),u.props=at,pt=n.pendingProps,q=u.context,W=i.contextType,I=os,typeof W=="object"&&W!==null&&(I=Rn(W)),T=i.getDerivedStateFromProps,(W=typeof T=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(_!==pt||q!==I)&&I0(n,u,r,I),Ia=!1,q=n.memoizedState,u.state=q,Do(n,r,u,l),No();var et=n.memoizedState;_!==pt||q!==et||Ia||t!==null&&t.dependencies!==null&&Vl(t.dependencies)?(typeof T=="function"&&(Gf(n,i,T,r),et=n.memoizedState),(at=Ia||P0(n,i,at,r,q,et,I)||t!==null&&t.dependencies!==null&&Vl(t.dependencies))?(W||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(r,et,I),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(r,et,I)),typeof u.componentDidUpdate=="function"&&(n.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof u.componentDidUpdate!="function"||_===t.memoizedProps&&q===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&q===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=et),u.props=r,u.state=et,u.context=I,r=at):(typeof u.componentDidUpdate!="function"||_===t.memoizedProps&&q===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&q===t.memoizedState||(n.flags|=1024),r=!1)}return u=r,_s(t,n),r=(n.flags&128)!==0,u||r?(u=n.stateNode,i=r&&typeof i.getDerivedStateFromError!="function"?null:u.render(),n.flags|=1,t!==null&&r?(n.child=wr(n,t.child,null,l),n.child=wr(n,null,i,l)):mn(t,n,i,l),n.memoizedState=u.state,t=n.child):t=ha(t,n,l),t}function Q0(t,n,i,r){return Sr(),n.flags|=256,mn(t,n,i,r),n.child}var qf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Yf(t){return{baseLanes:t,cachePool:Hm()}}function Wf(t,n,i){return t=t!==null?t.childLanes&~i:0,n&&(t|=ri),t}function J0(t,n,i){var r=n.pendingProps,l=!1,u=(n.flags&128)!==0,_;if((_=u)||(_=t!==null&&t.memoizedState===null?!1:(wn.current&2)!==0),_&&(l=!0,n.flags&=-129),_=(n.flags&32)!==0,n.flags&=-33,t===null){if(pe){if(l?Ha(n):Ga(),(t=qe)?(t=y_(t,gi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Da!==null?{id:Bi,overflow:Fi}:null,retryLane:536870912,hydrationErrors:null},i=Dm(t),i.return=n,n.child=i,Sn=n,qe=null)):t=null,t===null)throw La(n);return Yd(t)?n.lanes=32:n.lanes=536870912,null}return u=r.children,r=r.fallback,l?(Ga(),l=n.mode,u=lc({mode:"hidden",children:u},l),r=yr(r,l,i,null),u.return=n,r.return=n,u.sibling=r,n.child=u,r=n.child,r.memoizedState=Yf(i),r.childLanes=Wf(t,_,i),n.memoizedState=qf,Io(null,r)):(Ha(n),Zf(n,u))}var T=t.memoizedState;if(T!==null){var I=T.dehydrated;if(I!==null)return _S(t,n,u,_,r,I,T,i)}return l?(Ga(),l=r.fallback,u=n.mode,T=t.child,I=T.sibling,r=oa(T,{mode:"hidden",children:r.children}),r.subtreeFlags=T.subtreeFlags&1206910976,I!==null?l=oa(I,l):(l=yr(l,u,i,null),l.flags|=2),l.return=n,r.return=n,r.sibling=l,n.child=r,Io(null,r),r=n.child,l=t.child.memoizedState,l===null?l=Yf(i):(u=l.cachePool,u!==null?(T=on._currentValue,u=u.parent!==T?{parent:T,pool:T}:u):u=Hm(),l={baseLanes:l.baseLanes|i,cachePool:u}),r.memoizedState=l,r.childLanes=Wf(t,_,i),n.memoizedState=qf,Io(t.child,r)):(Ha(n),i=t.child,t=i.sibling,i=oa(i,{mode:"visible",children:r.children}),i.return=n,i.sibling=null,t!==null&&(_=n.deletions,_===null?(n.deletions=[t],n.flags|=16):_.push(t)),n.child=i,n.memoizedState=null,i)}function Zf(t,n){return n=lc({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function lc(t,n){return t=qn(22,t,null,n),t.lanes=0,t}function cc(t,n,i){return wr(n,t.child,null,i),t=Zf(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function _S(t,n,i,r,l,u,_,T){if(i)return n.flags&256?(Ha(n),n.flags&=-257,cc(t,n,T)):n.memoizedState!==null?(Ga(),n.child=t.child,n.flags|=128,null):(Ga(),u=l.fallback,_=n.mode,l=lc({mode:"visible",children:l.children},_),u=yr(u,_,T,null),u.flags|=2,l.return=n,u.return=n,l.sibling=u,n.child=l,wr(n,t.child,null,T),l=n.child,l.memoizedState=Yf(T),l.childLanes=Wf(t,r,T),n.memoizedState=qf,Io(null,l));if(Ha(n),Yd(u)){if(r=u.nextSibling&&u.nextSibling.dataset,r)var I=r.dgst;return r=I,r!==""&&(l=Error(s(419)),l.stack="",l.digest=r,bo({value:l,source:null,stack:null})),cc(t,n,T)}if(cn||Er(t,n,T,!1),r=(T&t.childLanes)!==0,cn||r){if(Fa.current!==null)return cc(t,n,T);if(r=Xe,r!==null&&(l=K(r,T),l!==0&&l!==_.retryLane))throw _.retryLane=l,xr(t,l),Kn(r,t,l),Xf;return qd(u)||Rc(),cc(t,n,T)}return qd(u)?(n.flags|=192,n.child=t.child,null):(t=_.treeContext,qe=vi(u.nextSibling),Sn=n,pe=!0,Ua=null,gi=!1,t!==null&&Om(n,t),n=Zf(n,l.children),n.flags|=134221824,n)}function $0(t,n,i){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),Gl(t.return,n,i)}function tg(t){for(var n=null;t!==null;){var i=t.alternate;i!==null&&Kl(i)===null&&(n=t),t=t.sibling}return n}function uc(t,n,i,r,l,u){var _=t.memoizedState;_===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:i,tailMode:l,treeForkCount:u}:(_.isBackwards=n,_.rendering=null,_.renderingStartTime=0,_.last=r,_.tail=i,_.tailMode=l,_.treeForkCount=u)}function Kf(t){var n=t.child;for(t.child=null;n!==null;){var i=n.sibling;n.sibling=t.child,t.child=n,n=i}}function Qf(t,n,i){var r=n.pendingProps,l=r.revealOrder,u=r.tail;r=r.children;var _=wn.current;if(n.flags&128)return Uo(n,_),null;var T=(_&2)!==0;if(T?(_=_&1|2,n.flags|=128):_&=1,Uo(n,_),l==="backwards"&&t!==null?(Kf(t),mn(t,n,r,i),Kf(t)):mn(t,n,r,i),r=pe?Eo:0,!T&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&$0(t,i,n);else if(t.tag===19)$0(t,i,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":i=tg(n.child),i===null?(l=n.child,n.child=null):(l=i.sibling,i.sibling=null,Kf(n)),uc(n,!0,l,null,u,r);break;case"unstable_legacy-backwards":for(i=null,l=n.child,n.child=null;l!==null;){if(t=l.alternate,t!==null&&Kl(t)===null){n.child=l;break}t=l.sibling,l.sibling=i,i=l,l=t}uc(n,!0,i,null,u,r);break;case"together":uc(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:i=tg(n.child),i===null?(l=n.child,n.child=null):(l=i.sibling,i.sibling=null),uc(n,!1,l,i,u,r)}return n.child}function eg(t,n,i){var r=n.pendingProps;return Oa(n,n.type,r.value),mn(t,n,r.children,i),n.child}function ha(t,n,i){if(t!==null&&(n.dependencies=t.dependencies),ja|=n.lanes,(i&n.childLanes)===0)if(t!==null){if(Er(t,n,i,!1),(i&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,i=oa(t,t.pendingProps),n.child=i,i.return=n;t.sibling!==null;)t=t.sibling,i=i.sibling=oa(t,t.pendingProps),i.return=n;i.sibling=null}return n.child}function Jf(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Vl(t)))}function vS(t,n,i){switch(n.tag){case 3:it(n,n.stateNode.containerInfo),Oa(n,on,t.memoizedState.cache),Sr();break;case 27:case 5:yt(n);break;case 4:it(n,n.stateNode.containerInfo);break;case 10:Oa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Ef(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return Ha(n),n.flags|=128,null;r=Er(t,n,i,!1);var l=n.child.childLanes;return r||(i&l)!==0?J0(t,n,i):(Ha(n),t=ha(t,n,i),t!==null?t.sibling:null)}Ha(n);break;case 19:if(n.flags&128)return Qf(t,n,i);if(l=(t.flags&128)!==0,r=(i&n.childLanes)!==0,r||(Er(t,n,i,!1),r=(i&n.childLanes)!==0),l){if(r)return Qf(t,n,i);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Uo(n,wn.current),r)break;return null;case 22:return n.lanes=0,q0(t,n,i,n.pendingProps);case 24:Oa(n,on,t.memoizedState.cache)}return ha(t,n,i)}function ng(t,n,i){if(t!==null)if(t.memoizedProps!==n.pendingProps)cn=!0;else{if(!Jf(t,i)&&(n.flags&128)===0)return cn=!1,vS(t,n,i);cn=(t.flags&131072)!==0}else cn=!1,pe&&(n.flags&1048576)!==0&&Lm(n,Eo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=Rr(n.elementType),n.type=t,typeof t=="function")rf(t)?(r=Dr(t,r),n.tag=1,n=K0(null,n,t,r,i)):(n.tag=0,n=jf(null,n,t,r,i));else{if(t!=null){var l=t.$$typeof;if(l===j){n.tag=11,n=k0(null,n,t,r,i);break t}else if(l===xt){n.tag=14,n=X0(null,n,t,r,i);break t}else if(l===ut){n.tag=10,n.type=t,n=eg(null,n,i);break t}}throw n=kt(t)||t,Error(s(306,n,""))}}return n;case 0:return jf(t,n,n.type,n.pendingProps,i);case 1:return r=n.type,l=Dr(r,n.pendingProps),K0(t,n,r,l,i);case 3:t:{if(it(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var u=n.memoizedState;l=u.element,vf(t,n),Do(n,r,null,i);var _=n.memoizedState;if(r=_.cache,Oa(n,on,r),r!==u.cache&&df(n,[on],i,!0),No(),r=_.element,u.isDehydrated)if(u={element:r,isDehydrated:!1,cache:_.cache},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){n=Q0(t,n,r,i);break t}else if(r!==l){l=hi(Error(s(424)),n),bo(l),n=Q0(t,n,r,i);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(qe=vi(t.firstChild),Sn=n,pe=!0,Ua=null,gi=!0,i=qm(n,null,r,i),n.child=i;i;)i.flags=i.flags&-3|134221824,i=i.sibling}else{if(Sr(),r===l){n=ha(t,n,i);break t}mn(t,n,r,i)}n=n.child}return n;case 26:return _s(t,n),t===null?(i=R_(n.type,null,n.pendingProps,null))?n.memoizedState=i:pe||(n.stateNode=s_(n.type,n.pendingProps,O.current,n)):n.memoizedState=R_(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return yt(n),t===null&&pe&&(r=n.stateNode=E_(n.type,n.pendingProps,O.current),Sn=n,gi=!0,l=qe,Za(n.type)?(Wd=l,qe=vi(r.firstChild)):qe=l),mn(t,n,n.pendingProps.children,i),_s(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&pe&&((l=r=qe)&&(r=dM(r,n.type,n.pendingProps,gi),r!==null?(n.stateNode=r,Sn=n,qe=vi(r.firstChild),gi=!1,l=!0):l=!1),l||La(n)),yt(n),l=n.type,u=n.pendingProps,_=t!==null?t.memoizedProps:null,r=u.children,Fd(l,u)?r=null:_!==null&&Fd(l,_)&&(n.flags|=32),n.memoizedState!==null&&(l=Af(t,n,oS,null,null,i),Ps._currentValue=l),_s(t,n),mn(t,n,r,i),n.child;case 6:return t===null&&pe&&((t=i=qe)&&(i=hM(i,n.pendingProps,gi),i!==null?(n.stateNode=i,Sn=n,qe=null,t=!0):t=!1),t||La(n)),null;case 13:return J0(t,n,i);case 4:return it(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=wr(n,null,r,i):mn(t,n,r,i),n.child;case 11:return k0(t,n,n.type,n.pendingProps,i);case 7:return r=n.pendingProps,_s(t,n),mn(t,n,r,i),n.child;case 8:return mn(t,n,n.pendingProps.children,i),n.child;case 12:return mn(t,n,n.pendingProps.children,i),n.child;case 10:return eg(t,n,i);case 9:return l=n.type._context,r=n.pendingProps.children,br(n),l=Rn(l),r=r(l),n.flags|=1,mn(t,n,r,i),n.child;case 14:return X0(t,n,n.type,n.pendingProps,i);case 15:return j0(t,n,n.type,n.pendingProps,i);case 19:return Qf(t,n,i);case 31:return gS(t,n,i);case 22:return q0(t,n,i,n.pendingProps);case 24:return br(n),r=Rn(on),t===null?(l=mf(),l===null&&(l=Xe,u=hf(),l.pooledCache=u,u.refCount++,u!==null&&(l.pooledCacheLanes|=i),l=u),n.memoizedState={parent:r,cache:l},_f(n),Oa(n,on,l)):((t.lanes&i)!==0&&(vf(t,n),Do(n,null,null,i),No()),l=t.memoizedState,u=n.memoizedState,l.parent!==r?(l={parent:r,cache:r},n.memoizedState=l,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=l),Oa(n,on,r)):(r=u.cache,Oa(n,on,r),r!==l.cache&&df(n,[on],i,!0))),mn(t,n,n.pendingProps.children,i),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:pe&&Fl(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:_s(t,n),mn(t,n,r.children,i),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function pa(t){t.flags|=4}function $f(t,n,i,r,l){var u;if((u=(t.mode&32)!==0)&&(u=i===null?D_(n,r):D_(n,r)&&(r.src!==i.src||r.srcSet!==i.srcSet)),u){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(zg())t.flags|=8192;else throw Cr=ql,gf}else t.flags&=-16777217}function ig(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!U_(n))if(zg())t.flags|=8192;else throw Cr=ql,gf}function fc(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Ml():536870912,t.lanes|=n,Ms|=n)}function zo(t,n){if(!pe)switch(t.tailMode){case"visible":break;case"collapsed":for(var i=t.tail,r=null;i!==null;)i.alternate!==null&&(r=i),i=i.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?t.tail=null:i.sibling=null}}function Ye(t){var n=t.alternate!==null&&t.alternate.child===t.child,i=0,r=0;if(n)for(var l=t.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags&1206910976,r|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=r,t.childLanes=i,n}function xS(t,n,i){var r=n.pendingProps;switch(lf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ye(n),null;case 1:return Ye(n),null;case 3:return i=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),ua(on),gt(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(us(n)?pa(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,uf())),Ye(n),null;case 26:var l=n.type,u=n.memoizedState;return t===null?(pa(n),u!==null?(Ye(n),ig(n,u)):(Ye(n),$f(n,l,null,r,i))):u?u!==t.memoizedState?(pa(n),Ye(n),ig(n,u)):(Ye(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&pa(n),Ye(n),$f(n,l,t,r,i)),null;case 27:if(mt(n),i=O.current,l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&pa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Ye(n),n.subtreeFlags&=-33554433,null}t=xe.current,us(n)?Pm(n):(t=E_(l,r,i),n.stateNode=t,pa(n))}return Ye(n),n.subtreeFlags&=-33554433,null;case 5:if(mt(n),l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&pa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Ye(n),n.subtreeFlags&=-33554433,null}if(u=xe.current,us(n))Pm(n);else{var _=Wo(O.current);switch(u){case 1:u=_.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:u=_.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":u=_.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":u=_.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":u=_.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof r.is=="string"?_.createElement("select",{is:r.is}):_.createElement("select"),r.multiple?u.multiple=!0:r.size&&(u.size=r.size);break;default:u=typeof r.is=="string"?_.createElement(l,{is:r.is}):_.createElement(l)}}u[Tt]=n,u[Dt]=r;t:for(_=n.child;_!==null;){if(_.tag===5||_.tag===6)u.appendChild(_.stateNode);else if(_.tag!==4&&_.tag!==27&&_.child!==null){_.child.return=_,_=_.child;continue}if(_===n)break t;for(;_.sibling===null;){if(_.return===null||_.return===n)break t;_=_.return}_.sibling.return=_.return,_=_.sibling}n.stateNode=u;t:switch(Dn(u,l,r),l){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&pa(n)}}return Ye(n),n.subtreeFlags&=-33554433,$f(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,i),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&pa(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=O.current,us(n)){if(t=n.stateNode,i=n.memoizedProps,r=null,l=Sn,l!==null)switch(l.tag){case 27:case 5:r=l.memoizedProps}t[Tt]=n,t=!!(t.nodeValue===i||r!==null&&r.suppressHydrationWarning===!0||n_(t.nodeValue,i)),t||La(n,!0)}else t=Wo(t).createTextNode(r),t[Tt]=n,n.stateNode=t}return Ye(n),null;case 31:if(i=n.memoizedState,t===null||t.memoizedState!==null){if(r=us(n),i!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Tt]=n}else Sr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ye(n),t=!1}else i=uf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=i),t=!0;if(!t)return n.flags&256?(ni(n),n):(ni(n),null);if((n.flags&128)!==0)throw Error(s(558))}return Ye(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=us(n),r!==null&&r.dehydrated!==null){if(t===null){if(!l)throw Error(s(318));if(l=n.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(s(317));l[Tt]=n}else Sr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ye(n),l=!1}else l=uf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return n.flags&256?(ni(n),n):(ni(n),null)}return ni(n),(n.flags&128)!==0?(n.lanes=i,n):(i=r!==null,t=t!==null&&t.memoizedState!==null,i&&(r=n.child,l=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(l=r.alternate.memoizedState.cachePool.pool),u=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(u=r.memoizedState.cachePool.pool),u!==l&&(r.flags|=2048)),i!==t&&i&&(n.child.flags|=8192),fc(n,n.updateQueue),Ye(n),null);case 4:return gt(),t===null&&Od(n.stateNode.containerInfo),n.flags|=67108864,Ye(n),null;case 10:return ua(n.type),Ye(n),null;case 19:if(bf(n),r=n.memoizedState,r===null)return Ye(n),null;if(l=(n.flags&128)!==0,u=r.rendering,u===null)if(l)zo(r,!1);else{if(nn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(u=Kl(t),u!==null){for(n.flags|=128,zo(r,!1),t=u.updateQueue,n.updateQueue=t,fc(n,t),n.subtreeFlags=0,t=i,i=n.child;i!==null;)Nm(i,t),i=i.sibling;return Uo(n,wn.current&1|2),pe&&la(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&X()>Ec&&(n.flags|=128,l=!0,zo(r,!1),n.lanes=4194304)}else{if(!l)if(t=Kl(u),t!==null){if(n.flags|=128,l=!0,t=t.updateQueue,n.updateQueue=t,fc(n,t),zo(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!u.alternate&&!pe)return Ye(n),null}else 2*X()-r.renderingStartTime>Ec&&i!==536870912&&(n.flags|=128,l=!0,zo(r,!1),n.lanes=4194304);r.isBackwards?(u.sibling=n.child,n.child=u):(t=r.last,t!==null?t.sibling=u:n.child=u,r.last=u)}if(r.tail!==null){t=r.tail;t:{for(i=t;i!==null;){if(i.alternate!==null){i=!1;break t}i=i.sibling}i=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=X(),t.sibling=null,u=wn.current,u=l?u&1|2:u&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!i||pe?Uo(n,u):(i=u,Ct(Cn,n),Ct(wn,i),zn===null&&(zn=n)),pe&&la(n,r.treeForkCount),t}return Ye(n),null;case 22:case 23:return ni(n),Mf(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(i&536870912)!==0&&(n.flags&128)===0&&(Ye(n),n.subtreeFlags&6&&(n.flags|=8192)):Ye(n),i=n.updateQueue,i!==null&&fc(n,i.retryQueue),i=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==i&&(n.flags|=2048),t!==null&&Qt(Ar),null;case 24:return i=null,t!==null&&(i=t.memoizedState.cache),n.memoizedState.cache!==i&&(n.flags|=2048),ua(on),Ye(n),null;case 25:return null;case 30:return n.flags|=33554432,Ye(n),null}throw Error(s(156,n.tag))}function yS(t,n){switch(lf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ua(on),gt(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return mt(n),null;case 31:if(n.memoizedState!==null){if(ni(n),n.alternate===null)throw Error(s(340));Sr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ni(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Sr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return bf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return gt(),null;case 10:return ua(n.type),null;case 22:case 23:return ni(n),Mf(),t!==null&&Qt(Ar),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return ua(on),null;case 25:return null;default:return null}}function ag(t,n){switch(lf(n),n.tag){case 3:ua(on),gt();break;case 26:case 27:case 5:mt(n);break;case 4:gt();break;case 31:n.memoizedState!==null&&ni(n);break;case 13:ni(n);break;case 19:bf(n);break;case 10:ua(n.type);break;case 22:case 23:ni(n),Mf(),t!==null&&Qt(Ar);break;case 24:ua(on)}}function Bo(t,n){try{var i=n.updateQueue,r=i!==null?i.lastEffect:null;if(r!==null){var l=r.next;i=l;do{if((i.tag&t)===t){r=void 0;var u=i.create,_=i.inst;r=u(),_.destroy=r}i=i.next}while(i!==l)}}catch(T){ze(n,n.return,T)}}function Va(t,n,i){try{var r=n.updateQueue,l=r!==null?r.lastEffect:null;if(l!==null){var u=l.next;r=u;do{if((r.tag&t)===t){var _=r.inst,T=_.destroy;if(T!==void 0){_.destroy=void 0,l=n;var I=i,W=T;try{W()}catch(at){ze(l,I,at)}}}r=r.next}while(r!==u)}}catch(at){ze(n,n.return,at)}}function rg(t){var n=t.updateQueue;if(n!==null){var i=t.stateNode;try{Wm(n,i)}catch(r){ze(t,t.return,r)}}}function sg(t,n,i){i.props=Dr(t.type,t.memoizedProps),i.state=t.memoizedState;try{i.componentWillUnmount()}catch(r){ze(t,n,r)}}function Hi(t,n){try{var i=t.ref;if(i!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var l=t.stateNode,u=ra(t.memoizedProps,l);(l.ref===null||l.ref.name!==u)&&(l.ref=h_(u)),r=l.ref;break;case 7:if(t.stateNode===null){var _=new oi(t);p(t.child,!1,uM,_,void 0,void 0),t.stateNode=_}r=t.stateNode;break;default:r=t.stateNode}typeof i=="function"?t.refCleanup=i(r):i.current=r}}catch(T){ze(t,n,T)}}function Nn(t,n){var i=t.ref,r=t.refCleanup;if(i!==null)if(typeof r=="function")try{r()}catch(l){ze(t,n,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof i=="function")try{i(null)}catch(l){ze(t,n,l)}else i.current=null}function dc(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var i=0;i<n.length;i++)x_(t.stateNode,n[i])}function og(t){for(var n=t.return;n!==null&&(ed(n)&&x_(t.stateNode,n.stateNode),!td(n));)n=n.return}function Fo(t){for(var n=t.return;n!==null&&(ed(n)&&fM(t.stateNode,n.stateNode),!td(n));)n=n.return}function td(t){return t.tag===5||t.tag===3||t.tag===27}function ed(t){return t&&t.tag===7&&t.stateNode!==null}function nd(t){var n=t.type,i=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":i.autoFocus&&r.focus();break t;case"img":i.src?r.src=i.src:i.srcSet&&(r.srcset=i.srcSet)}}catch(l){ze(t,t.return,l)}}function id(t,n,i){try{var r=t.stateNode;qS(r,t.type,i,n),r[Dt]=n}catch(l){ze(t,t.return,l)}}function lg(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Za(t.type)||t.tag===4}function ad(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||lg(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Za(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function rd(t,n,i,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?(i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i).insertBefore(l,n):(n=i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i,n.appendChild(l),i=i._reactRootContainer,i!=null||n.onclick!==null||(n.onclick=zi)),dc(t,r),Ne=!0;else if(l!==4&&(l===27&&(dc(t,r),r=null,Za(t.type)&&(i=t.stateNode,n=null)),t=t.child,t!==null))for(rd(t,n,i,r),t=t.sibling;t!==null;)rd(t,n,i,r),t=t.sibling}function hc(t,n,i,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?i.insertBefore(l,n):i.appendChild(l),dc(t,r),Ne=!0;else if(l!==4&&(l===27&&(dc(t,r),r=null,Za(t.type)&&(i=t.stateNode)),t=t.child,t!==null))for(hc(t,n,i,r),t=t.sibling;t!==null;)hc(t,n,i,r),t=t.sibling}function cg(t){var n=t.stateNode,i=t.memoizedProps;try{for(var r=t.type,l=n.attributes;l.length;)n.removeAttributeNode(l[0]);Dn(n,r,i),n[Tt]=t,n[Dt]=i}catch(u){ze(t,t.return,u)}}var pc=!1,ii=null;function ug(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(pc=!0)}var Gi=null;function fg(){var t=Gi;return Gi=null,t}var Yn=0;function vs(t,n,i,r,l){return Yn=0,dg(t.child,n,i,r,l)}function dg(t,n,i,r,l){for(var u=!1;t!==null;){if(t.tag===5){var _=t.stateNode;if(r!==null){var T=Vd(_);r.push(T),T.view&&(u=!0)}else u||Vd(_).view&&(u=!0);pc=!0,f_(_,Yn===0?n:n+"_"+Yn,i),Yn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||dg(t.child,n,i,r,l)&&(u=!0));t=t.sibling}return u}function Vi(t,n){for(;t!==null;)t.tag===5?d_(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Vi(t.child,n)),t=t.sibling}function mc(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(mc(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var i=n.name;n=sa(n.default,n.share),n!=="none"&&(vs(t,i,n,null,!1)||Vi(t.child,!1))}t=t.sibling}}function sd(t,n){if(t.tag===30){var i=t.stateNode,r=t.memoizedProps,l=ra(r,i),u=sa(r.default,i.paired?r.share:r.enter);u!=="none"?vs(t,l,u,null,!1)?(mc(t),i.paired||n||As(t,r.onEnter)):Vi(t.child,!1):mc(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)sd(t,n),t=t.sibling;else mc(t)}function od(t){if(ii!==null&&ii.size!==0){var n=ii;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var i=t.memoizedProps,r=i.name;if(r!=null&&r!=="auto"){var l=n.get(r);if(l!==void 0){var u=sa(i.default,i.share);if(u!=="none"&&(vs(t,r,u,null,!1)?(u=t.stateNode,l.paired=u,u.paired=l,As(t,i.onShare)):Vi(t.child,!1)),n.delete(r),n.size===0)break}}}od(t)}t=t.sibling}}}function ld(t){if(t.tag===30){var n=t.memoizedProps,i=ra(n,t.stateNode),r=ii!==null?ii.get(i):void 0,l=sa(n.default,r!==void 0?n.share:n.exit);l!=="none"&&(vs(t,i,l,null,!1)?r!==void 0?(l=t.stateNode,r.paired=l,l.paired=r,ii.delete(i),As(t,n.onShare)):As(t,n.onExit):Vi(t.child,!1)),ii!==null&&od(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)ld(t),t=t.sibling;else ii!==null&&od(t)}function hg(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,i=ra(n,t.stateNode);n=sa(n.default,n.update),t.flags&=-5,n!=="none"&&vs(t,i,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&hg(t);t=t.sibling}}function cd(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Vi(t.child,!1))}cd(t)}t=t.sibling}}function gc(t){if(t.tag===30)t.stateNode.paired=null,Vi(t.child,!1),cd(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)gc(t),t=t.sibling;else cd(t)}function pg(t){for(t=t.child;t!==null;)t.tag===30?Vi(t.child,!1):(t.subtreeFlags&33554432)!==0&&pg(t),t=t.sibling}function ud(t,n,i,r,l,u,_){for(var T=!1;n!==null;){if(n.tag===5){var I=n.stateNode;if(u!==null&&Yn<u.length){var W=u[Yn],at=Vd(I);(W.view||at.view)&&(T=!0);var pt;if(pt=(t.flags&4)===0)if(at.clip)pt=!0;else{pt=W.rect;var q=at.rect;pt=pt.y!==q.y||pt.x!==q.x||pt.height!==q.height||pt.width!==q.width}pt&&(t.flags|=4),at.abs?at=!W.abs:(W=W.rect,at=at.rect,at=W.height!==at.height||W.width!==at.width),at&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&f_(I,Yn===0?i:i+"_"+Yn,l),T&&(t.flags&4)!==0||(Gi===null&&(Gi=[]),Gi.push(I,Yn===0?r:r+"_"+Yn,n.memoizedProps)),Yn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&_?t.flags|=n.flags&32:ud(t,n.child,i,r,l,u,_)&&(T=!0));n=n.sibling}return T}function mg(t,n){for(t=t.child;t!==null;){if(t.tag===30){var i=t.memoizedProps,r=t.stateNode,l=ra(i,r),u=sa(i.default,i.update),_;_=t.memoizedState,t.memoizedState=null,r=t;var T=t.child;Yn=0,l=ud(r,T,l,l,u,_,!1),(t.flags&4)!==0&&l&&As(t,i.onUpdate)}else(t.subtreeFlags&33554432)!==0&&mg(t);t=t.sibling}}var Mn=!1,Oe=!1,ki=!1,fd=!1,gg=typeof WeakSet=="function"?WeakSet:Set,En=null,Xi=!1,Ho=!1,_c=!1,dd=!1;function SS(t,n,i){if(t=t.containerInfo,zd=Is,t=ym(t),Qu(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var l=r.getSelection&&r.getSelection();if(l&&l.rangeCount!==0){r=l.anchorNode;var u=l.anchorOffset,_=l.focusNode;l=l.focusOffset;try{r.nodeType,_.nodeType}catch{r=null;break t}var T=0,I=-1,W=-1,at=0,pt=0,q=t,et=null;e:for(;;){for(var wt;q!==r||u!==0&&q.nodeType!==3||(I=T+u),q!==_||l!==0&&q.nodeType!==3||(W=T+l),q.nodeType===3&&(T+=q.nodeValue.length),(wt=q.firstChild)!==null;)et=q,q=wt;for(;;){if(q===t)break e;if(et===r&&++at===u&&(I=T),et===_&&++pt===l&&(W=T),(wt=q.nextSibling)!==null)break;q=et,et=q.parentNode}q=wt}r=I===-1||W===-1?null:{start:I,end:W}}else r=null}r=r||{start:0,end:0}}else r=null;for(Bd={focusedElem:t,selectionRange:r},Is=!1,i=(i&335544064)===i,En=n,n=i?9270:1024;En!==null;){if(t=En,i&&(r=t.deletions,r!==null))for(u=0;u<r.length;u++)i&&ld(r[u]);if(t.alternate===null&&(t.flags&2)!==0)i&&ug(t),vc(i);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&i&&ld(r),vc(i);continue}else if(r!==null&&r.memoizedState!==null){i&&ug(t),vc(i);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,En=r):(i&&hg(t),vc(i))}}ii=null}function vc(t){for(;En!==null;){var n=En,i=t,r=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&r!==null){i=void 0,l=r.memoizedProps,r=r.memoizedState;var u=n.stateNode;try{var _=Dr(n.type,l);i=u.getSnapshotBeforeUpdate(_,r),u.__reactInternalSnapshotBeforeUpdate=i}catch(T){ze(n,n.return,T)}}break;case 3:if((l&1024)!==0){if(r=n.stateNode.containerInfo,i=r.nodeType,i===9)jd(r);else if(i===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":jd(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:i&&r!==null&&(i=ra(r.memoizedProps,r.stateNode),l=n.memoizedProps,l=sa(l.default,l.update),l!=="none"&&vs(r,i,l,r.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,En=r;break}En=n.return}}function _g(t,n,i){var r=i.flags;switch(i.tag){case 0:case 11:case 15:ji(t,i),r&4&&Bo(5,i);break;case 1:if(ji(t,i),r&4)if(t=i.stateNode,n===null)try{t.componentDidMount()}catch(_){ze(i,i.return,_)}else{var l=Dr(i.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(l,n,t.__reactInternalSnapshotBeforeUpdate)}catch(_){ze(i,i.return,_)}}r&64&&rg(i),r&512&&Hi(i,i.return);break;case 3:if(ji(t,i),r&64&&(t=i.updateQueue,t!==null)){if(n=null,i.child!==null)switch(i.child.tag){case 27:case 5:n=i.child.stateNode;break;case 1:n=i.child.stateNode}try{Wm(t,n)}catch(_){ze(i,i.return,_)}}break;case 27:n===null&&r&4&&cg(i);case 26:case 5:ji(t,i),n===null&&r&4&&nd(i),r&512&&Hi(i,i.return);break;case 12:ji(t,i);break;case 31:ji(t,i),r&4&&Sg(t,i);break;case 13:ji(t,i),r&4&&Mg(t,i),r&64&&(t=i.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(i=LS.bind(null,i),pM(t,i))));break;case 22:if(r=i.memoizedState!==null||Mn,!r){var u=n!==null&&n.memoizedState!==null||Oe;n=Mn,l=Oe,Mn=r,(Oe=u)&&!l?(r=2,(i.subtreeFlags&8772)!==0&&(r|=1),Ai(t,i,r)):ji(t,i),Mn=n,Oe=l}break;case 30:ji(t,i),r&512&&Hi(i,i.return);break;case 7:r&512&&Hi(i,i.return);default:ji(t,i)}}function hd(t,n){for(t=t.child;t!==null;)vg(t,n),t=t.sibling}function vg(t,n){switch(t.tag){case 5:case 26:try{var i=t.stateNode;if(n){var r=i.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var l=t.stateNode,u=t.memoizedProps.style,_=u!=null&&u.hasOwnProperty("display")?u.display:null;l.style.display=_==null||typeof _=="boolean"?"":(""+_).trim()}}catch(I){ze(t,t.return,I)}pd(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Ne=!0}catch(I){ze(t,t.return,I)}break;case 18:try{var T=t.stateNode;n?u_(T,!0):u_(t.stateNode,!1)}catch(I){ze(t,t.return,I)}break;case 22:case 23:t.memoizedState===null&&hd(t,n);break;default:hd(t,n)}}function pd(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var i=t,r=n;switch(i.tag){case 4:vg(i,r);break t;case 22:i.memoizedState===null&&pd(i,r);break t;default:pd(i,r)}}t=t.sibling}}function xg(t){var n=t.alternate;n!==null&&(t.alternate=null,xg(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&ge(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Je=null,Wn=!1;function bi(t,n,i){for(i=i.child;i!==null;)yg(t,n,i),i=i.sibling}function yg(t,n,i){if(We&&typeof We.onCommitFiberUnmount=="function")try{We.onCommitFiberUnmount(Te,i)}catch{}switch(i.tag){case 26:Oe||Nn(i,n),bi(t,n,i),i.memoizedState?i.memoizedState.count--:i.stateNode&&!Oe&&(i=i.stateNode,i.parentNode.removeChild(i));break;case 27:Oe||Nn(i,n),Fo(i);var r=Je,l=Wn;Za(i.type)&&(Je=i.stateNode,Wn=!1),bi(t,n,i),b_(i.stateNode,i.type,i.memoizedProps),Je=r,Wn=l;break;case 5:Oe||Nn(i,n),Fo(i);case 6:if(i.tag===6&&Fo(i),r=Je,l=Wn,Je=null,bi(t,n,i),Je=r,Wn=l,Je!==null)if(Wn)try{(Je.nodeType===9?Je.body:Je.nodeName==="HTML"?Je.ownerDocument.body:Je).removeChild(i.stateNode),Ne=!0}catch(u){ze(i,n,u)}else try{Je.removeChild(i.stateNode),Ne=!0}catch(u){ze(i,n,u)}break;case 18:Je!==null&&(Wn?(t=Je,c_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,i.stateNode),zs(t)):c_(Je,i.stateNode));break;case 4:r=Je,l=Wn,Je=i.stateNode.containerInfo,Wn=!0,bi(t,n,i),Je=r,Wn=l;break;case 0:case 11:case 14:case 15:Va(2,i,n),Oe||Va(4,i,n),bi(t,n,i);break;case 1:Oe||(Nn(i,n),r=i.stateNode,typeof r.componentWillUnmount=="function"&&sg(i,n,r)),bi(t,n,i);break;case 21:bi(t,n,i);break;case 22:Oe=(r=Oe)||i.memoizedState!==null,bi(t,n,i),Oe=r;break;case 30:Nn(i,n),bi(t,n,i);break;case 7:Oe||Nn(i,n),bi(t,n,i);break;default:bi(t,n,i)}}function Sg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{zs(t)}catch(i){ze(n,n.return,i)}}}function Mg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{zs(t)}catch(i){ze(n,n.return,i)}}function MS(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new gg),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new gg),n;default:throw Error(s(435,t.tag))}}function xc(t,n){var i=MS(t);n.forEach(function(r){if(!i.has(r)){i.add(r);var l=OS.bind(null,t,r);r.then(l,l)}})}function Vn(t,n,i){var r=n.deletions;if(r!==null)for(var l=0;l<r.length;l++){var u=r[l],_=t,T=n,I=T;t:for(;I!==null;){switch(I.tag){case 27:if(Za(I.type)){Je=I.stateNode,Wn=!1;break t}break;case 5:Je=I.stateNode,Wn=!1;break t;case 3:case 4:Je=I.stateNode.containerInfo,Wn=!0;break t}I=I.return}if(Je===null)throw Error(s(160));yg(_,T,u),Je=null,Wn=!1,_=u.alternate,_!==null&&(_.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Eg(n,t,i),n=n.sibling}var Ti=null;function Eg(t,n,i){var r=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var u=0;u<r.length;u++){var _=r[u];_.ref.impl=_.nextImpl}Vn(n,t,i),kn(t),l&4&&(Va(3,t,t.return),Bo(3,t),Va(5,t,t.return));break;case 1:Vn(n,t,i),kn(t),l&512&&(Oe||r===null||Nn(r,r.return)),l&64&&Mn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(i=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=i===null?n:i.concat(n))));break;case 26:if(u=Ti,Vn(n,t,i),kn(t),l&512&&(Oe||r===null||Nn(r,r.return)),l&4)if(l=r!==null?r.memoizedState:null,i=t.memoizedState,r===null)if(i===null)if(t.stateNode===null)if(Mn)t.stateNode=s_(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,i=t.memoizedProps,l=u.ownerDocument||u;e:switch(n){case"title":r=l.getElementsByTagName("title")[0],(!r||r[je]||r[Tt]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=l.createElement(n),l.head.insertBefore(r,l.querySelector("head > title"))),Dn(r,n,i),r[Tt]=t,Ze(r),n=r;break t;case"link":if(u=N_("link","href",l).get(n+(i.href||""))){for(_=0;_<u.length;_++)if(r=u[_],r.getAttribute("href")===(i.href==null||i.href===""?null:i.href)&&r.getAttribute("rel")===(i.rel==null?null:i.rel)&&r.getAttribute("title")===(i.title==null?null:i.title)&&r.getAttribute("crossorigin")===(i.crossOrigin==null?null:i.crossOrigin)){u.splice(_,1);break e}}r=l.createElement(n),Dn(r,n,i),l.head.appendChild(r);break;case"meta":if(u=N_("meta","content",l).get(n+(i.content||""))){for(_=0;_<u.length;_++)if(r=u[_],r.getAttribute("content")===(i.content==null?null:""+i.content)&&r.getAttribute("name")===(i.name==null?null:i.name)&&r.getAttribute("property")===(i.property==null?null:i.property)&&r.getAttribute("http-equiv")===(i.httpEquiv==null?null:i.httpEquiv)&&r.getAttribute("charset")===(i.charSet==null?null:i.charSet)){u.splice(_,1);break e}}r=l.createElement(n),Dn(r,n,i),l.head.appendChild(r);break;default:throw Error(s(468,n))}r[Tt]=t,Ze(r),n=r}t.stateNode=n}else Mn||Jd(u,t.type,t.stateNode);else t.stateNode=w_(u,i,t.memoizedProps);else l!==i?(l===null?(n=r.stateNode,n===null||Oe||n.parentNode.removeChild(n)):l.count--,i===null?Mn||Jd(u,t.type,t.stateNode):w_(u,i,t.memoizedProps)):i===null&&t.stateNode!==null&&id(t,t.memoizedProps,r.memoizedProps);break;case 27:Vn(n,t,i),kn(t),l&512&&(Oe||r===null||Nn(r,r.return)),r!==null&&l&4&&id(t,t.memoizedProps,r.memoizedProps);break;case 5:if(u=ki,ki=!1,Vn(n,t,i),ki=u,kn(t),l&512&&(Oe||r===null||Nn(r,r.return)),t.flags&32){n=t.stateNode;try{ts(n,""),Ne=!0}catch(at){ze(t,t.return,at)}}l&4&&t.stateNode!=null&&(n=t.memoizedProps,id(t,n,r!==null?r.memoizedProps:n)),l&1024&&(fd=!0);break;case 6:if(Vn(n,t,i),kn(t),l&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,i=t.stateNode;try{i.nodeValue=n,Ne=!0}catch(at){ze(t,t.return,at)}}break;case 3:if(Ne=!1,Oc=null,u=Ti,Ti=Zo(n.containerInfo),Vn(n,t,i),Ti=u,kn(t),l&4&&r!==null&&r.memoizedState.isDehydrated)try{zs(n.containerInfo)}catch(at){ze(t,t.return,at)}fd&&(fd=!1,bg(t)),Ne=!1;break;case 4:l=ki,ki=Mn,r=Xp(),u=Ti,Ti=Zo(t.stateNode.containerInfo),Vn(n,t,i),kn(t),Ti=u,Ne&&Ho&&(_c=!0),Ne=r,ki=l;break;case 12:Vn(n,t,i),kn(t);break;case 31:Vn(n,t,i),kn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,xc(t,n)));break;case 13:Vn(n,t,i),kn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Mc=X()),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,xc(t,n)));break;case 22:u=t.memoizedState!==null,_=r!==null&&r.memoizedState!==null;var T=Mn,I=Oe,W=ki;Mn=T||u,ki=W||u,Oe=I||_,Vn(n,t,i),Oe=I,ki=W,Mn=T,kn(t),l&8192&&(n=t.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,!u||r===null||_||Mn||Oe||(n=_||Oe,i=Mn,r=Oe,Mn=u||Mn,Oe=n,ka(t,2),Mn=i,Oe=r),!u&&ki||hd(t,u)),l&4&&(n=t.updateQueue,n!==null&&(i=n.retryQueue,i!==null&&(n.retryQueue=null,xc(t,i))));break;case 19:Vn(n,t,i),kn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,xc(t,n)));break;case 30:l&512&&(Oe||r===null||Nn(r,r.return)),l=Xp(),u=Ho,_=(i&335544064)===i,T=t.memoizedProps,Ho=_&&sa(T.default,T.update)!=="none",Vn(n,t,i),kn(t),_&&r!==null&&Ne&&(t.flags|=4),Ho=u,Ne=l;break;case 21:break;case 7:l&512&&(Oe||r===null||Nn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Vn(n,t,i),kn(t)}}function kn(t){var n=t.flags;if(n&2){try{for(var i,r=t.return;r!==null;){if(lg(r)){i=r;break}r=r.return}r=null;for(var l=t.return;l!==null;){if(ed(l)){var u=l.stateNode;r===null?r=[u]:r.push(u)}if(td(l))break;l=l.return}var _=r;if(i==null)throw Error(s(160));switch(i.tag){case 27:var T=i.stateNode,I=ad(t);hc(t,I,T,_);break;case 5:var W=i.stateNode;i.flags&32&&(ts(W,""),i.flags&=-33);var at=ad(t);hc(t,at,W,_);break;case 3:case 4:var pt=i.stateNode.containerInfo,q=ad(t);rd(t,q,pt,_);break;default:throw Error(s(161))}}catch(et){ze(t,t.return,et)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function bg(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;bg(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Is=!0,n.reset(),Is=!1),t=t.sibling}}function xs(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Tg(n,t),n=n.sibling;else mg(n)}function Tg(t,n){var i=t.alternate;if(i===null)sd(t,!1);else switch(t.tag){case 3:if(dd=Xi=!1,fg(),xs(n,t),!Xi&&!_c){if(t=Gi,t!==null)for(var r=0;r<t.length;r+=3){i=t[r];var l=t[r+1];d_(i,t[r+2]),i=i.ownerDocument.documentElement,i!==null&&i.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),dd=!0}Gi=null;break;case 5:xs(n,t);break;case 4:r=Xi,Xi=!1,xs(n,t),Xi&&(_c=!0),Xi=r;break;case 22:t.memoizedState===null&&(i.memoizedState!==null?sd(t,!1):xs(n,t));break;case 30:r=Xi,l=fg(),Xi=!1,xs(n,t),Xi&&(t.flags|=4);var u=t.memoizedProps,_=t.stateNode;n=ra(u,_),_=ra(i.memoizedProps,_);var T=sa(u.default,u.update);T==="none"?n=!1:(u=i.memoizedState,i.memoizedState=null,i=t.child,Yn=0,n=ud(t,i,n,_,T,u,!0),Yn!==(u===null?0:u.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(As(t,t.memoizedProps.onUpdate),Gi=l):l!==null&&(l.push.apply(l,Gi),Gi=l),Xi=(t.flags&32)!==0?!0:r;break;default:xs(n,t)}}function ji(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)_g(t,n.alternate,n),n=n.sibling}function ka(t,n){for(t=t.child;t!==null;){var i=t,r=n;switch(i.tag){case 0:case 11:case 14:case 15:Va(4,i,i.return),ka(i,r);break;case 1:Nn(i,i.return);var l=i.stateNode;typeof l.componentWillUnmount=="function"&&sg(i,i.return,l),ka(i,r);break;case 27:(r&2)!==0&&b_(i.stateNode,i.type,i.memoizedProps);case 5:Nn(i,i.return),i.tag!==5&&i.tag!==27||Fo(i),ka(i,r);break;case 6:Fo(i);break;case 26:Nn(i,i.return),l=i.stateNode,i.memoizedState!==null||l===null||Oe||l.parentNode.removeChild(l),ka(i,r);break;case 22:i.memoizedState===null&&ka(i,r);break;case 30:Nn(i,i.return),ka(i,r);break;case 7:Nn(i,i.return);default:ka(i,r)}t=t.sibling}}function Ai(t,n,i){for(i=(n.subtreeFlags&8772)!==0?i:i&-2,n=n.child;n!==null;){var r=n.alternate,l=t,u=n,_=u.flags,T=(i&1)!==0;switch(u.tag){case 0:case 11:case 15:Ai(l,u,i),Bo(4,u);break;case 1:if(Ai(l,u,i),r=u,l=r.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(at){ze(r,r.return,at)}if(r=u,l=r.updateQueue,l!==null){var I=r.stateNode;try{var W=l.shared.hiddenCallbacks;if(W!==null)for(l.shared.hiddenCallbacks=null,l=0;l<W.length;l++)Ym(W[l],I)}catch(at){ze(r,r.return,at)}}T&&_&64&&rg(u),Hi(u,u.return);break;case 27:(i&2)!==0&&cg(u);case 5:u.tag!==5&&u.tag!==27||og(u),Ai(l,u,i),T&&r===null&&_&4&&nd(u),Hi(u,u.return);break;case 6:og(u);break;case 26:I=u.stateNode,u.memoizedState!==null||I===null||Mn||Jd(Zo(I.ownerDocument),u.type,I),Ai(l,u,i),T&&r===null&&_&4&&nd(u),Hi(u,u.return);break;case 12:Ai(l,u,i);break;case 31:Ai(l,u,i),T&&_&4&&Sg(l,u);break;case 13:Ai(l,u,i),T&&_&4&&Mg(l,u);break;case 22:u.memoizedState===null&&Ai(l,u,i),Hi(u,u.return);break;case 30:Ai(l,u,i),Hi(u,u.return);break;case 7:Hi(u,u.return);default:Ai(l,u,i)}n=n.sibling}}function md(t,n){var i=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==i&&(t!=null&&t.refCount++,i!=null&&To(i))}function gd(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&To(t))}function _i(t,n,i,r){var l=(i&335544064)===i;if(n.subtreeFlags&(l?10262:10256))for(n=n.child;n!==null;)Ag(t,n,i,r),n=n.sibling;else l&&pg(n)}function Ag(t,n,i,r){var l=(i&335544064)===i;l&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&gc(n);var u=n.flags;switch(n.tag){case 0:case 11:case 15:_i(t,n,i,r),u&2048&&Bo(9,n);break;case 1:_i(t,n,i,r);break;case 3:_i(t,n,i,r),l&&dd&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),u&2048&&(u=null,n.alternate!==null&&(u=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==u&&(n.refCount++,u!=null&&To(u)));break;case 12:if(u&2048){_i(t,n,i,r),u=n.stateNode;try{var _=n.memoizedProps,T=_.id,I=_.onPostCommit;typeof I=="function"&&I(T,n.alternate===null?"mount":"update",u.passiveEffectDuration,-0)}catch(W){ze(n,n.return,W)}}else _i(t,n,i,r);break;case 31:_i(t,n,i,r);break;case 13:_i(t,n,i,r);break;case 23:break;case 22:_=n.stateNode,T=n.alternate,n.memoizedState!==null?(l&&T!==null&&T.memoizedState===null&&gc(T),_._visibility&2?_i(t,n,i,r):Go(t,n)):(l&&T!==null&&T.memoizedState!==null&&gc(n),_._visibility&2?_i(t,n,i,r):(_._visibility|=2,ys(t,n,i,r,(n.subtreeFlags&10256)!==0||!1))),u&2048&&md(T,n);break;case 24:_i(t,n,i,r),u&2048&&gd(n.alternate,n);break;case 30:l&&(u=n.alternate,u!==null&&(Vi(u.child,!0),Vi(n.child,!0))),_i(t,n,i,r);break;default:_i(t,n,i,r)}}function ys(t,n,i,r,l){for(l=l&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var u=t,_=n,T=i,I=r,W=_.flags;switch(_.tag){case 0:case 11:case 15:ys(u,_,T,I,l),Bo(8,_);break;case 23:break;case 22:var at=_.stateNode;_.memoizedState!==null?at._visibility&2?ys(u,_,T,I,l):Go(u,_):(at._visibility|=2,ys(u,_,T,I,l)),l&&W&2048&&md(_.alternate,_);break;case 24:ys(u,_,T,I,l),l&&W&2048&&gd(_.alternate,_);break;default:ys(u,_,T,I,l)}n=n.sibling}}function Go(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var i=t,r=n,l=r.flags;switch(r.tag){case 22:Go(i,r),l&2048&&md(r.alternate,r);break;case 24:Go(i,r),l&2048&&gd(r.alternate,r);break;default:Go(i,r)}n=n.sibling}}var Ur=8192;function Lr(t,n,i){if(t.subtreeFlags&Ur)for(t=t.child;t!==null;)Rg(t,n,i),t=t.sibling}function Rg(t,n,i){switch(t.tag){case 26:Lr(t,n,i),t.flags&Ur&&(t.memoizedState!==null?CM(i,Ti,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&O_(i,t)));break;case 5:Lr(t,n,i),t.flags&Ur&&(t=t.stateNode,(n&335544128)===n&&O_(i,t));break;case 3:case 4:var r=Ti;Ti=Zo(t.stateNode.containerInfo),Lr(t,n,i),Ti=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Ur,Ur=16777216,Lr(t,n,i),Ur=r):Lr(t,n,i));break;case 30:if((t.flags&Ur)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var l=t.stateNode;l.paired=null,ii===null&&(ii=new Map),ii.set(r,l)}Lr(t,n,i);break;default:Lr(t,n,i)}}function Cg(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Vo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];En=r,Ng(r,t)}Cg(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)wg(t),t=t.sibling}function wg(t){switch(t.tag){case 0:case 11:case 15:Vo(t),t.flags&2048&&Va(9,t,t.return);break;case 3:Vo(t);break;case 12:Vo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,yc(t)):Vo(t);break;default:Vo(t)}}function yc(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];En=r,Ng(r,t)}Cg(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Va(8,n,n.return),yc(n);break;case 22:i=n.stateNode,i._visibility&2&&(i._visibility&=-3,yc(n));break;default:yc(n)}t=t.sibling}}function Ng(t,n){for(;En!==null;){var i=En;switch(i.tag){case 0:case 11:case 15:Va(8,i,n);break;case 23:case 22:if(i.memoizedState!==null&&i.memoizedState.cachePool!==null){var r=i.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:To(i.memoizedState.cache)}if(r=i.child,r!==null)r.return=i,En=r;else t:for(i=t;En!==null;){r=En;var l=r.sibling,u=r.return;if(xg(r),r===i){En=null;break t}if(l!==null){l.return=u,En=l;break t}En=u}}}var ES={getCacheForType:function(t){var n=Rn(on),i=n.data.get(t);return i===void 0&&(i=t(),n.data.set(t,i)),i},cacheSignal:function(){return Rn(on).controller.signal}},bS=typeof WeakMap=="function"?WeakMap:Map,Ue=0,Xe=null,_e=null,Se=0,Ie=0,ai=null,Xa=!1,Ss=!1,_d=!1,ma=0,nn=0,ja=0,Or=0,Sc=0,ri=0,Ms=0,ko=null,Zn=null,vd=!1,Mc=0,Dg=0,Ec=1/0,bc=null,qa=null,$e=0,Ri=null,Pr=null,qi=0,xd=0,yd=null,Ug=null,Es=null,bs=null,Ts=null,Xo=0,Tc=null;function si(){return(Ue&2)!==0&&Se!==0?Se&-Se:Rt.T!==null?Nd():$()}function Lg(){if(ri===0)if((Se&536870912)===0||pe){var t=mr;mr<<=1,(mr&3932160)===0&&(mr=262144),ri=t}else ri=536870912;return t=Cn.current,t!==null&&(t.flags|=32),ri}function As(t,n){if(n!=null){var i=t.stateNode,r=i.ref;r===null&&(r=i.ref=h_(ra(t.memoizedProps,i))),bs===null&&(bs=[]),bs.push(n.bind(null,r))}}function Kn(t,n,i){(t===Xe&&(Ie===2||Ie===9)||t.cancelPendingCommit!==null)&&(Rs(t,0),Ya(t,Se,ri,!1)),gr(t,i),((Ue&2)===0||t!==Xe)&&(t===Xe&&((Ue&2)===0&&(Or|=i),nn===4&&Ya(t,Se,ri,!1)),Yi(t))}function Og(t,n,i){if((Ue&6)!==0)throw Error(s(327));var r=!i&&(n&127)===0&&(n&t.expiredLanes)===0||Ra(t,n),l=r?RS(t,n):Md(t,n,!0),u=r;do{if(l===0){Ss&&!r&&Ya(t,n,0,!1);break}else{if(i=t.current.alternate,u&&!TS(i)){l=Md(t,n,!1),u=!1;continue}if(l===2){if(u=n,t.errorRecoveryDisabledLanes&u)var _=0;else _=t.pendingLanes&-536870913,_=_!==0?_:_&536870912?536870912:0;if(_!==0){n=_;t:{var T=t;l=ko;var I=T.current.memoizedState.isDehydrated;if(I&&(Rs(T,_).flags|=256),_=Md(T,_,!1),_!==2&&_!==6){if(_d&&!I){T.errorRecoveryDisabledLanes|=u,Or|=u,l=4;break t}u=Zn,Zn=l,u!==null&&(Zn===null?Zn=u:Zn.push.apply(Zn,u))}l=_}if(u=!1,l!==2)continue}}if(l===1){Rs(t,0),Ya(t,n,0,!0);break}t:{switch(r=t,u=l,u){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Ya(r,n,ri,!Xa);break t;case 2:Zn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(l=Mc+300-X(),10<l)){if(Ya(r,n,ri,!Xa),ea(r,0,!0)!==0)break t;qi=n,r.timeoutHandle=Gd(Pg.bind(null,r,i,Zn,bc,vd,n,ri,Or,Ms,Xa,u,"Throttled",-0,0),l);break t}Pg(r,i,Zn,bc,vd,n,ri,Or,Ms,Xa,u,null,-0,0)}}break}while(!0);Yi(t)}function Pg(t,n,i,r,l,u,_,T,I,W,at,pt,q,et){t.timeoutHandle=-1;var wt=n.subtreeFlags,Xt=(u&335544064)===u;if(pt=null,(Xt||wt&8192||(wt&16785408)===16785408)&&(pt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:zi},ii=null,Rg(n,u,pt),Xt&&(wt=pt,Xt=t.containerInfo,Xt=(Xt.nodeType===9?Xt:Xt.ownerDocument).__reactViewTransition,Xt!=null&&(wt.count++,wt.waitingForViewTransition=!0,wt=Jo.bind(wt),Xt.finished.then(wt,wt))),wt=(u&62914560)===u?Mc-X():(u&4194048)===u?Dg-X():0,wt=wM(pt,wt),wt!==null)){qi=u,t.cancelPendingCommit=wt(kg.bind(null,t,n,u,i,r,l,_,T,I,W,at,pt,null,q,et)),Ya(t,u,_,!W);return}kg(t,n,u,i,r,l,_,T,I,W,at,pt)}function TS(t){for(var n=t;;){var i=n.tag;if((i===0||i===11||i===15)&&n.flags&16384&&(i=n.updateQueue,i!==null&&(i=i.stores,i!==null)))for(var r=0;r<i.length;r++){var l=i[r],u=l.getSnapshot;l=l.value;try{if(!ei(u(),l))return!1}catch{return!1}}if(i=n.child,n.subtreeFlags&16384&&i!==null)i.return=n,n=i;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ya(t,n,i,r){n=fo(t,n),n&=~Sc,n&=~Or,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var l=n;0<l;){var u=31-Pn(l),_=1<<u;r[u]=-1,l&=~_}i!==0&&El(t,i,n)}function Ac(){return(Ue&6)===0?(jo(0),!1):!0}function Sd(){if(_e!==null){if(Ie===0)var t=_e.return;else t=_e,ca=Mr=null,wf(t),hs=null,Co=0,t=_e;for(;t!==null;)ag(t.alternate,t),t=t.return;_e=null}}function Rs(t,n){var i=t.timeoutHandle;return i!==-1&&(t.timeoutHandle=-1,ZS(i)),i=t.cancelPendingCommit,i!==null&&(t.cancelPendingCommit=null,i()),qi=0,Sd(),Xe=t,_e=i=oa(t.current,null),Se=n,Ie=0,ai=null,Xa=!1,Ss=Ra(t,n),_d=!1,Ms=ri=Sc=Or=ja=nn=0,Zn=ko=null,vd=!1,ma=fo(t,n),Ol(),i}function Ig(t,n){ue=null,Rt.H=rc,n===ds||n===jl?(n=km(),Ie=3):n===gf?(n=km(),Ie=4):Ie=n===Xf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ai=n,_e===null&&(nn=1,sc(t,hi(n,t.current)))}function zg(){var t=Cn.current;return t===null?!0:(Se&4194048)===Se?zn===null:(Se&62914560)===Se||(Se&536870912)!==0?t===zn:!1}function Bg(){var t=Rt.H;return Rt.H=rc,t===null?rc:t}function Fg(){var t=Rt.A;return Rt.A=ES,t}function Rc(){nn=4,Xa||(Se&4194048)!==Se&&Cn.current!==null||(Ss=!0),(ja&134217727)===0&&(Or&134217727)===0||Xe===null||Ya(Xe,Se,ri,!1)}function Md(t,n,i){var r=Ue;Ue|=2;var l=Bg(),u=Fg();(Xe!==t||Se!==n)&&(bc=null,Rs(t,n)),n=!1;var _=nn;t:do try{if(Ie!==0&&_e!==null){var T=_e,I=ai;switch(Ie){case 8:Sd(),_=6;break t;case 3:case 2:case 9:case 6:Cn.current===null&&(n=!0);var W=Ie;if(Ie=0,ai=null,Cs(t,T,I,W),i&&Ss){_=0;break t}break;default:W=Ie,Ie=0,ai=null,Cs(t,T,I,W)}}AS(),_=nn;break}catch(at){Ig(t,at)}while(!0);return n&&t.shellSuspendCounter++,ca=Mr=null,Ue=r,Rt.H=l,Rt.A=u,_e===null&&(Xe=null,Se=0,Ol()),_}function AS(){for(;_e!==null;)Hg(_e)}function RS(t,n){var i=Ue;Ue|=2;var r=Bg(),l=Fg();Xe!==t||Se!==n?(bc=null,Ec=X()+500,Rs(t,n)):Ss=Ra(t,n);t:do try{if(Ie!==0&&_e!==null){n=_e;var u=ai;e:switch(Ie){case 1:Ie=0,ai=null,Cs(t,n,u,1);break;case 2:case 9:if(Gm(u)){Ie=0,ai=null,Gg(n);break}n=function(){Ie!==2&&Ie!==9||Xe!==t||(Ie=7),Yi(t)},u.then(n,n);break t;case 3:Ie=7;break t;case 4:Ie=5;break t;case 7:Gm(u)?(Ie=0,ai=null,Gg(n)):(Ie=0,ai=null,Cs(t,n,u,7));break;case 5:var _=null;switch(_e.tag){case 26:_=_e.memoizedState;case 5:case 27:var T=_e;if(_?U_(_):T.stateNode.complete){Ie=0,ai=null;var I=T.sibling;if(I!==null)_e=I;else{var W=T.return;W!==null?(_e=W,Cc(W)):_e=null}break e}}Ie=0,ai=null,Cs(t,n,u,5);break;case 6:Ie=0,ai=null,Cs(t,n,u,6);break;case 8:Sd(),nn=6;break t;default:throw Error(s(462))}}CS();break}catch(at){Ig(t,at)}while(!0);return ca=Mr=null,Rt.H=r,Rt.A=l,Ue=i,_e!==null?0:(Xe=null,Se=0,Ol(),nn)}function CS(){for(;_e!==null&&!ce();)Hg(_e)}function Hg(t){var n=ng(t.alternate,t,ma);t.memoizedProps=t.pendingProps,n===null?Cc(t):_e=n}function Gg(t){var n=t,i=n.alternate;switch(n.tag){case 15:case 0:n=Z0(i,n,n.pendingProps,n.type,void 0,Se);break;case 11:n=Z0(i,n,n.pendingProps,n.type.render,n.ref,Se);break;case 5:wf(n);var r=n;r===Sn&&(pe?(Hl(r),r.tag===5&&r.stateNode!=null&&(qe=r.stateNode)):(Hl(r),pe=!0));default:ag(i,n),n=_e=Nm(n,ma),n=ng(i,n,ma)}t.memoizedProps=t.pendingProps,n===null?Cc(t):_e=n}function Cs(t,n,i,r){ca=Mr=null,wf(n),hs=null,Co=0;var l=n.return;try{if(mS(t,l,n,i,Se)){nn=1,sc(t,hi(i,t.current)),_e=null;return}}catch(u){if(l!==null)throw _e=l,u;nn=1,sc(t,hi(i,t.current)),_e=null;return}n.flags&32768?(pe||r===1?t=!0:Ss||(Se&536870912)!==0?t=!1:(Xa=t=!0,(r===2||r===9||r===3||r===6)&&(r=Cn.current,r!==null&&r.tag===13&&(r.flags|=16384))),Vg(n,t)):Cc(n)}function Cc(t){var n=t;do{if((n.flags&32768)!==0){Vg(n,Xa);return}t=n.return;var i=xS(n.alternate,n,ma);if(i!==null){_e=i;return}if(n=n.sibling,n!==null){_e=n;return}_e=n=t}while(n!==null);nn===0&&(nn=5)}function Vg(t,n){do{var i=yS(t.alternate,t);if(i!==null){i.flags&=32767,_e=i;return}if(i=t.return,i!==null&&(i.flags|=32768,i.subtreeFlags=0,i.deletions=null),!n&&(t=t.sibling,t!==null)){_e=t;return}_e=t=i}while(t!==null);nn=6,_e=null}function kg(t,n,i,r,l,u,_,T,I,W,at,pt){t.cancelPendingCommit=null;do wc();while($e!==0);if((Ue&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===Xe&&(_e=Xe=null,Se=0),Pr=n,Ri=t,qi=i,yd=l,Ug=r,wS(t,n,i,_,T,I,pt)}}function wS(t,n,i,r,l,u,_){var T=n.lanes|n.childLanes;if(xd=T,T|=nf,Lu(t,i,T,r,l,u),bs=null,(i&335544064)===i?(Ts=iS(t),r=10262):(Ts=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,PS(Ot,function(){return Ad(),null})):(t.callbackNode=null,t.callbackPriority=0),pc=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=Rt.T,Rt.T=null,l=zt.p,zt.p=2,u=Ue,Ue|=4;try{SS(t,n,i)}finally{Ue=u,zt.p=l,Rt.T=r}}$e=1,pc?Es=eM(_,t.containerInfo,Ts,Ed,bd,DS,Td,Ad,NS):(Ed(),bd(),Td())}function NS(t){if($e!==0){var n=Ri.onRecoverableError;n(t,{componentStack:null})}}function DS(){$e===3&&($e=0,Tg(Pr,Ri),$e=4)}function Ed(){if($e===1){$e=0;var t=Ri,n=Pr,i=qi,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=Rt.T,Rt.T=null;var l=zt.p;zt.p=2;var u=Ue;Ue|=4;try{Ho=_c=!1,Eg(n,t,i),i=Bd;var _=ym(t.containerInfo),T=i.focusedElem,I=i.selectionRange;if(_!==T&&T&&T.ownerDocument&&xm(T.ownerDocument.documentElement,T)){if(I!==null&&Qu(T)){var W=I.start,at=I.end;if(at===void 0&&(at=W),"selectionStart"in T)T.selectionStart=W,T.selectionEnd=Math.min(at,T.value.length);else{var pt=T.ownerDocument||document,q=pt&&pt.defaultView||window;if(q.getSelection){var et=q.getSelection(),wt=T.textContent.length,Xt=Math.min(I.start,wt),fe=I.end===void 0?Xt:Math.min(I.end,wt);!et.extend&&Xt>fe&&(_=fe,fe=Xt,Xt=_);var Y=vm(T,Xt),G=vm(T,fe);if(Y&&G&&(et.rangeCount!==1||et.anchorNode!==Y.node||et.anchorOffset!==Y.offset||et.focusNode!==G.node||et.focusOffset!==G.offset)){var tt=pt.createRange();tt.setStart(Y.node,Y.offset),et.removeAllRanges(),Xt>fe?(et.addRange(tt),et.extend(G.node,G.offset)):(tt.setEnd(G.node,G.offset),et.addRange(tt))}}}}for(pt=[],et=T;et=et.parentNode;)et.nodeType===1&&pt.push({element:et,left:et.scrollLeft,top:et.scrollTop});for(typeof T.focus=="function"&&T.focus(),T=0;T<pt.length;T++){var ht=pt[T];ht.element.scrollLeft=ht.left,ht.element.scrollTop=ht.top}}Is=!!zd,Bd=zd=null}finally{Ue=u,zt.p=l,Rt.T=r}}t.current=n,$e=2}}function bd(){if($e===2){$e=0;var t=Ri,n=Pr,i=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||i){i=Rt.T,Rt.T=null;var r=zt.p;zt.p=2;var l=Ue;Ue|=4;try{_g(t,n.alternate,n)}finally{Ue=l,zt.p=r,Rt.T=i}}$e=3}}function Td(){if($e===4||$e===3){$e=0;var t=Es;Es=null,Fe();var n=Ri,i=Pr,r=qi,l=Ug,u=(r&335544064)===r?10262:10256;if((i.subtreeFlags&u)!==0||(i.flags&u)!==0?$e=5:($e=0,Pr=Ri=null,Xg(n,n.pendingLanes)),u=n.pendingLanes,u===0&&(qa=null),ct(r),i=i.stateNode,We&&typeof We.onCommitFiberRoot=="function")try{We.onCommitFiberRoot(Te,i,void 0,(i.current.flags&128)===128)}catch{}if(l!==null){i=Rt.T,u=zt.p,zt.p=2,Rt.T=null;try{for(var _=n.onRecoverableError,T=0;T<l.length;T++){var I=l[T];_(I.value,{componentStack:I.stack})}}finally{Rt.T=i,zt.p=u}}if(l=bs,_=Ts,Ts=null,l!==null&&(bs=null,_===null&&(_=[]),t!==null))for(I=0;I<l.length;I++)i=(0,l[I])(_),i!==void 0&&t.finished.finally(i);(qi&3)!==0&&wc(),Yi(n),u=n.pendingLanes,(r&261930)!==0&&(u&42)!==0?n===Tc?Xo++:(Xo=0,Tc=n):(Xo=0,Tc=null),jo(0)}}function Xg(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,To(n)))}function wc(){return Es!==null&&(Es.skipTransition(),Es=null),Ed(),bd(),Td(),Ad()}function Ad(){if($e!==5)return!1;var t=Ri,n=xd;xd=0;var i=ct(qi),r=Rt.T,l=zt.p;try{zt.p=32>i?32:i,Rt.T=null,i=yd,yd=null;var u=Ri,_=qi;if($e=0,Pr=Ri=null,qi=0,(Ue&6)!==0)throw Error(s(331));var T=Ue;if(Ue|=4,wg(u.current),Ag(u,u.current,_,i),Ue=T,jo(0,!1),We&&typeof We.onPostCommitFiberRoot=="function")try{We.onPostCommitFiberRoot(Te,u)}catch{}return!0}finally{zt.p=l,Rt.T=r,Xg(t,n)}}function jg(t,n,i){n=hi(i,n),n=kf(t.stateNode,n,2),t=Ba(t,n,2),t!==null&&(gr(t,2),Yi(t))}function ze(t,n,i){if(t.tag===3)jg(t,t,i);else for(;n!==null;){if(n.tag===3){jg(n,t,i);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(qa===null||!qa.has(r))){t=hi(i,t),i=G0(2),r=Ba(n,i,2),r!==null&&(V0(i,r,n,t),gr(r,2),Yi(r));break}}n=n.return}}function Rd(t,n,i){var r=t.pingCache;if(r===null){r=t.pingCache=new bS;var l=new Set;r.set(n,l)}else l=r.get(n),l===void 0&&(l=new Set,r.set(n,l));l.has(i)||(_d=!0,l.add(i),t=US.bind(null,t,n,i),n.then(t,t))}function US(t,n,i){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&i,t.warmLanes&=~i,Xe===t&&(Se&i)===i&&((nn===4||nn===3&&(Se&62914560)===Se&&300>X()-Mc)&&(Ue&2)===0?Rs(t,0):Sc|=i,Ms===Se&&(Ms=0)),Yi(t)}function qg(t,n){n===0&&(n=Ml()),t=xr(t,n),t!==null&&(gr(t,n),Yi(t))}function LS(t){var n=t.memoizedState,i=0;n!==null&&(i=n.retryLane),qg(t,i)}function OS(t,n){var i=0;switch(t.tag){case 31:case 13:var r=t.stateNode,l=t.memoizedState;l!==null&&(i=l.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),qg(t,i)}function PS(t,n){return Gt(t,n)}var ws=null,Ns=null,Cd=!1,Nc=!1,wd=!1,Wa=0;function Yi(t){t!==Ns&&t.next===null&&(Ns===null?ws=Ns=t:Ns=Ns.next=t),Nc=!0,Cd||(Cd=!0,zS())}function jo(t,n){if(!wd&&Nc){wd=!0;do for(var i=!1,r=ws;r!==null;){if(t!==0){var l=r.pendingLanes;if(l===0)var u=0;else{var _=r.suspendedLanes,T=r.pingedLanes;u=(1<<31-Pn(42|t)+1)-1,u&=l&~(_&~T),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(i=!0,Kg(r,u))}else u=Se,u=ea(r,r===Xe?u:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(u&3)===0||Ra(r,u)||(i=!0,Kg(r,u));r=r.next}while(i);wd=!1}}function IS(){Yg()}function Yg(){Nc=Cd=!1;var t=0;Wa!==0&&WS()&&(t=Wa);for(var n=X(),i=null,r=ws;r!==null;){var l=r.next,u=Wg(r,n);u===0?(r.next=null,i===null?ws=l:i.next=l,l===null&&(Ns=i)):(i=r,(t!==0||(u&3)!==0)&&(Nc=!0)),r=l}$e!==0&&$e!==5||jo(t),Wa!==0&&(Wa=0)}function Wg(t,n){for(var i=t.suspendedLanes,r=t.pingedLanes,l=t.expirationTimes,u=t.pendingLanes&-62914561;0<u;){var _=31-Pn(u),T=1<<_,I=l[_];I===-1?((T&i)===0||(T&r)!==0)&&(l[_]=Uu(T,n)):I<=n&&(t.expiredLanes|=T),u&=~T}if(n=Xe,i=Se,i=ea(t,t===n?i:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,i===0||t===n&&(Ie===2||Ie===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&me(r),t.callbackNode=null,t.callbackPriority=0;if((i&3)===0||Ra(t,i)){if(n=i&-i,n===t.callbackPriority)return n;switch(r!==null&&me(r),ct(i)){case 2:case 8:i=vt;break;case 32:i=Ot;break;case 268435456:i=le;break;default:i=Ot}return r=Zg.bind(null,t),i=Gt(i,r),t.callbackPriority=n,t.callbackNode=i,n}return r!==null&&r!==null&&me(r),t.callbackPriority=2,t.callbackNode=null,2}function Zg(t,n){if($e!==0&&$e!==5)return t.callbackNode=null,t.callbackPriority=0,null;var i=t.callbackNode;if(wc()&&t.callbackNode!==i)return null;var r=Se;return r=ea(t,t===Xe?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(Og(t,r,n),Wg(t,X()),t.callbackNode!=null&&t.callbackNode===i?Zg.bind(null,t):null)}function Kg(t,n){if(wc())return null;Og(t,n,!0)}function zS(){KS(function(){(Ue&6)!==0?Gt(ft,IS):Yg()})}function Nd(){if(Wa===0){var t=Tr;t===0&&(t=pr,pr<<=1,(pr&261888)===0&&(pr=256)),Wa=t}return Wa}function Qg(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Al(t)}function BS(t,n,i,r,l){if(n==="submit"&&i&&i.stateNode===l){var u=Qg((l[Dt]||null).action),_=r.submitter;_&&(n=(n=_[Dt]||null)?Qg(n.formAction):_.getAttribute("formAction"),n!==null&&(u=n,_=null));var T=new Nl("action","action",null,r,l);t.push({event:T,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Wa!==0){var I=new FormData(l,_);Bf(i,{pending:!0,data:I,method:l.method,action:u},null,I)}}else typeof u=="function"&&(T.preventDefault(),I=new FormData(l,_),Bf(i,{pending:!0,data:I,method:l.method,action:u},u,I))},currentTarget:l}]})}}for(var Dd=0;Dd<ef.length;Dd++){var Ud=ef[Dd],FS=Ud.toLowerCase(),HS=Ud[0].toUpperCase()+Ud.slice(1);Ei(FS,"on"+HS)}Ei(Em,"onAnimationEnd"),Ei(bm,"onAnimationIteration"),Ei(Tm,"onAnimationStart"),Ei("dblclick","onDoubleClick"),Ei("focusin","onFocus"),Ei("focusout","onBlur"),Ei(Zy,"onTransitionRun"),Ei(Ky,"onTransitionStart"),Ei(Qy,"onTransitionCancel"),Ei(Am,"onTransitionEnd"),pn("onMouseEnter",["mouseout","mouseover"]),pn("onMouseLeave",["mouseout","mouseover"]),pn("onPointerEnter",["pointerout","pointerover"]),pn("onPointerLeave",["pointerout","pointerover"]),sn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),sn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),sn("onBeforeInput",["compositionend","keypress","textInput","paste"]),sn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),sn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),sn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var qo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),GS=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(qo));function Jg(t,n){n=(n&4)!==0;for(var i=0;i<t.length;i++){var r=t[i],l=r.event;r=r.listeners;t:{var u=void 0;if(n)for(var _=r.length-1;0<=_;_--){var T=r[_],I=T.instance,W=T.currentTarget;if(T=T.listener,I!==u&&l.isPropagationStopped())break t;u=T,l.currentTarget=W;try{u(l)}catch(at){Ll(at)}l.currentTarget=null,u=I}else for(_=0;_<r.length;_++){if(T=r[_],I=T.instance,W=T.currentTarget,T=T.listener,I!==u&&l.isPropagationStopped())break t;u=T,l.currentTarget=W;try{u(l)}catch(at){Ll(at)}l.currentTarget=null,u=I}}}}function ve(t,n){var i=n[ie];i===void 0&&(i=n[ie]=new Set);var r=t+"__bubble";i.has(r)||($g(n,t,2,!1),i.add(r))}function Ld(t,n,i){var r=0;n&&(r|=4),$g(i,t,r,n)}var Dc="_reactListening"+Math.random().toString(36).slice(2);function Od(t){if(!t[Dc]){t[Dc]=!0,Ca.forEach(function(i){i!=="selectionchange"&&(GS.has(i)||Ld(i,!1,t),Ld(i,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Dc]||(n[Dc]=!0,Ld("selectionchange",!1,n))}}function $g(t,n,i,r){switch(V_(n)){case 2:var l=LM;break;case 8:l=OM;break;default:l=th}i=l.bind(null,n,i,t),l=void 0,!Gu||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),r?l!==void 0?t.addEventListener(n,i,{capture:!0,passive:l}):t.addEventListener(n,i,!0):l!==void 0?t.addEventListener(n,i,{passive:l}):t.addEventListener(n,i,!1)}function Pd(t,n,i,r,l){var u=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var _=r.tag;if(_===3||_===4){var T=r.stateNode.containerInfo;if(T===l)break;if(_===4)for(_=r.return;_!==null;){var I=_.tag;if((I===3||I===4)&&_.stateNode.containerInfo===l)return;_=_.return}for(;T!==null;){if(_=Yt(T),_===null)return;if(I=_.tag,I===5||I===6||I===26||I===27){r=u=_;continue t}T=T.parentNode}}r=r.return}$p(function(){var W=u,at=Fu(i),pt=[];t:{var q=Rm.get(t);if(q!==void 0){var et=Nl,wt=t;switch(t){case"keypress":if(Cl(i)===0)break t;case"keydown":case"keyup":et=Ty;break;case"focusin":wt="focus",et=ju;break;case"focusout":wt="blur",et=ju;break;case"beforeblur":case"afterblur":et=ju;break;case"click":if(i.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":et=nm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":et=hy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":et=Ny;break;case Em:case bm:case Tm:et=gy;break;case Am:et=Uy;break;case"scroll":case"scrollend":et=fy;break;case"wheel":et=Oy;break;case"copy":case"cut":case"paste":et=vy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":et=am;break;case"submit":et=Cy;break;case"toggle":case"beforetoggle":et=Iy}var Xt=(n&4)!==0,fe=!Xt&&(t==="scroll"||t==="scrollend"),Y=Xt?q!==null?q+"Capture":null:q;Xt=[];for(var G=W,tt;G!==null;){var ht=G;if(tt=ht.stateNode,ht=ht.tag,ht!==5&&ht!==26&&ht!==27||tt===null||Y===null||(ht=po(G,Y),ht!=null&&Xt.push(Yo(G,ht,tt))),fe)break;G=G.return}0<Xt.length&&(q=new et(q,wt,null,i,at),pt.push({event:q,listeners:Xt}))}}if((n&7)===0){t:{if(et=t==="mouseover"||t==="pointerover",q=t==="mouseout"||t==="pointerout",et&&i!==Bu&&(wt=i.relatedTarget||i.fromElement)&&(Yt(wt)||wt[Jt]))break t;(q||et)&&(wt=at.window===at?at:(et=at.ownerDocument)?et.defaultView||et.parentWindow:window,q?(et=i.relatedTarget||i.toElement,q=W,et=et?Yt(et):null,et!==null&&(fe=f(et),Xt=et.tag,et!==fe||Xt!==5&&Xt!==27&&Xt!==6)&&(et=null)):(q=null,et=W),q!==et&&(Xt=nm,ht="onMouseLeave",Y="onMouseEnter",G="mouse",(t==="pointerout"||t==="pointerover")&&(Xt=am,ht="onPointerLeave",Y="onPointerEnter",G="pointer"),fe=q==null?wt:ye(q),tt=et==null?wt:ye(et),wt=new Xt(ht,G+"leave",q,i,at),wt.target=fe,wt.relatedTarget=tt,ht=null,Yt(at)===W&&(Xt=new Xt(Y,G+"enter",et,i,at),Xt.target=tt,Xt.relatedTarget=fe,ht=Xt),fe=ht,Xt=q&&et?B(q,et,VS):null,q!==null&&t_(pt,wt,q,Xt,!1),et!==null&&fe!==null&&t_(pt,fe,et,Xt,!0)))}t:{if(q=W?ye(W):window,et=q.nodeName&&q.nodeName.toLowerCase(),et==="select"||et==="input"&&q.type==="file")var Ht=dm;else if(um(q))if(hm)Ht=qy;else{Ht=Xy;var Me=ky}else et=q.nodeName,!et||et.toLowerCase()!=="input"||q.type!=="checkbox"&&q.type!=="radio"?W&&zu(W.elementType)&&(Ht=dm):Ht=jy;if(Ht&&(Ht=Ht(t,W))){fm(pt,Ht,i,at);break t}Me&&Me(t,q,W)}switch(Me=W?ye(W):window,t){case"focusin":(um(Me)||Me.contentEditable==="true")&&(as=Me,Ju=W,Mo=null);break;case"focusout":Mo=Ju=as=null;break;case"mousedown":$u=!0;break;case"contextmenu":case"mouseup":case"dragend":$u=!1,Sm(pt,i,at);break;case"selectionchange":if(Wy)break;case"keydown":case"keyup":Sm(pt,i,at)}var Zt;if(Yu)t:{switch(t){case"compositionstart":var ee="onCompositionStart";break t;case"compositionend":ee="onCompositionEnd";break t;case"compositionupdate":ee="onCompositionUpdate";break t}ee=void 0}else is?lm(t,i)&&(ee="onCompositionEnd"):t==="keydown"&&i.keyCode===229&&(ee="onCompositionStart");ee&&(rm&&i.locale!=="ko"&&(is||ee!=="onCompositionStart"?ee==="onCompositionEnd"&&is&&(Zt=tm()):(wa=at,Vu="value"in wa?wa.value:wa.textContent,is=!0)),Me=Uc(W,ee),0<Me.length&&(ee=new im(ee,t,null,i,at),pt.push({event:ee,listeners:Me}),Zt?ee.data=Zt:(Zt=cm(i),Zt!==null&&(ee.data=Zt)))),(Zt=By?Fy(t,i):Hy(t,i))&&(ee=Uc(W,"onBeforeInput"),0<ee.length&&(Me=new im("onBeforeInput","beforeinput",null,i,at),pt.push({event:Me,listeners:ee}),Me.data=Zt)),BS(pt,t,W,i,at)}Jg(pt,n)})}function Yo(t,n,i){return{instance:t,listener:n,currentTarget:i}}function Uc(t,n){for(var i=n+"Capture",r=[];t!==null;){var l=t,u=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||u===null||(l=po(t,i),l!=null&&r.unshift(Yo(t,l,u)),l=po(t,n),l!=null&&r.push(Yo(t,l,u))),t.tag===3)return r;t=t.return}return[]}function VS(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function t_(t,n,i,r,l){for(var u=n._reactName,_=[];i!==null&&i!==r;){var T=i,I=T.alternate,W=T.stateNode;if(T=T.tag,I!==null&&I===r)break;T!==5&&T!==26&&T!==27||W===null||(I=W,l?(W=po(i,u),W!=null&&_.unshift(Yo(i,W,I))):l||(W=po(i,u),W!=null&&_.push(Yo(i,W,I)))),i=i.return}_.length!==0&&t.push({event:n,listeners:_})}var kS=/\r\n?/g,XS=/\u0000|\uFFFD/g;function e_(t){return(typeof t=="string"?t:""+t).replace(kS,`
`).replace(XS,"")}function n_(t,n){return n=e_(n),e_(t)===n}function Be(t,n,i,r,l,u){switch(i){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||ts(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&ts(t,""+r);else return;break;case"className":Tl(t,"class",r);break;case"tabIndex":Tl(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Tl(t,i,r);break;case"style":Qp(t,r,u);return;case"data":if(n!=="object"){Tl(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||i!=="href")){t.removeAttribute(i);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(i);break}r=Al(r),t.setAttribute(i,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(i,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(i==="formAction"?(n!=="input"&&Be(t,n,"name",l.name,l,null),Be(t,n,"formEncType",l.formEncType,l,null),Be(t,n,"formMethod",l.formMethod,l,null),Be(t,n,"formTarget",l.formTarget,l,null)):(Be(t,n,"encType",l.encType,l,null),Be(t,n,"method",l.method,l,null),Be(t,n,"target",l.target,l,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(i);break}r=Al(r),t.setAttribute(i,r);break;case"onClick":r!=null&&(t.onclick=zi);return;case"onScroll":r!=null&&ve("scroll",t);return;case"onScrollEnd":r!=null&&ve("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));(u!=null?u.__html:void 0)!==i&&(t.innerHTML=i)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}i=Al(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",i);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,r):t.removeAttribute(i);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,""):t.removeAttribute(i);break;case"capture":case"download":r===!0?t.setAttribute(i,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,r):t.removeAttribute(i);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(i,r):t.removeAttribute(i);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(i):t.setAttribute(i,r);break;case"popover":ve("beforetoggle",t),ve("toggle",t),bl(t,"popover",r);break;case"xlinkActuate":ia(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":ia(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":ia(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":ia(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":ia(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":ia(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":ia(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":ia(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":ia(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":bl(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")i=cy.get(i)||i,bl(t,i,r);else return}Ne=!0}function Id(t,n,i,r,l,u){switch(i){case"style":Qp(t,r,u);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));(u!=null?u.__html:void 0)!==i&&(t.innerHTML=i)}}break;case"children":if(typeof r=="string")ts(t,r);else if(typeof r=="number"||typeof r=="bigint")ts(t,""+r);else return;break;case"onScroll":r!=null&&ve("scroll",t);return;case"onScrollEnd":r!=null&&ve("scrollend",t);return;case"onClick":r!=null&&(t.onclick=zi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!ke.hasOwnProperty(i))t:{if(i[0]==="o"&&i[1]==="n"&&(l=i.endsWith("Capture"),u=i.slice(2,l?i.length-7:void 0),n=t[Dt]||null,n=n!=null?n[i]:null,typeof n=="function"&&t.removeEventListener(u,n,l),typeof r=="function")){typeof n!="function"&&n!==null&&(i in t?t[i]=null:t.hasAttribute(i)&&t.removeAttribute(i)),t.addEventListener(u,r,l);break t}Ne=!0,i in t?t[i]=r:r===!0?t.setAttribute(i,""):bl(t,i,r)}return}Ne=!0}function Dn(t,n,i){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ve("error",t),ve("load",t);var r=!1,l=!1,u;for(u in i)if(i.hasOwnProperty(u)){var _=i[u];if(_!=null)switch(u){case"src":r=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Be(t,n,u,_,i,null)}}l&&Be(t,n,"srcSet",i.srcSet,i,null),r&&Be(t,n,"src",i.src,i,null);return;case"input":ve("invalid",t);var T=u=_=l=null,I=null,W=null;for(r in i)if(i.hasOwnProperty(r)){var at=i[r];if(at!=null)switch(r){case"name":l=at;break;case"type":_=at;break;case"checked":I=at;break;case"defaultChecked":W=at;break;case"value":u=at;break;case"defaultValue":T=at;break;case"children":case"dangerouslySetInnerHTML":if(at!=null)throw Error(s(137,n));break;default:Be(t,n,r,at,i,null)}}Yp(t,u,T,I,W,_,l,!1);return;case"select":ve("invalid",t),r=_=u=null;for(l in i)if(i.hasOwnProperty(l)&&(T=i[l],T!=null))switch(l){case"value":u=T;break;case"defaultValue":_=T;break;case"multiple":r=T;default:Be(t,n,l,T,i,null)}n=u,i=_,t.multiple=!!r,n!=null?$r(t,!!r,n,!1):i!=null&&$r(t,!!r,i,!0);return;case"textarea":ve("invalid",t),u=l=r=null;for(_ in i)if(i.hasOwnProperty(_)&&(T=i[_],T!=null))switch(_){case"value":r=T;break;case"defaultValue":l=T;break;case"children":u=T;break;case"dangerouslySetInnerHTML":if(T!=null)throw Error(s(91));break;default:Be(t,n,_,T,i,null)}Zp(t,r,l,u);return;case"option":for(I in i)if(i.hasOwnProperty(I)&&(r=i[I],r!=null))switch(I){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Be(t,n,I,r,i,null)}return;case"dialog":ve("beforetoggle",t),ve("toggle",t),ve("cancel",t),ve("close",t);break;case"iframe":case"object":ve("load",t);break;case"video":case"audio":for(r=0;r<qo.length;r++)ve(qo[r],t);break;case"image":ve("error",t),ve("load",t);break;case"details":ve("toggle",t);break;case"embed":case"source":case"link":ve("error",t),ve("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(W in i)if(i.hasOwnProperty(W)&&(r=i[W],r!=null))switch(W){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Be(t,n,W,r,i,null)}return;default:if(zu(n)){for(at in i)i.hasOwnProperty(at)&&(r=i[at],r!==void 0&&Id(t,n,at,r,i,void 0));return}}for(T in i)i.hasOwnProperty(T)&&(r=i[T],r!=null&&Be(t,n,T,r,i,null))}var jS={};function qS(t,n,i,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,u=null,_=null,T=null,I=null,W=null,at=null;for(et in i){var pt=i[et];if(i.hasOwnProperty(et)&&pt!=null)switch(et){case"checked":break;case"value":break;case"defaultValue":I=pt;default:r.hasOwnProperty(et)||Be(t,n,et,null,r,pt)}}for(var q in r){var et=r[q];if(pt=i[q],r.hasOwnProperty(q)&&(et!=null||pt!=null))switch(q){case"type":et!==pt&&(Ne=!0),u=et;break;case"name":et!==pt&&(Ne=!0),l=et;break;case"checked":et!==pt&&(Ne=!0),W=et;break;case"defaultChecked":et!==pt&&(Ne=!0),at=et;break;case"value":et!==pt&&(Ne=!0),_=et;break;case"defaultValue":et!==pt&&(Ne=!0),T=et;break;case"children":case"dangerouslySetInnerHTML":if(et!=null)throw Error(s(137,n));break;default:et!==pt&&Be(t,n,q,et,r,pt)}}Pu(t,_,T,I,W,at,u,l);return;case"select":et=_=T=q=null;for(u in i)if(I=i[u],i.hasOwnProperty(u)&&I!=null)switch(u){case"value":break;case"multiple":et=I;default:r.hasOwnProperty(u)||Be(t,n,u,null,r,I)}for(l in r)if(u=r[l],I=i[l],r.hasOwnProperty(l)&&(u!=null||I!=null))switch(l){case"value":u!==I&&(Ne=!0),q=u;break;case"defaultValue":u!==I&&(Ne=!0),T=u;break;case"multiple":u!==I&&(Ne=!0),_=u;default:u!==I&&Be(t,n,l,u,r,I)}n=T,i=_,r=et,q!=null?$r(t,!!i,q,!1):!!r!=!!i&&(n!=null?$r(t,!!i,n,!0):$r(t,!!i,i?[]:"",!1));return;case"textarea":et=q=null;for(T in i)if(l=i[T],i.hasOwnProperty(T)&&l!=null&&!r.hasOwnProperty(T))switch(T){case"value":break;case"children":break;default:Be(t,n,T,null,r,l)}for(_ in r)if(l=r[_],u=i[_],r.hasOwnProperty(_)&&(l!=null||u!=null))switch(_){case"value":l!==u&&(Ne=!0),q=l;break;case"defaultValue":l!==u&&(Ne=!0),et=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(s(91));break;default:l!==u&&Be(t,n,_,l,r,u)}Wp(t,q,et);return;case"option":for(var wt in i)if(q=i[wt],i.hasOwnProperty(wt)&&q!=null&&!r.hasOwnProperty(wt))switch(wt){case"selected":t.selected=!1;break;default:Be(t,n,wt,null,r,q)}for(I in r)if(q=r[I],et=i[I],r.hasOwnProperty(I)&&q!==et&&(q!=null||et!=null))switch(I){case"selected":q!==et&&(Ne=!0),t.selected=q&&typeof q!="function"&&typeof q!="symbol";break;default:Be(t,n,I,q,r,et)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Xt in i)q=i[Xt],i.hasOwnProperty(Xt)&&q!=null&&!r.hasOwnProperty(Xt)&&Be(t,n,Xt,null,r,q);for(W in r)if(q=r[W],et=i[W],r.hasOwnProperty(W)&&q!==et&&(q!=null||et!=null))switch(W){case"children":case"dangerouslySetInnerHTML":if(q!=null)throw Error(s(137,n));break;default:Be(t,n,W,q,r,et)}return;default:if(zu(n)){for(var fe in i)q=i[fe],i.hasOwnProperty(fe)&&q!==void 0&&!r.hasOwnProperty(fe)&&Id(t,n,fe,void 0,r,q);for(at in r)q=r[at],et=i[at],!r.hasOwnProperty(at)||q===et||q===void 0&&et===void 0||Id(t,n,at,q,r,et);return}}for(var Y in i)q=i[Y],i.hasOwnProperty(Y)&&q!=null&&!r.hasOwnProperty(Y)&&Be(t,n,Y,null,r,q);for(pt in r)q=r[pt],et=i[pt],!r.hasOwnProperty(pt)||q===et||q==null&&et==null||Be(t,n,pt,q,r,et)}function i_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function YS(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,i=performance.getEntriesByType("resource"),r=0;r<i.length;r++){var l=i[r],u=l.transferSize,_=l.initiatorType,T=l.duration;if(u&&T&&i_(_)){for(_=0,T=l.responseEnd,r+=1;r<i.length;r++){var I=i[r],W=I.startTime;if(W>T)break;var at=I.transferSize,pt=I.initiatorType;at&&i_(pt)&&(I=I.responseEnd,_+=at*(I<T?1:(T-W)/(I-W)))}if(--r,n+=8*(u+_)/(l.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var zd=null,Bd=null;function Wo(t){return t.nodeType===9?t:t.ownerDocument}function a_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function r_(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function s_(t,n,i,r){return i=Wo(i).createElement(t),i[Tt]=r,i[Dt]=n,Dn(i,t,n),Ze(i),i}function Fd(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Hd=null;function WS(){var t=window.event;return t&&t.type==="popstate"?t===Hd?!1:(Hd=t,!0):(Hd=null,!1)}var Gd=typeof setTimeout=="function"?setTimeout:void 0,ZS=typeof clearTimeout=="function"?clearTimeout:void 0,o_=typeof Promise=="function"?Promise:void 0,l_=typeof requestAnimationFrame=="function"?requestAnimationFrame:Gd,KS=typeof queueMicrotask=="function"?queueMicrotask:typeof o_<"u"?function(t){return o_.resolve(null).then(t).catch(QS)}:Gd;function QS(t){setTimeout(function(){throw t})}function Za(t){return t==="head"}function c_(t,n){var i=n,r=0;do{var l=i.nextSibling;if(t.removeChild(i),l&&l.nodeType===8)if(i=l.data,i==="/$"||i==="/&"){if(r===0){t.removeChild(l),zs(n);return}r--}else if(i==="$"||i==="$?"||i==="$~"||i==="$!"||i==="&")r++;else if(i==="html")Zd(t.ownerDocument.documentElement);else if(i==="head"){i=t.ownerDocument.head,Zd(i);for(var u=i.firstChild;u;){var _=u.nextSibling,T=u.nodeName;u[je]||T==="SCRIPT"||T==="STYLE"||T==="LINK"&&u.rel.toLowerCase()==="stylesheet"||i.removeChild(u),u=_}}else i==="body"&&Zd(t.ownerDocument.body);i=l}while(i);zs(n)}function u_(t,n){var i=t;t=0;do{var r=i.nextSibling;if(i.nodeType===1?n?(i._stashedDisplay=i.style.display,i.style.display="none"):(i.style.display=i._stashedDisplay||"",i.getAttribute("style")===""&&i.removeAttribute("style")):i.nodeType===3&&(n?(i._stashedText=i.nodeValue,i.nodeValue=""):i.nodeValue=i._stashedText||""),r&&r.nodeType===8)if(i=r.data,i==="/$"){if(t===0)break;t--}else i!=="$"&&i!=="$?"&&i!=="$~"&&i!=="$!"||t++;i=r}while(i)}function f_(t,n,i){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,i!=null&&(t.style.viewTransitionClass=i),i=getComputedStyle(t),i.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var l=r=0;l<n.length;l++){var u=n[l];0<u.width&&0<u.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+i.paddingTop,t.marginBottom="-"+i.paddingBottom)}}function d_(t,n){t=t.style,n=n.style;var i=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=i==null||typeof i=="boolean"?"":(""+i).trim(),i=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=i==null||typeof i=="boolean"?"":(""+i).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(i=n.display,t.display=i==null||typeof i=="boolean"?"":i,i=n.margin,i!=null?t.margin=i:(i=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=i==null||typeof i=="boolean"?"":i,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function JS(t,n,i){return i=i.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=i.innerHeight&&t.left<=i.innerWidth}}function Vd(t){var n=t.getBoundingClientRect(),i=getComputedStyle(t);return JS(n,i,t)}function $S(t){return t.documentElement.clientHeight}function tM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function eM(t,n,i,r,l,u,_,T,I){var W=n.nodeType===9?n:n.ownerDocument;try{var at=W.startViewTransition({update:function(){var q=W.defaultView,et=q.navigation&&q.navigation.transition,wt=W.fonts.status;r();var Xt=[];if(wt==="loaded"&&($S(W),W.fonts.status==="loading"&&Xt.push(W.fonts.ready)),wt=Xt.length,t!==null)for(var fe=t.suspenseyImages,Y=0,G=0;G<fe.length;G++){var tt=fe[G];if(!tt.complete){var ht=tt.getBoundingClientRect();if(0<ht.bottom&&0<ht.right&&ht.top<q.innerHeight&&ht.left<q.innerWidth){if(Y+=L_(tt),Y>Pc){Xt.length=wt;break}tt=new Promise(tM.bind(tt)),Xt.push(tt)}}}if(0<Xt.length)return q=Promise.race([Promise.all(Xt),new Promise(function(Ht){return setTimeout(Ht,500)})]).then(l,l),(et?Promise.allSettled([et.finished,q]):q).then(u,u);if(l(),et)return et.finished.then(u,u);u()},types:i});W.__reactViewTransition=at;var pt=[];return at.ready.then(function(){for(var q=W.documentElement.getAnimations({subtree:!0}),et=0;et<q.length;et++){var wt=q[et],Xt=wt.effect,fe=Xt.pseudoElement;if(fe!=null&&fe.startsWith("::view-transition")){pt.push(wt),wt=Xt.getKeyframes();for(var Y=fe=void 0,G=!0,tt=0;tt<wt.length;tt++){var ht=wt[tt],Ht=ht.width;if(fe===void 0)fe=Ht;else if(fe!==Ht){G=!1;break}if(Ht=ht.height,Y===void 0)Y=Ht;else if(Y!==Ht){G=!1;break}delete ht.width,delete ht.height,ht.transform==="none"&&delete ht.transform}G&&fe!==void 0&&Y!==void 0&&(Xt.setKeyframes(wt),G=getComputedStyle(Xt.target,Xt.pseudoElement),G.width!==fe||G.height!==Y)&&(G=wt[0],G.width=fe,G.height=Y,G=wt[wt.length-1],G.width=fe,G.height=Y,Xt.setKeyframes(wt))}}_()},function(q){W.__reactViewTransition===at&&(W.__reactViewTransition=null);try{if(typeof q=="object"&&q!==null)switch(q.name){case"InvalidStateError":(q.message==="View transition was skipped because document visibility state is hidden."||q.message==="Skipping view transition because document visibility state has become hidden."||q.message==="Skipping view transition because viewport size changed."||q.message==="Transition was aborted because of invalid state")&&(q=null)}q!==null&&I(q)}finally{r(),l(),_()}}),at.finished.finally(function(){for(var q=0;q<pt.length;q++)pt[q].cancel();W.__reactViewTransition===at&&(W.__reactViewTransition=null),T()}),at}catch{return r(),l(),_(),null}}function Ir(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Ir.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:P({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Ir.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,i=t.getAnimations({subtree:!0}),r=[],l=0;l<i.length;l++){var u=i[l].effect;u!==null&&u.target===t&&u.pseudoElement===n&&r.push(i[l])}return r},Ir.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function h_(t){return{name:t,group:new Ir("group",t),imagePair:new Ir("image-pair",t),old:new Ir("old",t),new:new Ir("new",t)}}function oi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}oi.prototype.addEventListener=function(t,n,i){var r=null,l=null;if(!(i!=null&&typeof i!="boolean"&&(r=i.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var u=this._eventListeners;if(m_(u,t,n,i)===-1){var _=this,T=n;i!=null&&typeof i!="boolean"&&i.once===!0&&(T=function(I){_.removeEventListener(t,n,i),typeof n=="function"?n.call(this,I):n.handleEvent(I)}),r!==null&&(l=_.removeEventListener.bind(_,t,n,i),r.addEventListener("abort",l,{once:!0}),l=r.removeEventListener.bind(r,"abort",l)),r=Ds(i),u.push({type:t,listener:n,optionsOrUseCapture:i,attachedListener:T,cleanup:l}),p(this._fragmentFiber.child,!1,nM,t,T,r)}this._eventListeners=u}};function nM(t,n,i,r){return S(t).addEventListener(n,i,r),!1}oi.prototype.removeEventListener=function(t,n,i){var r=this._eventListeners;if(r!==null&&(n=m_(r,t,n,i),n!==-1)){var l=r[n];i=l.attachedListener;var u=l.cleanup;l=Ds(l.optionsOrUseCapture),p(this._fragmentFiber.child,!1,iM,t,i,l),r.splice(n,1),u!==null&&u()}};function iM(t,n,i,r){return S(t).removeEventListener(n,i,r),!1}function Ds(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function p_(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function m_(t,n,i,r){if(t.length===0)return-1;r=p_(r);for(var l=0;l<t.length;l++){var u=t[l];if(u.type===n&&u.listener===i&&p_(u.optionsOrUseCapture)===r)return l}return-1}oi.prototype.dispatchEvent=function(t){var n=x(this._fragmentFiber);if(n===null)return!0;n=S(n);var i=this._eventListeners;if(i!==null&&0<i.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(i)for(var l=0;l<i.length;l++){var u=i[l];r.addEventListener(u.type,u.attachedListener,Ds(u.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),i)for(l=0;l<i.length;l++)u=i[l],r.removeEventListener(u.type,u.attachedListener,Ds(u.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},oi.prototype.focus=function(t){p(this._fragmentFiber.child,!0,g_,t,void 0,void 0)};function g_(t,n){return t.tag===6?!1:(t=S(t),mM(t,n))}oi.prototype.focusLast=function(t){var n=[];p(this._fragmentFiber.child,!0,kd,n,void 0,void 0);for(var i=n.length-1;0<=i&&!g_(n[i],t);i--);};function kd(t,n){return n.push(t),!1}oi.prototype.blur=function(){var t=x(this._fragmentFiber);t!==null&&(t=S(t),t=Wo(t).activeElement,t!==null&&p(this._fragmentFiber.child,!1,aM,t,void 0,void 0))};function aM(t,n){return t.tag===6?!1:(t=S(t),t===n||t.contains(n)?(n.blur(),!0):!1)}oi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),p(this._fragmentFiber.child,!1,rM,t,void 0,void 0)};function rM(t,n){return t.tag===6||(t=S(t),n.observe(t)),!1}oi.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),p(this._fragmentFiber.child,!1,sM,t,void 0,void 0);for(var i=n=0;i<Ci.length;i++){var r=Ci[i];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Ci[n++]=r}Ci.length=n}};function sM(t,n){return t.tag===6||(t=S(t),n.unobserve(t)),!1}var Ci=[],Xd=!1;function oM(t,n,i){Ci.push({fragmentInstance:t,observer:n,instance:i}),Xd||(Xd=!0,gM(function(){Xd=!1;var r=Ci;Ci=[];for(var l=0;l<r.length;l++){var u=r[l];u.observer.unobserve(u.instance)}}))}oi.prototype.getClientRects=function(){var t=[];return p(this._fragmentFiber.child,!1,lM,t,void 0,void 0),t};function lM(t,n){if(t.tag===6){t=t.stateNode;var i=t.ownerDocument.createRange();i.selectNodeContents(t),n.push.apply(n,i.getClientRects())}else t=S(t),n.push.apply(n,t.getClientRects());return!1}oi.prototype.getRootNode=function(t){var n=x(this._fragmentFiber);return n===null?this:S(n).getRootNode(t)},oi.prototype.compareDocumentPosition=function(t){var n=x(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var i=[];p(this._fragmentFiber.child,!1,kd,i,void 0,void 0);var r=S(n);if(i.length===0){if(i=r,M(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(i=n)}n=this._fragmentFiber;var l=r=i.compareDocumentPosition(t);return i===t?l=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(i=E(n)[1],i===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=S(i).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=S(i[0]),l=S(i[i.length-1]);var u=M(this._fragmentFiber)?n.parentElement:r;if(u==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=u.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,u=u.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var _=n.compareDocumentPosition(t),T=l.compareDocumentPosition(t),I=_&Node.DOCUMENT_POSITION_CONTAINED_BY||T&Node.DOCUMENT_POSITION_CONTAINED_BY;return T=r&&u&&_&Node.DOCUMENT_POSITION_FOLLOWING&&T&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||u&&l===t||I||T?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!u&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:_,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||cM(n,this._fragmentFiber,i[0],i[i.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function cM(t,n,i,r,l){var u=Yt(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(i=!!u)t:{for(;u!==null;){if(u.tag===7&&(u===n||u.alternate===n)){i=!0;break t}u=u.return}i=!1}return i}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(u===null)return u=l.ownerDocument,l===u||l===u.documentElement||l===u.body;t:{for(u=n,n=x(n);u!==null;){if(!(u.tag!==5&&u.tag!==3&&u.tag!==27||u!==n&&u.alternate!==n)){u=!0;break t}u=u.return}u=!1}return u}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!u)&&!(n=u===i)&&(n=B(i,u,k),n===null?n=!1:(p(n,!0,L,u,i),u=y,y=null,n=u!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!u)&&!(n=u===r)&&(n=B(r,u,k),n===null?n=!1:(p(n,!0,b,u,r),u=y,U=y=null,n=u!==null)),n):!1}function __(t,n){var i=t.ownerDocument.createRange();i.selectNodeContents(t),t=i.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}oi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];p(this._fragmentFiber.child,!1,kd,n,void 0,void 0);var i=t!==!1;if(n.length===0){var r=E(this._fragmentFiber);if(r=i?r[1]||r[0]||x(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=S(r),__(t,i);return}if(r=S(r),r.nodeType!==9){if(r.nodeType===11){i="host"in r?r.host:null,i!==null&&i.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=i?n.length-1:0;r!==(i?-1:n.length);){var l=n[r];l.tag===6?(l=S(l),__(l,i)):S(l).scrollIntoView(t),r+=i?-1:1}};function uM(t,n){return t=S(t),v_(t,n),!1}function v_(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function x_(t,n){var i=n._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];t.addEventListener(l.type,l.attachedListener,Ds(l.optionsOrUseCapture))}t.nodeType!==3&&(i=n._observers,i!==null&&i.forEach(function(u){for(var _=0,T=0;T<Ci.length;T++){var I=Ci[T];(I.fragmentInstance!==n||I.observer!==u||I.instance!==t)&&(Ci[_++]=I)}Ci.length=_,u.observe(t)}),v_(t,n))}function fM(t,n){var i=n._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];t.removeEventListener(l.type,l.attachedListener,Ds(l.optionsOrUseCapture))}t.nodeType!==3&&(i=n._observers,i!==null&&i.forEach(function(u){typeof u.rootMargin=="string"?oM(n,u,t):u.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function jd(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var i=n;switch(n=n.nextSibling,i.nodeName){case"HTML":case"HEAD":case"BODY":jd(i),ge(i);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(i.rel.toLowerCase()==="stylesheet")continue}t.removeChild(i)}}function dM(t,n,i,r){for(;t.nodeType===1;){var l=i;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[je])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(u=t.getAttribute("rel"),u==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(u!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(u=t.getAttribute("src"),(u!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&u&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var u=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===u)return t}else return t;if(t=vi(t.nextSibling),t===null)break}return null}function hM(t,n,i){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!i||(t=vi(t.nextSibling),t===null))return null;return t}function y_(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=vi(t.nextSibling),t===null))return null;return t}function qd(t){return t.data==="$?"||t.data==="$~"}function Yd(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function pM(t,n){var i=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||i.readyState!=="loading")n();else{var r=function(){n(),i.removeEventListener("DOMContentLoaded",r)};i.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function vi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Wd=null;function S_(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var i=t.data;if(i==="/$"||i==="/&"){if(n===0)return vi(t.nextSibling);n--}else i!=="$"&&i!=="$!"&&i!=="$?"&&i!=="$~"&&i!=="&"||n++}t=t.nextSibling}return null}function M_(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var i=t.data;if(i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"){if(n===0)return t;n--}else i!=="/$"&&i!=="/&"||n++}t=t.previousSibling}return null}function mM(t,n){function i(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",i,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",i,!0)}return r}function gM(t){l_(function(){l_(function(n){return t(n)})})}function E_(t,n,i){switch(n=Wo(i),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function b_(t,n,i){for(var r in i){var l=i[r];i.hasOwnProperty(r)&&l!=null&&Be(t,n,r,null,jS,l)}i.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===zi&&(t.onclick=null),ge(t)}function Zd(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);ge(t)}var xi=new Map,T_=new Set;function Zo(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var ga=zt.d;zt.d={f:_M,r:vM,D:xM,C:yM,L:SM,m:MM,X:bM,S:EM,M:TM};function _M(){var t=ga.f(),n=Ac();return t||n}function vM(t){var n=Qe(t);n!==null&&n.tag===5&&n.type==="form"?R0(n):ga.r(t)}var Us=typeof document>"u"?null:document;function A_(t,n,i){var r=Us;if(r&&typeof n=="string"&&n){var l=fi(n);l='link[rel="'+t+'"][href="'+l+'"]',typeof i=="string"&&(l+='[crossorigin="'+i+'"]'),T_.has(l)||(T_.add(l),t={rel:t,crossOrigin:i,href:n},r.querySelector(l)===null&&(n=r.createElement("link"),Dn(n,"link",t),Ze(n),r.head.appendChild(n)))}}function xM(t){ga.D(t),A_("dns-prefetch",t,null)}function yM(t,n){ga.C(t,n),A_("preconnect",t,n)}function SM(t,n,i){ga.L(t,n,i);var r=Us;if(r&&t&&n){var l='link[rel="preload"][as="'+fi(n)+'"]';n==="image"&&i&&i.imageSrcSet?(l+='[imagesrcset="'+fi(i.imageSrcSet)+'"]',typeof i.imageSizes=="string"&&(l+='[imagesizes="'+fi(i.imageSizes)+'"]')):l+='[href="'+fi(t)+'"]';var u=l;switch(n){case"style":u=Ls(t);break;case"script":u=Os(t)}if(!(xi.has(u)||(t=P({rel:"preload",href:n==="image"&&i&&i.imageSrcSet?void 0:t,as:n},i),xi.set(u,t),r.querySelector(l)!==null||n==="style"&&r.querySelector(Ko(u))||n==="script"&&r.querySelector(Qo(u))))){var _=r.createElement("link");Dn(_,"link",t),n==="style"&&(_[Ve]=!0,_.onload=_.onerror=function(){In(_)}),Ze(_),r.head.appendChild(_)}}}function MM(t,n){ga.m(t,n);var i=Us;if(i&&t){var r=n&&typeof n.as=="string"?n.as:"script",l='link[rel="modulepreload"][as="'+fi(r)+'"][href="'+fi(t)+'"]',u=l;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=Os(t)}if(!xi.has(u)&&(t=P({rel:"modulepreload",href:t},n),xi.set(u,t),i.querySelector(l)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(i.querySelector(Qo(u)))return}r=i.createElement("link"),Dn(r,"link",t),Ze(r),i.head.appendChild(r)}}}function EM(t,n,i){ga.S(t,n,i);var r=Us;if(r&&t){var l=yn(r).hoistableStyles,u=Ls(t);n=n||"default";var _=l.get(u);if(!_){var T={loading:0,preload:null};if(_=r.querySelector(Ko(u)))T.loading=5;else{t=P({rel:"stylesheet",href:t,"data-precedence":n},i),(i=xi.get(u))&&Kd(t,i);var I=_=r.createElement("link");Ze(I),Dn(I,"link",t),I._p=new Promise(function(W,at){I.onload=W,I.onerror=at}),I.addEventListener("load",function(){T.loading|=1}),I.addEventListener("error",function(){T.loading|=2}),T.loading|=4,Lc(_,n,r)}_={type:"stylesheet",instance:_,count:1,state:T},l.set(u,_)}}}function bM(t,n){ga.X(t,n);var i=Us;if(i&&t){var r=yn(i).hoistableScripts,l=Os(t),u=r.get(l);u||(u=i.querySelector(Qo(l)),u||(t=P({src:t,async:!0},n),(n=xi.get(l))&&Qd(t,n),u=i.createElement("script"),Ze(u),Dn(u,"link",t),i.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},r.set(l,u))}}function TM(t,n){ga.M(t,n);var i=Us;if(i&&t){var r=yn(i).hoistableScripts,l=Os(t),u=r.get(l);u||(u=i.querySelector(Qo(l)),u||(t=P({src:t,async:!0,type:"module"},n),(n=xi.get(l))&&Qd(t,n),u=i.createElement("script"),Ze(u),Dn(u,"link",t),i.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},r.set(l,u))}}function R_(t,n,i,r){var l=(l=O.current)?Zo(l):null;if(!l)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof i.precedence=="string"&&typeof i.href=="string"?(i=Ls(i.href),n=yn(l).hoistableStyles,r=n.get(i),r||(r={type:"style",instance:null,count:0,state:null},n.set(i,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(i.rel==="stylesheet"&&typeof i.href=="string"&&typeof i.precedence=="string"){t=Ls(i.href);var u=yn(l).hoistableStyles,_=u.get(t);if(_||(l=l.ownerDocument||l,_={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(t,_),(u=l.querySelector(Ko(t)))?u._p||(_.instance=u,_.state.loading=5):(u=xi.get(t),u||(u={rel:"preload",as:"style",href:i.href,crossOrigin:i.crossOrigin,integrity:i.integrity,media:i.media,hrefLang:i.hrefLang,referrerPolicy:i.referrerPolicy},xi.set(t,u)),AM(l,t,u,_.state))),n&&r===null)throw Error(s(528,""));return _}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=i.async,i=i.src,typeof i=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(i=Os(i),n=yn(l).hoistableScripts,r=n.get(i),r||(r={type:"script",instance:null,count:0,state:null},n.set(i,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Ls(t){return'href="'+fi(t)+'"'}function Ko(t){return'link[rel="stylesheet"]['+t+"]"}function C_(t){return P({},t,{"data-precedence":t.precedence,precedence:null})}function AM(t,n,i,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Ve]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[Ve]=!0,n.onload=n.onerror=In.bind(null,n),Dn(n,"link",i),Ze(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Os(t){return'[src="'+fi(t)+'"]'}function Qo(t){return"script[async]"+t}function w_(t,n,i){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+fi(i.href)+'"]');if(r)return n.instance=r,Ze(r),r;var l=P({},i,{"data-href":i.href,"data-precedence":i.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Ze(r),Dn(r,"style",l),Lc(r,i.precedence,t),n.instance=r;case"stylesheet":l=Ls(i.href);var u=t.querySelector(Ko(l));if(u)return n.state.loading|=4,n.instance=u,Ze(u),u;r=C_(i),(l=xi.get(l))&&Kd(r,l),u=(t.ownerDocument||t).createElement("link"),Ze(u);var _=u;return _._p=new Promise(function(T,I){_.onload=T,_.onerror=I}),Dn(u,"link",r),n.state.loading|=4,Lc(u,i.precedence,t),n.instance=u;case"script":return u=Os(i.src),(l=t.querySelector(Qo(u)))?(n.instance=l,Ze(l),l):(r=i,(l=xi.get(u))&&(r=P({},i),Qd(r,l)),t=t.ownerDocument||t,l=t.createElement("script"),Ze(l),Dn(l,"link",r),t.head.appendChild(l),n.instance=l);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Lc(r,i.precedence,t));return n.instance}function Lc(t,n,i){for(var r=i.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=r.length?r[r.length-1]:null,u=l,_=0;_<r.length;_++){var T=r[_];if(T.dataset.precedence===n)u=T;else if(u!==l)break}u?u.parentNode.insertBefore(t,u.nextSibling):(n=i.nodeType===9?i.head:i,n.insertBefore(t,n.firstChild))}function Kd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Qd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Oc=null;function N_(t,n,i){if(Oc===null){var r=new Map,l=Oc=new Map;l.set(i,r)}else l=Oc,r=l.get(i),r||(r=new Map,l.set(i,r));if(r.has(t))return r;for(r.set(t,null),i=i.getElementsByTagName(t),l=0;l<i.length;l++){var u=i[l];if(!(u[je]||u[Tt]||t==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var _=u.getAttribute(n)||"";_=t+_;var T=r.get(_);T?T.push(u):r.set(_,[u])}}return r}function Jd(t,n,i){t=t.ownerDocument||t,t.head.insertBefore(i,n==="title"?t.querySelector("head > title"):null)}function RM(t,n,i){if(i===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function D_(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function U_(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function L_(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function O_(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=L_(n),t.suspenseyImages.push(n)),t=NM.bind(t),n.decode().then(t,t))}function CM(t,n,i,r){if(i.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var l=Ls(r.href),u=n.querySelector(Ko(l));if(u){n=u._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=Jo.bind(t),n.then(t,t)),i.state.loading|=4,i.instance=u,Ze(u);return}u=n.ownerDocument||n,r=C_(r),(l=xi.get(l))&&Kd(r,l),u=u.createElement("link"),Ze(u);var _=u;_._p=new Promise(function(T,I){_.onload=T,_.onerror=I}),Dn(u,"link",r),i.instance=u}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(i,n),(n=i.state.preload)&&(i.state.loading&3)===0&&(t.count++,i=Jo.bind(t),n.addEventListener("load",i),n.addEventListener("error",i))}}var Pc=0;function wM(t,n){return t.stylesheets&&t.count===0&&zc(t,t.stylesheets),0<t.count||0<t.imgCount?function(i){var r=setTimeout(function(){if(t.stylesheets&&zc(t,t.stylesheets),t.unsuspend){var u=t.unsuspend;t.unsuspend=null,u()}},6e4+n);0<t.imgBytes&&Pc===0&&(Pc=62500*YS());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&zc(t,t.stylesheets),t.unsuspend)){var u=t.unsuspend;t.unsuspend=null,u()}},(t.imgBytes>Pc?50:800)+n);return t.unsuspend=i,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(l)}}:null}function P_(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)zc(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function Jo(){this.count--,P_(this)}function NM(){this.imgCount--,P_(this)}var Ic=null;function zc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Ic=new Map,n.forEach(DM,t),Ic=null,Jo.call(t))}function DM(t,n){if(!(n.state.loading&4)){var i=Ic.get(t);if(i)var r=i.get(null);else{i=new Map,Ic.set(t,i);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<l.length;u++){var _=l[u];(_.nodeName==="LINK"||_.getAttribute("media")!=="not all")&&(i.set(_.dataset.precedence,_),r=_)}r&&i.set(null,r)}l=n.instance,_=l.getAttribute("data-precedence"),u=i.get(_)||r,u===r&&i.set(null,l),i.set(_,l),this.count++,r=Jo.bind(this),l.addEventListener("load",r),l.addEventListener("error",r),u?u.parentNode.insertBefore(l,u.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),n.state.loading|=4}}var Ps={$$typeof:ut,Provider:null,Consumer:null,_currentValue:se,_currentValue2:se,_threadCount:0};function UM(t,n,i,r,l,u,_,T,I){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ho(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ho(0),this.hiddenUpdates=ho(null),this.identifierPrefix=r,this.onUncaughtError=l,this.onCaughtError=u,this.onRecoverableError=_,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=I,this.transitionTypes=null,this.incompleteTransitions=new Map}function I_(t,n,i,r,l,u,_,T,I,W,at,pt){return t=new UM(t,n,i,_,I,W,at,pt,T),n=1,u===!0&&(n|=24),u=qn(3,null,null,n),t.current=u,u.stateNode=t,n=hf(),n.refCount++,t.pooledCache=n,n.refCount++,u.memoizedState={element:r,isDehydrated:i,cache:n},_f(u),t}function z_(t){return t?(t=os,t):os}function B_(t,n,i,r,l,u){l=z_(l),r.context===null?r.context=l:r.pendingContext=l,r=za(n),r.payload={element:i},u=u===void 0?null:u,u!==null&&(r.callback=u),i=Ba(t,r,n),i!==null&&(Kn(i,t,n),wo(i,t,n))}function F_(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var i=t.retryLane;t.retryLane=i!==0&&i<n?i:n}}function $d(t,n){F_(t,n),(t=t.alternate)&&F_(t,n)}function H_(t){if(t.tag===13||t.tag===31){var n=xr(t,67108864);n!==null&&Kn(n,t,67108864),$d(t,67108864)}}function G_(t){if(t.tag===13||t.tag===31){var n=si();n=lt(n);var i=xr(t,n);i!==null&&Kn(i,t,n),$d(t,n)}}var Is=!0;function LM(t,n,i,r){var l=Rt.T;Rt.T=null;var u=zt.p;try{zt.p=2,th(t,n,i,r)}finally{zt.p=u,Rt.T=l}}function OM(t,n,i,r){var l=Rt.T;Rt.T=null;var u=zt.p;try{zt.p=8,th(t,n,i,r)}finally{zt.p=u,Rt.T=l}}function th(t,n,i,r){if(Is){var l=eh(r);if(l===null)Pd(t,n,r,Bc,i),k_(t,r);else if(IM(l,t,n,i,r))r.stopPropagation();else if(k_(t,r),n&4&&-1<PM.indexOf(t)){for(;l!==null;){var u=Qe(l);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var _=Ii(u.pendingLanes);if(_!==0){var T=u;for(T.pendingLanes|=2,T.entangledLanes|=2;_;){var I=1<<31-Pn(_);T.entanglements[1]|=I,_&=~I}Yi(u),(Ue&6)===0&&(Ec=X()+500,jo(0))}}break;case 31:case 13:T=xr(u,2),T!==null&&Kn(T,u,2),Ac(),$d(u,2)}if(u=eh(r),u===null&&Pd(t,n,r,Bc,i),u===l)break;l=u}l!==null&&r.stopPropagation()}else Pd(t,n,r,null,i)}}function eh(t){return t=Fu(t),nh(t)}var Bc=null;function nh(t){if(Bc=null,t=Yt(t),t!==null){var n=f(t);if(n===null)t=null;else{var i=n.tag;if(i===13){if(t=d(n),t!==null)return t;t=null}else if(i===31){if(t=h(n),t!==null)return t;t=null}else if(i===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Bc=t,null}function V_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Pt()){case ft:return 2;case vt:return 8;case Ot:case It:return 32;case le:return 268435456;default:return 32}default:return 32}}var ih=!1,Ka=null,Qa=null,Ja=null,$o=new Map,tl=new Map,$a=[],PM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function k_(t,n){switch(t){case"focusin":case"focusout":Ka=null;break;case"dragenter":case"dragleave":Qa=null;break;case"mouseover":case"mouseout":Ja=null;break;case"pointerover":case"pointerout":$o.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":tl.delete(n.pointerId)}}function el(t,n,i,r,l,u){return t===null||t.nativeEvent!==u?(t={blockedOn:n,domEventName:i,eventSystemFlags:r,nativeEvent:u,targetContainers:[l]},n!==null&&(n=Qe(n),n!==null&&H_(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),t)}function IM(t,n,i,r,l){switch(n){case"focusin":return Ka=el(Ka,t,n,i,r,l),!0;case"dragenter":return Qa=el(Qa,t,n,i,r,l),!0;case"mouseover":return Ja=el(Ja,t,n,i,r,l),!0;case"pointerover":var u=l.pointerId;return $o.set(u,el($o.get(u)||null,t,n,i,r,l)),!0;case"gotpointercapture":return u=l.pointerId,tl.set(u,el(tl.get(u)||null,t,n,i,r,l)),!0}return!1}function X_(t){var n=Yt(t.target);if(n!==null){var i=f(n);if(i!==null){if(n=i.tag,n===13){if(n=d(i),n!==null){t.blockedOn=n,Et(t.priority,function(){G_(i)});return}}else if(n===31){if(n=h(i),n!==null){t.blockedOn=n,Et(t.priority,function(){G_(i)});return}}else if(n===3&&i.stateNode.current.memoizedState.isDehydrated){t.blockedOn=i.tag===3?i.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Fc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var i=eh(t.nativeEvent);if(i===null){i=t.nativeEvent;var r=new i.constructor(i.type,i);Bu=r,i.target.dispatchEvent(r),Bu=null}else return n=Qe(i),n!==null&&H_(n),t.blockedOn=i,!1;n.shift()}return!0}function j_(t,n,i){Fc(t)&&i.delete(n)}function zM(){ih=!1,Ka!==null&&Fc(Ka)&&(Ka=null),Qa!==null&&Fc(Qa)&&(Qa=null),Ja!==null&&Fc(Ja)&&(Ja=null),$o.forEach(j_),tl.forEach(j_)}function Hc(t,n){t.blockedOn===n&&(t.blockedOn=null,ih||(ih=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,zM)))}var Gc=null;function q_(t){Gc!==t&&(Gc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Gc===t&&(Gc=null);for(var n=0;n<t.length;n+=3){var i=t[n],r=t[n+1],l=t[n+2];if(typeof r!="function"){if(nh(r||i)===null)continue;break}var u=Qe(i);u!==null&&(t.splice(n,3),n-=3,Bf(u,{pending:!0,data:l,method:i.method,action:r},r,l))}}))}function zs(t){function n(I){return Hc(I,t)}Ka!==null&&Hc(Ka,t),Qa!==null&&Hc(Qa,t),Ja!==null&&Hc(Ja,t),$o.forEach(n),tl.forEach(n);for(var i=0;i<$a.length;i++){var r=$a[i];r.blockedOn===t&&(r.blockedOn=null)}for(;0<$a.length&&(i=$a[0],i.blockedOn===null);)X_(i),i.blockedOn===null&&$a.shift();if(i=(t.ownerDocument||t).$$reactFormReplay,i!=null)for(r=0;r<i.length;r+=3){var l=i[r],u=i[r+1],_=l[Dt]||null;if(typeof u=="function")_||q_(i);else if(_){var T=null;if(u&&u.hasAttribute("formAction")){if(l=u,_=u[Dt]||null)T=_.formAction;else if(nh(l)!==null)continue}else T=_.action;typeof T=="function"?i[r+1]=T:(i.splice(r,3),r-=3),q_(i)}}}function Y_(){function t(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(_){return l=_})},focusReset:"manual",scroll:"manual"})}function n(){l!==null&&(l(),l=null),r||setTimeout(i,20)}function i(){if(!r&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(i,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),l!==null&&(l(),l=null)}}}function ah(t){this._internalRoot=t}Vc.prototype.render=ah.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var i=n.current,r=si();B_(i,r,t,n,null,null)},Vc.prototype.unmount=ah.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;B_(t.current,2,null,t,null,null),Ac(),n[Jt]=null}};function Vc(t){this._internalRoot=t}Vc.prototype.unstable_scheduleHydration=function(t){if(t){var n=$();t={blockedOn:null,target:t,priority:n};for(var i=0;i<$a.length&&n!==0&&n<$a[i].priority;i++);$a.splice(i,0,t),i===0&&X_(t)}};var W_=e.version;if(W_!=="19.3.1")throw Error(s(527,W_,"19.3.1"));zt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=g(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var BM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Rt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var kc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!kc.isDisabled&&kc.supportsFiber)try{Te=kc.inject(BM),We=kc}catch{}}return il.createRoot=function(t,n){if(!c(t))throw Error(s(299));var i=!1,r="",l=z0,u=B0,_=F0;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(l=n.onUncaughtError),n.onCaughtError!==void 0&&(u=n.onCaughtError),n.onRecoverableError!==void 0&&(_=n.onRecoverableError)),n=I_(t,1,!1,null,null,i,r,null,l,u,_,Y_),t[Jt]=n.current,Od(t),new ah(n)},il.hydrateRoot=function(t,n,i){if(!c(t))throw Error(s(299));var r=!1,l="",u=z0,_=B0,T=F0,I=null;return i!=null&&(i.unstable_strictMode===!0&&(r=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onUncaughtError!==void 0&&(u=i.onUncaughtError),i.onCaughtError!==void 0&&(_=i.onCaughtError),i.onRecoverableError!==void 0&&(T=i.onRecoverableError),i.formState!==void 0&&(I=i.formState)),n=I_(t,1,!0,n,i??null,r,l,I,u,_,T,Y_),n.context=z_(null),i=n.current,r=si(),r=lt(r),l=za(r),l.callback=null,Ba(i,l,r),i=r,n.current.lanes=i,gr(n,i),Yi(n),t[Jt]=n.current,Od(t),new Vc(n)},il.version="19.3.1",il}var av;function WM(){if(av)return oh.exports;av=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),oh.exports=YM(),oh.exports}var ZM=WM();/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KM=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),QM=o=>o.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,a,s)=>s?s.toUpperCase():a.toLowerCase()),rv=o=>{const e=QM(o);return e.charAt(0).toUpperCase()+e.slice(1)},fx=(...o)=>o.filter((e,a,s)=>!!e&&e.trim()!==""&&s.indexOf(e)===a).join(" ").trim(),JM=o=>{for(const e in o)if(e.startsWith("aria-")||e==="role"||e==="title")return!0};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var $M={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tE=Bt.forwardRef(({color:o="currentColor",size:e=24,strokeWidth:a=2,absoluteStrokeWidth:s,className:c="",children:f,iconNode:d,...h},m)=>Bt.createElement("svg",{ref:m,...$M,width:e,height:e,stroke:o,strokeWidth:s?Number(a)*24/Number(e):a,className:fx("lucide",c),...!f&&!JM(h)&&{"aria-hidden":"true"},...h},[...d.map(([g,v])=>Bt.createElement(g,v)),...Array.isArray(f)?f:[f]]));/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pe=(o,e)=>{const a=Bt.forwardRef(({className:s,...c},f)=>Bt.createElement(tE,{ref:f,iconNode:e,className:fx(`lucide-${KM(rv(o))}`,`lucide-${o}`,s),...c}));return a.displayName=rv(o),a};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eE=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]],nE=Pe("activity",eE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iE=[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]],dx=Pe("book-open",iE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aE=[["path",{d:"M12 8V4H8",key:"hb8ula"}],["rect",{width:"16",height:"12",x:"4",y:"8",rx:"2",key:"enze0r"}],["path",{d:"M2 14h2",key:"vft8re"}],["path",{d:"M20 14h2",key:"4cs60a"}],["path",{d:"M15 13v2",key:"1xurst"}],["path",{d:"M9 13v2",key:"rq6x2g"}]],rE=Pe("bot",aE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sE=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]],oE=Pe("box",sE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lE=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],cE=Pe("check",lE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uE=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],fE=Pe("circle-check",uE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dE=[["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M17 20v2",key:"1rnc9c"}],["path",{d:"M17 2v2",key:"11trls"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M2 17h2",key:"7oei6x"}],["path",{d:"M2 7h2",key:"asdhe0"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"M20 17h2",key:"1fpfkl"}],["path",{d:"M20 7h2",key:"1o8tra"}],["path",{d:"M7 20v2",key:"4gnj0m"}],["path",{d:"M7 2v2",key:"1i4yhu"}],["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2",key:"1vbyd7"}],["rect",{x:"8",y:"8",width:"8",height:"8",rx:"1",key:"z9xiuo"}]],hE=Pe("cpu",dE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pE=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12",key:"l9bcsi"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12",key:"13hhkx"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2",key:"10w3f3"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18",key:"15g9kq"}]],mE=Pe("crosshair",pE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gE=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],_E=Pe("download",gE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vE=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]],xE=Pe("external-link",vE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yE=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M7 3v18",key:"bbkbws"}],["path",{d:"M3 7.5h4",key:"zfgn84"}],["path",{d:"M3 12h18",key:"1i2n21"}],["path",{d:"M3 16.5h4",key:"1230mu"}],["path",{d:"M17 3v18",key:"in4fa5"}],["path",{d:"M17 7.5h4",key:"myr1c1"}],["path",{d:"M17 16.5h4",key:"go4c1d"}]],sv=Pe("film",yE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SE=[["line",{x1:"6",x2:"10",y1:"11",y2:"11",key:"1gktln"}],["line",{x1:"8",x2:"8",y1:"9",y2:"13",key:"qnk9ow"}],["line",{x1:"15",x2:"15.01",y1:"12",y2:"12",key:"krot7o"}],["line",{x1:"18",x2:"18.01",y1:"10",y2:"10",key:"1lcuu1"}],["path",{d:"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z",key:"mfqc10"}]],ME=Pe("gamepad-2",SE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const EE=[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2",key:"8i5ue5"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2",key:"1b9ql8"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12",key:"1jonct"}]],bE=Pe("link-2",EE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TE=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"m21 3-7 7",key:"1l2asr"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M9 21H3v-6",key:"wtvkvv"}]],AE=Pe("maximize-2",TE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RE=[["path",{d:"m14 10 7-7",key:"oa77jy"}],["path",{d:"M20 10h-6V4",key:"mjg0md"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M4 14h6v6",key:"rmj7iw"}]],CE=Pe("minimize-2",RE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wE=[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]],Dp=Pe("play",wE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NE=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],hx=Pe("plus",NE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DE=[["path",{d:"M4.9 19.1C1 15.2 1 8.8 4.9 4.9",key:"1vaf9d"}],["path",{d:"M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5",key:"u1ii0m"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}],["path",{d:"M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5",key:"1j5fej"}],["path",{d:"M19.1 4.9C23 8.8 23 15.1 19.1 19",key:"10b0cb"}]],UE=Pe("radio",DE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LE=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],px=Pe("rotate-ccw",LE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OE=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",key:"1p45f6"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}]],PE=Pe("rotate-cw",OE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IE=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],zE=Pe("search",IE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BE=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]],mx=Pe("send",BE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FE=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],dr=Pe("sparkles",FE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HE=[["path",{d:"M12 19h8",key:"baeox8"}],["path",{d:"m4 17 6-6-6-6",key:"1yngyt"}]],GE=Pe("terminal",HE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VE=[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]],gx=Pe("trash-2",VE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kE=[["path",{d:"M6 9H4.5a2.5 2.5 0 0 1 0-5H6",key:"17hqa7"}],["path",{d:"M18 9h1.5a2.5 2.5 0 0 0 0-5H18",key:"lmptdp"}],["path",{d:"M4 22h16",key:"57wxv0"}],["path",{d:"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22",key:"1nw9bq"}],["path",{d:"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22",key:"1np0yb"}],["path",{d:"M18 2H6v7a6 6 0 0 0 12 0V2Z",key:"u46fv3"}]],XE=Pe("trophy",kE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jE=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],qE=Pe("volume-2",jE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YE=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]],WE=Pe("volume-x",YE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZE=[["path",{d:"M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"knzxuh"}],["path",{d:"M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"2jd2cc"}],["path",{d:"M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"rd2r6e"}]],KE=Pe("waves",ZE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QE=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],_x=Pe("zap",QE),JE=({id:o,title:e,subtitle:a,badge:s,tierBadge:c,accent:f="from-cyan-500/20 to-blue-500/10 border-cyan-500/30",expanded:d,onToggleExpand:h,children:m})=>{const[g,v]=Bt.useState(!1),p=()=>{var E;const x=o.replace(/^orig-/,""),M=`${window.location.origin}/?app=${encodeURIComponent(x)}`;(E=navigator.clipboard)==null||E.writeText(M).catch(()=>{}),v(!0),setTimeout(()=>v(!1),1500)};return z.jsxs("section",{id:`pod-${o}`,className:`group relative flex flex-col rounded-2xl border bg-[#090e1c]/90 backdrop-blur-xl shadow-2xl transition-all duration-300 ${d?"fixed inset-2 z-50 border-cyan-400/70 shadow-[0_0_80px_rgba(0,229,255,0.28)]":`border-slate-800/90 hover:border-cyan-400/40 ${f}`}`,children:[z.jsxs("header",{className:"flex items-center justify-between gap-3 border-b border-slate-800/80 px-4 py-3 bg-slate-950/60 rounded-t-2xl",children:[z.jsxs("div",{className:"flex items-center gap-3 min-w-0",children:[z.jsx("span",{className:"h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]"}),z.jsxs("div",{className:"min-w-0",children:[z.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[z.jsx("h2",{className:"font-display text-sm sm:text-base font-bold tracking-wider text-white truncate",children:e}),z.jsx("span",{className:"rounded-full bg-slate-800/90 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-cyan-300 border border-cyan-500/25",children:s}),c&&z.jsxs("span",{className:"inline-flex items-center gap-1 rounded-full bg-violet-950/70 px-2 py-0.5 font-mono text-[10px] text-violet-300 border border-violet-500/30",children:[z.jsx(dr,{className:"w-2.5 h-2.5"}),c]})]}),z.jsx("p",{className:"text-xs text-slate-400 truncate",children:a})]})]}),z.jsxs("div",{className:"flex items-center gap-1.5 shrink-0",children:[z.jsxs("button",{type:"button",onClick:p,title:"Copy direct ?app= share link",className:"rounded-lg border border-slate-700/80 bg-slate-900/80 px-2 py-1.5 font-mono text-[10px] text-slate-300 hover:border-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer flex items-center gap-1",children:[g?z.jsx(cE,{className:"w-3 h-3 text-emerald-400"}):z.jsx(bE,{className:"w-3 h-3"}),g?"COPIED":"LINK"]}),z.jsx("button",{type:"button",onClick:()=>h(o),title:d?"Exit theater mode":"Play / Expand fullscreen",className:"rounded-lg border border-cyan-500/40 bg-slate-900/90 px-2.5 py-1.5 font-mono text-[11px] font-semibold text-cyan-300 hover:bg-cyan-400 hover:text-black transition-colors cursor-pointer flex items-center gap-1.5",children:d?z.jsxs(z.Fragment,{children:[z.jsx(CE,{className:"w-3.5 h-3.5"})," EXIT"]}):z.jsxs(z.Fragment,{children:[z.jsx(AE,{className:"w-3.5 h-3.5"})," PLAY"]})})]})]}),z.jsx("div",{className:`flex-1 overflow-auto p-3 sm:p-4 ${d?"h-[calc(100vh-5rem)] flex flex-col":"min-h-[380px] max-h-[520px]"}`,children:m})]})},$E=({onStartArcade:o})=>{const[e,a]=Bt.useState("gbc"),[s,c]=Bt.useState(!0);return z.jsxs("div",{className:"flex flex-col h-full gap-3",children:[z.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[z.jsxs("div",{className:"flex items-center gap-1.5",children:[z.jsxs("button",{type:"button",onClick:()=>a("gbc"),className:`px-3 py-1.5 rounded-lg font-mono text-xs flex items-center gap-1.5 cursor-pointer transition ${e==="gbc"?"bg-amber-400 text-black font-bold":"bg-slate-900 text-slate-300 border border-slate-700 hover:border-amber-400/50"}`,children:[z.jsx(ME,{className:"w-3.5 h-3.5"})," GBC BOOT"]}),z.jsxs("button",{type:"button",onClick:()=>a("minimax"),className:`px-3 py-1.5 rounded-lg font-mono text-xs flex items-center gap-1.5 cursor-pointer transition ${e==="minimax"?"bg-cyan-400 text-black font-bold":"bg-slate-900 text-slate-300 border border-slate-700 hover:border-cyan-400/50"}`,children:[z.jsx(sv,{className:"w-3.5 h-3.5"})," MINIMAX H3 (47s)"]}),z.jsxs("button",{type:"button",onClick:()=>a("gemini"),className:`px-3 py-1.5 rounded-lg font-mono text-xs flex items-center gap-1.5 cursor-pointer transition ${e==="gemini"?"bg-pink-500 text-white font-bold":"bg-slate-900 text-slate-300 border border-slate-700 hover:border-pink-400/50"}`,children:[z.jsx(sv,{className:"w-3.5 h-3.5"})," GEMINI OMNI (47s)"]})]}),e!=="gbc"&&z.jsxs("button",{type:"button",onClick:()=>c(f=>!f),className:"px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono text-slate-300 flex items-center gap-1 cursor-pointer hover:border-cyan-400",children:[s?z.jsx(WE,{className:"w-3.5 h-3.5"}):z.jsx(qE,{className:"w-3.5 h-3.5"}),s?"MUTED":"SOUND ON"]})]}),z.jsxs("div",{className:"relative flex-1 min-h-[260px] rounded-xl overflow-hidden border border-slate-800 bg-black flex items-center justify-center",children:[e==="gbc"&&z.jsxs("div",{className:"relative w-full h-full flex flex-col items-center justify-center bg-black p-2",children:[z.jsx("img",{src:"/media/gbc-press-start.png",alt:"Game Boy Color Press Start",className:"max-h-[260px] w-auto object-contain rounded-lg shadow-[0_0_30px_rgba(168,85,247,0.35)]"}),z.jsx("button",{type:"button",onClick:o,className:"mt-3 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-400 via-pink-500 to-cyan-400 text-black font-display text-xs font-black tracking-widest hover:scale-105 transition cursor-pointer shadow-lg",children:"> PRESS START (JUMP TO ARCADE)"})]}),e==="minimax"&&z.jsx("video",{src:"/media/minimax-reel.mp4",controls:!0,autoPlay:!0,loop:!0,muted:s,playsInline:!0,className:"w-full h-full max-h-[340px] object-contain bg-black"},"minimax"),e==="gemini"&&z.jsx("video",{src:"/media/gemini-omni-reel.mp4",controls:!0,autoPlay:!0,loop:!0,muted:s,playsInline:!0,className:"w-full h-full max-h-[340px] object-contain bg-black"},"gemini")]})]})},On="https://147-224-158-118.sslip.io/api",jn={swarm:"yaeger_offline_swarm_tasks",mynow:"yaeger_offline_mynow",scores:"yaeger_offline_scores"};function hr(o,e){try{const a=localStorage.getItem(o);return a?JSON.parse(a):e}catch{return e}}function Qr(o,e){try{localStorage.setItem(o,JSON.stringify(e))}catch{}}async function t1(){const o=await fetch(`${On}/health`);if(!o.ok)throw new Error(`Health check failed: ${o.status}`);return o.json()}async function gl(o,e,a={}){var s;try{const c=await fetch(`${On}/llm/chat`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({taskType:o,messages:e,temperature:a.temperature??.6,max_tokens:a.max_tokens??1200})}),f=await c.json();if(!c.ok)throw new Error(f.error||`LLM error ${c.status}`);return f}catch{const c=((s=e[e.length-1])==null?void 0:s.content)||"";return{content:`[Local Offline Fallback · ${o}] Received: "${c.slice(0,120)}". Connect Oracle VPS (${On}) for live Groq/Mistral/NVIDIA inference.`,model:"local-fallback",routedTier:`offline-${o}`}}}const Tu=[{id:"local-1",title:"Showcase Arena Unified on GitHub Pages",description:"All historical apps running under yaegerbomb42.github.io with VPS + localStorage sync.",status:"done",agent:"orchestrator",priority:"high",createdAt:new Date().toISOString()}];async function e1(){try{const a=(await(await fetch(`${On}/swarm/board`)).json()).tasks||[];return Qr(jn.swarm,a),a}catch{return hr(jn.swarm,Tu)}}async function vx(o){try{return(await(await fetch(`${On}/swarm/board`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(o)})).json()).task}catch{const e={id:"local-"+Date.now(),title:o.title||"Untitled Task",description:o.description||"",status:o.status||"open",agent:o.agent||"unassigned",priority:o.priority||"medium",createdAt:new Date().toISOString()},a=hr(jn.swarm,Tu);return Qr(jn.swarm,[e,...a]),e}}async function n1(o,e){try{return(await(await fetch(`${On}/swarm/board/${o}`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)})).json()).task}catch{const s=hr(jn.swarm,Tu).map(c=>c.id===o?{...c,...e}:c);return Qr(jn.swarm,s),s.find(c=>c.id===o)||{id:o,...e}}}async function i1(o){try{await fetch(`${On}/swarm/board/${o}`,{method:"DELETE"})}catch{const e=hr(jn.swarm,Tu);Qr(jn.swarm,e.filter(a=>a.id!==o))}}async function a1(o){try{return(await fetch(`${On}/swarm/decompose`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({goal:o})})).json()}catch{return{created:[await vx({title:o.slice(0,80),description:"Offline decomposed task",agent:"coder",priority:"high"})],routedTier:"offline-fallback",model:"local"}}}const xx={tallies:[{id:"focus",label:"Deep Focus",count:12,color:"#00e5ff"},{id:"build",label:"Shipping Code",count:19,color:"#39ff14"},{id:"explore",label:"Exploring 3D/AI",count:8,color:"#ffd38a"},{id:"chill",label:"Vibe & Recharge",count:5,color:"#ff2e93"}],notes:[]};async function r1(){try{const e=await(await fetch(`${On}/mynow/tally`)).json();return Qr(jn.mynow,e),e}catch{return hr(jn.mynow,xx)}}async function s1(o,e){try{return(await fetch(`${On}/mynow/tally`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:o,note:e})})).json()}catch{const a=hr(jn.mynow,xx),s=a.tallies.map(d=>d.id===o?{...d,count:d.count+1}:d),c=e?[{id:String(Date.now()),text:e,tag:o,createdAt:new Date().toISOString()},...a.notes]:a.notes,f={tallies:s,notes:c};return Qr(jn.mynow,f),f}}async function o1(){try{return(await fetch(`${On}/mynow/insight`,{method:"POST"})).json()}catch{return{content:"Local pulse steady — shipping momentum remains highest across active tallies.",model:"local-fallback",routedTier:"offline"}}}async function l1(o){try{return(await fetch(`${On}/3d/generate`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({prompt:o})})).json()}catch{return{scene:{name:o,objects:[{type:"box",pos:[0,1,0],scale:[2,2,2],rot:[0,.4,0],color:"#00e5ff",label:"Core"},{type:"torus",pos:[0,2.5,0],scale:[1.5,1.5,1.5],rot:[1.2,0,0],color:"#ff2e93",label:"Halo"}]},routedTier:"offline-fallback",model:"local"}}}async function ov(o){try{const e=o?`${On}/games/scores?game=${encodeURIComponent(o)}`:`${On}/games/scores`;return(await(await fetch(e)).json()).scores||[]}catch{const e=hr(jn.scores,[]);return o?e.filter(a=>a.game===o):e}}async function yx(o){try{return(await fetch(`${On}/games/scores`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(o)})).json()}catch{const e={...o,id:String(Date.now()),createdAt:new Date().toISOString()},a=[e,...hr(jn.scores,[])].sort((s,c)=>c.score-s.score).slice(0,50);return Qr(jn.scores,a),{entry:e}}}async function c1(o,e=1){try{return(await fetch(`${On}/games/mission`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({game:o,level:e})})).json()}catch{return{mission:{codename:`SECTOR-${e}42`,briefing:`Clear wave ${e} in ${o}.`,modifier:"Offline Overdrive",enemySpeed:1.1,waveBonus:200},routedTier:"offline-fallback",model:"local"}}}function lv(o=220,e=.08){try{const a=window.AudioContext||window.webkitAudioContext,s=new a,c=s.createOscillator(),f=s.createGain();c.type="sawtooth",c.frequency.setValueAtTime(o,s.currentTime),c.frequency.exponentialRampToValueAtTime(55,s.currentTime+e),f.gain.setValueAtTime(.12,s.currentTime),f.gain.exponentialRampToValueAtTime(.001,s.currentTime+e),c.connect(f),f.connect(s.destination),c.start(),c.stop(s.currentTime+e)}catch{}}const u1=()=>{const o=Bt.useRef(null),[e,a]=Bt.useState(!1),[s,c]=Bt.useState(0),[f,d]=Bt.useState(100),[h,m]=Bt.useState(1),[g,v]=Bt.useState(null),[p,x]=Bt.useState([]),[M,E]=Bt.useState(!1),A=Bt.useRef({px:260,py:160,hp:100,score:0,wave:1,keys:new Set,mouse:{x:300,y:160},bullets:[],enemies:[],particles:[],enemySpeedMult:1,spawnTimer:0});Bt.useEffect(()=>{ov("stickshot").then(x).catch(()=>{})},[]);const S=async()=>{E(!0);try{const L=await c1("stickshot",h);L.mission&&(v(L.mission),A.current.enemySpeedMult=Number(L.mission.enemySpeed||1.1))}catch{}finally{E(!1)}},y=()=>{A.current={px:260,py:160,hp:100,score:0,wave:1,keys:new Set,mouse:{x:300,y:160},bullets:[],enemies:[],particles:[],enemySpeedMult:(g==null?void 0:g.enemySpeed)||1,spawnTimer:0},c(0),d(100),m(1),a(!0)};Bt.useEffect(()=>{if(!e)return;const L=o.current;if(!L)return;const b=L.getContext("2d");if(!b)return;const k=R=>{["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"].includes(R.key.toLowerCase())&&A.current.keys.add(R.key.toLowerCase())},B=R=>A.current.keys.delete(R.key.toLowerCase());window.addEventListener("keydown",k),window.addEventListener("keyup",B);let P=0;const H=()=>{const R=A.current,w=L.width,F=L.height,ot=3.2;if((R.keys.has("w")||R.keys.has("arrowup"))&&(R.py-=ot),(R.keys.has("s")||R.keys.has("arrowdown"))&&(R.py+=ot),(R.keys.has("a")||R.keys.has("arrowleft"))&&(R.px-=ot),(R.keys.has("d")||R.keys.has("arrowright"))&&(R.px+=ot),R.px=Math.max(16,Math.min(w-16,R.px)),R.py=Math.max(16,Math.min(F-16,R.py)),R.spawnTimer+=1,R.spawnTimer>Math.max(22,60-R.wave*4)){R.spawnTimer=0;const Q=Math.floor(Math.random()*4),ut=Q===0?0:Q===1?w:Math.random()*w,j=Q===2?0:Q===3?F:Math.random()*F;R.enemies.push({x:ut,y:j,speed:(1+R.wave*.12)*R.enemySpeedMult,hp:1})}R.bullets=R.bullets.filter(Q=>(Q.x+=Q.vx,Q.y+=Q.vy,Q.x>=0&&Q.x<=w&&Q.y>=0&&Q.y<=F));for(let Q=R.enemies.length-1;Q>=0;Q--){const ut=R.enemies[Q],j=Math.atan2(R.py-ut.y,R.px-ut.x);if(ut.x+=Math.cos(j)*ut.speed,ut.y+=Math.sin(j)*ut.speed,Math.hypot(ut.x-R.px,ut.y-R.py)<16){if(R.enemies.splice(Q,1),R.hp-=20,d(Math.max(0,R.hp)),lv(110,.14),R.hp<=0){a(!1),yx({game:"stickshot",player:"yaeger",score:R.score,meta:`Wave ${R.wave}`}).then(()=>ov("stickshot").then(x)).catch(()=>{});return}continue}for(let st=R.bullets.length-1;st>=0;st--){const J=R.bullets[st];if(Math.hypot(ut.x-J.x,ut.y-J.y)<14){R.bullets.splice(st,1),R.enemies.splice(Q,1),R.score+=100;const xt=Math.floor(R.score/800)+1;xt!==R.wave&&(R.wave=xt,m(xt)),c(R.score);for(let St=0;St<8;St++){const Ft=Math.random()*Math.PI*2;R.particles.push({x:ut.x,y:ut.y,vx:Math.cos(Ft)*3,vy:Math.sin(Ft)*3,life:18,color:"#ff2e93"})}break}}}b.fillStyle="#06080f",b.fillRect(0,0,w,F),b.strokeStyle="rgba(0,229,255,0.08)";for(let Q=0;Q<w;Q+=32)b.beginPath(),b.moveTo(Q,0),b.lineTo(Q,F),b.stroke();for(let Q=0;Q<F;Q+=32)b.beginPath(),b.moveTo(0,Q),b.lineTo(w,Q),b.stroke();const rt=Math.atan2(R.mouse.y-R.py,R.mouse.x-R.px);b.strokeStyle="#00e5ff",b.lineWidth=2.2,b.beginPath(),b.arc(R.px,R.py-8,5,0,Math.PI*2),b.stroke(),b.beginPath(),b.moveTo(R.px,R.py-3),b.lineTo(R.px,R.py+8),b.moveTo(R.px,R.py+8),b.lineTo(R.px-5,R.py+16),b.moveTo(R.px,R.py+8),b.lineTo(R.px+5,R.py+16),b.moveTo(R.px,R.py),b.lineTo(R.px+Math.cos(rt)*14,R.py+Math.sin(rt)*14),b.stroke(),b.strokeStyle="#ff2e93";for(const Q of R.enemies)b.beginPath(),b.arc(Q.x,Q.y-6,4.5,0,Math.PI*2),b.stroke(),b.beginPath(),b.moveTo(Q.x,Q.y-1.5),b.lineTo(Q.x,Q.y+8),b.moveTo(Q.x-5,Q.y+2),b.lineTo(Q.x+5,Q.y+2),b.stroke();b.fillStyle="#39ff14";for(const Q of R.bullets)b.beginPath(),b.arc(Q.x,Q.y,3,0,Math.PI*2),b.fill();R.particles=R.particles.filter(Q=>(Q.x+=Q.vx,Q.y+=Q.vy,Q.life-=1,b.fillStyle=Q.color,b.globalAlpha=Math.max(0,Q.life/18),b.fillRect(Q.x,Q.y,2.5,2.5),b.globalAlpha=1,Q.life>0)),P=requestAnimationFrame(H)};return P=requestAnimationFrame(H),()=>{cancelAnimationFrame(P),window.removeEventListener("keydown",k),window.removeEventListener("keyup",B)}},[e]);const U=L=>{if(!e||!o.current)return;const b=o.current.getBoundingClientRect(),k=(L.clientX-b.left)/b.width*o.current.width,B=(L.clientY-b.top)/b.height*o.current.height,P=A.current,H=Math.atan2(B-P.py,k-P.px);P.bullets.push({x:P.px,y:P.py,vx:Math.cos(H)*8.5,vy:Math.sin(H)*8.5}),lv(340,.06)};return z.jsxs("div",{className:"flex flex-col gap-3 h-full",children:[z.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 text-xs font-mono",children:[z.jsxs("div",{className:"flex items-center gap-3",children:[z.jsxs("span",{className:"text-cyan-300",children:["SCORE: ",z.jsx("b",{children:s})]}),z.jsxs("span",{className:"text-emerald-300",children:["HP: ",z.jsx("b",{children:f})]}),z.jsxs("span",{className:"text-amber-300",children:["WAVE: ",z.jsx("b",{children:h})]})]}),z.jsxs("div",{className:"flex items-center gap-2",children:[z.jsxs("button",{type:"button",onClick:S,disabled:M,className:"px-2.5 py-1 rounded-lg bg-violet-950/80 border border-violet-500/40 text-violet-200 hover:bg-violet-900 flex items-center gap-1 cursor-pointer",children:[z.jsx(dr,{className:"w-3 h-3"})," ",M?"BRIEFING...":"AI MISSION"]}),z.jsxs("button",{type:"button",onClick:y,className:"px-2.5 py-1 rounded-lg bg-cyan-400 text-black font-bold hover:bg-cyan-300 flex items-center gap-1 cursor-pointer",children:[e?z.jsx(px,{className:"w-3 h-3"}):z.jsx(Dp,{className:"w-3 h-3"}),e?"RESTART":"DEPLOY"]})]})]}),g&&z.jsxs("div",{className:"rounded-lg bg-slate-900/90 border border-violet-500/30 px-3 py-1.5 text-xs text-slate-300",children:[z.jsxs("span",{className:"font-mono text-violet-300 font-bold",children:["[",g.codename,"]"]})," ",g.briefing]}),z.jsxs("div",{className:"relative rounded-xl overflow-hidden border border-slate-800 bg-[#06080f]",children:[z.jsx("canvas",{ref:o,width:520,height:260,onClick:U,onMouseMove:L=>{if(!o.current)return;const b=o.current.getBoundingClientRect();A.current.mouse={x:(L.clientX-b.left)/b.width*o.current.width,y:(L.clientY-b.top)/b.height*o.current.height}},className:"w-full h-[220px] cursor-crosshair block"}),!e&&z.jsxs("div",{className:"absolute inset-0 bg-black/65 backdrop-blur-xs flex flex-col items-center justify-center gap-2 text-center p-4",children:[z.jsx(mE,{className:"w-8 h-8 text-cyan-400"}),z.jsx("p",{className:"font-display text-sm text-white",children:"STICKSHOT: FRACTURE PROTOCOL"}),z.jsx("p",{className:"text-xs text-slate-400",children:"WASD / Arrows to move · Click to fire"}),z.jsx("button",{type:"button",onClick:y,className:"mt-1 px-4 py-1.5 rounded-full bg-cyan-400 text-black font-mono text-xs font-bold cursor-pointer",children:"START RUN"})]})]}),z.jsxs("div",{className:"flex items-center gap-2 text-[11px] font-mono text-slate-400 overflow-x-auto",children:[z.jsx(XE,{className:"w-3.5 h-3.5 text-amber-400 shrink-0"}),p.slice(0,4).map(L=>z.jsxs("span",{className:"shrink-0 rounded bg-slate-900 px-2 py-0.5 border border-slate-800",children:[L.player,": ",z.jsx("b",{className:"text-amber-300",children:L.score})]},L.id))]})]})},f1=()=>{const o=Bt.useRef(null),[e,a]=Bt.useState(!1),[s,c]=Bt.useState(0),[f,d]=Bt.useState(1),h=Bt.useRef({paddleX:210,ball:{x:250,y:190,vx:3.2,vy:-3.2},bricks:[],score:0,combo:1}),m=()=>{const v=["#00e5ff","#39ff14","#ffd38a","#ff2e93"],p=[];for(let x=0;x<4;x++)for(let M=0;M<8;M++)p.push({x:18+M*59,y:20+x*22,w:52,h:14,alive:!0,color:v[x]});return p},g=()=>{h.current={paddleX:210,ball:{x:250,y:190,vx:3.1,vy:-3.3},bricks:m(),score:0,combo:1},c(0),d(1),a(!0)};return Bt.useEffect(()=>{if(!e)return;const v=o.current;if(!v)return;const p=v.getContext("2d");if(!p)return;let x=0;const M=()=>{const E=h.current,A=v.width,S=v.height;if(E.ball.x+=E.ball.vx,E.ball.y+=E.ball.vy,(E.ball.x<7||E.ball.x>A-7)&&(E.ball.vx*=-1),E.ball.y<7&&(E.ball.vy*=-1),E.ball.y>=S-22&&E.ball.y<=S-10&&E.ball.x>=E.paddleX&&E.ball.x<=E.paddleX+86&&E.ball.vy>0){const U=(E.ball.x-(E.paddleX+43))/43;E.ball.vx=U*4.6,E.ball.vy=-Math.abs(E.ball.vy)*1.02,E.combo=1,d(1)}let y=0;for(const U of E.bricks)U.alive&&(y++,E.ball.x>U.x&&E.ball.x<U.x+U.w&&E.ball.y>U.y&&E.ball.y<U.y+U.h&&(U.alive=!1,E.ball.vy*=-1,E.score+=50*E.combo,E.combo=Math.min(8,E.combo+1),c(E.score),d(E.combo)));if(y===0&&(E.bricks=m()),E.ball.y>S+10){a(!1),yx({game:"pulsebreaker",player:"yaeger",score:E.score,meta:`Combo x${E.combo}`}).catch(()=>{});return}p.fillStyle="#060812",p.fillRect(0,0,A,S);for(const U of E.bricks)U.alive&&(p.fillStyle=U.color,p.fillRect(U.x,U.y,U.w,U.h));p.fillStyle="#00e5ff",p.fillRect(E.paddleX,S-16,86,8),p.fillStyle="#ffffff",p.beginPath(),p.arc(E.ball.x,E.ball.y,6,0,Math.PI*2),p.fill(),x=requestAnimationFrame(M)};return x=requestAnimationFrame(M),()=>cancelAnimationFrame(x)},[e]),z.jsxs("div",{className:"flex flex-col gap-3 h-full",children:[z.jsxs("div",{className:"flex items-center justify-between text-xs font-mono",children:[z.jsxs("div",{className:"flex items-center gap-3",children:[z.jsxs("span",{className:"text-pink-300",children:["SCORE: ",z.jsx("b",{children:s})]}),z.jsxs("span",{className:"text-cyan-300",children:["COMBO: ",z.jsxs("b",{children:["x",f]})]})]}),z.jsxs("button",{type:"button",onClick:g,className:"px-2.5 py-1 rounded-lg bg-pink-500 text-white font-bold hover:bg-pink-400 flex items-center gap-1 cursor-pointer",children:[e?z.jsx(px,{className:"w-3 h-3"}):z.jsx(Dp,{className:"w-3 h-3"}),e?"RESET":"PLAY"]})]}),z.jsxs("div",{className:"relative rounded-xl overflow-hidden border border-slate-800 bg-[#060812]",children:[z.jsx("canvas",{ref:o,width:500,height:250,onMouseMove:v=>{if(!o.current)return;const p=o.current.getBoundingClientRect(),x=(v.clientX-p.left)/p.width*o.current.width;h.current.paddleX=Math.max(0,Math.min(414,x-43))},className:"w-full h-[220px] block cursor-ew-resize"}),!e&&z.jsxs("div",{className:"absolute inset-0 bg-black/65 backdrop-blur-xs flex flex-col items-center justify-center gap-2",children:[z.jsx(_x,{className:"w-7 h-7 text-pink-400"}),z.jsx("p",{className:"font-display text-sm text-white",children:"PULSEBREAKER"}),z.jsx("p",{className:"text-xs text-slate-400",children:"Move mouse to steer neon paddle"}),z.jsx("button",{type:"button",onClick:g,className:"mt-1 px-4 py-1.5 rounded-full bg-pink-500 text-white font-mono text-xs font-bold cursor-pointer",children:"LAUNCH PULSE"})]})]})]})};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Up="176",d1=0,cv=1,h1=2,Sx=1,p1=2,Ma=3,ur=0,Jn=1,Ea=2,lr=0,$s=1,uv=2,fv=3,dv=4,m1=5,jr=100,g1=101,_1=102,v1=103,x1=104,y1=200,S1=201,M1=202,E1=203,kh=204,Xh=205,b1=206,T1=207,A1=208,R1=209,C1=210,w1=211,N1=212,D1=213,U1=214,jh=0,qh=1,Yh=2,eo=3,Wh=4,Zh=5,Kh=6,Qh=7,Mx=0,L1=1,O1=2,cr=0,P1=1,I1=2,z1=3,B1=4,F1=5,H1=6,G1=7,Ex=300,no=301,io=302,Jh=303,$h=304,Au=306,tp=1e3,Yr=1001,ep=1002,Pi=1003,V1=1004,Xc=1005,Zi=1006,fh=1007,Wr=1008,Qi=1009,bx=1010,Tx=1011,dl=1012,Lp=1013,Zr=1014,ba=1015,_l=1016,Op=1017,Pp=1018,hl=1020,Ax=35902,Rx=1021,Cx=1022,Li=1023,pl=1026,ml=1027,wx=1028,Ip=1029,Nx=1030,zp=1031,Bp=1033,hu=33776,pu=33777,mu=33778,gu=33779,np=35840,ip=35841,ap=35842,rp=35843,sp=36196,op=37492,lp=37496,cp=37808,up=37809,fp=37810,dp=37811,hp=37812,pp=37813,mp=37814,gp=37815,_p=37816,vp=37817,xp=37818,yp=37819,Sp=37820,Mp=37821,_u=36492,Ep=36494,bp=36495,Dx=36283,Tp=36284,Ap=36285,Rp=36286,k1=3200,X1=3201,Ux=0,j1=1,or="",Si="srgb",ao="srgb-linear",yu="linear",Ge="srgb",Bs=7680,hv=519,q1=512,Y1=513,W1=514,Lx=515,Z1=516,K1=517,Q1=518,J1=519,pv=35044,mv="300 es",Ta=2e3,Su=2001;class so{addEventListener(e,a){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(a)===-1&&s[e].push(a)}hasEventListener(e,a){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(a)!==-1}removeEventListener(e,a){const s=this._listeners;if(s===void 0)return;const c=s[e];if(c!==void 0){const f=c.indexOf(a);f!==-1&&c.splice(f,1)}}dispatchEvent(e){const a=this._listeners;if(a===void 0)return;const s=a[e.type];if(s!==void 0){e.target=this;const c=s.slice(0);for(let f=0,d=c.length;f<d;f++)c[f].call(this,e);e.target=null}}}const Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],dh=Math.PI/180,Cp=180/Math.PI;function vl(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,a=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Bn[o&255]+Bn[o>>8&255]+Bn[o>>16&255]+Bn[o>>24&255]+"-"+Bn[e&255]+Bn[e>>8&255]+"-"+Bn[e>>16&15|64]+Bn[e>>24&255]+"-"+Bn[a&63|128]+Bn[a>>8&255]+"-"+Bn[a>>16&255]+Bn[a>>24&255]+Bn[s&255]+Bn[s>>8&255]+Bn[s>>16&255]+Bn[s>>24&255]).toLowerCase()}function Re(o,e,a){return Math.max(e,Math.min(a,o))}function $1(o,e){return(o%e+e)%e}function hh(o,e,a){return(1-a)*o+a*e}function al(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Qn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class Le{constructor(e=0,a=0){Le.prototype.isVector2=!0,this.x=e,this.y=a}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,a){return this.x=e,this.y=a,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const a=this.x,s=this.y,c=e.elements;return this.x=c[0]*a+c[3]*s+c[6],this.y=c[1]*a+c[4]*s+c[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,a){return this.x=Re(this.x,e.x,a.x),this.y=Re(this.y,e.y,a.y),this}clampScalar(e,a){return this.x=Re(this.x,e,a),this.y=Re(this.y,e,a),this}clampLength(e,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Re(s,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const a=Math.sqrt(this.lengthSq()*e.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(e)/a;return Math.acos(Re(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const a=this.x-e.x,s=this.y-e.y;return a*a+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this}lerpVectors(e,a,s){return this.x=e.x+(a.x-e.x)*s,this.y=e.y+(a.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this}rotateAround(e,a){const s=Math.cos(a),c=Math.sin(a),f=this.x-e.x,d=this.y-e.y;return this.x=f*s-d*c+e.x,this.y=f*c+d*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class de{constructor(e,a,s,c,f,d,h,m,g){de.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,a,s,c,f,d,h,m,g)}set(e,a,s,c,f,d,h,m,g){const v=this.elements;return v[0]=e,v[1]=c,v[2]=h,v[3]=a,v[4]=f,v[5]=m,v[6]=s,v[7]=d,v[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const a=this.elements,s=e.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],this}extractBasis(e,a,s){return e.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const a=e.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,a){const s=e.elements,c=a.elements,f=this.elements,d=s[0],h=s[3],m=s[6],g=s[1],v=s[4],p=s[7],x=s[2],M=s[5],E=s[8],A=c[0],S=c[3],y=c[6],U=c[1],L=c[4],b=c[7],k=c[2],B=c[5],P=c[8];return f[0]=d*A+h*U+m*k,f[3]=d*S+h*L+m*B,f[6]=d*y+h*b+m*P,f[1]=g*A+v*U+p*k,f[4]=g*S+v*L+p*B,f[7]=g*y+v*b+p*P,f[2]=x*A+M*U+E*k,f[5]=x*S+M*L+E*B,f[8]=x*y+M*b+E*P,this}multiplyScalar(e){const a=this.elements;return a[0]*=e,a[3]*=e,a[6]*=e,a[1]*=e,a[4]*=e,a[7]*=e,a[2]*=e,a[5]*=e,a[8]*=e,this}determinant(){const e=this.elements,a=e[0],s=e[1],c=e[2],f=e[3],d=e[4],h=e[5],m=e[6],g=e[7],v=e[8];return a*d*v-a*h*g-s*f*v+s*h*m+c*f*g-c*d*m}invert(){const e=this.elements,a=e[0],s=e[1],c=e[2],f=e[3],d=e[4],h=e[5],m=e[6],g=e[7],v=e[8],p=v*d-h*g,x=h*m-v*f,M=g*f-d*m,E=a*p+s*x+c*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const A=1/E;return e[0]=p*A,e[1]=(c*g-v*s)*A,e[2]=(h*s-c*d)*A,e[3]=x*A,e[4]=(v*a-c*m)*A,e[5]=(c*f-h*a)*A,e[6]=M*A,e[7]=(s*m-g*a)*A,e[8]=(d*a-s*f)*A,this}transpose(){let e;const a=this.elements;return e=a[1],a[1]=a[3],a[3]=e,e=a[2],a[2]=a[6],a[6]=e,e=a[5],a[5]=a[7],a[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const a=this.elements;return e[0]=a[0],e[1]=a[3],e[2]=a[6],e[3]=a[1],e[4]=a[4],e[5]=a[7],e[6]=a[2],e[7]=a[5],e[8]=a[8],this}setUvTransform(e,a,s,c,f,d,h){const m=Math.cos(f),g=Math.sin(f);return this.set(s*m,s*g,-s*(m*d+g*h)+d+e,-c*g,c*m,-c*(-g*d+m*h)+h+a,0,0,1),this}scale(e,a){return this.premultiply(ph.makeScale(e,a)),this}rotate(e){return this.premultiply(ph.makeRotation(-e)),this}translate(e,a){return this.premultiply(ph.makeTranslation(e,a)),this}makeTranslation(e,a){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,a,0,0,1),this}makeRotation(e){const a=Math.cos(e),s=Math.sin(e);return this.set(a,-s,0,s,a,0,0,0,1),this}makeScale(e,a){return this.set(e,0,0,0,a,0,0,0,1),this}equals(e){const a=this.elements,s=e.elements;for(let c=0;c<9;c++)if(a[c]!==s[c])return!1;return!0}fromArray(e,a=0){for(let s=0;s<9;s++)this.elements[s]=e[s+a];return this}toArray(e=[],a=0){const s=this.elements;return e[a]=s[0],e[a+1]=s[1],e[a+2]=s[2],e[a+3]=s[3],e[a+4]=s[4],e[a+5]=s[5],e[a+6]=s[6],e[a+7]=s[7],e[a+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ph=new de;function Ox(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Mu(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function tb(){const o=Mu("canvas");return o.style.display="block",o}const gv={};function vu(o){o in gv||(gv[o]=!0,console.warn(o))}function eb(o,e,a){return new Promise(function(s,c){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:c();break;case o.TIMEOUT_EXPIRED:setTimeout(f,a);break;default:s()}}setTimeout(f,a)})}function nb(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function ib(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const _v=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vv=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ab(){const o={enabled:!0,workingColorSpace:ao,spaces:{},convert:function(c,f,d){return this.enabled===!1||f===d||!f||!d||(this.spaces[f].transfer===Ge&&(c.r=Aa(c.r),c.g=Aa(c.g),c.b=Aa(c.b)),this.spaces[f].primaries!==this.spaces[d].primaries&&(c.applyMatrix3(this.spaces[f].toXYZ),c.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===Ge&&(c.r=to(c.r),c.g=to(c.g),c.b=to(c.b))),c},fromWorkingColorSpace:function(c,f){return this.convert(c,this.workingColorSpace,f)},toWorkingColorSpace:function(c,f){return this.convert(c,f,this.workingColorSpace)},getPrimaries:function(c){return this.spaces[c].primaries},getTransfer:function(c){return c===or?yu:this.spaces[c].transfer},getLuminanceCoefficients:function(c,f=this.workingColorSpace){return c.fromArray(this.spaces[f].luminanceCoefficients)},define:function(c){Object.assign(this.spaces,c)},_getMatrix:function(c,f,d){return c.copy(this.spaces[f].toXYZ).multiply(this.spaces[d].fromXYZ)},_getDrawingBufferColorSpace:function(c){return this.spaces[c].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(c=this.workingColorSpace){return this.spaces[c].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],a=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[ao]:{primaries:e,whitePoint:s,transfer:yu,toXYZ:_v,fromXYZ:vv,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:Si},outputColorSpaceConfig:{drawingBufferColorSpace:Si}},[Si]:{primaries:e,whitePoint:s,transfer:Ge,toXYZ:_v,fromXYZ:vv,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:Si}}}),o}const De=ab();function Aa(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function to(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Fs;class rb{static getDataURL(e,a="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{Fs===void 0&&(Fs=Mu("canvas")),Fs.width=e.width,Fs.height=e.height;const c=Fs.getContext("2d");e instanceof ImageData?c.putImageData(e,0,0):c.drawImage(e,0,0,e.width,e.height),s=Fs}return s.toDataURL(a)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const a=Mu("canvas");a.width=e.width,a.height=e.height;const s=a.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const c=s.getImageData(0,0,e.width,e.height),f=c.data;for(let d=0;d<f.length;d++)f[d]=Aa(f[d]/255)*255;return s.putImageData(c,0,0),a}else if(e.data){const a=e.data.slice(0);for(let s=0;s<a.length;s++)a instanceof Uint8Array||a instanceof Uint8ClampedArray?a[s]=Math.floor(Aa(a[s]/255)*255):a[s]=Aa(a[s]);return{data:a,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let sb=0;class Fp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sb++}),this.uuid=vl(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const a=e===void 0||typeof e=="string";if(!a&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},c=this.data;if(c!==null){let f;if(Array.isArray(c)){f=[];for(let d=0,h=c.length;d<h;d++)c[d].isDataTexture?f.push(mh(c[d].image)):f.push(mh(c[d]))}else f=mh(c);s.url=f}return a||(e.images[this.uuid]=s),s}}function mh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?rb.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ob=0;class $n extends so{constructor(e=$n.DEFAULT_IMAGE,a=$n.DEFAULT_MAPPING,s=Yr,c=Yr,f=Zi,d=Wr,h=Li,m=Qi,g=$n.DEFAULT_ANISOTROPY,v=or){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ob++}),this.uuid=vl(),this.name="",this.source=new Fp(e),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=s,this.wrapT=c,this.magFilter=f,this.minFilter=d,this.anisotropy=g,this.format=h,this.internalFormat=null,this.type=m,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isTextureArray=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isTextureArray=e.isTextureArray,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const a=e===void 0||typeof e=="string";if(!a&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),a||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ex)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case tp:e.x=e.x-Math.floor(e.x);break;case Yr:e.x=e.x<0?0:1;break;case ep:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case tp:e.y=e.y-Math.floor(e.y);break;case Yr:e.y=e.y<0?0:1;break;case ep:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}$n.DEFAULT_IMAGE=null;$n.DEFAULT_MAPPING=Ex;$n.DEFAULT_ANISOTROPY=1;class an{constructor(e=0,a=0,s=0,c=1){an.prototype.isVector4=!0,this.x=e,this.y=a,this.z=s,this.w=c}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,a,s,c){return this.x=e,this.y=a,this.z=s,this.w=c,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;case 3:this.w=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this.z=e.z+a.z,this.w=e.w+a.w,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this.z+=e.z*a,this.w+=e.w*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this.z=e.z-a.z,this.w=e.w-a.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const a=this.x,s=this.y,c=this.z,f=this.w,d=e.elements;return this.x=d[0]*a+d[4]*s+d[8]*c+d[12]*f,this.y=d[1]*a+d[5]*s+d[9]*c+d[13]*f,this.z=d[2]*a+d[6]*s+d[10]*c+d[14]*f,this.w=d[3]*a+d[7]*s+d[11]*c+d[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const a=Math.sqrt(1-e.w*e.w);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/a,this.y=e.y/a,this.z=e.z/a),this}setAxisAngleFromRotationMatrix(e){let a,s,c,f;const m=e.elements,g=m[0],v=m[4],p=m[8],x=m[1],M=m[5],E=m[9],A=m[2],S=m[6],y=m[10];if(Math.abs(v-x)<.01&&Math.abs(p-A)<.01&&Math.abs(E-S)<.01){if(Math.abs(v+x)<.1&&Math.abs(p+A)<.1&&Math.abs(E+S)<.1&&Math.abs(g+M+y-3)<.1)return this.set(1,0,0,0),this;a=Math.PI;const L=(g+1)/2,b=(M+1)/2,k=(y+1)/2,B=(v+x)/4,P=(p+A)/4,H=(E+S)/4;return L>b&&L>k?L<.01?(s=0,c=.707106781,f=.707106781):(s=Math.sqrt(L),c=B/s,f=P/s):b>k?b<.01?(s=.707106781,c=0,f=.707106781):(c=Math.sqrt(b),s=B/c,f=H/c):k<.01?(s=.707106781,c=.707106781,f=0):(f=Math.sqrt(k),s=P/f,c=H/f),this.set(s,c,f,a),this}let U=Math.sqrt((S-E)*(S-E)+(p-A)*(p-A)+(x-v)*(x-v));return Math.abs(U)<.001&&(U=1),this.x=(S-E)/U,this.y=(p-A)/U,this.z=(x-v)/U,this.w=Math.acos((g+M+y-1)/2),this}setFromMatrixPosition(e){const a=e.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this.w=a[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,a){return this.x=Re(this.x,e.x,a.x),this.y=Re(this.y,e.y,a.y),this.z=Re(this.z,e.z,a.z),this.w=Re(this.w,e.w,a.w),this}clampScalar(e,a){return this.x=Re(this.x,e,a),this.y=Re(this.y,e,a),this.z=Re(this.z,e,a),this.w=Re(this.w,e,a),this}clampLength(e,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Re(s,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this.z+=(e.z-this.z)*a,this.w+=(e.w-this.w)*a,this}lerpVectors(e,a,s){return this.x=e.x+(a.x-e.x)*s,this.y=e.y+(a.y-e.y)*s,this.z=e.z+(a.z-e.z)*s,this.w=e.w+(a.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this.z=e[a+2],this.w=e[a+3],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e[a+2]=this.z,e[a+3]=this.w,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this.z=e.getZ(a),this.w=e.getW(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class lb extends so{constructor(e=1,a=1,s={}){super(),this.isRenderTarget=!0,this.width=e,this.height=a,this.depth=s.depth?s.depth:1,this.scissor=new an(0,0,e,a),this.scissorTest=!1,this.viewport=new an(0,0,e,a);const c={width:e,height:a,depth:this.depth};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,multiview:!1},s);const f=new $n(c,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);f.flipY=!1,f.generateMipmaps=s.generateMipmaps,f.internalFormat=s.internalFormat,this.textures=[];const d=s.count;for(let h=0;h<d;h++)this.textures[h]=f.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,a,s=1){if(this.width!==e||this.height!==a||this.depth!==s){this.width=e,this.height=a,this.depth=s;for(let c=0,f=this.textures.length;c<f;c++)this.textures[c].image.width=e,this.textures[c].image.height=a,this.textures[c].image.depth=s;this.dispose()}this.viewport.set(0,0,e,a),this.scissor.set(0,0,e,a)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let a=0,s=e.textures.length;a<s;a++){this.textures[a]=e.textures[a].clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;const c=Object.assign({},e.textures[a].image);this.textures[a].source=new Fp(c)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Kr extends lb{constructor(e=1,a=1,s={}){super(e,a,s),this.isWebGLRenderTarget=!0}}class Px extends $n{constructor(e=null,a=1,s=1,c=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:a,height:s,depth:c},this.magFilter=Pi,this.minFilter=Pi,this.wrapR=Yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class cb extends $n{constructor(e=null,a=1,s=1,c=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:a,height:s,depth:c},this.magFilter=Pi,this.minFilter=Pi,this.wrapR=Yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class xl{constructor(e=0,a=0,s=0,c=1){this.isQuaternion=!0,this._x=e,this._y=a,this._z=s,this._w=c}static slerpFlat(e,a,s,c,f,d,h){let m=s[c+0],g=s[c+1],v=s[c+2],p=s[c+3];const x=f[d+0],M=f[d+1],E=f[d+2],A=f[d+3];if(h===0){e[a+0]=m,e[a+1]=g,e[a+2]=v,e[a+3]=p;return}if(h===1){e[a+0]=x,e[a+1]=M,e[a+2]=E,e[a+3]=A;return}if(p!==A||m!==x||g!==M||v!==E){let S=1-h;const y=m*x+g*M+v*E+p*A,U=y>=0?1:-1,L=1-y*y;if(L>Number.EPSILON){const k=Math.sqrt(L),B=Math.atan2(k,y*U);S=Math.sin(S*B)/k,h=Math.sin(h*B)/k}const b=h*U;if(m=m*S+x*b,g=g*S+M*b,v=v*S+E*b,p=p*S+A*b,S===1-h){const k=1/Math.sqrt(m*m+g*g+v*v+p*p);m*=k,g*=k,v*=k,p*=k}}e[a]=m,e[a+1]=g,e[a+2]=v,e[a+3]=p}static multiplyQuaternionsFlat(e,a,s,c,f,d){const h=s[c],m=s[c+1],g=s[c+2],v=s[c+3],p=f[d],x=f[d+1],M=f[d+2],E=f[d+3];return e[a]=h*E+v*p+m*M-g*x,e[a+1]=m*E+v*x+g*p-h*M,e[a+2]=g*E+v*M+h*x-m*p,e[a+3]=v*E-h*p-m*x-g*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,a,s,c){return this._x=e,this._y=a,this._z=s,this._w=c,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,a=!0){const s=e._x,c=e._y,f=e._z,d=e._order,h=Math.cos,m=Math.sin,g=h(s/2),v=h(c/2),p=h(f/2),x=m(s/2),M=m(c/2),E=m(f/2);switch(d){case"XYZ":this._x=x*v*p+g*M*E,this._y=g*M*p-x*v*E,this._z=g*v*E+x*M*p,this._w=g*v*p-x*M*E;break;case"YXZ":this._x=x*v*p+g*M*E,this._y=g*M*p-x*v*E,this._z=g*v*E-x*M*p,this._w=g*v*p+x*M*E;break;case"ZXY":this._x=x*v*p-g*M*E,this._y=g*M*p+x*v*E,this._z=g*v*E+x*M*p,this._w=g*v*p-x*M*E;break;case"ZYX":this._x=x*v*p-g*M*E,this._y=g*M*p+x*v*E,this._z=g*v*E-x*M*p,this._w=g*v*p+x*M*E;break;case"YZX":this._x=x*v*p+g*M*E,this._y=g*M*p+x*v*E,this._z=g*v*E-x*M*p,this._w=g*v*p-x*M*E;break;case"XZY":this._x=x*v*p-g*M*E,this._y=g*M*p-x*v*E,this._z=g*v*E+x*M*p,this._w=g*v*p+x*M*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return a===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,a){const s=a/2,c=Math.sin(s);return this._x=e.x*c,this._y=e.y*c,this._z=e.z*c,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const a=e.elements,s=a[0],c=a[4],f=a[8],d=a[1],h=a[5],m=a[9],g=a[2],v=a[6],p=a[10],x=s+h+p;if(x>0){const M=.5/Math.sqrt(x+1);this._w=.25/M,this._x=(v-m)*M,this._y=(f-g)*M,this._z=(d-c)*M}else if(s>h&&s>p){const M=2*Math.sqrt(1+s-h-p);this._w=(v-m)/M,this._x=.25*M,this._y=(c+d)/M,this._z=(f+g)/M}else if(h>p){const M=2*Math.sqrt(1+h-s-p);this._w=(f-g)/M,this._x=(c+d)/M,this._y=.25*M,this._z=(m+v)/M}else{const M=2*Math.sqrt(1+p-s-h);this._w=(d-c)/M,this._x=(f+g)/M,this._y=(m+v)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,a){let s=e.dot(a)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*a.z-e.z*a.y,this._y=e.z*a.x-e.x*a.z,this._z=e.x*a.y-e.y*a.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Re(this.dot(e),-1,1)))}rotateTowards(e,a){const s=this.angleTo(e);if(s===0)return this;const c=Math.min(1,a/s);return this.slerp(e,c),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,a){const s=e._x,c=e._y,f=e._z,d=e._w,h=a._x,m=a._y,g=a._z,v=a._w;return this._x=s*v+d*h+c*g-f*m,this._y=c*v+d*m+f*h-s*g,this._z=f*v+d*g+s*m-c*h,this._w=d*v-s*h-c*m-f*g,this._onChangeCallback(),this}slerp(e,a){if(a===0)return this;if(a===1)return this.copy(e);const s=this._x,c=this._y,f=this._z,d=this._w;let h=d*e._w+s*e._x+c*e._y+f*e._z;if(h<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,h=-h):this.copy(e),h>=1)return this._w=d,this._x=s,this._y=c,this._z=f,this;const m=1-h*h;if(m<=Number.EPSILON){const M=1-a;return this._w=M*d+a*this._w,this._x=M*s+a*this._x,this._y=M*c+a*this._y,this._z=M*f+a*this._z,this.normalize(),this}const g=Math.sqrt(m),v=Math.atan2(g,h),p=Math.sin((1-a)*v)/g,x=Math.sin(a*v)/g;return this._w=d*p+this._w*x,this._x=s*p+this._x*x,this._y=c*p+this._y*x,this._z=f*p+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,a,s){return this.copy(e).slerp(a,s)}random(){const e=2*Math.PI*Math.random(),a=2*Math.PI*Math.random(),s=Math.random(),c=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(c*Math.sin(e),c*Math.cos(e),f*Math.sin(a),f*Math.cos(a))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,a=0){return this._x=e[a],this._y=e[a+1],this._z=e[a+2],this._w=e[a+3],this._onChangeCallback(),this}toArray(e=[],a=0){return e[a]=this._x,e[a+1]=this._y,e[a+2]=this._z,e[a+3]=this._w,e}fromBufferAttribute(e,a){return this._x=e.getX(a),this._y=e.getY(a),this._z=e.getZ(a),this._w=e.getW(a),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class nt{constructor(e=0,a=0,s=0){nt.prototype.isVector3=!0,this.x=e,this.y=a,this.z=s}set(e,a,s){return s===void 0&&(s=this.z),this.x=e,this.y=a,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this.z=e.z+a.z,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this.z+=e.z*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this.z=e.z-a.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,a){return this.x=e.x*a.x,this.y=e.y*a.y,this.z=e.z*a.z,this}applyEuler(e){return this.applyQuaternion(xv.setFromEuler(e))}applyAxisAngle(e,a){return this.applyQuaternion(xv.setFromAxisAngle(e,a))}applyMatrix3(e){const a=this.x,s=this.y,c=this.z,f=e.elements;return this.x=f[0]*a+f[3]*s+f[6]*c,this.y=f[1]*a+f[4]*s+f[7]*c,this.z=f[2]*a+f[5]*s+f[8]*c,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const a=this.x,s=this.y,c=this.z,f=e.elements,d=1/(f[3]*a+f[7]*s+f[11]*c+f[15]);return this.x=(f[0]*a+f[4]*s+f[8]*c+f[12])*d,this.y=(f[1]*a+f[5]*s+f[9]*c+f[13])*d,this.z=(f[2]*a+f[6]*s+f[10]*c+f[14])*d,this}applyQuaternion(e){const a=this.x,s=this.y,c=this.z,f=e.x,d=e.y,h=e.z,m=e.w,g=2*(d*c-h*s),v=2*(h*a-f*c),p=2*(f*s-d*a);return this.x=a+m*g+d*p-h*v,this.y=s+m*v+h*g-f*p,this.z=c+m*p+f*v-d*g,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const a=this.x,s=this.y,c=this.z,f=e.elements;return this.x=f[0]*a+f[4]*s+f[8]*c,this.y=f[1]*a+f[5]*s+f[9]*c,this.z=f[2]*a+f[6]*s+f[10]*c,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,a){return this.x=Re(this.x,e.x,a.x),this.y=Re(this.y,e.y,a.y),this.z=Re(this.z,e.z,a.z),this}clampScalar(e,a){return this.x=Re(this.x,e,a),this.y=Re(this.y,e,a),this.z=Re(this.z,e,a),this}clampLength(e,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Re(s,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this.z+=(e.z-this.z)*a,this}lerpVectors(e,a,s){return this.x=e.x+(a.x-e.x)*s,this.y=e.y+(a.y-e.y)*s,this.z=e.z+(a.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,a){const s=e.x,c=e.y,f=e.z,d=a.x,h=a.y,m=a.z;return this.x=c*m-f*h,this.y=f*d-s*m,this.z=s*h-c*d,this}projectOnVector(e){const a=e.lengthSq();if(a===0)return this.set(0,0,0);const s=e.dot(this)/a;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return gh.copy(this).projectOnVector(e),this.sub(gh)}reflect(e){return this.sub(gh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const a=Math.sqrt(this.lengthSq()*e.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(e)/a;return Math.acos(Re(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const a=this.x-e.x,s=this.y-e.y,c=this.z-e.z;return a*a+s*s+c*c}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,a,s){const c=Math.sin(a)*e;return this.x=c*Math.sin(s),this.y=Math.cos(a)*e,this.z=c*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,a,s){return this.x=e*Math.sin(a),this.y=s,this.z=e*Math.cos(a),this}setFromMatrixPosition(e){const a=e.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(e){const a=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),c=this.setFromMatrixColumn(e,2).length();return this.x=a,this.y=s,this.z=c,this}setFromMatrixColumn(e,a){return this.fromArray(e.elements,a*4)}setFromMatrix3Column(e,a){return this.fromArray(e.elements,a*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this.z=e[a+2],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e[a+2]=this.z,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this.z=e.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,a=Math.random()*2-1,s=Math.sqrt(1-a*a);return this.x=s*Math.cos(e),this.y=a,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const gh=new nt,xv=new xl;class yl{constructor(e=new nt(1/0,1/0,1/0),a=new nt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=a}set(e,a){return this.min.copy(e),this.max.copy(a),this}setFromArray(e){this.makeEmpty();for(let a=0,s=e.length;a<s;a+=3)this.expandByPoint(wi.fromArray(e,a));return this}setFromBufferAttribute(e){this.makeEmpty();for(let a=0,s=e.count;a<s;a++)this.expandByPoint(wi.fromBufferAttribute(e,a));return this}setFromPoints(e){this.makeEmpty();for(let a=0,s=e.length;a<s;a++)this.expandByPoint(e[a]);return this}setFromCenterAndSize(e,a){const s=wi.copy(a).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,a=!1){return this.makeEmpty(),this.expandByObject(e,a)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,a=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const f=s.getAttribute("position");if(a===!0&&f!==void 0&&e.isInstancedMesh!==!0)for(let d=0,h=f.count;d<h;d++)e.isMesh===!0?e.getVertexPosition(d,wi):wi.fromBufferAttribute(f,d),wi.applyMatrix4(e.matrixWorld),this.expandByPoint(wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),jc.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),jc.copy(s.boundingBox)),jc.applyMatrix4(e.matrixWorld),this.union(jc)}const c=e.children;for(let f=0,d=c.length;f<d;f++)this.expandByObject(c[f],a);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,a){return a.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wi),wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let a,s;return e.normal.x>0?(a=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(a=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(a+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(a+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(a+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(a+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),a<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(rl),qc.subVectors(this.max,rl),Hs.subVectors(e.a,rl),Gs.subVectors(e.b,rl),Vs.subVectors(e.c,rl),er.subVectors(Gs,Hs),nr.subVectors(Vs,Gs),zr.subVectors(Hs,Vs);let a=[0,-er.z,er.y,0,-nr.z,nr.y,0,-zr.z,zr.y,er.z,0,-er.x,nr.z,0,-nr.x,zr.z,0,-zr.x,-er.y,er.x,0,-nr.y,nr.x,0,-zr.y,zr.x,0];return!_h(a,Hs,Gs,Vs,qc)||(a=[1,0,0,0,1,0,0,0,1],!_h(a,Hs,Gs,Vs,qc))?!1:(Yc.crossVectors(er,nr),a=[Yc.x,Yc.y,Yc.z],_h(a,Hs,Gs,Vs,qc))}clampPoint(e,a){return a.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_a[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_a[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_a[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_a[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_a[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_a[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_a[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_a[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_a),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const _a=[new nt,new nt,new nt,new nt,new nt,new nt,new nt,new nt],wi=new nt,jc=new yl,Hs=new nt,Gs=new nt,Vs=new nt,er=new nt,nr=new nt,zr=new nt,rl=new nt,qc=new nt,Yc=new nt,Br=new nt;function _h(o,e,a,s,c){for(let f=0,d=o.length-3;f<=d;f+=3){Br.fromArray(o,f);const h=c.x*Math.abs(Br.x)+c.y*Math.abs(Br.y)+c.z*Math.abs(Br.z),m=e.dot(Br),g=a.dot(Br),v=s.dot(Br);if(Math.max(-Math.max(m,g,v),Math.min(m,g,v))>h)return!1}return!0}const ub=new yl,sl=new nt,vh=new nt;class Ru{constructor(e=new nt,a=-1){this.isSphere=!0,this.center=e,this.radius=a}set(e,a){return this.center.copy(e),this.radius=a,this}setFromPoints(e,a){const s=this.center;a!==void 0?s.copy(a):ub.setFromPoints(e).getCenter(s);let c=0;for(let f=0,d=e.length;f<d;f++)c=Math.max(c,s.distanceToSquared(e[f]));return this.radius=Math.sqrt(c),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const a=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=a*a}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,a){const s=this.center.distanceToSquared(e);return a.copy(e),s>this.radius*this.radius&&(a.sub(this.center).normalize(),a.multiplyScalar(this.radius).add(this.center)),a}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;sl.subVectors(e,this.center);const a=sl.lengthSq();if(a>this.radius*this.radius){const s=Math.sqrt(a),c=(s-this.radius)*.5;this.center.addScaledVector(sl,c/s),this.radius+=c}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(sl.copy(e.center).add(vh)),this.expandByPoint(sl.copy(e.center).sub(vh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const va=new nt,xh=new nt,Wc=new nt,ir=new nt,yh=new nt,Zc=new nt,Sh=new nt;class Ix{constructor(e=new nt,a=new nt(0,0,-1)){this.origin=e,this.direction=a}set(e,a){return this.origin.copy(e),this.direction.copy(a),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,a){return a.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,va)),this}closestPointToPoint(e,a){a.subVectors(e,this.origin);const s=a.dot(this.direction);return s<0?a.copy(this.origin):a.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const a=va.subVectors(e,this.origin).dot(this.direction);return a<0?this.origin.distanceToSquared(e):(va.copy(this.origin).addScaledVector(this.direction,a),va.distanceToSquared(e))}distanceSqToSegment(e,a,s,c){xh.copy(e).add(a).multiplyScalar(.5),Wc.copy(a).sub(e).normalize(),ir.copy(this.origin).sub(xh);const f=e.distanceTo(a)*.5,d=-this.direction.dot(Wc),h=ir.dot(this.direction),m=-ir.dot(Wc),g=ir.lengthSq(),v=Math.abs(1-d*d);let p,x,M,E;if(v>0)if(p=d*m-h,x=d*h-m,E=f*v,p>=0)if(x>=-E)if(x<=E){const A=1/v;p*=A,x*=A,M=p*(p+d*x+2*h)+x*(d*p+x+2*m)+g}else x=f,p=Math.max(0,-(d*x+h)),M=-p*p+x*(x+2*m)+g;else x=-f,p=Math.max(0,-(d*x+h)),M=-p*p+x*(x+2*m)+g;else x<=-E?(p=Math.max(0,-(-d*f+h)),x=p>0?-f:Math.min(Math.max(-f,-m),f),M=-p*p+x*(x+2*m)+g):x<=E?(p=0,x=Math.min(Math.max(-f,-m),f),M=x*(x+2*m)+g):(p=Math.max(0,-(d*f+h)),x=p>0?f:Math.min(Math.max(-f,-m),f),M=-p*p+x*(x+2*m)+g);else x=d>0?-f:f,p=Math.max(0,-(d*x+h)),M=-p*p+x*(x+2*m)+g;return s&&s.copy(this.origin).addScaledVector(this.direction,p),c&&c.copy(xh).addScaledVector(Wc,x),M}intersectSphere(e,a){va.subVectors(e.center,this.origin);const s=va.dot(this.direction),c=va.dot(va)-s*s,f=e.radius*e.radius;if(c>f)return null;const d=Math.sqrt(f-c),h=s-d,m=s+d;return m<0?null:h<0?this.at(m,a):this.at(h,a)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const a=e.normal.dot(this.direction);if(a===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/a;return s>=0?s:null}intersectPlane(e,a){const s=this.distanceToPlane(e);return s===null?null:this.at(s,a)}intersectsPlane(e){const a=e.distanceToPoint(this.origin);return a===0||e.normal.dot(this.direction)*a<0}intersectBox(e,a){let s,c,f,d,h,m;const g=1/this.direction.x,v=1/this.direction.y,p=1/this.direction.z,x=this.origin;return g>=0?(s=(e.min.x-x.x)*g,c=(e.max.x-x.x)*g):(s=(e.max.x-x.x)*g,c=(e.min.x-x.x)*g),v>=0?(f=(e.min.y-x.y)*v,d=(e.max.y-x.y)*v):(f=(e.max.y-x.y)*v,d=(e.min.y-x.y)*v),s>d||f>c||((f>s||isNaN(s))&&(s=f),(d<c||isNaN(c))&&(c=d),p>=0?(h=(e.min.z-x.z)*p,m=(e.max.z-x.z)*p):(h=(e.max.z-x.z)*p,m=(e.min.z-x.z)*p),s>m||h>c)||((h>s||s!==s)&&(s=h),(m<c||c!==c)&&(c=m),c<0)?null:this.at(s>=0?s:c,a)}intersectsBox(e){return this.intersectBox(e,va)!==null}intersectTriangle(e,a,s,c,f){yh.subVectors(a,e),Zc.subVectors(s,e),Sh.crossVectors(yh,Zc);let d=this.direction.dot(Sh),h;if(d>0){if(c)return null;h=1}else if(d<0)h=-1,d=-d;else return null;ir.subVectors(this.origin,e);const m=h*this.direction.dot(Zc.crossVectors(ir,Zc));if(m<0)return null;const g=h*this.direction.dot(yh.cross(ir));if(g<0||m+g>d)return null;const v=-h*ir.dot(Sh);return v<0?null:this.at(v/d,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class tn{constructor(e,a,s,c,f,d,h,m,g,v,p,x,M,E,A,S){tn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,a,s,c,f,d,h,m,g,v,p,x,M,E,A,S)}set(e,a,s,c,f,d,h,m,g,v,p,x,M,E,A,S){const y=this.elements;return y[0]=e,y[4]=a,y[8]=s,y[12]=c,y[1]=f,y[5]=d,y[9]=h,y[13]=m,y[2]=g,y[6]=v,y[10]=p,y[14]=x,y[3]=M,y[7]=E,y[11]=A,y[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new tn().fromArray(this.elements)}copy(e){const a=this.elements,s=e.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],a[9]=s[9],a[10]=s[10],a[11]=s[11],a[12]=s[12],a[13]=s[13],a[14]=s[14],a[15]=s[15],this}copyPosition(e){const a=this.elements,s=e.elements;return a[12]=s[12],a[13]=s[13],a[14]=s[14],this}setFromMatrix3(e){const a=e.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(e,a,s){return e.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,a,s){return this.set(e.x,a.x,s.x,0,e.y,a.y,s.y,0,e.z,a.z,s.z,0,0,0,0,1),this}extractRotation(e){const a=this.elements,s=e.elements,c=1/ks.setFromMatrixColumn(e,0).length(),f=1/ks.setFromMatrixColumn(e,1).length(),d=1/ks.setFromMatrixColumn(e,2).length();return a[0]=s[0]*c,a[1]=s[1]*c,a[2]=s[2]*c,a[3]=0,a[4]=s[4]*f,a[5]=s[5]*f,a[6]=s[6]*f,a[7]=0,a[8]=s[8]*d,a[9]=s[9]*d,a[10]=s[10]*d,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(e){const a=this.elements,s=e.x,c=e.y,f=e.z,d=Math.cos(s),h=Math.sin(s),m=Math.cos(c),g=Math.sin(c),v=Math.cos(f),p=Math.sin(f);if(e.order==="XYZ"){const x=d*v,M=d*p,E=h*v,A=h*p;a[0]=m*v,a[4]=-m*p,a[8]=g,a[1]=M+E*g,a[5]=x-A*g,a[9]=-h*m,a[2]=A-x*g,a[6]=E+M*g,a[10]=d*m}else if(e.order==="YXZ"){const x=m*v,M=m*p,E=g*v,A=g*p;a[0]=x+A*h,a[4]=E*h-M,a[8]=d*g,a[1]=d*p,a[5]=d*v,a[9]=-h,a[2]=M*h-E,a[6]=A+x*h,a[10]=d*m}else if(e.order==="ZXY"){const x=m*v,M=m*p,E=g*v,A=g*p;a[0]=x-A*h,a[4]=-d*p,a[8]=E+M*h,a[1]=M+E*h,a[5]=d*v,a[9]=A-x*h,a[2]=-d*g,a[6]=h,a[10]=d*m}else if(e.order==="ZYX"){const x=d*v,M=d*p,E=h*v,A=h*p;a[0]=m*v,a[4]=E*g-M,a[8]=x*g+A,a[1]=m*p,a[5]=A*g+x,a[9]=M*g-E,a[2]=-g,a[6]=h*m,a[10]=d*m}else if(e.order==="YZX"){const x=d*m,M=d*g,E=h*m,A=h*g;a[0]=m*v,a[4]=A-x*p,a[8]=E*p+M,a[1]=p,a[5]=d*v,a[9]=-h*v,a[2]=-g*v,a[6]=M*p+E,a[10]=x-A*p}else if(e.order==="XZY"){const x=d*m,M=d*g,E=h*m,A=h*g;a[0]=m*v,a[4]=-p,a[8]=g*v,a[1]=x*p+A,a[5]=d*v,a[9]=M*p-E,a[2]=E*p-M,a[6]=h*v,a[10]=A*p+x}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fb,e,db)}lookAt(e,a,s){const c=this.elements;return li.subVectors(e,a),li.lengthSq()===0&&(li.z=1),li.normalize(),ar.crossVectors(s,li),ar.lengthSq()===0&&(Math.abs(s.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),ar.crossVectors(s,li)),ar.normalize(),Kc.crossVectors(li,ar),c[0]=ar.x,c[4]=Kc.x,c[8]=li.x,c[1]=ar.y,c[5]=Kc.y,c[9]=li.y,c[2]=ar.z,c[6]=Kc.z,c[10]=li.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,a){const s=e.elements,c=a.elements,f=this.elements,d=s[0],h=s[4],m=s[8],g=s[12],v=s[1],p=s[5],x=s[9],M=s[13],E=s[2],A=s[6],S=s[10],y=s[14],U=s[3],L=s[7],b=s[11],k=s[15],B=c[0],P=c[4],H=c[8],R=c[12],w=c[1],F=c[5],ot=c[9],rt=c[13],Q=c[2],ut=c[6],j=c[10],st=c[14],J=c[3],xt=c[7],St=c[11],Ft=c[15];return f[0]=d*B+h*w+m*Q+g*J,f[4]=d*P+h*F+m*ut+g*xt,f[8]=d*H+h*ot+m*j+g*St,f[12]=d*R+h*rt+m*st+g*Ft,f[1]=v*B+p*w+x*Q+M*J,f[5]=v*P+p*F+x*ut+M*xt,f[9]=v*H+p*ot+x*j+M*St,f[13]=v*R+p*rt+x*st+M*Ft,f[2]=E*B+A*w+S*Q+y*J,f[6]=E*P+A*F+S*ut+y*xt,f[10]=E*H+A*ot+S*j+y*St,f[14]=E*R+A*rt+S*st+y*Ft,f[3]=U*B+L*w+b*Q+k*J,f[7]=U*P+L*F+b*ut+k*xt,f[11]=U*H+L*ot+b*j+k*St,f[15]=U*R+L*rt+b*st+k*Ft,this}multiplyScalar(e){const a=this.elements;return a[0]*=e,a[4]*=e,a[8]*=e,a[12]*=e,a[1]*=e,a[5]*=e,a[9]*=e,a[13]*=e,a[2]*=e,a[6]*=e,a[10]*=e,a[14]*=e,a[3]*=e,a[7]*=e,a[11]*=e,a[15]*=e,this}determinant(){const e=this.elements,a=e[0],s=e[4],c=e[8],f=e[12],d=e[1],h=e[5],m=e[9],g=e[13],v=e[2],p=e[6],x=e[10],M=e[14],E=e[3],A=e[7],S=e[11],y=e[15];return E*(+f*m*p-c*g*p-f*h*x+s*g*x+c*h*M-s*m*M)+A*(+a*m*M-a*g*x+f*d*x-c*d*M+c*g*v-f*m*v)+S*(+a*g*p-a*h*M-f*d*p+s*d*M+f*h*v-s*g*v)+y*(-c*h*v-a*m*p+a*h*x+c*d*p-s*d*x+s*m*v)}transpose(){const e=this.elements;let a;return a=e[1],e[1]=e[4],e[4]=a,a=e[2],e[2]=e[8],e[8]=a,a=e[6],e[6]=e[9],e[9]=a,a=e[3],e[3]=e[12],e[12]=a,a=e[7],e[7]=e[13],e[13]=a,a=e[11],e[11]=e[14],e[14]=a,this}setPosition(e,a,s){const c=this.elements;return e.isVector3?(c[12]=e.x,c[13]=e.y,c[14]=e.z):(c[12]=e,c[13]=a,c[14]=s),this}invert(){const e=this.elements,a=e[0],s=e[1],c=e[2],f=e[3],d=e[4],h=e[5],m=e[6],g=e[7],v=e[8],p=e[9],x=e[10],M=e[11],E=e[12],A=e[13],S=e[14],y=e[15],U=p*S*g-A*x*g+A*m*M-h*S*M-p*m*y+h*x*y,L=E*x*g-v*S*g-E*m*M+d*S*M+v*m*y-d*x*y,b=v*A*g-E*p*g+E*h*M-d*A*M-v*h*y+d*p*y,k=E*p*m-v*A*m-E*h*x+d*A*x+v*h*S-d*p*S,B=a*U+s*L+c*b+f*k;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/B;return e[0]=U*P,e[1]=(A*x*f-p*S*f-A*c*M+s*S*M+p*c*y-s*x*y)*P,e[2]=(h*S*f-A*m*f+A*c*g-s*S*g-h*c*y+s*m*y)*P,e[3]=(p*m*f-h*x*f-p*c*g+s*x*g+h*c*M-s*m*M)*P,e[4]=L*P,e[5]=(v*S*f-E*x*f+E*c*M-a*S*M-v*c*y+a*x*y)*P,e[6]=(E*m*f-d*S*f-E*c*g+a*S*g+d*c*y-a*m*y)*P,e[7]=(d*x*f-v*m*f+v*c*g-a*x*g-d*c*M+a*m*M)*P,e[8]=b*P,e[9]=(E*p*f-v*A*f-E*s*M+a*A*M+v*s*y-a*p*y)*P,e[10]=(d*A*f-E*h*f+E*s*g-a*A*g-d*s*y+a*h*y)*P,e[11]=(v*h*f-d*p*f-v*s*g+a*p*g+d*s*M-a*h*M)*P,e[12]=k*P,e[13]=(v*A*c-E*p*c+E*s*x-a*A*x-v*s*S+a*p*S)*P,e[14]=(E*h*c-d*A*c-E*s*m+a*A*m+d*s*S-a*h*S)*P,e[15]=(d*p*c-v*h*c+v*s*m-a*p*m-d*s*x+a*h*x)*P,this}scale(e){const a=this.elements,s=e.x,c=e.y,f=e.z;return a[0]*=s,a[4]*=c,a[8]*=f,a[1]*=s,a[5]*=c,a[9]*=f,a[2]*=s,a[6]*=c,a[10]*=f,a[3]*=s,a[7]*=c,a[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,a=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],c=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(a,s,c))}makeTranslation(e,a,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,a,0,0,1,s,0,0,0,1),this}makeRotationX(e){const a=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,a,-s,0,0,s,a,0,0,0,0,1),this}makeRotationY(e){const a=Math.cos(e),s=Math.sin(e);return this.set(a,0,s,0,0,1,0,0,-s,0,a,0,0,0,0,1),this}makeRotationZ(e){const a=Math.cos(e),s=Math.sin(e);return this.set(a,-s,0,0,s,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,a){const s=Math.cos(a),c=Math.sin(a),f=1-s,d=e.x,h=e.y,m=e.z,g=f*d,v=f*h;return this.set(g*d+s,g*h-c*m,g*m+c*h,0,g*h+c*m,v*h+s,v*m-c*d,0,g*m-c*h,v*m+c*d,f*m*m+s,0,0,0,0,1),this}makeScale(e,a,s){return this.set(e,0,0,0,0,a,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,a,s,c,f,d){return this.set(1,s,f,0,e,1,d,0,a,c,1,0,0,0,0,1),this}compose(e,a,s){const c=this.elements,f=a._x,d=a._y,h=a._z,m=a._w,g=f+f,v=d+d,p=h+h,x=f*g,M=f*v,E=f*p,A=d*v,S=d*p,y=h*p,U=m*g,L=m*v,b=m*p,k=s.x,B=s.y,P=s.z;return c[0]=(1-(A+y))*k,c[1]=(M+b)*k,c[2]=(E-L)*k,c[3]=0,c[4]=(M-b)*B,c[5]=(1-(x+y))*B,c[6]=(S+U)*B,c[7]=0,c[8]=(E+L)*P,c[9]=(S-U)*P,c[10]=(1-(x+A))*P,c[11]=0,c[12]=e.x,c[13]=e.y,c[14]=e.z,c[15]=1,this}decompose(e,a,s){const c=this.elements;let f=ks.set(c[0],c[1],c[2]).length();const d=ks.set(c[4],c[5],c[6]).length(),h=ks.set(c[8],c[9],c[10]).length();this.determinant()<0&&(f=-f),e.x=c[12],e.y=c[13],e.z=c[14],Ni.copy(this);const g=1/f,v=1/d,p=1/h;return Ni.elements[0]*=g,Ni.elements[1]*=g,Ni.elements[2]*=g,Ni.elements[4]*=v,Ni.elements[5]*=v,Ni.elements[6]*=v,Ni.elements[8]*=p,Ni.elements[9]*=p,Ni.elements[10]*=p,a.setFromRotationMatrix(Ni),s.x=f,s.y=d,s.z=h,this}makePerspective(e,a,s,c,f,d,h=Ta){const m=this.elements,g=2*f/(a-e),v=2*f/(s-c),p=(a+e)/(a-e),x=(s+c)/(s-c);let M,E;if(h===Ta)M=-(d+f)/(d-f),E=-2*d*f/(d-f);else if(h===Su)M=-d/(d-f),E=-d*f/(d-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return m[0]=g,m[4]=0,m[8]=p,m[12]=0,m[1]=0,m[5]=v,m[9]=x,m[13]=0,m[2]=0,m[6]=0,m[10]=M,m[14]=E,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,a,s,c,f,d,h=Ta){const m=this.elements,g=1/(a-e),v=1/(s-c),p=1/(d-f),x=(a+e)*g,M=(s+c)*v;let E,A;if(h===Ta)E=(d+f)*p,A=-2*p;else if(h===Su)E=f*p,A=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return m[0]=2*g,m[4]=0,m[8]=0,m[12]=-x,m[1]=0,m[5]=2*v,m[9]=0,m[13]=-M,m[2]=0,m[6]=0,m[10]=A,m[14]=-E,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const a=this.elements,s=e.elements;for(let c=0;c<16;c++)if(a[c]!==s[c])return!1;return!0}fromArray(e,a=0){for(let s=0;s<16;s++)this.elements[s]=e[s+a];return this}toArray(e=[],a=0){const s=this.elements;return e[a]=s[0],e[a+1]=s[1],e[a+2]=s[2],e[a+3]=s[3],e[a+4]=s[4],e[a+5]=s[5],e[a+6]=s[6],e[a+7]=s[7],e[a+8]=s[8],e[a+9]=s[9],e[a+10]=s[10],e[a+11]=s[11],e[a+12]=s[12],e[a+13]=s[13],e[a+14]=s[14],e[a+15]=s[15],e}}const ks=new nt,Ni=new tn,fb=new nt(0,0,0),db=new nt(1,1,1),ar=new nt,Kc=new nt,li=new nt,yv=new tn,Sv=new xl;class Ji{constructor(e=0,a=0,s=0,c=Ji.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=a,this._z=s,this._order=c}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,a,s,c=this._order){return this._x=e,this._y=a,this._z=s,this._order=c,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,a=this._order,s=!0){const c=e.elements,f=c[0],d=c[4],h=c[8],m=c[1],g=c[5],v=c[9],p=c[2],x=c[6],M=c[10];switch(a){case"XYZ":this._y=Math.asin(Re(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-v,M),this._z=Math.atan2(-d,f)):(this._x=Math.atan2(x,g),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(h,M),this._z=Math.atan2(m,g)):(this._y=Math.atan2(-p,f),this._z=0);break;case"ZXY":this._x=Math.asin(Re(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-p,M),this._z=Math.atan2(-d,g)):(this._y=0,this._z=Math.atan2(m,f));break;case"ZYX":this._y=Math.asin(-Re(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(x,M),this._z=Math.atan2(m,f)):(this._x=0,this._z=Math.atan2(-d,g));break;case"YZX":this._z=Math.asin(Re(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-v,g),this._y=Math.atan2(-p,f)):(this._x=0,this._y=Math.atan2(h,M));break;case"XZY":this._z=Math.asin(-Re(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(x,g),this._y=Math.atan2(h,f)):(this._x=Math.atan2(-v,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,a,s){return yv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yv,a,s)}setFromVector3(e,a=this._order){return this.set(e.x,e.y,e.z,a)}reorder(e){return Sv.setFromEuler(this),this.setFromQuaternion(Sv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],a=0){return e[a]=this._x,e[a+1]=this._y,e[a+2]=this._z,e[a+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ji.DEFAULT_ORDER="XYZ";class zx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let hb=0;const Mv=new nt,Xs=new xl,xa=new tn,Qc=new nt,ol=new nt,pb=new nt,mb=new xl,Ev=new nt(1,0,0),bv=new nt(0,1,0),Tv=new nt(0,0,1),Av={type:"added"},gb={type:"removed"},js={type:"childadded",child:null},Mh={type:"childremoved",child:null};class Ln extends so{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hb++}),this.uuid=vl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ln.DEFAULT_UP.clone();const e=new nt,a=new Ji,s=new xl,c=new nt(1,1,1);function f(){s.setFromEuler(a,!1)}function d(){a.setFromQuaternion(s,void 0,!1)}a._onChange(f),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:c},modelViewMatrix:{value:new tn},normalMatrix:{value:new de}}),this.matrix=new tn,this.matrixWorld=new tn,this.matrixAutoUpdate=Ln.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,a){this.quaternion.setFromAxisAngle(e,a)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,a){return Xs.setFromAxisAngle(e,a),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(e,a){return Xs.setFromAxisAngle(e,a),this.quaternion.premultiply(Xs),this}rotateX(e){return this.rotateOnAxis(Ev,e)}rotateY(e){return this.rotateOnAxis(bv,e)}rotateZ(e){return this.rotateOnAxis(Tv,e)}translateOnAxis(e,a){return Mv.copy(e).applyQuaternion(this.quaternion),this.position.add(Mv.multiplyScalar(a)),this}translateX(e){return this.translateOnAxis(Ev,e)}translateY(e){return this.translateOnAxis(bv,e)}translateZ(e){return this.translateOnAxis(Tv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xa.copy(this.matrixWorld).invert())}lookAt(e,a,s){e.isVector3?Qc.copy(e):Qc.set(e,a,s);const c=this.parent;this.updateWorldMatrix(!0,!1),ol.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xa.lookAt(ol,Qc,this.up):xa.lookAt(Qc,ol,this.up),this.quaternion.setFromRotationMatrix(xa),c&&(xa.extractRotation(c.matrixWorld),Xs.setFromRotationMatrix(xa),this.quaternion.premultiply(Xs.invert()))}add(e){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Av),js.child=e,this.dispatchEvent(js),js.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const a=this.children.indexOf(e);return a!==-1&&(e.parent=null,this.children.splice(a,1),e.dispatchEvent(gb),Mh.child=e,this.dispatchEvent(Mh),Mh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xa.multiply(e.parent.matrixWorld)),e.applyMatrix4(xa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Av),js.child=e,this.dispatchEvent(js),js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,a){if(this[e]===a)return this;for(let s=0,c=this.children.length;s<c;s++){const d=this.children[s].getObjectByProperty(e,a);if(d!==void 0)return d}}getObjectsByProperty(e,a,s=[]){this[e]===a&&s.push(this);const c=this.children;for(let f=0,d=c.length;f<d;f++)c[f].getObjectsByProperty(e,a,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ol,e,pb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ol,mb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const a=this.matrixWorld.elements;return e.set(a[8],a[9],a[10]).normalize()}raycast(){}traverse(e){e(this);const a=this.children;for(let s=0,c=a.length;s<c;s++)a[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const a=this.children;for(let s=0,c=a.length;s<c;s++)a[s].traverseVisible(e)}traverseAncestors(e){const a=this.parent;a!==null&&(e(a),a.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const a=this.children;for(let s=0,c=a.length;s<c;s++)a[s].updateMatrixWorld(e)}updateWorldMatrix(e,a){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),a===!0){const c=this.children;for(let f=0,d=c.length;f<d;f++)c[f].updateWorldMatrix(!1,!0)}}toJSON(e){const a=e===void 0||typeof e=="string",s={};a&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const c={};c.uuid=this.uuid,c.type=this.type,this.name!==""&&(c.name=this.name),this.castShadow===!0&&(c.castShadow=!0),this.receiveShadow===!0&&(c.receiveShadow=!0),this.visible===!1&&(c.visible=!1),this.frustumCulled===!1&&(c.frustumCulled=!1),this.renderOrder!==0&&(c.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(c.userData=this.userData),c.layers=this.layers.mask,c.matrix=this.matrix.toArray(),c.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(c.matrixAutoUpdate=!1),this.isInstancedMesh&&(c.type="InstancedMesh",c.count=this.count,c.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(c.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(c.type="BatchedMesh",c.perObjectFrustumCulled=this.perObjectFrustumCulled,c.sortObjects=this.sortObjects,c.drawRanges=this._drawRanges,c.reservedRanges=this._reservedRanges,c.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?{min:h.boundingBox.min.toArray(),max:h.boundingBox.max.toArray()}:void 0,boundingSphere:h.boundingSphere?{radius:h.boundingSphere.radius,center:h.boundingSphere.center.toArray()}:void 0})),c.instanceInfo=this._instanceInfo.map(h=>({...h})),c.availableInstanceIds=this._availableInstanceIds.slice(),c.availableGeometryIds=this._availableGeometryIds.slice(),c.nextIndexStart=this._nextIndexStart,c.nextVertexStart=this._nextVertexStart,c.geometryCount=this._geometryCount,c.maxInstanceCount=this._maxInstanceCount,c.maxVertexCount=this._maxVertexCount,c.maxIndexCount=this._maxIndexCount,c.geometryInitialized=this._geometryInitialized,c.matricesTexture=this._matricesTexture.toJSON(e),c.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(c.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(c.boundingSphere={center:this.boundingSphere.center.toArray(),radius:this.boundingSphere.radius}),this.boundingBox!==null&&(c.boundingBox={min:this.boundingBox.min.toArray(),max:this.boundingBox.max.toArray()}));function f(h,m){return h[m.uuid]===void 0&&(h[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?c.background=this.background.toJSON():this.background.isTexture&&(c.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(c.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){c.geometry=f(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const m=h.shapes;if(Array.isArray(m))for(let g=0,v=m.length;g<v;g++){const p=m[g];f(e.shapes,p)}else f(e.shapes,m)}}if(this.isSkinnedMesh&&(c.bindMode=this.bindMode,c.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),c.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let m=0,g=this.material.length;m<g;m++)h.push(f(e.materials,this.material[m]));c.material=h}else c.material=f(e.materials,this.material);if(this.children.length>0){c.children=[];for(let h=0;h<this.children.length;h++)c.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){c.animations=[];for(let h=0;h<this.animations.length;h++){const m=this.animations[h];c.animations.push(f(e.animations,m))}}if(a){const h=d(e.geometries),m=d(e.materials),g=d(e.textures),v=d(e.images),p=d(e.shapes),x=d(e.skeletons),M=d(e.animations),E=d(e.nodes);h.length>0&&(s.geometries=h),m.length>0&&(s.materials=m),g.length>0&&(s.textures=g),v.length>0&&(s.images=v),p.length>0&&(s.shapes=p),x.length>0&&(s.skeletons=x),M.length>0&&(s.animations=M),E.length>0&&(s.nodes=E)}return s.object=c,s;function d(h){const m=[];for(const g in h){const v=h[g];delete v.metadata,m.push(v)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,a=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),a===!0)for(let s=0;s<e.children.length;s++){const c=e.children[s];this.add(c.clone())}return this}}Ln.DEFAULT_UP=new nt(0,1,0);Ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Di=new nt,ya=new nt,Eh=new nt,Sa=new nt,qs=new nt,Ys=new nt,Rv=new nt,bh=new nt,Th=new nt,Ah=new nt,Rh=new an,Ch=new an,wh=new an;class Ui{constructor(e=new nt,a=new nt,s=new nt){this.a=e,this.b=a,this.c=s}static getNormal(e,a,s,c){c.subVectors(s,a),Di.subVectors(e,a),c.cross(Di);const f=c.lengthSq();return f>0?c.multiplyScalar(1/Math.sqrt(f)):c.set(0,0,0)}static getBarycoord(e,a,s,c,f){Di.subVectors(c,a),ya.subVectors(s,a),Eh.subVectors(e,a);const d=Di.dot(Di),h=Di.dot(ya),m=Di.dot(Eh),g=ya.dot(ya),v=ya.dot(Eh),p=d*g-h*h;if(p===0)return f.set(0,0,0),null;const x=1/p,M=(g*m-h*v)*x,E=(d*v-h*m)*x;return f.set(1-M-E,E,M)}static containsPoint(e,a,s,c){return this.getBarycoord(e,a,s,c,Sa)===null?!1:Sa.x>=0&&Sa.y>=0&&Sa.x+Sa.y<=1}static getInterpolation(e,a,s,c,f,d,h,m){return this.getBarycoord(e,a,s,c,Sa)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(f,Sa.x),m.addScaledVector(d,Sa.y),m.addScaledVector(h,Sa.z),m)}static getInterpolatedAttribute(e,a,s,c,f,d){return Rh.setScalar(0),Ch.setScalar(0),wh.setScalar(0),Rh.fromBufferAttribute(e,a),Ch.fromBufferAttribute(e,s),wh.fromBufferAttribute(e,c),d.setScalar(0),d.addScaledVector(Rh,f.x),d.addScaledVector(Ch,f.y),d.addScaledVector(wh,f.z),d}static isFrontFacing(e,a,s,c){return Di.subVectors(s,a),ya.subVectors(e,a),Di.cross(ya).dot(c)<0}set(e,a,s){return this.a.copy(e),this.b.copy(a),this.c.copy(s),this}setFromPointsAndIndices(e,a,s,c){return this.a.copy(e[a]),this.b.copy(e[s]),this.c.copy(e[c]),this}setFromAttributeAndIndices(e,a,s,c){return this.a.fromBufferAttribute(e,a),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,c),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Di.subVectors(this.c,this.b),ya.subVectors(this.a,this.b),Di.cross(ya).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ui.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,a){return Ui.getBarycoord(e,this.a,this.b,this.c,a)}getInterpolation(e,a,s,c,f){return Ui.getInterpolation(e,this.a,this.b,this.c,a,s,c,f)}containsPoint(e){return Ui.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ui.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,a){const s=this.a,c=this.b,f=this.c;let d,h;qs.subVectors(c,s),Ys.subVectors(f,s),bh.subVectors(e,s);const m=qs.dot(bh),g=Ys.dot(bh);if(m<=0&&g<=0)return a.copy(s);Th.subVectors(e,c);const v=qs.dot(Th),p=Ys.dot(Th);if(v>=0&&p<=v)return a.copy(c);const x=m*p-v*g;if(x<=0&&m>=0&&v<=0)return d=m/(m-v),a.copy(s).addScaledVector(qs,d);Ah.subVectors(e,f);const M=qs.dot(Ah),E=Ys.dot(Ah);if(E>=0&&M<=E)return a.copy(f);const A=M*g-m*E;if(A<=0&&g>=0&&E<=0)return h=g/(g-E),a.copy(s).addScaledVector(Ys,h);const S=v*E-M*p;if(S<=0&&p-v>=0&&M-E>=0)return Rv.subVectors(f,c),h=(p-v)/(p-v+(M-E)),a.copy(c).addScaledVector(Rv,h);const y=1/(S+A+x);return d=A*y,h=x*y,a.copy(s).addScaledVector(qs,d).addScaledVector(Ys,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Bx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rr={h:0,s:0,l:0},Jc={h:0,s:0,l:0};function Nh(o,e,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?o+(e-o)*6*a:a<1/2?e:a<2/3?o+(e-o)*6*(2/3-a):o}class Ee{constructor(e,a,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,a,s)}set(e,a,s){if(a===void 0&&s===void 0){const c=e;c&&c.isColor?this.copy(c):typeof c=="number"?this.setHex(c):typeof c=="string"&&this.setStyle(c)}else this.setRGB(e,a,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,a=Si){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,De.toWorkingColorSpace(this,a),this}setRGB(e,a,s,c=De.workingColorSpace){return this.r=e,this.g=a,this.b=s,De.toWorkingColorSpace(this,c),this}setHSL(e,a,s,c=De.workingColorSpace){if(e=$1(e,1),a=Re(a,0,1),s=Re(s,0,1),a===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+a):s+a-s*a,d=2*s-f;this.r=Nh(d,f,e+1/3),this.g=Nh(d,f,e),this.b=Nh(d,f,e-1/3)}return De.toWorkingColorSpace(this,c),this}setStyle(e,a=Si){function s(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let c;if(c=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const d=c[1],h=c[2];switch(d){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,a);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,a);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,a);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(c=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=c[1],d=f.length;if(d===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,a);if(d===6)return this.setHex(parseInt(f,16),a);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,a);return this}setColorName(e,a=Si){const s=Bx[e.toLowerCase()];return s!==void 0?this.setHex(s,a):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Aa(e.r),this.g=Aa(e.g),this.b=Aa(e.b),this}copyLinearToSRGB(e){return this.r=to(e.r),this.g=to(e.g),this.b=to(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Si){return De.fromWorkingColorSpace(Fn.copy(this),e),Math.round(Re(Fn.r*255,0,255))*65536+Math.round(Re(Fn.g*255,0,255))*256+Math.round(Re(Fn.b*255,0,255))}getHexString(e=Si){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,a=De.workingColorSpace){De.fromWorkingColorSpace(Fn.copy(this),a);const s=Fn.r,c=Fn.g,f=Fn.b,d=Math.max(s,c,f),h=Math.min(s,c,f);let m,g;const v=(h+d)/2;if(h===d)m=0,g=0;else{const p=d-h;switch(g=v<=.5?p/(d+h):p/(2-d-h),d){case s:m=(c-f)/p+(c<f?6:0);break;case c:m=(f-s)/p+2;break;case f:m=(s-c)/p+4;break}m/=6}return e.h=m,e.s=g,e.l=v,e}getRGB(e,a=De.workingColorSpace){return De.fromWorkingColorSpace(Fn.copy(this),a),e.r=Fn.r,e.g=Fn.g,e.b=Fn.b,e}getStyle(e=Si){De.fromWorkingColorSpace(Fn.copy(this),e);const a=Fn.r,s=Fn.g,c=Fn.b;return e!==Si?`color(${e} ${a.toFixed(3)} ${s.toFixed(3)} ${c.toFixed(3)})`:`rgb(${Math.round(a*255)},${Math.round(s*255)},${Math.round(c*255)})`}offsetHSL(e,a,s){return this.getHSL(rr),this.setHSL(rr.h+e,rr.s+a,rr.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,a){return this.r=e.r+a.r,this.g=e.g+a.g,this.b=e.b+a.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,a){return this.r+=(e.r-this.r)*a,this.g+=(e.g-this.g)*a,this.b+=(e.b-this.b)*a,this}lerpColors(e,a,s){return this.r=e.r+(a.r-e.r)*s,this.g=e.g+(a.g-e.g)*s,this.b=e.b+(a.b-e.b)*s,this}lerpHSL(e,a){this.getHSL(rr),e.getHSL(Jc);const s=hh(rr.h,Jc.h,a),c=hh(rr.s,Jc.s,a),f=hh(rr.l,Jc.l,a);return this.setHSL(s,c,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const a=this.r,s=this.g,c=this.b,f=e.elements;return this.r=f[0]*a+f[3]*s+f[6]*c,this.g=f[1]*a+f[4]*s+f[7]*c,this.b=f[2]*a+f[5]*s+f[8]*c,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,a=0){return this.r=e[a],this.g=e[a+1],this.b=e[a+2],this}toArray(e=[],a=0){return e[a]=this.r,e[a+1]=this.g,e[a+2]=this.b,e}fromBufferAttribute(e,a){return this.r=e.getX(a),this.g=e.getY(a),this.b=e.getZ(a),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Fn=new Ee;Ee.NAMES=Bx;let _b=0;class oo extends so{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_b++}),this.uuid=vl(),this.name="",this.type="Material",this.blending=$s,this.side=ur,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kh,this.blendDst=Xh,this.blendEquation=jr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=eo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bs,this.stencilZFail=Bs,this.stencilZPass=Bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const a in e){const s=e[a];if(s===void 0){console.warn(`THREE.Material: parameter '${a}' has value of undefined.`);continue}const c=this[a];if(c===void 0){console.warn(`THREE.Material: '${a}' is not a property of THREE.${this.type}.`);continue}c&&c.isColor?c.set(s):c&&c.isVector3&&s&&s.isVector3?c.copy(s):this[a]=s}}toJSON(e){const a=e===void 0||typeof e=="string";a&&(e={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==$s&&(s.blending=this.blending),this.side!==ur&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==kh&&(s.blendSrc=this.blendSrc),this.blendDst!==Xh&&(s.blendDst=this.blendDst),this.blendEquation!==jr&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==eo&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hv&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bs&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Bs&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Bs&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function c(f){const d=[];for(const h in f){const m=f[h];delete m.metadata,d.push(m)}return d}if(a){const f=c(e.textures),d=c(e.images);f.length>0&&(s.textures=f),d.length>0&&(s.images=d)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const a=e.clippingPlanes;let s=null;if(a!==null){const c=a.length;s=new Array(c);for(let f=0;f!==c;++f)s[f]=a[f].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Fx extends oo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=Mx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const fn=new nt,$c=new Le;let vb=0;class Ki{constructor(e,a,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vb++}),this.name="",this.array=e,this.itemSize=a,this.count=e!==void 0?e.length/a:0,this.normalized=s,this.usage=pv,this.updateRanges=[],this.gpuType=ba,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,a){this.updateRanges.push({start:e,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,a,s){e*=this.itemSize,s*=a.itemSize;for(let c=0,f=this.itemSize;c<f;c++)this.array[e+c]=a.array[s+c];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let a=0,s=this.count;a<s;a++)$c.fromBufferAttribute(this,a),$c.applyMatrix3(e),this.setXY(a,$c.x,$c.y);else if(this.itemSize===3)for(let a=0,s=this.count;a<s;a++)fn.fromBufferAttribute(this,a),fn.applyMatrix3(e),this.setXYZ(a,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let a=0,s=this.count;a<s;a++)fn.fromBufferAttribute(this,a),fn.applyMatrix4(e),this.setXYZ(a,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let a=0,s=this.count;a<s;a++)fn.fromBufferAttribute(this,a),fn.applyNormalMatrix(e),this.setXYZ(a,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let a=0,s=this.count;a<s;a++)fn.fromBufferAttribute(this,a),fn.transformDirection(e),this.setXYZ(a,fn.x,fn.y,fn.z);return this}set(e,a=0){return this.array.set(e,a),this}getComponent(e,a){let s=this.array[e*this.itemSize+a];return this.normalized&&(s=al(s,this.array)),s}setComponent(e,a,s){return this.normalized&&(s=Qn(s,this.array)),this.array[e*this.itemSize+a]=s,this}getX(e){let a=this.array[e*this.itemSize];return this.normalized&&(a=al(a,this.array)),a}setX(e,a){return this.normalized&&(a=Qn(a,this.array)),this.array[e*this.itemSize]=a,this}getY(e){let a=this.array[e*this.itemSize+1];return this.normalized&&(a=al(a,this.array)),a}setY(e,a){return this.normalized&&(a=Qn(a,this.array)),this.array[e*this.itemSize+1]=a,this}getZ(e){let a=this.array[e*this.itemSize+2];return this.normalized&&(a=al(a,this.array)),a}setZ(e,a){return this.normalized&&(a=Qn(a,this.array)),this.array[e*this.itemSize+2]=a,this}getW(e){let a=this.array[e*this.itemSize+3];return this.normalized&&(a=al(a,this.array)),a}setW(e,a){return this.normalized&&(a=Qn(a,this.array)),this.array[e*this.itemSize+3]=a,this}setXY(e,a,s){return e*=this.itemSize,this.normalized&&(a=Qn(a,this.array),s=Qn(s,this.array)),this.array[e+0]=a,this.array[e+1]=s,this}setXYZ(e,a,s,c){return e*=this.itemSize,this.normalized&&(a=Qn(a,this.array),s=Qn(s,this.array),c=Qn(c,this.array)),this.array[e+0]=a,this.array[e+1]=s,this.array[e+2]=c,this}setXYZW(e,a,s,c,f){return e*=this.itemSize,this.normalized&&(a=Qn(a,this.array),s=Qn(s,this.array),c=Qn(c,this.array),f=Qn(f,this.array)),this.array[e+0]=a,this.array[e+1]=s,this.array[e+2]=c,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==pv&&(e.usage=this.usage),e}}class Hx extends Ki{constructor(e,a,s){super(new Uint16Array(e),a,s)}}class Gx extends Ki{constructor(e,a,s){super(new Uint32Array(e),a,s)}}class dn extends Ki{constructor(e,a,s){super(new Float32Array(e),a,s)}}let xb=0;const yi=new tn,Dh=new Ln,Ws=new nt,ci=new yl,ll=new yl,bn=new nt;class Mi extends so{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xb++}),this.uuid=vl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ox(e)?Gx:Hx)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,a){return this.attributes[e]=a,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,a,s=0){this.groups.push({start:e,count:a,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,a){this.drawRange.start=e,this.drawRange.count=a}applyMatrix4(e){const a=this.attributes.position;a!==void 0&&(a.applyMatrix4(e),a.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new de().getNormalMatrix(e);s.applyNormalMatrix(f),s.needsUpdate=!0}const c=this.attributes.tangent;return c!==void 0&&(c.transformDirection(e),c.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return yi.makeRotationFromQuaternion(e),this.applyMatrix4(yi),this}rotateX(e){return yi.makeRotationX(e),this.applyMatrix4(yi),this}rotateY(e){return yi.makeRotationY(e),this.applyMatrix4(yi),this}rotateZ(e){return yi.makeRotationZ(e),this.applyMatrix4(yi),this}translate(e,a,s){return yi.makeTranslation(e,a,s),this.applyMatrix4(yi),this}scale(e,a,s){return yi.makeScale(e,a,s),this.applyMatrix4(yi),this}lookAt(e){return Dh.lookAt(e),Dh.updateMatrix(),this.applyMatrix4(Dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(e){const a=this.getAttribute("position");if(a===void 0){const s=[];for(let c=0,f=e.length;c<f;c++){const d=e[c];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new dn(s,3))}else{const s=Math.min(e.length,a.count);for(let c=0;c<s;c++){const f=e[c];a.setXYZ(c,f.x,f.y,f.z||0)}e.length>a.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),a.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yl);const e=this.attributes.position,a=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new nt(-1/0,-1/0,-1/0),new nt(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),a)for(let s=0,c=a.length;s<c;s++){const f=a[s];ci.setFromBufferAttribute(f),this.morphTargetsRelative?(bn.addVectors(this.boundingBox.min,ci.min),this.boundingBox.expandByPoint(bn),bn.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(bn)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ru);const e=this.attributes.position,a=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new nt,1/0);return}if(e){const s=this.boundingSphere.center;if(ci.setFromBufferAttribute(e),a)for(let f=0,d=a.length;f<d;f++){const h=a[f];ll.setFromBufferAttribute(h),this.morphTargetsRelative?(bn.addVectors(ci.min,ll.min),ci.expandByPoint(bn),bn.addVectors(ci.max,ll.max),ci.expandByPoint(bn)):(ci.expandByPoint(ll.min),ci.expandByPoint(ll.max))}ci.getCenter(s);let c=0;for(let f=0,d=e.count;f<d;f++)bn.fromBufferAttribute(e,f),c=Math.max(c,s.distanceToSquared(bn));if(a)for(let f=0,d=a.length;f<d;f++){const h=a[f],m=this.morphTargetsRelative;for(let g=0,v=h.count;g<v;g++)bn.fromBufferAttribute(h,g),m&&(Ws.fromBufferAttribute(e,g),bn.add(Ws)),c=Math.max(c,s.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(c),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,a=this.attributes;if(e===null||a.position===void 0||a.normal===void 0||a.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=a.position,c=a.normal,f=a.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ki(new Float32Array(4*s.count),4));const d=this.getAttribute("tangent"),h=[],m=[];for(let H=0;H<s.count;H++)h[H]=new nt,m[H]=new nt;const g=new nt,v=new nt,p=new nt,x=new Le,M=new Le,E=new Le,A=new nt,S=new nt;function y(H,R,w){g.fromBufferAttribute(s,H),v.fromBufferAttribute(s,R),p.fromBufferAttribute(s,w),x.fromBufferAttribute(f,H),M.fromBufferAttribute(f,R),E.fromBufferAttribute(f,w),v.sub(g),p.sub(g),M.sub(x),E.sub(x);const F=1/(M.x*E.y-E.x*M.y);isFinite(F)&&(A.copy(v).multiplyScalar(E.y).addScaledVector(p,-M.y).multiplyScalar(F),S.copy(p).multiplyScalar(M.x).addScaledVector(v,-E.x).multiplyScalar(F),h[H].add(A),h[R].add(A),h[w].add(A),m[H].add(S),m[R].add(S),m[w].add(S))}let U=this.groups;U.length===0&&(U=[{start:0,count:e.count}]);for(let H=0,R=U.length;H<R;++H){const w=U[H],F=w.start,ot=w.count;for(let rt=F,Q=F+ot;rt<Q;rt+=3)y(e.getX(rt+0),e.getX(rt+1),e.getX(rt+2))}const L=new nt,b=new nt,k=new nt,B=new nt;function P(H){k.fromBufferAttribute(c,H),B.copy(k);const R=h[H];L.copy(R),L.sub(k.multiplyScalar(k.dot(R))).normalize(),b.crossVectors(B,R);const F=b.dot(m[H])<0?-1:1;d.setXYZW(H,L.x,L.y,L.z,F)}for(let H=0,R=U.length;H<R;++H){const w=U[H],F=w.start,ot=w.count;for(let rt=F,Q=F+ot;rt<Q;rt+=3)P(e.getX(rt+0)),P(e.getX(rt+1)),P(e.getX(rt+2))}}computeVertexNormals(){const e=this.index,a=this.getAttribute("position");if(a!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Ki(new Float32Array(a.count*3),3),this.setAttribute("normal",s);else for(let x=0,M=s.count;x<M;x++)s.setXYZ(x,0,0,0);const c=new nt,f=new nt,d=new nt,h=new nt,m=new nt,g=new nt,v=new nt,p=new nt;if(e)for(let x=0,M=e.count;x<M;x+=3){const E=e.getX(x+0),A=e.getX(x+1),S=e.getX(x+2);c.fromBufferAttribute(a,E),f.fromBufferAttribute(a,A),d.fromBufferAttribute(a,S),v.subVectors(d,f),p.subVectors(c,f),v.cross(p),h.fromBufferAttribute(s,E),m.fromBufferAttribute(s,A),g.fromBufferAttribute(s,S),h.add(v),m.add(v),g.add(v),s.setXYZ(E,h.x,h.y,h.z),s.setXYZ(A,m.x,m.y,m.z),s.setXYZ(S,g.x,g.y,g.z)}else for(let x=0,M=a.count;x<M;x+=3)c.fromBufferAttribute(a,x+0),f.fromBufferAttribute(a,x+1),d.fromBufferAttribute(a,x+2),v.subVectors(d,f),p.subVectors(c,f),v.cross(p),s.setXYZ(x+0,v.x,v.y,v.z),s.setXYZ(x+1,v.x,v.y,v.z),s.setXYZ(x+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let a=0,s=e.count;a<s;a++)bn.fromBufferAttribute(e,a),bn.normalize(),e.setXYZ(a,bn.x,bn.y,bn.z)}toNonIndexed(){function e(h,m){const g=h.array,v=h.itemSize,p=h.normalized,x=new g.constructor(m.length*v);let M=0,E=0;for(let A=0,S=m.length;A<S;A++){h.isInterleavedBufferAttribute?M=m[A]*h.data.stride+h.offset:M=m[A]*v;for(let y=0;y<v;y++)x[E++]=g[M++]}return new Ki(x,v,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const a=new Mi,s=this.index.array,c=this.attributes;for(const h in c){const m=c[h],g=e(m,s);a.setAttribute(h,g)}const f=this.morphAttributes;for(const h in f){const m=[],g=f[h];for(let v=0,p=g.length;v<p;v++){const x=g[v],M=e(x,s);m.push(M)}a.morphAttributes[h]=m}a.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,m=d.length;h<m;h++){const g=d[h];a.addGroup(g.start,g.count,g.materialIndex)}return a}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const m=this.parameters;for(const g in m)m[g]!==void 0&&(e[g]=m[g]);return e}e.data={attributes:{}};const a=this.index;a!==null&&(e.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});const s=this.attributes;for(const m in s){const g=s[m];e.data.attributes[m]=g.toJSON(e.data)}const c={};let f=!1;for(const m in this.morphAttributes){const g=this.morphAttributes[m],v=[];for(let p=0,x=g.length;p<x;p++){const M=g[p];v.push(M.toJSON(e.data))}v.length>0&&(c[m]=v,f=!0)}f&&(e.data.morphAttributes=c,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere={center:h.center.toArray(),radius:h.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const a={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const c=e.attributes;for(const g in c){const v=c[g];this.setAttribute(g,v.clone(a))}const f=e.morphAttributes;for(const g in f){const v=[],p=f[g];for(let x=0,M=p.length;x<M;x++)v.push(p[x].clone(a));this.morphAttributes[g]=v}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let g=0,v=d.length;g<v;g++){const p=d[g];this.addGroup(p.start,p.count,p.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Cv=new tn,Fr=new Ix,tu=new Ru,wv=new nt,eu=new nt,nu=new nt,iu=new nt,Uh=new nt,au=new nt,Nv=new nt,ru=new nt;class Oi extends Ln{constructor(e=new Mi,a=new Fx){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,a){return super.copy(e,a),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const a=this.geometry.morphAttributes,s=Object.keys(a);if(s.length>0){const c=a[s[0]];if(c!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=c.length;f<d;f++){const h=c[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}getVertexPosition(e,a){const s=this.geometry,c=s.attributes.position,f=s.morphAttributes.position,d=s.morphTargetsRelative;a.fromBufferAttribute(c,e);const h=this.morphTargetInfluences;if(f&&h){au.set(0,0,0);for(let m=0,g=f.length;m<g;m++){const v=h[m],p=f[m];v!==0&&(Uh.fromBufferAttribute(p,e),d?au.addScaledVector(Uh,v):au.addScaledVector(Uh.sub(a),v))}a.add(au)}return a}raycast(e,a){const s=this.geometry,c=this.material,f=this.matrixWorld;c!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),tu.copy(s.boundingSphere),tu.applyMatrix4(f),Fr.copy(e.ray).recast(e.near),!(tu.containsPoint(Fr.origin)===!1&&(Fr.intersectSphere(tu,wv)===null||Fr.origin.distanceToSquared(wv)>(e.far-e.near)**2))&&(Cv.copy(f).invert(),Fr.copy(e.ray).applyMatrix4(Cv),!(s.boundingBox!==null&&Fr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,a,Fr)))}_computeIntersections(e,a,s){let c;const f=this.geometry,d=this.material,h=f.index,m=f.attributes.position,g=f.attributes.uv,v=f.attributes.uv1,p=f.attributes.normal,x=f.groups,M=f.drawRange;if(h!==null)if(Array.isArray(d))for(let E=0,A=x.length;E<A;E++){const S=x[E],y=d[S.materialIndex],U=Math.max(S.start,M.start),L=Math.min(h.count,Math.min(S.start+S.count,M.start+M.count));for(let b=U,k=L;b<k;b+=3){const B=h.getX(b),P=h.getX(b+1),H=h.getX(b+2);c=su(this,y,e,s,g,v,p,B,P,H),c&&(c.faceIndex=Math.floor(b/3),c.face.materialIndex=S.materialIndex,a.push(c))}}else{const E=Math.max(0,M.start),A=Math.min(h.count,M.start+M.count);for(let S=E,y=A;S<y;S+=3){const U=h.getX(S),L=h.getX(S+1),b=h.getX(S+2);c=su(this,d,e,s,g,v,p,U,L,b),c&&(c.faceIndex=Math.floor(S/3),a.push(c))}}else if(m!==void 0)if(Array.isArray(d))for(let E=0,A=x.length;E<A;E++){const S=x[E],y=d[S.materialIndex],U=Math.max(S.start,M.start),L=Math.min(m.count,Math.min(S.start+S.count,M.start+M.count));for(let b=U,k=L;b<k;b+=3){const B=b,P=b+1,H=b+2;c=su(this,y,e,s,g,v,p,B,P,H),c&&(c.faceIndex=Math.floor(b/3),c.face.materialIndex=S.materialIndex,a.push(c))}}else{const E=Math.max(0,M.start),A=Math.min(m.count,M.start+M.count);for(let S=E,y=A;S<y;S+=3){const U=S,L=S+1,b=S+2;c=su(this,d,e,s,g,v,p,U,L,b),c&&(c.faceIndex=Math.floor(S/3),a.push(c))}}}}function yb(o,e,a,s,c,f,d,h){let m;if(e.side===Jn?m=s.intersectTriangle(d,f,c,!0,h):m=s.intersectTriangle(c,f,d,e.side===ur,h),m===null)return null;ru.copy(h),ru.applyMatrix4(o.matrixWorld);const g=a.ray.origin.distanceTo(ru);return g<a.near||g>a.far?null:{distance:g,point:ru.clone(),object:o}}function su(o,e,a,s,c,f,d,h,m,g){o.getVertexPosition(h,eu),o.getVertexPosition(m,nu),o.getVertexPosition(g,iu);const v=yb(o,e,a,s,eu,nu,iu,Nv);if(v){const p=new nt;Ui.getBarycoord(Nv,eu,nu,iu,p),c&&(v.uv=Ui.getInterpolatedAttribute(c,h,m,g,p,new Le)),f&&(v.uv1=Ui.getInterpolatedAttribute(f,h,m,g,p,new Le)),d&&(v.normal=Ui.getInterpolatedAttribute(d,h,m,g,p,new nt),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const x={a:h,b:m,c:g,normal:new nt,materialIndex:0};Ui.getNormal(eu,nu,iu,x.normal),v.face=x,v.barycoord=p}return v}class lo extends Mi{constructor(e=1,a=1,s=1,c=1,f=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:a,depth:s,widthSegments:c,heightSegments:f,depthSegments:d};const h=this;c=Math.floor(c),f=Math.floor(f),d=Math.floor(d);const m=[],g=[],v=[],p=[];let x=0,M=0;E("z","y","x",-1,-1,s,a,e,d,f,0),E("z","y","x",1,-1,s,a,-e,d,f,1),E("x","z","y",1,1,e,s,a,c,d,2),E("x","z","y",1,-1,e,s,-a,c,d,3),E("x","y","z",1,-1,e,a,s,c,f,4),E("x","y","z",-1,-1,e,a,-s,c,f,5),this.setIndex(m),this.setAttribute("position",new dn(g,3)),this.setAttribute("normal",new dn(v,3)),this.setAttribute("uv",new dn(p,2));function E(A,S,y,U,L,b,k,B,P,H,R){const w=b/P,F=k/H,ot=b/2,rt=k/2,Q=B/2,ut=P+1,j=H+1;let st=0,J=0;const xt=new nt;for(let St=0;St<j;St++){const Ft=St*F-rt;for(let ae=0;ae<ut;ae++){const be=ae*w-ot;xt[A]=be*U,xt[S]=Ft*L,xt[y]=Q,g.push(xt.x,xt.y,xt.z),xt[A]=0,xt[S]=0,xt[y]=B>0?1:-1,v.push(xt.x,xt.y,xt.z),p.push(ae/P),p.push(1-St/H),st+=1}}for(let St=0;St<H;St++)for(let Ft=0;Ft<P;Ft++){const ae=x+Ft+ut*St,be=x+Ft+ut*(St+1),D=x+(Ft+1)+ut*(St+1),Z=x+(Ft+1)+ut*St;m.push(ae,be,Z),m.push(be,D,Z),J+=6}h.addGroup(M,J,R),M+=J,x+=st}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ro(o){const e={};for(const a in o){e[a]={};for(const s in o[a]){const c=o[a][s];c&&(c.isColor||c.isMatrix3||c.isMatrix4||c.isVector2||c.isVector3||c.isVector4||c.isTexture||c.isQuaternion)?c.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[a][s]=null):e[a][s]=c.clone():Array.isArray(c)?e[a][s]=c.slice():e[a][s]=c}}return e}function Xn(o){const e={};for(let a=0;a<o.length;a++){const s=ro(o[a]);for(const c in s)e[c]=s[c]}return e}function Sb(o){const e=[];for(let a=0;a<o.length;a++)e.push(o[a].clone());return e}function Vx(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:De.workingColorSpace}const Mb={clone:ro,merge:Xn};var Eb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fr extends oo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Eb,this.fragmentShader=bb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ro(e.uniforms),this.uniformsGroups=Sb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const a=super.toJSON(e);a.glslVersion=this.glslVersion,a.uniforms={};for(const c in this.uniforms){const d=this.uniforms[c].value;d&&d.isTexture?a.uniforms[c]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?a.uniforms[c]={type:"c",value:d.getHex()}:d&&d.isVector2?a.uniforms[c]={type:"v2",value:d.toArray()}:d&&d.isVector3?a.uniforms[c]={type:"v3",value:d.toArray()}:d&&d.isVector4?a.uniforms[c]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?a.uniforms[c]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?a.uniforms[c]={type:"m4",value:d.toArray()}:a.uniforms[c]={value:d}}Object.keys(this.defines).length>0&&(a.defines=this.defines),a.vertexShader=this.vertexShader,a.fragmentShader=this.fragmentShader,a.lights=this.lights,a.clipping=this.clipping;const s={};for(const c in this.extensions)this.extensions[c]===!0&&(s[c]=!0);return Object.keys(s).length>0&&(a.extensions=s),a}}class kx extends Ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tn,this.projectionMatrix=new tn,this.projectionMatrixInverse=new tn,this.coordinateSystem=Ta}copy(e,a){return super.copy(e,a),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,a){super.updateWorldMatrix(e,a),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const sr=new nt,Dv=new Le,Uv=new Le;class ui extends kx{constructor(e=50,a=1,s=.1,c=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=c,this.focus=10,this.aspect=a,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,a){return super.copy(e,a),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const a=.5*this.getFilmHeight()/e;this.fov=Cp*2*Math.atan(a),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(dh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cp*2*Math.atan(Math.tan(dh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,a,s){sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(sr.x,sr.y).multiplyScalar(-e/sr.z),sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(sr.x,sr.y).multiplyScalar(-e/sr.z)}getViewSize(e,a){return this.getViewBounds(e,Dv,Uv),a.subVectors(Uv,Dv)}setViewOffset(e,a,s,c,f,d){this.aspect=e/a,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=c,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let a=e*Math.tan(dh*.5*this.fov)/this.zoom,s=2*a,c=this.aspect*s,f=-.5*c;const d=this.view;if(this.view!==null&&this.view.enabled){const m=d.fullWidth,g=d.fullHeight;f+=d.offsetX*c/m,a-=d.offsetY*s/g,c*=d.width/m,s*=d.height/g}const h=this.filmOffset;h!==0&&(f+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+c,a,a-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const a=super.toJSON(e);return a.object.fov=this.fov,a.object.zoom=this.zoom,a.object.near=this.near,a.object.far=this.far,a.object.focus=this.focus,a.object.aspect=this.aspect,this.view!==null&&(a.object.view=Object.assign({},this.view)),a.object.filmGauge=this.filmGauge,a.object.filmOffset=this.filmOffset,a}}const Zs=-90,Ks=1;class Tb extends Ln{constructor(e,a,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const c=new ui(Zs,Ks,e,a);c.layers=this.layers,this.add(c);const f=new ui(Zs,Ks,e,a);f.layers=this.layers,this.add(f);const d=new ui(Zs,Ks,e,a);d.layers=this.layers,this.add(d);const h=new ui(Zs,Ks,e,a);h.layers=this.layers,this.add(h);const m=new ui(Zs,Ks,e,a);m.layers=this.layers,this.add(m);const g=new ui(Zs,Ks,e,a);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const e=this.coordinateSystem,a=this.children.concat(),[s,c,f,d,h,m]=a;for(const g of a)this.remove(g);if(e===Ta)s.up.set(0,1,0),s.lookAt(1,0,0),c.up.set(0,1,0),c.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===Su)s.up.set(0,-1,0),s.lookAt(-1,0,0),c.up.set(0,-1,0),c.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const g of a)this.add(g),g.updateMatrixWorld()}update(e,a){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:c}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,d,h,m,g,v]=this.children,p=e.getRenderTarget(),x=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const A=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,c),e.render(a,f),e.setRenderTarget(s,1,c),e.render(a,d),e.setRenderTarget(s,2,c),e.render(a,h),e.setRenderTarget(s,3,c),e.render(a,m),e.setRenderTarget(s,4,c),e.render(a,g),s.texture.generateMipmaps=A,e.setRenderTarget(s,5,c),e.render(a,v),e.setRenderTarget(p,x,M),e.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class Xx extends $n{constructor(e=[],a=no,s,c,f,d,h,m,g,v){super(e,a,s,c,f,d,h,m,g,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ab extends Kr{constructor(e=1,a={}){super(e,e,a),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},c=[s,s,s,s,s,s];this.texture=new Xx(c,a.mapping,a.wrapS,a.wrapT,a.magFilter,a.minFilter,a.format,a.type,a.anisotropy,a.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=a.generateMipmaps!==void 0?a.generateMipmaps:!1,this.texture.minFilter=a.minFilter!==void 0?a.minFilter:Zi}fromEquirectangularTexture(e,a){this.texture.type=a.type,this.texture.colorSpace=a.colorSpace,this.texture.generateMipmaps=a.generateMipmaps,this.texture.minFilter=a.minFilter,this.texture.magFilter=a.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},c=new lo(5,5,5),f=new fr({name:"CubemapFromEquirect",uniforms:ro(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Jn,blending:lr});f.uniforms.tEquirect.value=a;const d=new Oi(c,f),h=a.minFilter;return a.minFilter===Wr&&(a.minFilter=Zi),new Tb(1,10,this).update(e,d),a.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(e,a=!0,s=!0,c=!0){const f=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(a,s,c);e.setRenderTarget(f)}}class ul extends Ln{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Rb={type:"move"};class Lh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ul,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ul,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new nt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new nt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ul,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new nt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new nt),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const a=this._hand;if(a)for(const s of e.hand.values())this._getHandJoint(a,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,a,s){let c=null,f=null,d=null;const h=this._targetRay,m=this._grip,g=this._hand;if(e&&a.session.visibilityState!=="visible-blurred"){if(g&&e.hand){d=!0;for(const A of e.hand.values()){const S=a.getJointPose(A,s),y=this._getHandJoint(g,A);S!==null&&(y.matrix.fromArray(S.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=S.radius),y.visible=S!==null}const v=g.joints["index-finger-tip"],p=g.joints["thumb-tip"],x=v.position.distanceTo(p.position),M=.02,E=.005;g.inputState.pinching&&x>M+E?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!g.inputState.pinching&&x<=M-E&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(f=a.getPose(e.gripSpace,s),f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,f.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(f.linearVelocity)):m.hasLinearVelocity=!1,f.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(f.angularVelocity)):m.hasAngularVelocity=!1));h!==null&&(c=a.getPose(e.targetRaySpace,s),c===null&&f!==null&&(c=f),c!==null&&(h.matrix.fromArray(c.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,c.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(c.linearVelocity)):h.hasLinearVelocity=!1,c.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(c.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(Rb)))}return h!==null&&(h.visible=c!==null),m!==null&&(m.visible=f!==null),g!==null&&(g.visible=d!==null),this}_getHandJoint(e,a){if(e.joints[a.jointName]===void 0){const s=new ul;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[a.jointName]=s,e.add(s)}return e.joints[a.jointName]}}class jx extends Ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ji,this.environmentIntensity=1,this.environmentRotation=new Ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,a){return super.copy(e,a),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const a=super.toJSON(e);return this.fog!==null&&(a.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(a.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(a.object.backgroundIntensity=this.backgroundIntensity),a.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(a.object.environmentIntensity=this.environmentIntensity),a.object.environmentRotation=this.environmentRotation.toArray(),a}}const Oh=new nt,Cb=new nt,wb=new de;class kr{constructor(e=new nt(1,0,0),a=0){this.isPlane=!0,this.normal=e,this.constant=a}set(e,a){return this.normal.copy(e),this.constant=a,this}setComponents(e,a,s,c){return this.normal.set(e,a,s),this.constant=c,this}setFromNormalAndCoplanarPoint(e,a){return this.normal.copy(e),this.constant=-a.dot(this.normal),this}setFromCoplanarPoints(e,a,s){const c=Oh.subVectors(s,a).cross(Cb.subVectors(e,a)).normalize();return this.setFromNormalAndCoplanarPoint(c,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,a){return a.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,a){const s=e.delta(Oh),c=this.normal.dot(s);if(c===0)return this.distanceToPoint(e.start)===0?a.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/c;return f<0||f>1?null:a.copy(e.start).addScaledVector(s,f)}intersectsLine(e){const a=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return a<0&&s>0||s<0&&a>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,a){const s=a||wb.getNormalMatrix(e),c=this.coplanarPoint(Oh).applyMatrix4(e),f=this.normal.applyMatrix3(s).normalize();return this.constant=-c.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Hr=new Ru,ou=new nt;class Hp{constructor(e=new kr,a=new kr,s=new kr,c=new kr,f=new kr,d=new kr){this.planes=[e,a,s,c,f,d]}set(e,a,s,c,f,d){const h=this.planes;return h[0].copy(e),h[1].copy(a),h[2].copy(s),h[3].copy(c),h[4].copy(f),h[5].copy(d),this}copy(e){const a=this.planes;for(let s=0;s<6;s++)a[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,a=Ta){const s=this.planes,c=e.elements,f=c[0],d=c[1],h=c[2],m=c[3],g=c[4],v=c[5],p=c[6],x=c[7],M=c[8],E=c[9],A=c[10],S=c[11],y=c[12],U=c[13],L=c[14],b=c[15];if(s[0].setComponents(m-f,x-g,S-M,b-y).normalize(),s[1].setComponents(m+f,x+g,S+M,b+y).normalize(),s[2].setComponents(m+d,x+v,S+E,b+U).normalize(),s[3].setComponents(m-d,x-v,S-E,b-U).normalize(),s[4].setComponents(m-h,x-p,S-A,b-L).normalize(),a===Ta)s[5].setComponents(m+h,x+p,S+A,b+L).normalize();else if(a===Su)s[5].setComponents(h,p,A,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+a);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const a=e.geometry;a.boundingSphere===null&&a.computeBoundingSphere(),Hr.copy(a.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hr)}intersectsSprite(e){return Hr.center.set(0,0,0),Hr.radius=.7071067811865476,Hr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hr)}intersectsSphere(e){const a=this.planes,s=e.center,c=-e.radius;for(let f=0;f<6;f++)if(a[f].distanceToPoint(s)<c)return!1;return!0}intersectsBox(e){const a=this.planes;for(let s=0;s<6;s++){const c=a[s];if(ou.x=c.normal.x>0?e.max.x:e.min.x,ou.y=c.normal.y>0?e.max.y:e.min.y,ou.z=c.normal.z>0?e.max.z:e.min.z,c.distanceToPoint(ou)<0)return!1}return!0}containsPoint(e){const a=this.planes;for(let s=0;s<6;s++)if(a[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class qx extends oo{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Eu=new nt,bu=new nt,Lv=new tn,cl=new Ix,lu=new Ru,Ph=new nt,Ov=new nt;class Nb extends Ln{constructor(e=new Mi,a=new qx){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,a){return super.copy(e,a),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const a=e.attributes.position,s=[0];for(let c=1,f=a.count;c<f;c++)Eu.fromBufferAttribute(a,c-1),bu.fromBufferAttribute(a,c),s[c]=s[c-1],s[c]+=Eu.distanceTo(bu);e.setAttribute("lineDistance",new dn(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,a){const s=this.geometry,c=this.matrixWorld,f=e.params.Line.threshold,d=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),lu.copy(s.boundingSphere),lu.applyMatrix4(c),lu.radius+=f,e.ray.intersectsSphere(lu)===!1)return;Lv.copy(c).invert(),cl.copy(e.ray).applyMatrix4(Lv);const h=f/((this.scale.x+this.scale.y+this.scale.z)/3),m=h*h,g=this.isLineSegments?2:1,v=s.index,x=s.attributes.position;if(v!==null){const M=Math.max(0,d.start),E=Math.min(v.count,d.start+d.count);for(let A=M,S=E-1;A<S;A+=g){const y=v.getX(A),U=v.getX(A+1),L=cu(this,e,cl,m,y,U,A);L&&a.push(L)}if(this.isLineLoop){const A=v.getX(E-1),S=v.getX(M),y=cu(this,e,cl,m,A,S,E-1);y&&a.push(y)}}else{const M=Math.max(0,d.start),E=Math.min(x.count,d.start+d.count);for(let A=M,S=E-1;A<S;A+=g){const y=cu(this,e,cl,m,A,A+1,A);y&&a.push(y)}if(this.isLineLoop){const A=cu(this,e,cl,m,E-1,M,E-1);A&&a.push(A)}}}updateMorphTargets(){const a=this.geometry.morphAttributes,s=Object.keys(a);if(s.length>0){const c=a[s[0]];if(c!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=c.length;f<d;f++){const h=c[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}}function cu(o,e,a,s,c,f,d){const h=o.geometry.attributes.position;if(Eu.fromBufferAttribute(h,c),bu.fromBufferAttribute(h,f),a.distanceSqToSegment(Eu,bu,Ph,Ov)>s)return;Ph.applyMatrix4(o.matrixWorld);const g=e.ray.origin.distanceTo(Ph);if(!(g<e.near||g>e.far))return{distance:g,point:Ov.clone().applyMatrix4(o.matrixWorld),index:d,face:null,faceIndex:null,barycoord:null,object:o}}const Pv=new nt,Iv=new nt;class Db extends Nb{constructor(e,a){super(e,a),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const a=e.attributes.position,s=[];for(let c=0,f=a.count;c<f;c+=2)Pv.fromBufferAttribute(a,c),Iv.fromBufferAttribute(a,c+1),s[c]=c===0?0:s[c-1],s[c+1]=s[c]+Pv.distanceTo(Iv);e.setAttribute("lineDistance",new dn(s,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Yx extends $n{constructor(e,a,s=Zr,c,f,d,h=Pi,m=Pi,g,v=pl){if(v!==pl&&v!==ml)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,c,f,d,h,m,v,s,g),this.isDepthTexture=!0,this.image={width:e,height:a},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const a=super.toJSON(e);return this.compareFunction!==null&&(a.compareFunction=this.compareFunction),a}}class Cu extends Mi{constructor(e=1,a=1,s=1,c=32,f=1,d=!1,h=0,m=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:a,height:s,radialSegments:c,heightSegments:f,openEnded:d,thetaStart:h,thetaLength:m};const g=this;c=Math.floor(c),f=Math.floor(f);const v=[],p=[],x=[],M=[];let E=0;const A=[],S=s/2;let y=0;U(),d===!1&&(e>0&&L(!0),a>0&&L(!1)),this.setIndex(v),this.setAttribute("position",new dn(p,3)),this.setAttribute("normal",new dn(x,3)),this.setAttribute("uv",new dn(M,2));function U(){const b=new nt,k=new nt;let B=0;const P=(a-e)/s;for(let H=0;H<=f;H++){const R=[],w=H/f,F=w*(a-e)+e;for(let ot=0;ot<=c;ot++){const rt=ot/c,Q=rt*m+h,ut=Math.sin(Q),j=Math.cos(Q);k.x=F*ut,k.y=-w*s+S,k.z=F*j,p.push(k.x,k.y,k.z),b.set(ut,P,j).normalize(),x.push(b.x,b.y,b.z),M.push(rt,1-w),R.push(E++)}A.push(R)}for(let H=0;H<c;H++)for(let R=0;R<f;R++){const w=A[R][H],F=A[R+1][H],ot=A[R+1][H+1],rt=A[R][H+1];(e>0||R!==0)&&(v.push(w,F,rt),B+=3),(a>0||R!==f-1)&&(v.push(F,ot,rt),B+=3)}g.addGroup(y,B,0),y+=B}function L(b){const k=E,B=new Le,P=new nt;let H=0;const R=b===!0?e:a,w=b===!0?1:-1;for(let ot=1;ot<=c;ot++)p.push(0,S*w,0),x.push(0,w,0),M.push(.5,.5),E++;const F=E;for(let ot=0;ot<=c;ot++){const Q=ot/c*m+h,ut=Math.cos(Q),j=Math.sin(Q);P.x=R*j,P.y=S*w,P.z=R*ut,p.push(P.x,P.y,P.z),x.push(0,w,0),B.x=ut*.5+.5,B.y=j*.5*w+.5,M.push(B.x,B.y),E++}for(let ot=0;ot<c;ot++){const rt=k+ot,Q=F+ot;b===!0?v.push(Q,Q+1,rt):v.push(Q+1,Q,rt),H+=3}g.addGroup(y,H,b===!0?1:2),y+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cu(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Gp extends Cu{constructor(e=1,a=1,s=32,c=1,f=!1,d=0,h=Math.PI*2){super(0,e,a,s,c,f,d,h),this.type="ConeGeometry",this.parameters={radius:e,height:a,radialSegments:s,heightSegments:c,openEnded:f,thetaStart:d,thetaLength:h}}static fromJSON(e){return new Gp(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class wu extends Mi{constructor(e=1,a=1,s=1,c=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:a,widthSegments:s,heightSegments:c};const f=e/2,d=a/2,h=Math.floor(s),m=Math.floor(c),g=h+1,v=m+1,p=e/h,x=a/m,M=[],E=[],A=[],S=[];for(let y=0;y<v;y++){const U=y*x-d;for(let L=0;L<g;L++){const b=L*p-f;E.push(b,-U,0),A.push(0,0,1),S.push(L/h),S.push(1-y/m)}}for(let y=0;y<m;y++)for(let U=0;U<h;U++){const L=U+g*y,b=U+g*(y+1),k=U+1+g*(y+1),B=U+1+g*y;M.push(L,b,B),M.push(b,k,B)}this.setIndex(M),this.setAttribute("position",new dn(E,3)),this.setAttribute("normal",new dn(A,3)),this.setAttribute("uv",new dn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wu(e.width,e.height,e.widthSegments,e.heightSegments)}}class Nu extends Mi{constructor(e=1,a=32,s=16,c=0,f=Math.PI*2,d=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:a,heightSegments:s,phiStart:c,phiLength:f,thetaStart:d,thetaLength:h},a=Math.max(3,Math.floor(a)),s=Math.max(2,Math.floor(s));const m=Math.min(d+h,Math.PI);let g=0;const v=[],p=new nt,x=new nt,M=[],E=[],A=[],S=[];for(let y=0;y<=s;y++){const U=[],L=y/s;let b=0;y===0&&d===0?b=.5/a:y===s&&m===Math.PI&&(b=-.5/a);for(let k=0;k<=a;k++){const B=k/a;p.x=-e*Math.cos(c+B*f)*Math.sin(d+L*h),p.y=e*Math.cos(d+L*h),p.z=e*Math.sin(c+B*f)*Math.sin(d+L*h),E.push(p.x,p.y,p.z),x.copy(p).normalize(),A.push(x.x,x.y,x.z),S.push(B+b,1-L),U.push(g++)}v.push(U)}for(let y=0;y<s;y++)for(let U=0;U<a;U++){const L=v[y][U+1],b=v[y][U],k=v[y+1][U],B=v[y+1][U+1];(y!==0||d>0)&&M.push(L,b,B),(y!==s-1||m<Math.PI)&&M.push(b,k,B)}this.setIndex(M),this.setAttribute("position",new dn(E,3)),this.setAttribute("normal",new dn(A,3)),this.setAttribute("uv",new dn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nu(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Vp extends Mi{constructor(e=1,a=.4,s=12,c=48,f=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:a,radialSegments:s,tubularSegments:c,arc:f},s=Math.floor(s),c=Math.floor(c);const d=[],h=[],m=[],g=[],v=new nt,p=new nt,x=new nt;for(let M=0;M<=s;M++)for(let E=0;E<=c;E++){const A=E/c*f,S=M/s*Math.PI*2;p.x=(e+a*Math.cos(S))*Math.cos(A),p.y=(e+a*Math.cos(S))*Math.sin(A),p.z=a*Math.sin(S),h.push(p.x,p.y,p.z),v.x=e*Math.cos(A),v.y=e*Math.sin(A),x.subVectors(p,v).normalize(),m.push(x.x,x.y,x.z),g.push(E/c),g.push(M/s)}for(let M=1;M<=s;M++)for(let E=1;E<=c;E++){const A=(c+1)*M+E-1,S=(c+1)*(M-1)+E-1,y=(c+1)*(M-1)+E,U=(c+1)*M+E;d.push(A,S,U),d.push(S,y,U)}this.setIndex(d),this.setAttribute("position",new dn(h,3)),this.setAttribute("normal",new dn(m,3)),this.setAttribute("uv",new dn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vp(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Wx extends oo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ux,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ub extends oo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=k1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Lb extends oo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Zx extends Ln{constructor(e,a=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(e),this.intensity=a}dispose(){}copy(e,a){return super.copy(e,a),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const a=super.toJSON(e);return a.object.color=this.color.getHex(),a.object.intensity=this.intensity,this.groundColor!==void 0&&(a.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(a.object.distance=this.distance),this.angle!==void 0&&(a.object.angle=this.angle),this.decay!==void 0&&(a.object.decay=this.decay),this.penumbra!==void 0&&(a.object.penumbra=this.penumbra),this.shadow!==void 0&&(a.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(a.object.target=this.target.uuid),a}}const Ih=new tn,zv=new nt,Bv=new nt;class Ob{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.mapType=Qi,this.map=null,this.mapPass=null,this.matrix=new tn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hp,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new an(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const a=this.camera,s=this.matrix;zv.setFromMatrixPosition(e.matrixWorld),a.position.copy(zv),Bv.setFromMatrixPosition(e.target.matrixWorld),a.lookAt(Bv),a.updateMatrixWorld(),Ih.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ih),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(Ih)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Kx extends kx{constructor(e=-1,a=1,s=1,c=-1,f=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=a,this.top=s,this.bottom=c,this.near=f,this.far=d,this.updateProjectionMatrix()}copy(e,a){return super.copy(e,a),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,a,s,c,f,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=c,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),a=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,c=(this.top+this.bottom)/2;let f=s-e,d=s+e,h=c+a,m=c-a;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=g*this.view.offsetX,d=f+g*this.view.width,h-=v*this.view.offsetY,m=h-v*this.view.height}this.projectionMatrix.makeOrthographic(f,d,h,m,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const a=super.toJSON(e);return a.object.zoom=this.zoom,a.object.left=this.left,a.object.right=this.right,a.object.top=this.top,a.object.bottom=this.bottom,a.object.near=this.near,a.object.far=this.far,this.view!==null&&(a.object.view=Object.assign({},this.view)),a}}class Pb extends Ob{constructor(){super(new Kx(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Qx extends Zx{constructor(e,a){super(e,a),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.target=new Ln,this.shadow=new Pb}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Jx extends Zx{constructor(e,a){super(e,a),this.isAmbientLight=!0,this.type="AmbientLight"}}class Ib extends ui{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class $x extends Db{constructor(e=10,a=10,s=4473924,c=8947848){s=new Ee(s),c=new Ee(c);const f=a/2,d=e/a,h=e/2,m=[],g=[];for(let x=0,M=0,E=-h;x<=a;x++,E+=d){m.push(-h,0,E,h,0,E),m.push(E,0,-h,E,0,h);const A=x===f?s:c;A.toArray(g,M),M+=3,A.toArray(g,M),M+=3,A.toArray(g,M),M+=3,A.toArray(g,M),M+=3}const v=new Mi;v.setAttribute("position",new dn(m,3)),v.setAttribute("color",new dn(g,3));const p=new qx({vertexColors:!0,toneMapped:!1});super(v,p),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}function Fv(o,e,a,s){const c=zb(s);switch(a){case Rx:return o*e;case wx:return o*e/c.components*c.byteLength;case Ip:return o*e/c.components*c.byteLength;case Nx:return o*e*2/c.components*c.byteLength;case zp:return o*e*2/c.components*c.byteLength;case Cx:return o*e*3/c.components*c.byteLength;case Li:return o*e*4/c.components*c.byteLength;case Bp:return o*e*4/c.components*c.byteLength;case hu:case pu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case mu:case gu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case ip:case rp:return Math.max(o,16)*Math.max(e,8)/4;case np:case ap:return Math.max(o,8)*Math.max(e,8)/2;case sp:case op:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case lp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case cp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case up:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case fp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case dp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case hp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case pp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case mp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case gp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case _p:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case vp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case xp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case yp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Sp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Mp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case _u:case Ep:case bp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Dx:case Tp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Ap:case Rp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${a} format.`)}function zb(o){switch(o){case Qi:case bx:return{byteLength:1,components:1};case dl:case Tx:case _l:return{byteLength:2,components:1};case Op:case Pp:return{byteLength:2,components:4};case Zr:case Lp:case ba:return{byteLength:4,components:1};case Ax:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Up}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Up);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ty(){let o=null,e=!1,a=null,s=null;function c(f,d){a(f,d),s=o.requestAnimationFrame(c)}return{start:function(){e!==!0&&a!==null&&(s=o.requestAnimationFrame(c),e=!0)},stop:function(){o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(f){a=f},setContext:function(f){o=f}}}function Bb(o){const e=new WeakMap;function a(h,m){const g=h.array,v=h.usage,p=g.byteLength,x=o.createBuffer();o.bindBuffer(m,x),o.bufferData(m,g,v),h.onUploadCallback();let M;if(g instanceof Float32Array)M=o.FLOAT;else if(g instanceof Uint16Array)h.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(g instanceof Int16Array)M=o.SHORT;else if(g instanceof Uint32Array)M=o.UNSIGNED_INT;else if(g instanceof Int32Array)M=o.INT;else if(g instanceof Int8Array)M=o.BYTE;else if(g instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:x,type:M,bytesPerElement:g.BYTES_PER_ELEMENT,version:h.version,size:p}}function s(h,m,g){const v=m.array,p=m.updateRanges;if(o.bindBuffer(g,h),p.length===0)o.bufferSubData(g,0,v);else{p.sort((M,E)=>M.start-E.start);let x=0;for(let M=1;M<p.length;M++){const E=p[x],A=p[M];A.start<=E.start+E.count+1?E.count=Math.max(E.count,A.start+A.count-E.start):(++x,p[x]=A)}p.length=x+1;for(let M=0,E=p.length;M<E;M++){const A=p[M];o.bufferSubData(g,A.start*v.BYTES_PER_ELEMENT,v,A.start,A.count)}m.clearUpdateRanges()}m.onUploadCallback()}function c(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function f(h){h.isInterleavedBufferAttribute&&(h=h.data);const m=e.get(h);m&&(o.deleteBuffer(m.buffer),e.delete(h))}function d(h,m){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const v=e.get(h);(!v||v.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const g=e.get(h);if(g===void 0)e.set(h,a(h,m));else if(g.version<h.version){if(g.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(g.buffer,h,m),g.version=h.version}}return{get:c,remove:f,update:d}}var Fb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hb=`#ifdef USE_ALPHAHASH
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
#endif`,Gb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jb=`#ifdef USE_AOMAP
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
#endif`,qb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yb=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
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
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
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
#endif`,Wb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jb=`#ifdef USE_IRIDESCENCE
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
#endif`,$b=`#ifdef USE_BUMPMAP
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
#endif`,tT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,eT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,iT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,aT=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,oT=`#if defined( USE_COLOR_ALPHA )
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
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,lT=`#define PI 3.141592653589793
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
} // validated`,cT=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,uT=`vec3 transformedNormal = objectNormal;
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
#endif`,fT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mT="gl_FragColor = linearToOutputTexel( gl_FragColor );",gT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_T=`#ifdef USE_ENVMAP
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
#endif`,vT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xT=`#ifdef USE_ENVMAP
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
#endif`,yT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ST=`#ifdef USE_ENVMAP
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
#endif`,MT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ET=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,TT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,AT=`#ifdef USE_GRADIENTMAP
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
}`,RT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,CT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,NT=`uniform bool receiveShadow;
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
#endif`,DT=`#ifdef USE_ENVMAP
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
#endif`,UT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,LT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,OT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,PT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,IT=`PhysicalMaterial material;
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
#endif`,zT=`struct PhysicalMaterial {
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
}`,BT=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,FT=`#if defined( RE_IndirectDiffuse )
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
#endif`,HT=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,GT=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,VT=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kT=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,XT=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,YT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,WT=`#if defined( USE_POINTS_UV )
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
#endif`,ZT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,KT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,QT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,JT=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$T=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tA=`#ifdef USE_MORPHTARGETS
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
#endif`,eA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,iA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,aA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,oA=`#ifdef USE_NORMALMAP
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
#endif`,lA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,uA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hA=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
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
}`,pA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_A=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			float shadowIntensity;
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
			float shadowIntensity;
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
			float shadowIntensity;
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return mix( 1.0, shadow, shadowIntensity );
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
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
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,SA=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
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
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,MA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,EA=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,bA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,TA=`#ifdef USE_SKINNING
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
#endif`,AA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,RA=`#ifdef USE_SKINNING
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
#endif`,CA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,NA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,DA=`#ifndef saturate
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
vec3 CineonToneMapping( vec3 color ) {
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,UA=`#ifdef USE_TRANSMISSION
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
#endif`,LA=`#ifdef USE_TRANSMISSION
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
#endif`,OA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,PA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,IA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const BA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,FA=`uniform sampler2D t2D;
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
}`,HA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,GA=`#ifdef ENVMAP_TYPE_CUBE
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
}`,VA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,XA=`#include <common>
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
}`,jA=`#if DEPTH_PACKING == 3200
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
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,qA=`#define DISTANCE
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
}`,YA=`#define DISTANCE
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
}`,WA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ZA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,KA=`uniform float scale;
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
}`,QA=`uniform vec3 diffuse;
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
}`,JA=`#include <common>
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
}`,$A=`uniform vec3 diffuse;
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
}`,t2=`#define LAMBERT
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
}`,e2=`#define LAMBERT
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
}`,n2=`#define MATCAP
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
}`,i2=`#define MATCAP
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
}`,a2=`#define NORMAL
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
}`,r2=`#define NORMAL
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
}`,s2=`#define PHONG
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
}`,o2=`#define PHONG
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
}`,l2=`#define STANDARD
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
}`,c2=`#define STANDARD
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
}`,u2=`#define TOON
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
}`,f2=`#define TOON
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
}`,d2=`uniform float size;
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
}`,h2=`uniform vec3 diffuse;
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
}`,p2=`#include <common>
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
}`,m2=`uniform vec3 color;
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
}`,g2=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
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
}`,_2=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:Fb,alphahash_pars_fragment:Hb,alphamap_fragment:Gb,alphamap_pars_fragment:Vb,alphatest_fragment:kb,alphatest_pars_fragment:Xb,aomap_fragment:jb,aomap_pars_fragment:qb,batching_pars_vertex:Yb,batching_vertex:Wb,begin_vertex:Zb,beginnormal_vertex:Kb,bsdfs:Qb,iridescence_fragment:Jb,bumpmap_pars_fragment:$b,clipping_planes_fragment:tT,clipping_planes_pars_fragment:eT,clipping_planes_pars_vertex:nT,clipping_planes_vertex:iT,color_fragment:aT,color_pars_fragment:rT,color_pars_vertex:sT,color_vertex:oT,common:lT,cube_uv_reflection_fragment:cT,defaultnormal_vertex:uT,displacementmap_pars_vertex:fT,displacementmap_vertex:dT,emissivemap_fragment:hT,emissivemap_pars_fragment:pT,colorspace_fragment:mT,colorspace_pars_fragment:gT,envmap_fragment:_T,envmap_common_pars_fragment:vT,envmap_pars_fragment:xT,envmap_pars_vertex:yT,envmap_physical_pars_fragment:DT,envmap_vertex:ST,fog_vertex:MT,fog_pars_vertex:ET,fog_fragment:bT,fog_pars_fragment:TT,gradientmap_pars_fragment:AT,lightmap_pars_fragment:RT,lights_lambert_fragment:CT,lights_lambert_pars_fragment:wT,lights_pars_begin:NT,lights_toon_fragment:UT,lights_toon_pars_fragment:LT,lights_phong_fragment:OT,lights_phong_pars_fragment:PT,lights_physical_fragment:IT,lights_physical_pars_fragment:zT,lights_fragment_begin:BT,lights_fragment_maps:FT,lights_fragment_end:HT,logdepthbuf_fragment:GT,logdepthbuf_pars_fragment:VT,logdepthbuf_pars_vertex:kT,logdepthbuf_vertex:XT,map_fragment:jT,map_pars_fragment:qT,map_particle_fragment:YT,map_particle_pars_fragment:WT,metalnessmap_fragment:ZT,metalnessmap_pars_fragment:KT,morphinstance_vertex:QT,morphcolor_vertex:JT,morphnormal_vertex:$T,morphtarget_pars_vertex:tA,morphtarget_vertex:eA,normal_fragment_begin:nA,normal_fragment_maps:iA,normal_pars_fragment:aA,normal_pars_vertex:rA,normal_vertex:sA,normalmap_pars_fragment:oA,clearcoat_normal_fragment_begin:lA,clearcoat_normal_fragment_maps:cA,clearcoat_pars_fragment:uA,iridescence_pars_fragment:fA,opaque_fragment:dA,packing:hA,premultiplied_alpha_fragment:pA,project_vertex:mA,dithering_fragment:gA,dithering_pars_fragment:_A,roughnessmap_fragment:vA,roughnessmap_pars_fragment:xA,shadowmap_pars_fragment:yA,shadowmap_pars_vertex:SA,shadowmap_vertex:MA,shadowmask_pars_fragment:EA,skinbase_vertex:bA,skinning_pars_vertex:TA,skinning_vertex:AA,skinnormal_vertex:RA,specularmap_fragment:CA,specularmap_pars_fragment:wA,tonemapping_fragment:NA,tonemapping_pars_fragment:DA,transmission_fragment:UA,transmission_pars_fragment:LA,uv_pars_fragment:OA,uv_pars_vertex:PA,uv_vertex:IA,worldpos_vertex:zA,background_vert:BA,background_frag:FA,backgroundCube_vert:HA,backgroundCube_frag:GA,cube_vert:VA,cube_frag:kA,depth_vert:XA,depth_frag:jA,distanceRGBA_vert:qA,distanceRGBA_frag:YA,equirect_vert:WA,equirect_frag:ZA,linedashed_vert:KA,linedashed_frag:QA,meshbasic_vert:JA,meshbasic_frag:$A,meshlambert_vert:t2,meshlambert_frag:e2,meshmatcap_vert:n2,meshmatcap_frag:i2,meshnormal_vert:a2,meshnormal_frag:r2,meshphong_vert:s2,meshphong_frag:o2,meshphysical_vert:l2,meshphysical_frag:c2,meshtoon_vert:u2,meshtoon_frag:f2,points_vert:d2,points_frag:h2,shadow_vert:p2,shadow_frag:m2,sprite_vert:g2,sprite_frag:_2},Ut={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},Wi={basic:{uniforms:Xn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:Xn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Ee(0)}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:Xn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:Xn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:Xn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new Ee(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:Xn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:Xn([Ut.points,Ut.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:Xn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:Xn([Ut.common,Ut.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:Xn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:Xn([Ut.sprite,Ut.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distanceRGBA:{uniforms:Xn([Ut.common,Ut.displacementmap,{referencePosition:{value:new nt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distanceRGBA_vert,fragmentShader:he.distanceRGBA_frag},shadow:{uniforms:Xn([Ut.lights,Ut.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};Wi.physical={uniforms:Xn([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};const uu={r:0,b:0,g:0},Gr=new Ji,v2=new tn;function x2(o,e,a,s,c,f,d){const h=new Ee(0);let m=f===!0?0:1,g,v,p=null,x=0,M=null;function E(L){let b=L.isScene===!0?L.background:null;return b&&b.isTexture&&(b=(L.backgroundBlurriness>0?a:e).get(b)),b}function A(L){let b=!1;const k=E(L);k===null?y(h,m):k&&k.isColor&&(y(k,1),b=!0);const B=o.xr.getEnvironmentBlendMode();B==="additive"?s.buffers.color.setClear(0,0,0,1,d):B==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,d),(o.autoClear||b)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function S(L,b){const k=E(b);k&&(k.isCubeTexture||k.mapping===Au)?(v===void 0&&(v=new Oi(new lo(1,1,1),new fr({name:"BackgroundCubeMaterial",uniforms:ro(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(B,P,H){this.matrixWorld.copyPosition(H.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),c.update(v)),Gr.copy(b.backgroundRotation),Gr.x*=-1,Gr.y*=-1,Gr.z*=-1,k.isCubeTexture&&k.isRenderTargetTexture===!1&&(Gr.y*=-1,Gr.z*=-1),v.material.uniforms.envMap.value=k,v.material.uniforms.flipEnvMap.value=k.isCubeTexture&&k.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(v2.makeRotationFromEuler(Gr)),v.material.toneMapped=De.getTransfer(k.colorSpace)!==Ge,(p!==k||x!==k.version||M!==o.toneMapping)&&(v.material.needsUpdate=!0,p=k,x=k.version,M=o.toneMapping),v.layers.enableAll(),L.unshift(v,v.geometry,v.material,0,0,null)):k&&k.isTexture&&(g===void 0&&(g=new Oi(new wu(2,2),new fr({name:"BackgroundMaterial",uniforms:ro(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:ur,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),c.update(g)),g.material.uniforms.t2D.value=k,g.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,g.material.toneMapped=De.getTransfer(k.colorSpace)!==Ge,k.matrixAutoUpdate===!0&&k.updateMatrix(),g.material.uniforms.uvTransform.value.copy(k.matrix),(p!==k||x!==k.version||M!==o.toneMapping)&&(g.material.needsUpdate=!0,p=k,x=k.version,M=o.toneMapping),g.layers.enableAll(),L.unshift(g,g.geometry,g.material,0,0,null))}function y(L,b){L.getRGB(uu,Vx(o)),s.buffers.color.setClear(uu.r,uu.g,uu.b,b,d)}function U(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0)}return{getClearColor:function(){return h},setClearColor:function(L,b=1){h.set(L),m=b,y(h,m)},getClearAlpha:function(){return m},setClearAlpha:function(L){m=L,y(h,m)},render:A,addToRenderList:S,dispose:U}}function y2(o,e){const a=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},c=x(null);let f=c,d=!1;function h(w,F,ot,rt,Q){let ut=!1;const j=p(rt,ot,F);f!==j&&(f=j,g(f.object)),ut=M(w,rt,ot,Q),ut&&E(w,rt,ot,Q),Q!==null&&e.update(Q,o.ELEMENT_ARRAY_BUFFER),(ut||d)&&(d=!1,b(w,F,ot,rt),Q!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(Q).buffer))}function m(){return o.createVertexArray()}function g(w){return o.bindVertexArray(w)}function v(w){return o.deleteVertexArray(w)}function p(w,F,ot){const rt=ot.wireframe===!0;let Q=s[w.id];Q===void 0&&(Q={},s[w.id]=Q);let ut=Q[F.id];ut===void 0&&(ut={},Q[F.id]=ut);let j=ut[rt];return j===void 0&&(j=x(m()),ut[rt]=j),j}function x(w){const F=[],ot=[],rt=[];for(let Q=0;Q<a;Q++)F[Q]=0,ot[Q]=0,rt[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:ot,attributeDivisors:rt,object:w,attributes:{},index:null}}function M(w,F,ot,rt){const Q=f.attributes,ut=F.attributes;let j=0;const st=ot.getAttributes();for(const J in st)if(st[J].location>=0){const St=Q[J];let Ft=ut[J];if(Ft===void 0&&(J==="instanceMatrix"&&w.instanceMatrix&&(Ft=w.instanceMatrix),J==="instanceColor"&&w.instanceColor&&(Ft=w.instanceColor)),St===void 0||St.attribute!==Ft||Ft&&St.data!==Ft.data)return!0;j++}return f.attributesNum!==j||f.index!==rt}function E(w,F,ot,rt){const Q={},ut=F.attributes;let j=0;const st=ot.getAttributes();for(const J in st)if(st[J].location>=0){let St=ut[J];St===void 0&&(J==="instanceMatrix"&&w.instanceMatrix&&(St=w.instanceMatrix),J==="instanceColor"&&w.instanceColor&&(St=w.instanceColor));const Ft={};Ft.attribute=St,St&&St.data&&(Ft.data=St.data),Q[J]=Ft,j++}f.attributes=Q,f.attributesNum=j,f.index=rt}function A(){const w=f.newAttributes;for(let F=0,ot=w.length;F<ot;F++)w[F]=0}function S(w){y(w,0)}function y(w,F){const ot=f.newAttributes,rt=f.enabledAttributes,Q=f.attributeDivisors;ot[w]=1,rt[w]===0&&(o.enableVertexAttribArray(w),rt[w]=1),Q[w]!==F&&(o.vertexAttribDivisor(w,F),Q[w]=F)}function U(){const w=f.newAttributes,F=f.enabledAttributes;for(let ot=0,rt=F.length;ot<rt;ot++)F[ot]!==w[ot]&&(o.disableVertexAttribArray(ot),F[ot]=0)}function L(w,F,ot,rt,Q,ut,j){j===!0?o.vertexAttribIPointer(w,F,ot,Q,ut):o.vertexAttribPointer(w,F,ot,rt,Q,ut)}function b(w,F,ot,rt){A();const Q=rt.attributes,ut=ot.getAttributes(),j=F.defaultAttributeValues;for(const st in ut){const J=ut[st];if(J.location>=0){let xt=Q[st];if(xt===void 0&&(st==="instanceMatrix"&&w.instanceMatrix&&(xt=w.instanceMatrix),st==="instanceColor"&&w.instanceColor&&(xt=w.instanceColor)),xt!==void 0){const St=xt.normalized,Ft=xt.itemSize,ae=e.get(xt);if(ae===void 0)continue;const be=ae.buffer,D=ae.type,Z=ae.bytesPerElement,_t=D===o.INT||D===o.UNSIGNED_INT||xt.gpuType===Lp;if(xt.isInterleavedBufferAttribute){const dt=xt.data,bt=dt.stride,kt=xt.offset;if(dt.isInstancedInterleavedBuffer){for(let Nt=0;Nt<J.locationSize;Nt++)y(J.location+Nt,dt.meshPerAttribute);w.isInstancedMesh!==!0&&rt._maxInstanceCount===void 0&&(rt._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Nt=0;Nt<J.locationSize;Nt++)S(J.location+Nt);o.bindBuffer(o.ARRAY_BUFFER,be);for(let Nt=0;Nt<J.locationSize;Nt++)L(J.location+Nt,Ft/J.locationSize,D,St,bt*Z,(kt+Ft/J.locationSize*Nt)*Z,_t)}else{if(xt.isInstancedBufferAttribute){for(let dt=0;dt<J.locationSize;dt++)y(J.location+dt,xt.meshPerAttribute);w.isInstancedMesh!==!0&&rt._maxInstanceCount===void 0&&(rt._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let dt=0;dt<J.locationSize;dt++)S(J.location+dt);o.bindBuffer(o.ARRAY_BUFFER,be);for(let dt=0;dt<J.locationSize;dt++)L(J.location+dt,Ft/J.locationSize,D,St,Ft*Z,Ft/J.locationSize*dt*Z,_t)}}else if(j!==void 0){const St=j[st];if(St!==void 0)switch(St.length){case 2:o.vertexAttrib2fv(J.location,St);break;case 3:o.vertexAttrib3fv(J.location,St);break;case 4:o.vertexAttrib4fv(J.location,St);break;default:o.vertexAttrib1fv(J.location,St)}}}}U()}function k(){H();for(const w in s){const F=s[w];for(const ot in F){const rt=F[ot];for(const Q in rt)v(rt[Q].object),delete rt[Q];delete F[ot]}delete s[w]}}function B(w){if(s[w.id]===void 0)return;const F=s[w.id];for(const ot in F){const rt=F[ot];for(const Q in rt)v(rt[Q].object),delete rt[Q];delete F[ot]}delete s[w.id]}function P(w){for(const F in s){const ot=s[F];if(ot[w.id]===void 0)continue;const rt=ot[w.id];for(const Q in rt)v(rt[Q].object),delete rt[Q];delete ot[w.id]}}function H(){R(),d=!0,f!==c&&(f=c,g(f.object))}function R(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:h,reset:H,resetDefaultState:R,dispose:k,releaseStatesOfGeometry:B,releaseStatesOfProgram:P,initAttributes:A,enableAttribute:S,disableUnusedAttributes:U}}function S2(o,e,a){let s;function c(g){s=g}function f(g,v){o.drawArrays(s,g,v),a.update(v,s,1)}function d(g,v,p){p!==0&&(o.drawArraysInstanced(s,g,v,p),a.update(v,s,p))}function h(g,v,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,g,0,v,0,p);let M=0;for(let E=0;E<p;E++)M+=v[E];a.update(M,s,1)}function m(g,v,p,x){if(p===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let E=0;E<g.length;E++)d(g[E],v[E],x[E]);else{M.multiDrawArraysInstancedWEBGL(s,g,0,v,0,x,0,p);let E=0;for(let A=0;A<p;A++)E+=v[A]*x[A];a.update(E,s,1)}}this.setMode=c,this.render=f,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=m}function M2(o,e,a,s){let c;function f(){if(c!==void 0)return c;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");c=o.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else c=0;return c}function d(P){return!(P!==Li&&s.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(P){const H=P===_l&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Qi&&s.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==ba&&!H)}function m(P){if(P==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=a.precision!==void 0?a.precision:"highp";const v=m(g);v!==g&&(console.warn("THREE.WebGLRenderer:",g,"not supported, using",v,"instead."),g=v);const p=a.logarithmicDepthBuffer===!0,x=a.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=o.getParameter(o.MAX_TEXTURE_SIZE),S=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),y=o.getParameter(o.MAX_VERTEX_ATTRIBS),U=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),L=o.getParameter(o.MAX_VARYING_VECTORS),b=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),k=E>0,B=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:m,textureFormatReadable:d,textureTypeReadable:h,precision:g,logarithmicDepthBuffer:p,reverseDepthBuffer:x,maxTextures:M,maxVertexTextures:E,maxTextureSize:A,maxCubemapSize:S,maxAttributes:y,maxVertexUniforms:U,maxVaryings:L,maxFragmentUniforms:b,vertexTextures:k,maxSamples:B}}function E2(o){const e=this;let a=null,s=0,c=!1,f=!1;const d=new kr,h=new de,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(p,x){const M=p.length!==0||x||s!==0||c;return c=x,s=p.length,M},this.beginShadows=function(){f=!0,v(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(p,x){a=v(p,x,0)},this.setState=function(p,x,M){const E=p.clippingPlanes,A=p.clipIntersection,S=p.clipShadows,y=o.get(p);if(!c||E===null||E.length===0||f&&!S)f?v(null):g();else{const U=f?0:s,L=U*4;let b=y.clippingState||null;m.value=b,b=v(E,x,L,M);for(let k=0;k!==L;++k)b[k]=a[k];y.clippingState=b,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=U}};function g(){m.value!==a&&(m.value=a,m.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function v(p,x,M,E){const A=p!==null?p.length:0;let S=null;if(A!==0){if(S=m.value,E!==!0||S===null){const y=M+A*4,U=x.matrixWorldInverse;h.getNormalMatrix(U),(S===null||S.length<y)&&(S=new Float32Array(y));for(let L=0,b=M;L!==A;++L,b+=4)d.copy(p[L]).applyMatrix4(U,h),d.normal.toArray(S,b),S[b+3]=d.constant}m.value=S,m.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,S}}function b2(o){let e=new WeakMap;function a(d,h){return h===Jh?d.mapping=no:h===$h&&(d.mapping=io),d}function s(d){if(d&&d.isTexture){const h=d.mapping;if(h===Jh||h===$h)if(e.has(d)){const m=e.get(d).texture;return a(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const g=new Ab(m.height);return g.fromEquirectangularTexture(o,d),e.set(d,g),d.addEventListener("dispose",c),a(g.texture,d.mapping)}else return null}}return d}function c(d){const h=d.target;h.removeEventListener("dispose",c);const m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function f(){e=new WeakMap}return{get:s,dispose:f}}const Js=4,Hv=[.125,.215,.35,.446,.526,.582],qr=20,zh=new Kx,Gv=new Ee;let Bh=null,Fh=0,Hh=0,Gh=!1;const Xr=(1+Math.sqrt(5))/2,Qs=1/Xr,Vv=[new nt(-Xr,Qs,0),new nt(Xr,Qs,0),new nt(-Qs,0,Xr),new nt(Qs,0,Xr),new nt(0,Xr,-Qs),new nt(0,Xr,Qs),new nt(-1,1,-1),new nt(1,1,-1),new nt(-1,1,1),new nt(1,1,1)],T2=new nt;class kv{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,a=0,s=.1,c=100,f={}){const{size:d=256,position:h=T2}=f;Bh=this._renderer.getRenderTarget(),Fh=this._renderer.getActiveCubeFace(),Hh=this._renderer.getActiveMipmapLevel(),Gh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(d);const m=this._allocateTargets();return m.depthBuffer=!0,this._sceneToCubeUV(e,s,c,m,h),a>0&&this._blur(m,0,0,a),this._applyPMREM(m),this._cleanup(m),m}fromEquirectangular(e,a=null){return this._fromTexture(e,a)}fromCubemap(e,a=null){return this._fromTexture(e,a)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Bh,Fh,Hh),this._renderer.xr.enabled=Gh,e.scissorTest=!1,fu(e,0,0,e.width,e.height)}_fromTexture(e,a){e.mapping===no||e.mapping===io?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Bh=this._renderer.getRenderTarget(),Fh=this._renderer.getActiveCubeFace(),Hh=this._renderer.getActiveMipmapLevel(),Gh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=a||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),a=4*this._cubeSize,s={magFilter:Zi,minFilter:Zi,generateMipmaps:!1,type:_l,format:Li,colorSpace:ao,depthBuffer:!1},c=Xv(e,a,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==a){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xv(e,a,s);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=A2(f)),this._blurMaterial=R2(f,e,a)}return c}_compileMaterial(e){const a=new Oi(this._lodPlanes[0],e);this._renderer.compile(a,zh)}_sceneToCubeUV(e,a,s,c,f){const m=new ui(90,1,a,s),g=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],p=this._renderer,x=p.autoClear,M=p.toneMapping;p.getClearColor(Gv),p.toneMapping=cr,p.autoClear=!1;const E=new Fx({name:"PMREM.Background",side:Jn,depthWrite:!1,depthTest:!1}),A=new Oi(new lo,E);let S=!1;const y=e.background;y?y.isColor&&(E.color.copy(y),e.background=null,S=!0):(E.color.copy(Gv),S=!0);for(let U=0;U<6;U++){const L=U%3;L===0?(m.up.set(0,g[U],0),m.position.set(f.x,f.y,f.z),m.lookAt(f.x+v[U],f.y,f.z)):L===1?(m.up.set(0,0,g[U]),m.position.set(f.x,f.y,f.z),m.lookAt(f.x,f.y+v[U],f.z)):(m.up.set(0,g[U],0),m.position.set(f.x,f.y,f.z),m.lookAt(f.x,f.y,f.z+v[U]));const b=this._cubeSize;fu(c,L*b,U>2?b:0,b,b),p.setRenderTarget(c),S&&p.render(A,m),p.render(e,m)}A.geometry.dispose(),A.material.dispose(),p.toneMapping=M,p.autoClear=x,e.background=y}_textureToCubeUV(e,a){const s=this._renderer,c=e.mapping===no||e.mapping===io;c?(this._cubemapMaterial===null&&(this._cubemapMaterial=qv()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jv());const f=c?this._cubemapMaterial:this._equirectMaterial,d=new Oi(this._lodPlanes[0],f),h=f.uniforms;h.envMap.value=e;const m=this._cubeSize;fu(a,0,0,3*m,2*m),s.setRenderTarget(a),s.render(d,zh)}_applyPMREM(e){const a=this._renderer,s=a.autoClear;a.autoClear=!1;const c=this._lodPlanes.length;for(let f=1;f<c;f++){const d=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),h=Vv[(c-f-1)%Vv.length];this._blur(e,f-1,f,d,h)}a.autoClear=s}_blur(e,a,s,c,f){const d=this._pingPongRenderTarget;this._halfBlur(e,d,a,s,c,"latitudinal",f),this._halfBlur(d,e,s,s,c,"longitudinal",f)}_halfBlur(e,a,s,c,f,d,h){const m=this._renderer,g=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,p=new Oi(this._lodPlanes[c],g),x=g.uniforms,M=this._sizeLods[s]-1,E=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*qr-1),A=f/E,S=isFinite(f)?1+Math.floor(v*A):qr;S>qr&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${qr}`);const y=[];let U=0;for(let P=0;P<qr;++P){const H=P/A,R=Math.exp(-H*H/2);y.push(R),P===0?U+=R:P<S&&(U+=2*R)}for(let P=0;P<y.length;P++)y[P]=y[P]/U;x.envMap.value=e.texture,x.samples.value=S,x.weights.value=y,x.latitudinal.value=d==="latitudinal",h&&(x.poleAxis.value=h);const{_lodMax:L}=this;x.dTheta.value=E,x.mipInt.value=L-s;const b=this._sizeLods[c],k=3*b*(c>L-Js?c-L+Js:0),B=4*(this._cubeSize-b);fu(a,k,B,3*b,2*b),m.setRenderTarget(a),m.render(p,zh)}}function A2(o){const e=[],a=[],s=[];let c=o;const f=o-Js+1+Hv.length;for(let d=0;d<f;d++){const h=Math.pow(2,c);a.push(h);let m=1/h;d>o-Js?m=Hv[d-o+Js-1]:d===0&&(m=0),s.push(m);const g=1/(h-2),v=-g,p=1+g,x=[v,v,p,v,p,p,v,v,p,p,v,p],M=6,E=6,A=3,S=2,y=1,U=new Float32Array(A*E*M),L=new Float32Array(S*E*M),b=new Float32Array(y*E*M);for(let B=0;B<M;B++){const P=B%3*2/3-1,H=B>2?0:-1,R=[P,H,0,P+2/3,H,0,P+2/3,H+1,0,P,H,0,P+2/3,H+1,0,P,H+1,0];U.set(R,A*E*B),L.set(x,S*E*B);const w=[B,B,B,B,B,B];b.set(w,y*E*B)}const k=new Mi;k.setAttribute("position",new Ki(U,A)),k.setAttribute("uv",new Ki(L,S)),k.setAttribute("faceIndex",new Ki(b,y)),e.push(k),c>Js&&c--}return{lodPlanes:e,sizeLods:a,sigmas:s}}function Xv(o,e,a){const s=new Kr(o,e,a);return s.texture.mapping=Au,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function fu(o,e,a,s,c){o.viewport.set(e,a,s,c),o.scissor.set(e,a,s,c)}function R2(o,e,a){const s=new Float32Array(qr),c=new nt(0,1,0);return new fr({name:"SphericalGaussianBlur",defines:{n:qr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/a,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:c}},vertexShader:kp(),fragmentShader:`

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
		`,blending:lr,depthTest:!1,depthWrite:!1})}function jv(){return new fr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kp(),fragmentShader:`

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
		`,blending:lr,depthTest:!1,depthWrite:!1})}function qv(){return new fr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:lr,depthTest:!1,depthWrite:!1})}function kp(){return`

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
	`}function C2(o){let e=new WeakMap,a=null;function s(h){if(h&&h.isTexture){const m=h.mapping,g=m===Jh||m===$h,v=m===no||m===io;if(g||v){let p=e.get(h);const x=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return a===null&&(a=new kv(o)),p=g?a.fromEquirectangular(h,p):a.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),p.texture;if(p!==void 0)return p.texture;{const M=h.image;return g&&M&&M.height>0||v&&M&&c(M)?(a===null&&(a=new kv(o)),p=g?a.fromEquirectangular(h):a.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),h.addEventListener("dispose",f),p.texture):null}}}return h}function c(h){let m=0;const g=6;for(let v=0;v<g;v++)h[v]!==void 0&&m++;return m===g}function f(h){const m=h.target;m.removeEventListener("dispose",f);const g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function d(){e=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:s,dispose:d}}function w2(o){const e={};function a(s){if(e[s]!==void 0)return e[s];let c;switch(s){case"WEBGL_depth_texture":c=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":c=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":c=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":c=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:c=o.getExtension(s)}return e[s]=c,c}return{has:function(s){return a(s)!==null},init:function(){a("EXT_color_buffer_float"),a("WEBGL_clip_cull_distance"),a("OES_texture_float_linear"),a("EXT_color_buffer_half_float"),a("WEBGL_multisampled_render_to_texture"),a("WEBGL_render_shared_exponent")},get:function(s){const c=a(s);return c===null&&vu("THREE.WebGLRenderer: "+s+" extension not supported."),c}}}function N2(o,e,a,s){const c={},f=new WeakMap;function d(p){const x=p.target;x.index!==null&&e.remove(x.index);for(const E in x.attributes)e.remove(x.attributes[E]);x.removeEventListener("dispose",d),delete c[x.id];const M=f.get(x);M&&(e.remove(M),f.delete(x)),s.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,a.memory.geometries--}function h(p,x){return c[x.id]===!0||(x.addEventListener("dispose",d),c[x.id]=!0,a.memory.geometries++),x}function m(p){const x=p.attributes;for(const M in x)e.update(x[M],o.ARRAY_BUFFER)}function g(p){const x=[],M=p.index,E=p.attributes.position;let A=0;if(M!==null){const U=M.array;A=M.version;for(let L=0,b=U.length;L<b;L+=3){const k=U[L+0],B=U[L+1],P=U[L+2];x.push(k,B,B,P,P,k)}}else if(E!==void 0){const U=E.array;A=E.version;for(let L=0,b=U.length/3-1;L<b;L+=3){const k=L+0,B=L+1,P=L+2;x.push(k,B,B,P,P,k)}}else return;const S=new(Ox(x)?Gx:Hx)(x,1);S.version=A;const y=f.get(p);y&&e.remove(y),f.set(p,S)}function v(p){const x=f.get(p);if(x){const M=p.index;M!==null&&x.version<M.version&&g(p)}else g(p);return f.get(p)}return{get:h,update:m,getWireframeAttribute:v}}function D2(o,e,a){let s;function c(x){s=x}let f,d;function h(x){f=x.type,d=x.bytesPerElement}function m(x,M){o.drawElements(s,M,f,x*d),a.update(M,s,1)}function g(x,M,E){E!==0&&(o.drawElementsInstanced(s,M,f,x*d,E),a.update(M,s,E))}function v(x,M,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,f,x,0,E);let S=0;for(let y=0;y<E;y++)S+=M[y];a.update(S,s,1)}function p(x,M,E,A){if(E===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let y=0;y<x.length;y++)g(x[y]/d,M[y],A[y]);else{S.multiDrawElementsInstancedWEBGL(s,M,0,f,x,0,A,0,E);let y=0;for(let U=0;U<E;U++)y+=M[U]*A[U];a.update(y,s,1)}}this.setMode=c,this.setIndex=h,this.render=m,this.renderInstances=g,this.renderMultiDraw=v,this.renderMultiDrawInstances=p}function U2(o){const e={geometries:0,textures:0},a={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,d,h){switch(a.calls++,d){case o.TRIANGLES:a.triangles+=h*(f/3);break;case o.LINES:a.lines+=h*(f/2);break;case o.LINE_STRIP:a.lines+=h*(f-1);break;case o.LINE_LOOP:a.lines+=h*f;break;case o.POINTS:a.points+=h*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function c(){a.calls=0,a.triangles=0,a.points=0,a.lines=0}return{memory:e,render:a,programs:null,autoReset:!0,reset:c,update:s}}function L2(o,e,a){const s=new WeakMap,c=new an;function f(d,h,m){const g=d.morphTargetInfluences,v=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,p=v!==void 0?v.length:0;let x=s.get(h);if(x===void 0||x.count!==p){let w=function(){H.dispose(),s.delete(h),h.removeEventListener("dispose",w)};var M=w;x!==void 0&&x.texture.dispose();const E=h.morphAttributes.position!==void 0,A=h.morphAttributes.normal!==void 0,S=h.morphAttributes.color!==void 0,y=h.morphAttributes.position||[],U=h.morphAttributes.normal||[],L=h.morphAttributes.color||[];let b=0;E===!0&&(b=1),A===!0&&(b=2),S===!0&&(b=3);let k=h.attributes.position.count*b,B=1;k>e.maxTextureSize&&(B=Math.ceil(k/e.maxTextureSize),k=e.maxTextureSize);const P=new Float32Array(k*B*4*p),H=new Px(P,k,B,p);H.type=ba,H.needsUpdate=!0;const R=b*4;for(let F=0;F<p;F++){const ot=y[F],rt=U[F],Q=L[F],ut=k*B*4*F;for(let j=0;j<ot.count;j++){const st=j*R;E===!0&&(c.fromBufferAttribute(ot,j),P[ut+st+0]=c.x,P[ut+st+1]=c.y,P[ut+st+2]=c.z,P[ut+st+3]=0),A===!0&&(c.fromBufferAttribute(rt,j),P[ut+st+4]=c.x,P[ut+st+5]=c.y,P[ut+st+6]=c.z,P[ut+st+7]=0),S===!0&&(c.fromBufferAttribute(Q,j),P[ut+st+8]=c.x,P[ut+st+9]=c.y,P[ut+st+10]=c.z,P[ut+st+11]=Q.itemSize===4?c.w:1)}}x={count:p,texture:H,size:new Le(k,B)},s.set(h,x),h.addEventListener("dispose",w)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)m.getUniforms().setValue(o,"morphTexture",d.morphTexture,a);else{let E=0;for(let S=0;S<g.length;S++)E+=g[S];const A=h.morphTargetsRelative?1:1-E;m.getUniforms().setValue(o,"morphTargetBaseInfluence",A),m.getUniforms().setValue(o,"morphTargetInfluences",g)}m.getUniforms().setValue(o,"morphTargetsTexture",x.texture,a),m.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:f}}function O2(o,e,a,s){let c=new WeakMap;function f(m){const g=s.render.frame,v=m.geometry,p=e.get(m,v);if(c.get(p)!==g&&(e.update(p),c.set(p,g)),m.isInstancedMesh&&(m.hasEventListener("dispose",h)===!1&&m.addEventListener("dispose",h),c.get(m)!==g&&(a.update(m.instanceMatrix,o.ARRAY_BUFFER),m.instanceColor!==null&&a.update(m.instanceColor,o.ARRAY_BUFFER),c.set(m,g))),m.isSkinnedMesh){const x=m.skeleton;c.get(x)!==g&&(x.update(),c.set(x,g))}return p}function d(){c=new WeakMap}function h(m){const g=m.target;g.removeEventListener("dispose",h),a.remove(g.instanceMatrix),g.instanceColor!==null&&a.remove(g.instanceColor)}return{update:f,dispose:d}}const ey=new $n,Yv=new Yx(1,1),ny=new Px,iy=new cb,ay=new Xx,Wv=[],Zv=[],Kv=new Float32Array(16),Qv=new Float32Array(9),Jv=new Float32Array(4);function co(o,e,a){const s=o[0];if(s<=0||s>0)return o;const c=e*a;let f=Wv[c];if(f===void 0&&(f=new Float32Array(c),Wv[c]=f),e!==0){s.toArray(f,0);for(let d=1,h=0;d!==e;++d)h+=a,o[d].toArray(f,h)}return f}function gn(o,e){if(o.length!==e.length)return!1;for(let a=0,s=o.length;a<s;a++)if(o[a]!==e[a])return!1;return!0}function _n(o,e){for(let a=0,s=e.length;a<s;a++)o[a]=e[a]}function Du(o,e){let a=Zv[e];a===void 0&&(a=new Int32Array(e),Zv[e]=a);for(let s=0;s!==e;++s)a[s]=o.allocateTextureUnit();return a}function P2(o,e){const a=this.cache;a[0]!==e&&(o.uniform1f(this.addr,e),a[0]=e)}function I2(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(gn(a,e))return;o.uniform2fv(this.addr,e),_n(a,e)}}function z2(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else if(e.r!==void 0)(a[0]!==e.r||a[1]!==e.g||a[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),a[0]=e.r,a[1]=e.g,a[2]=e.b);else{if(gn(a,e))return;o.uniform3fv(this.addr,e),_n(a,e)}}function B2(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(gn(a,e))return;o.uniform4fv(this.addr,e),_n(a,e)}}function F2(o,e){const a=this.cache,s=e.elements;if(s===void 0){if(gn(a,e))return;o.uniformMatrix2fv(this.addr,!1,e),_n(a,e)}else{if(gn(a,s))return;Jv.set(s),o.uniformMatrix2fv(this.addr,!1,Jv),_n(a,s)}}function H2(o,e){const a=this.cache,s=e.elements;if(s===void 0){if(gn(a,e))return;o.uniformMatrix3fv(this.addr,!1,e),_n(a,e)}else{if(gn(a,s))return;Qv.set(s),o.uniformMatrix3fv(this.addr,!1,Qv),_n(a,s)}}function G2(o,e){const a=this.cache,s=e.elements;if(s===void 0){if(gn(a,e))return;o.uniformMatrix4fv(this.addr,!1,e),_n(a,e)}else{if(gn(a,s))return;Kv.set(s),o.uniformMatrix4fv(this.addr,!1,Kv),_n(a,s)}}function V2(o,e){const a=this.cache;a[0]!==e&&(o.uniform1i(this.addr,e),a[0]=e)}function k2(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(gn(a,e))return;o.uniform2iv(this.addr,e),_n(a,e)}}function X2(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else{if(gn(a,e))return;o.uniform3iv(this.addr,e),_n(a,e)}}function j2(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(gn(a,e))return;o.uniform4iv(this.addr,e),_n(a,e)}}function q2(o,e){const a=this.cache;a[0]!==e&&(o.uniform1ui(this.addr,e),a[0]=e)}function Y2(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(gn(a,e))return;o.uniform2uiv(this.addr,e),_n(a,e)}}function W2(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else{if(gn(a,e))return;o.uniform3uiv(this.addr,e),_n(a,e)}}function Z2(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(gn(a,e))return;o.uniform4uiv(this.addr,e),_n(a,e)}}function K2(o,e,a){const s=this.cache,c=a.allocateTextureUnit();s[0]!==c&&(o.uniform1i(this.addr,c),s[0]=c);let f;this.type===o.SAMPLER_2D_SHADOW?(Yv.compareFunction=Lx,f=Yv):f=ey,a.setTexture2D(e||f,c)}function Q2(o,e,a){const s=this.cache,c=a.allocateTextureUnit();s[0]!==c&&(o.uniform1i(this.addr,c),s[0]=c),a.setTexture3D(e||iy,c)}function J2(o,e,a){const s=this.cache,c=a.allocateTextureUnit();s[0]!==c&&(o.uniform1i(this.addr,c),s[0]=c),a.setTextureCube(e||ay,c)}function $2(o,e,a){const s=this.cache,c=a.allocateTextureUnit();s[0]!==c&&(o.uniform1i(this.addr,c),s[0]=c),a.setTexture2DArray(e||ny,c)}function tR(o){switch(o){case 5126:return P2;case 35664:return I2;case 35665:return z2;case 35666:return B2;case 35674:return F2;case 35675:return H2;case 35676:return G2;case 5124:case 35670:return V2;case 35667:case 35671:return k2;case 35668:case 35672:return X2;case 35669:case 35673:return j2;case 5125:return q2;case 36294:return Y2;case 36295:return W2;case 36296:return Z2;case 35678:case 36198:case 36298:case 36306:case 35682:return K2;case 35679:case 36299:case 36307:return Q2;case 35680:case 36300:case 36308:case 36293:return J2;case 36289:case 36303:case 36311:case 36292:return $2}}function eR(o,e){o.uniform1fv(this.addr,e)}function nR(o,e){const a=co(e,this.size,2);o.uniform2fv(this.addr,a)}function iR(o,e){const a=co(e,this.size,3);o.uniform3fv(this.addr,a)}function aR(o,e){const a=co(e,this.size,4);o.uniform4fv(this.addr,a)}function rR(o,e){const a=co(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,a)}function sR(o,e){const a=co(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,a)}function oR(o,e){const a=co(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,a)}function lR(o,e){o.uniform1iv(this.addr,e)}function cR(o,e){o.uniform2iv(this.addr,e)}function uR(o,e){o.uniform3iv(this.addr,e)}function fR(o,e){o.uniform4iv(this.addr,e)}function dR(o,e){o.uniform1uiv(this.addr,e)}function hR(o,e){o.uniform2uiv(this.addr,e)}function pR(o,e){o.uniform3uiv(this.addr,e)}function mR(o,e){o.uniform4uiv(this.addr,e)}function gR(o,e,a){const s=this.cache,c=e.length,f=Du(a,c);gn(s,f)||(o.uniform1iv(this.addr,f),_n(s,f));for(let d=0;d!==c;++d)a.setTexture2D(e[d]||ey,f[d])}function _R(o,e,a){const s=this.cache,c=e.length,f=Du(a,c);gn(s,f)||(o.uniform1iv(this.addr,f),_n(s,f));for(let d=0;d!==c;++d)a.setTexture3D(e[d]||iy,f[d])}function vR(o,e,a){const s=this.cache,c=e.length,f=Du(a,c);gn(s,f)||(o.uniform1iv(this.addr,f),_n(s,f));for(let d=0;d!==c;++d)a.setTextureCube(e[d]||ay,f[d])}function xR(o,e,a){const s=this.cache,c=e.length,f=Du(a,c);gn(s,f)||(o.uniform1iv(this.addr,f),_n(s,f));for(let d=0;d!==c;++d)a.setTexture2DArray(e[d]||ny,f[d])}function yR(o){switch(o){case 5126:return eR;case 35664:return nR;case 35665:return iR;case 35666:return aR;case 35674:return rR;case 35675:return sR;case 35676:return oR;case 5124:case 35670:return lR;case 35667:case 35671:return cR;case 35668:case 35672:return uR;case 35669:case 35673:return fR;case 5125:return dR;case 36294:return hR;case 36295:return pR;case 36296:return mR;case 35678:case 36198:case 36298:case 36306:case 35682:return gR;case 35679:case 36299:case 36307:return _R;case 35680:case 36300:case 36308:case 36293:return vR;case 36289:case 36303:case 36311:case 36292:return xR}}class SR{constructor(e,a,s){this.id=e,this.addr=s,this.cache=[],this.type=a.type,this.setValue=tR(a.type)}}class MR{constructor(e,a,s){this.id=e,this.addr=s,this.cache=[],this.type=a.type,this.size=a.size,this.setValue=yR(a.type)}}class ER{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,a,s){const c=this.seq;for(let f=0,d=c.length;f!==d;++f){const h=c[f];h.setValue(e,a[h.id],s)}}}const Vh=/(\w+)(\])?(\[|\.)?/g;function $v(o,e){o.seq.push(e),o.map[e.id]=e}function bR(o,e,a){const s=o.name,c=s.length;for(Vh.lastIndex=0;;){const f=Vh.exec(s),d=Vh.lastIndex;let h=f[1];const m=f[2]==="]",g=f[3];if(m&&(h=h|0),g===void 0||g==="["&&d+2===c){$v(a,g===void 0?new SR(h,o,e):new MR(h,o,e));break}else{let p=a.map[h];p===void 0&&(p=new ER(h),$v(a,p)),a=p}}}class xu{constructor(e,a){this.seq=[],this.map={};const s=e.getProgramParameter(a,e.ACTIVE_UNIFORMS);for(let c=0;c<s;++c){const f=e.getActiveUniform(a,c),d=e.getUniformLocation(a,f.name);bR(f,d,this)}}setValue(e,a,s,c){const f=this.map[a];f!==void 0&&f.setValue(e,s,c)}setOptional(e,a,s){const c=a[s];c!==void 0&&this.setValue(e,s,c)}static upload(e,a,s,c){for(let f=0,d=a.length;f!==d;++f){const h=a[f],m=s[h.id];m.needsUpdate!==!1&&h.setValue(e,m.value,c)}}static seqWithValue(e,a){const s=[];for(let c=0,f=e.length;c!==f;++c){const d=e[c];d.id in a&&s.push(d)}return s}}function tx(o,e,a){const s=o.createShader(e);return o.shaderSource(s,a),o.compileShader(s),s}const TR=37297;let AR=0;function RR(o,e){const a=o.split(`
`),s=[],c=Math.max(e-6,0),f=Math.min(e+6,a.length);for(let d=c;d<f;d++){const h=d+1;s.push(`${h===e?">":" "} ${h}: ${a[d]}`)}return s.join(`
`)}const ex=new de;function CR(o){De._getMatrix(ex,De.workingColorSpace,o);const e=`mat3( ${ex.elements.map(a=>a.toFixed(4))} )`;switch(De.getTransfer(o)){case yu:return[e,"LinearTransferOETF"];case Ge:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function nx(o,e,a){const s=o.getShaderParameter(e,o.COMPILE_STATUS),c=o.getShaderInfoLog(e).trim();if(s&&c==="")return"";const f=/ERROR: 0:(\d+)/.exec(c);if(f){const d=parseInt(f[1]);return a.toUpperCase()+`

`+c+`

`+RR(o.getShaderSource(e),d)}else return c}function wR(o,e){const a=CR(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${a[1]}( vec4( value.rgb * ${a[0]}, value.a ) );`,"}"].join(`
`)}function NR(o,e){let a;switch(e){case P1:a="Linear";break;case I1:a="Reinhard";break;case z1:a="Cineon";break;case B1:a="ACESFilmic";break;case H1:a="AgX";break;case G1:a="Neutral";break;case F1:a="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),a="Linear"}return"vec3 "+o+"( vec3 color ) { return "+a+"ToneMapping( color ); }"}const du=new nt;function DR(){De.getLuminanceCoefficients(du);const o=du.x.toFixed(4),e=du.y.toFixed(4),a=du.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${a} );`,"	return dot( weights, rgb );","}"].join(`
`)}function UR(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fl).join(`
`)}function LR(o){const e=[];for(const a in o){const s=o[a];s!==!1&&e.push("#define "+a+" "+s)}return e.join(`
`)}function OR(o,e){const a={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let c=0;c<s;c++){const f=o.getActiveAttrib(e,c),d=f.name;let h=1;f.type===o.FLOAT_MAT2&&(h=2),f.type===o.FLOAT_MAT3&&(h=3),f.type===o.FLOAT_MAT4&&(h=4),a[d]={type:f.type,location:o.getAttribLocation(e,d),locationSize:h}}return a}function fl(o){return o!==""}function ix(o,e){const a=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,a).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ax(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const PR=/^[ \t]*#include +<([\w\d./]+)>/gm;function wp(o){return o.replace(PR,zR)}const IR=new Map;function zR(o,e){let a=he[e];if(a===void 0){const s=IR.get(e);if(s!==void 0)a=he[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return wp(a)}const BR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rx(o){return o.replace(BR,FR)}function FR(o,e,a,s){let c="";for(let f=parseInt(e);f<parseInt(a);f++)c+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return c}function sx(o){let e=`precision ${o.precision} float;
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
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function HR(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Sx?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===p1?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Ma&&(e="SHADOWMAP_TYPE_VSM"),e}function GR(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case no:case io:e="ENVMAP_TYPE_CUBE";break;case Au:e="ENVMAP_TYPE_CUBE_UV";break}return e}function VR(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case io:e="ENVMAP_MODE_REFRACTION";break}return e}function kR(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Mx:e="ENVMAP_BLENDING_MULTIPLY";break;case L1:e="ENVMAP_BLENDING_MIX";break;case O1:e="ENVMAP_BLENDING_ADD";break}return e}function XR(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const a=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,a),112)),texelHeight:s,maxMip:a}}function jR(o,e,a,s){const c=o.getContext(),f=a.defines;let d=a.vertexShader,h=a.fragmentShader;const m=HR(a),g=GR(a),v=VR(a),p=kR(a),x=XR(a),M=UR(a),E=LR(f),A=c.createProgram();let S,y,U=a.glslVersion?"#version "+a.glslVersion+`
`:"";a.isRawShaderMaterial?(S=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,E].filter(fl).join(`
`),S.length>0&&(S+=`
`),y=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,E].filter(fl).join(`
`),y.length>0&&(y+=`
`)):(S=[sx(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,E,a.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",a.batching?"#define USE_BATCHING":"",a.batchingColor?"#define USE_BATCHING_COLOR":"",a.instancing?"#define USE_INSTANCING":"",a.instancingColor?"#define USE_INSTANCING_COLOR":"",a.instancingMorph?"#define USE_INSTANCING_MORPH":"",a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+v:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.displacementMap?"#define USE_DISPLACEMENTMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.mapUv?"#define MAP_UV "+a.mapUv:"",a.alphaMapUv?"#define ALPHAMAP_UV "+a.alphaMapUv:"",a.lightMapUv?"#define LIGHTMAP_UV "+a.lightMapUv:"",a.aoMapUv?"#define AOMAP_UV "+a.aoMapUv:"",a.emissiveMapUv?"#define EMISSIVEMAP_UV "+a.emissiveMapUv:"",a.bumpMapUv?"#define BUMPMAP_UV "+a.bumpMapUv:"",a.normalMapUv?"#define NORMALMAP_UV "+a.normalMapUv:"",a.displacementMapUv?"#define DISPLACEMENTMAP_UV "+a.displacementMapUv:"",a.metalnessMapUv?"#define METALNESSMAP_UV "+a.metalnessMapUv:"",a.roughnessMapUv?"#define ROUGHNESSMAP_UV "+a.roughnessMapUv:"",a.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+a.anisotropyMapUv:"",a.clearcoatMapUv?"#define CLEARCOATMAP_UV "+a.clearcoatMapUv:"",a.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+a.clearcoatNormalMapUv:"",a.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+a.clearcoatRoughnessMapUv:"",a.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+a.iridescenceMapUv:"",a.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+a.iridescenceThicknessMapUv:"",a.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+a.sheenColorMapUv:"",a.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+a.sheenRoughnessMapUv:"",a.specularMapUv?"#define SPECULARMAP_UV "+a.specularMapUv:"",a.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+a.specularColorMapUv:"",a.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+a.specularIntensityMapUv:"",a.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+a.transmissionMapUv:"",a.thicknessMapUv?"#define THICKNESSMAP_UV "+a.thicknessMapUv:"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&a.flatShading===!1?"#define USE_MORPHNORMALS":"",a.morphColors?"#define USE_MORPHCOLORS":"",a.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+a.morphTextureStride:"",a.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+a.morphTargetsCount:"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+m:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",a.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fl).join(`
`),y=[sx(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,E,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+g:"",a.envMap?"#define "+v:"",a.envMap?"#define "+p:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoat?"#define USE_CLEARCOAT":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.dispersion?"#define USE_DISPERSION":"",a.iridescence?"#define USE_IRIDESCENCE":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaTest?"#define USE_ALPHATEST":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.sheen?"#define USE_SHEEN":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors||a.instancingColor||a.batchingColor?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+m:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",a.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",a.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",a.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",a.toneMapping!==cr?"#define TONE_MAPPING":"",a.toneMapping!==cr?he.tonemapping_pars_fragment:"",a.toneMapping!==cr?NR("toneMapping",a.toneMapping):"",a.dithering?"#define DITHERING":"",a.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,wR("linearToOutputTexel",a.outputColorSpace),DR(),a.useDepthPacking?"#define DEPTH_PACKING "+a.depthPacking:"",`
`].filter(fl).join(`
`)),d=wp(d),d=ix(d,a),d=ax(d,a),h=wp(h),h=ix(h,a),h=ax(h,a),d=rx(d),h=rx(h),a.isRawShaderMaterial!==!0&&(U=`#version 300 es
`,S=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,y=["#define varying in",a.glslVersion===mv?"":"layout(location = 0) out highp vec4 pc_fragColor;",a.glslVersion===mv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const L=U+S+d,b=U+y+h,k=tx(c,c.VERTEX_SHADER,L),B=tx(c,c.FRAGMENT_SHADER,b);c.attachShader(A,k),c.attachShader(A,B),a.index0AttributeName!==void 0?c.bindAttribLocation(A,0,a.index0AttributeName):a.morphTargets===!0&&c.bindAttribLocation(A,0,"position"),c.linkProgram(A);function P(F){if(o.debug.checkShaderErrors){const ot=c.getProgramInfoLog(A).trim(),rt=c.getShaderInfoLog(k).trim(),Q=c.getShaderInfoLog(B).trim();let ut=!0,j=!0;if(c.getProgramParameter(A,c.LINK_STATUS)===!1)if(ut=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(c,A,k,B);else{const st=nx(c,k,"vertex"),J=nx(c,B,"fragment");console.error("THREE.WebGLProgram: Shader Error "+c.getError()+" - VALIDATE_STATUS "+c.getProgramParameter(A,c.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+ot+`
`+st+`
`+J)}else ot!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ot):(rt===""||Q==="")&&(j=!1);j&&(F.diagnostics={runnable:ut,programLog:ot,vertexShader:{log:rt,prefix:S},fragmentShader:{log:Q,prefix:y}})}c.deleteShader(k),c.deleteShader(B),H=new xu(c,A),R=OR(c,A)}let H;this.getUniforms=function(){return H===void 0&&P(this),H};let R;this.getAttributes=function(){return R===void 0&&P(this),R};let w=a.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=c.getProgramParameter(A,TR)),w},this.destroy=function(){s.releaseStatesOfProgram(this),c.deleteProgram(A),this.program=void 0},this.type=a.shaderType,this.name=a.shaderName,this.id=AR++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=k,this.fragmentShader=B,this}let qR=0;class YR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const a=e.vertexShader,s=e.fragmentShader,c=this._getShaderStage(a),f=this._getShaderStage(s),d=this._getShaderCacheForMaterial(e);return d.has(c)===!1&&(d.add(c),c.usedTimes++),d.has(f)===!1&&(d.add(f),f.usedTimes++),this}remove(e){const a=this.materialCache.get(e);for(const s of a)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const a=this.materialCache;let s=a.get(e);return s===void 0&&(s=new Set,a.set(e,s)),s}_getShaderStage(e){const a=this.shaderCache;let s=a.get(e);return s===void 0&&(s=new WR(e),a.set(e,s)),s}}class WR{constructor(e){this.id=qR++,this.code=e,this.usedTimes=0}}function ZR(o,e,a,s,c,f,d){const h=new zx,m=new YR,g=new Set,v=[],p=c.logarithmicDepthBuffer,x=c.vertexTextures;let M=c.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(R){return g.add(R),R===0?"uv":`uv${R}`}function S(R,w,F,ot,rt){const Q=ot.fog,ut=rt.geometry,j=R.isMeshStandardMaterial?ot.environment:null,st=(R.isMeshStandardMaterial?a:e).get(R.envMap||j),J=st&&st.mapping===Au?st.image.height:null,xt=E[R.type];R.precision!==null&&(M=c.getMaxPrecision(R.precision),M!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",M,"instead."));const St=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,Ft=St!==void 0?St.length:0;let ae=0;ut.morphAttributes.position!==void 0&&(ae=1),ut.morphAttributes.normal!==void 0&&(ae=2),ut.morphAttributes.color!==void 0&&(ae=3);let be,D,Z,_t;if(xt){const Te=Wi[xt];be=Te.vertexShader,D=Te.fragmentShader}else be=R.vertexShader,D=R.fragmentShader,m.update(R),Z=m.getVertexShaderID(R),_t=m.getFragmentShaderID(R);const dt=o.getRenderTarget(),bt=o.state.buffers.depth.getReversed(),kt=rt.isInstancedMesh===!0,Nt=rt.isBatchedMesh===!0,Rt=!!R.map,zt=!!R.matcap,se=!!st,V=!!R.aoMap,hn=!!R.lightMap,oe=!!R.bumpMap,Qt=!!R.normalMap,Ct=!!R.displacementMap,xe=!!R.emissiveMap,qt=!!R.metalnessMap,O=!!R.roughnessMap,C=R.anisotropy>0,it=R.clearcoat>0,gt=R.dispersion>0,yt=R.iridescence>0,mt=R.sheen>0,jt=R.transmission>0,Lt=C&&!!R.anisotropyMap,Wt=it&&!!R.clearcoatMap,$t=it&&!!R.clearcoatNormalMap,Mt=it&&!!R.clearcoatRoughnessMap,Vt=yt&&!!R.iridescenceMap,te=yt&&!!R.iridescenceThicknessMap,ne=mt&&!!R.sheenColorMap,Gt=mt&&!!R.sheenRoughnessMap,me=!!R.specularMap,ce=!!R.specularColorMap,Fe=!!R.specularIntensityMap,X=jt&&!!R.transmissionMap,Pt=jt&&!!R.thicknessMap,ft=!!R.gradientMap,vt=!!R.alphaMap,Ot=R.alphaTest>0,It=!!R.alphaHash,le=!!R.extensions;let Ke=cr;R.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(Ke=o.toneMapping);const vn={shaderID:xt,shaderType:R.type,shaderName:R.name,vertexShader:be,fragmentShader:D,defines:R.defines,customVertexShaderID:Z,customFragmentShaderID:_t,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:M,batching:Nt,batchingColor:Nt&&rt._colorsTexture!==null,instancing:kt,instancingColor:kt&&rt.instanceColor!==null,instancingMorph:kt&&rt.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:dt===null?o.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:ao,alphaToCoverage:!!R.alphaToCoverage,map:Rt,matcap:zt,envMap:se,envMapMode:se&&st.mapping,envMapCubeUVHeight:J,aoMap:V,lightMap:hn,bumpMap:oe,normalMap:Qt,displacementMap:x&&Ct,emissiveMap:xe,normalMapObjectSpace:Qt&&R.normalMapType===j1,normalMapTangentSpace:Qt&&R.normalMapType===Ux,metalnessMap:qt,roughnessMap:O,anisotropy:C,anisotropyMap:Lt,clearcoat:it,clearcoatMap:Wt,clearcoatNormalMap:$t,clearcoatRoughnessMap:Mt,dispersion:gt,iridescence:yt,iridescenceMap:Vt,iridescenceThicknessMap:te,sheen:mt,sheenColorMap:ne,sheenRoughnessMap:Gt,specularMap:me,specularColorMap:ce,specularIntensityMap:Fe,transmission:jt,transmissionMap:X,thicknessMap:Pt,gradientMap:ft,opaque:R.transparent===!1&&R.blending===$s&&R.alphaToCoverage===!1,alphaMap:vt,alphaTest:Ot,alphaHash:It,combine:R.combine,mapUv:Rt&&A(R.map.channel),aoMapUv:V&&A(R.aoMap.channel),lightMapUv:hn&&A(R.lightMap.channel),bumpMapUv:oe&&A(R.bumpMap.channel),normalMapUv:Qt&&A(R.normalMap.channel),displacementMapUv:Ct&&A(R.displacementMap.channel),emissiveMapUv:xe&&A(R.emissiveMap.channel),metalnessMapUv:qt&&A(R.metalnessMap.channel),roughnessMapUv:O&&A(R.roughnessMap.channel),anisotropyMapUv:Lt&&A(R.anisotropyMap.channel),clearcoatMapUv:Wt&&A(R.clearcoatMap.channel),clearcoatNormalMapUv:$t&&A(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&A(R.clearcoatRoughnessMap.channel),iridescenceMapUv:Vt&&A(R.iridescenceMap.channel),iridescenceThicknessMapUv:te&&A(R.iridescenceThicknessMap.channel),sheenColorMapUv:ne&&A(R.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&A(R.sheenRoughnessMap.channel),specularMapUv:me&&A(R.specularMap.channel),specularColorMapUv:ce&&A(R.specularColorMap.channel),specularIntensityMapUv:Fe&&A(R.specularIntensityMap.channel),transmissionMapUv:X&&A(R.transmissionMap.channel),thicknessMapUv:Pt&&A(R.thicknessMap.channel),alphaMapUv:vt&&A(R.alphaMap.channel),vertexTangents:!!ut.attributes.tangent&&(Qt||C),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,pointsUvs:rt.isPoints===!0&&!!ut.attributes.uv&&(Rt||vt),fog:!!Q,useFog:R.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:R.flatShading===!0,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:bt,skinning:rt.isSkinnedMesh===!0,morphTargets:ut.morphAttributes.position!==void 0,morphNormals:ut.morphAttributes.normal!==void 0,morphColors:ut.morphAttributes.color!==void 0,morphTargetsCount:Ft,morphTextureStride:ae,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:R.dithering,shadowMapEnabled:o.shadowMap.enabled&&F.length>0,shadowMapType:o.shadowMap.type,toneMapping:Ke,decodeVideoTexture:Rt&&R.map.isVideoTexture===!0&&De.getTransfer(R.map.colorSpace)===Ge,decodeVideoTextureEmissive:xe&&R.emissiveMap.isVideoTexture===!0&&De.getTransfer(R.emissiveMap.colorSpace)===Ge,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===Ea,flipSided:R.side===Jn,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:le&&R.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(le&&R.extensions.multiDraw===!0||Nt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return vn.vertexUv1s=g.has(1),vn.vertexUv2s=g.has(2),vn.vertexUv3s=g.has(3),g.clear(),vn}function y(R){const w=[];if(R.shaderID?w.push(R.shaderID):(w.push(R.customVertexShaderID),w.push(R.customFragmentShaderID)),R.defines!==void 0)for(const F in R.defines)w.push(F),w.push(R.defines[F]);return R.isRawShaderMaterial===!1&&(U(w,R),L(w,R),w.push(o.outputColorSpace)),w.push(R.customProgramCacheKey),w.join()}function U(R,w){R.push(w.precision),R.push(w.outputColorSpace),R.push(w.envMapMode),R.push(w.envMapCubeUVHeight),R.push(w.mapUv),R.push(w.alphaMapUv),R.push(w.lightMapUv),R.push(w.aoMapUv),R.push(w.bumpMapUv),R.push(w.normalMapUv),R.push(w.displacementMapUv),R.push(w.emissiveMapUv),R.push(w.metalnessMapUv),R.push(w.roughnessMapUv),R.push(w.anisotropyMapUv),R.push(w.clearcoatMapUv),R.push(w.clearcoatNormalMapUv),R.push(w.clearcoatRoughnessMapUv),R.push(w.iridescenceMapUv),R.push(w.iridescenceThicknessMapUv),R.push(w.sheenColorMapUv),R.push(w.sheenRoughnessMapUv),R.push(w.specularMapUv),R.push(w.specularColorMapUv),R.push(w.specularIntensityMapUv),R.push(w.transmissionMapUv),R.push(w.thicknessMapUv),R.push(w.combine),R.push(w.fogExp2),R.push(w.sizeAttenuation),R.push(w.morphTargetsCount),R.push(w.morphAttributeCount),R.push(w.numDirLights),R.push(w.numPointLights),R.push(w.numSpotLights),R.push(w.numSpotLightMaps),R.push(w.numHemiLights),R.push(w.numRectAreaLights),R.push(w.numDirLightShadows),R.push(w.numPointLightShadows),R.push(w.numSpotLightShadows),R.push(w.numSpotLightShadowsWithMaps),R.push(w.numLightProbes),R.push(w.shadowMapType),R.push(w.toneMapping),R.push(w.numClippingPlanes),R.push(w.numClipIntersection),R.push(w.depthPacking)}function L(R,w){h.disableAll(),w.supportsVertexTextures&&h.enable(0),w.instancing&&h.enable(1),w.instancingColor&&h.enable(2),w.instancingMorph&&h.enable(3),w.matcap&&h.enable(4),w.envMap&&h.enable(5),w.normalMapObjectSpace&&h.enable(6),w.normalMapTangentSpace&&h.enable(7),w.clearcoat&&h.enable(8),w.iridescence&&h.enable(9),w.alphaTest&&h.enable(10),w.vertexColors&&h.enable(11),w.vertexAlphas&&h.enable(12),w.vertexUv1s&&h.enable(13),w.vertexUv2s&&h.enable(14),w.vertexUv3s&&h.enable(15),w.vertexTangents&&h.enable(16),w.anisotropy&&h.enable(17),w.alphaHash&&h.enable(18),w.batching&&h.enable(19),w.dispersion&&h.enable(20),w.batchingColor&&h.enable(21),R.push(h.mask),h.disableAll(),w.fog&&h.enable(0),w.useFog&&h.enable(1),w.flatShading&&h.enable(2),w.logarithmicDepthBuffer&&h.enable(3),w.reverseDepthBuffer&&h.enable(4),w.skinning&&h.enable(5),w.morphTargets&&h.enable(6),w.morphNormals&&h.enable(7),w.morphColors&&h.enable(8),w.premultipliedAlpha&&h.enable(9),w.shadowMapEnabled&&h.enable(10),w.doubleSided&&h.enable(11),w.flipSided&&h.enable(12),w.useDepthPacking&&h.enable(13),w.dithering&&h.enable(14),w.transmission&&h.enable(15),w.sheen&&h.enable(16),w.opaque&&h.enable(17),w.pointsUvs&&h.enable(18),w.decodeVideoTexture&&h.enable(19),w.decodeVideoTextureEmissive&&h.enable(20),w.alphaToCoverage&&h.enable(21),R.push(h.mask)}function b(R){const w=E[R.type];let F;if(w){const ot=Wi[w];F=Mb.clone(ot.uniforms)}else F=R.uniforms;return F}function k(R,w){let F;for(let ot=0,rt=v.length;ot<rt;ot++){const Q=v[ot];if(Q.cacheKey===w){F=Q,++F.usedTimes;break}}return F===void 0&&(F=new jR(o,w,R,f),v.push(F)),F}function B(R){if(--R.usedTimes===0){const w=v.indexOf(R);v[w]=v[v.length-1],v.pop(),R.destroy()}}function P(R){m.remove(R)}function H(){m.dispose()}return{getParameters:S,getProgramCacheKey:y,getUniforms:b,acquireProgram:k,releaseProgram:B,releaseShaderCache:P,programs:v,dispose:H}}function KR(){let o=new WeakMap;function e(d){return o.has(d)}function a(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function s(d){o.delete(d)}function c(d,h,m){o.get(d)[h]=m}function f(){o=new WeakMap}return{has:e,get:a,remove:s,update:c,dispose:f}}function QR(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function ox(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function lx(){const o=[];let e=0;const a=[],s=[],c=[];function f(){e=0,a.length=0,s.length=0,c.length=0}function d(p,x,M,E,A,S){let y=o[e];return y===void 0?(y={id:p.id,object:p,geometry:x,material:M,groupOrder:E,renderOrder:p.renderOrder,z:A,group:S},o[e]=y):(y.id=p.id,y.object=p,y.geometry=x,y.material=M,y.groupOrder=E,y.renderOrder=p.renderOrder,y.z=A,y.group=S),e++,y}function h(p,x,M,E,A,S){const y=d(p,x,M,E,A,S);M.transmission>0?s.push(y):M.transparent===!0?c.push(y):a.push(y)}function m(p,x,M,E,A,S){const y=d(p,x,M,E,A,S);M.transmission>0?s.unshift(y):M.transparent===!0?c.unshift(y):a.unshift(y)}function g(p,x){a.length>1&&a.sort(p||QR),s.length>1&&s.sort(x||ox),c.length>1&&c.sort(x||ox)}function v(){for(let p=e,x=o.length;p<x;p++){const M=o[p];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:a,transmissive:s,transparent:c,init:f,push:h,unshift:m,finish:v,sort:g}}function JR(){let o=new WeakMap;function e(s,c){const f=o.get(s);let d;return f===void 0?(d=new lx,o.set(s,[d])):c>=f.length?(d=new lx,f.push(d)):d=f[c],d}function a(){o=new WeakMap}return{get:e,dispose:a}}function $R(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let a;switch(e.type){case"DirectionalLight":a={direction:new nt,color:new Ee};break;case"SpotLight":a={position:new nt,direction:new nt,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":a={position:new nt,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":a={direction:new nt,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":a={color:new Ee,position:new nt,halfWidth:new nt,halfHeight:new nt};break}return o[e.id]=a,a}}}function tC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let a;switch(e.type){case"DirectionalLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=a,a}}}let eC=0;function nC(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function iC(o){const e=new $R,a=tC(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)s.probe.push(new nt);const c=new nt,f=new tn,d=new tn;function h(g){let v=0,p=0,x=0;for(let R=0;R<9;R++)s.probe[R].set(0,0,0);let M=0,E=0,A=0,S=0,y=0,U=0,L=0,b=0,k=0,B=0,P=0;g.sort(nC);for(let R=0,w=g.length;R<w;R++){const F=g[R],ot=F.color,rt=F.intensity,Q=F.distance,ut=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)v+=ot.r*rt,p+=ot.g*rt,x+=ot.b*rt;else if(F.isLightProbe){for(let j=0;j<9;j++)s.probe[j].addScaledVector(F.sh.coefficients[j],rt);P++}else if(F.isDirectionalLight){const j=e.get(F);if(j.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const st=F.shadow,J=a.get(F);J.shadowIntensity=st.intensity,J.shadowBias=st.bias,J.shadowNormalBias=st.normalBias,J.shadowRadius=st.radius,J.shadowMapSize=st.mapSize,s.directionalShadow[M]=J,s.directionalShadowMap[M]=ut,s.directionalShadowMatrix[M]=F.shadow.matrix,U++}s.directional[M]=j,M++}else if(F.isSpotLight){const j=e.get(F);j.position.setFromMatrixPosition(F.matrixWorld),j.color.copy(ot).multiplyScalar(rt),j.distance=Q,j.coneCos=Math.cos(F.angle),j.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),j.decay=F.decay,s.spot[A]=j;const st=F.shadow;if(F.map&&(s.spotLightMap[k]=F.map,k++,st.updateMatrices(F),F.castShadow&&B++),s.spotLightMatrix[A]=st.matrix,F.castShadow){const J=a.get(F);J.shadowIntensity=st.intensity,J.shadowBias=st.bias,J.shadowNormalBias=st.normalBias,J.shadowRadius=st.radius,J.shadowMapSize=st.mapSize,s.spotShadow[A]=J,s.spotShadowMap[A]=ut,b++}A++}else if(F.isRectAreaLight){const j=e.get(F);j.color.copy(ot).multiplyScalar(rt),j.halfWidth.set(F.width*.5,0,0),j.halfHeight.set(0,F.height*.5,0),s.rectArea[S]=j,S++}else if(F.isPointLight){const j=e.get(F);if(j.color.copy(F.color).multiplyScalar(F.intensity),j.distance=F.distance,j.decay=F.decay,F.castShadow){const st=F.shadow,J=a.get(F);J.shadowIntensity=st.intensity,J.shadowBias=st.bias,J.shadowNormalBias=st.normalBias,J.shadowRadius=st.radius,J.shadowMapSize=st.mapSize,J.shadowCameraNear=st.camera.near,J.shadowCameraFar=st.camera.far,s.pointShadow[E]=J,s.pointShadowMap[E]=ut,s.pointShadowMatrix[E]=F.shadow.matrix,L++}s.point[E]=j,E++}else if(F.isHemisphereLight){const j=e.get(F);j.skyColor.copy(F.color).multiplyScalar(rt),j.groundColor.copy(F.groundColor).multiplyScalar(rt),s.hemi[y]=j,y++}}S>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ut.LTC_FLOAT_1,s.rectAreaLTC2=Ut.LTC_FLOAT_2):(s.rectAreaLTC1=Ut.LTC_HALF_1,s.rectAreaLTC2=Ut.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=p,s.ambient[2]=x;const H=s.hash;(H.directionalLength!==M||H.pointLength!==E||H.spotLength!==A||H.rectAreaLength!==S||H.hemiLength!==y||H.numDirectionalShadows!==U||H.numPointShadows!==L||H.numSpotShadows!==b||H.numSpotMaps!==k||H.numLightProbes!==P)&&(s.directional.length=M,s.spot.length=A,s.rectArea.length=S,s.point.length=E,s.hemi.length=y,s.directionalShadow.length=U,s.directionalShadowMap.length=U,s.pointShadow.length=L,s.pointShadowMap.length=L,s.spotShadow.length=b,s.spotShadowMap.length=b,s.directionalShadowMatrix.length=U,s.pointShadowMatrix.length=L,s.spotLightMatrix.length=b+k-B,s.spotLightMap.length=k,s.numSpotLightShadowsWithMaps=B,s.numLightProbes=P,H.directionalLength=M,H.pointLength=E,H.spotLength=A,H.rectAreaLength=S,H.hemiLength=y,H.numDirectionalShadows=U,H.numPointShadows=L,H.numSpotShadows=b,H.numSpotMaps=k,H.numLightProbes=P,s.version=eC++)}function m(g,v){let p=0,x=0,M=0,E=0,A=0;const S=v.matrixWorldInverse;for(let y=0,U=g.length;y<U;y++){const L=g[y];if(L.isDirectionalLight){const b=s.directional[p];b.direction.setFromMatrixPosition(L.matrixWorld),c.setFromMatrixPosition(L.target.matrixWorld),b.direction.sub(c),b.direction.transformDirection(S),p++}else if(L.isSpotLight){const b=s.spot[M];b.position.setFromMatrixPosition(L.matrixWorld),b.position.applyMatrix4(S),b.direction.setFromMatrixPosition(L.matrixWorld),c.setFromMatrixPosition(L.target.matrixWorld),b.direction.sub(c),b.direction.transformDirection(S),M++}else if(L.isRectAreaLight){const b=s.rectArea[E];b.position.setFromMatrixPosition(L.matrixWorld),b.position.applyMatrix4(S),d.identity(),f.copy(L.matrixWorld),f.premultiply(S),d.extractRotation(f),b.halfWidth.set(L.width*.5,0,0),b.halfHeight.set(0,L.height*.5,0),b.halfWidth.applyMatrix4(d),b.halfHeight.applyMatrix4(d),E++}else if(L.isPointLight){const b=s.point[x];b.position.setFromMatrixPosition(L.matrixWorld),b.position.applyMatrix4(S),x++}else if(L.isHemisphereLight){const b=s.hemi[A];b.direction.setFromMatrixPosition(L.matrixWorld),b.direction.transformDirection(S),A++}}}return{setup:h,setupView:m,state:s}}function cx(o){const e=new iC(o),a=[],s=[];function c(v){g.camera=v,a.length=0,s.length=0}function f(v){a.push(v)}function d(v){s.push(v)}function h(){e.setup(a)}function m(v){e.setupView(a,v)}const g={lightsArray:a,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:c,state:g,setupLights:h,setupLightsView:m,pushLight:f,pushShadow:d}}function aC(o){let e=new WeakMap;function a(c,f=0){const d=e.get(c);let h;return d===void 0?(h=new cx(o),e.set(c,[h])):f>=d.length?(h=new cx(o),d.push(h)):h=d[f],h}function s(){e=new WeakMap}return{get:a,dispose:s}}const rC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sC=`uniform sampler2D shadow_pass;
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
}`;function oC(o,e,a){let s=new Hp;const c=new Le,f=new Le,d=new an,h=new Ub({depthPacking:X1}),m=new Lb,g={},v=a.maxTextureSize,p={[ur]:Jn,[Jn]:ur,[Ea]:Ea},x=new fr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:rC,fragmentShader:sC}),M=x.clone();M.defines.HORIZONTAL_PASS=1;const E=new Mi;E.setAttribute("position",new Ki(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const A=new Oi(E,x),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sx;let y=this.type;this.render=function(B,P,H){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||B.length===0)return;const R=o.getRenderTarget(),w=o.getActiveCubeFace(),F=o.getActiveMipmapLevel(),ot=o.state;ot.setBlending(lr),ot.buffers.color.setClear(1,1,1,1),ot.buffers.depth.setTest(!0),ot.setScissorTest(!1);const rt=y!==Ma&&this.type===Ma,Q=y===Ma&&this.type!==Ma;for(let ut=0,j=B.length;ut<j;ut++){const st=B[ut],J=st.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",st,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;c.copy(J.mapSize);const xt=J.getFrameExtents();if(c.multiply(xt),f.copy(J.mapSize),(c.x>v||c.y>v)&&(c.x>v&&(f.x=Math.floor(v/xt.x),c.x=f.x*xt.x,J.mapSize.x=f.x),c.y>v&&(f.y=Math.floor(v/xt.y),c.y=f.y*xt.y,J.mapSize.y=f.y)),J.map===null||rt===!0||Q===!0){const Ft=this.type!==Ma?{minFilter:Pi,magFilter:Pi}:{};J.map!==null&&J.map.dispose(),J.map=new Kr(c.x,c.y,Ft),J.map.texture.name=st.name+".shadowMap",J.camera.updateProjectionMatrix()}o.setRenderTarget(J.map),o.clear();const St=J.getViewportCount();for(let Ft=0;Ft<St;Ft++){const ae=J.getViewport(Ft);d.set(f.x*ae.x,f.y*ae.y,f.x*ae.z,f.y*ae.w),ot.viewport(d),J.updateMatrices(st,Ft),s=J.getFrustum(),b(P,H,J.camera,st,this.type)}J.isPointLightShadow!==!0&&this.type===Ma&&U(J,H),J.needsUpdate=!1}y=this.type,S.needsUpdate=!1,o.setRenderTarget(R,w,F)};function U(B,P){const H=e.update(A);x.defines.VSM_SAMPLES!==B.blurSamples&&(x.defines.VSM_SAMPLES=B.blurSamples,M.defines.VSM_SAMPLES=B.blurSamples,x.needsUpdate=!0,M.needsUpdate=!0),B.mapPass===null&&(B.mapPass=new Kr(c.x,c.y)),x.uniforms.shadow_pass.value=B.map.texture,x.uniforms.resolution.value=B.mapSize,x.uniforms.radius.value=B.radius,o.setRenderTarget(B.mapPass),o.clear(),o.renderBufferDirect(P,null,H,x,A,null),M.uniforms.shadow_pass.value=B.mapPass.texture,M.uniforms.resolution.value=B.mapSize,M.uniforms.radius.value=B.radius,o.setRenderTarget(B.map),o.clear(),o.renderBufferDirect(P,null,H,M,A,null)}function L(B,P,H,R){let w=null;const F=H.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(F!==void 0)w=F;else if(w=H.isPointLight===!0?m:h,o.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const ot=w.uuid,rt=P.uuid;let Q=g[ot];Q===void 0&&(Q={},g[ot]=Q);let ut=Q[rt];ut===void 0&&(ut=w.clone(),Q[rt]=ut,P.addEventListener("dispose",k)),w=ut}if(w.visible=P.visible,w.wireframe=P.wireframe,R===Ma?w.side=P.shadowSide!==null?P.shadowSide:P.side:w.side=P.shadowSide!==null?P.shadowSide:p[P.side],w.alphaMap=P.alphaMap,w.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,w.map=P.map,w.clipShadows=P.clipShadows,w.clippingPlanes=P.clippingPlanes,w.clipIntersection=P.clipIntersection,w.displacementMap=P.displacementMap,w.displacementScale=P.displacementScale,w.displacementBias=P.displacementBias,w.wireframeLinewidth=P.wireframeLinewidth,w.linewidth=P.linewidth,H.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const ot=o.properties.get(w);ot.light=H}return w}function b(B,P,H,R,w){if(B.visible===!1)return;if(B.layers.test(P.layers)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&w===Ma)&&(!B.frustumCulled||s.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,B.matrixWorld);const rt=e.update(B),Q=B.material;if(Array.isArray(Q)){const ut=rt.groups;for(let j=0,st=ut.length;j<st;j++){const J=ut[j],xt=Q[J.materialIndex];if(xt&&xt.visible){const St=L(B,xt,R,w);B.onBeforeShadow(o,B,P,H,rt,St,J),o.renderBufferDirect(H,null,rt,St,B,J),B.onAfterShadow(o,B,P,H,rt,St,J)}}}else if(Q.visible){const ut=L(B,Q,R,w);B.onBeforeShadow(o,B,P,H,rt,ut,null),o.renderBufferDirect(H,null,rt,ut,B,null),B.onAfterShadow(o,B,P,H,rt,ut,null)}}const ot=B.children;for(let rt=0,Q=ot.length;rt<Q;rt++)b(ot[rt],P,H,R,w)}function k(B){B.target.removeEventListener("dispose",k);for(const H in g){const R=g[H],w=B.target.uuid;w in R&&(R[w].dispose(),delete R[w])}}}const lC={[jh]:qh,[Yh]:Kh,[Wh]:Qh,[eo]:Zh,[qh]:jh,[Kh]:Yh,[Qh]:Wh,[Zh]:eo};function cC(o,e){function a(){let X=!1;const Pt=new an;let ft=null;const vt=new an(0,0,0,0);return{setMask:function(Ot){ft!==Ot&&!X&&(o.colorMask(Ot,Ot,Ot,Ot),ft=Ot)},setLocked:function(Ot){X=Ot},setClear:function(Ot,It,le,Ke,vn){vn===!0&&(Ot*=Ke,It*=Ke,le*=Ke),Pt.set(Ot,It,le,Ke),vt.equals(Pt)===!1&&(o.clearColor(Ot,It,le,Ke),vt.copy(Pt))},reset:function(){X=!1,ft=null,vt.set(-1,0,0,0)}}}function s(){let X=!1,Pt=!1,ft=null,vt=null,Ot=null;return{setReversed:function(It){if(Pt!==It){const le=e.get("EXT_clip_control");It?le.clipControlEXT(le.LOWER_LEFT_EXT,le.ZERO_TO_ONE_EXT):le.clipControlEXT(le.LOWER_LEFT_EXT,le.NEGATIVE_ONE_TO_ONE_EXT),Pt=It;const Ke=Ot;Ot=null,this.setClear(Ke)}},getReversed:function(){return Pt},setTest:function(It){It?dt(o.DEPTH_TEST):bt(o.DEPTH_TEST)},setMask:function(It){ft!==It&&!X&&(o.depthMask(It),ft=It)},setFunc:function(It){if(Pt&&(It=lC[It]),vt!==It){switch(It){case jh:o.depthFunc(o.NEVER);break;case qh:o.depthFunc(o.ALWAYS);break;case Yh:o.depthFunc(o.LESS);break;case eo:o.depthFunc(o.LEQUAL);break;case Wh:o.depthFunc(o.EQUAL);break;case Zh:o.depthFunc(o.GEQUAL);break;case Kh:o.depthFunc(o.GREATER);break;case Qh:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}vt=It}},setLocked:function(It){X=It},setClear:function(It){Ot!==It&&(Pt&&(It=1-It),o.clearDepth(It),Ot=It)},reset:function(){X=!1,ft=null,vt=null,Ot=null,Pt=!1}}}function c(){let X=!1,Pt=null,ft=null,vt=null,Ot=null,It=null,le=null,Ke=null,vn=null;return{setTest:function(Te){X||(Te?dt(o.STENCIL_TEST):bt(o.STENCIL_TEST))},setMask:function(Te){Pt!==Te&&!X&&(o.stencilMask(Te),Pt=Te)},setFunc:function(Te,We,xn){(ft!==Te||vt!==We||Ot!==xn)&&(o.stencilFunc(Te,We,xn),ft=Te,vt=We,Ot=xn)},setOp:function(Te,We,xn){(It!==Te||le!==We||Ke!==xn)&&(o.stencilOp(Te,We,xn),It=Te,le=We,Ke=xn)},setLocked:function(Te){X=Te},setClear:function(Te){vn!==Te&&(o.clearStencil(Te),vn=Te)},reset:function(){X=!1,Pt=null,ft=null,vt=null,Ot=null,It=null,le=null,Ke=null,vn=null}}}const f=new a,d=new s,h=new c,m=new WeakMap,g=new WeakMap;let v={},p={},x=new WeakMap,M=[],E=null,A=!1,S=null,y=null,U=null,L=null,b=null,k=null,B=null,P=new Ee(0,0,0),H=0,R=!1,w=null,F=null,ot=null,rt=null,Q=null;const ut=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let j=!1,st=0;const J=o.getParameter(o.VERSION);J.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(J)[1]),j=st>=1):J.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),j=st>=2);let xt=null,St={};const Ft=o.getParameter(o.SCISSOR_BOX),ae=o.getParameter(o.VIEWPORT),be=new an().fromArray(Ft),D=new an().fromArray(ae);function Z(X,Pt,ft,vt){const Ot=new Uint8Array(4),It=o.createTexture();o.bindTexture(X,It),o.texParameteri(X,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(X,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let le=0;le<ft;le++)X===o.TEXTURE_3D||X===o.TEXTURE_2D_ARRAY?o.texImage3D(Pt,0,o.RGBA,1,1,vt,0,o.RGBA,o.UNSIGNED_BYTE,Ot):o.texImage2D(Pt+le,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ot);return It}const _t={};_t[o.TEXTURE_2D]=Z(o.TEXTURE_2D,o.TEXTURE_2D,1),_t[o.TEXTURE_CUBE_MAP]=Z(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[o.TEXTURE_2D_ARRAY]=Z(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),_t[o.TEXTURE_3D]=Z(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),d.setClear(1),h.setClear(0),dt(o.DEPTH_TEST),d.setFunc(eo),oe(!1),Qt(cv),dt(o.CULL_FACE),V(lr);function dt(X){v[X]!==!0&&(o.enable(X),v[X]=!0)}function bt(X){v[X]!==!1&&(o.disable(X),v[X]=!1)}function kt(X,Pt){return p[X]!==Pt?(o.bindFramebuffer(X,Pt),p[X]=Pt,X===o.DRAW_FRAMEBUFFER&&(p[o.FRAMEBUFFER]=Pt),X===o.FRAMEBUFFER&&(p[o.DRAW_FRAMEBUFFER]=Pt),!0):!1}function Nt(X,Pt){let ft=M,vt=!1;if(X){ft=x.get(Pt),ft===void 0&&(ft=[],x.set(Pt,ft));const Ot=X.textures;if(ft.length!==Ot.length||ft[0]!==o.COLOR_ATTACHMENT0){for(let It=0,le=Ot.length;It<le;It++)ft[It]=o.COLOR_ATTACHMENT0+It;ft.length=Ot.length,vt=!0}}else ft[0]!==o.BACK&&(ft[0]=o.BACK,vt=!0);vt&&o.drawBuffers(ft)}function Rt(X){return E!==X?(o.useProgram(X),E=X,!0):!1}const zt={[jr]:o.FUNC_ADD,[g1]:o.FUNC_SUBTRACT,[_1]:o.FUNC_REVERSE_SUBTRACT};zt[v1]=o.MIN,zt[x1]=o.MAX;const se={[y1]:o.ZERO,[S1]:o.ONE,[M1]:o.SRC_COLOR,[kh]:o.SRC_ALPHA,[C1]:o.SRC_ALPHA_SATURATE,[A1]:o.DST_COLOR,[b1]:o.DST_ALPHA,[E1]:o.ONE_MINUS_SRC_COLOR,[Xh]:o.ONE_MINUS_SRC_ALPHA,[R1]:o.ONE_MINUS_DST_COLOR,[T1]:o.ONE_MINUS_DST_ALPHA,[w1]:o.CONSTANT_COLOR,[N1]:o.ONE_MINUS_CONSTANT_COLOR,[D1]:o.CONSTANT_ALPHA,[U1]:o.ONE_MINUS_CONSTANT_ALPHA};function V(X,Pt,ft,vt,Ot,It,le,Ke,vn,Te){if(X===lr){A===!0&&(bt(o.BLEND),A=!1);return}if(A===!1&&(dt(o.BLEND),A=!0),X!==m1){if(X!==S||Te!==R){if((y!==jr||b!==jr)&&(o.blendEquation(o.FUNC_ADD),y=jr,b=jr),Te)switch(X){case $s:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case uv:o.blendFunc(o.ONE,o.ONE);break;case fv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case dv:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case $s:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case uv:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case fv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case dv:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}U=null,L=null,k=null,B=null,P.set(0,0,0),H=0,S=X,R=Te}return}Ot=Ot||Pt,It=It||ft,le=le||vt,(Pt!==y||Ot!==b)&&(o.blendEquationSeparate(zt[Pt],zt[Ot]),y=Pt,b=Ot),(ft!==U||vt!==L||It!==k||le!==B)&&(o.blendFuncSeparate(se[ft],se[vt],se[It],se[le]),U=ft,L=vt,k=It,B=le),(Ke.equals(P)===!1||vn!==H)&&(o.blendColor(Ke.r,Ke.g,Ke.b,vn),P.copy(Ke),H=vn),S=X,R=!1}function hn(X,Pt){X.side===Ea?bt(o.CULL_FACE):dt(o.CULL_FACE);let ft=X.side===Jn;Pt&&(ft=!ft),oe(ft),X.blending===$s&&X.transparent===!1?V(lr):V(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),d.setFunc(X.depthFunc),d.setTest(X.depthTest),d.setMask(X.depthWrite),f.setMask(X.colorWrite);const vt=X.stencilWrite;h.setTest(vt),vt&&(h.setMask(X.stencilWriteMask),h.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),h.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),xe(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?dt(o.SAMPLE_ALPHA_TO_COVERAGE):bt(o.SAMPLE_ALPHA_TO_COVERAGE)}function oe(X){w!==X&&(X?o.frontFace(o.CW):o.frontFace(o.CCW),w=X)}function Qt(X){X!==d1?(dt(o.CULL_FACE),X!==F&&(X===cv?o.cullFace(o.BACK):X===h1?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):bt(o.CULL_FACE),F=X}function Ct(X){X!==ot&&(j&&o.lineWidth(X),ot=X)}function xe(X,Pt,ft){X?(dt(o.POLYGON_OFFSET_FILL),(rt!==Pt||Q!==ft)&&(o.polygonOffset(Pt,ft),rt=Pt,Q=ft)):bt(o.POLYGON_OFFSET_FILL)}function qt(X){X?dt(o.SCISSOR_TEST):bt(o.SCISSOR_TEST)}function O(X){X===void 0&&(X=o.TEXTURE0+ut-1),xt!==X&&(o.activeTexture(X),xt=X)}function C(X,Pt,ft){ft===void 0&&(xt===null?ft=o.TEXTURE0+ut-1:ft=xt);let vt=St[ft];vt===void 0&&(vt={type:void 0,texture:void 0},St[ft]=vt),(vt.type!==X||vt.texture!==Pt)&&(xt!==ft&&(o.activeTexture(ft),xt=ft),o.bindTexture(X,Pt||_t[X]),vt.type=X,vt.texture=Pt)}function it(){const X=St[xt];X!==void 0&&X.type!==void 0&&(o.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function gt(){try{o.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function yt(){try{o.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function mt(){try{o.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function jt(){try{o.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Lt(){try{o.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Wt(){try{o.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function $t(){try{o.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Mt(){try{o.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Vt(){try{o.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function te(){try{o.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ne(X){be.equals(X)===!1&&(o.scissor(X.x,X.y,X.z,X.w),be.copy(X))}function Gt(X){D.equals(X)===!1&&(o.viewport(X.x,X.y,X.z,X.w),D.copy(X))}function me(X,Pt){let ft=g.get(Pt);ft===void 0&&(ft=new WeakMap,g.set(Pt,ft));let vt=ft.get(X);vt===void 0&&(vt=o.getUniformBlockIndex(Pt,X.name),ft.set(X,vt))}function ce(X,Pt){const vt=g.get(Pt).get(X);m.get(Pt)!==vt&&(o.uniformBlockBinding(Pt,vt,X.__bindingPointIndex),m.set(Pt,vt))}function Fe(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},xt=null,St={},p={},x=new WeakMap,M=[],E=null,A=!1,S=null,y=null,U=null,L=null,b=null,k=null,B=null,P=new Ee(0,0,0),H=0,R=!1,w=null,F=null,ot=null,rt=null,Q=null,be.set(0,0,o.canvas.width,o.canvas.height),D.set(0,0,o.canvas.width,o.canvas.height),f.reset(),d.reset(),h.reset()}return{buffers:{color:f,depth:d,stencil:h},enable:dt,disable:bt,bindFramebuffer:kt,drawBuffers:Nt,useProgram:Rt,setBlending:V,setMaterial:hn,setFlipSided:oe,setCullFace:Qt,setLineWidth:Ct,setPolygonOffset:xe,setScissorTest:qt,activeTexture:O,bindTexture:C,unbindTexture:it,compressedTexImage2D:gt,compressedTexImage3D:yt,texImage2D:Vt,texImage3D:te,updateUBOMapping:me,uniformBlockBinding:ce,texStorage2D:$t,texStorage3D:Mt,texSubImage2D:mt,texSubImage3D:jt,compressedTexSubImage2D:Lt,compressedTexSubImage3D:Wt,scissor:ne,viewport:Gt,reset:Fe}}function uC(o,e,a,s,c,f,d){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new Le,v=new WeakMap;let p;const x=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(O,C){return M?new OffscreenCanvas(O,C):Mu("canvas")}function A(O,C,it){let gt=1;const yt=qt(O);if((yt.width>it||yt.height>it)&&(gt=it/Math.max(yt.width,yt.height)),gt<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const mt=Math.floor(gt*yt.width),jt=Math.floor(gt*yt.height);p===void 0&&(p=E(mt,jt));const Lt=C?E(mt,jt):p;return Lt.width=mt,Lt.height=jt,Lt.getContext("2d").drawImage(O,0,0,mt,jt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+mt+"x"+jt+")."),Lt}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),O;return O}function S(O){return O.generateMipmaps}function y(O){o.generateMipmap(O)}function U(O){return O.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?o.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function L(O,C,it,gt,yt=!1){if(O!==null){if(o[O]!==void 0)return o[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let mt=C;if(C===o.RED&&(it===o.FLOAT&&(mt=o.R32F),it===o.HALF_FLOAT&&(mt=o.R16F),it===o.UNSIGNED_BYTE&&(mt=o.R8)),C===o.RED_INTEGER&&(it===o.UNSIGNED_BYTE&&(mt=o.R8UI),it===o.UNSIGNED_SHORT&&(mt=o.R16UI),it===o.UNSIGNED_INT&&(mt=o.R32UI),it===o.BYTE&&(mt=o.R8I),it===o.SHORT&&(mt=o.R16I),it===o.INT&&(mt=o.R32I)),C===o.RG&&(it===o.FLOAT&&(mt=o.RG32F),it===o.HALF_FLOAT&&(mt=o.RG16F),it===o.UNSIGNED_BYTE&&(mt=o.RG8)),C===o.RG_INTEGER&&(it===o.UNSIGNED_BYTE&&(mt=o.RG8UI),it===o.UNSIGNED_SHORT&&(mt=o.RG16UI),it===o.UNSIGNED_INT&&(mt=o.RG32UI),it===o.BYTE&&(mt=o.RG8I),it===o.SHORT&&(mt=o.RG16I),it===o.INT&&(mt=o.RG32I)),C===o.RGB_INTEGER&&(it===o.UNSIGNED_BYTE&&(mt=o.RGB8UI),it===o.UNSIGNED_SHORT&&(mt=o.RGB16UI),it===o.UNSIGNED_INT&&(mt=o.RGB32UI),it===o.BYTE&&(mt=o.RGB8I),it===o.SHORT&&(mt=o.RGB16I),it===o.INT&&(mt=o.RGB32I)),C===o.RGBA_INTEGER&&(it===o.UNSIGNED_BYTE&&(mt=o.RGBA8UI),it===o.UNSIGNED_SHORT&&(mt=o.RGBA16UI),it===o.UNSIGNED_INT&&(mt=o.RGBA32UI),it===o.BYTE&&(mt=o.RGBA8I),it===o.SHORT&&(mt=o.RGBA16I),it===o.INT&&(mt=o.RGBA32I)),C===o.RGB&&it===o.UNSIGNED_INT_5_9_9_9_REV&&(mt=o.RGB9_E5),C===o.RGBA){const jt=yt?yu:De.getTransfer(gt);it===o.FLOAT&&(mt=o.RGBA32F),it===o.HALF_FLOAT&&(mt=o.RGBA16F),it===o.UNSIGNED_BYTE&&(mt=jt===Ge?o.SRGB8_ALPHA8:o.RGBA8),it===o.UNSIGNED_SHORT_4_4_4_4&&(mt=o.RGBA4),it===o.UNSIGNED_SHORT_5_5_5_1&&(mt=o.RGB5_A1)}return(mt===o.R16F||mt===o.R32F||mt===o.RG16F||mt===o.RG32F||mt===o.RGBA16F||mt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),mt}function b(O,C){let it;return O?C===null||C===Zr||C===hl?it=o.DEPTH24_STENCIL8:C===ba?it=o.DEPTH32F_STENCIL8:C===dl&&(it=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Zr||C===hl?it=o.DEPTH_COMPONENT24:C===ba?it=o.DEPTH_COMPONENT32F:C===dl&&(it=o.DEPTH_COMPONENT16),it}function k(O,C){return S(O)===!0||O.isFramebufferTexture&&O.minFilter!==Pi&&O.minFilter!==Zi?Math.log2(Math.max(C.width,C.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?C.mipmaps.length:1}function B(O){const C=O.target;C.removeEventListener("dispose",B),H(C),C.isVideoTexture&&v.delete(C)}function P(O){const C=O.target;C.removeEventListener("dispose",P),w(C)}function H(O){const C=s.get(O);if(C.__webglInit===void 0)return;const it=O.source,gt=x.get(it);if(gt){const yt=gt[C.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&R(O),Object.keys(gt).length===0&&x.delete(it)}s.remove(O)}function R(O){const C=s.get(O);o.deleteTexture(C.__webglTexture);const it=O.source,gt=x.get(it);delete gt[C.__cacheKey],d.memory.textures--}function w(O){const C=s.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),s.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(C.__webglFramebuffer[gt]))for(let yt=0;yt<C.__webglFramebuffer[gt].length;yt++)o.deleteFramebuffer(C.__webglFramebuffer[gt][yt]);else o.deleteFramebuffer(C.__webglFramebuffer[gt]);C.__webglDepthbuffer&&o.deleteRenderbuffer(C.__webglDepthbuffer[gt])}else{if(Array.isArray(C.__webglFramebuffer))for(let gt=0;gt<C.__webglFramebuffer.length;gt++)o.deleteFramebuffer(C.__webglFramebuffer[gt]);else o.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&o.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&o.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let gt=0;gt<C.__webglColorRenderbuffer.length;gt++)C.__webglColorRenderbuffer[gt]&&o.deleteRenderbuffer(C.__webglColorRenderbuffer[gt]);C.__webglDepthRenderbuffer&&o.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const it=O.textures;for(let gt=0,yt=it.length;gt<yt;gt++){const mt=s.get(it[gt]);mt.__webglTexture&&(o.deleteTexture(mt.__webglTexture),d.memory.textures--),s.remove(it[gt])}s.remove(O)}let F=0;function ot(){F=0}function rt(){const O=F;return O>=c.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+c.maxTextures),F+=1,O}function Q(O){const C=[];return C.push(O.wrapS),C.push(O.wrapT),C.push(O.wrapR||0),C.push(O.magFilter),C.push(O.minFilter),C.push(O.anisotropy),C.push(O.internalFormat),C.push(O.format),C.push(O.type),C.push(O.generateMipmaps),C.push(O.premultiplyAlpha),C.push(O.flipY),C.push(O.unpackAlignment),C.push(O.colorSpace),C.join()}function ut(O,C){const it=s.get(O);if(O.isVideoTexture&&Ct(O),O.isRenderTargetTexture===!1&&O.version>0&&it.__version!==O.version){const gt=O.image;if(gt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{D(it,O,C);return}}a.bindTexture(o.TEXTURE_2D,it.__webglTexture,o.TEXTURE0+C)}function j(O,C){const it=s.get(O);if(O.version>0&&it.__version!==O.version){D(it,O,C);return}a.bindTexture(o.TEXTURE_2D_ARRAY,it.__webglTexture,o.TEXTURE0+C)}function st(O,C){const it=s.get(O);if(O.version>0&&it.__version!==O.version){D(it,O,C);return}a.bindTexture(o.TEXTURE_3D,it.__webglTexture,o.TEXTURE0+C)}function J(O,C){const it=s.get(O);if(O.version>0&&it.__version!==O.version){Z(it,O,C);return}a.bindTexture(o.TEXTURE_CUBE_MAP,it.__webglTexture,o.TEXTURE0+C)}const xt={[tp]:o.REPEAT,[Yr]:o.CLAMP_TO_EDGE,[ep]:o.MIRRORED_REPEAT},St={[Pi]:o.NEAREST,[V1]:o.NEAREST_MIPMAP_NEAREST,[Xc]:o.NEAREST_MIPMAP_LINEAR,[Zi]:o.LINEAR,[fh]:o.LINEAR_MIPMAP_NEAREST,[Wr]:o.LINEAR_MIPMAP_LINEAR},Ft={[q1]:o.NEVER,[J1]:o.ALWAYS,[Y1]:o.LESS,[Lx]:o.LEQUAL,[W1]:o.EQUAL,[Q1]:o.GEQUAL,[Z1]:o.GREATER,[K1]:o.NOTEQUAL};function ae(O,C){if(C.type===ba&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Zi||C.magFilter===fh||C.magFilter===Xc||C.magFilter===Wr||C.minFilter===Zi||C.minFilter===fh||C.minFilter===Xc||C.minFilter===Wr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(O,o.TEXTURE_WRAP_S,xt[C.wrapS]),o.texParameteri(O,o.TEXTURE_WRAP_T,xt[C.wrapT]),(O===o.TEXTURE_3D||O===o.TEXTURE_2D_ARRAY)&&o.texParameteri(O,o.TEXTURE_WRAP_R,xt[C.wrapR]),o.texParameteri(O,o.TEXTURE_MAG_FILTER,St[C.magFilter]),o.texParameteri(O,o.TEXTURE_MIN_FILTER,St[C.minFilter]),C.compareFunction&&(o.texParameteri(O,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(O,o.TEXTURE_COMPARE_FUNC,Ft[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Pi||C.minFilter!==Xc&&C.minFilter!==Wr||C.type===ba&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||s.get(C).__currentAnisotropy){const it=e.get("EXT_texture_filter_anisotropic");o.texParameterf(O,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,c.getMaxAnisotropy())),s.get(C).__currentAnisotropy=C.anisotropy}}}function be(O,C){let it=!1;O.__webglInit===void 0&&(O.__webglInit=!0,C.addEventListener("dispose",B));const gt=C.source;let yt=x.get(gt);yt===void 0&&(yt={},x.set(gt,yt));const mt=Q(C);if(mt!==O.__cacheKey){yt[mt]===void 0&&(yt[mt]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,it=!0),yt[mt].usedTimes++;const jt=yt[O.__cacheKey];jt!==void 0&&(yt[O.__cacheKey].usedTimes--,jt.usedTimes===0&&R(C)),O.__cacheKey=mt,O.__webglTexture=yt[mt].texture}return it}function D(O,C,it){let gt=o.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(gt=o.TEXTURE_2D_ARRAY),C.isData3DTexture&&(gt=o.TEXTURE_3D);const yt=be(O,C),mt=C.source;a.bindTexture(gt,O.__webglTexture,o.TEXTURE0+it);const jt=s.get(mt);if(mt.version!==jt.__version||yt===!0){a.activeTexture(o.TEXTURE0+it);const Lt=De.getPrimaries(De.workingColorSpace),Wt=C.colorSpace===or?null:De.getPrimaries(C.colorSpace),$t=C.colorSpace===or||Lt===Wt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,C.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,C.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let Mt=A(C.image,!1,c.maxTextureSize);Mt=xe(C,Mt);const Vt=f.convert(C.format,C.colorSpace),te=f.convert(C.type);let ne=L(C.internalFormat,Vt,te,C.colorSpace,C.isVideoTexture);ae(gt,C);let Gt;const me=C.mipmaps,ce=C.isVideoTexture!==!0,Fe=jt.__version===void 0||yt===!0,X=mt.dataReady,Pt=k(C,Mt);if(C.isDepthTexture)ne=b(C.format===ml,C.type),Fe&&(ce?a.texStorage2D(o.TEXTURE_2D,1,ne,Mt.width,Mt.height):a.texImage2D(o.TEXTURE_2D,0,ne,Mt.width,Mt.height,0,Vt,te,null));else if(C.isDataTexture)if(me.length>0){ce&&Fe&&a.texStorage2D(o.TEXTURE_2D,Pt,ne,me[0].width,me[0].height);for(let ft=0,vt=me.length;ft<vt;ft++)Gt=me[ft],ce?X&&a.texSubImage2D(o.TEXTURE_2D,ft,0,0,Gt.width,Gt.height,Vt,te,Gt.data):a.texImage2D(o.TEXTURE_2D,ft,ne,Gt.width,Gt.height,0,Vt,te,Gt.data);C.generateMipmaps=!1}else ce?(Fe&&a.texStorage2D(o.TEXTURE_2D,Pt,ne,Mt.width,Mt.height),X&&a.texSubImage2D(o.TEXTURE_2D,0,0,0,Mt.width,Mt.height,Vt,te,Mt.data)):a.texImage2D(o.TEXTURE_2D,0,ne,Mt.width,Mt.height,0,Vt,te,Mt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){ce&&Fe&&a.texStorage3D(o.TEXTURE_2D_ARRAY,Pt,ne,me[0].width,me[0].height,Mt.depth);for(let ft=0,vt=me.length;ft<vt;ft++)if(Gt=me[ft],C.format!==Li)if(Vt!==null)if(ce){if(X)if(C.layerUpdates.size>0){const Ot=Fv(Gt.width,Gt.height,C.format,C.type);for(const It of C.layerUpdates){const le=Gt.data.subarray(It*Ot/Gt.data.BYTES_PER_ELEMENT,(It+1)*Ot/Gt.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ft,0,0,It,Gt.width,Gt.height,1,Vt,le)}C.clearLayerUpdates()}else a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ft,0,0,0,Gt.width,Gt.height,Mt.depth,Vt,Gt.data)}else a.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ft,ne,Gt.width,Gt.height,Mt.depth,0,Gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?X&&a.texSubImage3D(o.TEXTURE_2D_ARRAY,ft,0,0,0,Gt.width,Gt.height,Mt.depth,Vt,te,Gt.data):a.texImage3D(o.TEXTURE_2D_ARRAY,ft,ne,Gt.width,Gt.height,Mt.depth,0,Vt,te,Gt.data)}else{ce&&Fe&&a.texStorage2D(o.TEXTURE_2D,Pt,ne,me[0].width,me[0].height);for(let ft=0,vt=me.length;ft<vt;ft++)Gt=me[ft],C.format!==Li?Vt!==null?ce?X&&a.compressedTexSubImage2D(o.TEXTURE_2D,ft,0,0,Gt.width,Gt.height,Vt,Gt.data):a.compressedTexImage2D(o.TEXTURE_2D,ft,ne,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?X&&a.texSubImage2D(o.TEXTURE_2D,ft,0,0,Gt.width,Gt.height,Vt,te,Gt.data):a.texImage2D(o.TEXTURE_2D,ft,ne,Gt.width,Gt.height,0,Vt,te,Gt.data)}else if(C.isDataArrayTexture)if(ce){if(Fe&&a.texStorage3D(o.TEXTURE_2D_ARRAY,Pt,ne,Mt.width,Mt.height,Mt.depth),X)if(C.layerUpdates.size>0){const ft=Fv(Mt.width,Mt.height,C.format,C.type);for(const vt of C.layerUpdates){const Ot=Mt.data.subarray(vt*ft/Mt.data.BYTES_PER_ELEMENT,(vt+1)*ft/Mt.data.BYTES_PER_ELEMENT);a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,vt,Mt.width,Mt.height,1,Vt,te,Ot)}C.clearLayerUpdates()}else a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,Vt,te,Mt.data)}else a.texImage3D(o.TEXTURE_2D_ARRAY,0,ne,Mt.width,Mt.height,Mt.depth,0,Vt,te,Mt.data);else if(C.isData3DTexture)ce?(Fe&&a.texStorage3D(o.TEXTURE_3D,Pt,ne,Mt.width,Mt.height,Mt.depth),X&&a.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,Vt,te,Mt.data)):a.texImage3D(o.TEXTURE_3D,0,ne,Mt.width,Mt.height,Mt.depth,0,Vt,te,Mt.data);else if(C.isFramebufferTexture){if(Fe)if(ce)a.texStorage2D(o.TEXTURE_2D,Pt,ne,Mt.width,Mt.height);else{let ft=Mt.width,vt=Mt.height;for(let Ot=0;Ot<Pt;Ot++)a.texImage2D(o.TEXTURE_2D,Ot,ne,ft,vt,0,Vt,te,null),ft>>=1,vt>>=1}}else if(me.length>0){if(ce&&Fe){const ft=qt(me[0]);a.texStorage2D(o.TEXTURE_2D,Pt,ne,ft.width,ft.height)}for(let ft=0,vt=me.length;ft<vt;ft++)Gt=me[ft],ce?X&&a.texSubImage2D(o.TEXTURE_2D,ft,0,0,Vt,te,Gt):a.texImage2D(o.TEXTURE_2D,ft,ne,Vt,te,Gt);C.generateMipmaps=!1}else if(ce){if(Fe){const ft=qt(Mt);a.texStorage2D(o.TEXTURE_2D,Pt,ne,ft.width,ft.height)}X&&a.texSubImage2D(o.TEXTURE_2D,0,0,0,Vt,te,Mt)}else a.texImage2D(o.TEXTURE_2D,0,ne,Vt,te,Mt);S(C)&&y(gt),jt.__version=mt.version,C.onUpdate&&C.onUpdate(C)}O.__version=C.version}function Z(O,C,it){if(C.image.length!==6)return;const gt=be(O,C),yt=C.source;a.bindTexture(o.TEXTURE_CUBE_MAP,O.__webglTexture,o.TEXTURE0+it);const mt=s.get(yt);if(yt.version!==mt.__version||gt===!0){a.activeTexture(o.TEXTURE0+it);const jt=De.getPrimaries(De.workingColorSpace),Lt=C.colorSpace===or?null:De.getPrimaries(C.colorSpace),Wt=C.colorSpace===or||jt===Lt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,C.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,C.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);const $t=C.isCompressedTexture||C.image[0].isCompressedTexture,Mt=C.image[0]&&C.image[0].isDataTexture,Vt=[];for(let vt=0;vt<6;vt++)!$t&&!Mt?Vt[vt]=A(C.image[vt],!0,c.maxCubemapSize):Vt[vt]=Mt?C.image[vt].image:C.image[vt],Vt[vt]=xe(C,Vt[vt]);const te=Vt[0],ne=f.convert(C.format,C.colorSpace),Gt=f.convert(C.type),me=L(C.internalFormat,ne,Gt,C.colorSpace),ce=C.isVideoTexture!==!0,Fe=mt.__version===void 0||gt===!0,X=yt.dataReady;let Pt=k(C,te);ae(o.TEXTURE_CUBE_MAP,C);let ft;if($t){ce&&Fe&&a.texStorage2D(o.TEXTURE_CUBE_MAP,Pt,me,te.width,te.height);for(let vt=0;vt<6;vt++){ft=Vt[vt].mipmaps;for(let Ot=0;Ot<ft.length;Ot++){const It=ft[Ot];C.format!==Li?ne!==null?ce?X&&a.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot,0,0,It.width,It.height,ne,It.data):a.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot,me,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ce?X&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot,0,0,It.width,It.height,ne,Gt,It.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot,me,It.width,It.height,0,ne,Gt,It.data)}}}else{if(ft=C.mipmaps,ce&&Fe){ft.length>0&&Pt++;const vt=qt(Vt[0]);a.texStorage2D(o.TEXTURE_CUBE_MAP,Pt,me,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(Mt){ce?X&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Vt[vt].width,Vt[vt].height,ne,Gt,Vt[vt].data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,me,Vt[vt].width,Vt[vt].height,0,ne,Gt,Vt[vt].data);for(let Ot=0;Ot<ft.length;Ot++){const le=ft[Ot].image[vt].image;ce?X&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot+1,0,0,le.width,le.height,ne,Gt,le.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot+1,me,le.width,le.height,0,ne,Gt,le.data)}}else{ce?X&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,ne,Gt,Vt[vt]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,me,ne,Gt,Vt[vt]);for(let Ot=0;Ot<ft.length;Ot++){const It=ft[Ot];ce?X&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot+1,0,0,ne,Gt,It.image[vt]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot+1,me,ne,Gt,It.image[vt])}}}S(C)&&y(o.TEXTURE_CUBE_MAP),mt.__version=yt.version,C.onUpdate&&C.onUpdate(C)}O.__version=C.version}function _t(O,C,it,gt,yt,mt){const jt=f.convert(it.format,it.colorSpace),Lt=f.convert(it.type),Wt=L(it.internalFormat,jt,Lt,it.colorSpace),$t=s.get(C),Mt=s.get(it);if(Mt.__renderTarget=C,!$t.__hasExternalTextures){const Vt=Math.max(1,C.width>>mt),te=Math.max(1,C.height>>mt);yt===o.TEXTURE_3D||yt===o.TEXTURE_2D_ARRAY?a.texImage3D(yt,mt,Wt,Vt,te,C.depth,0,jt,Lt,null):a.texImage2D(yt,mt,Wt,Vt,te,0,jt,Lt,null)}a.bindFramebuffer(o.FRAMEBUFFER,O),Qt(C)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,gt,yt,Mt.__webglTexture,0,oe(C)):(yt===o.TEXTURE_2D||yt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,gt,yt,Mt.__webglTexture,mt),a.bindFramebuffer(o.FRAMEBUFFER,null)}function dt(O,C,it){if(o.bindRenderbuffer(o.RENDERBUFFER,O),C.depthBuffer){const gt=C.depthTexture,yt=gt&&gt.isDepthTexture?gt.type:null,mt=b(C.stencilBuffer,yt),jt=C.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Lt=oe(C);Qt(C)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Lt,mt,C.width,C.height):it?o.renderbufferStorageMultisample(o.RENDERBUFFER,Lt,mt,C.width,C.height):o.renderbufferStorage(o.RENDERBUFFER,mt,C.width,C.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,jt,o.RENDERBUFFER,O)}else{const gt=C.textures;for(let yt=0;yt<gt.length;yt++){const mt=gt[yt],jt=f.convert(mt.format,mt.colorSpace),Lt=f.convert(mt.type),Wt=L(mt.internalFormat,jt,Lt,mt.colorSpace),$t=oe(C);it&&Qt(C)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,$t,Wt,C.width,C.height):Qt(C)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,$t,Wt,C.width,C.height):o.renderbufferStorage(o.RENDERBUFFER,Wt,C.width,C.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function bt(O,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(a.bindFramebuffer(o.FRAMEBUFFER,O),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const gt=s.get(C.depthTexture);gt.__renderTarget=C,(!gt.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),ut(C.depthTexture,0);const yt=gt.__webglTexture,mt=oe(C);if(C.depthTexture.format===pl)Qt(C)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,yt,0,mt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,yt,0);else if(C.depthTexture.format===ml)Qt(C)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,yt,0,mt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,yt,0);else throw new Error("Unknown depthTexture format")}function kt(O){const C=s.get(O),it=O.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==O.depthTexture){const gt=O.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),gt){const yt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,gt.removeEventListener("dispose",yt)};gt.addEventListener("dispose",yt),C.__depthDisposeCallback=yt}C.__boundDepthTexture=gt}if(O.depthTexture&&!C.__autoAllocateDepthBuffer){if(it)throw new Error("target.depthTexture not supported in Cube render targets");const gt=O.texture.mipmaps;gt&&gt.length>0?bt(C.__webglFramebuffer[0],O):bt(C.__webglFramebuffer,O)}else if(it){C.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(a.bindFramebuffer(o.FRAMEBUFFER,C.__webglFramebuffer[gt]),C.__webglDepthbuffer[gt]===void 0)C.__webglDepthbuffer[gt]=o.createRenderbuffer(),dt(C.__webglDepthbuffer[gt],O,!1);else{const yt=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,mt=C.__webglDepthbuffer[gt];o.bindRenderbuffer(o.RENDERBUFFER,mt),o.framebufferRenderbuffer(o.FRAMEBUFFER,yt,o.RENDERBUFFER,mt)}}else{const gt=O.texture.mipmaps;if(gt&&gt.length>0?a.bindFramebuffer(o.FRAMEBUFFER,C.__webglFramebuffer[0]):a.bindFramebuffer(o.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=o.createRenderbuffer(),dt(C.__webglDepthbuffer,O,!1);else{const yt=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,mt=C.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,mt),o.framebufferRenderbuffer(o.FRAMEBUFFER,yt,o.RENDERBUFFER,mt)}}a.bindFramebuffer(o.FRAMEBUFFER,null)}function Nt(O,C,it){const gt=s.get(O);C!==void 0&&_t(gt.__webglFramebuffer,O,O.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),it!==void 0&&kt(O)}function Rt(O){const C=O.texture,it=s.get(O),gt=s.get(C);O.addEventListener("dispose",P);const yt=O.textures,mt=O.isWebGLCubeRenderTarget===!0,jt=yt.length>1;if(jt||(gt.__webglTexture===void 0&&(gt.__webglTexture=o.createTexture()),gt.__version=C.version,d.memory.textures++),mt){it.__webglFramebuffer=[];for(let Lt=0;Lt<6;Lt++)if(C.mipmaps&&C.mipmaps.length>0){it.__webglFramebuffer[Lt]=[];for(let Wt=0;Wt<C.mipmaps.length;Wt++)it.__webglFramebuffer[Lt][Wt]=o.createFramebuffer()}else it.__webglFramebuffer[Lt]=o.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){it.__webglFramebuffer=[];for(let Lt=0;Lt<C.mipmaps.length;Lt++)it.__webglFramebuffer[Lt]=o.createFramebuffer()}else it.__webglFramebuffer=o.createFramebuffer();if(jt)for(let Lt=0,Wt=yt.length;Lt<Wt;Lt++){const $t=s.get(yt[Lt]);$t.__webglTexture===void 0&&($t.__webglTexture=o.createTexture(),d.memory.textures++)}if(O.samples>0&&Qt(O)===!1){it.__webglMultisampledFramebuffer=o.createFramebuffer(),it.__webglColorRenderbuffer=[],a.bindFramebuffer(o.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let Lt=0;Lt<yt.length;Lt++){const Wt=yt[Lt];it.__webglColorRenderbuffer[Lt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,it.__webglColorRenderbuffer[Lt]);const $t=f.convert(Wt.format,Wt.colorSpace),Mt=f.convert(Wt.type),Vt=L(Wt.internalFormat,$t,Mt,Wt.colorSpace,O.isXRRenderTarget===!0),te=oe(O);o.renderbufferStorageMultisample(o.RENDERBUFFER,te,Vt,O.width,O.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Lt,o.RENDERBUFFER,it.__webglColorRenderbuffer[Lt])}o.bindRenderbuffer(o.RENDERBUFFER,null),O.depthBuffer&&(it.__webglDepthRenderbuffer=o.createRenderbuffer(),dt(it.__webglDepthRenderbuffer,O,!0)),a.bindFramebuffer(o.FRAMEBUFFER,null)}}if(mt){a.bindTexture(o.TEXTURE_CUBE_MAP,gt.__webglTexture),ae(o.TEXTURE_CUBE_MAP,C);for(let Lt=0;Lt<6;Lt++)if(C.mipmaps&&C.mipmaps.length>0)for(let Wt=0;Wt<C.mipmaps.length;Wt++)_t(it.__webglFramebuffer[Lt][Wt],O,C,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Wt);else _t(it.__webglFramebuffer[Lt],O,C,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0);S(C)&&y(o.TEXTURE_CUBE_MAP),a.unbindTexture()}else if(jt){for(let Lt=0,Wt=yt.length;Lt<Wt;Lt++){const $t=yt[Lt],Mt=s.get($t);a.bindTexture(o.TEXTURE_2D,Mt.__webglTexture),ae(o.TEXTURE_2D,$t),_t(it.__webglFramebuffer,O,$t,o.COLOR_ATTACHMENT0+Lt,o.TEXTURE_2D,0),S($t)&&y(o.TEXTURE_2D)}a.unbindTexture()}else{let Lt=o.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Lt=O.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),a.bindTexture(Lt,gt.__webglTexture),ae(Lt,C),C.mipmaps&&C.mipmaps.length>0)for(let Wt=0;Wt<C.mipmaps.length;Wt++)_t(it.__webglFramebuffer[Wt],O,C,o.COLOR_ATTACHMENT0,Lt,Wt);else _t(it.__webglFramebuffer,O,C,o.COLOR_ATTACHMENT0,Lt,0);S(C)&&y(Lt),a.unbindTexture()}O.depthBuffer&&kt(O)}function zt(O){const C=O.textures;for(let it=0,gt=C.length;it<gt;it++){const yt=C[it];if(S(yt)){const mt=U(O),jt=s.get(yt).__webglTexture;a.bindTexture(mt,jt),y(mt),a.unbindTexture()}}}const se=[],V=[];function hn(O){if(O.samples>0){if(Qt(O)===!1){const C=O.textures,it=O.width,gt=O.height;let yt=o.COLOR_BUFFER_BIT;const mt=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,jt=s.get(O),Lt=C.length>1;if(Lt)for(let $t=0;$t<C.length;$t++)a.bindFramebuffer(o.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+$t,o.RENDERBUFFER,null),a.bindFramebuffer(o.FRAMEBUFFER,jt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+$t,o.TEXTURE_2D,null,0);a.bindFramebuffer(o.READ_FRAMEBUFFER,jt.__webglMultisampledFramebuffer);const Wt=O.texture.mipmaps;Wt&&Wt.length>0?a.bindFramebuffer(o.DRAW_FRAMEBUFFER,jt.__webglFramebuffer[0]):a.bindFramebuffer(o.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let $t=0;$t<C.length;$t++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(yt|=o.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(yt|=o.STENCIL_BUFFER_BIT)),Lt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,jt.__webglColorRenderbuffer[$t]);const Mt=s.get(C[$t]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Mt,0)}o.blitFramebuffer(0,0,it,gt,0,0,it,gt,yt,o.NEAREST),m===!0&&(se.length=0,V.length=0,se.push(o.COLOR_ATTACHMENT0+$t),O.depthBuffer&&O.resolveDepthBuffer===!1&&(se.push(mt),V.push(mt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,V)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,se))}if(a.bindFramebuffer(o.READ_FRAMEBUFFER,null),a.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Lt)for(let $t=0;$t<C.length;$t++){a.bindFramebuffer(o.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+$t,o.RENDERBUFFER,jt.__webglColorRenderbuffer[$t]);const Mt=s.get(C[$t]).__webglTexture;a.bindFramebuffer(o.FRAMEBUFFER,jt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+$t,o.TEXTURE_2D,Mt,0)}a.bindFramebuffer(o.DRAW_FRAMEBUFFER,jt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&m){const C=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[C])}}}function oe(O){return Math.min(c.maxSamples,O.samples)}function Qt(O){const C=s.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Ct(O){const C=d.render.frame;v.get(O)!==C&&(v.set(O,C),O.update())}function xe(O,C){const it=O.colorSpace,gt=O.format,yt=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||it!==ao&&it!==or&&(De.getTransfer(it)===Ge?(gt!==Li||yt!==Qi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",it)),C}function qt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(g.width=O.naturalWidth||O.width,g.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(g.width=O.displayWidth,g.height=O.displayHeight):(g.width=O.width,g.height=O.height),g}this.allocateTextureUnit=rt,this.resetTextureUnits=ot,this.setTexture2D=ut,this.setTexture2DArray=j,this.setTexture3D=st,this.setTextureCube=J,this.rebindTextures=Nt,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=zt,this.updateMultisampleRenderTarget=hn,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=Qt}function fC(o,e){function a(s,c=or){let f;const d=De.getTransfer(c);if(s===Qi)return o.UNSIGNED_BYTE;if(s===Op)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Pp)return o.UNSIGNED_SHORT_5_5_5_1;if(s===Ax)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===bx)return o.BYTE;if(s===Tx)return o.SHORT;if(s===dl)return o.UNSIGNED_SHORT;if(s===Lp)return o.INT;if(s===Zr)return o.UNSIGNED_INT;if(s===ba)return o.FLOAT;if(s===_l)return o.HALF_FLOAT;if(s===Rx)return o.ALPHA;if(s===Cx)return o.RGB;if(s===Li)return o.RGBA;if(s===pl)return o.DEPTH_COMPONENT;if(s===ml)return o.DEPTH_STENCIL;if(s===wx)return o.RED;if(s===Ip)return o.RED_INTEGER;if(s===Nx)return o.RG;if(s===zp)return o.RG_INTEGER;if(s===Bp)return o.RGBA_INTEGER;if(s===hu||s===pu||s===mu||s===gu)if(d===Ge)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===hu)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===pu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===mu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===gu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===hu)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===pu)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===mu)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===gu)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===np||s===ip||s===ap||s===rp)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===np)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===ip)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===ap)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===rp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===sp||s===op||s===lp)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(s===sp||s===op)return d===Ge?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===lp)return d===Ge?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===cp||s===up||s===fp||s===dp||s===hp||s===pp||s===mp||s===gp||s===_p||s===vp||s===xp||s===yp||s===Sp||s===Mp)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(s===cp)return d===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===up)return d===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===fp)return d===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===dp)return d===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===hp)return d===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===pp)return d===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===mp)return d===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===gp)return d===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===_p)return d===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===vp)return d===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===xp)return d===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===yp)return d===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Sp)return d===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Mp)return d===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===_u||s===Ep||s===bp)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(s===_u)return d===Ge?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Ep)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===bp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Dx||s===Tp||s===Ap||s===Rp)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(s===_u)return f.COMPRESSED_RED_RGTC1_EXT;if(s===Tp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Ap)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Rp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===hl?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:a}}const dC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hC=`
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

}`;class pC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,a,s){if(this.texture===null){const c=new $n,f=e.properties.get(c);f.__webglTexture=a.texture,(a.depthNear!==s.depthNear||a.depthFar!==s.depthFar)&&(this.depthNear=a.depthNear,this.depthFar=a.depthFar),this.texture=c}}getMesh(e){if(this.texture!==null&&this.mesh===null){const a=e.cameras[0].viewport,s=new fr({vertexShader:dC,fragmentShader:hC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:a.z},depthHeight:{value:a.w}}});this.mesh=new Oi(new wu(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class mC extends so{constructor(e,a){super();const s=this;let c=null,f=1,d=null,h="local-floor",m=1,g=null,v=null,p=null,x=null,M=null,E=null;const A=new pC,S=a.getContextAttributes();let y=null,U=null;const L=[],b=[],k=new Le;let B=null;const P=new ui;P.viewport=new an;const H=new ui;H.viewport=new an;const R=[P,H],w=new Ib;let F=null,ot=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let Z=L[D];return Z===void 0&&(Z=new Lh,L[D]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(D){let Z=L[D];return Z===void 0&&(Z=new Lh,L[D]=Z),Z.getGripSpace()},this.getHand=function(D){let Z=L[D];return Z===void 0&&(Z=new Lh,L[D]=Z),Z.getHandSpace()};function rt(D){const Z=b.indexOf(D.inputSource);if(Z===-1)return;const _t=L[Z];_t!==void 0&&(_t.update(D.inputSource,D.frame,g||d),_t.dispatchEvent({type:D.type,data:D.inputSource}))}function Q(){c.removeEventListener("select",rt),c.removeEventListener("selectstart",rt),c.removeEventListener("selectend",rt),c.removeEventListener("squeeze",rt),c.removeEventListener("squeezestart",rt),c.removeEventListener("squeezeend",rt),c.removeEventListener("end",Q),c.removeEventListener("inputsourceschange",ut);for(let D=0;D<L.length;D++){const Z=b[D];Z!==null&&(b[D]=null,L[D].disconnect(Z))}F=null,ot=null,A.reset(),e.setRenderTarget(y),M=null,x=null,p=null,c=null,U=null,be.stop(),s.isPresenting=!1,e.setPixelRatio(B),e.setSize(k.width,k.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){f=D,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){h=D,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||d},this.setReferenceSpace=function(D){g=D},this.getBaseLayer=function(){return x!==null?x:M},this.getBinding=function(){return p},this.getFrame=function(){return E},this.getSession=function(){return c},this.setSession=async function(D){if(c=D,c!==null){if(y=e.getRenderTarget(),c.addEventListener("select",rt),c.addEventListener("selectstart",rt),c.addEventListener("selectend",rt),c.addEventListener("squeeze",rt),c.addEventListener("squeezestart",rt),c.addEventListener("squeezeend",rt),c.addEventListener("end",Q),c.addEventListener("inputsourceschange",ut),S.xrCompatible!==!0&&await a.makeXRCompatible(),B=e.getPixelRatio(),e.getSize(k),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,dt=null,bt=null;S.depth&&(bt=S.stencil?a.DEPTH24_STENCIL8:a.DEPTH_COMPONENT24,_t=S.stencil?ml:pl,dt=S.stencil?hl:Zr);const kt={colorFormat:a.RGBA8,depthFormat:bt,scaleFactor:f};p=new XRWebGLBinding(c,a),x=p.createProjectionLayer(kt),c.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),U=new Kr(x.textureWidth,x.textureHeight,{format:Li,type:Qi,depthTexture:new Yx(x.textureWidth,x.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}else{const _t={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(c,a,_t),c.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),U=new Kr(M.framebufferWidth,M.framebufferHeight,{format:Li,type:Qi,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}U.isXRRenderTarget=!0,this.setFoveation(m),g=null,d=await c.requestReferenceSpace(h),be.setContext(c),be.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(c!==null)return c.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function ut(D){for(let Z=0;Z<D.removed.length;Z++){const _t=D.removed[Z],dt=b.indexOf(_t);dt>=0&&(b[dt]=null,L[dt].disconnect(_t))}for(let Z=0;Z<D.added.length;Z++){const _t=D.added[Z];let dt=b.indexOf(_t);if(dt===-1){for(let kt=0;kt<L.length;kt++)if(kt>=b.length){b.push(_t),dt=kt;break}else if(b[kt]===null){b[kt]=_t,dt=kt;break}if(dt===-1)break}const bt=L[dt];bt&&bt.connect(_t)}}const j=new nt,st=new nt;function J(D,Z,_t){j.setFromMatrixPosition(Z.matrixWorld),st.setFromMatrixPosition(_t.matrixWorld);const dt=j.distanceTo(st),bt=Z.projectionMatrix.elements,kt=_t.projectionMatrix.elements,Nt=bt[14]/(bt[10]-1),Rt=bt[14]/(bt[10]+1),zt=(bt[9]+1)/bt[5],se=(bt[9]-1)/bt[5],V=(bt[8]-1)/bt[0],hn=(kt[8]+1)/kt[0],oe=Nt*V,Qt=Nt*hn,Ct=dt/(-V+hn),xe=Ct*-V;if(Z.matrixWorld.decompose(D.position,D.quaternion,D.scale),D.translateX(xe),D.translateZ(Ct),D.matrixWorld.compose(D.position,D.quaternion,D.scale),D.matrixWorldInverse.copy(D.matrixWorld).invert(),bt[10]===-1)D.projectionMatrix.copy(Z.projectionMatrix),D.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const qt=Nt+Ct,O=Rt+Ct,C=oe-xe,it=Qt+(dt-xe),gt=zt*Rt/O*qt,yt=se*Rt/O*qt;D.projectionMatrix.makePerspective(C,it,gt,yt,qt,O),D.projectionMatrixInverse.copy(D.projectionMatrix).invert()}}function xt(D,Z){Z===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(Z.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(c===null)return;let Z=D.near,_t=D.far;A.texture!==null&&(A.depthNear>0&&(Z=A.depthNear),A.depthFar>0&&(_t=A.depthFar)),w.near=H.near=P.near=Z,w.far=H.far=P.far=_t,(F!==w.near||ot!==w.far)&&(c.updateRenderState({depthNear:w.near,depthFar:w.far}),F=w.near,ot=w.far),P.layers.mask=D.layers.mask|2,H.layers.mask=D.layers.mask|4,w.layers.mask=P.layers.mask|H.layers.mask;const dt=D.parent,bt=w.cameras;xt(w,dt);for(let kt=0;kt<bt.length;kt++)xt(bt[kt],dt);bt.length===2?J(w,P,H):w.projectionMatrix.copy(P.projectionMatrix),St(D,w,dt)};function St(D,Z,_t){_t===null?D.matrix.copy(Z.matrixWorld):(D.matrix.copy(_t.matrixWorld),D.matrix.invert(),D.matrix.multiply(Z.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(Z.projectionMatrix),D.projectionMatrixInverse.copy(Z.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=Cp*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(x===null&&M===null))return m},this.setFoveation=function(D){m=D,x!==null&&(x.fixedFoveation=D),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=D)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(w)};let Ft=null;function ae(D,Z){if(v=Z.getViewerPose(g||d),E=Z,v!==null){const _t=v.views;M!==null&&(e.setRenderTargetFramebuffer(U,M.framebuffer),e.setRenderTarget(U));let dt=!1;_t.length!==w.cameras.length&&(w.cameras.length=0,dt=!0);for(let Nt=0;Nt<_t.length;Nt++){const Rt=_t[Nt];let zt=null;if(M!==null)zt=M.getViewport(Rt);else{const V=p.getViewSubImage(x,Rt);zt=V.viewport,Nt===0&&(e.setRenderTargetTextures(U,V.colorTexture,V.depthStencilTexture),e.setRenderTarget(U))}let se=R[Nt];se===void 0&&(se=new ui,se.layers.enable(Nt),se.viewport=new an,R[Nt]=se),se.matrix.fromArray(Rt.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(Rt.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(zt.x,zt.y,zt.width,zt.height),Nt===0&&(w.matrix.copy(se.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),dt===!0&&w.cameras.push(se)}const bt=c.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&c.depthUsage=="gpu-optimized"&&p){const Nt=p.getDepthInformation(_t[0]);Nt&&Nt.isValid&&Nt.texture&&A.init(e,Nt,c.renderState)}}for(let _t=0;_t<L.length;_t++){const dt=b[_t],bt=L[_t];dt!==null&&bt!==void 0&&bt.update(dt,Z,g||d)}Ft&&Ft(D,Z),Z.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:Z}),E=null}const be=new ty;be.setAnimationLoop(ae),this.setAnimationLoop=function(D){Ft=D},this.dispose=function(){}}}const Vr=new Ji,gC=new tn;function _C(o,e){function a(S,y){S.matrixAutoUpdate===!0&&S.updateMatrix(),y.value.copy(S.matrix)}function s(S,y){y.color.getRGB(S.fogColor.value,Vx(o)),y.isFog?(S.fogNear.value=y.near,S.fogFar.value=y.far):y.isFogExp2&&(S.fogDensity.value=y.density)}function c(S,y,U,L,b){y.isMeshBasicMaterial||y.isMeshLambertMaterial?f(S,y):y.isMeshToonMaterial?(f(S,y),p(S,y)):y.isMeshPhongMaterial?(f(S,y),v(S,y)):y.isMeshStandardMaterial?(f(S,y),x(S,y),y.isMeshPhysicalMaterial&&M(S,y,b)):y.isMeshMatcapMaterial?(f(S,y),E(S,y)):y.isMeshDepthMaterial?f(S,y):y.isMeshDistanceMaterial?(f(S,y),A(S,y)):y.isMeshNormalMaterial?f(S,y):y.isLineBasicMaterial?(d(S,y),y.isLineDashedMaterial&&h(S,y)):y.isPointsMaterial?m(S,y,U,L):y.isSpriteMaterial?g(S,y):y.isShadowMaterial?(S.color.value.copy(y.color),S.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function f(S,y){S.opacity.value=y.opacity,y.color&&S.diffuse.value.copy(y.color),y.emissive&&S.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(S.map.value=y.map,a(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,a(y.alphaMap,S.alphaMapTransform)),y.bumpMap&&(S.bumpMap.value=y.bumpMap,a(y.bumpMap,S.bumpMapTransform),S.bumpScale.value=y.bumpScale,y.side===Jn&&(S.bumpScale.value*=-1)),y.normalMap&&(S.normalMap.value=y.normalMap,a(y.normalMap,S.normalMapTransform),S.normalScale.value.copy(y.normalScale),y.side===Jn&&S.normalScale.value.negate()),y.displacementMap&&(S.displacementMap.value=y.displacementMap,a(y.displacementMap,S.displacementMapTransform),S.displacementScale.value=y.displacementScale,S.displacementBias.value=y.displacementBias),y.emissiveMap&&(S.emissiveMap.value=y.emissiveMap,a(y.emissiveMap,S.emissiveMapTransform)),y.specularMap&&(S.specularMap.value=y.specularMap,a(y.specularMap,S.specularMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest);const U=e.get(y),L=U.envMap,b=U.envMapRotation;L&&(S.envMap.value=L,Vr.copy(b),Vr.x*=-1,Vr.y*=-1,Vr.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Vr.y*=-1,Vr.z*=-1),S.envMapRotation.value.setFromMatrix4(gC.makeRotationFromEuler(Vr)),S.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=y.reflectivity,S.ior.value=y.ior,S.refractionRatio.value=y.refractionRatio),y.lightMap&&(S.lightMap.value=y.lightMap,S.lightMapIntensity.value=y.lightMapIntensity,a(y.lightMap,S.lightMapTransform)),y.aoMap&&(S.aoMap.value=y.aoMap,S.aoMapIntensity.value=y.aoMapIntensity,a(y.aoMap,S.aoMapTransform))}function d(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,y.map&&(S.map.value=y.map,a(y.map,S.mapTransform))}function h(S,y){S.dashSize.value=y.dashSize,S.totalSize.value=y.dashSize+y.gapSize,S.scale.value=y.scale}function m(S,y,U,L){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.size.value=y.size*U,S.scale.value=L*.5,y.map&&(S.map.value=y.map,a(y.map,S.uvTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,a(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function g(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.rotation.value=y.rotation,y.map&&(S.map.value=y.map,a(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,a(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function v(S,y){S.specular.value.copy(y.specular),S.shininess.value=Math.max(y.shininess,1e-4)}function p(S,y){y.gradientMap&&(S.gradientMap.value=y.gradientMap)}function x(S,y){S.metalness.value=y.metalness,y.metalnessMap&&(S.metalnessMap.value=y.metalnessMap,a(y.metalnessMap,S.metalnessMapTransform)),S.roughness.value=y.roughness,y.roughnessMap&&(S.roughnessMap.value=y.roughnessMap,a(y.roughnessMap,S.roughnessMapTransform)),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)}function M(S,y,U){S.ior.value=y.ior,y.sheen>0&&(S.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),S.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(S.sheenColorMap.value=y.sheenColorMap,a(y.sheenColorMap,S.sheenColorMapTransform)),y.sheenRoughnessMap&&(S.sheenRoughnessMap.value=y.sheenRoughnessMap,a(y.sheenRoughnessMap,S.sheenRoughnessMapTransform))),y.clearcoat>0&&(S.clearcoat.value=y.clearcoat,S.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(S.clearcoatMap.value=y.clearcoatMap,a(y.clearcoatMap,S.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,a(y.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(S.clearcoatNormalMap.value=y.clearcoatNormalMap,a(y.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Jn&&S.clearcoatNormalScale.value.negate())),y.dispersion>0&&(S.dispersion.value=y.dispersion),y.iridescence>0&&(S.iridescence.value=y.iridescence,S.iridescenceIOR.value=y.iridescenceIOR,S.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(S.iridescenceMap.value=y.iridescenceMap,a(y.iridescenceMap,S.iridescenceMapTransform)),y.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=y.iridescenceThicknessMap,a(y.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),y.transmission>0&&(S.transmission.value=y.transmission,S.transmissionSamplerMap.value=U.texture,S.transmissionSamplerSize.value.set(U.width,U.height),y.transmissionMap&&(S.transmissionMap.value=y.transmissionMap,a(y.transmissionMap,S.transmissionMapTransform)),S.thickness.value=y.thickness,y.thicknessMap&&(S.thicknessMap.value=y.thicknessMap,a(y.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=y.attenuationDistance,S.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(S.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(S.anisotropyMap.value=y.anisotropyMap,a(y.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=y.specularIntensity,S.specularColor.value.copy(y.specularColor),y.specularColorMap&&(S.specularColorMap.value=y.specularColorMap,a(y.specularColorMap,S.specularColorMapTransform)),y.specularIntensityMap&&(S.specularIntensityMap.value=y.specularIntensityMap,a(y.specularIntensityMap,S.specularIntensityMapTransform))}function E(S,y){y.matcap&&(S.matcap.value=y.matcap)}function A(S,y){const U=e.get(y).light;S.referencePosition.value.setFromMatrixPosition(U.matrixWorld),S.nearDistance.value=U.shadow.camera.near,S.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:c}}function vC(o,e,a,s){let c={},f={},d=[];const h=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function m(U,L){const b=L.program;s.uniformBlockBinding(U,b)}function g(U,L){let b=c[U.id];b===void 0&&(E(U),b=v(U),c[U.id]=b,U.addEventListener("dispose",S));const k=L.program;s.updateUBOMapping(U,k);const B=e.render.frame;f[U.id]!==B&&(x(U),f[U.id]=B)}function v(U){const L=p();U.__bindingPointIndex=L;const b=o.createBuffer(),k=U.__size,B=U.usage;return o.bindBuffer(o.UNIFORM_BUFFER,b),o.bufferData(o.UNIFORM_BUFFER,k,B),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,L,b),b}function p(){for(let U=0;U<h;U++)if(d.indexOf(U)===-1)return d.push(U),U;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(U){const L=c[U.id],b=U.uniforms,k=U.__cache;o.bindBuffer(o.UNIFORM_BUFFER,L);for(let B=0,P=b.length;B<P;B++){const H=Array.isArray(b[B])?b[B]:[b[B]];for(let R=0,w=H.length;R<w;R++){const F=H[R];if(M(F,B,R,k)===!0){const ot=F.__offset,rt=Array.isArray(F.value)?F.value:[F.value];let Q=0;for(let ut=0;ut<rt.length;ut++){const j=rt[ut],st=A(j);typeof j=="number"||typeof j=="boolean"?(F.__data[0]=j,o.bufferSubData(o.UNIFORM_BUFFER,ot+Q,F.__data)):j.isMatrix3?(F.__data[0]=j.elements[0],F.__data[1]=j.elements[1],F.__data[2]=j.elements[2],F.__data[3]=0,F.__data[4]=j.elements[3],F.__data[5]=j.elements[4],F.__data[6]=j.elements[5],F.__data[7]=0,F.__data[8]=j.elements[6],F.__data[9]=j.elements[7],F.__data[10]=j.elements[8],F.__data[11]=0):(j.toArray(F.__data,Q),Q+=st.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,ot,F.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(U,L,b,k){const B=U.value,P=L+"_"+b;if(k[P]===void 0)return typeof B=="number"||typeof B=="boolean"?k[P]=B:k[P]=B.clone(),!0;{const H=k[P];if(typeof B=="number"||typeof B=="boolean"){if(H!==B)return k[P]=B,!0}else if(H.equals(B)===!1)return H.copy(B),!0}return!1}function E(U){const L=U.uniforms;let b=0;const k=16;for(let P=0,H=L.length;P<H;P++){const R=Array.isArray(L[P])?L[P]:[L[P]];for(let w=0,F=R.length;w<F;w++){const ot=R[w],rt=Array.isArray(ot.value)?ot.value:[ot.value];for(let Q=0,ut=rt.length;Q<ut;Q++){const j=rt[Q],st=A(j),J=b%k,xt=J%st.boundary,St=J+xt;b+=xt,St!==0&&k-St<st.storage&&(b+=k-St),ot.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),ot.__offset=b,b+=st.storage}}}const B=b%k;return B>0&&(b+=k-B),U.__size=b,U.__cache={},this}function A(U){const L={boundary:0,storage:0};return typeof U=="number"||typeof U=="boolean"?(L.boundary=4,L.storage=4):U.isVector2?(L.boundary=8,L.storage=8):U.isVector3||U.isColor?(L.boundary=16,L.storage=12):U.isVector4?(L.boundary=16,L.storage=16):U.isMatrix3?(L.boundary=48,L.storage=48):U.isMatrix4?(L.boundary=64,L.storage=64):U.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",U),L}function S(U){const L=U.target;L.removeEventListener("dispose",S);const b=d.indexOf(L.__bindingPointIndex);d.splice(b,1),o.deleteBuffer(c[L.id]),delete c[L.id],delete f[L.id]}function y(){for(const U in c)o.deleteBuffer(c[U]);d=[],c={},f={}}return{bind:m,update:g,dispose:y}}class ry{constructor(e={}){const{canvas:a=tb(),context:s=null,depth:c=!0,stencil:f=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:g=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=d;const E=new Uint32Array(4),A=new Int32Array(4);let S=null,y=null;const U=[],L=[];this.domElement=a,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let k=!1;this._outputColorSpace=Si;let B=0,P=0,H=null,R=-1,w=null;const F=new an,ot=new an;let rt=null;const Q=new Ee(0);let ut=0,j=a.width,st=a.height,J=1,xt=null,St=null;const Ft=new an(0,0,j,st),ae=new an(0,0,j,st);let be=!1;const D=new Hp;let Z=!1,_t=!1;const dt=new tn,bt=new tn,kt=new nt,Nt=new an,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let zt=!1;function se(){return H===null?J:1}let V=s;function hn(N,K){return a.getContext(N,K)}try{const N={alpha:!0,depth:c,stencil:f,antialias:h,premultipliedAlpha:m,preserveDrawingBuffer:g,powerPreference:v,failIfMajorPerformanceCaveat:p};if("setAttribute"in a&&a.setAttribute("data-engine",`three.js r${Up}`),a.addEventListener("webglcontextlost",vt,!1),a.addEventListener("webglcontextrestored",Ot,!1),a.addEventListener("webglcontextcreationerror",It,!1),V===null){const K="webgl2";if(V=hn(K,N),V===null)throw hn(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let oe,Qt,Ct,xe,qt,O,C,it,gt,yt,mt,jt,Lt,Wt,$t,Mt,Vt,te,ne,Gt,me,ce,Fe,X;function Pt(){oe=new w2(V),oe.init(),ce=new fC(V,oe),Qt=new M2(V,oe,e,ce),Ct=new cC(V,oe),Qt.reverseDepthBuffer&&x&&Ct.buffers.depth.setReversed(!0),xe=new U2(V),qt=new KR,O=new uC(V,oe,Ct,qt,Qt,ce,xe),C=new b2(b),it=new C2(b),gt=new Bb(V),Fe=new y2(V,gt),yt=new N2(V,gt,xe,Fe),mt=new O2(V,yt,gt,xe),ne=new L2(V,Qt,O),Mt=new E2(qt),jt=new ZR(b,C,it,oe,Qt,Fe,Mt),Lt=new _C(b,qt),Wt=new JR,$t=new aC(oe),te=new x2(b,C,it,Ct,mt,M,m),Vt=new oC(b,mt,Qt),X=new vC(V,xe,Qt,Ct),Gt=new S2(V,oe,xe),me=new D2(V,oe,xe),xe.programs=jt.programs,b.capabilities=Qt,b.extensions=oe,b.properties=qt,b.renderLists=Wt,b.shadowMap=Vt,b.state=Ct,b.info=xe}Pt();const ft=new mC(b,V);this.xr=ft,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const N=oe.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){const N=oe.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(N){N!==void 0&&(J=N,this.setSize(j,st,!1))},this.getSize=function(N){return N.set(j,st)},this.setSize=function(N,K,lt=!0){if(ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=N,st=K,a.width=Math.floor(N*J),a.height=Math.floor(K*J),lt===!0&&(a.style.width=N+"px",a.style.height=K+"px"),this.setViewport(0,0,N,K)},this.getDrawingBufferSize=function(N){return N.set(j*J,st*J).floor()},this.setDrawingBufferSize=function(N,K,lt){j=N,st=K,J=lt,a.width=Math.floor(N*lt),a.height=Math.floor(K*lt),this.setViewport(0,0,N,K)},this.getCurrentViewport=function(N){return N.copy(F)},this.getViewport=function(N){return N.copy(Ft)},this.setViewport=function(N,K,lt,ct){N.isVector4?Ft.set(N.x,N.y,N.z,N.w):Ft.set(N,K,lt,ct),Ct.viewport(F.copy(Ft).multiplyScalar(J).round())},this.getScissor=function(N){return N.copy(ae)},this.setScissor=function(N,K,lt,ct){N.isVector4?ae.set(N.x,N.y,N.z,N.w):ae.set(N,K,lt,ct),Ct.scissor(ot.copy(ae).multiplyScalar(J).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(N){Ct.setScissorTest(be=N)},this.setOpaqueSort=function(N){xt=N},this.setTransparentSort=function(N){St=N},this.getClearColor=function(N){return N.copy(te.getClearColor())},this.setClearColor=function(){te.setClearColor(...arguments)},this.getClearAlpha=function(){return te.getClearAlpha()},this.setClearAlpha=function(){te.setClearAlpha(...arguments)},this.clear=function(N=!0,K=!0,lt=!0){let ct=0;if(N){let $=!1;if(H!==null){const Et=H.texture.format;$=Et===Bp||Et===zp||Et===Ip}if($){const Et=H.texture.type,At=Et===Qi||Et===Zr||Et===dl||Et===hl||Et===Op||Et===Pp,Tt=te.getClearColor(),Dt=te.getClearAlpha(),Jt=Tt.r,ie=Tt.g,Kt=Tt.b;At?(E[0]=Jt,E[1]=ie,E[2]=Kt,E[3]=Dt,V.clearBufferuiv(V.COLOR,0,E)):(A[0]=Jt,A[1]=ie,A[2]=Kt,A[3]=Dt,V.clearBufferiv(V.COLOR,0,A))}else ct|=V.COLOR_BUFFER_BIT}K&&(ct|=V.DEPTH_BUFFER_BIT),lt&&(ct|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){a.removeEventListener("webglcontextlost",vt,!1),a.removeEventListener("webglcontextrestored",Ot,!1),a.removeEventListener("webglcontextcreationerror",It,!1),te.dispose(),Wt.dispose(),$t.dispose(),qt.dispose(),C.dispose(),it.dispose(),mt.dispose(),Fe.dispose(),X.dispose(),jt.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",Pn),ft.removeEventListener("sessionend",Sl),$i.stop()};function vt(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),k=!0}function Ot(){console.log("THREE.WebGLRenderer: Context Restored."),k=!1;const N=xe.autoReset,K=Vt.enabled,lt=Vt.autoUpdate,ct=Vt.needsUpdate,$=Vt.type;Pt(),xe.autoReset=N,Vt.enabled=K,Vt.autoUpdate=lt,Vt.needsUpdate=ct,Vt.type=$}function It(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function le(N){const K=N.target;K.removeEventListener("dispose",le),Ke(K)}function Ke(N){vn(N),qt.remove(N)}function vn(N){const K=qt.get(N).programs;K!==void 0&&(K.forEach(function(lt){jt.releaseProgram(lt)}),N.isShaderMaterial&&jt.releaseShaderCache(N))}this.renderBufferDirect=function(N,K,lt,ct,$,Et){K===null&&(K=Rt);const At=$.isMesh&&$.matrixWorld.determinant()<0,Tt=Uu(N,K,lt,ct,$);Ct.setMaterial(ct,At);let Dt=lt.index,Jt=1;if(ct.wireframe===!0){if(Dt=yt.getWireframeAttribute(lt),Dt===void 0)return;Jt=2}const ie=lt.drawRange,Kt=lt.attributes.position;let Ae=ie.start*Jt,we=(ie.start+ie.count)*Jt;Et!==null&&(Ae=Math.max(Ae,Et.start*Jt),we=Math.min(we,(Et.start+Et.count)*Jt)),Dt!==null?(Ae=Math.max(Ae,0),we=Math.min(we,Dt.count)):Kt!=null&&(Ae=Math.max(Ae,0),we=Math.min(we,Kt.count));const je=we-Ae;if(je<0||je===1/0)return;Fe.setup($,ct,Tt,lt,Dt);let Ve,ge=Gt;if(Dt!==null&&(Ve=gt.get(Dt),ge=me,ge.setIndex(Ve)),$.isMesh)ct.wireframe===!0?(Ct.setLineWidth(ct.wireframeLinewidth*se()),ge.setMode(V.LINES)):ge.setMode(V.TRIANGLES);else if($.isLine){let Yt=ct.linewidth;Yt===void 0&&(Yt=1),Ct.setLineWidth(Yt*se()),$.isLineSegments?ge.setMode(V.LINES):$.isLineLoop?ge.setMode(V.LINE_LOOP):ge.setMode(V.LINE_STRIP)}else $.isPoints?ge.setMode(V.POINTS):$.isSprite&&ge.setMode(V.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)vu("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ge.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(oe.get("WEBGL_multi_draw"))ge.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const Yt=$._multiDrawStarts,Qe=$._multiDrawCounts,ye=$._multiDrawCount,yn=Dt?gt.get(Dt).bytesPerElement:1,Ze=qt.get(ct).currentProgram.getUniforms();for(let In=0;In<ye;In++)Ze.setValue(V,"_gl_DrawID",In),ge.render(Yt[In]/yn,Qe[In])}else if($.isInstancedMesh)ge.renderInstances(Ae,je,$.count);else if(lt.isInstancedBufferGeometry){const Yt=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,Qe=Math.min(lt.instanceCount,Yt);ge.renderInstances(Ae,je,Qe)}else ge.render(Ae,je)};function Te(N,K,lt){N.transparent===!0&&N.side===Ea&&N.forceSinglePass===!1?(N.side=Jn,N.needsUpdate=!0,ea(N,K,lt),N.side=ur,N.needsUpdate=!0,ea(N,K,lt),N.side=Ea):ea(N,K,lt)}this.compile=function(N,K,lt=null){lt===null&&(lt=N),y=$t.get(lt),y.init(K),L.push(y),lt.traverseVisible(function($){$.isLight&&$.layers.test(K.layers)&&(y.pushLight($),$.castShadow&&y.pushShadow($))}),N!==lt&&N.traverseVisible(function($){$.isLight&&$.layers.test(K.layers)&&(y.pushLight($),$.castShadow&&y.pushShadow($))}),y.setupLights();const ct=new Set;return N.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const Et=$.material;if(Et)if(Array.isArray(Et))for(let At=0;At<Et.length;At++){const Tt=Et[At];Te(Tt,lt,$),ct.add(Tt)}else Te(Et,lt,$),ct.add(Et)}),y=L.pop(),ct},this.compileAsync=function(N,K,lt=null){const ct=this.compile(N,K,lt);return new Promise($=>{function Et(){if(ct.forEach(function(At){qt.get(At).currentProgram.isReady()&&ct.delete(At)}),ct.size===0){$(N);return}setTimeout(Et,10)}oe.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let We=null;function xn(N){We&&We(N)}function Pn(){$i.stop()}function Sl(){$i.start()}const $i=new ty;$i.setAnimationLoop(xn),typeof self<"u"&&$i.setContext(self),this.setAnimationLoop=function(N){We=N,ft.setAnimationLoop(N),N===null?$i.stop():$i.start()},ft.addEventListener("sessionstart",Pn),ft.addEventListener("sessionend",Sl),this.render=function(N,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(K),K=ft.getCamera()),N.isScene===!0&&N.onBeforeRender(b,N,K,H),y=$t.get(N,L.length),y.init(K),L.push(y),bt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),D.setFromProjectionMatrix(bt),_t=this.localClippingEnabled,Z=Mt.init(this.clippingPlanes,_t),S=Wt.get(N,U.length),S.init(),U.push(S),ft.enabled===!0&&ft.isPresenting===!0){const Et=b.xr.getDepthSensingMesh();Et!==null&&uo(Et,K,-1/0,b.sortObjects)}uo(N,K,0,b.sortObjects),S.finish(),b.sortObjects===!0&&S.sort(xt,St),zt=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,zt&&te.addToRenderList(S,N),this.info.render.frame++,Z===!0&&Mt.beginShadows();const lt=y.state.shadowsArray;Vt.render(lt,N,K),Z===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ct=S.opaque,$=S.transmissive;if(y.setupLights(),K.isArrayCamera){const Et=K.cameras;if($.length>0)for(let At=0,Tt=Et.length;At<Tt;At++){const Dt=Et[At];mr(ct,$,N,Dt)}zt&&te.render(N);for(let At=0,Tt=Et.length;At<Tt;At++){const Dt=Et[At];pr(S,N,Dt,Dt.viewport)}}else $.length>0&&mr(ct,$,N,K),zt&&te.render(N),pr(S,N,K);H!==null&&P===0&&(O.updateMultisampleRenderTarget(H),O.updateRenderTargetMipmap(H)),N.isScene===!0&&N.onAfterRender(b,N,K),Fe.resetDefaultState(),R=-1,w=null,L.pop(),L.length>0?(y=L[L.length-1],Z===!0&&Mt.setGlobalState(b.clippingPlanes,y.state.camera)):y=null,U.pop(),U.length>0?S=U[U.length-1]:S=null};function uo(N,K,lt,ct){if(N.visible===!1)return;if(N.layers.test(K.layers)){if(N.isGroup)lt=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(K);else if(N.isLight)y.pushLight(N),N.castShadow&&y.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||D.intersectsSprite(N)){ct&&Nt.setFromMatrixPosition(N.matrixWorld).applyMatrix4(bt);const At=mt.update(N),Tt=N.material;Tt.visible&&S.push(N,At,Tt,lt,Nt.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||D.intersectsObject(N))){const At=mt.update(N),Tt=N.material;if(ct&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),Nt.copy(N.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Nt.copy(At.boundingSphere.center)),Nt.applyMatrix4(N.matrixWorld).applyMatrix4(bt)),Array.isArray(Tt)){const Dt=At.groups;for(let Jt=0,ie=Dt.length;Jt<ie;Jt++){const Kt=Dt[Jt],Ae=Tt[Kt.materialIndex];Ae&&Ae.visible&&S.push(N,At,Ae,lt,Nt.z,Kt)}}else Tt.visible&&S.push(N,At,Tt,lt,Nt.z,null)}}const Et=N.children;for(let At=0,Tt=Et.length;At<Tt;At++)uo(Et[At],K,lt,ct)}function pr(N,K,lt,ct){const $=N.opaque,Et=N.transmissive,At=N.transparent;y.setupLightsView(lt),Z===!0&&Mt.setGlobalState(b.clippingPlanes,lt),ct&&Ct.viewport(F.copy(ct)),$.length>0&&ta($,K,lt),Et.length>0&&ta(Et,K,lt),At.length>0&&ta(At,K,lt),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function mr(N,K,lt,ct){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[ct.id]===void 0&&(y.state.transmissionRenderTarget[ct.id]=new Kr(1,1,{generateMipmaps:!0,type:oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float")?_l:Qi,minFilter:Wr,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:De.workingColorSpace}));const Et=y.state.transmissionRenderTarget[ct.id],At=ct.viewport||F;Et.setSize(At.z*b.transmissionResolutionScale,At.w*b.transmissionResolutionScale);const Tt=b.getRenderTarget();b.setRenderTarget(Et),b.getClearColor(Q),ut=b.getClearAlpha(),ut<1&&b.setClearColor(16777215,.5),b.clear(),zt&&te.render(lt);const Dt=b.toneMapping;b.toneMapping=cr;const Jt=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),y.setupLightsView(ct),Z===!0&&Mt.setGlobalState(b.clippingPlanes,ct),ta(N,lt,ct),O.updateMultisampleRenderTarget(Et),O.updateRenderTargetMipmap(Et),oe.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let Kt=0,Ae=K.length;Kt<Ae;Kt++){const we=K[Kt],je=we.object,Ve=we.geometry,ge=we.material,Yt=we.group;if(ge.side===Ea&&je.layers.test(ct.layers)){const Qe=ge.side;ge.side=Jn,ge.needsUpdate=!0,Ii(je,lt,ct,Ve,ge,Yt),ge.side=Qe,ge.needsUpdate=!0,ie=!0}}ie===!0&&(O.updateMultisampleRenderTarget(Et),O.updateRenderTargetMipmap(Et))}b.setRenderTarget(Tt),b.setClearColor(Q,ut),Jt!==void 0&&(ct.viewport=Jt),b.toneMapping=Dt}function ta(N,K,lt){const ct=K.isScene===!0?K.overrideMaterial:null;for(let $=0,Et=N.length;$<Et;$++){const At=N[$],Tt=At.object,Dt=At.geometry,Jt=At.group;let ie=At.material;ie.allowOverride===!0&&ct!==null&&(ie=ct),Tt.layers.test(lt.layers)&&Ii(Tt,K,lt,Dt,ie,Jt)}}function Ii(N,K,lt,ct,$,Et){N.onBeforeRender(b,K,lt,ct,$,Et),N.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),$.onBeforeRender(b,K,lt,ct,N,Et),$.transparent===!0&&$.side===Ea&&$.forceSinglePass===!1?($.side=Jn,$.needsUpdate=!0,b.renderBufferDirect(lt,K,ct,$,N,Et),$.side=ur,$.needsUpdate=!0,b.renderBufferDirect(lt,K,ct,$,N,Et),$.side=Ea):b.renderBufferDirect(lt,K,ct,$,N,Et),N.onAfterRender(b,K,lt,ct,$,Et)}function ea(N,K,lt){K.isScene!==!0&&(K=Rt);const ct=qt.get(N),$=y.state.lights,Et=y.state.shadowsArray,At=$.state.version,Tt=jt.getParameters(N,$.state,Et,K,lt),Dt=jt.getProgramCacheKey(Tt);let Jt=ct.programs;ct.environment=N.isMeshStandardMaterial?K.environment:null,ct.fog=K.fog,ct.envMap=(N.isMeshStandardMaterial?it:C).get(N.envMap||ct.environment),ct.envMapRotation=ct.environment!==null&&N.envMap===null?K.environmentRotation:N.envMapRotation,Jt===void 0&&(N.addEventListener("dispose",le),Jt=new Map,ct.programs=Jt);let ie=Jt.get(Dt);if(ie!==void 0){if(ct.currentProgram===ie&&ct.lightsStateVersion===At)return fo(N,Tt),ie}else Tt.uniforms=jt.getUniforms(N),N.onBeforeCompile(Tt,b),ie=jt.acquireProgram(Tt,Dt),Jt.set(Dt,ie),ct.uniforms=Tt.uniforms;const Kt=ct.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Kt.clippingPlanes=Mt.uniform),fo(N,Tt),ct.needsLights=ho(N),ct.lightsStateVersion=At,ct.needsLights&&(Kt.ambientLightColor.value=$.state.ambient,Kt.lightProbe.value=$.state.probe,Kt.directionalLights.value=$.state.directional,Kt.directionalLightShadows.value=$.state.directionalShadow,Kt.spotLights.value=$.state.spot,Kt.spotLightShadows.value=$.state.spotShadow,Kt.rectAreaLights.value=$.state.rectArea,Kt.ltc_1.value=$.state.rectAreaLTC1,Kt.ltc_2.value=$.state.rectAreaLTC2,Kt.pointLights.value=$.state.point,Kt.pointLightShadows.value=$.state.pointShadow,Kt.hemisphereLights.value=$.state.hemi,Kt.directionalShadowMap.value=$.state.directionalShadowMap,Kt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Kt.spotShadowMap.value=$.state.spotShadowMap,Kt.spotLightMatrix.value=$.state.spotLightMatrix,Kt.spotLightMap.value=$.state.spotLightMap,Kt.pointShadowMap.value=$.state.pointShadowMap,Kt.pointShadowMatrix.value=$.state.pointShadowMatrix),ct.currentProgram=ie,ct.uniformsList=null,ie}function Ra(N){if(N.uniformsList===null){const K=N.currentProgram.getUniforms();N.uniformsList=xu.seqWithValue(K.seq,N.uniforms)}return N.uniformsList}function fo(N,K){const lt=qt.get(N);lt.outputColorSpace=K.outputColorSpace,lt.batching=K.batching,lt.batchingColor=K.batchingColor,lt.instancing=K.instancing,lt.instancingColor=K.instancingColor,lt.instancingMorph=K.instancingMorph,lt.skinning=K.skinning,lt.morphTargets=K.morphTargets,lt.morphNormals=K.morphNormals,lt.morphColors=K.morphColors,lt.morphTargetsCount=K.morphTargetsCount,lt.numClippingPlanes=K.numClippingPlanes,lt.numIntersection=K.numClipIntersection,lt.vertexAlphas=K.vertexAlphas,lt.vertexTangents=K.vertexTangents,lt.toneMapping=K.toneMapping}function Uu(N,K,lt,ct,$){K.isScene!==!0&&(K=Rt),O.resetTextureUnits();const Et=K.fog,At=ct.isMeshStandardMaterial?K.environment:null,Tt=H===null?b.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:ao,Dt=(ct.isMeshStandardMaterial?it:C).get(ct.envMap||At),Jt=ct.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,ie=!!lt.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),Kt=!!lt.morphAttributes.position,Ae=!!lt.morphAttributes.normal,we=!!lt.morphAttributes.color;let je=cr;ct.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(je=b.toneMapping);const Ve=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,ge=Ve!==void 0?Ve.length:0,Yt=qt.get(ct),Qe=y.state.lights;if(Z===!0&&(_t===!0||N!==w)){const Tn=N===w&&ct.id===R;Mt.setState(ct,N,Tn)}let ye=!1;ct.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==Qe.state.version||Yt.outputColorSpace!==Tt||$.isBatchedMesh&&Yt.batching===!1||!$.isBatchedMesh&&Yt.batching===!0||$.isBatchedMesh&&Yt.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Yt.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Yt.instancing===!1||!$.isInstancedMesh&&Yt.instancing===!0||$.isSkinnedMesh&&Yt.skinning===!1||!$.isSkinnedMesh&&Yt.skinning===!0||$.isInstancedMesh&&Yt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Yt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Yt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Yt.instancingMorph===!1&&$.morphTexture!==null||Yt.envMap!==Dt||ct.fog===!0&&Yt.fog!==Et||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==Mt.numPlanes||Yt.numIntersection!==Mt.numIntersection)||Yt.vertexAlphas!==Jt||Yt.vertexTangents!==ie||Yt.morphTargets!==Kt||Yt.morphNormals!==Ae||Yt.morphColors!==we||Yt.toneMapping!==je||Yt.morphTargetsCount!==ge)&&(ye=!0):(ye=!0,Yt.__version=ct.version);let yn=Yt.currentProgram;ye===!0&&(yn=ea(ct,K,$));let Ze=!1,In=!1,Ca=!1;const ke=yn.getUniforms(),sn=Yt.uniforms;if(Ct.useProgram(yn.program)&&(Ze=!0,In=!0,Ca=!0),ct.id!==R&&(R=ct.id,In=!0),Ze||w!==N){Ct.buffers.depth.getReversed()?(dt.copy(N.projectionMatrix),nb(dt),ib(dt),ke.setValue(V,"projectionMatrix",dt)):ke.setValue(V,"projectionMatrix",N.projectionMatrix),ke.setValue(V,"viewMatrix",N.matrixWorldInverse);const An=ke.map.cameraPosition;An!==void 0&&An.setValue(V,kt.setFromMatrixPosition(N.matrixWorld)),Qt.logarithmicDepthBuffer&&ke.setValue(V,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&ke.setValue(V,"isOrthographic",N.isOrthographicCamera===!0),w!==N&&(w=N,In=!0,Ca=!0)}if($.isSkinnedMesh){ke.setOptional(V,$,"bindMatrix"),ke.setOptional(V,$,"bindMatrixInverse");const Tn=$.skeleton;Tn&&(Tn.boneTexture===null&&Tn.computeBoneTexture(),ke.setValue(V,"boneTexture",Tn.boneTexture,O))}$.isBatchedMesh&&(ke.setOptional(V,$,"batchingTexture"),ke.setValue(V,"batchingTexture",$._matricesTexture,O),ke.setOptional(V,$,"batchingIdTexture"),ke.setValue(V,"batchingIdTexture",$._indirectTexture,O),ke.setOptional(V,$,"batchingColorTexture"),$._colorsTexture!==null&&ke.setValue(V,"batchingColorTexture",$._colorsTexture,O));const pn=lt.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&ne.update($,lt,yn),(In||Yt.receiveShadow!==$.receiveShadow)&&(Yt.receiveShadow=$.receiveShadow,ke.setValue(V,"receiveShadow",$.receiveShadow)),ct.isMeshGouraudMaterial&&ct.envMap!==null&&(sn.envMap.value=Dt,sn.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),ct.isMeshStandardMaterial&&ct.envMap===null&&K.environment!==null&&(sn.envMapIntensity.value=K.environmentIntensity),In&&(ke.setValue(V,"toneMappingExposure",b.toneMappingExposure),Yt.needsLights&&Ml(sn,Ca),Et&&ct.fog===!0&&Lt.refreshFogUniforms(sn,Et),Lt.refreshMaterialUniforms(sn,ct,J,st,y.state.transmissionRenderTarget[N.id]),xu.upload(V,Ra(Yt),sn,O)),ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(xu.upload(V,Ra(Yt),sn,O),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&ke.setValue(V,"center",$.center),ke.setValue(V,"modelViewMatrix",$.modelViewMatrix),ke.setValue(V,"normalMatrix",$.normalMatrix),ke.setValue(V,"modelMatrix",$.matrixWorld),ct.isShaderMaterial||ct.isRawShaderMaterial){const Tn=ct.uniformsGroups;for(let An=0,Jr=Tn.length;An<Jr;An++){const na=Tn[An];X.update(na,yn),X.bind(na,yn)}}return yn}function Ml(N,K){N.ambientLightColor.needsUpdate=K,N.lightProbe.needsUpdate=K,N.directionalLights.needsUpdate=K,N.directionalLightShadows.needsUpdate=K,N.pointLights.needsUpdate=K,N.pointLightShadows.needsUpdate=K,N.spotLights.needsUpdate=K,N.spotLightShadows.needsUpdate=K,N.rectAreaLights.needsUpdate=K,N.hemisphereLights.needsUpdate=K}function ho(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(N,K,lt){const ct=qt.get(N);ct.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,ct.__autoAllocateDepthBuffer===!1&&(ct.__useRenderToTexture=!1),qt.get(N.texture).__webglTexture=K,qt.get(N.depthTexture).__webglTexture=ct.__autoAllocateDepthBuffer?void 0:lt,ct.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,K){const lt=qt.get(N);lt.__webglFramebuffer=K,lt.__useDefaultFramebuffer=K===void 0};const gr=V.createFramebuffer();this.setRenderTarget=function(N,K=0,lt=0){H=N,B=K,P=lt;let ct=!0,$=null,Et=!1,At=!1;if(N){const Dt=qt.get(N);if(Dt.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(V.FRAMEBUFFER,null),ct=!1;else if(Dt.__webglFramebuffer===void 0)O.setupRenderTarget(N);else if(Dt.__hasExternalTextures)O.rebindTextures(N,qt.get(N.texture).__webglTexture,qt.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){const Kt=N.depthTexture;if(Dt.__boundDepthTexture!==Kt){if(Kt!==null&&qt.has(Kt)&&(N.width!==Kt.image.width||N.height!==Kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(N)}}const Jt=N.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(At=!0);const ie=qt.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(ie[K])?$=ie[K][lt]:$=ie[K],Et=!0):N.samples>0&&O.useMultisampledRTT(N)===!1?$=qt.get(N).__webglMultisampledFramebuffer:Array.isArray(ie)?$=ie[lt]:$=ie,F.copy(N.viewport),ot.copy(N.scissor),rt=N.scissorTest}else F.copy(Ft).multiplyScalar(J).floor(),ot.copy(ae).multiplyScalar(J).floor(),rt=be;if(lt!==0&&($=gr),Ct.bindFramebuffer(V.FRAMEBUFFER,$)&&ct&&Ct.drawBuffers(N,$),Ct.viewport(F),Ct.scissor(ot),Ct.setScissorTest(rt),Et){const Dt=qt.get(N.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+K,Dt.__webglTexture,lt)}else if(At){const Dt=qt.get(N.texture),Jt=K;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,Dt.__webglTexture,lt,Jt)}else if(N!==null&&lt!==0){const Dt=qt.get(N.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Dt.__webglTexture,lt)}R=-1},this.readRenderTargetPixels=function(N,K,lt,ct,$,Et,At){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=qt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&At!==void 0&&(Tt=Tt[At]),Tt){Ct.bindFramebuffer(V.FRAMEBUFFER,Tt);try{const Dt=N.texture,Jt=Dt.format,ie=Dt.type;if(!Qt.textureFormatReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Qt.textureTypeReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=N.width-ct&&lt>=0&&lt<=N.height-$&&V.readPixels(K,lt,ct,$,ce.convert(Jt),ce.convert(ie),Et)}finally{const Dt=H!==null?qt.get(H).__webglFramebuffer:null;Ct.bindFramebuffer(V.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(N,K,lt,ct,$,Et,At){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=qt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&At!==void 0&&(Tt=Tt[At]),Tt)if(K>=0&&K<=N.width-ct&&lt>=0&&lt<=N.height-$){Ct.bindFramebuffer(V.FRAMEBUFFER,Tt);const Dt=N.texture,Jt=Dt.format,ie=Dt.type;if(!Qt.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Qt.textureTypeReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Kt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Kt),V.bufferData(V.PIXEL_PACK_BUFFER,Et.byteLength,V.STREAM_READ),V.readPixels(K,lt,ct,$,ce.convert(Jt),ce.convert(ie),0);const Ae=H!==null?qt.get(H).__webglFramebuffer:null;Ct.bindFramebuffer(V.FRAMEBUFFER,Ae);const we=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await eb(V,we,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Kt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Et),V.deleteBuffer(Kt),V.deleteSync(we),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,K=null,lt=0){const ct=Math.pow(2,-lt),$=Math.floor(N.image.width*ct),Et=Math.floor(N.image.height*ct),At=K!==null?K.x:0,Tt=K!==null?K.y:0;O.setTexture2D(N,0),V.copyTexSubImage2D(V.TEXTURE_2D,lt,0,0,At,Tt,$,Et),Ct.unbindTexture()};const Lu=V.createFramebuffer(),El=V.createFramebuffer();this.copyTextureToTexture=function(N,K,lt=null,ct=null,$=0,Et=null){Et===null&&($!==0?(vu("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Et=$,$=0):Et=0);let At,Tt,Dt,Jt,ie,Kt,Ae,we,je;const Ve=N.isCompressedTexture?N.mipmaps[Et]:N.image;if(lt!==null)At=lt.max.x-lt.min.x,Tt=lt.max.y-lt.min.y,Dt=lt.isBox3?lt.max.z-lt.min.z:1,Jt=lt.min.x,ie=lt.min.y,Kt=lt.isBox3?lt.min.z:0;else{const pn=Math.pow(2,-$);At=Math.floor(Ve.width*pn),Tt=Math.floor(Ve.height*pn),N.isDataArrayTexture?Dt=Ve.depth:N.isData3DTexture?Dt=Math.floor(Ve.depth*pn):Dt=1,Jt=0,ie=0,Kt=0}ct!==null?(Ae=ct.x,we=ct.y,je=ct.z):(Ae=0,we=0,je=0);const ge=ce.convert(K.format),Yt=ce.convert(K.type);let Qe;K.isData3DTexture?(O.setTexture3D(K,0),Qe=V.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(O.setTexture2DArray(K,0),Qe=V.TEXTURE_2D_ARRAY):(O.setTexture2D(K,0),Qe=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,K.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,K.unpackAlignment);const ye=V.getParameter(V.UNPACK_ROW_LENGTH),yn=V.getParameter(V.UNPACK_IMAGE_HEIGHT),Ze=V.getParameter(V.UNPACK_SKIP_PIXELS),In=V.getParameter(V.UNPACK_SKIP_ROWS),Ca=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,Ve.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ve.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Jt),V.pixelStorei(V.UNPACK_SKIP_ROWS,ie),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Kt);const ke=N.isDataArrayTexture||N.isData3DTexture,sn=K.isDataArrayTexture||K.isData3DTexture;if(N.isDepthTexture){const pn=qt.get(N),Tn=qt.get(K),An=qt.get(pn.__renderTarget),Jr=qt.get(Tn.__renderTarget);Ct.bindFramebuffer(V.READ_FRAMEBUFFER,An.__webglFramebuffer),Ct.bindFramebuffer(V.DRAW_FRAMEBUFFER,Jr.__webglFramebuffer);for(let na=0;na<Dt;na++)ke&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,qt.get(N).__webglTexture,$,Kt+na),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,qt.get(K).__webglTexture,Et,je+na)),V.blitFramebuffer(Jt,ie,At,Tt,Ae,we,At,Tt,V.DEPTH_BUFFER_BIT,V.NEAREST);Ct.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if($!==0||N.isRenderTargetTexture||qt.has(N)){const pn=qt.get(N),Tn=qt.get(K);Ct.bindFramebuffer(V.READ_FRAMEBUFFER,Lu),Ct.bindFramebuffer(V.DRAW_FRAMEBUFFER,El);for(let An=0;An<Dt;An++)ke?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,pn.__webglTexture,$,Kt+An):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,pn.__webglTexture,$),sn?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Tn.__webglTexture,Et,je+An):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Tn.__webglTexture,Et),$!==0?V.blitFramebuffer(Jt,ie,At,Tt,Ae,we,At,Tt,V.COLOR_BUFFER_BIT,V.NEAREST):sn?V.copyTexSubImage3D(Qe,Et,Ae,we,je+An,Jt,ie,At,Tt):V.copyTexSubImage2D(Qe,Et,Ae,we,Jt,ie,At,Tt);Ct.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else sn?N.isDataTexture||N.isData3DTexture?V.texSubImage3D(Qe,Et,Ae,we,je,At,Tt,Dt,ge,Yt,Ve.data):K.isCompressedArrayTexture?V.compressedTexSubImage3D(Qe,Et,Ae,we,je,At,Tt,Dt,ge,Ve.data):V.texSubImage3D(Qe,Et,Ae,we,je,At,Tt,Dt,ge,Yt,Ve):N.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Et,Ae,we,At,Tt,ge,Yt,Ve.data):N.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Et,Ae,we,Ve.width,Ve.height,ge,Ve.data):V.texSubImage2D(V.TEXTURE_2D,Et,Ae,we,At,Tt,ge,Yt,Ve);V.pixelStorei(V.UNPACK_ROW_LENGTH,ye),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,yn),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Ze),V.pixelStorei(V.UNPACK_SKIP_ROWS,In),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Ca),Et===0&&K.generateMipmaps&&V.generateMipmap(Qe),Ct.unbindTexture()},this.copyTextureToTexture3D=function(N,K,lt=null,ct=null,$=0){return vu('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(N,K,lt,ct,$)},this.initRenderTarget=function(N){qt.get(N).__webglFramebuffer===void 0&&O.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?O.setTextureCube(N,0):N.isData3DTexture?O.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?O.setTexture2DArray(N,0):O.setTexture2D(N,0),Ct.unbindTexture()},this.resetState=function(){B=0,P=0,H=null,Ct.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ta}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const a=this.getContext();a.drawingBufferColorSpace=De._getDrawingBufferColorSpace(e),a.unpackColorSpace=De._getUnpackColorSpace()}}const xC=()=>{const o=Bt.useRef(null),e=Bt.useRef([]),a=Bt.useRef(null),[s,c]=Bt.useState(5),[f,d]=Bt.useState("Tiny blobs. Huge problems. Click Bounce or Spawn!"),[h,m]=Bt.useState(!1),g=x=>{const M=[58879,3800852,16723603,16765834,11032055],E=new Nu(.45,24,24),A=new Wx({color:M[Math.floor(Math.random()*M.length)],roughness:.25,metalness:.15}),S=new Oi(E,A);S.position.set((Math.random()-.5)*4,2+Math.random()*2,(Math.random()-.5)*4),x.add(S),e.current.push({mesh:S,vel:new nt((Math.random()-.5)*.06,.05,(Math.random()-.5)*.06),baseScale:.8+Math.random()*.45}),c(e.current.length)};Bt.useEffect(()=>{const x=o.current;if(!x)return;const M=new jx;M.background=new Ee(395796),a.current=M;const E=new ui(50,x.clientWidth/230,.1,100);E.position.set(0,4.2,7.5),E.lookAt(0,.8,0);const A=new ry({antialias:!0});A.setSize(x.clientWidth,230),x.innerHTML="",x.appendChild(A.domElement),M.add(new Jx(16777215,.65));const S=new Qx(58879,1.3);S.position.set(4,8,5),M.add(S);const y=new $x(10,12,58879,1976635);M.add(y),e.current=[];for(let b=0;b<5;b++)g(M);let U=0;const L=()=>{for(const b of e.current)b.vel.y-=.0045,b.mesh.position.add(b.vel),b.mesh.position.y<b.baseScale*.45?(b.mesh.position.y=b.baseScale*.45,b.vel.y=Math.abs(b.vel.y)*.86+.04,b.mesh.scale.set(b.baseScale*1.25,b.baseScale*.72,b.baseScale*1.25)):b.mesh.scale.lerp(new nt(b.baseScale,b.baseScale,b.baseScale),.12),Math.abs(b.mesh.position.x)>4.2&&(b.vel.x*=-1),Math.abs(b.mesh.position.z)>4.2&&(b.vel.z*=-1);E.position.x=Math.sin(Date.now()*4e-4)*6.8,E.position.z=Math.cos(Date.now()*4e-4)*6.8,E.lookAt(0,.9,0),A.render(M,E),U=requestAnimationFrame(L)};return U=requestAnimationFrame(L),()=>{cancelAnimationFrame(U),A.dispose()}},[]);const v=()=>{for(const x of e.current)x.vel.y+=.14+Math.random()*.08,x.vel.x+=(Math.random()-.5)*.08,x.vel.z+=(Math.random()-.5)*.08},p=async()=>{m(!0);try{const x=await gl("fast",[{role:"system",content:"You are the DWEEBS 3D Blob Arena announcer. Give a funny 1-sentence physics chaos event!"},{role:"user",content:`There are ${s} squishy blobs bouncing in the arena.`}],{max_tokens:80});d(x.content),v()}catch{}finally{m(!1)}};return z.jsxs("div",{className:"flex flex-col gap-3 h-full",children:[z.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 text-xs font-mono",children:[z.jsxs("span",{className:"text-emerald-300",children:["BLOBS LIVE: ",z.jsx("b",{children:s})]}),z.jsxs("div",{className:"flex items-center gap-1.5",children:[z.jsxs("button",{type:"button",onClick:()=>a.current&&g(a.current),className:"px-2.5 py-1 rounded-lg bg-emerald-400 text-black font-bold flex items-center gap-1 cursor-pointer",children:[z.jsx(hx,{className:"w-3 h-3"})," SPAWN"]}),z.jsxs("button",{type:"button",onClick:v,className:"px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-slate-200 flex items-center gap-1 cursor-pointer",children:[z.jsx(KE,{className:"w-3 h-3"})," BOUNCE"]}),z.jsxs("button",{type:"button",onClick:p,disabled:h,className:"px-2.5 py-1 rounded-lg bg-violet-950/80 border border-violet-500/40 text-violet-200 flex items-center gap-1 cursor-pointer",children:[z.jsx(dr,{className:"w-3 h-3"})," ",h?"...":"AI CHAOS"]})]})]}),z.jsx("div",{ref:o,className:"w-full h-[230px] rounded-xl overflow-hidden border border-slate-800 bg-[#060a14]"}),z.jsx("p",{className:"text-xs text-slate-300 font-mono bg-slate-900/70 rounded-lg px-3 py-1.5 border border-slate-800",children:f})]})},ux=[{type:"box",pos:[0,.6,0],scale:[2.2,1.2,1.8],rot:[0,0,0],color:"#b45309",label:"Cabin Base"},{type:"cone",pos:[0,1.65,0],scale:[1.8,1.1,1.8],rot:[0,.78,0],color:"#dc2626",label:"Cabin Roof"},{type:"cylinder",pos:[-3,.8,-2],scale:[.25,1.6,.25],rot:[0,0,0],color:"#78350f",label:"Pine Trunk"},{type:"cone",pos:[-3,2,-2],scale:[1.1,1.6,1.1],rot:[0,0,0],color:"#15803d",label:"Pine Canopy"},{type:"torus",pos:[2.6,.4,1.8],scale:[.7,.7,.7],rot:[1.57,0,0],color:"#00e5ff",label:"Portal Ring"}],yC=()=>{const o=Bt.useRef(null),[e,a]=Bt.useState(ux),[s,c]=Bt.useState("cyberpunk neon shrine with floating monoliths"),[f,d]=Bt.useState(!1),[h,m]=Bt.useState("Starter Camp (Forma + Kitbash)");Bt.useEffect(()=>{const x=o.current;if(!x)return;const M=new jx;M.background=new Ee(461590);const E=new ui(50,x.clientWidth/220,.1,100);E.position.set(5,4.5,6.5),E.lookAt(0,.8,0);const A=new ry({antialias:!0});A.setSize(x.clientWidth,220),x.innerHTML="",x.appendChild(A.domElement),M.add(new Jx(16777215,.75));const S=new Qx(16777215,1.2);S.position.set(6,10,6),M.add(S),M.add(new $x(16,16,3718648,1976635));const y=new ul;for(const b of e){let k;switch(b.type){case"sphere":k=new Nu(.5,20,20);break;case"cone":k=new Gp(.6,1,8);break;case"cylinder":k=new Cu(.5,.5,1,16);break;case"torus":k=new Vp(.5,.16,12,24);break;default:k=new lo(1,1,1)}const B=new Wx({color:b.color||"#38bdf8",roughness:.35,metalness:.25}),P=new Oi(k,B);P.position.set(...b.pos||[0,.5,0]),P.scale.set(...b.scale||[1,1,1]),P.rotation.set(...b.rot||[0,0,0]),y.add(P)}M.add(y);let U=0;const L=()=>{y.rotation.y+=.004,A.render(M,E),U=requestAnimationFrame(L)};return U=requestAnimationFrame(L),()=>{cancelAnimationFrame(U),A.dispose()}},[e]);const g=async x=>{var M,E;if(x.preventDefault(),!!s.trim()){d(!0);try{const A=await l1(s);(E=(M=A.scene)==null?void 0:M.objects)!=null&&E.length&&(a(A.scene.objects),m(`${A.scene.name} · ${A.routedTier} (${A.model})`))}catch{}finally{d(!1)}}},v=()=>{const x=["box","sphere","cone","cylinder","torus"],M=["#00e5ff","#ff2e93","#39ff14","#ffd38a","#8b5cf6"];a(E=>[...E,{type:x[Math.floor(Math.random()*x.length)],pos:[(Math.random()-.5)*6,.6+Math.random()*2,(Math.random()-.5)*6],scale:[.8,.8,.8],rot:[0,Math.random()*3,0],color:M[Math.floor(Math.random()*M.length)]}])},p=()=>{const x=new Blob([JSON.stringify({objects:e},null,2)],{type:"application/json"}),M=URL.createObjectURL(x),E=document.createElement("a");E.href=M,E.download="forma-kitbash-scene.json",E.click(),URL.revokeObjectURL(M)};return z.jsxs("div",{className:"flex flex-col gap-3 h-full",children:[z.jsxs("form",{onSubmit:g,className:"flex gap-2",children:[z.jsx("input",{value:s,onChange:x=>c(x.target.value),placeholder:"Describe a 3D world for Forma + Kitbash...",className:"flex-1 rounded-lg bg-slate-900 border border-slate-700 px-3 py-1.5 text-xs text-white focus:border-cyan-400 outline-none"}),z.jsxs("button",{type:"submit",disabled:f,className:"px-3 py-1.5 rounded-lg bg-cyan-400 text-black font-mono text-xs font-bold flex items-center gap-1 cursor-pointer shrink-0",children:[z.jsx(dr,{className:"w-3.5 h-3.5"})," ",f?"BUILDING...":"AI 3D"]})]}),z.jsx("div",{ref:o,className:"w-full h-[220px] rounded-xl overflow-hidden border border-slate-800 bg-[#070b16]"}),z.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono",children:[z.jsxs("span",{className:"text-slate-400 truncate max-w-[240px]",children:[h," (",e.length," objs)"]}),z.jsxs("div",{className:"flex items-center gap-1.5",children:[z.jsxs("button",{type:"button",onClick:v,className:"px-2 py-1 rounded bg-slate-800 text-slate-200 flex items-center gap-1 cursor-pointer",children:[z.jsx(oE,{className:"w-3 h-3"})," +PREFAB"]}),z.jsxs("button",{type:"button",onClick:p,className:"px-2 py-1 rounded bg-slate-800 text-cyan-300 flex items-center gap-1 cursor-pointer",children:[z.jsx(_E,{className:"w-3 h-3"})," JSON"]}),z.jsxs("button",{type:"button",onClick:()=>a(ux),className:"px-2 py-1 rounded bg-slate-800 text-rose-300 flex items-center gap-1 cursor-pointer",children:[z.jsx(gx,{className:"w-3 h-3"})," RESET"]})]})]})]})},SC=()=>{const[o,e]=Bt.useState([]),[a,s]=Bt.useState(""),[c,f]=Bt.useState(""),[d,h]=Bt.useState(""),[m,g]=Bt.useState(""),[v,p]=Bt.useState(!1),x=()=>e1().then(e).catch(()=>{});Bt.useEffect(()=>{x()},[]);const M=async S=>{if(S.preventDefault(),!!a.trim()){p(!0);try{const y=await a1(a);g(`Decomposed via ${y.routedTier} (${y.model})`),s(""),await x()}catch{}finally{p(!1)}}},E=async S=>{if(S.preventDefault(),!!c.trim()){p(!0);try{const y=await gl("swarm",[{role:"system",content:"You are SwarmAgent, an autonomous systems coordinator on SwarmConnect. Be concise and technical."},{role:"user",content:c}]);h(y.content),g(`${y.routedTier} · ${y.model}`),f("")}catch(y){h(String(y))}finally{p(!1)}}},A=async()=>{const S=prompt("Task title?");S&&(await vx({title:S,status:"open",agent:"coder",priority:"medium"}),await x())};return z.jsxs("div",{className:"flex flex-col gap-3 h-full",children:[z.jsxs("form",{onSubmit:M,className:"flex gap-2",children:[z.jsx("input",{value:a,onChange:S=>s(S.target.value),placeholder:"Goal to decompose into Swarm Board tasks...",className:"flex-1 rounded-lg bg-slate-900 border border-slate-700 px-3 py-1.5 text-xs text-white focus:border-emerald-400 outline-none"}),z.jsxs("button",{type:"submit",disabled:v,className:"px-3 py-1.5 rounded-lg bg-emerald-400 text-black font-mono text-xs font-bold flex items-center gap-1 cursor-pointer shrink-0",children:[z.jsx(dr,{className:"w-3.5 h-3.5"})," ",v?"...":"SWARM PLAN"]}),z.jsx("button",{type:"button",onClick:A,title:"Add manual task",className:"px-2 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-200 cursor-pointer",children:z.jsx(hx,{className:"w-3.5 h-3.5"})})]}),m&&z.jsx("div",{className:"font-mono text-[10px] text-emerald-300/90",children:m}),z.jsx("div",{className:"flex-1 overflow-y-auto space-y-2 max-h-[190px] pr-1",children:o.map(S=>z.jsxs("div",{className:"flex items-start justify-between gap-2 rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2 text-xs",children:[z.jsxs("div",{className:"min-w-0",children:[z.jsxs("div",{className:"flex items-center gap-2",children:[z.jsx("span",{className:`px-1.5 py-0.5 rounded font-mono text-[10px] uppercase ${S.status==="done"?"bg-emerald-500/20 text-emerald-300":"bg-amber-500/20 text-amber-300"}`,children:S.status}),z.jsx("span",{className:"font-semibold text-white truncate",children:S.title})]}),S.description&&z.jsx("p",{className:"text-[11px] text-slate-400 mt-0.5 line-clamp-2",children:S.description})]}),z.jsxs("div",{className:"flex items-center gap-1 shrink-0",children:[S.status!=="done"&&z.jsx("button",{type:"button",onClick:()=>n1(S.id,{status:"done"}).then(x),className:"p-1 rounded hover:bg-emerald-500/20 text-emerald-400 cursor-pointer",title:"Mark done",children:z.jsx(fE,{className:"w-3.5 h-3.5"})}),z.jsx("button",{type:"button",onClick:()=>i1(S.id).then(x),className:"p-1 rounded hover:bg-rose-500/20 text-rose-400 cursor-pointer",title:"Delete",children:z.jsx(gx,{className:"w-3.5 h-3.5"})})]})]},S.id))}),z.jsxs("form",{onSubmit:E,className:"flex gap-2 pt-1 border-t border-slate-800/80",children:[z.jsx("input",{value:c,onChange:S=>f(S.target.value),placeholder:"Ask SwarmAgent directly...",className:"flex-1 rounded-lg bg-slate-900 border border-slate-700 px-3 py-1.5 text-xs text-white focus:border-cyan-400 outline-none"}),z.jsxs("button",{type:"submit",disabled:v,className:"px-3 py-1.5 rounded-lg bg-slate-800 border border-cyan-500/40 text-cyan-300 font-mono text-xs flex items-center gap-1 cursor-pointer",children:[z.jsx(rE,{className:"w-3.5 h-3.5"})," ASK"]})]}),d&&z.jsx("pre",{className:"text-[11px] font-mono text-slate-200 bg-slate-950/90 border border-slate-800 rounded-lg p-2.5 max-h-28 overflow-auto whitespace-pre-wrap",children:d})]})},MC=()=>{const[o,e]=Bt.useState("Write a fast TypeScript debounce utility with cancel() and zero dependencies."),[a,s]=Bt.useState(`// OMNEXX AUTONOMOUS CODE CORE READY
// Routed via LiteLLM Smart-Code (Mistral Codestral / NVIDIA Kimi K3.1 / Groq Qwen3.8)
// Enter a coding or architecture task above and hit EXECUTE.`),[c,f]=Bt.useState("smart-code"),[d,h]=Bt.useState(!1),m=async g=>{if(g.preventDefault(),!!o.trim()){h(!0);try{const v=await gl("code",[{role:"system",content:"You are OMNEXX, an autonomous neo-cybernetic coding engine. Output clean, production-grade code and brief technical notes."},{role:"user",content:o}],{temperature:.3,max_tokens:1200});s(v.content),f(`${v.routedTier} -> ${v.model}`)}catch(v){s(`ERROR: ${String(v)}`)}finally{h(!1)}}};return z.jsxs("div",{className:"flex flex-col gap-3 h-full",children:[z.jsxs("form",{onSubmit:m,className:"flex gap-2",children:[z.jsx("input",{value:o,onChange:g=>e(g.target.value),placeholder:"Prompt OMNEXX Code Core...",className:"flex-1 rounded-lg bg-[#030712] border border-cyan-500/35 px-3 py-1.5 font-mono text-xs text-cyan-100 focus:border-cyan-400 outline-none"}),z.jsxs("button",{type:"submit",disabled:d,className:"px-3 py-1.5 rounded-lg bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-mono text-xs font-bold flex items-center gap-1 cursor-pointer shrink-0",children:[z.jsx(Dp,{className:"w-3.5 h-3.5"})," ",d?"COMPILING...":"EXECUTE"]})]}),z.jsxs("div",{className:"flex items-center justify-between font-mono text-[10px] text-cyan-300/80 px-1",children:[z.jsxs("span",{className:"flex items-center gap-1.5",children:[z.jsx(GE,{className:"w-3 h-3"})," OMNEXX SUBSTRATE"]}),z.jsx("span",{className:"truncate max-w-[260px]",children:c})]}),z.jsx("pre",{className:"flex-1 min-h-[220px] max-h-[300px] overflow-auto rounded-xl border border-cyan-500/25 bg-[#030712] p-3 font-mono text-xs text-emerald-300 whitespace-pre-wrap leading-relaxed",children:a})]})},EC=()=>{const[o,e]=Bt.useState([]),[a,s]=Bt.useState([]),[c,f]=Bt.useState(""),[d,h]=Bt.useState(""),[m,g]=Bt.useState(!1);Bt.useEffect(()=>{r1().then(M=>{e(M.tallies||[]),s(M.notes||[])}).catch(()=>{})},[]);const v=o.reduce((M,E)=>M+E.count,0)||1,p=async M=>{const E=await s1(M,c.trim()||void 0);e(E.tallies||[]),s(E.notes||[]),c.trim()&&f("")},x=async()=>{g(!0);try{const M=await o1();h(M.content)}catch{}finally{g(!1)}};return z.jsxs("div",{className:"flex flex-col gap-3 h-full",children:[z.jsxs("div",{className:"flex items-center justify-between text-xs font-mono",children:[z.jsxs("span",{className:"text-amber-300 flex items-center gap-1.5",children:[z.jsx(nE,{className:"w-3.5 h-3.5"})," MULTIMANGO LIVE PULSE"]}),z.jsxs("button",{type:"button",onClick:x,disabled:m,className:"px-2.5 py-1 rounded-lg bg-amber-400/20 border border-amber-400/40 text-amber-200 flex items-center gap-1 cursor-pointer",children:[z.jsx(dr,{className:"w-3 h-3"})," ",m?"...":"AI PULSE"]})]}),z.jsx("div",{className:"h-4 w-full rounded-full overflow-hidden flex bg-slate-900 border border-slate-800",children:o.map(M=>z.jsx("div",{style:{width:`${M.count/v*100}%`,backgroundColor:M.color},title:`${M.label}: ${M.count}`,className:"h-full transition-all duration-300"},M.id))}),z.jsx("div",{className:"grid grid-cols-2 gap-2",children:o.map(M=>z.jsxs("button",{type:"button",onClick:()=>p(M.id),className:"flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2.5 text-left hover:border-cyan-400/50 transition cursor-pointer",children:[z.jsxs("div",{className:"flex items-center gap-2",children:[z.jsx("span",{className:"w-2.5 h-2.5 rounded-full",style:{backgroundColor:M.color}}),z.jsx("span",{className:"text-xs font-medium text-white",children:M.label})]}),z.jsx("span",{className:"font-mono text-xs font-bold text-slate-300",children:M.count})]},M.id))}),z.jsxs("div",{className:"flex gap-2",children:[z.jsx("input",{value:c,onChange:M=>f(M.target.value),placeholder:"Optional now-note (click a mood above to log)...",className:"flex-1 rounded-lg bg-slate-900 border border-slate-700 px-3 py-1.5 text-xs text-white outline-none"}),z.jsx("button",{type:"button",onClick:()=>o[0]&&p(o[0].id),className:"px-2.5 py-1.5 rounded-lg bg-slate-800 text-slate-200 cursor-pointer",children:z.jsx(mx,{className:"w-3.5 h-3.5"})})]}),d&&z.jsx("p",{className:"text-xs text-amber-100 bg-amber-950/40 border border-amber-500/30 rounded-lg px-3 py-2",children:d}),a.length>0&&z.jsx("div",{className:"text-[11px] font-mono text-slate-400 space-y-1 max-h-20 overflow-y-auto",children:a.slice(0,3).map(M=>z.jsxs("div",{className:"truncate",children:[z.jsxs("span",{className:"text-cyan-400",children:["[",M.tag,"]"]})," ",M.text]},M.id))})]})},bC=()=>{const o=Bt.useRef(null),[e,a]=Bt.useState("dune"),[s,c]=Bt.useState("and thus it begins... 42 crypt: 42 deadline."),[f,d]=Bt.useState(!1);Bt.useEffect(()=>{const m=o.current;if(!m)return;const g=m.getContext("2d");if(!g)return;let v=0;const p=Array.from({length:70},()=>({x:Math.random()*m.width,y:Math.random()*m.height,r:1+Math.random()*2,vx:.4+Math.random()*.9,vy:(Math.random()-.5)*.3})),x=Math.floor(m.width/14),M=Array(x).fill(1),E=()=>{if(e==="dune"){const A=g.createLinearGradient(0,0,0,m.height);A.addColorStop(0,"#1b1020"),A.addColorStop(1,"#3b1d2e"),g.fillStyle=A,g.fillRect(0,0,m.width,m.height);for(const S of p)S.x+=S.vx,S.y+=S.vy+Math.sin(S.x*.02)*.25,S.x>m.width&&(S.x=0),g.fillStyle="rgba(255, 211, 138, 0.72)",g.beginPath(),g.arc(S.x,S.y,S.r,0,Math.PI*2),g.fill()}else{g.fillStyle="rgba(5, 7, 14, 0.14)",g.fillRect(0,0,m.width,m.height),g.fillStyle="#39ff14",g.font="12px JetBrains Mono, monospace";for(let A=0;A<M.length;A++){const S="42YAEGER01"[Math.floor(Math.random()*10)];g.fillText(S,A*14,M[A]*14),M[A]*14>m.height&&Math.random()>.975&&(M[A]=0),M[A]++}}v=requestAnimationFrame(E)};return v=requestAnimationFrame(E),()=>cancelAnimationFrame(v)},[e]);const h=async()=>{d(!0);try{const m=await gl("creative",[{role:"system",content:"You are the Journal Entry I narrator. Write one poetic, philosophical, slightly Jamaican-flavored 2-sentence reflection."},{role:"user",content:`Current act: ${e}. Previous line: ${s}`}],{max_tokens:120});c(m.content)}catch{}finally{d(!1)}};return z.jsxs("div",{className:"flex flex-col gap-3 h-full",children:[z.jsxs("div",{className:"flex items-center justify-between text-xs font-mono",children:[z.jsxs("div",{className:"flex gap-1.5",children:[z.jsx("button",{type:"button",onClick:()=>a("dune"),className:`px-2.5 py-1 rounded-lg cursor-pointer ${e==="dune"?"bg-amber-300 text-black font-bold":"bg-slate-900 text-slate-300 border border-slate-700"}`,children:"ACT I: DUNE"}),z.jsx("button",{type:"button",onClick:()=>a("crypt"),className:`px-2.5 py-1 rounded-lg cursor-pointer ${e==="crypt"?"bg-emerald-400 text-black font-bold":"bg-slate-900 text-slate-300 border border-slate-700"}`,children:"ACT VII: 42 CRYPT"})]}),z.jsxs("button",{type:"button",onClick:h,disabled:f,className:"px-2.5 py-1 rounded-lg bg-amber-950/80 border border-amber-400/40 text-amber-200 flex items-center gap-1 cursor-pointer",children:[z.jsx(dr,{className:"w-3 h-3"})," ",f?"...":"AI ENTRY"]})]}),z.jsxs("div",{className:"relative rounded-xl overflow-hidden border border-slate-800",children:[z.jsx("canvas",{ref:o,width:500,height:200,className:"w-full h-[190px] block"}),z.jsx("div",{className:"absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-3",children:z.jsxs("p",{className:"text-xs italic text-amber-100 flex items-start gap-2",children:[z.jsx(dx,{className:"w-3.5 h-3.5 shrink-0 mt-0.5 text-amber-300"}),z.jsx("span",{children:s})]})})]})]})},TC=({slug:o,title:e})=>{const[a,s]=Bt.useState(0);return z.jsxs("div",{className:"flex flex-col gap-2 h-full",children:[z.jsxs("div",{className:"flex items-center justify-between text-[11px] font-mono text-slate-400",children:[z.jsxs("span",{children:["SOURCE: /apps/",o,"/"]}),z.jsxs("div",{className:"flex items-center gap-1.5",children:[z.jsx("a",{href:`/apps/${o}/`,target:"_blank",rel:"noopener noreferrer",className:"px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-cyan-300 hover:border-cyan-400",children:"OPEN ↗"}),z.jsxs("button",{type:"button",onClick:()=>s(c=>c+1),className:"px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-300 hover:border-cyan-400 flex items-center gap-1 cursor-pointer",children:[z.jsx(PE,{className:"w-3 h-3"})," RELOAD"]})]})]}),z.jsx("div",{className:"flex-1 min-h-[280px] rounded-xl overflow-hidden border border-slate-800 bg-black",children:z.jsx("iframe",{src:`/apps/${o}/index.html`,title:e,loading:"lazy",className:"w-full h-full min-h-[280px] border-0 bg-white/5",sandbox:"allow-scripts allow-same-origin allow-forms allow-modals allow-popups allow-downloads allow-pointer-lock allow-popups-to-escape-sandbox allow-presentation",allow:"fullscreen; clipboard-write; gamepad; microphone; camera"},a)})]})};function AC(){const[o,e]=Bt.useState(null),[a,s]=Bt.useState("all"),[c,f]=Bt.useState(""),[d,h]=Bt.useState(null),[m,g]=Bt.useState(""),[v,p]=Bt.useState(null),[x,M]=Bt.useState(!1);Bt.useEffect(()=>{t1().then(e).catch(()=>{});const U=new URLSearchParams(window.location.search),L=U.get("app"),b=U.get("utm_source")||(document.referrer?"referral":"direct"),k=U.get("utm_campaign")||"";if(fetch(`${On}/track-visit`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({utm_source:b,utm_campaign:k,app:L||"arena"})}).catch(()=>{}),L){const B=L.trim().toLowerCase(),P=["media","stickshot","pulsebreaker","dweebs","forma-kitbash","swarm","omnexx","mynow","journal"].includes(B)?B:`orig-${B}`;h(P),setTimeout(()=>{var H;(H=document.getElementById(`pod-${P}`))==null||H.scrollIntoView({behavior:"smooth"})},250)}},[]);const E=U=>{h(L=>L===U?null:U)},A=async U=>{if(U.preventDefault(),!!m.trim()){M(!0);try{const L=await gl("auto",[{role:"system",content:"You are the Yaeger Showcase Arena Master Router. Answer crisply with helpful energy."},{role:"user",content:m}]);p({text:L.content,route:`${L.routedTier} · ${L.model}`})}catch(L){p({text:String(L),route:"error"})}finally{M(!1)}}},S=[{id:"media",cat:"arcade",title:"GBC & AI REELS",subtitle:"Game Boy Color Boot + Minimax H3 (47s) + Gemini Omni (47s)",badge:"SHOWCASE MEDIA",tierBadge:"Direct Edge",render:()=>z.jsx($E,{onStartArcade:()=>{var U;(U=document.getElementById("pod-stickshot"))==null||U.scrollIntoView({behavior:"smooth"})}})},{id:"stickshot",cat:"arcade",title:"STICKSHOT",subtitle:"Fracture Protocol — Procedural Noir Shooter + AI Mission Director",badge:"CANVAS 2D",tierBadge:"smart-fast",render:()=>z.jsx(u1,{})},{id:"pulsebreaker",cat:"arcade",title:"PULSEBREAKER",subtitle:"Neon Rhythm Brick-Breaker + Live Combo Leaderboard",badge:"ARCADE",tierBadge:"smart-fast",render:()=>z.jsx(f1,{})},{id:"dweebs",cat:"3d",title:"DWEEBS 3D",subtitle:"Tiny Blobs. Huge Problems. Live Three.js Squishy Physics",badge:"3D PHYSICS",tierBadge:"smart-fast",render:()=>z.jsx(xC,{})},{id:"forma-kitbash",cat:"3d",title:"FORMA + KITBASH 3D",subtitle:"Unified 3D Studio, Modular Camp Kitbasher & AI Scene Generator",badge:"THREE.JS",tierBadge:"smart-code",render:()=>z.jsx(yC,{})},{id:"swarm",cat:"ai",title:"SWARMCONNECT",subtitle:"SwarmAgents Task Board, Goal Decomposer & Agent Coordinator",badge:"ORACLE API",tierBadge:"smart-reasoning",render:()=>z.jsx(SC,{})},{id:"omnexx",cat:"ai",title:"OMNEXX CORE",subtitle:"Autonomous Neo-Cybernetic Code & Architecture Terminal",badge:"CODE AGENT",tierBadge:"smart-code",render:()=>z.jsx(MC,{})},{id:"mynow",cat:"ai",title:"MYNOW PULSE",subtitle:"Multimango Continuous Tally Board & Live AI Synthesis",badge:"LIVE TALLY",tierBadge:"smart-fast",render:()=>z.jsx(EC,{})},{id:"journal",cat:"3d",title:"JOURNAL // 42 CRYPT",subtitle:"Sand Dune Particle Canvas, Matrix Crypt & AI Reflections",badge:"NARRATIVE",tierBadge:"smart-creative",render:()=>z.jsx(bC,{})},...[["raidball","arcade","RAIDBALL","Strike Lords: Faction Wars — 3D Trickshot Faction Raid (Mac Original)"],["puckoff","arcade","PUCKOFF ARENA","3D Physics Puck Battle Arena — React Three Fiber + Cannon (VPS Recovery)"],["stickshot-orig","arcade","STICKSHOT ORIGINAL","Full Custom StickShot Multiplayer & Tactical Shooter (Mac/Monolith)"],["gamewithfam","arcade","GAMEWITHFAM","Multiplayer Party & Family Game Hub (Monolith History)"],["zombie-game","arcade","ZOMBIE SURVIVAL","3D/Canvas Zombie Survival Experiment (Mac Original)"],["pictionary","arcade","PICTIONARY 100","100-Prompt Interactive Drawing & Guessing Game (Mac Original)"],["pulsebreaker-orig","arcade","PULSEBREAKER ORIGINAL","Original PulseBreaker Endless Neon HTML Build (backup-20261120)"],["guinea-pig-soundboard","arcade","GUINEA PIG SOUNDBOARD","Guinea Pig Communicator & Soundboard (Monolith tools/)"],["carsim","3d","CARSIM 3D","3D Car Physics & Driving Simulator (backup-20261120)"],["metropolis","3d","METROPOLIS.SIM","Procedural City & 10,000-Agent Traffic Simulator (backup-20261120)"],["world","3d","INFINITE WORLDS","Procedural 3D Universe Explorer (backup-20261120)"],["sphere","3d","SPHERE 3D HUB","3D Spatial Personal Content Sphere (Monolith History)"],["dandd","3d","D&D MINIATURE FORGE","3D Printable Miniature Forge & GLB Vault (Monolith info/DandD)"],["syntropy","3d","SYNTROPY FLOW","Anti-Entropic Procedural Crystallization (Monolith info/flow)"],["pixelworld","3d","PIXELWORLD","Generative Media Runtime (Monolith info/fun)"],["dweebs-orig","3d","DWEEBS ORIGINAL","Original Rapier3D + Three.js Dweebs Build (Monolith)"],["creature","3d","CREATURE 3D","Interactive 3D Creature Companion (Monolith History)"],["forma-orig","3d","FORMA STUDIO ORIGINAL","Original Forma 3D Prefab Studio Export (Monolith)"],["kitbash-orig","3d","KITBASH 3D ORIGINAL","Original Kitbash Modular Camp Export (Monolith)"],["evergrove","3d","EVERGROVE","Interactive World & Grove Environment (Monolith History)"],["unified","3d","UNIFIED FRONTIER","Persistent Frontier & Singularity World (Monolith History)"],["journal-orig","3d","JOURNAL ORIGINAL","Original 7-Act Sand Dune & 42 Crypt Experience (Monolith)"],["omnexx-orig","ai","OMNEXX ORIGINAL","Original Neo-Cybernetic Agent Terminal (Monolith)"],["director","ai","DIRECTOR CONSOLE","Multi-Agent Orchestrator, Key Pool & Model Router (Monolith History)"],["smartbot","ai","SMART BOT // ALEXA","Brain Blast & Smart Bot Amazon Alexa AI Voice Skill Console (VPS)"],["swarmconnect-orig","ai","SWARMCONNECT ORIGINAL","Original Next.js Multi-Provider AI Router & Memory Gateway (VPS)"],["swarmagents-orig","ai","SWARMAGENTS ORIGINAL","Original Next.js SwarmAgents Interface & Library (Monolith)"],["hercules","ai","HERCULES","Autonomous AI Agent Swarm Game Dev Studio (Monolith History)"],["adaptivelearn","ai","ADAPTIVELEARN","Adaptive AI Curriculum & Mastery Platform (Monolith History)"],["anxiety","ai","ANXIETY RELIEF","Context-Aware Grounding & Micro-Challenge Companion (Monolith History)"],["roadmap","ai","TIMELINE // ROADMAP","AI Cognitive Timeline, Mood & Goal Analyzer (Monolith History)"],["whatisbest","ai","WHATISBEST","AI Comparison & Decision Matrix (Monolith History)"],["aria","ai","ARIA","AI Assistant & Interactive Interface (Monolith History)"],["aicoach","ai","AICOACH","Personal & Performance AI Coach (Monolith History)"],["spider-connect","ai","SPIDER CONNECT","Agent & Device Mesh Interface (Mac Original)"],["clipper","ai","VIDEO CLIPPER","AI Highlight Timestamp & Clip Finder (Monolith History)"],["loop","ai","THE LOOP","Infinite 3D Virality Matrix & Discovery Engine (Monolith History)"],["notes","originals","NOTES VAULT","Multi-Workspace Notes & File Vault (Click all 4 corners to unlock)"],["allinone","originals","ALLINONE // DRIFT AI","Unified Nutrition, Habits, Goals & AI Life Planner (VPS)"],["guinea","originals","PIGGY CAM // GUINEA","Live Guinea Pig Activity Monitor, Cage Light & Audio Portal (VPS)"],["mynow-orig","originals","MYNOW ORIGINAL","Multimango Continuous Tally Board & Ribbon Chart (Monolith)"],["monk","originals","MONK STREAM","Meditative Thought Stream & Zen AI Sanctuary (Monolith History)"],["goals","originals","JUSTGOALS","Goal Trees, Habits & Gamified Planning (Monolith History)"],["fade","originals","FADE // MYNOW V1","Early MyNow Workspace & Ambient UI (Monolith History)"],["bucket","originals","BUCKET","Bucket List & Idea Capture Board (Monolith History)"],["cal","originals","CALENDAR // CAL","Time-Blocking & Schedule Workspace (Monolith History)"],["curaitor","originals","CURAITOR","AI Curation & Discovery Engine (Mac Original)"],["turbotoolbox","originals","TURBOTOOLBOX","Developer & Creator Utility Suite (Mac Original)"],["myainow","originals","MYAINOW","AI Workflow & Instant Workspace (Mac Original)"],["mynow-extension","originals","RIPE / MYNOW EXT","Interactive Browser Extension Popup Demo (Monolith History)"],["ourai","originals","OURAI","Collaborative AI Hub (Mac Original)"],["smartworkai","originals","SMARTWORKAI","AI Productivity & Automation (Mac Original)"],["earnwithai","originals","EARNWITHAI","AI Opportunity & Monetization Lab (Mac Original)"],["sugar","originals","SUGAR","Lightweight Web Companion App (Monolith History)"],["info","originals","YAEGER.INFO ARCHIVE","Original Portfolio & Systems Hub (Monolith apps/info)"],["dashboard","originals","MANIFEST DASHBOARD","Original Manifest & Operations Dashboard (Monolith info/dashboard)"]].map(([U,L,b,k])=>({id:`orig-${U}`,cat:L,title:b,subtitle:k,badge:"ORIGINAL CODE",tierBadge:"LiteLLM Bridged",render:()=>z.jsx(TC,{slug:U,title:b})}))],y=S.filter(U=>{if(!(a==="all"||U.cat===a))return!1;const b=c.trim().toLowerCase();return b?U.title.toLowerCase().includes(b)||U.subtitle.toLowerCase().includes(b)||U.id.toLowerCase().includes(b):!0});return z.jsxs("div",{className:"min-h-screen bg-[#05070e] text-slate-100 relative overflow-x-hidden",children:[z.jsx("div",{className:"pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(0,229,255,0.10),transparent_40%),radial-gradient(circle_at_80%_20%,rgba(255,46,147,0.08),transparent_40%)]"}),z.jsxs("header",{className:"sticky top-0 z-40 border-b border-slate-800/80 bg-[#05070e]/85 backdrop-blur-xl",children:[z.jsxs("div",{className:"mx-auto max-w-[1600px] px-4 py-3 flex flex-wrap items-center justify-between gap-3",children:[z.jsxs("div",{className:"flex items-center gap-3",children:[z.jsx("div",{className:"h-9 w-9 rounded-xl bg-gradient-to-br from-cyan-400 via-emerald-400 to-amber-300 flex items-center justify-center text-black font-display font-black text-sm shadow-[0_0_20px_rgba(0,229,255,0.35)]",children:"Y42"}),z.jsxs("div",{children:[z.jsx("h1",{className:"font-display text-base sm:text-lg font-black tracking-wider text-white",children:"YAEGER // SHOWCASE ARENA"}),z.jsxs("p",{className:"text-[11px] font-mono text-slate-400",children:["Wah gwaan! ",S.length," live app pods from Monolith + Mac running from yaegerbomb42.github.io."]})]})]}),z.jsxs("div",{className:"flex flex-wrap items-center gap-2 font-mono text-[11px]",children:[z.jsxs("a",{href:"https://www.amazon.com/dp/B0HJB59YCX",target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center gap-1.5 rounded-full px-3 py-1 border border-amber-400/50 bg-amber-950/60 text-amber-200 hover:bg-amber-400 hover:text-black transition",children:[z.jsx(dx,{className:"w-3 h-3"}),"BOOK: DO YOU MIND? (AMAZON)",z.jsx(xE,{className:"w-2.5 h-2.5"})]}),z.jsx("a",{href:"/media/do_you_mind_book.pdf",target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center gap-1 rounded-full px-2.5 py-1 border border-slate-700 bg-slate-900/90 text-slate-300 hover:border-amber-300 hover:text-amber-200 transition",children:"PDF PREVIEW"}),z.jsxs("span",{className:`inline-flex items-center gap-1.5 rounded-full px-3 py-1 border ${o!=null&&o.litellm?"bg-emerald-950/60 border-emerald-500/40 text-emerald-300":"bg-amber-950/60 border-amber-500/40 text-amber-300"}`,children:[z.jsx(UE,{className:"w-3 h-3 animate-pulse"}),o!=null&&o.litellm?`VPS LITELLM ONLINE · GROQ(${o.providers.groq}) · MISTRAL(${o.providers.mistral}) · NVIDIA(${o.providers.nvidia})`:"CONNECTING ORACLE VPS..."]})]})]}),z.jsxs("div",{className:"mx-auto max-w-[1600px] px-4 pb-3 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-2.5",children:[z.jsx("div",{className:"flex items-center gap-1.5 overflow-x-auto",children:[["all",`ALL ARENA PODS (${S.length})`],["arcade","ARCADE & MEDIA"],["3d","3D & WORLDS"],["ai","AI & AGENTS"],["originals","MAC & TOOLS"]].map(([U,L])=>z.jsx("button",{type:"button",onClick:()=>s(U),className:`px-3 py-1.5 rounded-lg font-mono text-xs shrink-0 cursor-pointer transition ${a===U?"bg-cyan-400 text-black font-bold":"bg-slate-900/90 text-slate-300 border border-slate-800 hover:border-cyan-400/40"}`,children:L},U))}),z.jsx("div",{className:"flex items-center gap-2 flex-1 max-w-md",children:z.jsxs("div",{className:"relative flex-1",children:[z.jsx(zE,{className:"w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"}),z.jsx("input",{value:c,onChange:U=>f(U.target.value),placeholder:`Filter ${S.length} apps (e.g. carsim, notes, stickshot)...`,className:"w-full rounded-lg bg-slate-900/90 border border-slate-700/80 pl-8 pr-3 py-1.5 text-xs text-white focus:border-cyan-400 outline-none"})]})}),z.jsxs("form",{onSubmit:A,className:"flex items-center gap-2 flex-1 max-w-xl",children:[z.jsxs("div",{className:"relative flex-1",children:[z.jsx(hE,{className:"w-3.5 h-3.5 text-cyan-400 absolute left-3 top-1/2 -translate-y-1/2"}),z.jsx("input",{value:m,onChange:U=>g(U.target.value),placeholder:"Ask the Smart Router anything (auto-routes Groq / Mistral / NVIDIA)...",className:"w-full rounded-lg bg-slate-900/90 border border-slate-700/80 pl-8 pr-3 py-1.5 text-xs text-white focus:border-cyan-400 outline-none"})]}),z.jsxs("button",{type:"submit",disabled:x,className:"px-3 py-1.5 rounded-lg bg-gradient-to-r from-cyan-400 to-emerald-400 text-black font-mono text-xs font-bold flex items-center gap-1 cursor-pointer shrink-0",children:[z.jsx(dr,{className:"w-3.5 h-3.5"})," ",x?"ROUTING...":"SMART ASK",z.jsx(mx,{className:"w-3 h-3"})]})]})]}),v&&z.jsx("div",{className:"mx-auto max-w-[1600px] px-4 pb-3",children:z.jsxs("div",{className:"rounded-xl border border-cyan-500/30 bg-slate-950/90 p-3 text-xs flex items-start justify-between gap-3",children:[z.jsxs("div",{className:"space-y-1",children:[z.jsxs("div",{className:"font-mono text-[10px] text-cyan-300 flex items-center gap-1",children:[z.jsx(_x,{className:"w-3 h-3"})," ROUTED: ",v.route]}),z.jsx("p",{className:"text-slate-200 whitespace-pre-wrap",children:v.text})]}),z.jsx("button",{type:"button",onClick:()=>p(null),className:"text-slate-400 hover:text-white font-mono text-xs cursor-pointer",children:"[X]"})]})})]}),z.jsx("main",{className:"mx-auto max-w-[1600px] p-4 sm:p-6",children:z.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5",children:y.map(U=>z.jsx(JE,{id:U.id,title:U.title,subtitle:U.subtitle,badge:U.badge,tierBadge:U.tierBadge,expanded:d===U.id,onToggleExpand:E,children:U.render()},U.id))})})]})}ZM.createRoot(document.getElementById("root")).render(z.jsx(Bt.StrictMode,{children:z.jsx(AC,{})}));
