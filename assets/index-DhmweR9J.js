(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const c of document.querySelectorAll('link[rel="modulepreload"]'))s(c);new MutationObserver(c=>{for(const f of c)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function a(c){const f={};return c.integrity&&(f.integrity=c.integrity),c.referrerPolicy&&(f.referrerPolicy=c.referrerPolicy),c.crossOrigin==="use-credentials"?f.credentials="include":c.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(c){if(c.ep)return;c.ep=!0;const f=a(c);fetch(c.href,f)}})();var ed={exports:{}},$o={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var j_;function LM(){if(j_)return $o;j_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function a(s,c,f){var h=null;if(f!==void 0&&(h=""+f),c.key!==void 0&&(h=""+c.key),"key"in c){f={};for(var d in c)d!=="key"&&(f[d]=c[d])}else f=c;return c=f.ref,{$$typeof:o,type:s,key:h,ref:c!==void 0?c:null,props:f}}return $o.Fragment=e,$o.jsx=a,$o.jsxs=a,$o}var q_;function OM(){return q_||(q_=1,ed.exports=LM()),ed.exports}var I=OM(),nd={exports:{}},re={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Y_;function PM(){if(Y_)return re;Y_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),a=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),c=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),_=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),M=Symbol.iterator;function E(D){return D===null||typeof D!="object"?null:(D=M&&D[M]||D["@@iterator"],typeof D=="function"?D:null)}var T={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,y={};function O(D,Z,_t){this.props=D,this.context=Z,this.refs=y,this.updater=_t||T}O.prototype.isReactComponent={},O.prototype.setState=function(D,Z){if(typeof D!="object"&&typeof D!="function"&&D!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,D,Z,"setState")},O.prototype.forceUpdate=function(D){this.updater.enqueueForceUpdate(this,D,"forceUpdate")};function L(){}L.prototype=O.prototype;function A(D,Z,_t){this.props=D,this.context=Z,this.refs=y,this.updater=_t||T}var X=A.prototype=new L;X.constructor=A,S(X,O.prototype),X.isPureReactComponent=!0;var F=Array.isArray;function P(){}var G={H:null,A:null,T:null,S:null},R=Object.prototype.hasOwnProperty;function w(D,Z,_t){var ht=_t.ref;return{$$typeof:o,type:D,key:Z,ref:ht!==void 0?ht:null,props:_t}}function B(D,Z){return w(D.type,Z,D.props)}function ot(D){return typeof D=="object"&&D!==null&&D.$$typeof===o}function rt(D){var Z={"=":"=0",":":"=2"};return"$"+D.replace(/[=:]/g,function(_t){return Z[_t]})}var Q=/\/+/g;function ut(D,Z){return typeof D=="object"&&D!==null&&D.key!=null?rt(""+D.key):Z.toString(36)}function j(D){switch(D.status){case"fulfilled":return D.value;case"rejected":throw D.reason;default:switch(typeof D.status=="string"?D.then(P,P):(D.status="pending",D.then(function(Z){D.status==="pending"&&(D.status="fulfilled",D.value=Z)},function(Z){D.status==="pending"&&(D.status="rejected",D.reason=Z)})),D.status){case"fulfilled":return D.value;case"rejected":throw D.reason}}throw D}function st(D,Z,_t,ht,bt){var kt=typeof D;(kt==="undefined"||kt==="boolean")&&(D=null);var Nt=!1;if(D===null)Nt=!0;else switch(kt){case"bigint":case"string":case"number":Nt=!0;break;case"object":switch(D.$$typeof){case o:case e:Nt=!0;break;case v:return Nt=D._init,st(Nt(D._payload),Z,_t,ht,bt)}}if(Nt)return bt=bt(D),Nt=ht===""?"."+ut(D,0):ht,F(bt)?(_t="",Nt!=null&&(_t=Nt.replace(Q,"$&/")+"/"),st(bt,Z,_t,"",function(se){return se})):bt!=null&&(ot(bt)&&(bt=B(bt,_t+(bt.key==null||D&&D.key===bt.key?"":(""+bt.key).replace(Q,"$&/")+"/")+Nt)),Z.push(bt)),1;Nt=0;var Rt=ht===""?".":ht+":";if(F(D))for(var It=0;It<D.length;It++)ht=D[It],kt=Rt+ut(ht,It),Nt+=st(ht,Z,_t,kt,bt);else if(It=E(D),typeof It=="function")for(D=It.call(D),It=0;!(ht=D.next()).done;)ht=ht.value,kt=Rt+ut(ht,It++),Nt+=st(ht,Z,_t,kt,bt);else if(kt==="object"){if(typeof D.then=="function")return st(j(D),Z,_t,ht,bt);throw Z=String(D),Error("Objects are not valid as a React child (found: "+(Z==="[object Object]"?"object with keys {"+Object.keys(D).join(", ")+"}":Z)+"). If you meant to render a collection of children, use an array instead.")}return Nt}function J(D,Z,_t){if(D==null)return D;var ht=[],bt=0;return st(D,ht,"","",function(kt){return Z.call(_t,kt,bt++)}),ht}function xt(D){if(D._status===-1){var Z=D._result,_t=Z();_t.then(function(ht){(D._status===0||D._status===-1)&&(D._status=1,D._result=ht,_t.status===void 0&&(_t.status="fulfilled",_t.value=ht))},function(ht){(D._status===0||D._status===-1)&&(D._status=2,D._result=ht,_t.status===void 0&&(_t.status="rejected",_t.reason=ht))}),D._status===-1&&(D._status=0,D._result=_t)}if(D._status===1)return D._result.default;throw D._result}var St=typeof reportError=="function"?reportError:function(D){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var Z=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof D=="object"&&D!==null&&typeof D.message=="string"?String(D.message):String(D),error:D});if(!window.dispatchEvent(Z))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",D);return}console.error(D)};function Bt(D){var Z=G.T,_t={};_t.types=Z!==null?Z.types:null,G.T=_t;try{var ht=D(),bt=G.S;bt!==null&&bt(_t,ht),typeof ht=="object"&&ht!==null&&typeof ht.then=="function"&&ht.then(P,St)}catch(kt){St(kt)}finally{Z!==null&&_t.types!==null&&(Z.types=_t.types),G.T=Z}}function ae(D){var Z=G.T;if(Z!==null){var _t=Z.types;_t===null?Z.types=[D]:_t.indexOf(D)===-1&&_t.push(D)}else Bt(ae.bind(null,D))}var be={map:J,forEach:function(D,Z,_t){J(D,function(){Z.apply(this,arguments)},_t)},count:function(D){var Z=0;return J(D,function(){Z++}),Z},toArray:function(D){return J(D,function(Z){return Z})||[]},only:function(D){if(!ot(D))throw Error("React.Children.only expected to receive a single React element child.");return D}};return re.Activity=m,re.Children=be,re.Component=O,re.Fragment=a,re.Profiler=c,re.PureComponent=A,re.StrictMode=s,re.Suspense=p,re.ViewTransition=x,re.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=G,re.__COMPILER_RUNTIME={__proto__:null,c:function(D){return G.H.useMemoCache(D)}},re.addTransitionType=ae,re.cache=function(D){return function(){return D.apply(null,arguments)}},re.cacheSignal=function(){return null},re.cloneElement=function(D,Z,_t){if(D==null)throw Error("The argument must be a React element, but you passed "+D+".");var ht=S({},D.props),bt=D.key;if(Z!=null)for(kt in Z.key!==void 0&&(bt=""+Z.key),Z)!R.call(Z,kt)||kt==="key"||kt==="__self"||kt==="__source"||kt==="ref"&&Z.ref===void 0||(ht[kt]=Z[kt]);var kt=arguments.length-2;if(kt===1)ht.children=_t;else if(1<kt){for(var Nt=Array(kt),Rt=0;Rt<kt;Rt++)Nt[Rt]=arguments[Rt+2];ht.children=Nt}return w(D.type,bt,ht)},re.createContext=function(D){return D={$$typeof:h,_currentValue:D,_currentValue2:D,_threadCount:0,Provider:null,Consumer:null},D.Provider=D,D.Consumer={$$typeof:f,_context:D},D},re.createElement=function(D,Z,_t){var ht,bt={},kt=null;if(Z!=null)for(ht in Z.key!==void 0&&(kt=""+Z.key),Z)R.call(Z,ht)&&ht!=="key"&&ht!=="__self"&&ht!=="__source"&&(bt[ht]=Z[ht]);var Nt=arguments.length-2;if(Nt===1)bt.children=_t;else if(1<Nt){for(var Rt=Array(Nt),It=0;It<Nt;It++)Rt[It]=arguments[It+2];bt.children=Rt}if(D&&D.defaultProps)for(ht in Nt=D.defaultProps,Nt)bt[ht]===void 0&&(bt[ht]=Nt[ht]);return w(D,kt,bt)},re.createRef=function(){return{current:null}},re.forwardRef=function(D){return{$$typeof:d,render:D}},re.isValidElement=ot,re.lazy=function(D){return{$$typeof:v,_payload:{_status:-1,_result:D},_init:xt}},re.memo=function(D,Z){return{$$typeof:_,type:D,compare:Z===void 0?null:Z}},re.startTransition=Bt,re.unstable_useCacheRefresh=function(){return G.H.useCacheRefresh()},re.use=function(D){return G.H.use(D)},re.useActionState=function(D,Z,_t){return G.H.useActionState(D,Z,_t)},re.useCallback=function(D,Z){return G.H.useCallback(D,Z)},re.useContext=function(D){return G.H.useContext(D)},re.useDebugValue=function(){},re.useDeferredValue=function(D,Z){return G.H.useDeferredValue(D,Z)},re.useEffect=function(D,Z){return G.H.useEffect(D,Z)},re.useEffectEvent=function(D){return G.H.useEffectEvent(D)},re.useId=function(){return G.H.useId()},re.useImperativeHandle=function(D,Z,_t){return G.H.useImperativeHandle(D,Z,_t)},re.useInsertionEffect=function(D,Z){return G.H.useInsertionEffect(D,Z)},re.useLayoutEffect=function(D,Z){return G.H.useLayoutEffect(D,Z)},re.useMemo=function(D,Z){return G.H.useMemo(D,Z)},re.useOptimistic=function(D,Z){return G.H.useOptimistic(D,Z)},re.useReducer=function(D,Z,_t){return G.H.useReducer(D,Z,_t)},re.useRef=function(D){return G.H.useRef(D)},re.useState=function(D){return G.H.useState(D)},re.useSyncExternalStore=function(D,Z,_t){return G.H.useSyncExternalStore(D,Z,_t)},re.useTransition=function(){return G.H.useTransition()},re.version="19.3.1",re}var W_;function Ap(){return W_||(W_=1,nd.exports=PM()),nd.exports}var Ht=Ap(),id={exports:{}},tl={},ad={exports:{}},rd={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Z_;function zM(){return Z_||(Z_=1,(function(o){function e(j,st){var J=j.length;j.push(st);t:for(;0<J;){var xt=J-1>>>1,St=j[xt];if(0<c(St,st))j[xt]=st,j[J]=St,J=xt;else break t}}function a(j){return j.length===0?null:j[0]}function s(j){if(j.length===0)return null;var st=j[0],J=j.pop();if(J!==st){j[0]=J;t:for(var xt=0,St=j.length,Bt=St>>>1;xt<Bt;){var ae=2*(xt+1)-1,be=j[ae],D=ae+1,Z=j[D];if(0>c(be,J))D<St&&0>c(Z,be)?(j[xt]=Z,j[D]=J,xt=D):(j[xt]=be,j[ae]=J,xt=ae);else if(D<St&&0>c(Z,J))j[xt]=Z,j[D]=J,xt=D;else break t}}return st}function c(j,st){var J=j.sortIndex-st.sortIndex;return J!==0?J:j.id-st.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var p=[],_=[],v=1,m=null,x=3,M=!1,E=!1,T=!1,S=!1,y=typeof setTimeout=="function"?setTimeout:null,O=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;function A(j){for(var st=a(_);st!==null;){if(st.callback===null)s(_);else if(st.startTime<=j)s(_),st.sortIndex=st.expirationTime,e(p,st);else break;st=a(_)}}function X(j){if(T=!1,A(j),!E)if(a(p)!==null)E=!0,F||(F=!0,ot());else{var st=a(_);st!==null&&ut(X,st.startTime-j)}}var F=!1,P=-1,G=5,R=-1;function w(){return S?!0:!(o.unstable_now()-R<G)}function B(){if(S=!1,F){var j=o.unstable_now();R=j;var st=!0;try{t:{E=!1,T&&(T=!1,O(P),P=-1),M=!0;var J=x;try{e:{for(A(j),m=a(p);m!==null&&!(m.expirationTime>j&&w());){var xt=m.callback;if(typeof xt=="function"){m.callback=null,x=m.priorityLevel;var St=xt(m.expirationTime<=j);if(j=o.unstable_now(),typeof St=="function"){m.callback=St,A(j),st=!0;break e}m===a(p)&&s(p),A(j)}else s(p);m=a(p)}if(m!==null)st=!0;else{var Bt=a(_);Bt!==null&&ut(X,Bt.startTime-j),st=!1}}break t}finally{m=null,x=J,M=!1}st=void 0}}finally{st?ot():F=!1}}}var ot;if(typeof L=="function")ot=function(){L(B)};else if(typeof MessageChannel<"u"){var rt=new MessageChannel,Q=rt.port2;rt.port1.onmessage=B,ot=function(){Q.postMessage(null)}}else ot=function(){y(B,0)};function ut(j,st){P=y(function(){j(o.unstable_now())},st)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(j){j.callback=null},o.unstable_forceFrameRate=function(j){0>j||125<j?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):G=0<j?Math.floor(1e3/j):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(j){switch(x){case 1:case 2:case 3:var st=3;break;default:st=x}var J=x;x=st;try{return j()}finally{x=J}},o.unstable_requestPaint=function(){S=!0},o.unstable_runWithPriority=function(j,st){switch(j){case 1:case 2:case 3:case 4:case 5:break;default:j=3}var J=x;x=j;try{return st()}finally{x=J}},o.unstable_scheduleCallback=function(j,st,J){var xt=o.unstable_now();switch(typeof J=="object"&&J!==null?(J=J.delay,J=typeof J=="number"&&0<J?xt+J:xt):J=xt,j){case 1:var St=-1;break;case 2:St=250;break;case 5:St=1073741823;break;case 4:St=1e4;break;default:St=5e3}return St=J+St,j={id:v++,callback:st,priorityLevel:j,startTime:J,expirationTime:St,sortIndex:-1},J>xt?(j.sortIndex=J,e(_,j),a(p)===null&&j===a(_)&&(T?(O(P),P=-1):T=!0,ut(X,J-xt))):(j.sortIndex=St,e(p,j),E||M||(E=!0,F||(F=!0,ot()))),j},o.unstable_shouldYield=w,o.unstable_wrapCallback=function(j){var st=x;return function(){var J=x;x=st;try{return j.apply(this,arguments)}finally{x=J}}}})(rd)),rd}var K_;function IM(){return K_||(K_=1,ad.exports=zM()),ad.exports}var sd={exports:{}},Un={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Q_;function BM(){if(Q_)return Un;Q_=1;var o=Ap();function e(v){var m="https://react.dev/errors/"+v;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)m+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+v+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function a(){}var s={d:{f:a,r:function(){throw Error(e(522))},D:a,C:a,L:a,m:a,X:a,S:a,M:a},p:0,findDOMNode:null},c=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(v,m,x){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:c,key:M==null?null:M===h?h:""+M,children:v,containerInfo:m,implementation:x}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function _(v,m){if(v==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return Un.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Un.browser=function(v){return{$$typeof:f,_reason:v}},Un.createPortal=function(v,m){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(e(299));return d(v,m,null,x)},Un.flushSync=function(v){var m=p.T,x=s.p;try{if(p.T=null,s.p=2,v)return v()}finally{p.T=m,s.p=x,s.d.f()}},Un.preconnect=function(v,m){typeof v=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,s.d.C(v,m))},Un.prefetchDNS=function(v){typeof v=="string"&&s.d.D(v)},Un.preinit=function(v,m){if(typeof v=="string"&&m&&typeof m.as=="string"){var x=m.as,M=_(x,m.crossOrigin),E=typeof m.integrity=="string"?m.integrity:void 0,T=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;x==="style"?s.d.S(v,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:M,integrity:E,fetchPriority:T}):x==="script"&&s.d.X(v,{crossOrigin:M,integrity:E,fetchPriority:T,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},Un.preinitModule=function(v,m){if(typeof v=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var x=_(m.as,m.crossOrigin);s.d.M(v,{crossOrigin:x,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&s.d.M(v)},Un.preload=function(v,m){if(typeof v=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var x=m.as,M=_(x,m.crossOrigin);s.d.L(v,x,{crossOrigin:M,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},Un.preloadModule=function(v,m){if(typeof v=="string")if(m){var x=_(m.as,m.crossOrigin);s.d.m(v,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:x,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else s.d.m(v)},Un.requestFormReset=function(v){s.d.r(v)},Un.unstable_batchedUpdates=function(v,m){return v(m)},Un.useFormState=function(v,m,x){return p.H.useFormState(v,m,x)},Un.useFormStatus=function(){return p.H.useHostTransitionStatus()},Un.version="19.3.1",Un}var J_;function FM(){if(J_)return sd.exports;J_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),sd.exports=BM(),sd.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $_;function HM(){if($_)return tl;$_=1;var o=IM(),e=Ap(),a=FM();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var i=2;i<arguments.length;i++)n+="&args[]="+encodeURIComponent(arguments[i])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function c(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,i=n;i&&!i.alternate;)n=i,(n.flags&4098)!==0&&(t=n.return),i=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(f(t)!==t)throw Error(s(188))}function _(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(s(188));return n!==t?null:t}for(var i=t,r=n;;){var l=i.return;if(l===null)break;var u=l.alternate;if(u===null){if(r=l.return,r!==null){i=r;continue}break}if(l.child===u.child){for(u=l.child;u;){if(u===i)return p(l),t;if(u===r)return p(l),n;u=u.sibling}throw Error(s(188))}if(i.return!==r.return)i=l,r=u;else{for(var g=!1,b=l.child;b;){if(b===i){g=!0,i=l,r=u;break}if(b===r){g=!0,r=l,i=u;break}b=b.sibling}if(!g){for(b=u.child;b;){if(b===i){g=!0,i=u,r=l;break}if(b===r){g=!0,r=u,i=l;break}b=b.sibling}if(!g)throw Error(s(189))}}if(i.alternate!==r)throw Error(s(190))}if(i.tag!==3)throw Error(s(188));return i.stateNode.current===i?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function m(t,n,i,r,l,u){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&i(t,r,l,u)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&m(t.child,n,i,r,l,u))return!0;t=t.sibling}return!1}function x(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function E(t){var n=[null,null],i=x(t);return i===null||T(n,t,i.child,{foundSelf:!1}),n}function T(t,n,i,r){for(;i!==null;){if(i===n)r.foundSelf=!0;else if(i.tag===5||i.tag===27||i.tag===6){if(r.foundSelf)return t[1]=i,!0;t[0]=i}else if((i.tag!==22||i.memoizedState===null)&&T(t,n,i.child,r))return!0;i=i.sibling}return!1}function S(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var y=null,O=null;function L(t,n,i){return t===i?!0:t===n?(y=t,!0):!1}function A(t,n,i){return t===i?(O=t,!1):t===n?(O!==null&&(y=t),!0):!1}function X(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function F(t,n,i){for(var r=0,l=t;l;l=i(l))r++;l=0;for(var u=n;u;u=i(u))l++;for(;0<r-l;)t=i(t),r--;for(;0<l-r;)n=i(n),l--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=i(t),n=i(n)}return null}var P=Object.assign,G=Symbol.for("react.element"),R=Symbol.for("react.transitional.element"),w=Symbol.for("react.portal"),B=Symbol.for("react.fragment"),ot=Symbol.for("react.strict_mode"),rt=Symbol.for("react.profiler"),Q=Symbol.for("react.consumer"),ut=Symbol.for("react.context"),j=Symbol.for("react.forward_ref"),st=Symbol.for("react.suspense"),J=Symbol.for("react.suspense_list"),xt=Symbol.for("react.memo"),St=Symbol.for("react.lazy"),Bt=Symbol.for("react.activity"),ae=Symbol.for("react.legacy_hidden"),be=Symbol.for("react.memo_cache_sentinel"),D=Symbol.for("react.view_transition"),Z=Symbol.for("react.recoverable"),_t=Symbol.iterator;function ht(t){return t===null||typeof t!="object"?null:(t=_t&&t[_t]||t["@@iterator"],typeof t=="function"?t:null)}var bt=Symbol.for("react.client.reference");function kt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===bt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case B:return"Fragment";case rt:return"Profiler";case ot:return"StrictMode";case st:return"Suspense";case J:return"SuspenseList";case Bt:return"Activity";case D:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case w:return"Portal";case ut:return t.displayName||"Context";case Q:return(t._context.displayName||"Context")+".Consumer";case j:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case xt:return n=t.displayName||null,n!==null?n:kt(t.type)||"Memo";case St:n=t._payload,t=t._init;try{return kt(t(n))}catch{}}return null}var Nt=Array.isArray,Rt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,It=a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,se={pending:!1,data:null,method:null,action:null},V=[],dn=-1;function oe(t){return{current:t}}function Qt(t){0>dn||(t.current=V[dn],V[dn]=null,dn--)}function Ct(t,n){dn++,V[dn]=t.current,t.current=n}var xe=oe(null),qt=oe(null),U=oe(null),C=oe(null);function it(t,n){switch(Ct(U,n),Ct(qt,t),Ct(xe,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?t_(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=t_(n),t=e_(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Qt(xe),Ct(xe,t)}function gt(){Qt(xe),Qt(qt),Qt(U)}function yt(t){var n=t.memoizedState;n!==null&&(Us._currentValue=n.memoizedState,Ct(C,t)),n=xe.current;var i=e_(n,t.type);n!==i&&(Ct(qt,t),Ct(xe,i))}function mt(t){qt.current===t&&(Qt(xe),Qt(qt)),C.current===t&&(Qt(C),Us._currentValue=se)}var jt,Lt;function Wt(t){if(jt===void 0)try{throw Error()}catch(i){var n=i.stack.trim().match(/\n( *(at )?)/);jt=n&&n[1]||"",Lt=-1<i.stack.indexOf(`
    at`)?" (<anonymous>)":-1<i.stack.indexOf("@")?"@unknown:0:0":""}return`
`+jt+t+Lt}var $t=!1;function Mt(t,n){if(!t||$t)return"";$t=!0;var i=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var pt=function(){throw Error()};if(Object.defineProperty(pt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(pt,[])}catch(wt){var q=wt}Reflect.construct(t,[],pt)}else{try{pt.call()}catch(wt){q=wt}pt=!1;try{var et=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),pt=!0,new t}finally{pt&&(et!==void 0?Object.defineProperty(t.prototype,"props",et):delete t.prototype.props)}}}else{try{throw Error()}catch(wt){q=wt}(pt=t())&&typeof pt.catch=="function"&&pt.catch(function(){})}}catch(wt){if(wt&&q&&typeof wt.stack=="string")return[wt.stack,q.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=r.DetermineComponentFrameRoot(),g=u[0],b=u[1];if(g&&b){var z=g.split(`
`),W=b.split(`
`);for(l=r=0;r<z.length&&!z[r].includes("DetermineComponentFrameRoot");)r++;for(;l<W.length&&!W[l].includes("DetermineComponentFrameRoot");)l++;if(r===z.length||l===W.length)for(r=z.length-1,l=W.length-1;1<=r&&0<=l&&z[r]!==W[l];)l--;for(;1<=r&&0<=l;r--,l--)if(z[r]!==W[l]){if(r!==1||l!==1)do if(r--,l--,0>l||z[r]!==W[l]){var at=`
`+z[r].replace(" at new "," at ");return t.displayName&&at.includes("<anonymous>")&&(at=at.replace("<anonymous>",t.displayName)),at}while(1<=r&&0<=l);break}}}finally{$t=!1,Error.prepareStackTrace=i}return(i=t?t.displayName||t.name:"")?Wt(i):""}function Vt(t,n){switch(t.tag){case 26:case 27:case 5:return Wt(t.type);case 16:return Wt("Lazy");case 13:return t.child!==n&&n!==null?Wt("Suspense Fallback"):Wt("Suspense");case 19:return Wt("SuspenseList");case 0:case 15:return Mt(t.type,!1);case 11:return Mt(t.type.render,!1);case 1:return Mt(t.type,!0);case 31:return Wt("Activity");case 30:return Wt("ViewTransition");default:return""}}function te(t){try{var n="",i=null;do n+=Vt(t,i),i=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var ne=Object.prototype.hasOwnProperty,Gt=o.unstable_scheduleCallback,me=o.unstable_cancelCallback,ce=o.unstable_shouldYield,Be=o.unstable_requestPaint,k=o.unstable_now,Pt=o.unstable_getCurrentPriorityLevel,ft=o.unstable_ImmediatePriority,vt=o.unstable_UserBlockingPriority,Ot=o.unstable_NormalPriority,zt=o.unstable_LowPriority,le=o.unstable_IdlePriority,Ke=o.log,vn=o.unstable_setDisableYieldValue,Te=null,We=null;function xn(t){if(typeof Ke=="function"&&vn(t),We&&typeof We.setStrictMode=="function")try{We.setStrictMode(Te,t)}catch{}}var On=Math.clz32?Math.clz32:oo,vl=Math.log,Ji=Math.LN2;function oo(t){return t>>>=0,t===0?32:31-(vl(t)/Ji|0)|0}var hr=256,dr=262144,$i=4194304;function Pi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function ta(t,n,i){var r=t.pendingLanes;if(r===0)return 0;var l=0,u=t.suspendedLanes,g=t.pingedLanes;t=t.warmLanes;var b=r&134217727;return b!==0?(r=b&~u,r!==0?l=Pi(r):(g&=b,g!==0?l=Pi(g):i||(i=b&~t,i!==0&&(l=Pi(i))))):(b=r&~u,b!==0?l=Pi(b):g!==0?l=Pi(g):i||(i=r&~t,i!==0&&(l=Pi(i)))),l===0?0:n!==0&&n!==l&&(n&u)===0&&(u=l&-l,i=n&-n,u>=i||u===32&&(i&4194048)!==0)?n:l}function Aa(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function lo(t,n){(n&8)!==0&&(n|=n&32);var i=t.entangledLanes;if(i!==0)for(t=t.entanglements,i&=n;0<i;){var r=31-On(i),l=1<<r;n|=t[r],i&=~l}return n}function Cu(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function xl(){var t=$i;return $i<<=1,($i&62914560)===0&&($i=4194304),t}function co(t){for(var n=[],i=0;31>i;i++)n.push(t);return n}function pr(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function wu(t,n,i,r,l,u){var g=t.pendingLanes;t.pendingLanes=i,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=i,t.entangledLanes&=i,t.errorRecoveryDisabledLanes&=i,t.shellSuspendCounter=0;var b=t.entanglements,z=t.expirationTimes,W=t.hiddenUpdates;for(i=g&~i;0<i;){var at=31-On(i),pt=1<<at;b[at]=0,z[at]=-1;var q=W[at];if(q!==null)for(W[at]=null,at=0;at<q.length;at++){var et=q[at];et!==null&&(et.lane&=-536870913)}i&=~pt}r!==0&&yl(t,r,0),u!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=u&~(g&~n))}function yl(t,n,i){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-On(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|i&261930}function N(t,n){var i=t.entangledLanes|=n;for(t=t.entanglements;i;){var r=31-On(i),l=1<<r;l&n|t[r]&n&&(t[r]|=n),i&=~l}}function K(t,n){var i=n&-n;return i=(i&42)!==0?1:lt(i),(i&(t.suspendedLanes|n))!==0?0:i}function lt(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function ct(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function $(){var t=It.p;return t!==0?t:(t=window.event,t===void 0?32:B_(t.type))}function Et(t,n){var i=It.p;try{return It.p=t,n()}finally{It.p=i}}var At=Math.random().toString(36).slice(2),Tt="__reactFiber$"+At,Dt="__reactProps$"+At,Jt="__reactContainer$"+At,ie="__reactEvents$"+At,Kt="__reactListeners$"+At,Ae="__reactHandles$"+At,we="__reactResources$"+At,Xe="__reactMarker$"+At,Ge="__reactLoad$"+At;function ge(t){delete t[Tt],delete t[Dt],delete t[Kt],delete t[Ae]}function Yt(t){var n;if(n=t[Tt])return n;for(var i=t.parentNode;i;){if(n=i[Jt]||i[Tt]){if(i=n.alternate,n.child!==null||i!==null&&i.child!==null)for(t=v_(t);t!==null;){if(i=t[Tt])return i;t=v_(t)}return n}t=i,i=t.parentNode}return null}function Qe(t){if(t=t[Tt]||t[Jt]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function ye(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function yn(t){var n=t[we];return n||(n=t[we]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ze(t){t[Xe]=!0}function Pn(t){t[Ge]=void 0}var Ra=new Set,Ve={};function sn(t,n){pn(t,n),pn(t+"Capture",n)}function pn(t,n){for(Ve[t]=n,t=0;t<n.length;t++)Ra.add(n[t])}var Tn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),An={},Zr={};function ea(t){return ne.call(Zr,t)?!0:ne.call(An,t)?!1:Tn.test(t)?Zr[t]=!0:(An[t]=!0,!1)}var Ne=!1;function Hp(){var t=Ne;return Ne=!1,t}function Sl(t,n,i){if(ea(n))if(i===null)t.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,i)}}function Ml(t,n,i){if(i===null)t.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,i)}}function na(t,n,i,r){if(r===null)t.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(i);return}t.setAttributeNS(n,i,r)}}function $n(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Gp(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function $x(t,n,i){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var l=r.get,u=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return l.call(this)},set:function(g){i=""+g,u.call(this,g)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return i},setValue:function(g){i=""+g},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Nu(t){if(!t._valueTracker){var n=Gp(t)?"checked":"value";t._valueTracker=$x(t,n,""+t[n])}}function Vp(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var i=n.getValue(),r="";return t&&(r=Gp(t)?t.checked?"true":"false":t.value),t=r,t!==i?(n.setValue(t),!0):!1}var ty=/[\n"\\]/g;function ui(t){return t.replace(ty,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Du(t,n,i,r,l,u,g,b){t.name="",g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"?t.type=g:t.removeAttribute("type"),n!=null?g==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+$n(n)):t.value!==""+$n(n)&&(t.value=""+$n(n)):g!=="submit"&&g!=="reset"||t.removeAttribute("value"),n!=null?g==="number"&&t.value==n?Uu(t,$n(t.value)):Uu(t,$n(n)):i!=null?Uu(t,$n(i)):r!=null&&t.removeAttribute("value"),l==null&&u!=null&&(t.defaultChecked=!!u),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?t.name=""+$n(b):t.removeAttribute("name")}function kp(t,n,i,r,l,u,g,b){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(t.type=u),n!=null||i!=null){if(!(u!=="submit"&&u!=="reset"||n!=null)){Nu(t);return}i=i!=null?""+$n(i):"",n=n!=null?""+$n(n):i,b||n===t.value||(t.value=n),t.defaultValue=n}r=r??l,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=b?t.checked:!!r,t.defaultChecked=!!r,g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"&&(t.name=g),Nu(t)}function Uu(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function Kr(t,n,i,r){if(t=t.options,n){n={};for(var l=0;l<i.length;l++)n["$"+i[l]]=!0;for(i=0;i<t.length;i++)l=n.hasOwnProperty("$"+t[i].value),t[i].selected!==l&&(t[i].selected=l),l&&r&&(t[i].defaultSelected=!0)}else{for(i=""+$n(i),n=null,l=0;l<t.length;l++){if(t[l].value===i){t[l].selected=!0,r&&(t[l].defaultSelected=!0);return}n!==null||t[l].disabled||(n=t[l])}n!==null&&(n.selected=!0)}}function Xp(t,n,i){if(n!=null&&(n=""+$n(n),n!==t.value&&(t.value=n),i==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=i!=null?""+$n(i):""}function jp(t,n,i,r){if(n==null){if(r!=null){if(i!=null)throw Error(s(92));if(Nt(r)){if(1<r.length)throw Error(s(93));r=r[0]}i=r}i==null&&(i=""),n=i}i=$n(n),t.defaultValue=i,r=t.textContent,r===i&&r!==""&&r!==null&&(t.value=r),Nu(t)}function Qr(t,n){if(n){var i=t.firstChild;if(i&&i===t.lastChild&&i.nodeType===3){i.nodeValue=n;return}}t.textContent=n}var ey=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function qp(t,n,i){var r=n.indexOf("--")===0;i==null||typeof i=="boolean"||i===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,i):typeof i!="number"||i===0||ey.has(n)?n==="float"?t.cssFloat=i:t[n]=(""+i).trim():t[n]=i+"px"}function Yp(t,n,i){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,i!=null){for(var r in i)!i.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",Ne=!0);for(var l in n)r=n[l],n.hasOwnProperty(l)&&i[l]!==r&&(qp(t,l,r),Ne=!0)}else for(var u in n)n.hasOwnProperty(u)&&qp(t,u,n[u])}function Lu(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ny=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),iy=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function El(t){return iy.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function zi(){}var Ou=null;function Pu(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Jr=null,$r=null;function Wp(t){var n=Qe(t);if(n&&(t=n.stateNode)){var i=t[Dt]||null;t:switch(t=n.stateNode,n.type){case"input":if(Du(t,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name),n=i.name,i.type==="radio"&&n!=null){for(i=t;i.parentNode;)i=i.parentNode;for(i=i.querySelectorAll('input[name="'+ui(""+n)+'"][type="radio"]'),n=0;n<i.length;n++){var r=i[n];if(r!==t&&r.form===t.form){var l=r[Dt]||null;if(!l)throw Error(s(90));Du(r,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(n=0;n<i.length;n++)r=i[n],r.form===t.form&&Vp(r)}break t;case"textarea":Xp(t,i.value,i.defaultValue);break t;case"select":n=i.value,n!=null&&Kr(t,!!i.multiple,n,!1)}}}var zu=!1;function Zp(t,n,i){if(zu)return t(n,i);zu=!0;try{var r=t(n);return r}finally{if(zu=!1,(Jr!==null||$r!==null)&&(Ec(),Jr&&(n=Jr,t=$r,$r=Jr=null,Wp(n),t)))for(n=0;n<t.length;n++)Wp(t[n])}}function uo(t,n){var i=t.stateNode;if(i===null)return null;var r=i[Dt]||null;if(r===null)return null;i=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(i&&typeof i!="function")throw Error(s(231,n,typeof i));return i}var ia=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Iu=!1;if(ia)try{var fo={};Object.defineProperty(fo,"passive",{get:function(){Iu=!0}}),window.addEventListener("test",fo,fo),window.removeEventListener("test",fo,fo)}catch{Iu=!1}var Ca=null,Bu=null,bl=null;function Kp(){if(bl)return bl;var t,n=Bu,i=n.length,r,l="value"in Ca?Ca.value:Ca.textContent,u=l.length;for(t=0;t<i&&n[t]===l[t];t++);var g=i-t;for(r=1;r<=g&&n[i-r]===l[u-r];r++);return bl=l.slice(t,1<r?1-r:void 0)}function Tl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Al(){return!0}function Qp(){return!1}function Fn(t){function n(i,r,l,u,g){this._reactName=i,this._targetInst=l,this.type=r,this.nativeEvent=u,this.target=g,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(i=t[b],this[b]=i?i(u):u[b]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Al:Qp,this.isPropagationStopped=Qp,this}return P(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var i=this.nativeEvent;i&&(i.preventDefault?i.preventDefault():typeof i.returnValue!="unknown"&&(i.returnValue=!1),this.isDefaultPrevented=Al)},stopPropagation:function(){var i=this.nativeEvent;i&&(i.stopPropagation?i.stopPropagation():typeof i.cancelBubble!="unknown"&&(i.cancelBubble=!0),this.isPropagationStopped=Al)},persist:function(){},isPersistent:Al}),n}var wa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Rl=Fn(wa),ho=P({},wa,{view:0,detail:0}),ay=Fn(ho),Fu,Hu,po,Cl=P({},ho,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Vu,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==po&&(po&&t.type==="mousemove"?(Fu=t.screenX-po.screenX,Hu=t.screenY-po.screenY):Hu=Fu=0,po=t),Fu)},movementY:function(t){return"movementY"in t?t.movementY:Hu}}),Jp=Fn(Cl),ry=P({},Cl,{dataTransfer:0}),sy=Fn(ry),oy=P({},ho,{relatedTarget:0}),Gu=Fn(oy),ly=P({},wa,{animationName:0,elapsedTime:0,pseudoElement:0}),cy=Fn(ly),uy=P({},wa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),fy=Fn(uy),hy=P({},wa,{data:0}),$p=Fn(hy),dy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},py={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},my={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function gy(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=my[t])?!!n[t]:!1}function Vu(){return gy}var _y=P({},ho,{key:function(t){if(t.key){var n=dy[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Tl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?py[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Vu,charCode:function(t){return t.type==="keypress"?Tl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Tl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),vy=Fn(_y),xy=P({},Cl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),tm=Fn(xy),yy=P({},wa,{submitter:0}),Sy=Fn(yy),My=P({},ho,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Vu}),Ey=Fn(My),by=P({},wa,{propertyName:0,elapsedTime:0,pseudoElement:0}),Ty=Fn(by),Ay=P({},Cl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Ry=Fn(Ay),Cy=P({},wa,{newState:0,oldState:0,source:0}),wy=Fn(Cy),Ny=[9,13,27,32],ku=ia&&"CompositionEvent"in window,mo=null;ia&&"documentMode"in document&&(mo=document.documentMode);var Dy=ia&&"TextEvent"in window&&!mo,em=ia&&(!ku||mo&&8<mo&&11>=mo),nm=" ",im=!1;function am(t,n){switch(t){case"keyup":return Ny.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function rm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ts=!1;function Uy(t,n){switch(t){case"compositionend":return rm(n);case"keypress":return n.which!==32?null:(im=!0,nm);case"textInput":return t=n.data,t===nm&&im?null:t;default:return null}}function Ly(t,n){if(ts)return t==="compositionend"||!ku&&am(t,n)?(t=Kp(),bl=Bu=Ca=null,ts=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return em&&n.locale!=="ko"?null:n.data;default:return null}}var Oy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function sm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!Oy[t.type]:n==="textarea"}function om(t,n,i,r){Jr?$r?$r.push(r):$r=[r]:Jr=r,n=wc(n,"onChange"),0<n.length&&(i=new Rl("onChange","change",null,i,r),t.push({event:i,listeners:n}))}var go=null,_o=null;function Py(t){Wg(t,0)}function wl(t){var n=ye(t);if(Vp(n))return t}function lm(t,n){if(t==="change")return n}var cm=!1;if(ia){var Xu;if(ia){var ju="oninput"in document;if(!ju){var um=document.createElement("div");um.setAttribute("oninput","return;"),ju=typeof um.oninput=="function"}Xu=ju}else Xu=!1;cm=Xu&&(!document.documentMode||9<document.documentMode)}function fm(){go&&(go.detachEvent("onpropertychange",hm),_o=go=null)}function hm(t){if(t.propertyName==="value"&&wl(_o)){var n=[];om(n,_o,t,Pu(t)),Zp(Py,n)}}function zy(t,n,i){t==="focusin"?(fm(),go=n,_o=i,go.attachEvent("onpropertychange",hm)):t==="focusout"&&fm()}function Iy(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return wl(_o)}function By(t,n){if(t==="click")return wl(n)}function Fy(t,n){if(t==="input"||t==="change")return wl(n)}function Hy(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ti=typeof Object.is=="function"?Object.is:Hy;function vo(t,n){if(ti(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var i=Object.keys(t),r=Object.keys(n);if(i.length!==r.length)return!1;for(r=0;r<i.length;r++){var l=i[r];if(!ne.call(n,l)||!ti(t[l],n[l]))return!1}return!0}function qu(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function dm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function pm(t,n){var i=dm(t);t=0;for(var r;i;){if(i.nodeType===3){if(r=t+i.textContent.length,t<=n&&r>=n)return{node:i,offset:n-t};t=r}t:{for(;i;){if(i.nextSibling){i=i.nextSibling;break t}i=i.parentNode}i=void 0}i=dm(i)}}function mm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?mm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function gm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=qu(t.document);n instanceof t.HTMLIFrameElement;){try{var i=typeof n.contentWindow.location.href=="string"}catch{i=!1}if(i)t=n.contentWindow;else break;n=qu(t.document)}return n}function Yu(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var Gy=ia&&"documentMode"in document&&11>=document.documentMode,es=null,Wu=null,xo=null,Zu=!1;function _m(t,n,i){var r=i.window===i?i.document:i.nodeType===9?i:i.ownerDocument;Zu||es==null||es!==qu(r)||(r=es,"selectionStart"in r&&Yu(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),xo&&vo(xo,r)||(xo=r,r=wc(Wu,"onSelect"),0<r.length&&(n=new Rl("onSelect","select",null,n,i),t.push({event:n,listeners:r}),n.target=es)))}function mr(t,n){var i={};return i[t.toLowerCase()]=n.toLowerCase(),i["Webkit"+t]="webkit"+n,i["Moz"+t]="moz"+n,i}var ns={animationend:mr("Animation","AnimationEnd"),animationiteration:mr("Animation","AnimationIteration"),animationstart:mr("Animation","AnimationStart"),transitionrun:mr("Transition","TransitionRun"),transitionstart:mr("Transition","TransitionStart"),transitioncancel:mr("Transition","TransitionCancel"),transitionend:mr("Transition","TransitionEnd")},Ku={},vm={};ia&&(vm=document.createElement("div").style,"AnimationEvent"in window||(delete ns.animationend.animation,delete ns.animationiteration.animation,delete ns.animationstart.animation),"TransitionEvent"in window||delete ns.transitionend.transition);function gr(t){if(Ku[t])return Ku[t];if(!ns[t])return t;var n=ns[t],i;for(i in n)if(n.hasOwnProperty(i)&&i in vm)return Ku[t]=n[i];return t}var xm=gr("animationend"),ym=gr("animationiteration"),Sm=gr("animationstart"),Vy=gr("transitionrun"),ky=gr("transitionstart"),Xy=gr("transitioncancel"),Mm=gr("transitionend"),Em=new Map,Qu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Qu.push("scrollEnd");function Mi(t,n){Em.set(t,n),sn(n,[t])}var jy=0;function aa(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Ai.identifierPrefix;var i=jy++;return t="_"+t+"t_"+i.toString(32)+"_",n.autoName=t}function bm(t){if(t==null||typeof t=="string")return t;var n=null,i=Ms;if(i!==null)for(var r=0;r<i.length;r++){var l=t[i[r]];if(l!=null){if(l==="none")return"none";n=n==null?l:n+(" "+l)}}return n??t.default}function ra(t,n){return t=bm(t),n=bm(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Nl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},fi=[],is=0,Ju=0;function Dl(){for(var t=is,n=Ju=is=0;n<t;){var i=fi[n];fi[n++]=null;var r=fi[n];fi[n++]=null;var l=fi[n];fi[n++]=null;var u=fi[n];if(fi[n++]=null,r!==null&&l!==null){var g=r.pending;g===null?l.next=l:(l.next=g.next,g.next=l),r.pending=l}u!==0&&Tm(i,l,u)}}function Ul(t,n,i,r){fi[is++]=t,fi[is++]=n,fi[is++]=i,fi[is++]=r,Ju|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function $u(t,n,i,r){return Ul(t,n,i,r),Ll(t)}function _r(t,n){return Ul(t,null,null,n),Ll(t)}function Tm(t,n,i){t.lanes|=i;var r=t.alternate;r!==null&&(r.lanes|=i);for(var l=!1,u=t.return;u!==null;)u.childLanes|=i,r=u.alternate,r!==null&&(r.childLanes|=i),u.tag===22&&(t=u.stateNode,t===null||t._visibility&1||(l=!0)),t=u,u=u.return;return t.tag===3?(u=t.stateNode,l&&n!==null&&(l=31-On(i),t=u.hiddenUpdates,r=t[l],r===null?t[l]=[n]:r.push(n),n.lane=i|536870912),u):null}function Ll(t){if(50<Go)throw Go=0,Mc=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var as={};function qy(t,n,i,r){this.tag=t,this.key=i,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Xn(t,n,i,r){return new qy(t,n,i,r)}function tf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function sa(t,n){var i=t.alternate;return i===null?(i=Xn(t.tag,n,t.key,t.mode),i.elementType=t.elementType,i.type=t.type,i.stateNode=t.stateNode,i.alternate=t,t.alternate=i):(i.pendingProps=n,i.type=t.type,i.flags=0,i.subtreeFlags=0,i.deletions=null),i.flags=t.flags&1206910976,i.childLanes=t.childLanes,i.lanes=t.lanes,i.child=t.child,i.memoizedProps=t.memoizedProps,i.memoizedState=t.memoizedState,i.updateQueue=t.updateQueue,n=t.dependencies,i.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},i.sibling=t.sibling,i.index=t.index,i.ref=t.ref,i.refCleanup=t.refCleanup,i}function Am(t,n){t.flags&=1206910978;var i=t.alternate;return i===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=i.childLanes,t.lanes=i.lanes,t.child=i.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=i.memoizedProps,t.memoizedState=i.memoizedState,t.updateQueue=i.updateQueue,t.type=i.type,n=i.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Ol(t,n,i,r,l,u){var g=0;if(r=t,typeof r=="function")tf(r)&&(g=1);else if(typeof r=="string")g=yM(t,i,xe.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case Bt:return t=Xn(31,i,n,l),t.elementType=Bt,t.lanes=u,t;case B:return vr(i.children,l,u,n);case ot:g=8,l|=24;break;case rt:return t=Xn(12,i,n,l|2),t.elementType=rt,t.lanes=u,t;case st:return t=Xn(13,i,n,l),t.elementType=st,t.lanes=u,t;case J:return t=Xn(19,i,n,l),t.elementType=J,t.lanes=u,t;case ae:case D:return t=l|32,t=Xn(30,i,n,t),t.elementType=D,t.lanes=u,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case ut:g=10;break t;case Q:g=9;break t;case j:g=11;break t;case xt:g=14;break t;case St:g=16,r=null;break t}g=29,i=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=Xn(g,i,n,l),n.elementType=t,n.type=r,n.lanes=u,n}function vr(t,n,i,r){return t=Xn(7,t,r,n),t.lanes=i,t}function ef(t,n,i){return t=Xn(6,t,null,n),t.lanes=i,t}function Rm(t){var n=Xn(18,null,null,0);return n.stateNode=t,n}function nf(t,n,i){return n=Xn(4,t.children!==null?t.children:[],t.key,n),n.lanes=i,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Cm=new WeakMap;function hi(t,n){if(typeof t=="object"&&t!==null){var i=Cm.get(t);return i!==void 0?i:(n={value:t,source:n,stack:te(n)},Cm.set(t,n),n)}return{value:t,source:n,stack:te(n)}}var rs=[],ss=0,Pl=null,yo=0,di=[],pi=0,Na=null,Ii=1,Bi="";function oa(t,n){rs[ss++]=yo,rs[ss++]=Pl,Pl=t,yo=n}function wm(t,n,i){di[pi++]=Ii,di[pi++]=Bi,di[pi++]=Na,Na=t;var r=Ii;t=Bi;var l=32-On(r)-1;r&=~(1<<l),i+=1;var u=32-On(n)+l;if(30<u){var g=l-l%5;u=(r&(1<<g)-1).toString(32),r>>=g,l-=g,Ii=1<<32-On(n)+l|i<<l|r,Bi=u+t}else Ii=1<<u|i<<l|r,Bi=t}function zl(t){t.return!==null&&(oa(t,1),wm(t,1,0))}function af(t){for(;t===Pl;)Pl=rs[--ss],rs[ss]=null,yo=rs[--ss],rs[ss]=null;for(;t===Na;)Na=di[--pi],di[pi]=null,Bi=di[--pi],di[pi]=null,Ii=di[--pi],di[pi]=null}function Nm(t,n){di[pi++]=Ii,di[pi++]=Bi,di[pi++]=Na,Ii=n.id,Bi=n.overflow,Na=t}var Sn=null,je=null,pe=!1,Da=null,mi=!1,rf=Error(s(519));function Ua(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw So(hi(n,t)),rf}function Dm(t){var n=t.stateNode,i=t.type,r=t.memoizedProps;switch(n[Tt]=t,n[Dt]=r,i){case"dialog":ve("cancel",n),ve("close",n);break;case"iframe":case"object":case"embed":ve("load",n);break;case"video":case"audio":for(i=0;i<ko.length;i++)ve(ko[i],n);break;case"source":ve("error",n);break;case"img":case"image":case"link":ve("error",n),ve("load",n);break;case"details":ve("toggle",n);break;case"input":ve("invalid",n),kp(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":ve("invalid",n);break;case"textarea":ve("invalid",n),jp(n,r.value,r.defaultValue,r.children)}i=r.children,typeof i!="string"&&typeof i!="number"&&typeof i!="bigint"||n.textContent===""+i||r.suppressHydrationWarning===!0||Jg(n.textContent,i)?(r.popover!=null&&(ve("beforetoggle",n),ve("toggle",n)),r.onScroll!=null&&ve("scroll",n),r.onScrollEnd!=null&&ve("scrollend",n),r.onClick!=null&&(n.onclick=zi),n=!0):n=!1,n||Ua(t,!0)}function Il(t){for(Sn=t.return;Sn;)switch(Sn.tag){case 5:case 31:case 13:mi=!1;return;case 27:case 3:mi=!0;return;default:Sn=Sn.return}}function os(t){if(t!==Sn)return!1;if(!pe)return Il(t),pe=!0,!1;var n=t.tag,i;if((i=n!==3&&n!==27)&&((i=n===5)&&(i=t.type,i=!(i!=="form"&&i!=="button")||Ph(t.type,t.memoizedProps)),i=!i),i&&je&&Ua(t),Il(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));je=__(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));je=__(t)}else n===27?(n=je,Wa(t.type)?(t=Xh,Xh=null,je=t):je=n):je=Sn?_i(t.stateNode.nextSibling):null;return!0}function xr(){je=Sn=null,pe=!1}function sf(){var t=Da;return t!==null&&(Yn===null?Yn=t:Yn.push.apply(Yn,t),Da=null),t}function So(t){Da===null?Da=[t]:Da.push(t)}var of=oe(null),yr=null,la=null;function La(t,n,i){Ct(of,n._currentValue),n._currentValue=i}function ca(t){t._currentValue=of.current,Qt(of)}function Bl(t,n,i){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===i)break;t=t.return}}function lf(t,n,i,r){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var u=l.dependencies;if(u!==null){var g=l.child;u=u.firstContext;t:for(;u!==null;){var b=u;u=l;for(var z=0;z<n.length;z++)if(b.context===n[z]){u.lanes|=i,b=u.alternate,b!==null&&(b.lanes|=i),Bl(u.return,i,t),r||(g=null);break t}u=b.next}}else if(l.tag===18){if(g=l.return,g===null)throw Error(s(341));g.lanes|=i,u=g.alternate,u!==null&&(u.lanes|=i),Bl(g,i,t),g=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=i,g=l.alternate,g!==null&&(g.lanes|=i),Bl(l.return,i,t),g=l.child,g=g!==null?g.sibling:null):g=l.child;if(g!==null)g.return=l;else for(g=l;g!==null;){if(g===t){g=null;break}if(l=g.sibling,l!==null){l.return=g.return,g=l;break}g=g.return}l=g}}function Sr(t,n,i,r){t=null;for(var l=n,u=!1;l!==null;){if(!u){if((l.flags&524288)!==0)u=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var g=l.alternate;if(g===null)throw Error(s(387));if(g=g.memoizedProps,g!==null){var b=l.type;ti(l.pendingProps.value,g.value)||(t!==null?t.push(b):t=[b])}}else if(l===C.current){if(g=l.alternate,g===null)throw Error(s(387));g.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Us):t=[Us])}l=l.return}return t!==null&&lf(n,t,i,r),n.flags|=262144,t!==null}function Fl(t){for(t=t.firstContext;t!==null;){if(!ti(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Mr(t){yr=t,la=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Rn(t){return Um(yr,t)}function Hl(t,n){return yr===null&&Mr(t),Um(t,n)}function Um(t,n){var i=n._currentValue;if(n={context:n,memoizedValue:i,next:null},la===null){if(t===null)throw Error(s(308));la=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else la=la.next=n;return i}var Yy=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(i,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(i){return i()})}},Wy=o.unstable_scheduleCallback,Zy=o.unstable_NormalPriority,on={$$typeof:ut,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function cf(){return{controller:new Yy,data:new Map,refCount:0}}function Mo(t){t.refCount--,t.refCount===0&&Wy(Zy,function(){t.controller.abort()})}function Lm(t,n){if((t.pendingLanes&4194048)!==0){var i=t.transitionTypes;for(i===null&&(i=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];i.indexOf(r)===-1&&i.push(r)}}}var Eo=null;function Ky(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var bo=null,uf=0,Er=0,ls=null;function Qy(t,n){if(bo===null){var i=bo=[];uf=0,Er=Ah(),ls={status:"pending",value:void 0,then:function(r){i.push(r)}}}return uf++,n.then(Om,Om),n}function Om(){if(--uf===0&&(Eo=null,bo!==null)){ls!==null&&(ls.status="fulfilled");var t=bo;bo=null,Er=0,ls=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function Jy(t,n){var i=[],r={status:"pending",value:null,reason:null,then:function(l){i.push(l)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var l=0;l<i.length;l++)(0,i[l])(n)},function(l){for(r.status="rejected",r.reason=l,l=0;l<i.length;l++)(0,i[l])(void 0)}),r}var Pm=Rt.S;Rt.S=function(t,n){if(Rg=k(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&Qy(t,n),Eo!==null)for(var i=As;i!==null;)Lm(i,Eo),i=i.next;if(i=t.types,i!==null){for(var r=As;r!==null;)Lm(r,i),r=r.next;if(Er!==0){r=Eo,r===null&&(r=Eo=[]);for(var l=0;l<i.length;l++){var u=i[l];r.indexOf(u)===-1&&r.push(u)}}}Pm!==null&&Pm(t,n)};var br=oe(null);function ff(){var t=br.current;return t!==null?t:ke.pooledCache}function Gl(t,n){n===null?Ct(br,br.current):Ct(br,n.pool)}function zm(){var t=ff();return t===null?null:{parent:on._currentValue,pool:t}}var cs=Error(s(460)),hf=Error(s(474)),Vl=Error(s(542)),kl={then:function(){}};function Im(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Bm(t,n,i){switch(i=t[i],i===void 0?t.push(n):i!==n&&(n.then(zi,zi),n=i),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Hm(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(zi,zi);else{if(t=ke,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var l=n;l.status="fulfilled",l.value=r}},function(r){if(n.status==="pending"){var l=n;l.status="rejected",l.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Hm(t),t}throw Ar=n,cs}}function Tr(t){try{var n=t._init;return n(t._payload)}catch(i){throw i!==null&&typeof i=="object"&&typeof i.then=="function"?(Ar=i,cs):i}}var Ar=null;function Fm(){if(Ar===null)throw Error(s(459));var t=Ar;return Ar=null,t}function Hm(t){if(t===cs||t===Vl)throw Error(s(483))}var us=null,To=0;function Xl(t){var n=To;return To+=1,us===null&&(us=[]),Bm(us,t,n)}function Oa(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function jl(t,n){throw n.$$typeof===G?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function Gm(t){function n(Y,H){if(t){var tt=Y.deletions;tt===null?(Y.deletions=[H],Y.flags|=16):tt.push(H)}}function i(Y,H){if(!t)return null;for(;H!==null;)n(Y,H),H=H.sibling;return null}function r(Y){for(var H=new Map;Y!==null;)Y.key===null?H.set(Y.index,Y):H.set(Y.key,Y),Y=Y.sibling;return H}function l(Y,H){return Y=sa(Y,H),Y.index=0,Y.sibling=null,Y}function u(Y,H,tt){return Y.index=tt,t?(tt=Y.alternate,tt!==null?(tt=tt.index,tt<H?(Y.flags|=2,H):tt):(Y.flags|=134217730,H)):(Y.flags|=1048576,H)}function g(Y){return t&&Y.alternate===null&&(Y.flags|=134217730),Y}function b(Y,H,tt,dt){return H===null||H.tag!==6?(H=ef(tt,Y.mode,dt),H.return=Y,H):(H=l(H,tt),H.return=Y,H)}function z(Y,H,tt,dt){var Ft=tt.type;return Ft===B?(Y=at(Y,H,tt.props.children,dt,tt.key),Oa(Y,tt),Y):H!==null&&(H.elementType===Ft||typeof Ft=="object"&&Ft!==null&&Ft.$$typeof===St&&Tr(Ft)===H.type)?(H=l(H,tt.props),Oa(H,tt),H.return=Y,H):(H=Ol(tt.type,tt.key,tt.props,null,Y.mode,dt),Oa(H,tt),H.return=Y,H)}function W(Y,H,tt,dt){return H===null||H.tag!==4||H.stateNode.containerInfo!==tt.containerInfo||H.stateNode.implementation!==tt.implementation?(H=nf(tt,Y.mode,dt),H.return=Y,H):(H=l(H,tt.children||[]),H.return=Y,H)}function at(Y,H,tt,dt,Ft){return H===null||H.tag!==7?(H=vr(tt,Y.mode,dt,Ft),H.return=Y,H):(H=l(H,tt),H.return=Y,H)}function pt(Y,H,tt){if(typeof H=="string"&&H!==""||typeof H=="number"||typeof H=="bigint")return H=ef(""+H,Y.mode,tt),H.return=Y,H;if(typeof H=="object"&&H!==null){switch(H.$$typeof){case R:return tt=Ol(H.type,H.key,H.props,null,Y.mode,tt),Oa(tt,H),tt.return=Y,tt;case w:return H=nf(H,Y.mode,tt),H.return=Y,H;case St:return H=Tr(H),pt(Y,H,tt)}if(Nt(H)||ht(H))return H=vr(H,Y.mode,tt,null),H.return=Y,H;if(typeof H.then=="function")return pt(Y,Xl(H),tt);if(H.$$typeof===ut)return pt(Y,Hl(Y,H),tt);jl(Y,H)}return null}function q(Y,H,tt,dt){var Ft=H!==null?H.key:null;if(typeof tt=="string"&&tt!==""||typeof tt=="number"||typeof tt=="bigint")return Ft!==null?null:b(Y,H,""+tt,dt);if(typeof tt=="object"&&tt!==null){switch(tt.$$typeof){case R:return tt.key===Ft?z(Y,H,tt,dt):null;case w:return tt.key===Ft?W(Y,H,tt,dt):null;case St:return tt=Tr(tt),q(Y,H,tt,dt)}if(Nt(tt)||ht(tt))return Ft!==null?null:at(Y,H,tt,dt,null);if(typeof tt.then=="function")return q(Y,H,Xl(tt),dt);if(tt.$$typeof===ut)return q(Y,H,Hl(Y,tt),dt);jl(Y,tt)}return null}function et(Y,H,tt,dt,Ft){if(typeof dt=="string"&&dt!==""||typeof dt=="number"||typeof dt=="bigint")return Y=Y.get(tt)||null,b(H,Y,""+dt,Ft);if(typeof dt=="object"&&dt!==null){switch(dt.$$typeof){case R:return Y=Y.get(dt.key===null?tt:dt.key)||null,z(H,Y,dt,Ft);case w:return Y=Y.get(dt.key===null?tt:dt.key)||null,W(H,Y,dt,Ft);case St:return dt=Tr(dt),et(Y,H,tt,dt,Ft)}if(Nt(dt)||ht(dt))return Y=Y.get(tt)||null,at(H,Y,dt,Ft,null);if(typeof dt.then=="function")return et(Y,H,tt,Xl(dt),Ft);if(dt.$$typeof===ut)return et(Y,H,tt,Hl(H,dt),Ft);jl(H,dt)}return null}function wt(Y,H,tt,dt){for(var Ft=null,Me=null,Zt=H,ee=H=0,un=null;Zt!==null&&ee<tt.length;ee++){Zt.index>ee?(un=Zt,Zt=null):un=Zt.sibling;var Ce=q(Y,Zt,tt[ee],dt);if(Ce===null){Zt===null&&(Zt=un);break}t&&Zt&&Ce.alternate===null&&n(Y,Zt),H=u(Ce,H,ee),Me===null?Ft=Ce:Me.sibling=Ce,Me=Ce,Zt=un}if(ee===tt.length)return i(Y,Zt),pe&&oa(Y,ee),Ft;if(Zt===null){for(;ee<tt.length;ee++)Zt=pt(Y,tt[ee],dt),Zt!==null&&(H=u(Zt,H,ee),Me===null?Ft=Zt:Me.sibling=Zt,Me=Zt);return pe&&oa(Y,ee),Ft}for(Zt=r(Zt);ee<tt.length;ee++)un=et(Zt,Y,ee,tt[ee],dt),un!==null&&(t&&(Ce=un.alternate,Ce!==null&&Zt.delete(Ce.key===null?ee:Ce.key)),H=u(un,H,ee),Me===null?Ft=un:Me.sibling=un,Me=un);return t&&Zt.forEach(function($a){return n(Y,$a)}),pe&&oa(Y,ee),Ft}function Xt(Y,H,tt,dt){if(tt==null)throw Error(s(151));for(var Ft=null,Me=null,Zt=H,ee=H=0,un=null,Ce=tt.next();Zt!==null&&!Ce.done;ee++,Ce=tt.next()){Zt.index>ee?(un=Zt,Zt=null):un=Zt.sibling;var $a=q(Y,Zt,Ce.value,dt);if($a===null){Zt===null&&(Zt=un);break}t&&Zt&&$a.alternate===null&&n(Y,Zt),H=u($a,H,ee),Me===null?Ft=$a:Me.sibling=$a,Me=$a,Zt=un}if(Ce.done)return i(Y,Zt),pe&&oa(Y,ee),Ft;if(Zt===null){for(;!Ce.done;ee++,Ce=tt.next())Ce=pt(Y,Ce.value,dt),Ce!==null&&(H=u(Ce,H,ee),Me===null?Ft=Ce:Me.sibling=Ce,Me=Ce);return pe&&oa(Y,ee),Ft}for(Zt=r(Zt);!Ce.done;ee++,Ce=tt.next())Ce=et(Zt,Y,ee,Ce.value,dt),Ce!==null&&(t&&(un=Ce.alternate,un!==null&&Zt.delete(un.key===null?ee:un.key)),H=u(Ce,H,ee),Me===null?Ft=Ce:Me.sibling=Ce,Me=Ce);return t&&Zt.forEach(function(UM){return n(Y,UM)}),pe&&oa(Y,ee),Ft}function fe(Y,H,tt,dt){if(typeof tt=="object"&&tt!==null&&tt.type===B&&tt.key===null&&tt.props.ref===void 0&&(tt=tt.props.children),typeof tt=="object"&&tt!==null){switch(tt.$$typeof){case R:t:{for(var Ft=tt.key;H!==null;){if(H.key===Ft){if(Ft=tt.type,Ft===B){if(H.tag===7){i(Y,H.sibling),dt=l(H,tt.props.children),Oa(dt,tt),dt.return=Y,Y=dt;break t}}else if(H.elementType===Ft||typeof Ft=="object"&&Ft!==null&&Ft.$$typeof===St&&Tr(Ft)===H.type){i(Y,H.sibling),dt=l(H,tt.props),Oa(dt,tt),dt.return=Y,Y=dt;break t}i(Y,H);break}else n(Y,H);H=H.sibling}tt.type===B?(dt=vr(tt.props.children,Y.mode,dt,tt.key),Oa(dt,tt),dt.return=Y,Y=dt):(dt=Ol(tt.type,tt.key,tt.props,null,Y.mode,dt),Oa(dt,tt),dt.return=Y,Y=dt)}return g(Y);case w:t:{for(Ft=tt.key;H!==null;){if(H.key===Ft)if(H.tag===4&&H.stateNode.containerInfo===tt.containerInfo&&H.stateNode.implementation===tt.implementation){i(Y,H.sibling),dt=l(H,tt.children||[]),dt.return=Y,Y=dt;break t}else{i(Y,H);break}else n(Y,H);H=H.sibling}dt=nf(tt,Y.mode,dt),dt.return=Y,Y=dt}return g(Y);case St:return tt=Tr(tt),fe(Y,H,tt,dt)}if(Nt(tt))return wt(Y,H,tt,dt);if(ht(tt)){if(Ft=ht(tt),typeof Ft!="function")throw Error(s(150));return tt=Ft.call(tt),Xt(Y,H,tt,dt)}if(typeof tt.then=="function")return fe(Y,H,Xl(tt),dt);if(tt.$$typeof===ut)return fe(Y,H,Hl(Y,tt),dt);jl(Y,tt)}return typeof tt=="string"&&tt!==""||typeof tt=="number"||typeof tt=="bigint"?(tt=""+tt,H!==null&&H.tag===6?(i(Y,H.sibling),dt=l(H,tt),dt.return=Y,Y=dt):(i(Y,H),dt=ef(tt,Y.mode,dt),dt.return=Y,Y=dt),g(Y)):i(Y,H)}return function(Y,H,tt,dt){try{To=0;var Ft=fe(Y,H,tt,dt);return us=null,Ft}catch(Zt){if(Zt===cs||Zt===Vl)throw Zt;var Me=Xn(29,Zt,null,Y.mode);return Me.lanes=dt,Me.return=Y,Me}finally{}}}var Rr=Gm(!0),Vm=Gm(!1),Pa=!1;function df(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function pf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function za(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ia(t,n,i){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Ue&2)!==0){var l=r.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),r.pending=n,n=Ll(t),Tm(t,null,i),n}return Ul(t,r,n,i),Ll(t)}function Ao(t,n,i){if(n=n.updateQueue,n!==null&&(n=n.shared,(i&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,i|=r,n.lanes=i,N(t,i)}}function mf(t,n){var i=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,i===r)){var l=null,u=null;if(i=i.firstBaseUpdate,i!==null){do{var g={lane:i.lane,tag:i.tag,payload:i.payload,callback:null,next:null};u===null?l=u=g:u=u.next=g,i=i.next}while(i!==null);u===null?l=u=n:u=u.next=n}else l=u=n;i={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:u,shared:r.shared,callbacks:r.callbacks},t.updateQueue=i;return}t=i.lastBaseUpdate,t===null?i.firstBaseUpdate=n:t.next=n,i.lastBaseUpdate=n}var gf=!1;function Ro(){if(gf){var t=ls;if(t!==null)throw t}}function Co(t,n,i,r){gf=!1;var l=t.updateQueue;Pa=!1;var u=l.firstBaseUpdate,g=l.lastBaseUpdate,b=l.shared.pending;if(b!==null){l.shared.pending=null;var z=b,W=z.next;z.next=null,g===null?u=W:g.next=W,g=z;var at=t.alternate;at!==null&&(at=at.updateQueue,b=at.lastBaseUpdate,b!==g&&(b===null?at.firstBaseUpdate=W:b.next=W,at.lastBaseUpdate=z))}if(u!==null){var pt=l.baseState;g=0,at=W=z=null,b=u;do{var q=b.lane&-536870913,et=q!==b.lane;if(et?(Se&q)===q:(r&q)===q){q!==0&&q===Er&&(gf=!0),at!==null&&(at=at.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});t:{var wt=t,Xt=b;q=n;var fe=i;switch(Xt.tag){case 1:if(wt=Xt.payload,typeof wt=="function"){pt=wt.call(fe,pt,q);break t}pt=wt;break t;case 3:wt.flags=wt.flags&-65537|128;case 0:if(wt=Xt.payload,q=typeof wt=="function"?wt.call(fe,pt,q):wt,q==null)break t;pt=P({},pt,q);break t;case 2:Pa=!0}}q=b.callback,q!==null&&(t.flags|=64,et&&(t.flags|=8192),et=l.callbacks,et===null?l.callbacks=[q]:et.push(q))}else et={lane:q,tag:b.tag,payload:b.payload,callback:b.callback,next:null},at===null?(W=at=et,z=pt):at=at.next=et,g|=q;if(b=b.next,b===null){if(b=l.shared.pending,b===null)break;et=b,b=et.next,et.next=null,l.lastBaseUpdate=et,l.shared.pending=null}}while(!0);at===null&&(z=pt),l.baseState=z,l.firstBaseUpdate=W,l.lastBaseUpdate=at,u===null&&(l.shared.lanes=0),Xa|=g,t.lanes=g,t.memoizedState=pt}}function km(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function Xm(t,n){var i=t.callbacks;if(i!==null)for(t.callbacks=null,t=0;t<i.length;t++)km(i[t],n)}var Ba=oe(null),ql=oe(0);function jm(t,n){t=pa,Ct(ql,t),Ct(Ba,n),pa=t|n.baseLanes}function _f(){Ct(ql,pa),Ct(Ba,Ba.current)}function vf(){pa=ql.current,Qt(Ba),Qt(ql)}var Cn=oe(null),zn=null;function Fa(t){var n=t.alternate;Ct(wn,wn.current&1),Ct(Cn,t),zn===null&&(n===null||Ba.current!==null||n.memoizedState!==null)&&(zn=t)}function xf(t){Ct(wn,wn.current),Ct(Cn,t),zn===null&&(zn=t)}function qm(t){t.tag===22?(Ct(wn,wn.current),Ct(Cn,t),zn===null&&(zn=t)):Ha()}function Ha(){Ct(wn,wn.current),Ct(Cn,Cn.current)}function ei(t){Qt(Cn),zn===t&&(zn=null),Qt(wn)}var wn=oe(0);function wo(t,n){Ct(Cn,Cn.current),Ct(wn,n)}function yf(t){Qt(wn),Qt(Cn),zn===t&&(zn=null)}function Yl(t){for(var n=t;n!==null;){if(n.tag===13){var i=n.memoizedState;if(i!==null&&(i=i.dehydrated,i===null||Vh(i)||kh(i)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ua=0,ue=null,Fe=null,ln=null,Wl=!1,fs=!1,Cr=!1,Zl=0,No=0,hs=null,$y=0;function en(){throw Error(s(321))}function Sf(t,n){if(n===null)return!1;for(var i=0;i<n.length&&i<t.length;i++)if(!ti(t[i],n[i]))return!1;return!0}function Mf(t,n,i,r,l,u){return ua=u,ue=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Rt.H=t===null||t.memoizedState===null?w0:N0,Cr=!1,u=i(r,l),Cr=!1,fs&&(u=Wm(n,i,r,l)),Ym(t),u}function Ym(t){Rt.H=nc;var n=Fe!==null&&Fe.next!==null;if(ua=0,ln=Fe=ue=null,Wl=!1,No=0,hs=null,n)throw Error(s(300));t===null||cn||(t=t.dependencies,t!==null&&Fl(t)&&(cn=!0))}function Wm(t,n,i,r){ue=t;var l=0;do{if(fs&&(hs=null),No=0,fs=!1,25<=l)throw Error(s(301));if(l+=1,ln=Fe=null,t.updateQueue!=null){var u=t.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}Rt.H=oS,u=n(i,r)}while(fs);return u}function tS(){var t=Rt.H,n=t.useState()[0];return n=typeof n.then=="function"?Do(n):n,t=t.useState()[0],(Fe!==null?Fe.memoizedState:null)!==t&&(ue.flags|=1024),n}function Ef(){var t=Zl!==0;return Zl=0,t}function bf(t,n,i){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~i}function Tf(t){if(Wl){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}Wl=!1}ua=0,ln=Fe=ue=null,fs=!1,No=Zl=0,hs=null}function Hn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ln===null?ue.memoizedState=ln=t:ln=ln.next=t,ln}function rn(){if(Fe===null){var t=ue.alternate;t=t!==null?t.memoizedState:null}else t=Fe.next;var n=ln===null?ue.memoizedState:ln.next;if(n!==null)ln=n,Fe=t;else{if(t===null)throw ue.alternate===null?Error(s(467)):Error(s(310));Fe=t,t={memoizedState:Fe.memoizedState,baseState:Fe.baseState,baseQueue:Fe.baseQueue,queue:Fe.queue,next:null},ln===null?ue.memoizedState=ln=t:ln=ln.next=t}return ln}function Kl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Do(t){var n=No;return No+=1,hs===null&&(hs=[]),t=Bm(hs,t,n),n=ue,(ln===null?n.memoizedState:ln.next)===null&&(n=n.alternate,Rt.H=n===null||n.memoizedState===null?w0:N0),t}function Ql(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Do(t);if(t.$$typeof===Z)return;if(t.$$typeof===ut)return Rn(t)}throw Error(s(438,String(t)))}function Af(t){var n=null,i=ue.updateQueue;if(i!==null&&(n=i.memoCache),n==null){var r=ue.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(l){return l.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),i===null&&(i=Kl(),ue.updateQueue=i),i.memoCache=n,i=n.data[n.index],i===void 0)for(i=n.data[n.index]=Array(t),r=0;r<t;r++)i[r]=be;return n.index++,i}function fa(t,n){return typeof n=="function"?n(t):n}function Jl(t){var n=rn();return Rf(n,Fe,t)}function Rf(t,n,i){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=i;var l=t.baseQueue,u=r.pending;if(u!==null){if(l!==null){var g=l.next;l.next=u.next,u.next=g}n.baseQueue=l=u,r.pending=null}if(u=t.baseState,l===null)t.memoizedState=u;else{n=l.next;var b=g=null,z=null,W=n,at=!1;do{var pt=W.lane&-536870913;if(pt!==W.lane?(Se&pt)===pt:(ua&pt)===pt){var q=W.revertLane;if(q===0)z!==null&&(z=z.next={lane:0,revertLane:0,gesture:null,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null}),pt===Er&&(at=!0);else if((ua&q)===q){W=W.next,q===Er&&(at=!0);continue}else pt={lane:0,revertLane:W.revertLane,gesture:null,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null},z===null?(b=z=pt,g=u):z=z.next=pt,ue.lanes|=q,Xa|=q;pt=W.action,Cr&&i(u,pt),u=W.hasEagerState?W.eagerState:i(u,pt)}else q={lane:pt,revertLane:W.revertLane,gesture:W.gesture,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null},z===null?(b=z=q,g=u):z=z.next=q,ue.lanes|=pt,Xa|=pt;W=W.next}while(W!==null&&W!==n);if(z===null?g=u:z.next=b,!ti(u,t.memoizedState)&&(cn=!0,at&&(i=ls,i!==null)))throw i;t.memoizedState=u,t.baseState=g,t.baseQueue=z,r.lastRenderedState=u}return l===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function Cf(t){var n=rn(),i=n.queue;if(i===null)throw Error(s(311));i.lastRenderedReducer=t;var r=i.dispatch,l=i.pending,u=n.memoizedState;if(l!==null){i.pending=null;var g=l=l.next;do u=t(u,g.action),g=g.next;while(g!==l);ti(u,n.memoizedState)||(cn=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),i.lastRenderedState=u}return[u,r]}function Zm(t,n,i){var r=ue,l=rn(),u=pe;if(u){if(i===void 0)throw Error(s(407));i=i()}else i=n();var g=!ti((Fe||l).memoizedState,i);if(g&&(l.memoizedState=i,cn=!0),l=l.queue,Df(Jm.bind(null,r,l,t),[t]),t=l.getSnapshot!==n||g||ln!==null&&(ln.memoizedState.tag&1)!==0,ds(t?9:8,{destroy:void 0},Qm.bind(null,r,l,i,n),null),t){if(r.flags|=2048,ke===null)throw Error(s(349));u||(ua&127)!==0||Km(r,n,i)}return i}function Km(t,n,i){t.flags|=16384,t={getSnapshot:n,value:i},n=ue.updateQueue,n===null?(n=Kl(),ue.updateQueue=n,n.stores=[t]):(i=n.stores,i===null?n.stores=[t]:i.push(t))}function Qm(t,n,i,r){n.value=i,n.getSnapshot=r,$m(n)&&t0(t)}function Jm(t,n,i){return i(function(){$m(n)&&t0(t)})}function $m(t){var n=t.getSnapshot;t=t.value;try{var i=n();return!ti(t,i)}catch{return!0}}function t0(t){var n=_r(t,2);n!==null&&Wn(n,t,2)}function wf(t){var n=Hn();if(typeof t=="function"){var i=t;if(t=i(),Cr){xn(!0);try{i()}finally{xn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:fa,lastRenderedState:t},n}function e0(t,n,i,r){return t.baseState=i,Rf(t,Fe,typeof r=="function"?r:fa)}function eS(t,n,i,r,l){if(ec(t))throw Error(s(485));if(t=n.action,t!==null){var u={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(g){u.listeners.push(g)}};Rt.T!==null?i(!0):u.isTransition=!1,r(u),i=n.pending,i===null?(u.next=n.pending=u,n0(n,u)):(u.next=i.next,n.pending=i.next=u)}}function n0(t,n){var i=n.action,r=n.payload,l=t.state;if(n.isTransition){var u=Rt.T,g={};g.types=u!==null?u.types:null,Rt.T=g;try{var b=i(l,r),z=Rt.S;z!==null&&z(g,b),i0(t,n,b)}catch(W){Nf(t,n,W)}finally{u!==null&&g.types!==null&&(u.types=g.types),Rt.T=u}}else try{u=i(l,r),i0(t,n,u)}catch(W){Nf(t,n,W)}}function i0(t,n,i){i!==null&&typeof i=="object"&&typeof i.then=="function"?i.then(function(r){a0(t,n,r)},function(r){return Nf(t,n,r)}):a0(t,n,i)}function a0(t,n,i){n.status="fulfilled",n.value=i,r0(n),t.state=i,n=t.pending,n!==null&&(i=n.next,i===n?t.pending=null:(i=i.next,n.next=i,n0(t,i)))}function Nf(t,n,i){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=i,r0(n),n=n.next;while(n!==r)}t.action=null}function r0(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function s0(t,n){return n}function o0(t,n){if(pe){var i=ke.formState;if(i!==null){t:{var r=ue;if(pe){if(je){e:{for(var l=je,u=mi;l.nodeType!==8;){if(!u){l=null;break e}if(l=_i(l.nextSibling),l===null){l=null;break e}}u=l.data,l=u==="F!"||u==="F"?l:null}if(l){je=_i(l.nextSibling),r=l.data==="F!";break t}}Ua(r)}r=!1}r&&(n=i[0])}}return i=Hn(),i.memoizedState=i.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:s0,lastRenderedState:n},i.queue=r,i=A0.bind(null,ue,r),r.dispatch=i,r=wf(!1),u=zf.bind(null,ue,!1,r.queue),r=Hn(),l={state:n,dispatch:null,action:t,pending:null},r.queue=l,i=eS.bind(null,ue,l,u,i),l.dispatch=i,r.memoizedState=t,[n,i,!1]}function l0(t){var n=rn();return c0(n,Fe,t)}function c0(t,n,i){if(n=Rf(t,n,s0)[0],t=Jl(fa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=Do(n)}catch(g){throw g===cs?Vl:g}else r=n;n=rn();var l=n.queue,u=l.dispatch;return i!==n.memoizedState&&(ue.flags|=2048,ds(9,{destroy:void 0},nS.bind(null,l,i),null)),[r,u,t]}function nS(t,n){t.action=n}function u0(t){var n=rn(),i=Fe;if(i!==null)return c0(n,i,t);rn(),n=n.memoizedState,i=rn();var r=i.queue.dispatch;return i.memoizedState=t,[n,r,!1]}function ds(t,n,i,r){return t={tag:t,create:i,deps:r,inst:n,next:null},n=ue.updateQueue,n===null&&(n=Kl(),ue.updateQueue=n),i=n.lastEffect,i===null?n.lastEffect=t.next=t:(r=i.next,i.next=t,t.next=r,n.lastEffect=t),t}function f0(){return rn().memoizedState}function $l(t,n,i,r){var l=Hn();ue.flags|=t,l.memoizedState=ds(1|n,{destroy:void 0},i,r===void 0?null:r)}function tc(t,n,i,r){var l=rn();r=r===void 0?null:r;var u=l.memoizedState.inst;Fe!==null&&r!==null&&Sf(r,Fe.memoizedState.deps)?l.memoizedState=ds(n,u,i,r):(ue.flags|=t,l.memoizedState=ds(1|n,u,i,r))}function h0(t,n){$l(8390656,8,t,n)}function Df(t,n){tc(2048,8,t,n)}function iS(t){ue.flags|=4;var n=ue.updateQueue;if(n===null)n=Kl(),ue.updateQueue=n,n.events=[t];else{var i=n.events;i===null?n.events=[t]:i.push(t)}}function d0(t){var n=rn().memoizedState;return iS({ref:n,nextImpl:t}),function(){if((Ue&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function p0(t,n){return tc(4,2,t,n)}function m0(t,n){return tc(4,4,t,n)}function g0(t,n){if(typeof n=="function"){t=t();var i=n(t);return function(){typeof i=="function"?i():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function _0(t,n,i){i=i!=null?i.concat([t]):null,tc(4,4,g0.bind(null,n,t),i)}function Uf(){}function v0(t,n){var i=rn();n=n===void 0?null:n;var r=i.memoizedState;return n!==null&&Sf(n,r[1])?r[0]:(i.memoizedState=[t,n],t)}function x0(t,n){var i=rn();n=n===void 0?null:n;var r=i.memoizedState;if(n!==null&&Sf(n,r[1]))return r[0];if(r=t(),Cr){xn(!0);try{t()}finally{xn(!1)}}return i.memoizedState=[r,n],r}function Lf(t,n,i){return i===void 0||(ua&1073741824)!==0&&(Se&261930)===0?t.memoizedState=n:(t.memoizedState=i,t=wg(),ue.lanes|=t,Xa|=t,i)}function y0(t,n,i,r){return ti(i,n)?i:Ba.current!==null?(t=Lf(t,i,r),ti(t,n)||(cn=!0),t):(ua&106)===0||(ua&1073741824)!==0&&(Se&261930)===0?(cn=!0,t.memoizedState=i):(t=wg(),ue.lanes|=t,Xa|=t,n)}function S0(t,n,i,r,l){var u=It.p;It.p=u!==0&&8>u?u:8;var g=Rt.T,b={};b.types=g!==null?g.types:null,Rt.T=b,zf(t,!1,n,i);try{var z=l(),W=Rt.S;if(W!==null&&W(b,z),z!==null&&typeof z=="object"&&typeof z.then=="function"){var at=Jy(z,r);Uo(t,n,at,ri(t))}else Uo(t,n,r,ri(t))}catch(pt){Uo(t,n,{then:function(){},status:"rejected",reason:pt},ri())}finally{It.p=u,g!==null&&b.types!==null&&(g.types=b.types),Rt.T=g}}function aS(){}function Of(t,n,i,r){if(t.tag!==5)throw Error(s(476));var l=M0(t).queue;S0(t,l,n,se,i===null?aS:function(){return E0(t),i(r)})}function M0(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:se,baseState:se,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:fa,lastRenderedState:se},next:null};var i={};return n.next={memoizedState:i,baseState:i,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:fa,lastRenderedState:i},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function E0(t){var n=M0(t);n.next===null&&(n=t.alternate.memoizedState),Uo(t,n.next.queue,{},ri())}function Pf(){return Rn(Us)}function b0(){return rn().memoizedState}function T0(){return rn().memoizedState}function rS(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var i=ri();t=za(i);var r=Ia(n,t,i);r!==null&&(Wn(r,n,i),Ao(r,n,i)),n={cache:cf()},t.payload=n;return}n=n.return}}function sS(t,n,i){var r=ri();i={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},ec(t)?R0(n,i):(i=$u(t,n,i,r),i!==null&&(Wn(i,t,r),C0(i,n,r)))}function A0(t,n,i){var r=ri();Uo(t,n,i,r)}function Uo(t,n,i,r){var l={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null};if(ec(t))R0(n,l);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var g=n.lastRenderedState,b=u(g,i);if(l.hasEagerState=!0,l.eagerState=b,ti(b,g))return Ul(t,n,l,0),ke===null&&Dl(),!1}catch{}finally{}if(i=$u(t,n,l,r),i!==null)return Wn(i,t,r),C0(i,n,r),!0}return!1}function zf(t,n,i,r){if(r={lane:2,revertLane:Ah(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},ec(t)){if(n)throw Error(s(479))}else n=$u(t,i,r,2),n!==null&&Wn(n,t,2)}function ec(t){var n=t.alternate;return t===ue||n!==null&&n===ue}function R0(t,n){fs=Wl=!0;var i=t.pending;i===null?n.next=n:(n.next=i.next,i.next=n),t.pending=n}function C0(t,n,i){if((i&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,i|=r,n.lanes=i,N(t,i)}}var nc={readContext:Rn,use:Ql,useCallback:en,useContext:en,useEffect:en,useImperativeHandle:en,useLayoutEffect:en,useInsertionEffect:en,useMemo:en,useReducer:en,useRef:en,useState:en,useDebugValue:en,useDeferredValue:en,useTransition:en,useSyncExternalStore:en,useId:en,useHostTransitionStatus:en,useFormState:en,useActionState:en,useOptimistic:en,useMemoCache:en,useCacheRefresh:en,useEffectEvent:en},w0={readContext:Rn,use:Ql,useCallback:function(t,n){return Hn().memoizedState=[t,n===void 0?null:n],t},useContext:Rn,useEffect:h0,useImperativeHandle:function(t,n,i){i=i!=null?i.concat([t]):null,$l(4194308,4,g0.bind(null,n,t),i)},useLayoutEffect:function(t,n){return $l(4194308,4,t,n)},useInsertionEffect:function(t,n){$l(4,2,t,n)},useMemo:function(t,n){var i=Hn();n=n===void 0?null:n;var r=t();if(Cr){xn(!0);try{t()}finally{xn(!1)}}return i.memoizedState=[r,n],r},useReducer:function(t,n,i){var r=Hn();if(i!==void 0){var l=i(n);if(Cr){xn(!0);try{i(n)}finally{xn(!1)}}}else l=n;return r.memoizedState=r.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},r.queue=t,t=t.dispatch=sS.bind(null,ue,t),[r.memoizedState,t]},useRef:function(t){var n=Hn();return t={current:t},n.memoizedState=t},useState:function(t){t=wf(t);var n=t.queue,i=A0.bind(null,ue,n);return n.dispatch=i,[t.memoizedState,i]},useDebugValue:Uf,useDeferredValue:function(t,n){var i=Hn();return Lf(i,t,n)},useTransition:function(){var t=wf(!1);return t=S0.bind(null,ue,t.queue,!0,!1),Hn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,i){var r=ue,l=Hn();if(pe){if(i===void 0)throw Error(s(407));i=i()}else{if(i=n(),ke===null)throw Error(s(349));(Se&127)!==0||Km(r,n,i)}l.memoizedState=i;var u={value:i,getSnapshot:n};return l.queue=u,h0(Jm.bind(null,r,u,t),[t]),r.flags|=2048,ds(9,{destroy:void 0},Qm.bind(null,r,u,i,n),null),i},useId:function(){var t=Hn(),n=ke.identifierPrefix;if(pe){var i=Bi,r=Ii;i=(r&~(1<<32-On(r)-1)).toString(32)+i,n="_"+n+"R_"+i,i=Zl++,0<i&&(n+="H"+i.toString(32)),n+="_"}else i=$y++,n="_"+n+"r_"+i.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Pf,useFormState:o0,useActionState:o0,useOptimistic:function(t){var n=Hn();n.memoizedState=n.baseState=t;var i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=i,n=zf.bind(null,ue,!0,i),i.dispatch=n,[t,n]},useMemoCache:Af,useCacheRefresh:function(){return Hn().memoizedState=rS.bind(null,ue)},useEffectEvent:function(t){var n=Hn(),i={impl:t};return n.memoizedState=i,function(){if((Ue&2)!==0)throw Error(s(440));return i.impl.apply(void 0,arguments)}}},N0={readContext:Rn,use:Ql,useCallback:v0,useContext:Rn,useEffect:Df,useImperativeHandle:_0,useInsertionEffect:p0,useLayoutEffect:m0,useMemo:x0,useReducer:Jl,useRef:f0,useState:function(){return Jl(fa)},useDebugValue:Uf,useDeferredValue:function(t,n){var i=rn();return y0(i,Fe.memoizedState,t,n)},useTransition:function(){var t=Jl(fa)[0],n=rn().memoizedState;return[typeof t=="boolean"?t:Do(t),n]},useSyncExternalStore:Zm,useId:b0,useHostTransitionStatus:Pf,useFormState:l0,useActionState:l0,useOptimistic:function(t,n){var i=rn();return e0(i,Fe,t,n)},useMemoCache:Af,useCacheRefresh:T0,useEffectEvent:d0},oS={readContext:Rn,use:Ql,useCallback:v0,useContext:Rn,useEffect:Df,useImperativeHandle:_0,useInsertionEffect:p0,useLayoutEffect:m0,useMemo:x0,useReducer:Cf,useRef:f0,useState:function(){return Cf(fa)},useDebugValue:Uf,useDeferredValue:function(t,n){var i=rn();return Fe===null?Lf(i,t,n):y0(i,Fe.memoizedState,t,n)},useTransition:function(){var t=Cf(fa)[0],n=rn().memoizedState;return[typeof t=="boolean"?t:Do(t),n]},useSyncExternalStore:Zm,useId:b0,useHostTransitionStatus:Pf,useFormState:u0,useActionState:u0,useOptimistic:function(t,n){var i=rn();return Fe!==null?e0(i,Fe,t,n):(i.baseState=t,[t,i.queue.dispatch])},useMemoCache:Af,useCacheRefresh:T0,useEffectEvent:d0};function If(t,n,i,r){n=t.memoizedState,i=i(r,n),i=i==null?n:P({},n,i),t.memoizedState=i,t.lanes===0&&(t.updateQueue.baseState=i)}var Bf={enqueueSetState:function(t,n,i){t=t._reactInternals;var r=ri(),l=za(r);l.payload=n,i!=null&&(l.callback=i),n=Ia(t,l,r),n!==null&&(Wn(n,t,r),Ao(n,t,r))},enqueueReplaceState:function(t,n,i){t=t._reactInternals;var r=ri(),l=za(r);l.tag=1,l.payload=n,i!=null&&(l.callback=i),n=Ia(t,l,r),n!==null&&(Wn(n,t,r),Ao(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var i=ri(),r=za(i);r.tag=2,n!=null&&(r.callback=n),n=Ia(t,r,i),n!==null&&(Wn(n,t,i),Ao(n,t,i))}};function D0(t,n,i,r,l,u,g){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,u,g):n.prototype&&n.prototype.isPureReactComponent?!vo(i,r)||!vo(l,u):!0}function U0(t,n,i,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(i,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(i,r),n.state!==t&&Bf.enqueueReplaceState(n,n.state,null)}function wr(t,n){var i=n;if("ref"in n){i={};for(var r in n)r!=="ref"&&(i[r]=n[r])}if(t=t.defaultProps){i===n&&(i=P({},i));for(var l in t)i[l]===void 0&&(i[l]=t[l])}return i}function L0(t){Nl(t)}function O0(t){console.error(t)}function P0(t){Nl(t)}function ic(t,n){try{var i=t.onUncaughtError;i(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function z0(t,n,i){try{var r=t.onCaughtError;r(i.value,{componentStack:i.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Ff(t,n,i){return i=za(i),i.tag=3,i.payload={element:null},i.callback=function(){ic(t,n)},i}function I0(t){return t=za(t),t.tag=3,t}function B0(t,n,i,r){var l=i.type.getDerivedStateFromError;if(typeof l=="function"){var u=r.value;t.payload=function(){return l(u)},t.callback=function(){z0(n,i,r)}}var g=i.stateNode;g!==null&&typeof g.componentDidCatch=="function"&&(t.callback=function(){z0(n,i,r),typeof l!="function"&&(ja===null?ja=new Set([this]):ja.add(this));var b=r.stack;this.componentDidCatch(r.value,{componentStack:b!==null?b:""})})}function lS(t,n,i,r,l){if(i.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=i.alternate,n!==null&&Sr(n,i,l,!0),i=Cn.current,i!==null){switch(i.tag){case 31:case 13:case 19:return zn===null?bc():i.alternate===null&&nn===0&&(nn=3),i.flags&=-257,i.flags|=65536,i.lanes=l,r===kl?i.flags|=16384:(n=i.updateQueue,n===null?i.updateQueue=new Set([r]):n.add(r),Eh(t,r,l)),!1;case 22:return i.flags|=65536,r===kl?i.flags|=16384:(n=i.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},i.updateQueue=n):(i=n.retryQueue,i===null?n.retryQueue=new Set([r]):i.add(r)),Eh(t,r,l)),!1}throw Error(s(435,i.tag))}return Eh(t,r,l),bc(),!1}if(pe)return n=Cn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=l,r!==rf&&(t=Error(s(422),{cause:r}),So(hi(t,i)))):(r!==rf&&(n=Error(s(423),{cause:r}),So(hi(n,i))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,r=hi(r,i),l=Ff(t.stateNode,r,l),mf(t,l),nn!==4&&(nn=2)),!1;var u=Error(s(520),{cause:r});if(u=hi(u,i),Ho===null?Ho=[u]:Ho.push(u),nn!==4&&(nn=2),n===null)return!0;r=hi(r,i),i=n;do{switch(i.tag){case 3:return i.flags|=65536,t=l&-l,i.lanes|=t,t=Ff(i.stateNode,r,t),mf(i,t),!1;case 1:if(n=i.type,u=i.stateNode,(i.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(ja===null||!ja.has(u))))return i.flags|=65536,l&=-l,i.lanes|=l,l=I0(l),B0(l,t,i,r),mf(i,l),!1;break;case 22:if(i.memoizedState!==null)return i.flags|=65536,!1}i=i.return}while(i!==null);return!1}var Hf=Error(s(461)),cn=!1;function mn(t,n,i,r){n.child=t===null?Vm(n,null,i,r):Rr(n,t.child,i,r)}function F0(t,n,i,r,l){i=i.render;var u=n.ref;if("ref"in r){var g={};for(var b in r)b!=="ref"&&(g[b]=r[b])}else g=r;return Mr(n),r=Mf(t,n,i,g,u,l),b=Ef(),t!==null&&!cn?(bf(t,n,l),ha(t,n,l)):(pe&&b&&zl(n),n.flags|=1,mn(t,n,r,l),n.child)}function H0(t,n,i,r,l){if(t===null){var u=i.type;return typeof u=="function"&&!tf(u)&&u.defaultProps===void 0&&i.compare===null?(n.tag=15,n.type=u,G0(t,n,u,r,l)):(t=Ol(i.type,null,r,n,n.mode,l),t.ref=n.ref,t.return=n,n.child=t)}if(u=t.child,!Wf(t,l)){var g=u.memoizedProps;if(i=i.compare,i=i!==null?i:vo,i(g,r)&&t.ref===n.ref)return ha(t,n,l)}return n.flags|=1,t=sa(u,r),t.ref=n.ref,t.return=n,n.child=t}function G0(t,n,i,r,l){if(t!==null){var u=t.memoizedProps;if(vo(u,r)&&t.ref===n.ref)if(cn=!1,n.pendingProps=r=u,Wf(t,l))(t.flags&131072)!==0&&(cn=!0);else return n.lanes=t.lanes,ha(t,n,l)}return Gf(t,n,i,r,l)}function V0(t,n,i,r){var l=r.children,u=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(u=u!==null?u.baseLanes|i:i,t!==null){for(r=n.child=t.child,l=0;r!==null;)l=l|r.lanes|r.childLanes,r=r.sibling;r=l&~u}else r=0,n.child=null;return k0(t,n,u,i,r)}if((i&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&Gl(n,u!==null?u.cachePool:null),u!==null?jm(n,u):_f(),qm(n);else return r=n.lanes=536870912,k0(t,n,u!==null?u.baseLanes|i:i,i,r)}else u!==null?(Gl(n,u.cachePool),jm(n,u),Ha(),n.memoizedState=null):(t!==null&&Gl(n,null),_f(),Ha());return mn(t,n,l,i),n.child}function Lo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function k0(t,n,i,r,l){var u=ff();return u=u===null?null:{parent:on._currentValue,pool:u},n.memoizedState={baseLanes:i,cachePool:u},t!==null&&Gl(n,null),_f(),qm(n),t!==null&&Sr(t,n,r,!0),n.childLanes=l,null}function ac(t,n){return n=rc({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function X0(t,n,i){return Rr(n,t.child,null,i),t=ac(n,n.pendingProps),t.flags|=2,ei(n),n.memoizedState=null,t}function cS(t,n,i){var r=n.pendingProps,l=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(pe){if(r.mode==="hidden")return t=ac(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Lo(null,t);if(xf(n),(t=je)?(t=g_(t,mi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Na!==null?{id:Ii,overflow:Bi}:null,retryLane:536870912,hydrationErrors:null},i=Rm(t),i.return=n,n.child=i,Sn=n,je=null)):t=null,t===null)throw Ua(n);return n.lanes=536870912,null}return ac(n,r)}var u=t.memoizedState;if(u!==null){var g=u.dehydrated;if(xf(n),l)if(n.flags&256)n.flags&=-257,n=X0(t,n,i);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(cn||Sr(t,n,i,!1),l=(i&t.childLanes)!==0,cn||l){if(Ba.current===null){if(r=ke,r!==null&&(g=K(r,i),g!==0&&g!==u.retryLane))throw u.retryLane=g,_r(t,g),Wn(r,t,g),Hf;bc()}n=X0(t,n,i)}else t=u.treeContext,je=_i(g.nextSibling),Sn=n,pe=!0,Da=null,mi=!1,t!==null&&Nm(n,t),n=ac(n,r),n.flags|=134221824;return n}return t=sa(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function ps(t,n){var i=n.ref;if(i===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof i!="function"&&typeof i!="object")throw Error(s(284));(t===null||t.ref!==i)&&(n.flags|=4194816)}}function Gf(t,n,i,r,l){return Mr(n),i=Mf(t,n,i,r,void 0,l),r=Ef(),t!==null&&!cn?(bf(t,n,l),ha(t,n,l)):(pe&&r&&zl(n),n.flags|=1,mn(t,n,i,l),n.child)}function j0(t,n,i,r,l,u){return Mr(n),n.updateQueue=null,i=Wm(n,r,i,l),Ym(t),r=Ef(),t!==null&&!cn?(bf(t,n,u),ha(t,n,u)):(pe&&r&&zl(n),n.flags|=1,mn(t,n,i,u),n.child)}function q0(t,n,i,r,l){if(Mr(n),n.stateNode===null){var u=as,g=i.contextType;typeof g=="object"&&g!==null&&(u=Rn(g)),u=new i(r,u),n.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=Bf,n.stateNode=u,u._reactInternals=n,u=n.stateNode,u.props=r,u.state=n.memoizedState,u.refs={},df(n),g=i.contextType,u.context=typeof g=="object"&&g!==null?Rn(g):as,u.state=n.memoizedState,g=i.getDerivedStateFromProps,typeof g=="function"&&(If(n,i,g,r),u.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(g=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),g!==u.state&&Bf.enqueueReplaceState(u,u.state,null),Co(n,r,u,l),Ro(),u.state=n.memoizedState),typeof u.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){u=n.stateNode;var b=n.memoizedProps,z=wr(i,b);u.props=z;var W=u.context,at=i.contextType;g=as,typeof at=="object"&&at!==null&&(g=Rn(at));var pt=i.getDerivedStateFromProps;at=typeof pt=="function"||typeof u.getSnapshotBeforeUpdate=="function",b=n.pendingProps!==b,at||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(b||W!==g)&&U0(n,u,r,g),Pa=!1;var q=n.memoizedState;u.state=q,Co(n,r,u,l),Ro(),W=n.memoizedState,b||q!==W||Pa?(typeof pt=="function"&&(If(n,i,pt,r),W=n.memoizedState),(z=Pa||D0(n,i,z,r,q,W,g))?(at||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(n.flags|=4194308)):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=W),u.props=r,u.state=W,u.context=g,r=z):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{u=n.stateNode,pf(t,n),g=n.memoizedProps,at=wr(i,g),u.props=at,pt=n.pendingProps,q=u.context,W=i.contextType,z=as,typeof W=="object"&&W!==null&&(z=Rn(W)),b=i.getDerivedStateFromProps,(W=typeof b=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(g!==pt||q!==z)&&U0(n,u,r,z),Pa=!1,q=n.memoizedState,u.state=q,Co(n,r,u,l),Ro();var et=n.memoizedState;g!==pt||q!==et||Pa||t!==null&&t.dependencies!==null&&Fl(t.dependencies)?(typeof b=="function"&&(If(n,i,b,r),et=n.memoizedState),(at=Pa||D0(n,i,at,r,q,et,z)||t!==null&&t.dependencies!==null&&Fl(t.dependencies))?(W||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(r,et,z),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(r,et,z)),typeof u.componentDidUpdate=="function"&&(n.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof u.componentDidUpdate!="function"||g===t.memoizedProps&&q===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&q===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=et),u.props=r,u.state=et,u.context=z,r=at):(typeof u.componentDidUpdate!="function"||g===t.memoizedProps&&q===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&q===t.memoizedState||(n.flags|=1024),r=!1)}return u=r,ps(t,n),r=(n.flags&128)!==0,u||r?(u=n.stateNode,i=r&&typeof i.getDerivedStateFromError!="function"?null:u.render(),n.flags|=1,t!==null&&r?(n.child=Rr(n,t.child,null,l),n.child=Rr(n,null,i,l)):mn(t,n,i,l),n.memoizedState=u.state,t=n.child):t=ha(t,n,l),t}function Y0(t,n,i,r){return xr(),n.flags|=256,mn(t,n,i,r),n.child}var Vf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function kf(t){return{baseLanes:t,cachePool:zm()}}function Xf(t,n,i){return t=t!==null?t.childLanes&~i:0,n&&(t|=ai),t}function W0(t,n,i){var r=n.pendingProps,l=!1,u=(n.flags&128)!==0,g;if((g=u)||(g=t!==null&&t.memoizedState===null?!1:(wn.current&2)!==0),g&&(l=!0,n.flags&=-129),g=(n.flags&32)!==0,n.flags&=-33,t===null){if(pe){if(l?Fa(n):Ha(),(t=je)?(t=g_(t,mi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Na!==null?{id:Ii,overflow:Bi}:null,retryLane:536870912,hydrationErrors:null},i=Rm(t),i.return=n,n.child=i,Sn=n,je=null)):t=null,t===null)throw Ua(n);return kh(t)?n.lanes=32:n.lanes=536870912,null}return u=r.children,r=r.fallback,l?(Ha(),l=n.mode,u=rc({mode:"hidden",children:u},l),r=vr(r,l,i,null),u.return=n,r.return=n,u.sibling=r,n.child=u,r=n.child,r.memoizedState=kf(i),r.childLanes=Xf(t,g,i),n.memoizedState=Vf,Lo(null,r)):(Fa(n),jf(n,u))}var b=t.memoizedState;if(b!==null){var z=b.dehydrated;if(z!==null)return uS(t,n,u,g,r,z,b,i)}return l?(Ha(),l=r.fallback,u=n.mode,b=t.child,z=b.sibling,r=sa(b,{mode:"hidden",children:r.children}),r.subtreeFlags=b.subtreeFlags&1206910976,z!==null?l=sa(z,l):(l=vr(l,u,i,null),l.flags|=2),l.return=n,r.return=n,r.sibling=l,n.child=r,Lo(null,r),r=n.child,l=t.child.memoizedState,l===null?l=kf(i):(u=l.cachePool,u!==null?(b=on._currentValue,u=u.parent!==b?{parent:b,pool:b}:u):u=zm(),l={baseLanes:l.baseLanes|i,cachePool:u}),r.memoizedState=l,r.childLanes=Xf(t,g,i),n.memoizedState=Vf,Lo(t.child,r)):(Fa(n),i=t.child,t=i.sibling,i=sa(i,{mode:"visible",children:r.children}),i.return=n,i.sibling=null,t!==null&&(g=n.deletions,g===null?(n.deletions=[t],n.flags|=16):g.push(t)),n.child=i,n.memoizedState=null,i)}function jf(t,n){return n=rc({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function rc(t,n){return t=Xn(22,t,null,n),t.lanes=0,t}function sc(t,n,i){return Rr(n,t.child,null,i),t=jf(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function uS(t,n,i,r,l,u,g,b){if(i)return n.flags&256?(Fa(n),n.flags&=-257,sc(t,n,b)):n.memoizedState!==null?(Ha(),n.child=t.child,n.flags|=128,null):(Ha(),u=l.fallback,g=n.mode,l=rc({mode:"visible",children:l.children},g),u=vr(u,g,b,null),u.flags|=2,l.return=n,u.return=n,l.sibling=u,n.child=l,Rr(n,t.child,null,b),l=n.child,l.memoizedState=kf(b),l.childLanes=Xf(t,r,b),n.memoizedState=Vf,Lo(null,l));if(Fa(n),kh(u)){if(r=u.nextSibling&&u.nextSibling.dataset,r)var z=r.dgst;return r=z,r!==""&&(l=Error(s(419)),l.stack="",l.digest=r,So({value:l,source:null,stack:null})),sc(t,n,b)}if(cn||Sr(t,n,b,!1),r=(b&t.childLanes)!==0,cn||r){if(Ba.current!==null)return sc(t,n,b);if(r=ke,r!==null&&(l=K(r,b),l!==0&&l!==g.retryLane))throw g.retryLane=l,_r(t,l),Wn(r,t,l),Hf;return Vh(u)||bc(),sc(t,n,b)}return Vh(u)?(n.flags|=192,n.child=t.child,null):(t=g.treeContext,je=_i(u.nextSibling),Sn=n,pe=!0,Da=null,mi=!1,t!==null&&Nm(n,t),n=jf(n,l.children),n.flags|=134221824,n)}function Z0(t,n,i){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),Bl(t.return,n,i)}function K0(t){for(var n=null;t!==null;){var i=t.alternate;i!==null&&Yl(i)===null&&(n=t),t=t.sibling}return n}function oc(t,n,i,r,l,u){var g=t.memoizedState;g===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:i,tailMode:l,treeForkCount:u}:(g.isBackwards=n,g.rendering=null,g.renderingStartTime=0,g.last=r,g.tail=i,g.tailMode=l,g.treeForkCount=u)}function qf(t){var n=t.child;for(t.child=null;n!==null;){var i=n.sibling;n.sibling=t.child,t.child=n,n=i}}function Yf(t,n,i){var r=n.pendingProps,l=r.revealOrder,u=r.tail;r=r.children;var g=wn.current;if(n.flags&128)return wo(n,g),null;var b=(g&2)!==0;if(b?(g=g&1|2,n.flags|=128):g&=1,wo(n,g),l==="backwards"&&t!==null?(qf(t),mn(t,n,r,i),qf(t)):mn(t,n,r,i),r=pe?yo:0,!b&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Z0(t,i,n);else if(t.tag===19)Z0(t,i,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":i=K0(n.child),i===null?(l=n.child,n.child=null):(l=i.sibling,i.sibling=null,qf(n)),oc(n,!0,l,null,u,r);break;case"unstable_legacy-backwards":for(i=null,l=n.child,n.child=null;l!==null;){if(t=l.alternate,t!==null&&Yl(t)===null){n.child=l;break}t=l.sibling,l.sibling=i,i=l,l=t}oc(n,!0,i,null,u,r);break;case"together":oc(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:i=K0(n.child),i===null?(l=n.child,n.child=null):(l=i.sibling,i.sibling=null),oc(n,!1,l,i,u,r)}return n.child}function Q0(t,n,i){var r=n.pendingProps;return La(n,n.type,r.value),mn(t,n,r.children,i),n.child}function ha(t,n,i){if(t!==null&&(n.dependencies=t.dependencies),Xa|=n.lanes,(i&n.childLanes)===0)if(t!==null){if(Sr(t,n,i,!1),(i&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,i=sa(t,t.pendingProps),n.child=i,i.return=n;t.sibling!==null;)t=t.sibling,i=i.sibling=sa(t,t.pendingProps),i.return=n;i.sibling=null}return n.child}function Wf(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Fl(t)))}function fS(t,n,i){switch(n.tag){case 3:it(n,n.stateNode.containerInfo),La(n,on,t.memoizedState.cache),xr();break;case 27:case 5:yt(n);break;case 4:it(n,n.stateNode.containerInfo);break;case 10:La(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,xf(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return Fa(n),n.flags|=128,null;r=Sr(t,n,i,!1);var l=n.child.childLanes;return r||(i&l)!==0?W0(t,n,i):(Fa(n),t=ha(t,n,i),t!==null?t.sibling:null)}Fa(n);break;case 19:if(n.flags&128)return Yf(t,n,i);if(l=(t.flags&128)!==0,r=(i&n.childLanes)!==0,r||(Sr(t,n,i,!1),r=(i&n.childLanes)!==0),l){if(r)return Yf(t,n,i);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),wo(n,wn.current),r)break;return null;case 22:return n.lanes=0,V0(t,n,i,n.pendingProps);case 24:La(n,on,t.memoizedState.cache)}return ha(t,n,i)}function J0(t,n,i){if(t!==null)if(t.memoizedProps!==n.pendingProps)cn=!0;else{if(!Wf(t,i)&&(n.flags&128)===0)return cn=!1,fS(t,n,i);cn=(t.flags&131072)!==0}else cn=!1,pe&&(n.flags&1048576)!==0&&wm(n,yo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=Tr(n.elementType),n.type=t,typeof t=="function")tf(t)?(r=wr(t,r),n.tag=1,n=q0(null,n,t,r,i)):(n.tag=0,n=Gf(null,n,t,r,i));else{if(t!=null){var l=t.$$typeof;if(l===j){n.tag=11,n=F0(null,n,t,r,i);break t}else if(l===xt){n.tag=14,n=H0(null,n,t,r,i);break t}else if(l===ut){n.tag=10,n.type=t,n=Q0(null,n,i);break t}}throw n=kt(t)||t,Error(s(306,n,""))}}return n;case 0:return Gf(t,n,n.type,n.pendingProps,i);case 1:return r=n.type,l=wr(r,n.pendingProps),q0(t,n,r,l,i);case 3:t:{if(it(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var u=n.memoizedState;l=u.element,pf(t,n),Co(n,r,null,i);var g=n.memoizedState;if(r=g.cache,La(n,on,r),r!==u.cache&&lf(n,[on],i,!0),Ro(),r=g.element,u.isDehydrated)if(u={element:r,isDehydrated:!1,cache:g.cache},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){n=Y0(t,n,r,i);break t}else if(r!==l){l=hi(Error(s(424)),n),So(l),n=Y0(t,n,r,i);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(je=_i(t.firstChild),Sn=n,pe=!0,Da=null,mi=!0,i=Vm(n,null,r,i),n.child=i;i;)i.flags=i.flags&-3|134221824,i=i.sibling}else{if(xr(),r===l){n=ha(t,n,i);break t}mn(t,n,r,i)}n=n.child}return n;case 26:return ps(t,n),t===null?(i=E_(n.type,null,n.pendingProps,null))?n.memoizedState=i:pe||(n.stateNode=n_(n.type,n.pendingProps,U.current,n)):n.memoizedState=E_(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return yt(n),t===null&&pe&&(r=n.stateNode=x_(n.type,n.pendingProps,U.current),Sn=n,mi=!0,l=je,Wa(n.type)?(Xh=l,je=_i(r.firstChild)):je=l),mn(t,n,n.pendingProps.children,i),ps(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&pe&&((l=r=je)&&(r=rM(r,n.type,n.pendingProps,mi),r!==null?(n.stateNode=r,Sn=n,je=_i(r.firstChild),mi=!1,l=!0):l=!1),l||Ua(n)),yt(n),l=n.type,u=n.pendingProps,g=t!==null?t.memoizedProps:null,r=u.children,Ph(l,u)?r=null:g!==null&&Ph(l,g)&&(n.flags|=32),n.memoizedState!==null&&(l=Mf(t,n,tS,null,null,i),Us._currentValue=l),ps(t,n),mn(t,n,r,i),n.child;case 6:return t===null&&pe&&((t=i=je)&&(i=sM(i,n.pendingProps,mi),i!==null?(n.stateNode=i,Sn=n,je=null,t=!0):t=!1),t||Ua(n)),null;case 13:return W0(t,n,i);case 4:return it(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=Rr(n,null,r,i):mn(t,n,r,i),n.child;case 11:return F0(t,n,n.type,n.pendingProps,i);case 7:return r=n.pendingProps,ps(t,n),mn(t,n,r,i),n.child;case 8:return mn(t,n,n.pendingProps.children,i),n.child;case 12:return mn(t,n,n.pendingProps.children,i),n.child;case 10:return Q0(t,n,i);case 9:return l=n.type._context,r=n.pendingProps.children,Mr(n),l=Rn(l),r=r(l),n.flags|=1,mn(t,n,r,i),n.child;case 14:return H0(t,n,n.type,n.pendingProps,i);case 15:return G0(t,n,n.type,n.pendingProps,i);case 19:return Yf(t,n,i);case 31:return cS(t,n,i);case 22:return V0(t,n,i,n.pendingProps);case 24:return Mr(n),r=Rn(on),t===null?(l=ff(),l===null&&(l=ke,u=cf(),l.pooledCache=u,u.refCount++,u!==null&&(l.pooledCacheLanes|=i),l=u),n.memoizedState={parent:r,cache:l},df(n),La(n,on,l)):((t.lanes&i)!==0&&(pf(t,n),Co(n,null,null,i),Ro()),l=t.memoizedState,u=n.memoizedState,l.parent!==r?(l={parent:r,cache:r},n.memoizedState=l,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=l),La(n,on,r)):(r=u.cache,La(n,on,r),r!==l.cache&&lf(n,[on],i,!0))),mn(t,n,n.pendingProps.children,i),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:pe&&zl(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:ps(t,n),mn(t,n,r.children,i),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function da(t){t.flags|=4}function Zf(t,n,i,r,l){var u;if((u=(t.mode&32)!==0)&&(u=i===null?R_(n,r):R_(n,r)&&(r.src!==i.src||r.srcSet!==i.srcSet)),u){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(Lg())t.flags|=8192;else throw Ar=kl,hf}else t.flags&=-16777217}function $0(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!C_(n))if(Lg())t.flags|=8192;else throw Ar=kl,hf}function lc(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?xl():536870912,t.lanes|=n,xs|=n)}function Oo(t,n){if(!pe)switch(t.tailMode){case"visible":break;case"collapsed":for(var i=t.tail,r=null;i!==null;)i.alternate!==null&&(r=i),i=i.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?t.tail=null:i.sibling=null}}function qe(t){var n=t.alternate!==null&&t.alternate.child===t.child,i=0,r=0;if(n)for(var l=t.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags&1206910976,r|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=r,t.childLanes=i,n}function hS(t,n,i){var r=n.pendingProps;switch(af(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return qe(n),null;case 1:return qe(n),null;case 3:return i=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),ca(on),gt(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(os(n)?da(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,sf())),qe(n),null;case 26:var l=n.type,u=n.memoizedState;return t===null?(da(n),u!==null?(qe(n),$0(n,u)):(qe(n),Zf(n,l,null,r,i))):u?u!==t.memoizedState?(da(n),qe(n),$0(n,u)):(qe(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&da(n),qe(n),Zf(n,l,t,r,i)),null;case 27:if(mt(n),i=U.current,l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&da(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return qe(n),n.subtreeFlags&=-33554433,null}t=xe.current,os(n)?Dm(n):(t=x_(l,r,i),n.stateNode=t,da(n))}return qe(n),n.subtreeFlags&=-33554433,null;case 5:if(mt(n),l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&da(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return qe(n),n.subtreeFlags&=-33554433,null}if(u=xe.current,os(n))Dm(n);else{var g=jo(U.current);switch(u){case 1:u=g.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:u=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":u=g.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":u=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":u=g.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof r.is=="string"?g.createElement("select",{is:r.is}):g.createElement("select"),r.multiple?u.multiple=!0:r.size&&(u.size=r.size);break;default:u=typeof r.is=="string"?g.createElement(l,{is:r.is}):g.createElement(l)}}u[Tt]=n,u[Dt]=r;t:for(g=n.child;g!==null;){if(g.tag===5||g.tag===6)u.appendChild(g.stateNode);else if(g.tag!==4&&g.tag!==27&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===n)break t;for(;g.sibling===null;){if(g.return===null||g.return===n)break t;g=g.return}g.sibling.return=g.return,g=g.sibling}n.stateNode=u;t:switch(Dn(u,l,r),l){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&da(n)}}return qe(n),n.subtreeFlags&=-33554433,Zf(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,i),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&da(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=U.current,os(n)){if(t=n.stateNode,i=n.memoizedProps,r=null,l=Sn,l!==null)switch(l.tag){case 27:case 5:r=l.memoizedProps}t[Tt]=n,t=!!(t.nodeValue===i||r!==null&&r.suppressHydrationWarning===!0||Jg(t.nodeValue,i)),t||Ua(n,!0)}else t=jo(t).createTextNode(r),t[Tt]=n,n.stateNode=t}return qe(n),null;case 31:if(i=n.memoizedState,t===null||t.memoizedState!==null){if(r=os(n),i!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Tt]=n}else xr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;qe(n),t=!1}else i=sf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=i),t=!0;if(!t)return n.flags&256?(ei(n),n):(ei(n),null);if((n.flags&128)!==0)throw Error(s(558))}return qe(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=os(n),r!==null&&r.dehydrated!==null){if(t===null){if(!l)throw Error(s(318));if(l=n.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(s(317));l[Tt]=n}else xr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;qe(n),l=!1}else l=sf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return n.flags&256?(ei(n),n):(ei(n),null)}return ei(n),(n.flags&128)!==0?(n.lanes=i,n):(i=r!==null,t=t!==null&&t.memoizedState!==null,i&&(r=n.child,l=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(l=r.alternate.memoizedState.cachePool.pool),u=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(u=r.memoizedState.cachePool.pool),u!==l&&(r.flags|=2048)),i!==t&&i&&(n.child.flags|=8192),lc(n,n.updateQueue),qe(n),null);case 4:return gt(),t===null&&Nh(n.stateNode.containerInfo),n.flags|=67108864,qe(n),null;case 10:return ca(n.type),qe(n),null;case 19:if(yf(n),r=n.memoizedState,r===null)return qe(n),null;if(l=(n.flags&128)!==0,u=r.rendering,u===null)if(l)Oo(r,!1);else{if(nn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(u=Yl(t),u!==null){for(n.flags|=128,Oo(r,!1),t=u.updateQueue,n.updateQueue=t,lc(n,t),n.subtreeFlags=0,t=i,i=n.child;i!==null;)Am(i,t),i=i.sibling;return wo(n,wn.current&1|2),pe&&oa(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&k()>yc&&(n.flags|=128,l=!0,Oo(r,!1),n.lanes=4194304)}else{if(!l)if(t=Yl(u),t!==null){if(n.flags|=128,l=!0,t=t.updateQueue,n.updateQueue=t,lc(n,t),Oo(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!u.alternate&&!pe)return qe(n),null}else 2*k()-r.renderingStartTime>yc&&i!==536870912&&(n.flags|=128,l=!0,Oo(r,!1),n.lanes=4194304);r.isBackwards?(u.sibling=n.child,n.child=u):(t=r.last,t!==null?t.sibling=u:n.child=u,r.last=u)}if(r.tail!==null){t=r.tail;t:{for(i=t;i!==null;){if(i.alternate!==null){i=!1;break t}i=i.sibling}i=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=k(),t.sibling=null,u=wn.current,u=l?u&1|2:u&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!i||pe?wo(n,u):(i=u,Ct(Cn,n),Ct(wn,i),zn===null&&(zn=n)),pe&&oa(n,r.treeForkCount),t}return qe(n),null;case 22:case 23:return ei(n),vf(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(i&536870912)!==0&&(n.flags&128)===0&&(qe(n),n.subtreeFlags&6&&(n.flags|=8192)):qe(n),i=n.updateQueue,i!==null&&lc(n,i.retryQueue),i=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==i&&(n.flags|=2048),t!==null&&Qt(br),null;case 24:return i=null,t!==null&&(i=t.memoizedState.cache),n.memoizedState.cache!==i&&(n.flags|=2048),ca(on),qe(n),null;case 25:return null;case 30:return n.flags|=33554432,qe(n),null}throw Error(s(156,n.tag))}function dS(t,n){switch(af(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ca(on),gt(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return mt(n),null;case 31:if(n.memoizedState!==null){if(ei(n),n.alternate===null)throw Error(s(340));xr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ei(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));xr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return yf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return gt(),null;case 10:return ca(n.type),null;case 22:case 23:return ei(n),vf(),t!==null&&Qt(br),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return ca(on),null;case 25:return null;default:return null}}function tg(t,n){switch(af(n),n.tag){case 3:ca(on),gt();break;case 26:case 27:case 5:mt(n);break;case 4:gt();break;case 31:n.memoizedState!==null&&ei(n);break;case 13:ei(n);break;case 19:yf(n);break;case 10:ca(n.type);break;case 22:case 23:ei(n),vf(),t!==null&&Qt(br);break;case 24:ca(on)}}function Po(t,n){try{var i=n.updateQueue,r=i!==null?i.lastEffect:null;if(r!==null){var l=r.next;i=l;do{if((i.tag&t)===t){r=void 0;var u=i.create,g=i.inst;r=u(),g.destroy=r}i=i.next}while(i!==l)}}catch(b){ze(n,n.return,b)}}function Ga(t,n,i){try{var r=n.updateQueue,l=r!==null?r.lastEffect:null;if(l!==null){var u=l.next;r=u;do{if((r.tag&t)===t){var g=r.inst,b=g.destroy;if(b!==void 0){g.destroy=void 0,l=n;var z=i,W=b;try{W()}catch(at){ze(l,z,at)}}}r=r.next}while(r!==u)}}catch(at){ze(n,n.return,at)}}function eg(t){var n=t.updateQueue;if(n!==null){var i=t.stateNode;try{Xm(n,i)}catch(r){ze(t,t.return,r)}}}function ng(t,n,i){i.props=wr(t.type,t.memoizedProps),i.state=t.memoizedState;try{i.componentWillUnmount()}catch(r){ze(t,n,r)}}function Fi(t,n){try{var i=t.ref;if(i!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var l=t.stateNode,u=aa(t.memoizedProps,l);(l.ref===null||l.ref.name!==u)&&(l.ref=c_(u)),r=l.ref;break;case 7:if(t.stateNode===null){var g=new si(t);m(t.child,!1,iM,g,void 0,void 0),t.stateNode=g}r=t.stateNode;break;default:r=t.stateNode}typeof i=="function"?t.refCleanup=i(r):i.current=r}}catch(b){ze(t,n,b)}}function Nn(t,n){var i=t.ref,r=t.refCleanup;if(i!==null)if(typeof r=="function")try{r()}catch(l){ze(t,n,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof i=="function")try{i(null)}catch(l){ze(t,n,l)}else i.current=null}function cc(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var i=0;i<n.length;i++)m_(t.stateNode,n[i])}function ig(t){for(var n=t.return;n!==null&&(Qf(n)&&m_(t.stateNode,n.stateNode),!Kf(n));)n=n.return}function zo(t){for(var n=t.return;n!==null&&(Qf(n)&&aM(t.stateNode,n.stateNode),!Kf(n));)n=n.return}function Kf(t){return t.tag===5||t.tag===3||t.tag===27}function Qf(t){return t&&t.tag===7&&t.stateNode!==null}function Jf(t){var n=t.type,i=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":i.autoFocus&&r.focus();break t;case"img":i.src?r.src=i.src:i.srcSet&&(r.srcset=i.srcSet)}}catch(l){ze(t,t.return,l)}}function $f(t,n,i){try{var r=t.stateNode;FS(r,t.type,i,n),r[Dt]=n}catch(l){ze(t,t.return,l)}}function ag(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Wa(t.type)||t.tag===4}function th(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||ag(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Wa(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function eh(t,n,i,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?(i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i).insertBefore(l,n):(n=i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i,n.appendChild(l),i=i._reactRootContainer,i!=null||n.onclick!==null||(n.onclick=zi)),cc(t,r),Ne=!0;else if(l!==4&&(l===27&&(cc(t,r),r=null,Wa(t.type)&&(i=t.stateNode,n=null)),t=t.child,t!==null))for(eh(t,n,i,r),t=t.sibling;t!==null;)eh(t,n,i,r),t=t.sibling}function uc(t,n,i,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?i.insertBefore(l,n):i.appendChild(l),cc(t,r),Ne=!0;else if(l!==4&&(l===27&&(cc(t,r),r=null,Wa(t.type)&&(i=t.stateNode)),t=t.child,t!==null))for(uc(t,n,i,r),t=t.sibling;t!==null;)uc(t,n,i,r),t=t.sibling}function rg(t){var n=t.stateNode,i=t.memoizedProps;try{for(var r=t.type,l=n.attributes;l.length;)n.removeAttributeNode(l[0]);Dn(n,r,i),n[Tt]=t,n[Dt]=i}catch(u){ze(t,t.return,u)}}var fc=!1,ni=null;function sg(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(fc=!0)}var Hi=null;function og(){var t=Hi;return Hi=null,t}var jn=0;function ms(t,n,i,r,l){return jn=0,lg(t.child,n,i,r,l)}function lg(t,n,i,r,l){for(var u=!1;t!==null;){if(t.tag===5){var g=t.stateNode;if(r!==null){var b=Bh(g);r.push(b),b.view&&(u=!0)}else u||Bh(g).view&&(u=!0);fc=!0,o_(g,jn===0?n:n+"_"+jn,i),jn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||lg(t.child,n,i,r,l)&&(u=!0));t=t.sibling}return u}function Gi(t,n){for(;t!==null;)t.tag===5?l_(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Gi(t.child,n)),t=t.sibling}function hc(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(hc(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var i=n.name;n=ra(n.default,n.share),n!=="none"&&(ms(t,i,n,null,!1)||Gi(t.child,!1))}t=t.sibling}}function nh(t,n){if(t.tag===30){var i=t.stateNode,r=t.memoizedProps,l=aa(r,i),u=ra(r.default,i.paired?r.share:r.enter);u!=="none"?ms(t,l,u,null,!1)?(hc(t),i.paired||n||Es(t,r.onEnter)):Gi(t.child,!1):hc(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)nh(t,n),t=t.sibling;else hc(t)}function ih(t){if(ni!==null&&ni.size!==0){var n=ni;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var i=t.memoizedProps,r=i.name;if(r!=null&&r!=="auto"){var l=n.get(r);if(l!==void 0){var u=ra(i.default,i.share);if(u!=="none"&&(ms(t,r,u,null,!1)?(u=t.stateNode,l.paired=u,u.paired=l,Es(t,i.onShare)):Gi(t.child,!1)),n.delete(r),n.size===0)break}}}ih(t)}t=t.sibling}}}function ah(t){if(t.tag===30){var n=t.memoizedProps,i=aa(n,t.stateNode),r=ni!==null?ni.get(i):void 0,l=ra(n.default,r!==void 0?n.share:n.exit);l!=="none"&&(ms(t,i,l,null,!1)?r!==void 0?(l=t.stateNode,r.paired=l,l.paired=r,ni.delete(i),Es(t,n.onShare)):Es(t,n.onExit):Gi(t.child,!1)),ni!==null&&ih(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)ah(t),t=t.sibling;else ni!==null&&ih(t)}function cg(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,i=aa(n,t.stateNode);n=ra(n.default,n.update),t.flags&=-5,n!=="none"&&ms(t,i,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&cg(t);t=t.sibling}}function rh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Gi(t.child,!1))}rh(t)}t=t.sibling}}function dc(t){if(t.tag===30)t.stateNode.paired=null,Gi(t.child,!1),rh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)dc(t),t=t.sibling;else rh(t)}function ug(t){for(t=t.child;t!==null;)t.tag===30?Gi(t.child,!1):(t.subtreeFlags&33554432)!==0&&ug(t),t=t.sibling}function sh(t,n,i,r,l,u,g){for(var b=!1;n!==null;){if(n.tag===5){var z=n.stateNode;if(u!==null&&jn<u.length){var W=u[jn],at=Bh(z);(W.view||at.view)&&(b=!0);var pt;if(pt=(t.flags&4)===0)if(at.clip)pt=!0;else{pt=W.rect;var q=at.rect;pt=pt.y!==q.y||pt.x!==q.x||pt.height!==q.height||pt.width!==q.width}pt&&(t.flags|=4),at.abs?at=!W.abs:(W=W.rect,at=at.rect,at=W.height!==at.height||W.width!==at.width),at&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&o_(z,jn===0?i:i+"_"+jn,l),b&&(t.flags&4)!==0||(Hi===null&&(Hi=[]),Hi.push(z,jn===0?r:r+"_"+jn,n.memoizedProps)),jn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&g?t.flags|=n.flags&32:sh(t,n.child,i,r,l,u,g)&&(b=!0));n=n.sibling}return b}function fg(t,n){for(t=t.child;t!==null;){if(t.tag===30){var i=t.memoizedProps,r=t.stateNode,l=aa(i,r),u=ra(i.default,i.update),g;g=t.memoizedState,t.memoizedState=null,r=t;var b=t.child;jn=0,l=sh(r,b,l,l,u,g,!1),(t.flags&4)!==0&&l&&Es(t,i.onUpdate)}else(t.subtreeFlags&33554432)!==0&&fg(t);t=t.sibling}}var Mn=!1,Oe=!1,Vi=!1,oh=!1,hg=typeof WeakSet=="function"?WeakSet:Set,En=null,ki=!1,Io=!1,pc=!1,lh=!1;function pS(t,n,i){if(t=t.containerInfo,Lh=Ls,t=gm(t),Yu(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var l=r.getSelection&&r.getSelection();if(l&&l.rangeCount!==0){r=l.anchorNode;var u=l.anchorOffset,g=l.focusNode;l=l.focusOffset;try{r.nodeType,g.nodeType}catch{r=null;break t}var b=0,z=-1,W=-1,at=0,pt=0,q=t,et=null;e:for(;;){for(var wt;q!==r||u!==0&&q.nodeType!==3||(z=b+u),q!==g||l!==0&&q.nodeType!==3||(W=b+l),q.nodeType===3&&(b+=q.nodeValue.length),(wt=q.firstChild)!==null;)et=q,q=wt;for(;;){if(q===t)break e;if(et===r&&++at===u&&(z=b),et===g&&++pt===l&&(W=b),(wt=q.nextSibling)!==null)break;q=et,et=q.parentNode}q=wt}r=z===-1||W===-1?null:{start:z,end:W}}else r=null}r=r||{start:0,end:0}}else r=null;for(Oh={focusedElem:t,selectionRange:r},Ls=!1,i=(i&335544064)===i,En=n,n=i?9270:1024;En!==null;){if(t=En,i&&(r=t.deletions,r!==null))for(u=0;u<r.length;u++)i&&ah(r[u]);if(t.alternate===null&&(t.flags&2)!==0)i&&sg(t),mc(i);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&i&&ah(r),mc(i);continue}else if(r!==null&&r.memoizedState!==null){i&&sg(t),mc(i);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,En=r):(i&&cg(t),mc(i))}}ni=null}function mc(t){for(;En!==null;){var n=En,i=t,r=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&r!==null){i=void 0,l=r.memoizedProps,r=r.memoizedState;var u=n.stateNode;try{var g=wr(n.type,l);i=u.getSnapshotBeforeUpdate(g,r),u.__reactInternalSnapshotBeforeUpdate=i}catch(b){ze(n,n.return,b)}}break;case 3:if((l&1024)!==0){if(r=n.stateNode.containerInfo,i=r.nodeType,i===9)Gh(r);else if(i===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":Gh(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:i&&r!==null&&(i=aa(r.memoizedProps,r.stateNode),l=n.memoizedProps,l=ra(l.default,l.update),l!=="none"&&ms(r,i,l,r.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,En=r;break}En=n.return}}function dg(t,n,i){var r=i.flags;switch(i.tag){case 0:case 11:case 15:Xi(t,i),r&4&&Po(5,i);break;case 1:if(Xi(t,i),r&4)if(t=i.stateNode,n===null)try{t.componentDidMount()}catch(g){ze(i,i.return,g)}else{var l=wr(i.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(l,n,t.__reactInternalSnapshotBeforeUpdate)}catch(g){ze(i,i.return,g)}}r&64&&eg(i),r&512&&Fi(i,i.return);break;case 3:if(Xi(t,i),r&64&&(t=i.updateQueue,t!==null)){if(n=null,i.child!==null)switch(i.child.tag){case 27:case 5:n=i.child.stateNode;break;case 1:n=i.child.stateNode}try{Xm(t,n)}catch(g){ze(i,i.return,g)}}break;case 27:n===null&&r&4&&rg(i);case 26:case 5:Xi(t,i),n===null&&r&4&&Jf(i),r&512&&Fi(i,i.return);break;case 12:Xi(t,i);break;case 31:Xi(t,i),r&4&&_g(t,i);break;case 13:Xi(t,i),r&4&&vg(t,i),r&64&&(t=i.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(i=AS.bind(null,i),oM(t,i))));break;case 22:if(r=i.memoizedState!==null||Mn,!r){var u=n!==null&&n.memoizedState!==null||Oe;n=Mn,l=Oe,Mn=r,(Oe=u)&&!l?(r=2,(i.subtreeFlags&8772)!==0&&(r|=1),Ti(t,i,r)):Xi(t,i),Mn=n,Oe=l}break;case 30:Xi(t,i),r&512&&Fi(i,i.return);break;case 7:r&512&&Fi(i,i.return);default:Xi(t,i)}}function ch(t,n){for(t=t.child;t!==null;)pg(t,n),t=t.sibling}function pg(t,n){switch(t.tag){case 5:case 26:try{var i=t.stateNode;if(n){var r=i.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var l=t.stateNode,u=t.memoizedProps.style,g=u!=null&&u.hasOwnProperty("display")?u.display:null;l.style.display=g==null||typeof g=="boolean"?"":(""+g).trim()}}catch(z){ze(t,t.return,z)}uh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Ne=!0}catch(z){ze(t,t.return,z)}break;case 18:try{var b=t.stateNode;n?s_(b,!0):s_(t.stateNode,!1)}catch(z){ze(t,t.return,z)}break;case 22:case 23:t.memoizedState===null&&ch(t,n);break;default:ch(t,n)}}function uh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var i=t,r=n;switch(i.tag){case 4:pg(i,r);break t;case 22:i.memoizedState===null&&uh(i,r);break t;default:uh(i,r)}}t=t.sibling}}function mg(t){var n=t.alternate;n!==null&&(t.alternate=null,mg(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&ge(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Je=null,qn=!1;function Ei(t,n,i){for(i=i.child;i!==null;)gg(t,n,i),i=i.sibling}function gg(t,n,i){if(We&&typeof We.onCommitFiberUnmount=="function")try{We.onCommitFiberUnmount(Te,i)}catch{}switch(i.tag){case 26:Oe||Nn(i,n),Ei(t,n,i),i.memoizedState?i.memoizedState.count--:i.stateNode&&!Oe&&(i=i.stateNode,i.parentNode.removeChild(i));break;case 27:Oe||Nn(i,n),zo(i);var r=Je,l=qn;Wa(i.type)&&(Je=i.stateNode,qn=!1),Ei(t,n,i),y_(i.stateNode,i.type,i.memoizedProps),Je=r,qn=l;break;case 5:Oe||Nn(i,n),zo(i);case 6:if(i.tag===6&&zo(i),r=Je,l=qn,Je=null,Ei(t,n,i),Je=r,qn=l,Je!==null)if(qn)try{(Je.nodeType===9?Je.body:Je.nodeName==="HTML"?Je.ownerDocument.body:Je).removeChild(i.stateNode),Ne=!0}catch(u){ze(i,n,u)}else try{Je.removeChild(i.stateNode),Ne=!0}catch(u){ze(i,n,u)}break;case 18:Je!==null&&(qn?(t=Je,r_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,i.stateNode),Os(t)):r_(Je,i.stateNode));break;case 4:r=Je,l=qn,Je=i.stateNode.containerInfo,qn=!0,Ei(t,n,i),Je=r,qn=l;break;case 0:case 11:case 14:case 15:Ga(2,i,n),Oe||Ga(4,i,n),Ei(t,n,i);break;case 1:Oe||(Nn(i,n),r=i.stateNode,typeof r.componentWillUnmount=="function"&&ng(i,n,r)),Ei(t,n,i);break;case 21:Ei(t,n,i);break;case 22:Oe=(r=Oe)||i.memoizedState!==null,Ei(t,n,i),Oe=r;break;case 30:Nn(i,n),Ei(t,n,i);break;case 7:Oe||Nn(i,n),Ei(t,n,i);break;default:Ei(t,n,i)}}function _g(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Os(t)}catch(i){ze(n,n.return,i)}}}function vg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Os(t)}catch(i){ze(n,n.return,i)}}function mS(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new hg),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new hg),n;default:throw Error(s(435,t.tag))}}function gc(t,n){var i=mS(t);n.forEach(function(r){if(!i.has(r)){i.add(r);var l=RS.bind(null,t,r);r.then(l,l)}})}function Gn(t,n,i){var r=n.deletions;if(r!==null)for(var l=0;l<r.length;l++){var u=r[l],g=t,b=n,z=b;t:for(;z!==null;){switch(z.tag){case 27:if(Wa(z.type)){Je=z.stateNode,qn=!1;break t}break;case 5:Je=z.stateNode,qn=!1;break t;case 3:case 4:Je=z.stateNode.containerInfo,qn=!0;break t}z=z.return}if(Je===null)throw Error(s(160));gg(g,b,u),Je=null,qn=!1,g=u.alternate,g!==null&&(g.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)xg(n,t,i),n=n.sibling}var bi=null;function xg(t,n,i){var r=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var u=0;u<r.length;u++){var g=r[u];g.ref.impl=g.nextImpl}Gn(n,t,i),Vn(t),l&4&&(Ga(3,t,t.return),Po(3,t),Ga(5,t,t.return));break;case 1:Gn(n,t,i),Vn(t),l&512&&(Oe||r===null||Nn(r,r.return)),l&64&&Mn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(i=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=i===null?n:i.concat(n))));break;case 26:if(u=bi,Gn(n,t,i),Vn(t),l&512&&(Oe||r===null||Nn(r,r.return)),l&4)if(l=r!==null?r.memoizedState:null,i=t.memoizedState,r===null)if(i===null)if(t.stateNode===null)if(Mn)t.stateNode=n_(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,i=t.memoizedProps,l=u.ownerDocument||u;e:switch(n){case"title":r=l.getElementsByTagName("title")[0],(!r||r[Xe]||r[Tt]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=l.createElement(n),l.head.insertBefore(r,l.querySelector("head > title"))),Dn(r,n,i),r[Tt]=t,Ze(r),n=r;break t;case"link":if(u=A_("link","href",l).get(n+(i.href||""))){for(g=0;g<u.length;g++)if(r=u[g],r.getAttribute("href")===(i.href==null||i.href===""?null:i.href)&&r.getAttribute("rel")===(i.rel==null?null:i.rel)&&r.getAttribute("title")===(i.title==null?null:i.title)&&r.getAttribute("crossorigin")===(i.crossOrigin==null?null:i.crossOrigin)){u.splice(g,1);break e}}r=l.createElement(n),Dn(r,n,i),l.head.appendChild(r);break;case"meta":if(u=A_("meta","content",l).get(n+(i.content||""))){for(g=0;g<u.length;g++)if(r=u[g],r.getAttribute("content")===(i.content==null?null:""+i.content)&&r.getAttribute("name")===(i.name==null?null:i.name)&&r.getAttribute("property")===(i.property==null?null:i.property)&&r.getAttribute("http-equiv")===(i.httpEquiv==null?null:i.httpEquiv)&&r.getAttribute("charset")===(i.charSet==null?null:i.charSet)){u.splice(g,1);break e}}r=l.createElement(n),Dn(r,n,i),l.head.appendChild(r);break;default:throw Error(s(468,n))}r[Tt]=t,Ze(r),n=r}t.stateNode=n}else Mn||Wh(u,t.type,t.stateNode);else t.stateNode=T_(u,i,t.memoizedProps);else l!==i?(l===null?(n=r.stateNode,n===null||Oe||n.parentNode.removeChild(n)):l.count--,i===null?Mn||Wh(u,t.type,t.stateNode):T_(u,i,t.memoizedProps)):i===null&&t.stateNode!==null&&$f(t,t.memoizedProps,r.memoizedProps);break;case 27:Gn(n,t,i),Vn(t),l&512&&(Oe||r===null||Nn(r,r.return)),r!==null&&l&4&&$f(t,t.memoizedProps,r.memoizedProps);break;case 5:if(u=Vi,Vi=!1,Gn(n,t,i),Vi=u,Vn(t),l&512&&(Oe||r===null||Nn(r,r.return)),t.flags&32){n=t.stateNode;try{Qr(n,""),Ne=!0}catch(at){ze(t,t.return,at)}}l&4&&t.stateNode!=null&&(n=t.memoizedProps,$f(t,n,r!==null?r.memoizedProps:n)),l&1024&&(oh=!0);break;case 6:if(Gn(n,t,i),Vn(t),l&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,i=t.stateNode;try{i.nodeValue=n,Ne=!0}catch(at){ze(t,t.return,at)}}break;case 3:if(Ne=!1,Dc=null,u=bi,bi=qo(n.containerInfo),Gn(n,t,i),bi=u,Vn(t),l&4&&r!==null&&r.memoizedState.isDehydrated)try{Os(n.containerInfo)}catch(at){ze(t,t.return,at)}oh&&(oh=!1,yg(t)),Ne=!1;break;case 4:l=Vi,Vi=Mn,r=Hp(),u=bi,bi=qo(t.stateNode.containerInfo),Gn(n,t,i),Vn(t),bi=u,Ne&&Io&&(pc=!0),Ne=r,Vi=l;break;case 12:Gn(n,t,i),Vn(t);break;case 31:Gn(n,t,i),Vn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,gc(t,n)));break;case 13:Gn(n,t,i),Vn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(xc=k()),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,gc(t,n)));break;case 22:u=t.memoizedState!==null,g=r!==null&&r.memoizedState!==null;var b=Mn,z=Oe,W=Vi;Mn=b||u,Vi=W||u,Oe=z||g,Gn(n,t,i),Oe=z,Vi=W,Mn=b,Vn(t),l&8192&&(n=t.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,!u||r===null||g||Mn||Oe||(n=g||Oe,i=Mn,r=Oe,Mn=u||Mn,Oe=n,Va(t,2),Mn=i,Oe=r),!u&&Vi||ch(t,u)),l&4&&(n=t.updateQueue,n!==null&&(i=n.retryQueue,i!==null&&(n.retryQueue=null,gc(t,i))));break;case 19:Gn(n,t,i),Vn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,gc(t,n)));break;case 30:l&512&&(Oe||r===null||Nn(r,r.return)),l=Hp(),u=Io,g=(i&335544064)===i,b=t.memoizedProps,Io=g&&ra(b.default,b.update)!=="none",Gn(n,t,i),Vn(t),g&&r!==null&&Ne&&(t.flags|=4),Io=u,Ne=l;break;case 21:break;case 7:l&512&&(Oe||r===null||Nn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Gn(n,t,i),Vn(t)}}function Vn(t){var n=t.flags;if(n&2){try{for(var i,r=t.return;r!==null;){if(ag(r)){i=r;break}r=r.return}r=null;for(var l=t.return;l!==null;){if(Qf(l)){var u=l.stateNode;r===null?r=[u]:r.push(u)}if(Kf(l))break;l=l.return}var g=r;if(i==null)throw Error(s(160));switch(i.tag){case 27:var b=i.stateNode,z=th(t);uc(t,z,b,g);break;case 5:var W=i.stateNode;i.flags&32&&(Qr(W,""),i.flags&=-33);var at=th(t);uc(t,at,W,g);break;case 3:case 4:var pt=i.stateNode.containerInfo,q=th(t);eh(t,q,pt,g);break;default:throw Error(s(161))}}catch(et){ze(t,t.return,et)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function yg(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;yg(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Ls=!0,n.reset(),Ls=!1),t=t.sibling}}function gs(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Sg(n,t),n=n.sibling;else fg(n)}function Sg(t,n){var i=t.alternate;if(i===null)nh(t,!1);else switch(t.tag){case 3:if(lh=ki=!1,og(),gs(n,t),!ki&&!pc){if(t=Hi,t!==null)for(var r=0;r<t.length;r+=3){i=t[r];var l=t[r+1];l_(i,t[r+2]),i=i.ownerDocument.documentElement,i!==null&&i.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),lh=!0}Hi=null;break;case 5:gs(n,t);break;case 4:r=ki,ki=!1,gs(n,t),ki&&(pc=!0),ki=r;break;case 22:t.memoizedState===null&&(i.memoizedState!==null?nh(t,!1):gs(n,t));break;case 30:r=ki,l=og(),ki=!1,gs(n,t),ki&&(t.flags|=4);var u=t.memoizedProps,g=t.stateNode;n=aa(u,g),g=aa(i.memoizedProps,g);var b=ra(u.default,u.update);b==="none"?n=!1:(u=i.memoizedState,i.memoizedState=null,i=t.child,jn=0,n=sh(t,i,n,g,b,u,!0),jn!==(u===null?0:u.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Es(t,t.memoizedProps.onUpdate),Hi=l):l!==null&&(l.push.apply(l,Hi),Hi=l),ki=(t.flags&32)!==0?!0:r;break;default:gs(n,t)}}function Xi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)dg(t,n.alternate,n),n=n.sibling}function Va(t,n){for(t=t.child;t!==null;){var i=t,r=n;switch(i.tag){case 0:case 11:case 14:case 15:Ga(4,i,i.return),Va(i,r);break;case 1:Nn(i,i.return);var l=i.stateNode;typeof l.componentWillUnmount=="function"&&ng(i,i.return,l),Va(i,r);break;case 27:(r&2)!==0&&y_(i.stateNode,i.type,i.memoizedProps);case 5:Nn(i,i.return),i.tag!==5&&i.tag!==27||zo(i),Va(i,r);break;case 6:zo(i);break;case 26:Nn(i,i.return),l=i.stateNode,i.memoizedState!==null||l===null||Oe||l.parentNode.removeChild(l),Va(i,r);break;case 22:i.memoizedState===null&&Va(i,r);break;case 30:Nn(i,i.return),Va(i,r);break;case 7:Nn(i,i.return);default:Va(i,r)}t=t.sibling}}function Ti(t,n,i){for(i=(n.subtreeFlags&8772)!==0?i:i&-2,n=n.child;n!==null;){var r=n.alternate,l=t,u=n,g=u.flags,b=(i&1)!==0;switch(u.tag){case 0:case 11:case 15:Ti(l,u,i),Po(4,u);break;case 1:if(Ti(l,u,i),r=u,l=r.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(at){ze(r,r.return,at)}if(r=u,l=r.updateQueue,l!==null){var z=r.stateNode;try{var W=l.shared.hiddenCallbacks;if(W!==null)for(l.shared.hiddenCallbacks=null,l=0;l<W.length;l++)km(W[l],z)}catch(at){ze(r,r.return,at)}}b&&g&64&&eg(u),Fi(u,u.return);break;case 27:(i&2)!==0&&rg(u);case 5:u.tag!==5&&u.tag!==27||ig(u),Ti(l,u,i),b&&r===null&&g&4&&Jf(u),Fi(u,u.return);break;case 6:ig(u);break;case 26:z=u.stateNode,u.memoizedState!==null||z===null||Mn||Wh(qo(z.ownerDocument),u.type,z),Ti(l,u,i),b&&r===null&&g&4&&Jf(u),Fi(u,u.return);break;case 12:Ti(l,u,i);break;case 31:Ti(l,u,i),b&&g&4&&_g(l,u);break;case 13:Ti(l,u,i),b&&g&4&&vg(l,u);break;case 22:u.memoizedState===null&&Ti(l,u,i),Fi(u,u.return);break;case 30:Ti(l,u,i),Fi(u,u.return);break;case 7:Fi(u,u.return);default:Ti(l,u,i)}n=n.sibling}}function fh(t,n){var i=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==i&&(t!=null&&t.refCount++,i!=null&&Mo(i))}function hh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Mo(t))}function gi(t,n,i,r){var l=(i&335544064)===i;if(n.subtreeFlags&(l?10262:10256))for(n=n.child;n!==null;)Mg(t,n,i,r),n=n.sibling;else l&&ug(n)}function Mg(t,n,i,r){var l=(i&335544064)===i;l&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&dc(n);var u=n.flags;switch(n.tag){case 0:case 11:case 15:gi(t,n,i,r),u&2048&&Po(9,n);break;case 1:gi(t,n,i,r);break;case 3:gi(t,n,i,r),l&&lh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),u&2048&&(u=null,n.alternate!==null&&(u=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==u&&(n.refCount++,u!=null&&Mo(u)));break;case 12:if(u&2048){gi(t,n,i,r),u=n.stateNode;try{var g=n.memoizedProps,b=g.id,z=g.onPostCommit;typeof z=="function"&&z(b,n.alternate===null?"mount":"update",u.passiveEffectDuration,-0)}catch(W){ze(n,n.return,W)}}else gi(t,n,i,r);break;case 31:gi(t,n,i,r);break;case 13:gi(t,n,i,r);break;case 23:break;case 22:g=n.stateNode,b=n.alternate,n.memoizedState!==null?(l&&b!==null&&b.memoizedState===null&&dc(b),g._visibility&2?gi(t,n,i,r):Bo(t,n)):(l&&b!==null&&b.memoizedState!==null&&dc(n),g._visibility&2?gi(t,n,i,r):(g._visibility|=2,_s(t,n,i,r,(n.subtreeFlags&10256)!==0||!1))),u&2048&&fh(b,n);break;case 24:gi(t,n,i,r),u&2048&&hh(n.alternate,n);break;case 30:l&&(u=n.alternate,u!==null&&(Gi(u.child,!0),Gi(n.child,!0))),gi(t,n,i,r);break;default:gi(t,n,i,r)}}function _s(t,n,i,r,l){for(l=l&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var u=t,g=n,b=i,z=r,W=g.flags;switch(g.tag){case 0:case 11:case 15:_s(u,g,b,z,l),Po(8,g);break;case 23:break;case 22:var at=g.stateNode;g.memoizedState!==null?at._visibility&2?_s(u,g,b,z,l):Bo(u,g):(at._visibility|=2,_s(u,g,b,z,l)),l&&W&2048&&fh(g.alternate,g);break;case 24:_s(u,g,b,z,l),l&&W&2048&&hh(g.alternate,g);break;default:_s(u,g,b,z,l)}n=n.sibling}}function Bo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var i=t,r=n,l=r.flags;switch(r.tag){case 22:Bo(i,r),l&2048&&fh(r.alternate,r);break;case 24:Bo(i,r),l&2048&&hh(r.alternate,r);break;default:Bo(i,r)}n=n.sibling}}var Nr=8192;function Dr(t,n,i){if(t.subtreeFlags&Nr)for(t=t.child;t!==null;)Eg(t,n,i),t=t.sibling}function Eg(t,n,i){switch(t.tag){case 26:Dr(t,n,i),t.flags&Nr&&(t.memoizedState!==null?SM(i,bi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&N_(i,t)));break;case 5:Dr(t,n,i),t.flags&Nr&&(t=t.stateNode,(n&335544128)===n&&N_(i,t));break;case 3:case 4:var r=bi;bi=qo(t.stateNode.containerInfo),Dr(t,n,i),bi=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Nr,Nr=16777216,Dr(t,n,i),Nr=r):Dr(t,n,i));break;case 30:if((t.flags&Nr)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var l=t.stateNode;l.paired=null,ni===null&&(ni=new Map),ni.set(r,l)}Dr(t,n,i);break;default:Dr(t,n,i)}}function bg(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Fo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];En=r,Ag(r,t)}bg(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Tg(t),t=t.sibling}function Tg(t){switch(t.tag){case 0:case 11:case 15:Fo(t),t.flags&2048&&Ga(9,t,t.return);break;case 3:Fo(t);break;case 12:Fo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,_c(t)):Fo(t);break;default:Fo(t)}}function _c(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];En=r,Ag(r,t)}bg(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Ga(8,n,n.return),_c(n);break;case 22:i=n.stateNode,i._visibility&2&&(i._visibility&=-3,_c(n));break;default:_c(n)}t=t.sibling}}function Ag(t,n){for(;En!==null;){var i=En;switch(i.tag){case 0:case 11:case 15:Ga(8,i,n);break;case 23:case 22:if(i.memoizedState!==null&&i.memoizedState.cachePool!==null){var r=i.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Mo(i.memoizedState.cache)}if(r=i.child,r!==null)r.return=i,En=r;else t:for(i=t;En!==null;){r=En;var l=r.sibling,u=r.return;if(mg(r),r===i){En=null;break t}if(l!==null){l.return=u,En=l;break t}En=u}}}var gS={getCacheForType:function(t){var n=Rn(on),i=n.data.get(t);return i===void 0&&(i=t(),n.data.set(t,i)),i},cacheSignal:function(){return Rn(on).controller.signal}},_S=typeof WeakMap=="function"?WeakMap:Map,Ue=0,ke=null,_e=null,Se=0,Pe=0,ii=null,ka=!1,vs=!1,dh=!1,pa=0,nn=0,Xa=0,Ur=0,vc=0,ai=0,xs=0,Ho=null,Yn=null,ph=!1,xc=0,Rg=0,yc=1/0,Sc=null,ja=null,$e=0,Ai=null,Lr=null,ji=0,mh=0,gh=null,Cg=null,ys=null,Ss=null,Ms=null,Go=0,Mc=null;function ri(){return(Ue&2)!==0&&Se!==0?Se&-Se:Rt.T!==null?Ah():$()}function wg(){if(ai===0)if((Se&536870912)===0||pe){var t=dr;dr<<=1,(dr&3932160)===0&&(dr=262144),ai=t}else ai=536870912;return t=Cn.current,t!==null&&(t.flags|=32),ai}function Es(t,n){if(n!=null){var i=t.stateNode,r=i.ref;r===null&&(r=i.ref=c_(aa(t.memoizedProps,i))),Ss===null&&(Ss=[]),Ss.push(n.bind(null,r))}}function Wn(t,n,i){(t===ke&&(Pe===2||Pe===9)||t.cancelPendingCommit!==null)&&(bs(t,0),qa(t,Se,ai,!1)),pr(t,i),((Ue&2)===0||t!==ke)&&(t===ke&&((Ue&2)===0&&(Ur|=i),nn===4&&qa(t,Se,ai,!1)),qi(t))}function Ng(t,n,i){if((Ue&6)!==0)throw Error(s(327));var r=!i&&(n&127)===0&&(n&t.expiredLanes)===0||Aa(t,n),l=r?yS(t,n):vh(t,n,!0),u=r;do{if(l===0){vs&&!r&&qa(t,n,0,!1);break}else{if(i=t.current.alternate,u&&!vS(i)){l=vh(t,n,!1),u=!1;continue}if(l===2){if(u=n,t.errorRecoveryDisabledLanes&u)var g=0;else g=t.pendingLanes&-536870913,g=g!==0?g:g&536870912?536870912:0;if(g!==0){n=g;t:{var b=t;l=Ho;var z=b.current.memoizedState.isDehydrated;if(z&&(bs(b,g).flags|=256),g=vh(b,g,!1),g!==2&&g!==6){if(dh&&!z){b.errorRecoveryDisabledLanes|=u,Ur|=u,l=4;break t}u=Yn,Yn=l,u!==null&&(Yn===null?Yn=u:Yn.push.apply(Yn,u))}l=g}if(u=!1,l!==2)continue}}if(l===1){bs(t,0),qa(t,n,0,!0);break}t:{switch(r=t,u=l,u){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:qa(r,n,ai,!ka);break t;case 2:Yn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(l=xc+300-k(),10<l)){if(qa(r,n,ai,!ka),ta(r,0,!0)!==0)break t;ji=n,r.timeoutHandle=Ih(Dg.bind(null,r,i,Yn,Sc,ph,n,ai,Ur,xs,ka,u,"Throttled",-0,0),l);break t}Dg(r,i,Yn,Sc,ph,n,ai,Ur,xs,ka,u,null,-0,0)}}break}while(!0);qi(t)}function Dg(t,n,i,r,l,u,g,b,z,W,at,pt,q,et){t.timeoutHandle=-1;var wt=n.subtreeFlags,Xt=(u&335544064)===u;if(pt=null,(Xt||wt&8192||(wt&16785408)===16785408)&&(pt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:zi},ni=null,Eg(n,u,pt),Xt&&(wt=pt,Xt=t.containerInfo,Xt=(Xt.nodeType===9?Xt:Xt.ownerDocument).__reactViewTransition,Xt!=null&&(wt.count++,wt.waitingForViewTransition=!0,wt=Zo.bind(wt),Xt.finished.then(wt,wt))),wt=(u&62914560)===u?xc-k():(u&4194048)===u?Rg-k():0,wt=MM(pt,wt),wt!==null)){ji=u,t.cancelPendingCommit=wt(Fg.bind(null,t,n,u,i,r,l,g,b,z,W,at,pt,null,q,et)),qa(t,u,g,!W);return}Fg(t,n,u,i,r,l,g,b,z,W,at,pt)}function vS(t){for(var n=t;;){var i=n.tag;if((i===0||i===11||i===15)&&n.flags&16384&&(i=n.updateQueue,i!==null&&(i=i.stores,i!==null)))for(var r=0;r<i.length;r++){var l=i[r],u=l.getSnapshot;l=l.value;try{if(!ti(u(),l))return!1}catch{return!1}}if(i=n.child,n.subtreeFlags&16384&&i!==null)i.return=n,n=i;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function qa(t,n,i,r){n=lo(t,n),n&=~vc,n&=~Ur,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var l=n;0<l;){var u=31-On(l),g=1<<u;r[u]=-1,l&=~g}i!==0&&yl(t,i,n)}function Ec(){return(Ue&6)===0?(Vo(0),!1):!0}function _h(){if(_e!==null){if(Pe===0)var t=_e.return;else t=_e,la=yr=null,Tf(t),us=null,To=0,t=_e;for(;t!==null;)tg(t.alternate,t),t=t.return;_e=null}}function bs(t,n){var i=t.timeoutHandle;return i!==-1&&(t.timeoutHandle=-1,VS(i)),i=t.cancelPendingCommit,i!==null&&(t.cancelPendingCommit=null,i()),ji=0,_h(),ke=t,_e=i=sa(t.current,null),Se=n,Pe=0,ii=null,ka=!1,vs=Aa(t,n),dh=!1,xs=ai=vc=Ur=Xa=nn=0,Yn=Ho=null,ph=!1,pa=lo(t,n),Dl(),i}function Ug(t,n){ue=null,Rt.H=nc,n===cs||n===Vl?(n=Fm(),Pe=3):n===hf?(n=Fm(),Pe=4):Pe=n===Hf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ii=n,_e===null&&(nn=1,ic(t,hi(n,t.current)))}function Lg(){var t=Cn.current;return t===null?!0:(Se&4194048)===Se?zn===null:(Se&62914560)===Se||(Se&536870912)!==0?t===zn:!1}function Og(){var t=Rt.H;return Rt.H=nc,t===null?nc:t}function Pg(){var t=Rt.A;return Rt.A=gS,t}function bc(){nn=4,ka||(Se&4194048)!==Se&&Cn.current!==null||(vs=!0),(Xa&134217727)===0&&(Ur&134217727)===0||ke===null||qa(ke,Se,ai,!1)}function vh(t,n,i){var r=Ue;Ue|=2;var l=Og(),u=Pg();(ke!==t||Se!==n)&&(Sc=null,bs(t,n)),n=!1;var g=nn;t:do try{if(Pe!==0&&_e!==null){var b=_e,z=ii;switch(Pe){case 8:_h(),g=6;break t;case 3:case 2:case 9:case 6:Cn.current===null&&(n=!0);var W=Pe;if(Pe=0,ii=null,Ts(t,b,z,W),i&&vs){g=0;break t}break;default:W=Pe,Pe=0,ii=null,Ts(t,b,z,W)}}xS(),g=nn;break}catch(at){Ug(t,at)}while(!0);return n&&t.shellSuspendCounter++,la=yr=null,Ue=r,Rt.H=l,Rt.A=u,_e===null&&(ke=null,Se=0,Dl()),g}function xS(){for(;_e!==null;)zg(_e)}function yS(t,n){var i=Ue;Ue|=2;var r=Og(),l=Pg();ke!==t||Se!==n?(Sc=null,yc=k()+500,bs(t,n)):vs=Aa(t,n);t:do try{if(Pe!==0&&_e!==null){n=_e;var u=ii;e:switch(Pe){case 1:Pe=0,ii=null,Ts(t,n,u,1);break;case 2:case 9:if(Im(u)){Pe=0,ii=null,Ig(n);break}n=function(){Pe!==2&&Pe!==9||ke!==t||(Pe=7),qi(t)},u.then(n,n);break t;case 3:Pe=7;break t;case 4:Pe=5;break t;case 7:Im(u)?(Pe=0,ii=null,Ig(n)):(Pe=0,ii=null,Ts(t,n,u,7));break;case 5:var g=null;switch(_e.tag){case 26:g=_e.memoizedState;case 5:case 27:var b=_e;if(g?C_(g):b.stateNode.complete){Pe=0,ii=null;var z=b.sibling;if(z!==null)_e=z;else{var W=b.return;W!==null?(_e=W,Tc(W)):_e=null}break e}}Pe=0,ii=null,Ts(t,n,u,5);break;case 6:Pe=0,ii=null,Ts(t,n,u,6);break;case 8:_h(),nn=6;break t;default:throw Error(s(462))}}SS();break}catch(at){Ug(t,at)}while(!0);return la=yr=null,Rt.H=r,Rt.A=l,Ue=i,_e!==null?0:(ke=null,Se=0,Dl(),nn)}function SS(){for(;_e!==null&&!ce();)zg(_e)}function zg(t){var n=J0(t.alternate,t,pa);t.memoizedProps=t.pendingProps,n===null?Tc(t):_e=n}function Ig(t){var n=t,i=n.alternate;switch(n.tag){case 15:case 0:n=j0(i,n,n.pendingProps,n.type,void 0,Se);break;case 11:n=j0(i,n,n.pendingProps,n.type.render,n.ref,Se);break;case 5:Tf(n);var r=n;r===Sn&&(pe?(Il(r),r.tag===5&&r.stateNode!=null&&(je=r.stateNode)):(Il(r),pe=!0));default:tg(i,n),n=_e=Am(n,pa),n=J0(i,n,pa)}t.memoizedProps=t.pendingProps,n===null?Tc(t):_e=n}function Ts(t,n,i,r){la=yr=null,Tf(n),us=null,To=0;var l=n.return;try{if(lS(t,l,n,i,Se)){nn=1,ic(t,hi(i,t.current)),_e=null;return}}catch(u){if(l!==null)throw _e=l,u;nn=1,ic(t,hi(i,t.current)),_e=null;return}n.flags&32768?(pe||r===1?t=!0:vs||(Se&536870912)!==0?t=!1:(ka=t=!0,(r===2||r===9||r===3||r===6)&&(r=Cn.current,r!==null&&r.tag===13&&(r.flags|=16384))),Bg(n,t)):Tc(n)}function Tc(t){var n=t;do{if((n.flags&32768)!==0){Bg(n,ka);return}t=n.return;var i=hS(n.alternate,n,pa);if(i!==null){_e=i;return}if(n=n.sibling,n!==null){_e=n;return}_e=n=t}while(n!==null);nn===0&&(nn=5)}function Bg(t,n){do{var i=dS(t.alternate,t);if(i!==null){i.flags&=32767,_e=i;return}if(i=t.return,i!==null&&(i.flags|=32768,i.subtreeFlags=0,i.deletions=null),!n&&(t=t.sibling,t!==null)){_e=t;return}_e=t=i}while(t!==null);nn=6,_e=null}function Fg(t,n,i,r,l,u,g,b,z,W,at,pt){t.cancelPendingCommit=null;do Ac();while($e!==0);if((Ue&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===ke&&(_e=ke=null,Se=0),Lr=n,Ai=t,ji=i,gh=l,Cg=r,MS(t,n,i,g,b,z,pt)}}function MS(t,n,i,r,l,u,g){var b=n.lanes|n.childLanes;if(mh=b,b|=Ju,wu(t,i,b,r,l,u),Ss=null,(i&335544064)===i?(Ms=Ky(t),r=10262):(Ms=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,CS(Ot,function(){return Mh(),null})):(t.callbackNode=null,t.callbackPriority=0),fc=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=Rt.T,Rt.T=null,l=It.p,It.p=2,u=Ue,Ue|=4;try{pS(t,n,i)}finally{Ue=u,It.p=l,Rt.T=r}}$e=1,fc?ys=WS(g,t.containerInfo,Ms,xh,yh,bS,Sh,Mh,ES):(xh(),yh(),Sh())}function ES(t){if($e!==0){var n=Ai.onRecoverableError;n(t,{componentStack:null})}}function bS(){$e===3&&($e=0,Sg(Lr,Ai),$e=4)}function xh(){if($e===1){$e=0;var t=Ai,n=Lr,i=ji,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=Rt.T,Rt.T=null;var l=It.p;It.p=2;var u=Ue;Ue|=4;try{Io=pc=!1,xg(n,t,i),i=Oh;var g=gm(t.containerInfo),b=i.focusedElem,z=i.selectionRange;if(g!==b&&b&&b.ownerDocument&&mm(b.ownerDocument.documentElement,b)){if(z!==null&&Yu(b)){var W=z.start,at=z.end;if(at===void 0&&(at=W),"selectionStart"in b)b.selectionStart=W,b.selectionEnd=Math.min(at,b.value.length);else{var pt=b.ownerDocument||document,q=pt&&pt.defaultView||window;if(q.getSelection){var et=q.getSelection(),wt=b.textContent.length,Xt=Math.min(z.start,wt),fe=z.end===void 0?Xt:Math.min(z.end,wt);!et.extend&&Xt>fe&&(g=fe,fe=Xt,Xt=g);var Y=pm(b,Xt),H=pm(b,fe);if(Y&&H&&(et.rangeCount!==1||et.anchorNode!==Y.node||et.anchorOffset!==Y.offset||et.focusNode!==H.node||et.focusOffset!==H.offset)){var tt=pt.createRange();tt.setStart(Y.node,Y.offset),et.removeAllRanges(),Xt>fe?(et.addRange(tt),et.extend(H.node,H.offset)):(tt.setEnd(H.node,H.offset),et.addRange(tt))}}}}for(pt=[],et=b;et=et.parentNode;)et.nodeType===1&&pt.push({element:et,left:et.scrollLeft,top:et.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<pt.length;b++){var dt=pt[b];dt.element.scrollLeft=dt.left,dt.element.scrollTop=dt.top}}Ls=!!Lh,Oh=Lh=null}finally{Ue=u,It.p=l,Rt.T=r}}t.current=n,$e=2}}function yh(){if($e===2){$e=0;var t=Ai,n=Lr,i=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||i){i=Rt.T,Rt.T=null;var r=It.p;It.p=2;var l=Ue;Ue|=4;try{dg(t,n.alternate,n)}finally{Ue=l,It.p=r,Rt.T=i}}$e=3}}function Sh(){if($e===4||$e===3){$e=0;var t=ys;ys=null,Be();var n=Ai,i=Lr,r=ji,l=Cg,u=(r&335544064)===r?10262:10256;if((i.subtreeFlags&u)!==0||(i.flags&u)!==0?$e=5:($e=0,Lr=Ai=null,Hg(n,n.pendingLanes)),u=n.pendingLanes,u===0&&(ja=null),ct(r),i=i.stateNode,We&&typeof We.onCommitFiberRoot=="function")try{We.onCommitFiberRoot(Te,i,void 0,(i.current.flags&128)===128)}catch{}if(l!==null){i=Rt.T,u=It.p,It.p=2,Rt.T=null;try{for(var g=n.onRecoverableError,b=0;b<l.length;b++){var z=l[b];g(z.value,{componentStack:z.stack})}}finally{Rt.T=i,It.p=u}}if(l=Ss,g=Ms,Ms=null,l!==null&&(Ss=null,g===null&&(g=[]),t!==null))for(z=0;z<l.length;z++)i=(0,l[z])(g),i!==void 0&&t.finished.finally(i);(ji&3)!==0&&Ac(),qi(n),u=n.pendingLanes,(r&261930)!==0&&(u&42)!==0?n===Mc?Go++:(Go=0,Mc=n):(Go=0,Mc=null),Vo(0)}}function Hg(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Mo(n)))}function Ac(){return ys!==null&&(ys.skipTransition(),ys=null),xh(),yh(),Sh(),Mh()}function Mh(){if($e!==5)return!1;var t=Ai,n=mh;mh=0;var i=ct(ji),r=Rt.T,l=It.p;try{It.p=32>i?32:i,Rt.T=null,i=gh,gh=null;var u=Ai,g=ji;if($e=0,Lr=Ai=null,ji=0,(Ue&6)!==0)throw Error(s(331));var b=Ue;if(Ue|=4,Tg(u.current),Mg(u,u.current,g,i),Ue=b,Vo(0,!1),We&&typeof We.onPostCommitFiberRoot=="function")try{We.onPostCommitFiberRoot(Te,u)}catch{}return!0}finally{It.p=l,Rt.T=r,Hg(t,n)}}function Gg(t,n,i){n=hi(i,n),n=Ff(t.stateNode,n,2),t=Ia(t,n,2),t!==null&&(pr(t,2),qi(t))}function ze(t,n,i){if(t.tag===3)Gg(t,t,i);else for(;n!==null;){if(n.tag===3){Gg(n,t,i);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(ja===null||!ja.has(r))){t=hi(i,t),i=I0(2),r=Ia(n,i,2),r!==null&&(B0(i,r,n,t),pr(r,2),qi(r));break}}n=n.return}}function Eh(t,n,i){var r=t.pingCache;if(r===null){r=t.pingCache=new _S;var l=new Set;r.set(n,l)}else l=r.get(n),l===void 0&&(l=new Set,r.set(n,l));l.has(i)||(dh=!0,l.add(i),t=TS.bind(null,t,n,i),n.then(t,t))}function TS(t,n,i){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&i,t.warmLanes&=~i,ke===t&&(Se&i)===i&&((nn===4||nn===3&&(Se&62914560)===Se&&300>k()-xc)&&(Ue&2)===0?bs(t,0):vc|=i,xs===Se&&(xs=0)),qi(t)}function Vg(t,n){n===0&&(n=xl()),t=_r(t,n),t!==null&&(pr(t,n),qi(t))}function AS(t){var n=t.memoizedState,i=0;n!==null&&(i=n.retryLane),Vg(t,i)}function RS(t,n){var i=0;switch(t.tag){case 31:case 13:var r=t.stateNode,l=t.memoizedState;l!==null&&(i=l.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),Vg(t,i)}function CS(t,n){return Gt(t,n)}var As=null,Rs=null,bh=!1,Rc=!1,Th=!1,Ya=0;function qi(t){t!==Rs&&t.next===null&&(Rs===null?As=Rs=t:Rs=Rs.next=t),Rc=!0,bh||(bh=!0,NS())}function Vo(t,n){if(!Th&&Rc){Th=!0;do for(var i=!1,r=As;r!==null;){if(t!==0){var l=r.pendingLanes;if(l===0)var u=0;else{var g=r.suspendedLanes,b=r.pingedLanes;u=(1<<31-On(42|t)+1)-1,u&=l&~(g&~b),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(i=!0,qg(r,u))}else u=Se,u=ta(r,r===ke?u:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(u&3)===0||Aa(r,u)||(i=!0,qg(r,u));r=r.next}while(i);Th=!1}}function wS(){kg()}function kg(){Rc=bh=!1;var t=0;Ya!==0&&GS()&&(t=Ya);for(var n=k(),i=null,r=As;r!==null;){var l=r.next,u=Xg(r,n);u===0?(r.next=null,i===null?As=l:i.next=l,l===null&&(Rs=i)):(i=r,(t!==0||(u&3)!==0)&&(Rc=!0)),r=l}$e!==0&&$e!==5||Vo(t),Ya!==0&&(Ya=0)}function Xg(t,n){for(var i=t.suspendedLanes,r=t.pingedLanes,l=t.expirationTimes,u=t.pendingLanes&-62914561;0<u;){var g=31-On(u),b=1<<g,z=l[g];z===-1?((b&i)===0||(b&r)!==0)&&(l[g]=Cu(b,n)):z<=n&&(t.expiredLanes|=b),u&=~b}if(n=ke,i=Se,i=ta(t,t===n?i:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,i===0||t===n&&(Pe===2||Pe===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&me(r),t.callbackNode=null,t.callbackPriority=0;if((i&3)===0||Aa(t,i)){if(n=i&-i,n===t.callbackPriority)return n;switch(r!==null&&me(r),ct(i)){case 2:case 8:i=vt;break;case 32:i=Ot;break;case 268435456:i=le;break;default:i=Ot}return r=jg.bind(null,t),i=Gt(i,r),t.callbackPriority=n,t.callbackNode=i,n}return r!==null&&r!==null&&me(r),t.callbackPriority=2,t.callbackNode=null,2}function jg(t,n){if($e!==0&&$e!==5)return t.callbackNode=null,t.callbackPriority=0,null;var i=t.callbackNode;if(Ac()&&t.callbackNode!==i)return null;var r=Se;return r=ta(t,t===ke?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(Ng(t,r,n),Xg(t,k()),t.callbackNode!=null&&t.callbackNode===i?jg.bind(null,t):null)}function qg(t,n){if(Ac())return null;Ng(t,n,!0)}function NS(){kS(function(){(Ue&6)!==0?Gt(ft,wS):kg()})}function Ah(){if(Ya===0){var t=Er;t===0&&(t=hr,hr<<=1,(hr&261888)===0&&(hr=256)),Ya=t}return Ya}function Yg(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:El(t)}function DS(t,n,i,r,l){if(n==="submit"&&i&&i.stateNode===l){var u=Yg((l[Dt]||null).action),g=r.submitter;g&&(n=(n=g[Dt]||null)?Yg(n.formAction):g.getAttribute("formAction"),n!==null&&(u=n,g=null));var b=new Rl("action","action",null,r,l);t.push({event:b,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Ya!==0){var z=new FormData(l,g);Of(i,{pending:!0,data:z,method:l.method,action:u},null,z)}}else typeof u=="function"&&(b.preventDefault(),z=new FormData(l,g),Of(i,{pending:!0,data:z,method:l.method,action:u},u,z))},currentTarget:l}]})}}for(var Rh=0;Rh<Qu.length;Rh++){var Ch=Qu[Rh],US=Ch.toLowerCase(),LS=Ch[0].toUpperCase()+Ch.slice(1);Mi(US,"on"+LS)}Mi(xm,"onAnimationEnd"),Mi(ym,"onAnimationIteration"),Mi(Sm,"onAnimationStart"),Mi("dblclick","onDoubleClick"),Mi("focusin","onFocus"),Mi("focusout","onBlur"),Mi(Vy,"onTransitionRun"),Mi(ky,"onTransitionStart"),Mi(Xy,"onTransitionCancel"),Mi(Mm,"onTransitionEnd"),pn("onMouseEnter",["mouseout","mouseover"]),pn("onMouseLeave",["mouseout","mouseover"]),pn("onPointerEnter",["pointerout","pointerover"]),pn("onPointerLeave",["pointerout","pointerover"]),sn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),sn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),sn("onBeforeInput",["compositionend","keypress","textInput","paste"]),sn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),sn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),sn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ko="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),OS=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ko));function Wg(t,n){n=(n&4)!==0;for(var i=0;i<t.length;i++){var r=t[i],l=r.event;r=r.listeners;t:{var u=void 0;if(n)for(var g=r.length-1;0<=g;g--){var b=r[g],z=b.instance,W=b.currentTarget;if(b=b.listener,z!==u&&l.isPropagationStopped())break t;u=b,l.currentTarget=W;try{u(l)}catch(at){Nl(at)}l.currentTarget=null,u=z}else for(g=0;g<r.length;g++){if(b=r[g],z=b.instance,W=b.currentTarget,b=b.listener,z!==u&&l.isPropagationStopped())break t;u=b,l.currentTarget=W;try{u(l)}catch(at){Nl(at)}l.currentTarget=null,u=z}}}}function ve(t,n){var i=n[ie];i===void 0&&(i=n[ie]=new Set);var r=t+"__bubble";i.has(r)||(Zg(n,t,2,!1),i.add(r))}function wh(t,n,i){var r=0;n&&(r|=4),Zg(i,t,r,n)}var Cc="_reactListening"+Math.random().toString(36).slice(2);function Nh(t){if(!t[Cc]){t[Cc]=!0,Ra.forEach(function(i){i!=="selectionchange"&&(OS.has(i)||wh(i,!1,t),wh(i,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Cc]||(n[Cc]=!0,wh("selectionchange",!1,n))}}function Zg(t,n,i,r){switch(B_(n)){case 2:var l=AM;break;case 8:l=RM;break;default:l=Kh}i=l.bind(null,n,i,t),l=void 0,!Iu||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),r?l!==void 0?t.addEventListener(n,i,{capture:!0,passive:l}):t.addEventListener(n,i,!0):l!==void 0?t.addEventListener(n,i,{passive:l}):t.addEventListener(n,i,!1)}function Dh(t,n,i,r,l){var u=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var g=r.tag;if(g===3||g===4){var b=r.stateNode.containerInfo;if(b===l)break;if(g===4)for(g=r.return;g!==null;){var z=g.tag;if((z===3||z===4)&&g.stateNode.containerInfo===l)return;g=g.return}for(;b!==null;){if(g=Yt(b),g===null)return;if(z=g.tag,z===5||z===6||z===26||z===27){r=u=g;continue t}b=b.parentNode}}r=r.return}Zp(function(){var W=u,at=Pu(i),pt=[];t:{var q=Em.get(t);if(q!==void 0){var et=Rl,wt=t;switch(t){case"keypress":if(Tl(i)===0)break t;case"keydown":case"keyup":et=vy;break;case"focusin":wt="focus",et=Gu;break;case"focusout":wt="blur",et=Gu;break;case"beforeblur":case"afterblur":et=Gu;break;case"click":if(i.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":et=Jp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":et=sy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":et=Ey;break;case xm:case ym:case Sm:et=cy;break;case Mm:et=Ty;break;case"scroll":case"scrollend":et=ay;break;case"wheel":et=Ry;break;case"copy":case"cut":case"paste":et=fy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":et=tm;break;case"submit":et=Sy;break;case"toggle":case"beforetoggle":et=wy}var Xt=(n&4)!==0,fe=!Xt&&(t==="scroll"||t==="scrollend"),Y=Xt?q!==null?q+"Capture":null:q;Xt=[];for(var H=W,tt;H!==null;){var dt=H;if(tt=dt.stateNode,dt=dt.tag,dt!==5&&dt!==26&&dt!==27||tt===null||Y===null||(dt=uo(H,Y),dt!=null&&Xt.push(Xo(H,dt,tt))),fe)break;H=H.return}0<Xt.length&&(q=new et(q,wt,null,i,at),pt.push({event:q,listeners:Xt}))}}if((n&7)===0){t:{if(et=t==="mouseover"||t==="pointerover",q=t==="mouseout"||t==="pointerout",et&&i!==Ou&&(wt=i.relatedTarget||i.fromElement)&&(Yt(wt)||wt[Jt]))break t;(q||et)&&(wt=at.window===at?at:(et=at.ownerDocument)?et.defaultView||et.parentWindow:window,q?(et=i.relatedTarget||i.toElement,q=W,et=et?Yt(et):null,et!==null&&(fe=f(et),Xt=et.tag,et!==fe||Xt!==5&&Xt!==27&&Xt!==6)&&(et=null)):(q=null,et=W),q!==et&&(Xt=Jp,dt="onMouseLeave",Y="onMouseEnter",H="mouse",(t==="pointerout"||t==="pointerover")&&(Xt=tm,dt="onPointerLeave",Y="onPointerEnter",H="pointer"),fe=q==null?wt:ye(q),tt=et==null?wt:ye(et),wt=new Xt(dt,H+"leave",q,i,at),wt.target=fe,wt.relatedTarget=tt,dt=null,Yt(at)===W&&(Xt=new Xt(Y,H+"enter",et,i,at),Xt.target=tt,Xt.relatedTarget=fe,dt=Xt),fe=dt,Xt=q&&et?F(q,et,PS):null,q!==null&&Kg(pt,wt,q,Xt,!1),et!==null&&fe!==null&&Kg(pt,fe,et,Xt,!0)))}t:{if(q=W?ye(W):window,et=q.nodeName&&q.nodeName.toLowerCase(),et==="select"||et==="input"&&q.type==="file")var Ft=lm;else if(sm(q))if(cm)Ft=Fy;else{Ft=Iy;var Me=zy}else et=q.nodeName,!et||et.toLowerCase()!=="input"||q.type!=="checkbox"&&q.type!=="radio"?W&&Lu(W.elementType)&&(Ft=lm):Ft=By;if(Ft&&(Ft=Ft(t,W))){om(pt,Ft,i,at);break t}Me&&Me(t,q,W)}switch(Me=W?ye(W):window,t){case"focusin":(sm(Me)||Me.contentEditable==="true")&&(es=Me,Wu=W,xo=null);break;case"focusout":xo=Wu=es=null;break;case"mousedown":Zu=!0;break;case"contextmenu":case"mouseup":case"dragend":Zu=!1,_m(pt,i,at);break;case"selectionchange":if(Gy)break;case"keydown":case"keyup":_m(pt,i,at)}var Zt;if(ku)t:{switch(t){case"compositionstart":var ee="onCompositionStart";break t;case"compositionend":ee="onCompositionEnd";break t;case"compositionupdate":ee="onCompositionUpdate";break t}ee=void 0}else ts?am(t,i)&&(ee="onCompositionEnd"):t==="keydown"&&i.keyCode===229&&(ee="onCompositionStart");ee&&(em&&i.locale!=="ko"&&(ts||ee!=="onCompositionStart"?ee==="onCompositionEnd"&&ts&&(Zt=Kp()):(Ca=at,Bu="value"in Ca?Ca.value:Ca.textContent,ts=!0)),Me=wc(W,ee),0<Me.length&&(ee=new $p(ee,t,null,i,at),pt.push({event:ee,listeners:Me}),Zt?ee.data=Zt:(Zt=rm(i),Zt!==null&&(ee.data=Zt)))),(Zt=Dy?Uy(t,i):Ly(t,i))&&(ee=wc(W,"onBeforeInput"),0<ee.length&&(Me=new $p("onBeforeInput","beforeinput",null,i,at),pt.push({event:Me,listeners:ee}),Me.data=Zt)),DS(pt,t,W,i,at)}Wg(pt,n)})}function Xo(t,n,i){return{instance:t,listener:n,currentTarget:i}}function wc(t,n){for(var i=n+"Capture",r=[];t!==null;){var l=t,u=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||u===null||(l=uo(t,i),l!=null&&r.unshift(Xo(t,l,u)),l=uo(t,n),l!=null&&r.push(Xo(t,l,u))),t.tag===3)return r;t=t.return}return[]}function PS(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Kg(t,n,i,r,l){for(var u=n._reactName,g=[];i!==null&&i!==r;){var b=i,z=b.alternate,W=b.stateNode;if(b=b.tag,z!==null&&z===r)break;b!==5&&b!==26&&b!==27||W===null||(z=W,l?(W=uo(i,u),W!=null&&g.unshift(Xo(i,W,z))):l||(W=uo(i,u),W!=null&&g.push(Xo(i,W,z)))),i=i.return}g.length!==0&&t.push({event:n,listeners:g})}var zS=/\r\n?/g,IS=/\u0000|\uFFFD/g;function Qg(t){return(typeof t=="string"?t:""+t).replace(zS,`
`).replace(IS,"")}function Jg(t,n){return n=Qg(n),Qg(t)===n}function Ie(t,n,i,r,l,u){switch(i){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||Qr(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&Qr(t,""+r);else return;break;case"className":Ml(t,"class",r);break;case"tabIndex":Ml(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Ml(t,i,r);break;case"style":Yp(t,r,u);return;case"data":if(n!=="object"){Ml(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||i!=="href")){t.removeAttribute(i);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(i);break}r=El(r),t.setAttribute(i,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(i,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(i==="formAction"?(n!=="input"&&Ie(t,n,"name",l.name,l,null),Ie(t,n,"formEncType",l.formEncType,l,null),Ie(t,n,"formMethod",l.formMethod,l,null),Ie(t,n,"formTarget",l.formTarget,l,null)):(Ie(t,n,"encType",l.encType,l,null),Ie(t,n,"method",l.method,l,null),Ie(t,n,"target",l.target,l,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(i);break}r=El(r),t.setAttribute(i,r);break;case"onClick":r!=null&&(t.onclick=zi);return;case"onScroll":r!=null&&ve("scroll",t);return;case"onScrollEnd":r!=null&&ve("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));(u!=null?u.__html:void 0)!==i&&(t.innerHTML=i)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}i=El(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",i);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,r):t.removeAttribute(i);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,""):t.removeAttribute(i);break;case"capture":case"download":r===!0?t.setAttribute(i,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,r):t.removeAttribute(i);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(i,r):t.removeAttribute(i);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(i):t.setAttribute(i,r);break;case"popover":ve("beforetoggle",t),ve("toggle",t),Sl(t,"popover",r);break;case"xlinkActuate":na(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":na(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":na(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":na(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":na(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":na(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":na(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":na(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":na(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":Sl(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")i=ny.get(i)||i,Sl(t,i,r);else return}Ne=!0}function Uh(t,n,i,r,l,u){switch(i){case"style":Yp(t,r,u);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));(u!=null?u.__html:void 0)!==i&&(t.innerHTML=i)}}break;case"children":if(typeof r=="string")Qr(t,r);else if(typeof r=="number"||typeof r=="bigint")Qr(t,""+r);else return;break;case"onScroll":r!=null&&ve("scroll",t);return;case"onScrollEnd":r!=null&&ve("scrollend",t);return;case"onClick":r!=null&&(t.onclick=zi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Ve.hasOwnProperty(i))t:{if(i[0]==="o"&&i[1]==="n"&&(l=i.endsWith("Capture"),u=i.slice(2,l?i.length-7:void 0),n=t[Dt]||null,n=n!=null?n[i]:null,typeof n=="function"&&t.removeEventListener(u,n,l),typeof r=="function")){typeof n!="function"&&n!==null&&(i in t?t[i]=null:t.hasAttribute(i)&&t.removeAttribute(i)),t.addEventListener(u,r,l);break t}Ne=!0,i in t?t[i]=r:r===!0?t.setAttribute(i,""):Sl(t,i,r)}return}Ne=!0}function Dn(t,n,i){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ve("error",t),ve("load",t);var r=!1,l=!1,u;for(u in i)if(i.hasOwnProperty(u)){var g=i[u];if(g!=null)switch(u){case"src":r=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ie(t,n,u,g,i,null)}}l&&Ie(t,n,"srcSet",i.srcSet,i,null),r&&Ie(t,n,"src",i.src,i,null);return;case"input":ve("invalid",t);var b=u=g=l=null,z=null,W=null;for(r in i)if(i.hasOwnProperty(r)){var at=i[r];if(at!=null)switch(r){case"name":l=at;break;case"type":g=at;break;case"checked":z=at;break;case"defaultChecked":W=at;break;case"value":u=at;break;case"defaultValue":b=at;break;case"children":case"dangerouslySetInnerHTML":if(at!=null)throw Error(s(137,n));break;default:Ie(t,n,r,at,i,null)}}kp(t,u,b,z,W,g,l,!1);return;case"select":ve("invalid",t),r=g=u=null;for(l in i)if(i.hasOwnProperty(l)&&(b=i[l],b!=null))switch(l){case"value":u=b;break;case"defaultValue":g=b;break;case"multiple":r=b;default:Ie(t,n,l,b,i,null)}n=u,i=g,t.multiple=!!r,n!=null?Kr(t,!!r,n,!1):i!=null&&Kr(t,!!r,i,!0);return;case"textarea":ve("invalid",t),u=l=r=null;for(g in i)if(i.hasOwnProperty(g)&&(b=i[g],b!=null))switch(g){case"value":r=b;break;case"defaultValue":l=b;break;case"children":u=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(s(91));break;default:Ie(t,n,g,b,i,null)}jp(t,r,l,u);return;case"option":for(z in i)if(i.hasOwnProperty(z)&&(r=i[z],r!=null))switch(z){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Ie(t,n,z,r,i,null)}return;case"dialog":ve("beforetoggle",t),ve("toggle",t),ve("cancel",t),ve("close",t);break;case"iframe":case"object":ve("load",t);break;case"video":case"audio":for(r=0;r<ko.length;r++)ve(ko[r],t);break;case"image":ve("error",t),ve("load",t);break;case"details":ve("toggle",t);break;case"embed":case"source":case"link":ve("error",t),ve("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(W in i)if(i.hasOwnProperty(W)&&(r=i[W],r!=null))switch(W){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ie(t,n,W,r,i,null)}return;default:if(Lu(n)){for(at in i)i.hasOwnProperty(at)&&(r=i[at],r!==void 0&&Uh(t,n,at,r,i,void 0));return}}for(b in i)i.hasOwnProperty(b)&&(r=i[b],r!=null&&Ie(t,n,b,r,i,null))}var BS={};function FS(t,n,i,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,u=null,g=null,b=null,z=null,W=null,at=null;for(et in i){var pt=i[et];if(i.hasOwnProperty(et)&&pt!=null)switch(et){case"checked":break;case"value":break;case"defaultValue":z=pt;default:r.hasOwnProperty(et)||Ie(t,n,et,null,r,pt)}}for(var q in r){var et=r[q];if(pt=i[q],r.hasOwnProperty(q)&&(et!=null||pt!=null))switch(q){case"type":et!==pt&&(Ne=!0),u=et;break;case"name":et!==pt&&(Ne=!0),l=et;break;case"checked":et!==pt&&(Ne=!0),W=et;break;case"defaultChecked":et!==pt&&(Ne=!0),at=et;break;case"value":et!==pt&&(Ne=!0),g=et;break;case"defaultValue":et!==pt&&(Ne=!0),b=et;break;case"children":case"dangerouslySetInnerHTML":if(et!=null)throw Error(s(137,n));break;default:et!==pt&&Ie(t,n,q,et,r,pt)}}Du(t,g,b,z,W,at,u,l);return;case"select":et=g=b=q=null;for(u in i)if(z=i[u],i.hasOwnProperty(u)&&z!=null)switch(u){case"value":break;case"multiple":et=z;default:r.hasOwnProperty(u)||Ie(t,n,u,null,r,z)}for(l in r)if(u=r[l],z=i[l],r.hasOwnProperty(l)&&(u!=null||z!=null))switch(l){case"value":u!==z&&(Ne=!0),q=u;break;case"defaultValue":u!==z&&(Ne=!0),b=u;break;case"multiple":u!==z&&(Ne=!0),g=u;default:u!==z&&Ie(t,n,l,u,r,z)}n=b,i=g,r=et,q!=null?Kr(t,!!i,q,!1):!!r!=!!i&&(n!=null?Kr(t,!!i,n,!0):Kr(t,!!i,i?[]:"",!1));return;case"textarea":et=q=null;for(b in i)if(l=i[b],i.hasOwnProperty(b)&&l!=null&&!r.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:Ie(t,n,b,null,r,l)}for(g in r)if(l=r[g],u=i[g],r.hasOwnProperty(g)&&(l!=null||u!=null))switch(g){case"value":l!==u&&(Ne=!0),q=l;break;case"defaultValue":l!==u&&(Ne=!0),et=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(s(91));break;default:l!==u&&Ie(t,n,g,l,r,u)}Xp(t,q,et);return;case"option":for(var wt in i)if(q=i[wt],i.hasOwnProperty(wt)&&q!=null&&!r.hasOwnProperty(wt))switch(wt){case"selected":t.selected=!1;break;default:Ie(t,n,wt,null,r,q)}for(z in r)if(q=r[z],et=i[z],r.hasOwnProperty(z)&&q!==et&&(q!=null||et!=null))switch(z){case"selected":q!==et&&(Ne=!0),t.selected=q&&typeof q!="function"&&typeof q!="symbol";break;default:Ie(t,n,z,q,r,et)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Xt in i)q=i[Xt],i.hasOwnProperty(Xt)&&q!=null&&!r.hasOwnProperty(Xt)&&Ie(t,n,Xt,null,r,q);for(W in r)if(q=r[W],et=i[W],r.hasOwnProperty(W)&&q!==et&&(q!=null||et!=null))switch(W){case"children":case"dangerouslySetInnerHTML":if(q!=null)throw Error(s(137,n));break;default:Ie(t,n,W,q,r,et)}return;default:if(Lu(n)){for(var fe in i)q=i[fe],i.hasOwnProperty(fe)&&q!==void 0&&!r.hasOwnProperty(fe)&&Uh(t,n,fe,void 0,r,q);for(at in r)q=r[at],et=i[at],!r.hasOwnProperty(at)||q===et||q===void 0&&et===void 0||Uh(t,n,at,q,r,et);return}}for(var Y in i)q=i[Y],i.hasOwnProperty(Y)&&q!=null&&!r.hasOwnProperty(Y)&&Ie(t,n,Y,null,r,q);for(pt in r)q=r[pt],et=i[pt],!r.hasOwnProperty(pt)||q===et||q==null&&et==null||Ie(t,n,pt,q,r,et)}function $g(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function HS(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,i=performance.getEntriesByType("resource"),r=0;r<i.length;r++){var l=i[r],u=l.transferSize,g=l.initiatorType,b=l.duration;if(u&&b&&$g(g)){for(g=0,b=l.responseEnd,r+=1;r<i.length;r++){var z=i[r],W=z.startTime;if(W>b)break;var at=z.transferSize,pt=z.initiatorType;at&&$g(pt)&&(z=z.responseEnd,g+=at*(z<b?1:(b-W)/(z-W)))}if(--r,n+=8*(u+g)/(l.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Lh=null,Oh=null;function jo(t){return t.nodeType===9?t:t.ownerDocument}function t_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function e_(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function n_(t,n,i,r){return i=jo(i).createElement(t),i[Tt]=r,i[Dt]=n,Dn(i,t,n),Ze(i),i}function Ph(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var zh=null;function GS(){var t=window.event;return t&&t.type==="popstate"?t===zh?!1:(zh=t,!0):(zh=null,!1)}var Ih=typeof setTimeout=="function"?setTimeout:void 0,VS=typeof clearTimeout=="function"?clearTimeout:void 0,i_=typeof Promise=="function"?Promise:void 0,a_=typeof requestAnimationFrame=="function"?requestAnimationFrame:Ih,kS=typeof queueMicrotask=="function"?queueMicrotask:typeof i_<"u"?function(t){return i_.resolve(null).then(t).catch(XS)}:Ih;function XS(t){setTimeout(function(){throw t})}function Wa(t){return t==="head"}function r_(t,n){var i=n,r=0;do{var l=i.nextSibling;if(t.removeChild(i),l&&l.nodeType===8)if(i=l.data,i==="/$"||i==="/&"){if(r===0){t.removeChild(l),Os(n);return}r--}else if(i==="$"||i==="$?"||i==="$~"||i==="$!"||i==="&")r++;else if(i==="html")jh(t.ownerDocument.documentElement);else if(i==="head"){i=t.ownerDocument.head,jh(i);for(var u=i.firstChild;u;){var g=u.nextSibling,b=u.nodeName;u[Xe]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&u.rel.toLowerCase()==="stylesheet"||i.removeChild(u),u=g}}else i==="body"&&jh(t.ownerDocument.body);i=l}while(i);Os(n)}function s_(t,n){var i=t;t=0;do{var r=i.nextSibling;if(i.nodeType===1?n?(i._stashedDisplay=i.style.display,i.style.display="none"):(i.style.display=i._stashedDisplay||"",i.getAttribute("style")===""&&i.removeAttribute("style")):i.nodeType===3&&(n?(i._stashedText=i.nodeValue,i.nodeValue=""):i.nodeValue=i._stashedText||""),r&&r.nodeType===8)if(i=r.data,i==="/$"){if(t===0)break;t--}else i!=="$"&&i!=="$?"&&i!=="$~"&&i!=="$!"||t++;i=r}while(i)}function o_(t,n,i){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,i!=null&&(t.style.viewTransitionClass=i),i=getComputedStyle(t),i.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var l=r=0;l<n.length;l++){var u=n[l];0<u.width&&0<u.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+i.paddingTop,t.marginBottom="-"+i.paddingBottom)}}function l_(t,n){t=t.style,n=n.style;var i=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=i==null||typeof i=="boolean"?"":(""+i).trim(),i=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=i==null||typeof i=="boolean"?"":(""+i).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(i=n.display,t.display=i==null||typeof i=="boolean"?"":i,i=n.margin,i!=null?t.margin=i:(i=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=i==null||typeof i=="boolean"?"":i,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function jS(t,n,i){return i=i.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=i.innerHeight&&t.left<=i.innerWidth}}function Bh(t){var n=t.getBoundingClientRect(),i=getComputedStyle(t);return jS(n,i,t)}function qS(t){return t.documentElement.clientHeight}function YS(t){this.addEventListener("load",t),this.addEventListener("error",t)}function WS(t,n,i,r,l,u,g,b,z){var W=n.nodeType===9?n:n.ownerDocument;try{var at=W.startViewTransition({update:function(){var q=W.defaultView,et=q.navigation&&q.navigation.transition,wt=W.fonts.status;r();var Xt=[];if(wt==="loaded"&&(qS(W),W.fonts.status==="loading"&&Xt.push(W.fonts.ready)),wt=Xt.length,t!==null)for(var fe=t.suspenseyImages,Y=0,H=0;H<fe.length;H++){var tt=fe[H];if(!tt.complete){var dt=tt.getBoundingClientRect();if(0<dt.bottom&&0<dt.right&&dt.top<q.innerHeight&&dt.left<q.innerWidth){if(Y+=w_(tt),Y>Uc){Xt.length=wt;break}tt=new Promise(YS.bind(tt)),Xt.push(tt)}}}if(0<Xt.length)return q=Promise.race([Promise.all(Xt),new Promise(function(Ft){return setTimeout(Ft,500)})]).then(l,l),(et?Promise.allSettled([et.finished,q]):q).then(u,u);if(l(),et)return et.finished.then(u,u);u()},types:i});W.__reactViewTransition=at;var pt=[];return at.ready.then(function(){for(var q=W.documentElement.getAnimations({subtree:!0}),et=0;et<q.length;et++){var wt=q[et],Xt=wt.effect,fe=Xt.pseudoElement;if(fe!=null&&fe.startsWith("::view-transition")){pt.push(wt),wt=Xt.getKeyframes();for(var Y=fe=void 0,H=!0,tt=0;tt<wt.length;tt++){var dt=wt[tt],Ft=dt.width;if(fe===void 0)fe=Ft;else if(fe!==Ft){H=!1;break}if(Ft=dt.height,Y===void 0)Y=Ft;else if(Y!==Ft){H=!1;break}delete dt.width,delete dt.height,dt.transform==="none"&&delete dt.transform}H&&fe!==void 0&&Y!==void 0&&(Xt.setKeyframes(wt),H=getComputedStyle(Xt.target,Xt.pseudoElement),H.width!==fe||H.height!==Y)&&(H=wt[0],H.width=fe,H.height=Y,H=wt[wt.length-1],H.width=fe,H.height=Y,Xt.setKeyframes(wt))}}g()},function(q){W.__reactViewTransition===at&&(W.__reactViewTransition=null);try{if(typeof q=="object"&&q!==null)switch(q.name){case"InvalidStateError":(q.message==="View transition was skipped because document visibility state is hidden."||q.message==="Skipping view transition because document visibility state has become hidden."||q.message==="Skipping view transition because viewport size changed."||q.message==="Transition was aborted because of invalid state")&&(q=null)}q!==null&&z(q)}finally{r(),l(),g()}}),at.finished.finally(function(){for(var q=0;q<pt.length;q++)pt[q].cancel();W.__reactViewTransition===at&&(W.__reactViewTransition=null),b()}),at}catch{return r(),l(),g(),null}}function Or(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Or.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:P({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Or.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,i=t.getAnimations({subtree:!0}),r=[],l=0;l<i.length;l++){var u=i[l].effect;u!==null&&u.target===t&&u.pseudoElement===n&&r.push(i[l])}return r},Or.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function c_(t){return{name:t,group:new Or("group",t),imagePair:new Or("image-pair",t),old:new Or("old",t),new:new Or("new",t)}}function si(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}si.prototype.addEventListener=function(t,n,i){var r=null,l=null;if(!(i!=null&&typeof i!="boolean"&&(r=i.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var u=this._eventListeners;if(f_(u,t,n,i)===-1){var g=this,b=n;i!=null&&typeof i!="boolean"&&i.once===!0&&(b=function(z){g.removeEventListener(t,n,i),typeof n=="function"?n.call(this,z):n.handleEvent(z)}),r!==null&&(l=g.removeEventListener.bind(g,t,n,i),r.addEventListener("abort",l,{once:!0}),l=r.removeEventListener.bind(r,"abort",l)),r=Cs(i),u.push({type:t,listener:n,optionsOrUseCapture:i,attachedListener:b,cleanup:l}),m(this._fragmentFiber.child,!1,ZS,t,b,r)}this._eventListeners=u}};function ZS(t,n,i,r){return S(t).addEventListener(n,i,r),!1}si.prototype.removeEventListener=function(t,n,i){var r=this._eventListeners;if(r!==null&&(n=f_(r,t,n,i),n!==-1)){var l=r[n];i=l.attachedListener;var u=l.cleanup;l=Cs(l.optionsOrUseCapture),m(this._fragmentFiber.child,!1,KS,t,i,l),r.splice(n,1),u!==null&&u()}};function KS(t,n,i,r){return S(t).removeEventListener(n,i,r),!1}function Cs(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function u_(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function f_(t,n,i,r){if(t.length===0)return-1;r=u_(r);for(var l=0;l<t.length;l++){var u=t[l];if(u.type===n&&u.listener===i&&u_(u.optionsOrUseCapture)===r)return l}return-1}si.prototype.dispatchEvent=function(t){var n=x(this._fragmentFiber);if(n===null)return!0;n=S(n);var i=this._eventListeners;if(i!==null&&0<i.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(i)for(var l=0;l<i.length;l++){var u=i[l];r.addEventListener(u.type,u.attachedListener,Cs(u.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),i)for(l=0;l<i.length;l++)u=i[l],r.removeEventListener(u.type,u.attachedListener,Cs(u.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},si.prototype.focus=function(t){m(this._fragmentFiber.child,!0,h_,t,void 0,void 0)};function h_(t,n){return t.tag===6?!1:(t=S(t),lM(t,n))}si.prototype.focusLast=function(t){var n=[];m(this._fragmentFiber.child,!0,Fh,n,void 0,void 0);for(var i=n.length-1;0<=i&&!h_(n[i],t);i--);};function Fh(t,n){return n.push(t),!1}si.prototype.blur=function(){var t=x(this._fragmentFiber);t!==null&&(t=S(t),t=jo(t).activeElement,t!==null&&m(this._fragmentFiber.child,!1,QS,t,void 0,void 0))};function QS(t,n){return t.tag===6?!1:(t=S(t),t===n||t.contains(n)?(n.blur(),!0):!1)}si.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),m(this._fragmentFiber.child,!1,JS,t,void 0,void 0)};function JS(t,n){return t.tag===6||(t=S(t),n.observe(t)),!1}si.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),m(this._fragmentFiber.child,!1,$S,t,void 0,void 0);for(var i=n=0;i<Ri.length;i++){var r=Ri[i];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Ri[n++]=r}Ri.length=n}};function $S(t,n){return t.tag===6||(t=S(t),n.unobserve(t)),!1}var Ri=[],Hh=!1;function tM(t,n,i){Ri.push({fragmentInstance:t,observer:n,instance:i}),Hh||(Hh=!0,cM(function(){Hh=!1;var r=Ri;Ri=[];for(var l=0;l<r.length;l++){var u=r[l];u.observer.unobserve(u.instance)}}))}si.prototype.getClientRects=function(){var t=[];return m(this._fragmentFiber.child,!1,eM,t,void 0,void 0),t};function eM(t,n){if(t.tag===6){t=t.stateNode;var i=t.ownerDocument.createRange();i.selectNodeContents(t),n.push.apply(n,i.getClientRects())}else t=S(t),n.push.apply(n,t.getClientRects());return!1}si.prototype.getRootNode=function(t){var n=x(this._fragmentFiber);return n===null?this:S(n).getRootNode(t)},si.prototype.compareDocumentPosition=function(t){var n=x(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var i=[];m(this._fragmentFiber.child,!1,Fh,i,void 0,void 0);var r=S(n);if(i.length===0){if(i=r,M(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(i=n)}n=this._fragmentFiber;var l=r=i.compareDocumentPosition(t);return i===t?l=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(i=E(n)[1],i===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=S(i).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=S(i[0]),l=S(i[i.length-1]);var u=M(this._fragmentFiber)?n.parentElement:r;if(u==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=u.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,u=u.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var g=n.compareDocumentPosition(t),b=l.compareDocumentPosition(t),z=g&Node.DOCUMENT_POSITION_CONTAINED_BY||b&Node.DOCUMENT_POSITION_CONTAINED_BY;return b=r&&u&&g&Node.DOCUMENT_POSITION_FOLLOWING&&b&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||u&&l===t||z||b?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!u&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:g,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||nM(n,this._fragmentFiber,i[0],i[i.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function nM(t,n,i,r,l){var u=Yt(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(i=!!u)t:{for(;u!==null;){if(u.tag===7&&(u===n||u.alternate===n)){i=!0;break t}u=u.return}i=!1}return i}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(u===null)return u=l.ownerDocument,l===u||l===u.documentElement||l===u.body;t:{for(u=n,n=x(n);u!==null;){if(!(u.tag!==5&&u.tag!==3&&u.tag!==27||u!==n&&u.alternate!==n)){u=!0;break t}u=u.return}u=!1}return u}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!u)&&!(n=u===i)&&(n=F(i,u,X),n===null?n=!1:(m(n,!0,L,u,i),u=y,y=null,n=u!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!u)&&!(n=u===r)&&(n=F(r,u,X),n===null?n=!1:(m(n,!0,A,u,r),u=y,O=y=null,n=u!==null)),n):!1}function d_(t,n){var i=t.ownerDocument.createRange();i.selectNodeContents(t),t=i.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}si.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];m(this._fragmentFiber.child,!1,Fh,n,void 0,void 0);var i=t!==!1;if(n.length===0){var r=E(this._fragmentFiber);if(r=i?r[1]||r[0]||x(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=S(r),d_(t,i);return}if(r=S(r),r.nodeType!==9){if(r.nodeType===11){i="host"in r?r.host:null,i!==null&&i.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=i?n.length-1:0;r!==(i?-1:n.length);){var l=n[r];l.tag===6?(l=S(l),d_(l,i)):S(l).scrollIntoView(t),r+=i?-1:1}};function iM(t,n){return t=S(t),p_(t,n),!1}function p_(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function m_(t,n){var i=n._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];t.addEventListener(l.type,l.attachedListener,Cs(l.optionsOrUseCapture))}t.nodeType!==3&&(i=n._observers,i!==null&&i.forEach(function(u){for(var g=0,b=0;b<Ri.length;b++){var z=Ri[b];(z.fragmentInstance!==n||z.observer!==u||z.instance!==t)&&(Ri[g++]=z)}Ri.length=g,u.observe(t)}),p_(t,n))}function aM(t,n){var i=n._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];t.removeEventListener(l.type,l.attachedListener,Cs(l.optionsOrUseCapture))}t.nodeType!==3&&(i=n._observers,i!==null&&i.forEach(function(u){typeof u.rootMargin=="string"?tM(n,u,t):u.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function Gh(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var i=n;switch(n=n.nextSibling,i.nodeName){case"HTML":case"HEAD":case"BODY":Gh(i),ge(i);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(i.rel.toLowerCase()==="stylesheet")continue}t.removeChild(i)}}function rM(t,n,i,r){for(;t.nodeType===1;){var l=i;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[Xe])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(u=t.getAttribute("rel"),u==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(u!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(u=t.getAttribute("src"),(u!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&u&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var u=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===u)return t}else return t;if(t=_i(t.nextSibling),t===null)break}return null}function sM(t,n,i){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!i||(t=_i(t.nextSibling),t===null))return null;return t}function g_(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=_i(t.nextSibling),t===null))return null;return t}function Vh(t){return t.data==="$?"||t.data==="$~"}function kh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function oM(t,n){var i=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||i.readyState!=="loading")n();else{var r=function(){n(),i.removeEventListener("DOMContentLoaded",r)};i.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function _i(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Xh=null;function __(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var i=t.data;if(i==="/$"||i==="/&"){if(n===0)return _i(t.nextSibling);n--}else i!=="$"&&i!=="$!"&&i!=="$?"&&i!=="$~"&&i!=="&"||n++}t=t.nextSibling}return null}function v_(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var i=t.data;if(i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"){if(n===0)return t;n--}else i!=="/$"&&i!=="/&"||n++}t=t.previousSibling}return null}function lM(t,n){function i(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",i,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",i,!0)}return r}function cM(t){a_(function(){a_(function(n){return t(n)})})}function x_(t,n,i){switch(n=jo(i),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function y_(t,n,i){for(var r in i){var l=i[r];i.hasOwnProperty(r)&&l!=null&&Ie(t,n,r,null,BS,l)}i.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===zi&&(t.onclick=null),ge(t)}function jh(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);ge(t)}var vi=new Map,S_=new Set;function qo(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var ma=It.d;It.d={f:uM,r:fM,D:hM,C:dM,L:pM,m:mM,X:_M,S:gM,M:vM};function uM(){var t=ma.f(),n=Ec();return t||n}function fM(t){var n=Qe(t);n!==null&&n.tag===5&&n.type==="form"?E0(n):ma.r(t)}var ws=typeof document>"u"?null:document;function M_(t,n,i){var r=ws;if(r&&typeof n=="string"&&n){var l=ui(n);l='link[rel="'+t+'"][href="'+l+'"]',typeof i=="string"&&(l+='[crossorigin="'+i+'"]'),S_.has(l)||(S_.add(l),t={rel:t,crossOrigin:i,href:n},r.querySelector(l)===null&&(n=r.createElement("link"),Dn(n,"link",t),Ze(n),r.head.appendChild(n)))}}function hM(t){ma.D(t),M_("dns-prefetch",t,null)}function dM(t,n){ma.C(t,n),M_("preconnect",t,n)}function pM(t,n,i){ma.L(t,n,i);var r=ws;if(r&&t&&n){var l='link[rel="preload"][as="'+ui(n)+'"]';n==="image"&&i&&i.imageSrcSet?(l+='[imagesrcset="'+ui(i.imageSrcSet)+'"]',typeof i.imageSizes=="string"&&(l+='[imagesizes="'+ui(i.imageSizes)+'"]')):l+='[href="'+ui(t)+'"]';var u=l;switch(n){case"style":u=Ns(t);break;case"script":u=Ds(t)}if(!(vi.has(u)||(t=P({rel:"preload",href:n==="image"&&i&&i.imageSrcSet?void 0:t,as:n},i),vi.set(u,t),r.querySelector(l)!==null||n==="style"&&r.querySelector(Yo(u))||n==="script"&&r.querySelector(Wo(u))))){var g=r.createElement("link");Dn(g,"link",t),n==="style"&&(g[Ge]=!0,g.onload=g.onerror=function(){Pn(g)}),Ze(g),r.head.appendChild(g)}}}function mM(t,n){ma.m(t,n);var i=ws;if(i&&t){var r=n&&typeof n.as=="string"?n.as:"script",l='link[rel="modulepreload"][as="'+ui(r)+'"][href="'+ui(t)+'"]',u=l;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=Ds(t)}if(!vi.has(u)&&(t=P({rel:"modulepreload",href:t},n),vi.set(u,t),i.querySelector(l)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(i.querySelector(Wo(u)))return}r=i.createElement("link"),Dn(r,"link",t),Ze(r),i.head.appendChild(r)}}}function gM(t,n,i){ma.S(t,n,i);var r=ws;if(r&&t){var l=yn(r).hoistableStyles,u=Ns(t);n=n||"default";var g=l.get(u);if(!g){var b={loading:0,preload:null};if(g=r.querySelector(Yo(u)))b.loading=5;else{t=P({rel:"stylesheet",href:t,"data-precedence":n},i),(i=vi.get(u))&&qh(t,i);var z=g=r.createElement("link");Ze(z),Dn(z,"link",t),z._p=new Promise(function(W,at){z.onload=W,z.onerror=at}),z.addEventListener("load",function(){b.loading|=1}),z.addEventListener("error",function(){b.loading|=2}),b.loading|=4,Nc(g,n,r)}g={type:"stylesheet",instance:g,count:1,state:b},l.set(u,g)}}}function _M(t,n){ma.X(t,n);var i=ws;if(i&&t){var r=yn(i).hoistableScripts,l=Ds(t),u=r.get(l);u||(u=i.querySelector(Wo(l)),u||(t=P({src:t,async:!0},n),(n=vi.get(l))&&Yh(t,n),u=i.createElement("script"),Ze(u),Dn(u,"link",t),i.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},r.set(l,u))}}function vM(t,n){ma.M(t,n);var i=ws;if(i&&t){var r=yn(i).hoistableScripts,l=Ds(t),u=r.get(l);u||(u=i.querySelector(Wo(l)),u||(t=P({src:t,async:!0,type:"module"},n),(n=vi.get(l))&&Yh(t,n),u=i.createElement("script"),Ze(u),Dn(u,"link",t),i.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},r.set(l,u))}}function E_(t,n,i,r){var l=(l=U.current)?qo(l):null;if(!l)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof i.precedence=="string"&&typeof i.href=="string"?(i=Ns(i.href),n=yn(l).hoistableStyles,r=n.get(i),r||(r={type:"style",instance:null,count:0,state:null},n.set(i,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(i.rel==="stylesheet"&&typeof i.href=="string"&&typeof i.precedence=="string"){t=Ns(i.href);var u=yn(l).hoistableStyles,g=u.get(t);if(g||(l=l.ownerDocument||l,g={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(t,g),(u=l.querySelector(Yo(t)))?u._p||(g.instance=u,g.state.loading=5):(u=vi.get(t),u||(u={rel:"preload",as:"style",href:i.href,crossOrigin:i.crossOrigin,integrity:i.integrity,media:i.media,hrefLang:i.hrefLang,referrerPolicy:i.referrerPolicy},vi.set(t,u)),xM(l,t,u,g.state))),n&&r===null)throw Error(s(528,""));return g}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=i.async,i=i.src,typeof i=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(i=Ds(i),n=yn(l).hoistableScripts,r=n.get(i),r||(r={type:"script",instance:null,count:0,state:null},n.set(i,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Ns(t){return'href="'+ui(t)+'"'}function Yo(t){return'link[rel="stylesheet"]['+t+"]"}function b_(t){return P({},t,{"data-precedence":t.precedence,precedence:null})}function xM(t,n,i,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Ge]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[Ge]=!0,n.onload=n.onerror=Pn.bind(null,n),Dn(n,"link",i),Ze(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Ds(t){return'[src="'+ui(t)+'"]'}function Wo(t){return"script[async]"+t}function T_(t,n,i){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+ui(i.href)+'"]');if(r)return n.instance=r,Ze(r),r;var l=P({},i,{"data-href":i.href,"data-precedence":i.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Ze(r),Dn(r,"style",l),Nc(r,i.precedence,t),n.instance=r;case"stylesheet":l=Ns(i.href);var u=t.querySelector(Yo(l));if(u)return n.state.loading|=4,n.instance=u,Ze(u),u;r=b_(i),(l=vi.get(l))&&qh(r,l),u=(t.ownerDocument||t).createElement("link"),Ze(u);var g=u;return g._p=new Promise(function(b,z){g.onload=b,g.onerror=z}),Dn(u,"link",r),n.state.loading|=4,Nc(u,i.precedence,t),n.instance=u;case"script":return u=Ds(i.src),(l=t.querySelector(Wo(u)))?(n.instance=l,Ze(l),l):(r=i,(l=vi.get(u))&&(r=P({},i),Yh(r,l)),t=t.ownerDocument||t,l=t.createElement("script"),Ze(l),Dn(l,"link",r),t.head.appendChild(l),n.instance=l);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Nc(r,i.precedence,t));return n.instance}function Nc(t,n,i){for(var r=i.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=r.length?r[r.length-1]:null,u=l,g=0;g<r.length;g++){var b=r[g];if(b.dataset.precedence===n)u=b;else if(u!==l)break}u?u.parentNode.insertBefore(t,u.nextSibling):(n=i.nodeType===9?i.head:i,n.insertBefore(t,n.firstChild))}function qh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Yh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Dc=null;function A_(t,n,i){if(Dc===null){var r=new Map,l=Dc=new Map;l.set(i,r)}else l=Dc,r=l.get(i),r||(r=new Map,l.set(i,r));if(r.has(t))return r;for(r.set(t,null),i=i.getElementsByTagName(t),l=0;l<i.length;l++){var u=i[l];if(!(u[Xe]||u[Tt]||t==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var g=u.getAttribute(n)||"";g=t+g;var b=r.get(g);b?b.push(u):r.set(g,[u])}}return r}function Wh(t,n,i){t=t.ownerDocument||t,t.head.insertBefore(i,n==="title"?t.querySelector("head > title"):null)}function yM(t,n,i){if(i===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function R_(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function C_(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function w_(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function N_(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=w_(n),t.suspenseyImages.push(n)),t=EM.bind(t),n.decode().then(t,t))}function SM(t,n,i,r){if(i.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var l=Ns(r.href),u=n.querySelector(Yo(l));if(u){n=u._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=Zo.bind(t),n.then(t,t)),i.state.loading|=4,i.instance=u,Ze(u);return}u=n.ownerDocument||n,r=b_(r),(l=vi.get(l))&&qh(r,l),u=u.createElement("link"),Ze(u);var g=u;g._p=new Promise(function(b,z){g.onload=b,g.onerror=z}),Dn(u,"link",r),i.instance=u}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(i,n),(n=i.state.preload)&&(i.state.loading&3)===0&&(t.count++,i=Zo.bind(t),n.addEventListener("load",i),n.addEventListener("error",i))}}var Uc=0;function MM(t,n){return t.stylesheets&&t.count===0&&Oc(t,t.stylesheets),0<t.count||0<t.imgCount?function(i){var r=setTimeout(function(){if(t.stylesheets&&Oc(t,t.stylesheets),t.unsuspend){var u=t.unsuspend;t.unsuspend=null,u()}},6e4+n);0<t.imgBytes&&Uc===0&&(Uc=62500*HS());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Oc(t,t.stylesheets),t.unsuspend)){var u=t.unsuspend;t.unsuspend=null,u()}},(t.imgBytes>Uc?50:800)+n);return t.unsuspend=i,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(l)}}:null}function D_(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Oc(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function Zo(){this.count--,D_(this)}function EM(){this.imgCount--,D_(this)}var Lc=null;function Oc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Lc=new Map,n.forEach(bM,t),Lc=null,Zo.call(t))}function bM(t,n){if(!(n.state.loading&4)){var i=Lc.get(t);if(i)var r=i.get(null);else{i=new Map,Lc.set(t,i);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<l.length;u++){var g=l[u];(g.nodeName==="LINK"||g.getAttribute("media")!=="not all")&&(i.set(g.dataset.precedence,g),r=g)}r&&i.set(null,r)}l=n.instance,g=l.getAttribute("data-precedence"),u=i.get(g)||r,u===r&&i.set(null,l),i.set(g,l),this.count++,r=Zo.bind(this),l.addEventListener("load",r),l.addEventListener("error",r),u?u.parentNode.insertBefore(l,u.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),n.state.loading|=4}}var Us={$$typeof:ut,Provider:null,Consumer:null,_currentValue:se,_currentValue2:se,_threadCount:0};function TM(t,n,i,r,l,u,g,b,z){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=co(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=co(0),this.hiddenUpdates=co(null),this.identifierPrefix=r,this.onUncaughtError=l,this.onCaughtError=u,this.onRecoverableError=g,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=z,this.transitionTypes=null,this.incompleteTransitions=new Map}function U_(t,n,i,r,l,u,g,b,z,W,at,pt){return t=new TM(t,n,i,g,z,W,at,pt,b),n=1,u===!0&&(n|=24),u=Xn(3,null,null,n),t.current=u,u.stateNode=t,n=cf(),n.refCount++,t.pooledCache=n,n.refCount++,u.memoizedState={element:r,isDehydrated:i,cache:n},df(u),t}function L_(t){return t?(t=as,t):as}function O_(t,n,i,r,l,u){l=L_(l),r.context===null?r.context=l:r.pendingContext=l,r=za(n),r.payload={element:i},u=u===void 0?null:u,u!==null&&(r.callback=u),i=Ia(t,r,n),i!==null&&(Wn(i,t,n),Ao(i,t,n))}function P_(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var i=t.retryLane;t.retryLane=i!==0&&i<n?i:n}}function Zh(t,n){P_(t,n),(t=t.alternate)&&P_(t,n)}function z_(t){if(t.tag===13||t.tag===31){var n=_r(t,67108864);n!==null&&Wn(n,t,67108864),Zh(t,67108864)}}function I_(t){if(t.tag===13||t.tag===31){var n=ri();n=lt(n);var i=_r(t,n);i!==null&&Wn(i,t,n),Zh(t,n)}}var Ls=!0;function AM(t,n,i,r){var l=Rt.T;Rt.T=null;var u=It.p;try{It.p=2,Kh(t,n,i,r)}finally{It.p=u,Rt.T=l}}function RM(t,n,i,r){var l=Rt.T;Rt.T=null;var u=It.p;try{It.p=8,Kh(t,n,i,r)}finally{It.p=u,Rt.T=l}}function Kh(t,n,i,r){if(Ls){var l=Qh(r);if(l===null)Dh(t,n,r,Pc,i),F_(t,r);else if(wM(l,t,n,i,r))r.stopPropagation();else if(F_(t,r),n&4&&-1<CM.indexOf(t)){for(;l!==null;){var u=Qe(l);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var g=Pi(u.pendingLanes);if(g!==0){var b=u;for(b.pendingLanes|=2,b.entangledLanes|=2;g;){var z=1<<31-On(g);b.entanglements[1]|=z,g&=~z}qi(u),(Ue&6)===0&&(yc=k()+500,Vo(0))}}break;case 31:case 13:b=_r(u,2),b!==null&&Wn(b,u,2),Ec(),Zh(u,2)}if(u=Qh(r),u===null&&Dh(t,n,r,Pc,i),u===l)break;l=u}l!==null&&r.stopPropagation()}else Dh(t,n,r,null,i)}}function Qh(t){return t=Pu(t),Jh(t)}var Pc=null;function Jh(t){if(Pc=null,t=Yt(t),t!==null){var n=f(t);if(n===null)t=null;else{var i=n.tag;if(i===13){if(t=h(n),t!==null)return t;t=null}else if(i===31){if(t=d(n),t!==null)return t;t=null}else if(i===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Pc=t,null}function B_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Pt()){case ft:return 2;case vt:return 8;case Ot:case zt:return 32;case le:return 268435456;default:return 32}default:return 32}}var $h=!1,Za=null,Ka=null,Qa=null,Ko=new Map,Qo=new Map,Ja=[],CM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function F_(t,n){switch(t){case"focusin":case"focusout":Za=null;break;case"dragenter":case"dragleave":Ka=null;break;case"mouseover":case"mouseout":Qa=null;break;case"pointerover":case"pointerout":Ko.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Qo.delete(n.pointerId)}}function Jo(t,n,i,r,l,u){return t===null||t.nativeEvent!==u?(t={blockedOn:n,domEventName:i,eventSystemFlags:r,nativeEvent:u,targetContainers:[l]},n!==null&&(n=Qe(n),n!==null&&z_(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),t)}function wM(t,n,i,r,l){switch(n){case"focusin":return Za=Jo(Za,t,n,i,r,l),!0;case"dragenter":return Ka=Jo(Ka,t,n,i,r,l),!0;case"mouseover":return Qa=Jo(Qa,t,n,i,r,l),!0;case"pointerover":var u=l.pointerId;return Ko.set(u,Jo(Ko.get(u)||null,t,n,i,r,l)),!0;case"gotpointercapture":return u=l.pointerId,Qo.set(u,Jo(Qo.get(u)||null,t,n,i,r,l)),!0}return!1}function H_(t){var n=Yt(t.target);if(n!==null){var i=f(n);if(i!==null){if(n=i.tag,n===13){if(n=h(i),n!==null){t.blockedOn=n,Et(t.priority,function(){I_(i)});return}}else if(n===31){if(n=d(i),n!==null){t.blockedOn=n,Et(t.priority,function(){I_(i)});return}}else if(n===3&&i.stateNode.current.memoizedState.isDehydrated){t.blockedOn=i.tag===3?i.stateNode.containerInfo:null;return}}}t.blockedOn=null}function zc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var i=Qh(t.nativeEvent);if(i===null){i=t.nativeEvent;var r=new i.constructor(i.type,i);Ou=r,i.target.dispatchEvent(r),Ou=null}else return n=Qe(i),n!==null&&z_(n),t.blockedOn=i,!1;n.shift()}return!0}function G_(t,n,i){zc(t)&&i.delete(n)}function NM(){$h=!1,Za!==null&&zc(Za)&&(Za=null),Ka!==null&&zc(Ka)&&(Ka=null),Qa!==null&&zc(Qa)&&(Qa=null),Ko.forEach(G_),Qo.forEach(G_)}function Ic(t,n){t.blockedOn===n&&(t.blockedOn=null,$h||($h=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,NM)))}var Bc=null;function V_(t){Bc!==t&&(Bc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Bc===t&&(Bc=null);for(var n=0;n<t.length;n+=3){var i=t[n],r=t[n+1],l=t[n+2];if(typeof r!="function"){if(Jh(r||i)===null)continue;break}var u=Qe(i);u!==null&&(t.splice(n,3),n-=3,Of(u,{pending:!0,data:l,method:i.method,action:r},r,l))}}))}function Os(t){function n(z){return Ic(z,t)}Za!==null&&Ic(Za,t),Ka!==null&&Ic(Ka,t),Qa!==null&&Ic(Qa,t),Ko.forEach(n),Qo.forEach(n);for(var i=0;i<Ja.length;i++){var r=Ja[i];r.blockedOn===t&&(r.blockedOn=null)}for(;0<Ja.length&&(i=Ja[0],i.blockedOn===null);)H_(i),i.blockedOn===null&&Ja.shift();if(i=(t.ownerDocument||t).$$reactFormReplay,i!=null)for(r=0;r<i.length;r+=3){var l=i[r],u=i[r+1],g=l[Dt]||null;if(typeof u=="function")g||V_(i);else if(g){var b=null;if(u&&u.hasAttribute("formAction")){if(l=u,g=u[Dt]||null)b=g.formAction;else if(Jh(l)!==null)continue}else b=g.action;typeof b=="function"?i[r+1]=b:(i.splice(r,3),r-=3),V_(i)}}}function k_(){function t(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(g){return l=g})},focusReset:"manual",scroll:"manual"})}function n(){l!==null&&(l(),l=null),r||setTimeout(i,20)}function i(){if(!r&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(i,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),l!==null&&(l(),l=null)}}}function td(t){this._internalRoot=t}Fc.prototype.render=td.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var i=n.current,r=ri();O_(i,r,t,n,null,null)},Fc.prototype.unmount=td.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;O_(t.current,2,null,t,null,null),Ec(),n[Jt]=null}};function Fc(t){this._internalRoot=t}Fc.prototype.unstable_scheduleHydration=function(t){if(t){var n=$();t={blockedOn:null,target:t,priority:n};for(var i=0;i<Ja.length&&n!==0&&n<Ja[i].priority;i++);Ja.splice(i,0,t),i===0&&H_(t)}};var X_=e.version;if(X_!=="19.3.1")throw Error(s(527,X_,"19.3.1"));It.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=_(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var DM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Rt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Hc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Hc.isDisabled&&Hc.supportsFiber)try{Te=Hc.inject(DM),We=Hc}catch{}}return tl.createRoot=function(t,n){if(!c(t))throw Error(s(299));var i=!1,r="",l=L0,u=O0,g=P0;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(l=n.onUncaughtError),n.onCaughtError!==void 0&&(u=n.onCaughtError),n.onRecoverableError!==void 0&&(g=n.onRecoverableError)),n=U_(t,1,!1,null,null,i,r,null,l,u,g,k_),t[Jt]=n.current,Nh(t),new td(n)},tl.hydrateRoot=function(t,n,i){if(!c(t))throw Error(s(299));var r=!1,l="",u=L0,g=O0,b=P0,z=null;return i!=null&&(i.unstable_strictMode===!0&&(r=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onUncaughtError!==void 0&&(u=i.onUncaughtError),i.onCaughtError!==void 0&&(g=i.onCaughtError),i.onRecoverableError!==void 0&&(b=i.onRecoverableError),i.formState!==void 0&&(z=i.formState)),n=U_(t,1,!0,n,i??null,r,l,z,u,g,b,k_),n.context=L_(null),i=n.current,r=ri(),r=lt(r),l=za(r),l.callback=null,Ia(i,l,r),i=r,n.current.lanes=i,pr(n,i),qi(n),t[Jt]=n.current,Nh(t),new Fc(n)},tl.version="19.3.1",tl}var tv;function GM(){if(tv)return id.exports;tv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),id.exports=HM(),id.exports}var VM=GM();/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kM=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),XM=o=>o.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,a,s)=>s?s.toUpperCase():a.toLowerCase()),ev=o=>{const e=XM(o);return e.charAt(0).toUpperCase()+e.slice(1)},ox=(...o)=>o.filter((e,a,s)=>!!e&&e.trim()!==""&&s.indexOf(e)===a).join(" ").trim(),jM=o=>{for(const e in o)if(e.startsWith("aria-")||e==="role"||e==="title")return!0};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var qM={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YM=Ht.forwardRef(({color:o="currentColor",size:e=24,strokeWidth:a=2,absoluteStrokeWidth:s,className:c="",children:f,iconNode:h,...d},p)=>Ht.createElement("svg",{ref:p,...qM,width:e,height:e,stroke:o,strokeWidth:s?Number(a)*24/Number(e):a,className:ox("lucide",c),...!f&&!jM(d)&&{"aria-hidden":"true"},...d},[...h.map(([_,v])=>Ht.createElement(_,v)),...Array.isArray(f)?f:[f]]));/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ye=(o,e)=>{const a=Ht.forwardRef(({className:s,...c},f)=>Ht.createElement(YM,{ref:f,iconNode:e,className:ox(`lucide-${kM(ev(o))}`,`lucide-${o}`,s),...c}));return a.displayName=ev(o),a};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WM=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]],ZM=Ye("activity",WM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KM=[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]],QM=Ye("book-open",KM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JM=[["path",{d:"M12 8V4H8",key:"hb8ula"}],["rect",{width:"16",height:"12",x:"4",y:"8",rx:"2",key:"enze0r"}],["path",{d:"M2 14h2",key:"vft8re"}],["path",{d:"M20 14h2",key:"4cs60a"}],["path",{d:"M15 13v2",key:"1xurst"}],["path",{d:"M9 13v2",key:"rq6x2g"}]],$M=Ye("bot",JM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tE=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]],eE=Ye("box",tE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nE=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],iE=Ye("circle-check",nE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aE=[["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M17 20v2",key:"1rnc9c"}],["path",{d:"M17 2v2",key:"11trls"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M2 17h2",key:"7oei6x"}],["path",{d:"M2 7h2",key:"asdhe0"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"M20 17h2",key:"1fpfkl"}],["path",{d:"M20 7h2",key:"1o8tra"}],["path",{d:"M7 20v2",key:"4gnj0m"}],["path",{d:"M7 2v2",key:"1i4yhu"}],["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2",key:"1vbyd7"}],["rect",{x:"8",y:"8",width:"8",height:"8",rx:"1",key:"z9xiuo"}]],rE=Ye("cpu",aE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sE=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12",key:"l9bcsi"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12",key:"13hhkx"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2",key:"10w3f3"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18",key:"15g9kq"}]],oE=Ye("crosshair",sE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lE=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],cE=Ye("download",lE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uE=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M7 3v18",key:"bbkbws"}],["path",{d:"M3 7.5h4",key:"zfgn84"}],["path",{d:"M3 12h18",key:"1i2n21"}],["path",{d:"M3 16.5h4",key:"1230mu"}],["path",{d:"M17 3v18",key:"in4fa5"}],["path",{d:"M17 7.5h4",key:"myr1c1"}],["path",{d:"M17 16.5h4",key:"go4c1d"}]],nv=Ye("film",uE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fE=[["line",{x1:"6",x2:"10",y1:"11",y2:"11",key:"1gktln"}],["line",{x1:"8",x2:"8",y1:"9",y2:"13",key:"qnk9ow"}],["line",{x1:"15",x2:"15.01",y1:"12",y2:"12",key:"krot7o"}],["line",{x1:"18",x2:"18.01",y1:"10",y2:"10",key:"1lcuu1"}],["path",{d:"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z",key:"mfqc10"}]],hE=Ye("gamepad-2",fE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dE=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"m21 3-7 7",key:"1l2asr"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M9 21H3v-6",key:"wtvkvv"}]],pE=Ye("maximize-2",dE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mE=[["path",{d:"m14 10 7-7",key:"oa77jy"}],["path",{d:"M20 10h-6V4",key:"mjg0md"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M4 14h6v6",key:"rmj7iw"}]],gE=Ye("minimize-2",mE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _E=[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]],Rp=Ye("play",_E);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vE=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],lx=Ye("plus",vE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xE=[["path",{d:"M4.9 19.1C1 15.2 1 8.8 4.9 4.9",key:"1vaf9d"}],["path",{d:"M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5",key:"u1ii0m"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}],["path",{d:"M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5",key:"1j5fej"}],["path",{d:"M19.1 4.9C23 8.8 23 15.1 19.1 19",key:"10b0cb"}]],yE=Ye("radio",xE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SE=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],cx=Ye("rotate-ccw",SE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ME=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",key:"1p45f6"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}]],EE=Ye("rotate-cw",ME);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bE=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]],ux=Ye("send",bE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TE=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],fr=Ye("sparkles",TE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AE=[["path",{d:"M12 19h8",key:"baeox8"}],["path",{d:"m4 17 6-6-6-6",key:"1yngyt"}]],RE=Ye("terminal",AE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CE=[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]],fx=Ye("trash-2",CE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wE=[["path",{d:"M6 9H4.5a2.5 2.5 0 0 1 0-5H6",key:"17hqa7"}],["path",{d:"M18 9h1.5a2.5 2.5 0 0 0 0-5H18",key:"lmptdp"}],["path",{d:"M4 22h16",key:"57wxv0"}],["path",{d:"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22",key:"1nw9bq"}],["path",{d:"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22",key:"1np0yb"}],["path",{d:"M18 2H6v7a6 6 0 0 0 12 0V2Z",key:"u46fv3"}]],NE=Ye("trophy",wE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DE=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],UE=Ye("volume-2",DE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LE=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]],OE=Ye("volume-x",LE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PE=[["path",{d:"M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"knzxuh"}],["path",{d:"M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"2jd2cc"}],["path",{d:"M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"rd2r6e"}]],zE=Ye("waves",PE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IE=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],hx=Ye("zap",IE),BE=({id:o,title:e,subtitle:a,badge:s,tierBadge:c,accent:f="from-cyan-500/20 to-blue-500/10 border-cyan-500/30",expanded:h,onToggleExpand:d,children:p})=>I.jsxs("section",{id:`pod-${o}`,className:`group relative flex flex-col rounded-2xl border bg-[#090e1c]/90 backdrop-blur-xl shadow-2xl transition-all duration-300 ${h?"fixed inset-3 z-50 border-cyan-400/60 shadow-[0_0_80px_rgba(0,229,255,0.22)]":`border-slate-800/90 hover:border-cyan-400/40 ${f}`}`,children:[I.jsxs("header",{className:"flex items-center justify-between gap-3 border-b border-slate-800/80 px-4 py-3 bg-slate-950/60 rounded-t-2xl",children:[I.jsxs("div",{className:"flex items-center gap-3 min-w-0",children:[I.jsx("span",{className:"h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]"}),I.jsxs("div",{className:"min-w-0",children:[I.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[I.jsx("h2",{className:"font-display text-sm sm:text-base font-bold tracking-wider text-white truncate",children:e}),I.jsx("span",{className:"rounded-full bg-slate-800/90 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-cyan-300 border border-cyan-500/25",children:s}),c&&I.jsxs("span",{className:"inline-flex items-center gap-1 rounded-full bg-violet-950/70 px-2 py-0.5 font-mono text-[10px] text-violet-300 border border-violet-500/30",children:[I.jsx(fr,{className:"w-2.5 h-2.5"}),c]})]}),I.jsx("p",{className:"text-xs text-slate-400 truncate",children:a})]})]}),I.jsx("button",{type:"button",onClick:()=>d(o),title:h?"Restore container":"Expand container",className:"shrink-0 rounded-lg border border-slate-700/80 bg-slate-900/80 p-1.5 text-slate-300 hover:border-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer",children:h?I.jsx(gE,{className:"w-4 h-4"}):I.jsx(pE,{className:"w-4 h-4"})})]}),I.jsx("div",{className:`flex-1 overflow-auto p-4 ${h?"h-full":"min-h-[380px] max-h-[520px]"}`,children:p})]}),FE=({onStartArcade:o})=>{const[e,a]=Ht.useState("gbc"),[s,c]=Ht.useState(!0);return I.jsxs("div",{className:"flex flex-col h-full gap-3",children:[I.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[I.jsxs("div",{className:"flex items-center gap-1.5",children:[I.jsxs("button",{type:"button",onClick:()=>a("gbc"),className:`px-3 py-1.5 rounded-lg font-mono text-xs flex items-center gap-1.5 cursor-pointer transition ${e==="gbc"?"bg-amber-400 text-black font-bold":"bg-slate-900 text-slate-300 border border-slate-700 hover:border-amber-400/50"}`,children:[I.jsx(hE,{className:"w-3.5 h-3.5"})," GBC BOOT"]}),I.jsxs("button",{type:"button",onClick:()=>a("minimax"),className:`px-3 py-1.5 rounded-lg font-mono text-xs flex items-center gap-1.5 cursor-pointer transition ${e==="minimax"?"bg-cyan-400 text-black font-bold":"bg-slate-900 text-slate-300 border border-slate-700 hover:border-cyan-400/50"}`,children:[I.jsx(nv,{className:"w-3.5 h-3.5"})," MINIMAX H3 (47s)"]}),I.jsxs("button",{type:"button",onClick:()=>a("gemini"),className:`px-3 py-1.5 rounded-lg font-mono text-xs flex items-center gap-1.5 cursor-pointer transition ${e==="gemini"?"bg-pink-500 text-white font-bold":"bg-slate-900 text-slate-300 border border-slate-700 hover:border-pink-400/50"}`,children:[I.jsx(nv,{className:"w-3.5 h-3.5"})," GEMINI OMNI (47s)"]})]}),e!=="gbc"&&I.jsxs("button",{type:"button",onClick:()=>c(f=>!f),className:"px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono text-slate-300 flex items-center gap-1 cursor-pointer hover:border-cyan-400",children:[s?I.jsx(OE,{className:"w-3.5 h-3.5"}):I.jsx(UE,{className:"w-3.5 h-3.5"}),s?"MUTED":"SOUND ON"]})]}),I.jsxs("div",{className:"relative flex-1 min-h-[260px] rounded-xl overflow-hidden border border-slate-800 bg-black flex items-center justify-center",children:[e==="gbc"&&I.jsxs("div",{className:"relative w-full h-full flex flex-col items-center justify-center bg-black p-2",children:[I.jsx("img",{src:"/media/gbc-press-start.png",alt:"Game Boy Color Press Start",className:"max-h-[260px] w-auto object-contain rounded-lg shadow-[0_0_30px_rgba(168,85,247,0.35)]"}),I.jsx("button",{type:"button",onClick:o,className:"mt-3 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-400 via-pink-500 to-cyan-400 text-black font-display text-xs font-black tracking-widest hover:scale-105 transition cursor-pointer shadow-lg",children:"> PRESS START (JUMP TO ARCADE)"})]}),e==="minimax"&&I.jsx("video",{src:"/media/minimax-reel.mp4",controls:!0,autoPlay:!0,loop:!0,muted:s,playsInline:!0,className:"w-full h-full max-h-[340px] object-contain bg-black"},"minimax"),e==="gemini"&&I.jsx("video",{src:"/media/gemini-omni-reel.mp4",controls:!0,autoPlay:!0,loop:!0,muted:s,playsInline:!0,className:"w-full h-full max-h-[340px] object-contain bg-black"},"gemini")]})]})},Jn="https://147-224-158-118.sslip.io/api";async function HE(){const o=await fetch(`${Jn}/health`);if(!o.ok)throw new Error(`Health check failed: ${o.status}`);return o.json()}async function dl(o,e,a={}){const s=await fetch(`${Jn}/llm/chat`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({taskType:o,messages:e,temperature:a.temperature??.6,max_tokens:a.max_tokens??1200})}),c=await s.json();if(!s.ok)throw new Error(c.error||`LLM error ${s.status}`);return c}async function GE(){return(await(await fetch(`${Jn}/swarm/board`)).json()).tasks||[]}async function VE(o){return(await(await fetch(`${Jn}/swarm/board`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(o)})).json()).task}async function kE(o,e){return(await(await fetch(`${Jn}/swarm/board/${o}`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)})).json()).task}async function XE(o){await fetch(`${Jn}/swarm/board/${o}`,{method:"DELETE"})}async function jE(o){return(await fetch(`${Jn}/swarm/decompose`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({goal:o})})).json()}async function qE(){return(await fetch(`${Jn}/mynow/tally`)).json()}async function YE(o,e){return(await fetch(`${Jn}/mynow/tally`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:o,note:e})})).json()}async function WE(){return(await fetch(`${Jn}/mynow/insight`,{method:"POST"})).json()}async function ZE(o){return(await fetch(`${Jn}/3d/generate`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({prompt:o})})).json()}async function iv(o){const e=`${Jn}/games/scores?game=${encodeURIComponent(o)}`;return(await(await fetch(e)).json()).scores||[]}async function dx(o){return(await fetch(`${Jn}/games/scores`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(o)})).json()}async function KE(o,e=1){return(await fetch(`${Jn}/games/mission`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({game:o,level:e})})).json()}function av(o=220,e=.08){try{const a=window.AudioContext||window.webkitAudioContext,s=new a,c=s.createOscillator(),f=s.createGain();c.type="sawtooth",c.frequency.setValueAtTime(o,s.currentTime),c.frequency.exponentialRampToValueAtTime(55,s.currentTime+e),f.gain.setValueAtTime(.12,s.currentTime),f.gain.exponentialRampToValueAtTime(.001,s.currentTime+e),c.connect(f),f.connect(s.destination),c.start(),c.stop(s.currentTime+e)}catch{}}const QE=()=>{const o=Ht.useRef(null),[e,a]=Ht.useState(!1),[s,c]=Ht.useState(0),[f,h]=Ht.useState(100),[d,p]=Ht.useState(1),[_,v]=Ht.useState(null),[m,x]=Ht.useState([]),[M,E]=Ht.useState(!1),T=Ht.useRef({px:260,py:160,hp:100,score:0,wave:1,keys:new Set,mouse:{x:300,y:160},bullets:[],enemies:[],particles:[],enemySpeedMult:1,spawnTimer:0});Ht.useEffect(()=>{iv("stickshot").then(x).catch(()=>{})},[]);const S=async()=>{E(!0);try{const L=await KE("stickshot",d);L.mission&&(v(L.mission),T.current.enemySpeedMult=Number(L.mission.enemySpeed||1.1))}catch{}finally{E(!1)}},y=()=>{T.current={px:260,py:160,hp:100,score:0,wave:1,keys:new Set,mouse:{x:300,y:160},bullets:[],enemies:[],particles:[],enemySpeedMult:(_==null?void 0:_.enemySpeed)||1,spawnTimer:0},c(0),h(100),p(1),a(!0)};Ht.useEffect(()=>{if(!e)return;const L=o.current;if(!L)return;const A=L.getContext("2d");if(!A)return;const X=R=>{["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"].includes(R.key.toLowerCase())&&T.current.keys.add(R.key.toLowerCase())},F=R=>T.current.keys.delete(R.key.toLowerCase());window.addEventListener("keydown",X),window.addEventListener("keyup",F);let P=0;const G=()=>{const R=T.current,w=L.width,B=L.height,ot=3.2;if((R.keys.has("w")||R.keys.has("arrowup"))&&(R.py-=ot),(R.keys.has("s")||R.keys.has("arrowdown"))&&(R.py+=ot),(R.keys.has("a")||R.keys.has("arrowleft"))&&(R.px-=ot),(R.keys.has("d")||R.keys.has("arrowright"))&&(R.px+=ot),R.px=Math.max(16,Math.min(w-16,R.px)),R.py=Math.max(16,Math.min(B-16,R.py)),R.spawnTimer+=1,R.spawnTimer>Math.max(22,60-R.wave*4)){R.spawnTimer=0;const Q=Math.floor(Math.random()*4),ut=Q===0?0:Q===1?w:Math.random()*w,j=Q===2?0:Q===3?B:Math.random()*B;R.enemies.push({x:ut,y:j,speed:(1+R.wave*.12)*R.enemySpeedMult,hp:1})}R.bullets=R.bullets.filter(Q=>(Q.x+=Q.vx,Q.y+=Q.vy,Q.x>=0&&Q.x<=w&&Q.y>=0&&Q.y<=B));for(let Q=R.enemies.length-1;Q>=0;Q--){const ut=R.enemies[Q],j=Math.atan2(R.py-ut.y,R.px-ut.x);if(ut.x+=Math.cos(j)*ut.speed,ut.y+=Math.sin(j)*ut.speed,Math.hypot(ut.x-R.px,ut.y-R.py)<16){if(R.enemies.splice(Q,1),R.hp-=20,h(Math.max(0,R.hp)),av(110,.14),R.hp<=0){a(!1),dx({game:"stickshot",player:"yaeger",score:R.score,meta:`Wave ${R.wave}`}).then(()=>iv("stickshot").then(x)).catch(()=>{});return}continue}for(let st=R.bullets.length-1;st>=0;st--){const J=R.bullets[st];if(Math.hypot(ut.x-J.x,ut.y-J.y)<14){R.bullets.splice(st,1),R.enemies.splice(Q,1),R.score+=100;const xt=Math.floor(R.score/800)+1;xt!==R.wave&&(R.wave=xt,p(xt)),c(R.score);for(let St=0;St<8;St++){const Bt=Math.random()*Math.PI*2;R.particles.push({x:ut.x,y:ut.y,vx:Math.cos(Bt)*3,vy:Math.sin(Bt)*3,life:18,color:"#ff2e93"})}break}}}A.fillStyle="#06080f",A.fillRect(0,0,w,B),A.strokeStyle="rgba(0,229,255,0.08)";for(let Q=0;Q<w;Q+=32)A.beginPath(),A.moveTo(Q,0),A.lineTo(Q,B),A.stroke();for(let Q=0;Q<B;Q+=32)A.beginPath(),A.moveTo(0,Q),A.lineTo(w,Q),A.stroke();const rt=Math.atan2(R.mouse.y-R.py,R.mouse.x-R.px);A.strokeStyle="#00e5ff",A.lineWidth=2.2,A.beginPath(),A.arc(R.px,R.py-8,5,0,Math.PI*2),A.stroke(),A.beginPath(),A.moveTo(R.px,R.py-3),A.lineTo(R.px,R.py+8),A.moveTo(R.px,R.py+8),A.lineTo(R.px-5,R.py+16),A.moveTo(R.px,R.py+8),A.lineTo(R.px+5,R.py+16),A.moveTo(R.px,R.py),A.lineTo(R.px+Math.cos(rt)*14,R.py+Math.sin(rt)*14),A.stroke(),A.strokeStyle="#ff2e93";for(const Q of R.enemies)A.beginPath(),A.arc(Q.x,Q.y-6,4.5,0,Math.PI*2),A.stroke(),A.beginPath(),A.moveTo(Q.x,Q.y-1.5),A.lineTo(Q.x,Q.y+8),A.moveTo(Q.x-5,Q.y+2),A.lineTo(Q.x+5,Q.y+2),A.stroke();A.fillStyle="#39ff14";for(const Q of R.bullets)A.beginPath(),A.arc(Q.x,Q.y,3,0,Math.PI*2),A.fill();R.particles=R.particles.filter(Q=>(Q.x+=Q.vx,Q.y+=Q.vy,Q.life-=1,A.fillStyle=Q.color,A.globalAlpha=Math.max(0,Q.life/18),A.fillRect(Q.x,Q.y,2.5,2.5),A.globalAlpha=1,Q.life>0)),P=requestAnimationFrame(G)};return P=requestAnimationFrame(G),()=>{cancelAnimationFrame(P),window.removeEventListener("keydown",X),window.removeEventListener("keyup",F)}},[e]);const O=L=>{if(!e||!o.current)return;const A=o.current.getBoundingClientRect(),X=(L.clientX-A.left)/A.width*o.current.width,F=(L.clientY-A.top)/A.height*o.current.height,P=T.current,G=Math.atan2(F-P.py,X-P.px);P.bullets.push({x:P.px,y:P.py,vx:Math.cos(G)*8.5,vy:Math.sin(G)*8.5}),av(340,.06)};return I.jsxs("div",{className:"flex flex-col gap-3 h-full",children:[I.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 text-xs font-mono",children:[I.jsxs("div",{className:"flex items-center gap-3",children:[I.jsxs("span",{className:"text-cyan-300",children:["SCORE: ",I.jsx("b",{children:s})]}),I.jsxs("span",{className:"text-emerald-300",children:["HP: ",I.jsx("b",{children:f})]}),I.jsxs("span",{className:"text-amber-300",children:["WAVE: ",I.jsx("b",{children:d})]})]}),I.jsxs("div",{className:"flex items-center gap-2",children:[I.jsxs("button",{type:"button",onClick:S,disabled:M,className:"px-2.5 py-1 rounded-lg bg-violet-950/80 border border-violet-500/40 text-violet-200 hover:bg-violet-900 flex items-center gap-1 cursor-pointer",children:[I.jsx(fr,{className:"w-3 h-3"})," ",M?"BRIEFING...":"AI MISSION"]}),I.jsxs("button",{type:"button",onClick:y,className:"px-2.5 py-1 rounded-lg bg-cyan-400 text-black font-bold hover:bg-cyan-300 flex items-center gap-1 cursor-pointer",children:[e?I.jsx(cx,{className:"w-3 h-3"}):I.jsx(Rp,{className:"w-3 h-3"}),e?"RESTART":"DEPLOY"]})]})]}),_&&I.jsxs("div",{className:"rounded-lg bg-slate-900/90 border border-violet-500/30 px-3 py-1.5 text-xs text-slate-300",children:[I.jsxs("span",{className:"font-mono text-violet-300 font-bold",children:["[",_.codename,"]"]})," ",_.briefing]}),I.jsxs("div",{className:"relative rounded-xl overflow-hidden border border-slate-800 bg-[#06080f]",children:[I.jsx("canvas",{ref:o,width:520,height:260,onClick:O,onMouseMove:L=>{if(!o.current)return;const A=o.current.getBoundingClientRect();T.current.mouse={x:(L.clientX-A.left)/A.width*o.current.width,y:(L.clientY-A.top)/A.height*o.current.height}},className:"w-full h-[220px] cursor-crosshair block"}),!e&&I.jsxs("div",{className:"absolute inset-0 bg-black/65 backdrop-blur-xs flex flex-col items-center justify-center gap-2 text-center p-4",children:[I.jsx(oE,{className:"w-8 h-8 text-cyan-400"}),I.jsx("p",{className:"font-display text-sm text-white",children:"STICKSHOT: FRACTURE PROTOCOL"}),I.jsx("p",{className:"text-xs text-slate-400",children:"WASD / Arrows to move · Click to fire"}),I.jsx("button",{type:"button",onClick:y,className:"mt-1 px-4 py-1.5 rounded-full bg-cyan-400 text-black font-mono text-xs font-bold cursor-pointer",children:"START RUN"})]})]}),I.jsxs("div",{className:"flex items-center gap-2 text-[11px] font-mono text-slate-400 overflow-x-auto",children:[I.jsx(NE,{className:"w-3.5 h-3.5 text-amber-400 shrink-0"}),m.slice(0,4).map(L=>I.jsxs("span",{className:"shrink-0 rounded bg-slate-900 px-2 py-0.5 border border-slate-800",children:[L.player,": ",I.jsx("b",{className:"text-amber-300",children:L.score})]},L.id))]})]})},JE=()=>{const o=Ht.useRef(null),[e,a]=Ht.useState(!1),[s,c]=Ht.useState(0),[f,h]=Ht.useState(1),d=Ht.useRef({paddleX:210,ball:{x:250,y:190,vx:3.2,vy:-3.2},bricks:[],score:0,combo:1}),p=()=>{const v=["#00e5ff","#39ff14","#ffd38a","#ff2e93"],m=[];for(let x=0;x<4;x++)for(let M=0;M<8;M++)m.push({x:18+M*59,y:20+x*22,w:52,h:14,alive:!0,color:v[x]});return m},_=()=>{d.current={paddleX:210,ball:{x:250,y:190,vx:3.1,vy:-3.3},bricks:p(),score:0,combo:1},c(0),h(1),a(!0)};return Ht.useEffect(()=>{if(!e)return;const v=o.current;if(!v)return;const m=v.getContext("2d");if(!m)return;let x=0;const M=()=>{const E=d.current,T=v.width,S=v.height;if(E.ball.x+=E.ball.vx,E.ball.y+=E.ball.vy,(E.ball.x<7||E.ball.x>T-7)&&(E.ball.vx*=-1),E.ball.y<7&&(E.ball.vy*=-1),E.ball.y>=S-22&&E.ball.y<=S-10&&E.ball.x>=E.paddleX&&E.ball.x<=E.paddleX+86&&E.ball.vy>0){const O=(E.ball.x-(E.paddleX+43))/43;E.ball.vx=O*4.6,E.ball.vy=-Math.abs(E.ball.vy)*1.02,E.combo=1,h(1)}let y=0;for(const O of E.bricks)O.alive&&(y++,E.ball.x>O.x&&E.ball.x<O.x+O.w&&E.ball.y>O.y&&E.ball.y<O.y+O.h&&(O.alive=!1,E.ball.vy*=-1,E.score+=50*E.combo,E.combo=Math.min(8,E.combo+1),c(E.score),h(E.combo)));if(y===0&&(E.bricks=p()),E.ball.y>S+10){a(!1),dx({game:"pulsebreaker",player:"yaeger",score:E.score,meta:`Combo x${E.combo}`}).catch(()=>{});return}m.fillStyle="#060812",m.fillRect(0,0,T,S);for(const O of E.bricks)O.alive&&(m.fillStyle=O.color,m.fillRect(O.x,O.y,O.w,O.h));m.fillStyle="#00e5ff",m.fillRect(E.paddleX,S-16,86,8),m.fillStyle="#ffffff",m.beginPath(),m.arc(E.ball.x,E.ball.y,6,0,Math.PI*2),m.fill(),x=requestAnimationFrame(M)};return x=requestAnimationFrame(M),()=>cancelAnimationFrame(x)},[e]),I.jsxs("div",{className:"flex flex-col gap-3 h-full",children:[I.jsxs("div",{className:"flex items-center justify-between text-xs font-mono",children:[I.jsxs("div",{className:"flex items-center gap-3",children:[I.jsxs("span",{className:"text-pink-300",children:["SCORE: ",I.jsx("b",{children:s})]}),I.jsxs("span",{className:"text-cyan-300",children:["COMBO: ",I.jsxs("b",{children:["x",f]})]})]}),I.jsxs("button",{type:"button",onClick:_,className:"px-2.5 py-1 rounded-lg bg-pink-500 text-white font-bold hover:bg-pink-400 flex items-center gap-1 cursor-pointer",children:[e?I.jsx(cx,{className:"w-3 h-3"}):I.jsx(Rp,{className:"w-3 h-3"}),e?"RESET":"PLAY"]})]}),I.jsxs("div",{className:"relative rounded-xl overflow-hidden border border-slate-800 bg-[#060812]",children:[I.jsx("canvas",{ref:o,width:500,height:250,onMouseMove:v=>{if(!o.current)return;const m=o.current.getBoundingClientRect(),x=(v.clientX-m.left)/m.width*o.current.width;d.current.paddleX=Math.max(0,Math.min(414,x-43))},className:"w-full h-[220px] block cursor-ew-resize"}),!e&&I.jsxs("div",{className:"absolute inset-0 bg-black/65 backdrop-blur-xs flex flex-col items-center justify-center gap-2",children:[I.jsx(hx,{className:"w-7 h-7 text-pink-400"}),I.jsx("p",{className:"font-display text-sm text-white",children:"PULSEBREAKER"}),I.jsx("p",{className:"text-xs text-slate-400",children:"Move mouse to steer neon paddle"}),I.jsx("button",{type:"button",onClick:_,className:"mt-1 px-4 py-1.5 rounded-full bg-pink-500 text-white font-mono text-xs font-bold cursor-pointer",children:"LAUNCH PULSE"})]})]})]})};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Cp="176",$E=0,rv=1,t1=2,px=1,e1=2,Sa=3,cr=0,Kn=1,Ma=2,or=0,Ks=1,sv=2,ov=3,lv=4,n1=5,kr=100,i1=101,a1=102,r1=103,s1=104,o1=200,l1=201,c1=202,u1=203,Fd=204,Hd=205,f1=206,h1=207,d1=208,p1=209,m1=210,g1=211,_1=212,v1=213,x1=214,Gd=0,Vd=1,kd=2,Js=3,Xd=4,jd=5,qd=6,Yd=7,mx=0,y1=1,S1=2,lr=0,M1=1,E1=2,b1=3,T1=4,A1=5,R1=6,C1=7,gx=300,$s=301,to=302,Wd=303,Zd=304,Mu=306,Kd=1e3,jr=1001,Qd=1002,Oi=1003,w1=1004,Gc=1005,Wi=1006,od=1007,qr=1008,Ki=1009,_x=1010,vx=1011,cl=1012,wp=1013,Yr=1014,Ea=1015,pl=1016,Np=1017,Dp=1018,ul=1020,xx=35902,yx=1021,Sx=1022,Ui=1023,fl=1026,hl=1027,Mx=1028,Up=1029,Ex=1030,Lp=1031,Op=1033,uu=33776,fu=33777,hu=33778,du=33779,Jd=35840,$d=35841,tp=35842,ep=35843,np=36196,ip=37492,ap=37496,rp=37808,sp=37809,op=37810,lp=37811,cp=37812,up=37813,fp=37814,hp=37815,dp=37816,pp=37817,mp=37818,gp=37819,_p=37820,vp=37821,pu=36492,xp=36494,yp=36495,bx=36283,Sp=36284,Mp=36285,Ep=36286,N1=3200,D1=3201,Tx=0,U1=1,sr="",yi="srgb",eo="srgb-linear",_u="linear",He="srgb",Ps=7680,cv=519,L1=512,O1=513,P1=514,Ax=515,z1=516,I1=517,B1=518,F1=519,uv=35044,fv="300 es",ba=2e3,vu=2001;class io{addEventListener(e,a){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(a)===-1&&s[e].push(a)}hasEventListener(e,a){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(a)!==-1}removeEventListener(e,a){const s=this._listeners;if(s===void 0)return;const c=s[e];if(c!==void 0){const f=c.indexOf(a);f!==-1&&c.splice(f,1)}}dispatchEvent(e){const a=this._listeners;if(a===void 0)return;const s=a[e.type];if(s!==void 0){e.target=this;const c=s.slice(0);for(let f=0,h=c.length;f<h;f++)c[f].call(this,e);e.target=null}}}const In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ld=Math.PI/180,bp=180/Math.PI;function ml(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,a=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(In[o&255]+In[o>>8&255]+In[o>>16&255]+In[o>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[a&63|128]+In[a>>8&255]+"-"+In[a>>16&255]+In[a>>24&255]+In[s&255]+In[s>>8&255]+In[s>>16&255]+In[s>>24&255]).toLowerCase()}function Re(o,e,a){return Math.max(e,Math.min(a,o))}function H1(o,e){return(o%e+e)%e}function cd(o,e,a){return(1-a)*o+a*e}function el(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Zn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class Le{constructor(e=0,a=0){Le.prototype.isVector2=!0,this.x=e,this.y=a}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,a){return this.x=e,this.y=a,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const a=this.x,s=this.y,c=e.elements;return this.x=c[0]*a+c[3]*s+c[6],this.y=c[1]*a+c[4]*s+c[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,a){return this.x=Re(this.x,e.x,a.x),this.y=Re(this.y,e.y,a.y),this}clampScalar(e,a){return this.x=Re(this.x,e,a),this.y=Re(this.y,e,a),this}clampLength(e,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Re(s,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const a=Math.sqrt(this.lengthSq()*e.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(e)/a;return Math.acos(Re(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const a=this.x-e.x,s=this.y-e.y;return a*a+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this}lerpVectors(e,a,s){return this.x=e.x+(a.x-e.x)*s,this.y=e.y+(a.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this}rotateAround(e,a){const s=Math.cos(a),c=Math.sin(a),f=this.x-e.x,h=this.y-e.y;return this.x=f*s-h*c+e.x,this.y=f*c+h*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class he{constructor(e,a,s,c,f,h,d,p,_){he.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,a,s,c,f,h,d,p,_)}set(e,a,s,c,f,h,d,p,_){const v=this.elements;return v[0]=e,v[1]=c,v[2]=d,v[3]=a,v[4]=f,v[5]=p,v[6]=s,v[7]=h,v[8]=_,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const a=this.elements,s=e.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],this}extractBasis(e,a,s){return e.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const a=e.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,a){const s=e.elements,c=a.elements,f=this.elements,h=s[0],d=s[3],p=s[6],_=s[1],v=s[4],m=s[7],x=s[2],M=s[5],E=s[8],T=c[0],S=c[3],y=c[6],O=c[1],L=c[4],A=c[7],X=c[2],F=c[5],P=c[8];return f[0]=h*T+d*O+p*X,f[3]=h*S+d*L+p*F,f[6]=h*y+d*A+p*P,f[1]=_*T+v*O+m*X,f[4]=_*S+v*L+m*F,f[7]=_*y+v*A+m*P,f[2]=x*T+M*O+E*X,f[5]=x*S+M*L+E*F,f[8]=x*y+M*A+E*P,this}multiplyScalar(e){const a=this.elements;return a[0]*=e,a[3]*=e,a[6]*=e,a[1]*=e,a[4]*=e,a[7]*=e,a[2]*=e,a[5]*=e,a[8]*=e,this}determinant(){const e=this.elements,a=e[0],s=e[1],c=e[2],f=e[3],h=e[4],d=e[5],p=e[6],_=e[7],v=e[8];return a*h*v-a*d*_-s*f*v+s*d*p+c*f*_-c*h*p}invert(){const e=this.elements,a=e[0],s=e[1],c=e[2],f=e[3],h=e[4],d=e[5],p=e[6],_=e[7],v=e[8],m=v*h-d*_,x=d*p-v*f,M=_*f-h*p,E=a*m+s*x+c*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/E;return e[0]=m*T,e[1]=(c*_-v*s)*T,e[2]=(d*s-c*h)*T,e[3]=x*T,e[4]=(v*a-c*p)*T,e[5]=(c*f-d*a)*T,e[6]=M*T,e[7]=(s*p-_*a)*T,e[8]=(h*a-s*f)*T,this}transpose(){let e;const a=this.elements;return e=a[1],a[1]=a[3],a[3]=e,e=a[2],a[2]=a[6],a[6]=e,e=a[5],a[5]=a[7],a[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const a=this.elements;return e[0]=a[0],e[1]=a[3],e[2]=a[6],e[3]=a[1],e[4]=a[4],e[5]=a[7],e[6]=a[2],e[7]=a[5],e[8]=a[8],this}setUvTransform(e,a,s,c,f,h,d){const p=Math.cos(f),_=Math.sin(f);return this.set(s*p,s*_,-s*(p*h+_*d)+h+e,-c*_,c*p,-c*(-_*h+p*d)+d+a,0,0,1),this}scale(e,a){return this.premultiply(ud.makeScale(e,a)),this}rotate(e){return this.premultiply(ud.makeRotation(-e)),this}translate(e,a){return this.premultiply(ud.makeTranslation(e,a)),this}makeTranslation(e,a){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,a,0,0,1),this}makeRotation(e){const a=Math.cos(e),s=Math.sin(e);return this.set(a,-s,0,s,a,0,0,0,1),this}makeScale(e,a){return this.set(e,0,0,0,a,0,0,0,1),this}equals(e){const a=this.elements,s=e.elements;for(let c=0;c<9;c++)if(a[c]!==s[c])return!1;return!0}fromArray(e,a=0){for(let s=0;s<9;s++)this.elements[s]=e[s+a];return this}toArray(e=[],a=0){const s=this.elements;return e[a]=s[0],e[a+1]=s[1],e[a+2]=s[2],e[a+3]=s[3],e[a+4]=s[4],e[a+5]=s[5],e[a+6]=s[6],e[a+7]=s[7],e[a+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ud=new he;function Rx(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function xu(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function G1(){const o=xu("canvas");return o.style.display="block",o}const hv={};function mu(o){o in hv||(hv[o]=!0,console.warn(o))}function V1(o,e,a){return new Promise(function(s,c){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:c();break;case o.TIMEOUT_EXPIRED:setTimeout(f,a);break;default:s()}}setTimeout(f,a)})}function k1(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function X1(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const dv=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pv=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function j1(){const o={enabled:!0,workingColorSpace:eo,spaces:{},convert:function(c,f,h){return this.enabled===!1||f===h||!f||!h||(this.spaces[f].transfer===He&&(c.r=Ta(c.r),c.g=Ta(c.g),c.b=Ta(c.b)),this.spaces[f].primaries!==this.spaces[h].primaries&&(c.applyMatrix3(this.spaces[f].toXYZ),c.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===He&&(c.r=Qs(c.r),c.g=Qs(c.g),c.b=Qs(c.b))),c},fromWorkingColorSpace:function(c,f){return this.convert(c,this.workingColorSpace,f)},toWorkingColorSpace:function(c,f){return this.convert(c,f,this.workingColorSpace)},getPrimaries:function(c){return this.spaces[c].primaries},getTransfer:function(c){return c===sr?_u:this.spaces[c].transfer},getLuminanceCoefficients:function(c,f=this.workingColorSpace){return c.fromArray(this.spaces[f].luminanceCoefficients)},define:function(c){Object.assign(this.spaces,c)},_getMatrix:function(c,f,h){return c.copy(this.spaces[f].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(c){return this.spaces[c].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(c=this.workingColorSpace){return this.spaces[c].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],a=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[eo]:{primaries:e,whitePoint:s,transfer:_u,toXYZ:dv,fromXYZ:pv,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:yi},outputColorSpaceConfig:{drawingBufferColorSpace:yi}},[yi]:{primaries:e,whitePoint:s,transfer:He,toXYZ:dv,fromXYZ:pv,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:yi}}}),o}const De=j1();function Ta(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Qs(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let zs;class q1{static getDataURL(e,a="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{zs===void 0&&(zs=xu("canvas")),zs.width=e.width,zs.height=e.height;const c=zs.getContext("2d");e instanceof ImageData?c.putImageData(e,0,0):c.drawImage(e,0,0,e.width,e.height),s=zs}return s.toDataURL(a)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const a=xu("canvas");a.width=e.width,a.height=e.height;const s=a.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const c=s.getImageData(0,0,e.width,e.height),f=c.data;for(let h=0;h<f.length;h++)f[h]=Ta(f[h]/255)*255;return s.putImageData(c,0,0),a}else if(e.data){const a=e.data.slice(0);for(let s=0;s<a.length;s++)a instanceof Uint8Array||a instanceof Uint8ClampedArray?a[s]=Math.floor(Ta(a[s]/255)*255):a[s]=Ta(a[s]);return{data:a,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Y1=0;class Pp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Y1++}),this.uuid=ml(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const a=e===void 0||typeof e=="string";if(!a&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},c=this.data;if(c!==null){let f;if(Array.isArray(c)){f=[];for(let h=0,d=c.length;h<d;h++)c[h].isDataTexture?f.push(fd(c[h].image)):f.push(fd(c[h]))}else f=fd(c);s.url=f}return a||(e.images[this.uuid]=s),s}}function fd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?q1.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let W1=0;class Qn extends io{constructor(e=Qn.DEFAULT_IMAGE,a=Qn.DEFAULT_MAPPING,s=jr,c=jr,f=Wi,h=qr,d=Ui,p=Ki,_=Qn.DEFAULT_ANISOTROPY,v=sr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:W1++}),this.uuid=ml(),this.name="",this.source=new Pp(e),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=s,this.wrapT=c,this.magFilter=f,this.minFilter=h,this.anisotropy=_,this.format=d,this.internalFormat=null,this.type=p,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isTextureArray=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isTextureArray=e.isTextureArray,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const a=e===void 0||typeof e=="string";if(!a&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),a||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Kd:e.x=e.x-Math.floor(e.x);break;case jr:e.x=e.x<0?0:1;break;case Qd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Kd:e.y=e.y-Math.floor(e.y);break;case jr:e.y=e.y<0?0:1;break;case Qd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Qn.DEFAULT_IMAGE=null;Qn.DEFAULT_MAPPING=gx;Qn.DEFAULT_ANISOTROPY=1;class an{constructor(e=0,a=0,s=0,c=1){an.prototype.isVector4=!0,this.x=e,this.y=a,this.z=s,this.w=c}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,a,s,c){return this.x=e,this.y=a,this.z=s,this.w=c,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;case 3:this.w=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this.z=e.z+a.z,this.w=e.w+a.w,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this.z+=e.z*a,this.w+=e.w*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this.z=e.z-a.z,this.w=e.w-a.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const a=this.x,s=this.y,c=this.z,f=this.w,h=e.elements;return this.x=h[0]*a+h[4]*s+h[8]*c+h[12]*f,this.y=h[1]*a+h[5]*s+h[9]*c+h[13]*f,this.z=h[2]*a+h[6]*s+h[10]*c+h[14]*f,this.w=h[3]*a+h[7]*s+h[11]*c+h[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const a=Math.sqrt(1-e.w*e.w);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/a,this.y=e.y/a,this.z=e.z/a),this}setAxisAngleFromRotationMatrix(e){let a,s,c,f;const p=e.elements,_=p[0],v=p[4],m=p[8],x=p[1],M=p[5],E=p[9],T=p[2],S=p[6],y=p[10];if(Math.abs(v-x)<.01&&Math.abs(m-T)<.01&&Math.abs(E-S)<.01){if(Math.abs(v+x)<.1&&Math.abs(m+T)<.1&&Math.abs(E+S)<.1&&Math.abs(_+M+y-3)<.1)return this.set(1,0,0,0),this;a=Math.PI;const L=(_+1)/2,A=(M+1)/2,X=(y+1)/2,F=(v+x)/4,P=(m+T)/4,G=(E+S)/4;return L>A&&L>X?L<.01?(s=0,c=.707106781,f=.707106781):(s=Math.sqrt(L),c=F/s,f=P/s):A>X?A<.01?(s=.707106781,c=0,f=.707106781):(c=Math.sqrt(A),s=F/c,f=G/c):X<.01?(s=.707106781,c=.707106781,f=0):(f=Math.sqrt(X),s=P/f,c=G/f),this.set(s,c,f,a),this}let O=Math.sqrt((S-E)*(S-E)+(m-T)*(m-T)+(x-v)*(x-v));return Math.abs(O)<.001&&(O=1),this.x=(S-E)/O,this.y=(m-T)/O,this.z=(x-v)/O,this.w=Math.acos((_+M+y-1)/2),this}setFromMatrixPosition(e){const a=e.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this.w=a[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,a){return this.x=Re(this.x,e.x,a.x),this.y=Re(this.y,e.y,a.y),this.z=Re(this.z,e.z,a.z),this.w=Re(this.w,e.w,a.w),this}clampScalar(e,a){return this.x=Re(this.x,e,a),this.y=Re(this.y,e,a),this.z=Re(this.z,e,a),this.w=Re(this.w,e,a),this}clampLength(e,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Re(s,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this.z+=(e.z-this.z)*a,this.w+=(e.w-this.w)*a,this}lerpVectors(e,a,s){return this.x=e.x+(a.x-e.x)*s,this.y=e.y+(a.y-e.y)*s,this.z=e.z+(a.z-e.z)*s,this.w=e.w+(a.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this.z=e[a+2],this.w=e[a+3],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e[a+2]=this.z,e[a+3]=this.w,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this.z=e.getZ(a),this.w=e.getW(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Z1 extends io{constructor(e=1,a=1,s={}){super(),this.isRenderTarget=!0,this.width=e,this.height=a,this.depth=s.depth?s.depth:1,this.scissor=new an(0,0,e,a),this.scissorTest=!1,this.viewport=new an(0,0,e,a);const c={width:e,height:a,depth:this.depth};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,multiview:!1},s);const f=new Qn(c,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);f.flipY=!1,f.generateMipmaps=s.generateMipmaps,f.internalFormat=s.internalFormat,this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=f.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,a,s=1){if(this.width!==e||this.height!==a||this.depth!==s){this.width=e,this.height=a,this.depth=s;for(let c=0,f=this.textures.length;c<f;c++)this.textures[c].image.width=e,this.textures[c].image.height=a,this.textures[c].image.depth=s;this.dispose()}this.viewport.set(0,0,e,a),this.scissor.set(0,0,e,a)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let a=0,s=e.textures.length;a<s;a++){this.textures[a]=e.textures[a].clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;const c=Object.assign({},e.textures[a].image);this.textures[a].source=new Pp(c)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Wr extends Z1{constructor(e=1,a=1,s={}){super(e,a,s),this.isWebGLRenderTarget=!0}}class Cx extends Qn{constructor(e=null,a=1,s=1,c=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:a,height:s,depth:c},this.magFilter=Oi,this.minFilter=Oi,this.wrapR=jr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class K1 extends Qn{constructor(e=null,a=1,s=1,c=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:a,height:s,depth:c},this.magFilter=Oi,this.minFilter=Oi,this.wrapR=jr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class gl{constructor(e=0,a=0,s=0,c=1){this.isQuaternion=!0,this._x=e,this._y=a,this._z=s,this._w=c}static slerpFlat(e,a,s,c,f,h,d){let p=s[c+0],_=s[c+1],v=s[c+2],m=s[c+3];const x=f[h+0],M=f[h+1],E=f[h+2],T=f[h+3];if(d===0){e[a+0]=p,e[a+1]=_,e[a+2]=v,e[a+3]=m;return}if(d===1){e[a+0]=x,e[a+1]=M,e[a+2]=E,e[a+3]=T;return}if(m!==T||p!==x||_!==M||v!==E){let S=1-d;const y=p*x+_*M+v*E+m*T,O=y>=0?1:-1,L=1-y*y;if(L>Number.EPSILON){const X=Math.sqrt(L),F=Math.atan2(X,y*O);S=Math.sin(S*F)/X,d=Math.sin(d*F)/X}const A=d*O;if(p=p*S+x*A,_=_*S+M*A,v=v*S+E*A,m=m*S+T*A,S===1-d){const X=1/Math.sqrt(p*p+_*_+v*v+m*m);p*=X,_*=X,v*=X,m*=X}}e[a]=p,e[a+1]=_,e[a+2]=v,e[a+3]=m}static multiplyQuaternionsFlat(e,a,s,c,f,h){const d=s[c],p=s[c+1],_=s[c+2],v=s[c+3],m=f[h],x=f[h+1],M=f[h+2],E=f[h+3];return e[a]=d*E+v*m+p*M-_*x,e[a+1]=p*E+v*x+_*m-d*M,e[a+2]=_*E+v*M+d*x-p*m,e[a+3]=v*E-d*m-p*x-_*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,a,s,c){return this._x=e,this._y=a,this._z=s,this._w=c,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,a=!0){const s=e._x,c=e._y,f=e._z,h=e._order,d=Math.cos,p=Math.sin,_=d(s/2),v=d(c/2),m=d(f/2),x=p(s/2),M=p(c/2),E=p(f/2);switch(h){case"XYZ":this._x=x*v*m+_*M*E,this._y=_*M*m-x*v*E,this._z=_*v*E+x*M*m,this._w=_*v*m-x*M*E;break;case"YXZ":this._x=x*v*m+_*M*E,this._y=_*M*m-x*v*E,this._z=_*v*E-x*M*m,this._w=_*v*m+x*M*E;break;case"ZXY":this._x=x*v*m-_*M*E,this._y=_*M*m+x*v*E,this._z=_*v*E+x*M*m,this._w=_*v*m-x*M*E;break;case"ZYX":this._x=x*v*m-_*M*E,this._y=_*M*m+x*v*E,this._z=_*v*E-x*M*m,this._w=_*v*m+x*M*E;break;case"YZX":this._x=x*v*m+_*M*E,this._y=_*M*m+x*v*E,this._z=_*v*E-x*M*m,this._w=_*v*m-x*M*E;break;case"XZY":this._x=x*v*m-_*M*E,this._y=_*M*m-x*v*E,this._z=_*v*E+x*M*m,this._w=_*v*m+x*M*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return a===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,a){const s=a/2,c=Math.sin(s);return this._x=e.x*c,this._y=e.y*c,this._z=e.z*c,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const a=e.elements,s=a[0],c=a[4],f=a[8],h=a[1],d=a[5],p=a[9],_=a[2],v=a[6],m=a[10],x=s+d+m;if(x>0){const M=.5/Math.sqrt(x+1);this._w=.25/M,this._x=(v-p)*M,this._y=(f-_)*M,this._z=(h-c)*M}else if(s>d&&s>m){const M=2*Math.sqrt(1+s-d-m);this._w=(v-p)/M,this._x=.25*M,this._y=(c+h)/M,this._z=(f+_)/M}else if(d>m){const M=2*Math.sqrt(1+d-s-m);this._w=(f-_)/M,this._x=(c+h)/M,this._y=.25*M,this._z=(p+v)/M}else{const M=2*Math.sqrt(1+m-s-d);this._w=(h-c)/M,this._x=(f+_)/M,this._y=(p+v)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,a){let s=e.dot(a)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*a.z-e.z*a.y,this._y=e.z*a.x-e.x*a.z,this._z=e.x*a.y-e.y*a.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Re(this.dot(e),-1,1)))}rotateTowards(e,a){const s=this.angleTo(e);if(s===0)return this;const c=Math.min(1,a/s);return this.slerp(e,c),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,a){const s=e._x,c=e._y,f=e._z,h=e._w,d=a._x,p=a._y,_=a._z,v=a._w;return this._x=s*v+h*d+c*_-f*p,this._y=c*v+h*p+f*d-s*_,this._z=f*v+h*_+s*p-c*d,this._w=h*v-s*d-c*p-f*_,this._onChangeCallback(),this}slerp(e,a){if(a===0)return this;if(a===1)return this.copy(e);const s=this._x,c=this._y,f=this._z,h=this._w;let d=h*e._w+s*e._x+c*e._y+f*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=s,this._y=c,this._z=f,this;const p=1-d*d;if(p<=Number.EPSILON){const M=1-a;return this._w=M*h+a*this._w,this._x=M*s+a*this._x,this._y=M*c+a*this._y,this._z=M*f+a*this._z,this.normalize(),this}const _=Math.sqrt(p),v=Math.atan2(_,d),m=Math.sin((1-a)*v)/_,x=Math.sin(a*v)/_;return this._w=h*m+this._w*x,this._x=s*m+this._x*x,this._y=c*m+this._y*x,this._z=f*m+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,a,s){return this.copy(e).slerp(a,s)}random(){const e=2*Math.PI*Math.random(),a=2*Math.PI*Math.random(),s=Math.random(),c=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(c*Math.sin(e),c*Math.cos(e),f*Math.sin(a),f*Math.cos(a))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,a=0){return this._x=e[a],this._y=e[a+1],this._z=e[a+2],this._w=e[a+3],this._onChangeCallback(),this}toArray(e=[],a=0){return e[a]=this._x,e[a+1]=this._y,e[a+2]=this._z,e[a+3]=this._w,e}fromBufferAttribute(e,a){return this._x=e.getX(a),this._y=e.getY(a),this._z=e.getZ(a),this._w=e.getW(a),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class nt{constructor(e=0,a=0,s=0){nt.prototype.isVector3=!0,this.x=e,this.y=a,this.z=s}set(e,a,s){return s===void 0&&(s=this.z),this.x=e,this.y=a,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this.z=e.z+a.z,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this.z+=e.z*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this.z=e.z-a.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,a){return this.x=e.x*a.x,this.y=e.y*a.y,this.z=e.z*a.z,this}applyEuler(e){return this.applyQuaternion(mv.setFromEuler(e))}applyAxisAngle(e,a){return this.applyQuaternion(mv.setFromAxisAngle(e,a))}applyMatrix3(e){const a=this.x,s=this.y,c=this.z,f=e.elements;return this.x=f[0]*a+f[3]*s+f[6]*c,this.y=f[1]*a+f[4]*s+f[7]*c,this.z=f[2]*a+f[5]*s+f[8]*c,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const a=this.x,s=this.y,c=this.z,f=e.elements,h=1/(f[3]*a+f[7]*s+f[11]*c+f[15]);return this.x=(f[0]*a+f[4]*s+f[8]*c+f[12])*h,this.y=(f[1]*a+f[5]*s+f[9]*c+f[13])*h,this.z=(f[2]*a+f[6]*s+f[10]*c+f[14])*h,this}applyQuaternion(e){const a=this.x,s=this.y,c=this.z,f=e.x,h=e.y,d=e.z,p=e.w,_=2*(h*c-d*s),v=2*(d*a-f*c),m=2*(f*s-h*a);return this.x=a+p*_+h*m-d*v,this.y=s+p*v+d*_-f*m,this.z=c+p*m+f*v-h*_,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const a=this.x,s=this.y,c=this.z,f=e.elements;return this.x=f[0]*a+f[4]*s+f[8]*c,this.y=f[1]*a+f[5]*s+f[9]*c,this.z=f[2]*a+f[6]*s+f[10]*c,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,a){return this.x=Re(this.x,e.x,a.x),this.y=Re(this.y,e.y,a.y),this.z=Re(this.z,e.z,a.z),this}clampScalar(e,a){return this.x=Re(this.x,e,a),this.y=Re(this.y,e,a),this.z=Re(this.z,e,a),this}clampLength(e,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Re(s,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this.z+=(e.z-this.z)*a,this}lerpVectors(e,a,s){return this.x=e.x+(a.x-e.x)*s,this.y=e.y+(a.y-e.y)*s,this.z=e.z+(a.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,a){const s=e.x,c=e.y,f=e.z,h=a.x,d=a.y,p=a.z;return this.x=c*p-f*d,this.y=f*h-s*p,this.z=s*d-c*h,this}projectOnVector(e){const a=e.lengthSq();if(a===0)return this.set(0,0,0);const s=e.dot(this)/a;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return hd.copy(this).projectOnVector(e),this.sub(hd)}reflect(e){return this.sub(hd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const a=Math.sqrt(this.lengthSq()*e.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(e)/a;return Math.acos(Re(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const a=this.x-e.x,s=this.y-e.y,c=this.z-e.z;return a*a+s*s+c*c}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,a,s){const c=Math.sin(a)*e;return this.x=c*Math.sin(s),this.y=Math.cos(a)*e,this.z=c*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,a,s){return this.x=e*Math.sin(a),this.y=s,this.z=e*Math.cos(a),this}setFromMatrixPosition(e){const a=e.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(e){const a=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),c=this.setFromMatrixColumn(e,2).length();return this.x=a,this.y=s,this.z=c,this}setFromMatrixColumn(e,a){return this.fromArray(e.elements,a*4)}setFromMatrix3Column(e,a){return this.fromArray(e.elements,a*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this.z=e[a+2],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e[a+2]=this.z,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this.z=e.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,a=Math.random()*2-1,s=Math.sqrt(1-a*a);return this.x=s*Math.cos(e),this.y=a,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const hd=new nt,mv=new gl;class _l{constructor(e=new nt(1/0,1/0,1/0),a=new nt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=a}set(e,a){return this.min.copy(e),this.max.copy(a),this}setFromArray(e){this.makeEmpty();for(let a=0,s=e.length;a<s;a+=3)this.expandByPoint(Ci.fromArray(e,a));return this}setFromBufferAttribute(e){this.makeEmpty();for(let a=0,s=e.count;a<s;a++)this.expandByPoint(Ci.fromBufferAttribute(e,a));return this}setFromPoints(e){this.makeEmpty();for(let a=0,s=e.length;a<s;a++)this.expandByPoint(e[a]);return this}setFromCenterAndSize(e,a){const s=Ci.copy(a).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,a=!1){return this.makeEmpty(),this.expandByObject(e,a)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,a=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const f=s.getAttribute("position");if(a===!0&&f!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=f.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Ci):Ci.fromBufferAttribute(f,h),Ci.applyMatrix4(e.matrixWorld),this.expandByPoint(Ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Vc.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Vc.copy(s.boundingBox)),Vc.applyMatrix4(e.matrixWorld),this.union(Vc)}const c=e.children;for(let f=0,h=c.length;f<h;f++)this.expandByObject(c[f],a);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,a){return a.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ci),Ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let a,s;return e.normal.x>0?(a=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(a=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(a+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(a+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(a+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(a+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),a<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(nl),kc.subVectors(this.max,nl),Is.subVectors(e.a,nl),Bs.subVectors(e.b,nl),Fs.subVectors(e.c,nl),tr.subVectors(Bs,Is),er.subVectors(Fs,Bs),Pr.subVectors(Is,Fs);let a=[0,-tr.z,tr.y,0,-er.z,er.y,0,-Pr.z,Pr.y,tr.z,0,-tr.x,er.z,0,-er.x,Pr.z,0,-Pr.x,-tr.y,tr.x,0,-er.y,er.x,0,-Pr.y,Pr.x,0];return!dd(a,Is,Bs,Fs,kc)||(a=[1,0,0,0,1,0,0,0,1],!dd(a,Is,Bs,Fs,kc))?!1:(Xc.crossVectors(tr,er),a=[Xc.x,Xc.y,Xc.z],dd(a,Is,Bs,Fs,kc))}clampPoint(e,a){return a.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ga[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ga[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ga[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ga[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ga[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ga[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ga[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ga[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ga),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ga=[new nt,new nt,new nt,new nt,new nt,new nt,new nt,new nt],Ci=new nt,Vc=new _l,Is=new nt,Bs=new nt,Fs=new nt,tr=new nt,er=new nt,Pr=new nt,nl=new nt,kc=new nt,Xc=new nt,zr=new nt;function dd(o,e,a,s,c){for(let f=0,h=o.length-3;f<=h;f+=3){zr.fromArray(o,f);const d=c.x*Math.abs(zr.x)+c.y*Math.abs(zr.y)+c.z*Math.abs(zr.z),p=e.dot(zr),_=a.dot(zr),v=s.dot(zr);if(Math.max(-Math.max(p,_,v),Math.min(p,_,v))>d)return!1}return!0}const Q1=new _l,il=new nt,pd=new nt;class Eu{constructor(e=new nt,a=-1){this.isSphere=!0,this.center=e,this.radius=a}set(e,a){return this.center.copy(e),this.radius=a,this}setFromPoints(e,a){const s=this.center;a!==void 0?s.copy(a):Q1.setFromPoints(e).getCenter(s);let c=0;for(let f=0,h=e.length;f<h;f++)c=Math.max(c,s.distanceToSquared(e[f]));return this.radius=Math.sqrt(c),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const a=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=a*a}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,a){const s=this.center.distanceToSquared(e);return a.copy(e),s>this.radius*this.radius&&(a.sub(this.center).normalize(),a.multiplyScalar(this.radius).add(this.center)),a}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;il.subVectors(e,this.center);const a=il.lengthSq();if(a>this.radius*this.radius){const s=Math.sqrt(a),c=(s-this.radius)*.5;this.center.addScaledVector(il,c/s),this.radius+=c}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(il.copy(e.center).add(pd)),this.expandByPoint(il.copy(e.center).sub(pd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const _a=new nt,md=new nt,jc=new nt,nr=new nt,gd=new nt,qc=new nt,_d=new nt;class wx{constructor(e=new nt,a=new nt(0,0,-1)){this.origin=e,this.direction=a}set(e,a){return this.origin.copy(e),this.direction.copy(a),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,a){return a.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_a)),this}closestPointToPoint(e,a){a.subVectors(e,this.origin);const s=a.dot(this.direction);return s<0?a.copy(this.origin):a.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const a=_a.subVectors(e,this.origin).dot(this.direction);return a<0?this.origin.distanceToSquared(e):(_a.copy(this.origin).addScaledVector(this.direction,a),_a.distanceToSquared(e))}distanceSqToSegment(e,a,s,c){md.copy(e).add(a).multiplyScalar(.5),jc.copy(a).sub(e).normalize(),nr.copy(this.origin).sub(md);const f=e.distanceTo(a)*.5,h=-this.direction.dot(jc),d=nr.dot(this.direction),p=-nr.dot(jc),_=nr.lengthSq(),v=Math.abs(1-h*h);let m,x,M,E;if(v>0)if(m=h*p-d,x=h*d-p,E=f*v,m>=0)if(x>=-E)if(x<=E){const T=1/v;m*=T,x*=T,M=m*(m+h*x+2*d)+x*(h*m+x+2*p)+_}else x=f,m=Math.max(0,-(h*x+d)),M=-m*m+x*(x+2*p)+_;else x=-f,m=Math.max(0,-(h*x+d)),M=-m*m+x*(x+2*p)+_;else x<=-E?(m=Math.max(0,-(-h*f+d)),x=m>0?-f:Math.min(Math.max(-f,-p),f),M=-m*m+x*(x+2*p)+_):x<=E?(m=0,x=Math.min(Math.max(-f,-p),f),M=x*(x+2*p)+_):(m=Math.max(0,-(h*f+d)),x=m>0?f:Math.min(Math.max(-f,-p),f),M=-m*m+x*(x+2*p)+_);else x=h>0?-f:f,m=Math.max(0,-(h*x+d)),M=-m*m+x*(x+2*p)+_;return s&&s.copy(this.origin).addScaledVector(this.direction,m),c&&c.copy(md).addScaledVector(jc,x),M}intersectSphere(e,a){_a.subVectors(e.center,this.origin);const s=_a.dot(this.direction),c=_a.dot(_a)-s*s,f=e.radius*e.radius;if(c>f)return null;const h=Math.sqrt(f-c),d=s-h,p=s+h;return p<0?null:d<0?this.at(p,a):this.at(d,a)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const a=e.normal.dot(this.direction);if(a===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/a;return s>=0?s:null}intersectPlane(e,a){const s=this.distanceToPlane(e);return s===null?null:this.at(s,a)}intersectsPlane(e){const a=e.distanceToPoint(this.origin);return a===0||e.normal.dot(this.direction)*a<0}intersectBox(e,a){let s,c,f,h,d,p;const _=1/this.direction.x,v=1/this.direction.y,m=1/this.direction.z,x=this.origin;return _>=0?(s=(e.min.x-x.x)*_,c=(e.max.x-x.x)*_):(s=(e.max.x-x.x)*_,c=(e.min.x-x.x)*_),v>=0?(f=(e.min.y-x.y)*v,h=(e.max.y-x.y)*v):(f=(e.max.y-x.y)*v,h=(e.min.y-x.y)*v),s>h||f>c||((f>s||isNaN(s))&&(s=f),(h<c||isNaN(c))&&(c=h),m>=0?(d=(e.min.z-x.z)*m,p=(e.max.z-x.z)*m):(d=(e.max.z-x.z)*m,p=(e.min.z-x.z)*m),s>p||d>c)||((d>s||s!==s)&&(s=d),(p<c||c!==c)&&(c=p),c<0)?null:this.at(s>=0?s:c,a)}intersectsBox(e){return this.intersectBox(e,_a)!==null}intersectTriangle(e,a,s,c,f){gd.subVectors(a,e),qc.subVectors(s,e),_d.crossVectors(gd,qc);let h=this.direction.dot(_d),d;if(h>0){if(c)return null;d=1}else if(h<0)d=-1,h=-h;else return null;nr.subVectors(this.origin,e);const p=d*this.direction.dot(qc.crossVectors(nr,qc));if(p<0)return null;const _=d*this.direction.dot(gd.cross(nr));if(_<0||p+_>h)return null;const v=-d*nr.dot(_d);return v<0?null:this.at(v/h,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class tn{constructor(e,a,s,c,f,h,d,p,_,v,m,x,M,E,T,S){tn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,a,s,c,f,h,d,p,_,v,m,x,M,E,T,S)}set(e,a,s,c,f,h,d,p,_,v,m,x,M,E,T,S){const y=this.elements;return y[0]=e,y[4]=a,y[8]=s,y[12]=c,y[1]=f,y[5]=h,y[9]=d,y[13]=p,y[2]=_,y[6]=v,y[10]=m,y[14]=x,y[3]=M,y[7]=E,y[11]=T,y[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new tn().fromArray(this.elements)}copy(e){const a=this.elements,s=e.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],a[9]=s[9],a[10]=s[10],a[11]=s[11],a[12]=s[12],a[13]=s[13],a[14]=s[14],a[15]=s[15],this}copyPosition(e){const a=this.elements,s=e.elements;return a[12]=s[12],a[13]=s[13],a[14]=s[14],this}setFromMatrix3(e){const a=e.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(e,a,s){return e.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,a,s){return this.set(e.x,a.x,s.x,0,e.y,a.y,s.y,0,e.z,a.z,s.z,0,0,0,0,1),this}extractRotation(e){const a=this.elements,s=e.elements,c=1/Hs.setFromMatrixColumn(e,0).length(),f=1/Hs.setFromMatrixColumn(e,1).length(),h=1/Hs.setFromMatrixColumn(e,2).length();return a[0]=s[0]*c,a[1]=s[1]*c,a[2]=s[2]*c,a[3]=0,a[4]=s[4]*f,a[5]=s[5]*f,a[6]=s[6]*f,a[7]=0,a[8]=s[8]*h,a[9]=s[9]*h,a[10]=s[10]*h,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(e){const a=this.elements,s=e.x,c=e.y,f=e.z,h=Math.cos(s),d=Math.sin(s),p=Math.cos(c),_=Math.sin(c),v=Math.cos(f),m=Math.sin(f);if(e.order==="XYZ"){const x=h*v,M=h*m,E=d*v,T=d*m;a[0]=p*v,a[4]=-p*m,a[8]=_,a[1]=M+E*_,a[5]=x-T*_,a[9]=-d*p,a[2]=T-x*_,a[6]=E+M*_,a[10]=h*p}else if(e.order==="YXZ"){const x=p*v,M=p*m,E=_*v,T=_*m;a[0]=x+T*d,a[4]=E*d-M,a[8]=h*_,a[1]=h*m,a[5]=h*v,a[9]=-d,a[2]=M*d-E,a[6]=T+x*d,a[10]=h*p}else if(e.order==="ZXY"){const x=p*v,M=p*m,E=_*v,T=_*m;a[0]=x-T*d,a[4]=-h*m,a[8]=E+M*d,a[1]=M+E*d,a[5]=h*v,a[9]=T-x*d,a[2]=-h*_,a[6]=d,a[10]=h*p}else if(e.order==="ZYX"){const x=h*v,M=h*m,E=d*v,T=d*m;a[0]=p*v,a[4]=E*_-M,a[8]=x*_+T,a[1]=p*m,a[5]=T*_+x,a[9]=M*_-E,a[2]=-_,a[6]=d*p,a[10]=h*p}else if(e.order==="YZX"){const x=h*p,M=h*_,E=d*p,T=d*_;a[0]=p*v,a[4]=T-x*m,a[8]=E*m+M,a[1]=m,a[5]=h*v,a[9]=-d*v,a[2]=-_*v,a[6]=M*m+E,a[10]=x-T*m}else if(e.order==="XZY"){const x=h*p,M=h*_,E=d*p,T=d*_;a[0]=p*v,a[4]=-m,a[8]=_*v,a[1]=x*m+T,a[5]=h*v,a[9]=M*m-E,a[2]=E*m-M,a[6]=d*v,a[10]=T*m+x}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(e){return this.compose(J1,e,$1)}lookAt(e,a,s){const c=this.elements;return oi.subVectors(e,a),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),ir.crossVectors(s,oi),ir.lengthSq()===0&&(Math.abs(s.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),ir.crossVectors(s,oi)),ir.normalize(),Yc.crossVectors(oi,ir),c[0]=ir.x,c[4]=Yc.x,c[8]=oi.x,c[1]=ir.y,c[5]=Yc.y,c[9]=oi.y,c[2]=ir.z,c[6]=Yc.z,c[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,a){const s=e.elements,c=a.elements,f=this.elements,h=s[0],d=s[4],p=s[8],_=s[12],v=s[1],m=s[5],x=s[9],M=s[13],E=s[2],T=s[6],S=s[10],y=s[14],O=s[3],L=s[7],A=s[11],X=s[15],F=c[0],P=c[4],G=c[8],R=c[12],w=c[1],B=c[5],ot=c[9],rt=c[13],Q=c[2],ut=c[6],j=c[10],st=c[14],J=c[3],xt=c[7],St=c[11],Bt=c[15];return f[0]=h*F+d*w+p*Q+_*J,f[4]=h*P+d*B+p*ut+_*xt,f[8]=h*G+d*ot+p*j+_*St,f[12]=h*R+d*rt+p*st+_*Bt,f[1]=v*F+m*w+x*Q+M*J,f[5]=v*P+m*B+x*ut+M*xt,f[9]=v*G+m*ot+x*j+M*St,f[13]=v*R+m*rt+x*st+M*Bt,f[2]=E*F+T*w+S*Q+y*J,f[6]=E*P+T*B+S*ut+y*xt,f[10]=E*G+T*ot+S*j+y*St,f[14]=E*R+T*rt+S*st+y*Bt,f[3]=O*F+L*w+A*Q+X*J,f[7]=O*P+L*B+A*ut+X*xt,f[11]=O*G+L*ot+A*j+X*St,f[15]=O*R+L*rt+A*st+X*Bt,this}multiplyScalar(e){const a=this.elements;return a[0]*=e,a[4]*=e,a[8]*=e,a[12]*=e,a[1]*=e,a[5]*=e,a[9]*=e,a[13]*=e,a[2]*=e,a[6]*=e,a[10]*=e,a[14]*=e,a[3]*=e,a[7]*=e,a[11]*=e,a[15]*=e,this}determinant(){const e=this.elements,a=e[0],s=e[4],c=e[8],f=e[12],h=e[1],d=e[5],p=e[9],_=e[13],v=e[2],m=e[6],x=e[10],M=e[14],E=e[3],T=e[7],S=e[11],y=e[15];return E*(+f*p*m-c*_*m-f*d*x+s*_*x+c*d*M-s*p*M)+T*(+a*p*M-a*_*x+f*h*x-c*h*M+c*_*v-f*p*v)+S*(+a*_*m-a*d*M-f*h*m+s*h*M+f*d*v-s*_*v)+y*(-c*d*v-a*p*m+a*d*x+c*h*m-s*h*x+s*p*v)}transpose(){const e=this.elements;let a;return a=e[1],e[1]=e[4],e[4]=a,a=e[2],e[2]=e[8],e[8]=a,a=e[6],e[6]=e[9],e[9]=a,a=e[3],e[3]=e[12],e[12]=a,a=e[7],e[7]=e[13],e[13]=a,a=e[11],e[11]=e[14],e[14]=a,this}setPosition(e,a,s){const c=this.elements;return e.isVector3?(c[12]=e.x,c[13]=e.y,c[14]=e.z):(c[12]=e,c[13]=a,c[14]=s),this}invert(){const e=this.elements,a=e[0],s=e[1],c=e[2],f=e[3],h=e[4],d=e[5],p=e[6],_=e[7],v=e[8],m=e[9],x=e[10],M=e[11],E=e[12],T=e[13],S=e[14],y=e[15],O=m*S*_-T*x*_+T*p*M-d*S*M-m*p*y+d*x*y,L=E*x*_-v*S*_-E*p*M+h*S*M+v*p*y-h*x*y,A=v*T*_-E*m*_+E*d*M-h*T*M-v*d*y+h*m*y,X=E*m*p-v*T*p-E*d*x+h*T*x+v*d*S-h*m*S,F=a*O+s*L+c*A+f*X;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/F;return e[0]=O*P,e[1]=(T*x*f-m*S*f-T*c*M+s*S*M+m*c*y-s*x*y)*P,e[2]=(d*S*f-T*p*f+T*c*_-s*S*_-d*c*y+s*p*y)*P,e[3]=(m*p*f-d*x*f-m*c*_+s*x*_+d*c*M-s*p*M)*P,e[4]=L*P,e[5]=(v*S*f-E*x*f+E*c*M-a*S*M-v*c*y+a*x*y)*P,e[6]=(E*p*f-h*S*f-E*c*_+a*S*_+h*c*y-a*p*y)*P,e[7]=(h*x*f-v*p*f+v*c*_-a*x*_-h*c*M+a*p*M)*P,e[8]=A*P,e[9]=(E*m*f-v*T*f-E*s*M+a*T*M+v*s*y-a*m*y)*P,e[10]=(h*T*f-E*d*f+E*s*_-a*T*_-h*s*y+a*d*y)*P,e[11]=(v*d*f-h*m*f-v*s*_+a*m*_+h*s*M-a*d*M)*P,e[12]=X*P,e[13]=(v*T*c-E*m*c+E*s*x-a*T*x-v*s*S+a*m*S)*P,e[14]=(E*d*c-h*T*c-E*s*p+a*T*p+h*s*S-a*d*S)*P,e[15]=(h*m*c-v*d*c+v*s*p-a*m*p-h*s*x+a*d*x)*P,this}scale(e){const a=this.elements,s=e.x,c=e.y,f=e.z;return a[0]*=s,a[4]*=c,a[8]*=f,a[1]*=s,a[5]*=c,a[9]*=f,a[2]*=s,a[6]*=c,a[10]*=f,a[3]*=s,a[7]*=c,a[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,a=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],c=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(a,s,c))}makeTranslation(e,a,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,a,0,0,1,s,0,0,0,1),this}makeRotationX(e){const a=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,a,-s,0,0,s,a,0,0,0,0,1),this}makeRotationY(e){const a=Math.cos(e),s=Math.sin(e);return this.set(a,0,s,0,0,1,0,0,-s,0,a,0,0,0,0,1),this}makeRotationZ(e){const a=Math.cos(e),s=Math.sin(e);return this.set(a,-s,0,0,s,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,a){const s=Math.cos(a),c=Math.sin(a),f=1-s,h=e.x,d=e.y,p=e.z,_=f*h,v=f*d;return this.set(_*h+s,_*d-c*p,_*p+c*d,0,_*d+c*p,v*d+s,v*p-c*h,0,_*p-c*d,v*p+c*h,f*p*p+s,0,0,0,0,1),this}makeScale(e,a,s){return this.set(e,0,0,0,0,a,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,a,s,c,f,h){return this.set(1,s,f,0,e,1,h,0,a,c,1,0,0,0,0,1),this}compose(e,a,s){const c=this.elements,f=a._x,h=a._y,d=a._z,p=a._w,_=f+f,v=h+h,m=d+d,x=f*_,M=f*v,E=f*m,T=h*v,S=h*m,y=d*m,O=p*_,L=p*v,A=p*m,X=s.x,F=s.y,P=s.z;return c[0]=(1-(T+y))*X,c[1]=(M+A)*X,c[2]=(E-L)*X,c[3]=0,c[4]=(M-A)*F,c[5]=(1-(x+y))*F,c[6]=(S+O)*F,c[7]=0,c[8]=(E+L)*P,c[9]=(S-O)*P,c[10]=(1-(x+T))*P,c[11]=0,c[12]=e.x,c[13]=e.y,c[14]=e.z,c[15]=1,this}decompose(e,a,s){const c=this.elements;let f=Hs.set(c[0],c[1],c[2]).length();const h=Hs.set(c[4],c[5],c[6]).length(),d=Hs.set(c[8],c[9],c[10]).length();this.determinant()<0&&(f=-f),e.x=c[12],e.y=c[13],e.z=c[14],wi.copy(this);const _=1/f,v=1/h,m=1/d;return wi.elements[0]*=_,wi.elements[1]*=_,wi.elements[2]*=_,wi.elements[4]*=v,wi.elements[5]*=v,wi.elements[6]*=v,wi.elements[8]*=m,wi.elements[9]*=m,wi.elements[10]*=m,a.setFromRotationMatrix(wi),s.x=f,s.y=h,s.z=d,this}makePerspective(e,a,s,c,f,h,d=ba){const p=this.elements,_=2*f/(a-e),v=2*f/(s-c),m=(a+e)/(a-e),x=(s+c)/(s-c);let M,E;if(d===ba)M=-(h+f)/(h-f),E=-2*h*f/(h-f);else if(d===vu)M=-h/(h-f),E=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=_,p[4]=0,p[8]=m,p[12]=0,p[1]=0,p[5]=v,p[9]=x,p[13]=0,p[2]=0,p[6]=0,p[10]=M,p[14]=E,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,a,s,c,f,h,d=ba){const p=this.elements,_=1/(a-e),v=1/(s-c),m=1/(h-f),x=(a+e)*_,M=(s+c)*v;let E,T;if(d===ba)E=(h+f)*m,T=-2*m;else if(d===vu)E=f*m,T=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=2*_,p[4]=0,p[8]=0,p[12]=-x,p[1]=0,p[5]=2*v,p[9]=0,p[13]=-M,p[2]=0,p[6]=0,p[10]=T,p[14]=-E,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const a=this.elements,s=e.elements;for(let c=0;c<16;c++)if(a[c]!==s[c])return!1;return!0}fromArray(e,a=0){for(let s=0;s<16;s++)this.elements[s]=e[s+a];return this}toArray(e=[],a=0){const s=this.elements;return e[a]=s[0],e[a+1]=s[1],e[a+2]=s[2],e[a+3]=s[3],e[a+4]=s[4],e[a+5]=s[5],e[a+6]=s[6],e[a+7]=s[7],e[a+8]=s[8],e[a+9]=s[9],e[a+10]=s[10],e[a+11]=s[11],e[a+12]=s[12],e[a+13]=s[13],e[a+14]=s[14],e[a+15]=s[15],e}}const Hs=new nt,wi=new tn,J1=new nt(0,0,0),$1=new nt(1,1,1),ir=new nt,Yc=new nt,oi=new nt,gv=new tn,_v=new gl;class Qi{constructor(e=0,a=0,s=0,c=Qi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=a,this._z=s,this._order=c}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,a,s,c=this._order){return this._x=e,this._y=a,this._z=s,this._order=c,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,a=this._order,s=!0){const c=e.elements,f=c[0],h=c[4],d=c[8],p=c[1],_=c[5],v=c[9],m=c[2],x=c[6],M=c[10];switch(a){case"XYZ":this._y=Math.asin(Re(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,M),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(x,_),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(p,_)):(this._y=Math.atan2(-m,f),this._z=0);break;case"ZXY":this._x=Math.asin(Re(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-m,M),this._z=Math.atan2(-h,_)):(this._y=0,this._z=Math.atan2(p,f));break;case"ZYX":this._y=Math.asin(-Re(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(x,M),this._z=Math.atan2(p,f)):(this._x=0,this._z=Math.atan2(-h,_));break;case"YZX":this._z=Math.asin(Re(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,_),this._y=Math.atan2(-m,f)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-Re(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(x,_),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-v,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,a,s){return gv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gv,a,s)}setFromVector3(e,a=this._order){return this.set(e.x,e.y,e.z,a)}reorder(e){return _v.setFromEuler(this),this.setFromQuaternion(_v,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],a=0){return e[a]=this._x,e[a+1]=this._y,e[a+2]=this._z,e[a+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Qi.DEFAULT_ORDER="XYZ";class Nx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let tb=0;const vv=new nt,Gs=new gl,va=new tn,Wc=new nt,al=new nt,eb=new nt,nb=new gl,xv=new nt(1,0,0),yv=new nt(0,1,0),Sv=new nt(0,0,1),Mv={type:"added"},ib={type:"removed"},Vs={type:"childadded",child:null},vd={type:"childremoved",child:null};class Ln extends io{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tb++}),this.uuid=ml(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ln.DEFAULT_UP.clone();const e=new nt,a=new Qi,s=new gl,c=new nt(1,1,1);function f(){s.setFromEuler(a,!1)}function h(){a.setFromQuaternion(s,void 0,!1)}a._onChange(f),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:c},modelViewMatrix:{value:new tn},normalMatrix:{value:new he}}),this.matrix=new tn,this.matrixWorld=new tn,this.matrixAutoUpdate=Ln.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,a){this.quaternion.setFromAxisAngle(e,a)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,a){return Gs.setFromAxisAngle(e,a),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(e,a){return Gs.setFromAxisAngle(e,a),this.quaternion.premultiply(Gs),this}rotateX(e){return this.rotateOnAxis(xv,e)}rotateY(e){return this.rotateOnAxis(yv,e)}rotateZ(e){return this.rotateOnAxis(Sv,e)}translateOnAxis(e,a){return vv.copy(e).applyQuaternion(this.quaternion),this.position.add(vv.multiplyScalar(a)),this}translateX(e){return this.translateOnAxis(xv,e)}translateY(e){return this.translateOnAxis(yv,e)}translateZ(e){return this.translateOnAxis(Sv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(va.copy(this.matrixWorld).invert())}lookAt(e,a,s){e.isVector3?Wc.copy(e):Wc.set(e,a,s);const c=this.parent;this.updateWorldMatrix(!0,!1),al.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?va.lookAt(al,Wc,this.up):va.lookAt(Wc,al,this.up),this.quaternion.setFromRotationMatrix(va),c&&(va.extractRotation(c.matrixWorld),Gs.setFromRotationMatrix(va),this.quaternion.premultiply(Gs.invert()))}add(e){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mv),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const a=this.children.indexOf(e);return a!==-1&&(e.parent=null,this.children.splice(a,1),e.dispatchEvent(ib),vd.child=e,this.dispatchEvent(vd),vd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),va.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),va.multiply(e.parent.matrixWorld)),e.applyMatrix4(va),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mv),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,a){if(this[e]===a)return this;for(let s=0,c=this.children.length;s<c;s++){const h=this.children[s].getObjectByProperty(e,a);if(h!==void 0)return h}}getObjectsByProperty(e,a,s=[]){this[e]===a&&s.push(this);const c=this.children;for(let f=0,h=c.length;f<h;f++)c[f].getObjectsByProperty(e,a,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(al,e,eb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(al,nb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const a=this.matrixWorld.elements;return e.set(a[8],a[9],a[10]).normalize()}raycast(){}traverse(e){e(this);const a=this.children;for(let s=0,c=a.length;s<c;s++)a[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const a=this.children;for(let s=0,c=a.length;s<c;s++)a[s].traverseVisible(e)}traverseAncestors(e){const a=this.parent;a!==null&&(e(a),a.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const a=this.children;for(let s=0,c=a.length;s<c;s++)a[s].updateMatrixWorld(e)}updateWorldMatrix(e,a){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),a===!0){const c=this.children;for(let f=0,h=c.length;f<h;f++)c[f].updateWorldMatrix(!1,!0)}}toJSON(e){const a=e===void 0||typeof e=="string",s={};a&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const c={};c.uuid=this.uuid,c.type=this.type,this.name!==""&&(c.name=this.name),this.castShadow===!0&&(c.castShadow=!0),this.receiveShadow===!0&&(c.receiveShadow=!0),this.visible===!1&&(c.visible=!1),this.frustumCulled===!1&&(c.frustumCulled=!1),this.renderOrder!==0&&(c.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(c.userData=this.userData),c.layers=this.layers.mask,c.matrix=this.matrix.toArray(),c.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(c.matrixAutoUpdate=!1),this.isInstancedMesh&&(c.type="InstancedMesh",c.count=this.count,c.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(c.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(c.type="BatchedMesh",c.perObjectFrustumCulled=this.perObjectFrustumCulled,c.sortObjects=this.sortObjects,c.drawRanges=this._drawRanges,c.reservedRanges=this._reservedRanges,c.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?{min:d.boundingBox.min.toArray(),max:d.boundingBox.max.toArray()}:void 0,boundingSphere:d.boundingSphere?{radius:d.boundingSphere.radius,center:d.boundingSphere.center.toArray()}:void 0})),c.instanceInfo=this._instanceInfo.map(d=>({...d})),c.availableInstanceIds=this._availableInstanceIds.slice(),c.availableGeometryIds=this._availableGeometryIds.slice(),c.nextIndexStart=this._nextIndexStart,c.nextVertexStart=this._nextVertexStart,c.geometryCount=this._geometryCount,c.maxInstanceCount=this._maxInstanceCount,c.maxVertexCount=this._maxVertexCount,c.maxIndexCount=this._maxIndexCount,c.geometryInitialized=this._geometryInitialized,c.matricesTexture=this._matricesTexture.toJSON(e),c.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(c.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(c.boundingSphere={center:this.boundingSphere.center.toArray(),radius:this.boundingSphere.radius}),this.boundingBox!==null&&(c.boundingBox={min:this.boundingBox.min.toArray(),max:this.boundingBox.max.toArray()}));function f(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?c.background=this.background.toJSON():this.background.isTexture&&(c.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(c.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){c.geometry=f(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let _=0,v=p.length;_<v;_++){const m=p[_];f(e.shapes,m)}else f(e.shapes,p)}}if(this.isSkinnedMesh&&(c.bindMode=this.bindMode,c.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),c.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,_=this.material.length;p<_;p++)d.push(f(e.materials,this.material[p]));c.material=d}else c.material=f(e.materials,this.material);if(this.children.length>0){c.children=[];for(let d=0;d<this.children.length;d++)c.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){c.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];c.animations.push(f(e.animations,p))}}if(a){const d=h(e.geometries),p=h(e.materials),_=h(e.textures),v=h(e.images),m=h(e.shapes),x=h(e.skeletons),M=h(e.animations),E=h(e.nodes);d.length>0&&(s.geometries=d),p.length>0&&(s.materials=p),_.length>0&&(s.textures=_),v.length>0&&(s.images=v),m.length>0&&(s.shapes=m),x.length>0&&(s.skeletons=x),M.length>0&&(s.animations=M),E.length>0&&(s.nodes=E)}return s.object=c,s;function h(d){const p=[];for(const _ in d){const v=d[_];delete v.metadata,p.push(v)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,a=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),a===!0)for(let s=0;s<e.children.length;s++){const c=e.children[s];this.add(c.clone())}return this}}Ln.DEFAULT_UP=new nt(0,1,0);Ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ni=new nt,xa=new nt,xd=new nt,ya=new nt,ks=new nt,Xs=new nt,Ev=new nt,yd=new nt,Sd=new nt,Md=new nt,Ed=new an,bd=new an,Td=new an;class Di{constructor(e=new nt,a=new nt,s=new nt){this.a=e,this.b=a,this.c=s}static getNormal(e,a,s,c){c.subVectors(s,a),Ni.subVectors(e,a),c.cross(Ni);const f=c.lengthSq();return f>0?c.multiplyScalar(1/Math.sqrt(f)):c.set(0,0,0)}static getBarycoord(e,a,s,c,f){Ni.subVectors(c,a),xa.subVectors(s,a),xd.subVectors(e,a);const h=Ni.dot(Ni),d=Ni.dot(xa),p=Ni.dot(xd),_=xa.dot(xa),v=xa.dot(xd),m=h*_-d*d;if(m===0)return f.set(0,0,0),null;const x=1/m,M=(_*p-d*v)*x,E=(h*v-d*p)*x;return f.set(1-M-E,E,M)}static containsPoint(e,a,s,c){return this.getBarycoord(e,a,s,c,ya)===null?!1:ya.x>=0&&ya.y>=0&&ya.x+ya.y<=1}static getInterpolation(e,a,s,c,f,h,d,p){return this.getBarycoord(e,a,s,c,ya)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(f,ya.x),p.addScaledVector(h,ya.y),p.addScaledVector(d,ya.z),p)}static getInterpolatedAttribute(e,a,s,c,f,h){return Ed.setScalar(0),bd.setScalar(0),Td.setScalar(0),Ed.fromBufferAttribute(e,a),bd.fromBufferAttribute(e,s),Td.fromBufferAttribute(e,c),h.setScalar(0),h.addScaledVector(Ed,f.x),h.addScaledVector(bd,f.y),h.addScaledVector(Td,f.z),h}static isFrontFacing(e,a,s,c){return Ni.subVectors(s,a),xa.subVectors(e,a),Ni.cross(xa).dot(c)<0}set(e,a,s){return this.a.copy(e),this.b.copy(a),this.c.copy(s),this}setFromPointsAndIndices(e,a,s,c){return this.a.copy(e[a]),this.b.copy(e[s]),this.c.copy(e[c]),this}setFromAttributeAndIndices(e,a,s,c){return this.a.fromBufferAttribute(e,a),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,c),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ni.subVectors(this.c,this.b),xa.subVectors(this.a,this.b),Ni.cross(xa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Di.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,a){return Di.getBarycoord(e,this.a,this.b,this.c,a)}getInterpolation(e,a,s,c,f){return Di.getInterpolation(e,this.a,this.b,this.c,a,s,c,f)}containsPoint(e){return Di.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Di.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,a){const s=this.a,c=this.b,f=this.c;let h,d;ks.subVectors(c,s),Xs.subVectors(f,s),yd.subVectors(e,s);const p=ks.dot(yd),_=Xs.dot(yd);if(p<=0&&_<=0)return a.copy(s);Sd.subVectors(e,c);const v=ks.dot(Sd),m=Xs.dot(Sd);if(v>=0&&m<=v)return a.copy(c);const x=p*m-v*_;if(x<=0&&p>=0&&v<=0)return h=p/(p-v),a.copy(s).addScaledVector(ks,h);Md.subVectors(e,f);const M=ks.dot(Md),E=Xs.dot(Md);if(E>=0&&M<=E)return a.copy(f);const T=M*_-p*E;if(T<=0&&_>=0&&E<=0)return d=_/(_-E),a.copy(s).addScaledVector(Xs,d);const S=v*E-M*m;if(S<=0&&m-v>=0&&M-E>=0)return Ev.subVectors(f,c),d=(m-v)/(m-v+(M-E)),a.copy(c).addScaledVector(Ev,d);const y=1/(S+T+x);return h=T*y,d=x*y,a.copy(s).addScaledVector(ks,h).addScaledVector(Xs,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Dx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ar={h:0,s:0,l:0},Zc={h:0,s:0,l:0};function Ad(o,e,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?o+(e-o)*6*a:a<1/2?e:a<2/3?o+(e-o)*6*(2/3-a):o}class Ee{constructor(e,a,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,a,s)}set(e,a,s){if(a===void 0&&s===void 0){const c=e;c&&c.isColor?this.copy(c):typeof c=="number"?this.setHex(c):typeof c=="string"&&this.setStyle(c)}else this.setRGB(e,a,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,a=yi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,De.toWorkingColorSpace(this,a),this}setRGB(e,a,s,c=De.workingColorSpace){return this.r=e,this.g=a,this.b=s,De.toWorkingColorSpace(this,c),this}setHSL(e,a,s,c=De.workingColorSpace){if(e=H1(e,1),a=Re(a,0,1),s=Re(s,0,1),a===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+a):s+a-s*a,h=2*s-f;this.r=Ad(h,f,e+1/3),this.g=Ad(h,f,e),this.b=Ad(h,f,e-1/3)}return De.toWorkingColorSpace(this,c),this}setStyle(e,a=yi){function s(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let c;if(c=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const h=c[1],d=c[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,a);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,a);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,a);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(c=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=c[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,a);if(h===6)return this.setHex(parseInt(f,16),a);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,a);return this}setColorName(e,a=yi){const s=Dx[e.toLowerCase()];return s!==void 0?this.setHex(s,a):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ta(e.r),this.g=Ta(e.g),this.b=Ta(e.b),this}copyLinearToSRGB(e){return this.r=Qs(e.r),this.g=Qs(e.g),this.b=Qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yi){return De.fromWorkingColorSpace(Bn.copy(this),e),Math.round(Re(Bn.r*255,0,255))*65536+Math.round(Re(Bn.g*255,0,255))*256+Math.round(Re(Bn.b*255,0,255))}getHexString(e=yi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,a=De.workingColorSpace){De.fromWorkingColorSpace(Bn.copy(this),a);const s=Bn.r,c=Bn.g,f=Bn.b,h=Math.max(s,c,f),d=Math.min(s,c,f);let p,_;const v=(d+h)/2;if(d===h)p=0,_=0;else{const m=h-d;switch(_=v<=.5?m/(h+d):m/(2-h-d),h){case s:p=(c-f)/m+(c<f?6:0);break;case c:p=(f-s)/m+2;break;case f:p=(s-c)/m+4;break}p/=6}return e.h=p,e.s=_,e.l=v,e}getRGB(e,a=De.workingColorSpace){return De.fromWorkingColorSpace(Bn.copy(this),a),e.r=Bn.r,e.g=Bn.g,e.b=Bn.b,e}getStyle(e=yi){De.fromWorkingColorSpace(Bn.copy(this),e);const a=Bn.r,s=Bn.g,c=Bn.b;return e!==yi?`color(${e} ${a.toFixed(3)} ${s.toFixed(3)} ${c.toFixed(3)})`:`rgb(${Math.round(a*255)},${Math.round(s*255)},${Math.round(c*255)})`}offsetHSL(e,a,s){return this.getHSL(ar),this.setHSL(ar.h+e,ar.s+a,ar.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,a){return this.r=e.r+a.r,this.g=e.g+a.g,this.b=e.b+a.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,a){return this.r+=(e.r-this.r)*a,this.g+=(e.g-this.g)*a,this.b+=(e.b-this.b)*a,this}lerpColors(e,a,s){return this.r=e.r+(a.r-e.r)*s,this.g=e.g+(a.g-e.g)*s,this.b=e.b+(a.b-e.b)*s,this}lerpHSL(e,a){this.getHSL(ar),e.getHSL(Zc);const s=cd(ar.h,Zc.h,a),c=cd(ar.s,Zc.s,a),f=cd(ar.l,Zc.l,a);return this.setHSL(s,c,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const a=this.r,s=this.g,c=this.b,f=e.elements;return this.r=f[0]*a+f[3]*s+f[6]*c,this.g=f[1]*a+f[4]*s+f[7]*c,this.b=f[2]*a+f[5]*s+f[8]*c,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,a=0){return this.r=e[a],this.g=e[a+1],this.b=e[a+2],this}toArray(e=[],a=0){return e[a]=this.r,e[a+1]=this.g,e[a+2]=this.b,e}fromBufferAttribute(e,a){return this.r=e.getX(a),this.g=e.getY(a),this.b=e.getZ(a),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bn=new Ee;Ee.NAMES=Dx;let ab=0;class ao extends io{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ab++}),this.uuid=ml(),this.name="",this.type="Material",this.blending=Ks,this.side=cr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fd,this.blendDst=Hd,this.blendEquation=kr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=Js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ps,this.stencilZFail=Ps,this.stencilZPass=Ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const a in e){const s=e[a];if(s===void 0){console.warn(`THREE.Material: parameter '${a}' has value of undefined.`);continue}const c=this[a];if(c===void 0){console.warn(`THREE.Material: '${a}' is not a property of THREE.${this.type}.`);continue}c&&c.isColor?c.set(s):c&&c.isVector3&&s&&s.isVector3?c.copy(s):this[a]=s}}toJSON(e){const a=e===void 0||typeof e=="string";a&&(e={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==Ks&&(s.blending=this.blending),this.side!==cr&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Fd&&(s.blendSrc=this.blendSrc),this.blendDst!==Hd&&(s.blendDst=this.blendDst),this.blendEquation!==kr&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==Js&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cv&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ps&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Ps&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Ps&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function c(f){const h=[];for(const d in f){const p=f[d];delete p.metadata,h.push(p)}return h}if(a){const f=c(e.textures),h=c(e.images);f.length>0&&(s.textures=f),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const a=e.clippingPlanes;let s=null;if(a!==null){const c=a.length;s=new Array(c);for(let f=0;f!==c;++f)s[f]=a[f].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Ux extends ao{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.combine=mx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const fn=new nt,Kc=new Le;let rb=0;class Zi{constructor(e,a,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rb++}),this.name="",this.array=e,this.itemSize=a,this.count=e!==void 0?e.length/a:0,this.normalized=s,this.usage=uv,this.updateRanges=[],this.gpuType=Ea,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,a){this.updateRanges.push({start:e,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,a,s){e*=this.itemSize,s*=a.itemSize;for(let c=0,f=this.itemSize;c<f;c++)this.array[e+c]=a.array[s+c];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let a=0,s=this.count;a<s;a++)Kc.fromBufferAttribute(this,a),Kc.applyMatrix3(e),this.setXY(a,Kc.x,Kc.y);else if(this.itemSize===3)for(let a=0,s=this.count;a<s;a++)fn.fromBufferAttribute(this,a),fn.applyMatrix3(e),this.setXYZ(a,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let a=0,s=this.count;a<s;a++)fn.fromBufferAttribute(this,a),fn.applyMatrix4(e),this.setXYZ(a,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let a=0,s=this.count;a<s;a++)fn.fromBufferAttribute(this,a),fn.applyNormalMatrix(e),this.setXYZ(a,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let a=0,s=this.count;a<s;a++)fn.fromBufferAttribute(this,a),fn.transformDirection(e),this.setXYZ(a,fn.x,fn.y,fn.z);return this}set(e,a=0){return this.array.set(e,a),this}getComponent(e,a){let s=this.array[e*this.itemSize+a];return this.normalized&&(s=el(s,this.array)),s}setComponent(e,a,s){return this.normalized&&(s=Zn(s,this.array)),this.array[e*this.itemSize+a]=s,this}getX(e){let a=this.array[e*this.itemSize];return this.normalized&&(a=el(a,this.array)),a}setX(e,a){return this.normalized&&(a=Zn(a,this.array)),this.array[e*this.itemSize]=a,this}getY(e){let a=this.array[e*this.itemSize+1];return this.normalized&&(a=el(a,this.array)),a}setY(e,a){return this.normalized&&(a=Zn(a,this.array)),this.array[e*this.itemSize+1]=a,this}getZ(e){let a=this.array[e*this.itemSize+2];return this.normalized&&(a=el(a,this.array)),a}setZ(e,a){return this.normalized&&(a=Zn(a,this.array)),this.array[e*this.itemSize+2]=a,this}getW(e){let a=this.array[e*this.itemSize+3];return this.normalized&&(a=el(a,this.array)),a}setW(e,a){return this.normalized&&(a=Zn(a,this.array)),this.array[e*this.itemSize+3]=a,this}setXY(e,a,s){return e*=this.itemSize,this.normalized&&(a=Zn(a,this.array),s=Zn(s,this.array)),this.array[e+0]=a,this.array[e+1]=s,this}setXYZ(e,a,s,c){return e*=this.itemSize,this.normalized&&(a=Zn(a,this.array),s=Zn(s,this.array),c=Zn(c,this.array)),this.array[e+0]=a,this.array[e+1]=s,this.array[e+2]=c,this}setXYZW(e,a,s,c,f){return e*=this.itemSize,this.normalized&&(a=Zn(a,this.array),s=Zn(s,this.array),c=Zn(c,this.array),f=Zn(f,this.array)),this.array[e+0]=a,this.array[e+1]=s,this.array[e+2]=c,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==uv&&(e.usage=this.usage),e}}class Lx extends Zi{constructor(e,a,s){super(new Uint16Array(e),a,s)}}class Ox extends Zi{constructor(e,a,s){super(new Uint32Array(e),a,s)}}class hn extends Zi{constructor(e,a,s){super(new Float32Array(e),a,s)}}let sb=0;const xi=new tn,Rd=new Ln,js=new nt,li=new _l,rl=new _l,bn=new nt;class Si extends io{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sb++}),this.uuid=ml(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rx(e)?Ox:Lx)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,a){return this.attributes[e]=a,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,a,s=0){this.groups.push({start:e,count:a,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,a){this.drawRange.start=e,this.drawRange.count=a}applyMatrix4(e){const a=this.attributes.position;a!==void 0&&(a.applyMatrix4(e),a.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new he().getNormalMatrix(e);s.applyNormalMatrix(f),s.needsUpdate=!0}const c=this.attributes.tangent;return c!==void 0&&(c.transformDirection(e),c.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xi.makeRotationFromQuaternion(e),this.applyMatrix4(xi),this}rotateX(e){return xi.makeRotationX(e),this.applyMatrix4(xi),this}rotateY(e){return xi.makeRotationY(e),this.applyMatrix4(xi),this}rotateZ(e){return xi.makeRotationZ(e),this.applyMatrix4(xi),this}translate(e,a,s){return xi.makeTranslation(e,a,s),this.applyMatrix4(xi),this}scale(e,a,s){return xi.makeScale(e,a,s),this.applyMatrix4(xi),this}lookAt(e){return Rd.lookAt(e),Rd.updateMatrix(),this.applyMatrix4(Rd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(e){const a=this.getAttribute("position");if(a===void 0){const s=[];for(let c=0,f=e.length;c<f;c++){const h=e[c];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new hn(s,3))}else{const s=Math.min(e.length,a.count);for(let c=0;c<s;c++){const f=e[c];a.setXYZ(c,f.x,f.y,f.z||0)}e.length>a.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),a.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _l);const e=this.attributes.position,a=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new nt(-1/0,-1/0,-1/0),new nt(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),a)for(let s=0,c=a.length;s<c;s++){const f=a[s];li.setFromBufferAttribute(f),this.morphTargetsRelative?(bn.addVectors(this.boundingBox.min,li.min),this.boundingBox.expandByPoint(bn),bn.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(bn)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Eu);const e=this.attributes.position,a=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new nt,1/0);return}if(e){const s=this.boundingSphere.center;if(li.setFromBufferAttribute(e),a)for(let f=0,h=a.length;f<h;f++){const d=a[f];rl.setFromBufferAttribute(d),this.morphTargetsRelative?(bn.addVectors(li.min,rl.min),li.expandByPoint(bn),bn.addVectors(li.max,rl.max),li.expandByPoint(bn)):(li.expandByPoint(rl.min),li.expandByPoint(rl.max))}li.getCenter(s);let c=0;for(let f=0,h=e.count;f<h;f++)bn.fromBufferAttribute(e,f),c=Math.max(c,s.distanceToSquared(bn));if(a)for(let f=0,h=a.length;f<h;f++){const d=a[f],p=this.morphTargetsRelative;for(let _=0,v=d.count;_<v;_++)bn.fromBufferAttribute(d,_),p&&(js.fromBufferAttribute(e,_),bn.add(js)),c=Math.max(c,s.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(c),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,a=this.attributes;if(e===null||a.position===void 0||a.normal===void 0||a.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=a.position,c=a.normal,f=a.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Zi(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],p=[];for(let G=0;G<s.count;G++)d[G]=new nt,p[G]=new nt;const _=new nt,v=new nt,m=new nt,x=new Le,M=new Le,E=new Le,T=new nt,S=new nt;function y(G,R,w){_.fromBufferAttribute(s,G),v.fromBufferAttribute(s,R),m.fromBufferAttribute(s,w),x.fromBufferAttribute(f,G),M.fromBufferAttribute(f,R),E.fromBufferAttribute(f,w),v.sub(_),m.sub(_),M.sub(x),E.sub(x);const B=1/(M.x*E.y-E.x*M.y);isFinite(B)&&(T.copy(v).multiplyScalar(E.y).addScaledVector(m,-M.y).multiplyScalar(B),S.copy(m).multiplyScalar(M.x).addScaledVector(v,-E.x).multiplyScalar(B),d[G].add(T),d[R].add(T),d[w].add(T),p[G].add(S),p[R].add(S),p[w].add(S))}let O=this.groups;O.length===0&&(O=[{start:0,count:e.count}]);for(let G=0,R=O.length;G<R;++G){const w=O[G],B=w.start,ot=w.count;for(let rt=B,Q=B+ot;rt<Q;rt+=3)y(e.getX(rt+0),e.getX(rt+1),e.getX(rt+2))}const L=new nt,A=new nt,X=new nt,F=new nt;function P(G){X.fromBufferAttribute(c,G),F.copy(X);const R=d[G];L.copy(R),L.sub(X.multiplyScalar(X.dot(R))).normalize(),A.crossVectors(F,R);const B=A.dot(p[G])<0?-1:1;h.setXYZW(G,L.x,L.y,L.z,B)}for(let G=0,R=O.length;G<R;++G){const w=O[G],B=w.start,ot=w.count;for(let rt=B,Q=B+ot;rt<Q;rt+=3)P(e.getX(rt+0)),P(e.getX(rt+1)),P(e.getX(rt+2))}}computeVertexNormals(){const e=this.index,a=this.getAttribute("position");if(a!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Zi(new Float32Array(a.count*3),3),this.setAttribute("normal",s);else for(let x=0,M=s.count;x<M;x++)s.setXYZ(x,0,0,0);const c=new nt,f=new nt,h=new nt,d=new nt,p=new nt,_=new nt,v=new nt,m=new nt;if(e)for(let x=0,M=e.count;x<M;x+=3){const E=e.getX(x+0),T=e.getX(x+1),S=e.getX(x+2);c.fromBufferAttribute(a,E),f.fromBufferAttribute(a,T),h.fromBufferAttribute(a,S),v.subVectors(h,f),m.subVectors(c,f),v.cross(m),d.fromBufferAttribute(s,E),p.fromBufferAttribute(s,T),_.fromBufferAttribute(s,S),d.add(v),p.add(v),_.add(v),s.setXYZ(E,d.x,d.y,d.z),s.setXYZ(T,p.x,p.y,p.z),s.setXYZ(S,_.x,_.y,_.z)}else for(let x=0,M=a.count;x<M;x+=3)c.fromBufferAttribute(a,x+0),f.fromBufferAttribute(a,x+1),h.fromBufferAttribute(a,x+2),v.subVectors(h,f),m.subVectors(c,f),v.cross(m),s.setXYZ(x+0,v.x,v.y,v.z),s.setXYZ(x+1,v.x,v.y,v.z),s.setXYZ(x+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let a=0,s=e.count;a<s;a++)bn.fromBufferAttribute(e,a),bn.normalize(),e.setXYZ(a,bn.x,bn.y,bn.z)}toNonIndexed(){function e(d,p){const _=d.array,v=d.itemSize,m=d.normalized,x=new _.constructor(p.length*v);let M=0,E=0;for(let T=0,S=p.length;T<S;T++){d.isInterleavedBufferAttribute?M=p[T]*d.data.stride+d.offset:M=p[T]*v;for(let y=0;y<v;y++)x[E++]=_[M++]}return new Zi(x,v,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const a=new Si,s=this.index.array,c=this.attributes;for(const d in c){const p=c[d],_=e(p,s);a.setAttribute(d,_)}const f=this.morphAttributes;for(const d in f){const p=[],_=f[d];for(let v=0,m=_.length;v<m;v++){const x=_[v],M=e(x,s);p.push(M)}a.morphAttributes[d]=p}a.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const _=h[d];a.addGroup(_.start,_.count,_.materialIndex)}return a}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const _ in p)p[_]!==void 0&&(e[_]=p[_]);return e}e.data={attributes:{}};const a=this.index;a!==null&&(e.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});const s=this.attributes;for(const p in s){const _=s[p];e.data.attributes[p]=_.toJSON(e.data)}const c={};let f=!1;for(const p in this.morphAttributes){const _=this.morphAttributes[p],v=[];for(let m=0,x=_.length;m<x;m++){const M=_[m];v.push(M.toJSON(e.data))}v.length>0&&(c[p]=v,f=!0)}f&&(e.data.morphAttributes=c,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const a={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const c=e.attributes;for(const _ in c){const v=c[_];this.setAttribute(_,v.clone(a))}const f=e.morphAttributes;for(const _ in f){const v=[],m=f[_];for(let x=0,M=m.length;x<M;x++)v.push(m[x].clone(a));this.morphAttributes[_]=v}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let _=0,v=h.length;_<v;_++){const m=h[_];this.addGroup(m.start,m.count,m.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const bv=new tn,Ir=new wx,Qc=new Eu,Tv=new nt,Jc=new nt,$c=new nt,tu=new nt,Cd=new nt,eu=new nt,Av=new nt,nu=new nt;class Li extends Ln{constructor(e=new Si,a=new Ux){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,a){return super.copy(e,a),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const a=this.geometry.morphAttributes,s=Object.keys(a);if(s.length>0){const c=a[s[0]];if(c!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=c.length;f<h;f++){const d=c[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(e,a){const s=this.geometry,c=s.attributes.position,f=s.morphAttributes.position,h=s.morphTargetsRelative;a.fromBufferAttribute(c,e);const d=this.morphTargetInfluences;if(f&&d){eu.set(0,0,0);for(let p=0,_=f.length;p<_;p++){const v=d[p],m=f[p];v!==0&&(Cd.fromBufferAttribute(m,e),h?eu.addScaledVector(Cd,v):eu.addScaledVector(Cd.sub(a),v))}a.add(eu)}return a}raycast(e,a){const s=this.geometry,c=this.material,f=this.matrixWorld;c!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Qc.copy(s.boundingSphere),Qc.applyMatrix4(f),Ir.copy(e.ray).recast(e.near),!(Qc.containsPoint(Ir.origin)===!1&&(Ir.intersectSphere(Qc,Tv)===null||Ir.origin.distanceToSquared(Tv)>(e.far-e.near)**2))&&(bv.copy(f).invert(),Ir.copy(e.ray).applyMatrix4(bv),!(s.boundingBox!==null&&Ir.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,a,Ir)))}_computeIntersections(e,a,s){let c;const f=this.geometry,h=this.material,d=f.index,p=f.attributes.position,_=f.attributes.uv,v=f.attributes.uv1,m=f.attributes.normal,x=f.groups,M=f.drawRange;if(d!==null)if(Array.isArray(h))for(let E=0,T=x.length;E<T;E++){const S=x[E],y=h[S.materialIndex],O=Math.max(S.start,M.start),L=Math.min(d.count,Math.min(S.start+S.count,M.start+M.count));for(let A=O,X=L;A<X;A+=3){const F=d.getX(A),P=d.getX(A+1),G=d.getX(A+2);c=iu(this,y,e,s,_,v,m,F,P,G),c&&(c.faceIndex=Math.floor(A/3),c.face.materialIndex=S.materialIndex,a.push(c))}}else{const E=Math.max(0,M.start),T=Math.min(d.count,M.start+M.count);for(let S=E,y=T;S<y;S+=3){const O=d.getX(S),L=d.getX(S+1),A=d.getX(S+2);c=iu(this,h,e,s,_,v,m,O,L,A),c&&(c.faceIndex=Math.floor(S/3),a.push(c))}}else if(p!==void 0)if(Array.isArray(h))for(let E=0,T=x.length;E<T;E++){const S=x[E],y=h[S.materialIndex],O=Math.max(S.start,M.start),L=Math.min(p.count,Math.min(S.start+S.count,M.start+M.count));for(let A=O,X=L;A<X;A+=3){const F=A,P=A+1,G=A+2;c=iu(this,y,e,s,_,v,m,F,P,G),c&&(c.faceIndex=Math.floor(A/3),c.face.materialIndex=S.materialIndex,a.push(c))}}else{const E=Math.max(0,M.start),T=Math.min(p.count,M.start+M.count);for(let S=E,y=T;S<y;S+=3){const O=S,L=S+1,A=S+2;c=iu(this,h,e,s,_,v,m,O,L,A),c&&(c.faceIndex=Math.floor(S/3),a.push(c))}}}}function ob(o,e,a,s,c,f,h,d){let p;if(e.side===Kn?p=s.intersectTriangle(h,f,c,!0,d):p=s.intersectTriangle(c,f,h,e.side===cr,d),p===null)return null;nu.copy(d),nu.applyMatrix4(o.matrixWorld);const _=a.ray.origin.distanceTo(nu);return _<a.near||_>a.far?null:{distance:_,point:nu.clone(),object:o}}function iu(o,e,a,s,c,f,h,d,p,_){o.getVertexPosition(d,Jc),o.getVertexPosition(p,$c),o.getVertexPosition(_,tu);const v=ob(o,e,a,s,Jc,$c,tu,Av);if(v){const m=new nt;Di.getBarycoord(Av,Jc,$c,tu,m),c&&(v.uv=Di.getInterpolatedAttribute(c,d,p,_,m,new Le)),f&&(v.uv1=Di.getInterpolatedAttribute(f,d,p,_,m,new Le)),h&&(v.normal=Di.getInterpolatedAttribute(h,d,p,_,m,new nt),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const x={a:d,b:p,c:_,normal:new nt,materialIndex:0};Di.getNormal(Jc,$c,tu,x.normal),v.face=x,v.barycoord=m}return v}class ro extends Si{constructor(e=1,a=1,s=1,c=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:a,depth:s,widthSegments:c,heightSegments:f,depthSegments:h};const d=this;c=Math.floor(c),f=Math.floor(f),h=Math.floor(h);const p=[],_=[],v=[],m=[];let x=0,M=0;E("z","y","x",-1,-1,s,a,e,h,f,0),E("z","y","x",1,-1,s,a,-e,h,f,1),E("x","z","y",1,1,e,s,a,c,h,2),E("x","z","y",1,-1,e,s,-a,c,h,3),E("x","y","z",1,-1,e,a,s,c,f,4),E("x","y","z",-1,-1,e,a,-s,c,f,5),this.setIndex(p),this.setAttribute("position",new hn(_,3)),this.setAttribute("normal",new hn(v,3)),this.setAttribute("uv",new hn(m,2));function E(T,S,y,O,L,A,X,F,P,G,R){const w=A/P,B=X/G,ot=A/2,rt=X/2,Q=F/2,ut=P+1,j=G+1;let st=0,J=0;const xt=new nt;for(let St=0;St<j;St++){const Bt=St*B-rt;for(let ae=0;ae<ut;ae++){const be=ae*w-ot;xt[T]=be*O,xt[S]=Bt*L,xt[y]=Q,_.push(xt.x,xt.y,xt.z),xt[T]=0,xt[S]=0,xt[y]=F>0?1:-1,v.push(xt.x,xt.y,xt.z),m.push(ae/P),m.push(1-St/G),st+=1}}for(let St=0;St<G;St++)for(let Bt=0;Bt<P;Bt++){const ae=x+Bt+ut*St,be=x+Bt+ut*(St+1),D=x+(Bt+1)+ut*(St+1),Z=x+(Bt+1)+ut*St;p.push(ae,be,Z),p.push(be,D,Z),J+=6}d.addGroup(M,J,R),M+=J,x+=st}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ro(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function no(o){const e={};for(const a in o){e[a]={};for(const s in o[a]){const c=o[a][s];c&&(c.isColor||c.isMatrix3||c.isMatrix4||c.isVector2||c.isVector3||c.isVector4||c.isTexture||c.isQuaternion)?c.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[a][s]=null):e[a][s]=c.clone():Array.isArray(c)?e[a][s]=c.slice():e[a][s]=c}}return e}function kn(o){const e={};for(let a=0;a<o.length;a++){const s=no(o[a]);for(const c in s)e[c]=s[c]}return e}function lb(o){const e=[];for(let a=0;a<o.length;a++)e.push(o[a].clone());return e}function Px(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:De.workingColorSpace}const cb={clone:no,merge:kn};var ub=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ur extends ao{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ub,this.fragmentShader=fb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=no(e.uniforms),this.uniformsGroups=lb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const a=super.toJSON(e);a.glslVersion=this.glslVersion,a.uniforms={};for(const c in this.uniforms){const h=this.uniforms[c].value;h&&h.isTexture?a.uniforms[c]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?a.uniforms[c]={type:"c",value:h.getHex()}:h&&h.isVector2?a.uniforms[c]={type:"v2",value:h.toArray()}:h&&h.isVector3?a.uniforms[c]={type:"v3",value:h.toArray()}:h&&h.isVector4?a.uniforms[c]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?a.uniforms[c]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?a.uniforms[c]={type:"m4",value:h.toArray()}:a.uniforms[c]={value:h}}Object.keys(this.defines).length>0&&(a.defines=this.defines),a.vertexShader=this.vertexShader,a.fragmentShader=this.fragmentShader,a.lights=this.lights,a.clipping=this.clipping;const s={};for(const c in this.extensions)this.extensions[c]===!0&&(s[c]=!0);return Object.keys(s).length>0&&(a.extensions=s),a}}class zx extends Ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tn,this.projectionMatrix=new tn,this.projectionMatrixInverse=new tn,this.coordinateSystem=ba}copy(e,a){return super.copy(e,a),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,a){super.updateWorldMatrix(e,a),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const rr=new nt,Rv=new Le,Cv=new Le;class ci extends zx{constructor(e=50,a=1,s=.1,c=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=c,this.focus=10,this.aspect=a,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,a){return super.copy(e,a),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const a=.5*this.getFilmHeight()/e;this.fov=bp*2*Math.atan(a),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ld*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bp*2*Math.atan(Math.tan(ld*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,a,s){rr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(rr.x,rr.y).multiplyScalar(-e/rr.z),rr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(rr.x,rr.y).multiplyScalar(-e/rr.z)}getViewSize(e,a){return this.getViewBounds(e,Rv,Cv),a.subVectors(Cv,Rv)}setViewOffset(e,a,s,c,f,h){this.aspect=e/a,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=c,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let a=e*Math.tan(ld*.5*this.fov)/this.zoom,s=2*a,c=this.aspect*s,f=-.5*c;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,_=h.fullHeight;f+=h.offsetX*c/p,a-=h.offsetY*s/_,c*=h.width/p,s*=h.height/_}const d=this.filmOffset;d!==0&&(f+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+c,a,a-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const a=super.toJSON(e);return a.object.fov=this.fov,a.object.zoom=this.zoom,a.object.near=this.near,a.object.far=this.far,a.object.focus=this.focus,a.object.aspect=this.aspect,this.view!==null&&(a.object.view=Object.assign({},this.view)),a.object.filmGauge=this.filmGauge,a.object.filmOffset=this.filmOffset,a}}const qs=-90,Ys=1;class hb extends Ln{constructor(e,a,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const c=new ci(qs,Ys,e,a);c.layers=this.layers,this.add(c);const f=new ci(qs,Ys,e,a);f.layers=this.layers,this.add(f);const h=new ci(qs,Ys,e,a);h.layers=this.layers,this.add(h);const d=new ci(qs,Ys,e,a);d.layers=this.layers,this.add(d);const p=new ci(qs,Ys,e,a);p.layers=this.layers,this.add(p);const _=new ci(qs,Ys,e,a);_.layers=this.layers,this.add(_)}updateCoordinateSystem(){const e=this.coordinateSystem,a=this.children.concat(),[s,c,f,h,d,p]=a;for(const _ of a)this.remove(_);if(e===ba)s.up.set(0,1,0),s.lookAt(1,0,0),c.up.set(0,1,0),c.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===vu)s.up.set(0,-1,0),s.lookAt(-1,0,0),c.up.set(0,-1,0),c.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const _ of a)this.add(_),_.updateMatrixWorld()}update(e,a){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:c}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,p,_,v]=this.children,m=e.getRenderTarget(),x=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const T=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,c),e.render(a,f),e.setRenderTarget(s,1,c),e.render(a,h),e.setRenderTarget(s,2,c),e.render(a,d),e.setRenderTarget(s,3,c),e.render(a,p),e.setRenderTarget(s,4,c),e.render(a,_),s.texture.generateMipmaps=T,e.setRenderTarget(s,5,c),e.render(a,v),e.setRenderTarget(m,x,M),e.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class Ix extends Qn{constructor(e=[],a=$s,s,c,f,h,d,p,_,v){super(e,a,s,c,f,h,d,p,_,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class db extends Wr{constructor(e=1,a={}){super(e,e,a),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},c=[s,s,s,s,s,s];this.texture=new Ix(c,a.mapping,a.wrapS,a.wrapT,a.magFilter,a.minFilter,a.format,a.type,a.anisotropy,a.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=a.generateMipmaps!==void 0?a.generateMipmaps:!1,this.texture.minFilter=a.minFilter!==void 0?a.minFilter:Wi}fromEquirectangularTexture(e,a){this.texture.type=a.type,this.texture.colorSpace=a.colorSpace,this.texture.generateMipmaps=a.generateMipmaps,this.texture.minFilter=a.minFilter,this.texture.magFilter=a.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},c=new ro(5,5,5),f=new ur({name:"CubemapFromEquirect",uniforms:no(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Kn,blending:or});f.uniforms.tEquirect.value=a;const h=new Li(c,f),d=a.minFilter;return a.minFilter===qr&&(a.minFilter=Wi),new hb(1,10,this).update(e,h),a.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,a=!0,s=!0,c=!0){const f=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(a,s,c);e.setRenderTarget(f)}}class ol extends Ln{constructor(){super(),this.isGroup=!0,this.type="Group"}}const pb={type:"move"};class wd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ol,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ol,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new nt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new nt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ol,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new nt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new nt),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const a=this._hand;if(a)for(const s of e.hand.values())this._getHandJoint(a,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,a,s){let c=null,f=null,h=null;const d=this._targetRay,p=this._grip,_=this._hand;if(e&&a.session.visibilityState!=="visible-blurred"){if(_&&e.hand){h=!0;for(const T of e.hand.values()){const S=a.getJointPose(T,s),y=this._getHandJoint(_,T);S!==null&&(y.matrix.fromArray(S.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=S.radius),y.visible=S!==null}const v=_.joints["index-finger-tip"],m=_.joints["thumb-tip"],x=v.position.distanceTo(m.position),M=.02,E=.005;_.inputState.pinching&&x>M+E?(_.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!_.inputState.pinching&&x<=M-E&&(_.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(f=a.getPose(e.gripSpace,s),f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,f.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(f.linearVelocity)):p.hasLinearVelocity=!1,f.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(f.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(c=a.getPose(e.targetRaySpace,s),c===null&&f!==null&&(c=f),c!==null&&(d.matrix.fromArray(c.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,c.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(c.linearVelocity)):d.hasLinearVelocity=!1,c.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(c.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(pb)))}return d!==null&&(d.visible=c!==null),p!==null&&(p.visible=f!==null),_!==null&&(_.visible=h!==null),this}_getHandJoint(e,a){if(e.joints[a.jointName]===void 0){const s=new ol;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[a.jointName]=s,e.add(s)}return e.joints[a.jointName]}}class Bx extends Ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qi,this.environmentIntensity=1,this.environmentRotation=new Qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,a){return super.copy(e,a),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const a=super.toJSON(e);return this.fog!==null&&(a.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(a.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(a.object.backgroundIntensity=this.backgroundIntensity),a.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(a.object.environmentIntensity=this.environmentIntensity),a.object.environmentRotation=this.environmentRotation.toArray(),a}}const Nd=new nt,mb=new nt,gb=new he;class Gr{constructor(e=new nt(1,0,0),a=0){this.isPlane=!0,this.normal=e,this.constant=a}set(e,a){return this.normal.copy(e),this.constant=a,this}setComponents(e,a,s,c){return this.normal.set(e,a,s),this.constant=c,this}setFromNormalAndCoplanarPoint(e,a){return this.normal.copy(e),this.constant=-a.dot(this.normal),this}setFromCoplanarPoints(e,a,s){const c=Nd.subVectors(s,a).cross(mb.subVectors(e,a)).normalize();return this.setFromNormalAndCoplanarPoint(c,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,a){return a.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,a){const s=e.delta(Nd),c=this.normal.dot(s);if(c===0)return this.distanceToPoint(e.start)===0?a.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/c;return f<0||f>1?null:a.copy(e.start).addScaledVector(s,f)}intersectsLine(e){const a=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return a<0&&s>0||s<0&&a>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,a){const s=a||gb.getNormalMatrix(e),c=this.coplanarPoint(Nd).applyMatrix4(e),f=this.normal.applyMatrix3(s).normalize();return this.constant=-c.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Br=new Eu,au=new nt;class zp{constructor(e=new Gr,a=new Gr,s=new Gr,c=new Gr,f=new Gr,h=new Gr){this.planes=[e,a,s,c,f,h]}set(e,a,s,c,f,h){const d=this.planes;return d[0].copy(e),d[1].copy(a),d[2].copy(s),d[3].copy(c),d[4].copy(f),d[5].copy(h),this}copy(e){const a=this.planes;for(let s=0;s<6;s++)a[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,a=ba){const s=this.planes,c=e.elements,f=c[0],h=c[1],d=c[2],p=c[3],_=c[4],v=c[5],m=c[6],x=c[7],M=c[8],E=c[9],T=c[10],S=c[11],y=c[12],O=c[13],L=c[14],A=c[15];if(s[0].setComponents(p-f,x-_,S-M,A-y).normalize(),s[1].setComponents(p+f,x+_,S+M,A+y).normalize(),s[2].setComponents(p+h,x+v,S+E,A+O).normalize(),s[3].setComponents(p-h,x-v,S-E,A-O).normalize(),s[4].setComponents(p-d,x-m,S-T,A-L).normalize(),a===ba)s[5].setComponents(p+d,x+m,S+T,A+L).normalize();else if(a===vu)s[5].setComponents(d,m,T,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+a);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Br.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const a=e.geometry;a.boundingSphere===null&&a.computeBoundingSphere(),Br.copy(a.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Br)}intersectsSprite(e){return Br.center.set(0,0,0),Br.radius=.7071067811865476,Br.applyMatrix4(e.matrixWorld),this.intersectsSphere(Br)}intersectsSphere(e){const a=this.planes,s=e.center,c=-e.radius;for(let f=0;f<6;f++)if(a[f].distanceToPoint(s)<c)return!1;return!0}intersectsBox(e){const a=this.planes;for(let s=0;s<6;s++){const c=a[s];if(au.x=c.normal.x>0?e.max.x:e.min.x,au.y=c.normal.y>0?e.max.y:e.min.y,au.z=c.normal.z>0?e.max.z:e.min.z,c.distanceToPoint(au)<0)return!1}return!0}containsPoint(e){const a=this.planes;for(let s=0;s<6;s++)if(a[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Fx extends ao{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const yu=new nt,Su=new nt,wv=new tn,sl=new wx,ru=new Eu,Dd=new nt,Nv=new nt;class _b extends Ln{constructor(e=new Si,a=new Fx){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,a){return super.copy(e,a),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const a=e.attributes.position,s=[0];for(let c=1,f=a.count;c<f;c++)yu.fromBufferAttribute(a,c-1),Su.fromBufferAttribute(a,c),s[c]=s[c-1],s[c]+=yu.distanceTo(Su);e.setAttribute("lineDistance",new hn(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,a){const s=this.geometry,c=this.matrixWorld,f=e.params.Line.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),ru.copy(s.boundingSphere),ru.applyMatrix4(c),ru.radius+=f,e.ray.intersectsSphere(ru)===!1)return;wv.copy(c).invert(),sl.copy(e.ray).applyMatrix4(wv);const d=f/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,_=this.isLineSegments?2:1,v=s.index,x=s.attributes.position;if(v!==null){const M=Math.max(0,h.start),E=Math.min(v.count,h.start+h.count);for(let T=M,S=E-1;T<S;T+=_){const y=v.getX(T),O=v.getX(T+1),L=su(this,e,sl,p,y,O,T);L&&a.push(L)}if(this.isLineLoop){const T=v.getX(E-1),S=v.getX(M),y=su(this,e,sl,p,T,S,E-1);y&&a.push(y)}}else{const M=Math.max(0,h.start),E=Math.min(x.count,h.start+h.count);for(let T=M,S=E-1;T<S;T+=_){const y=su(this,e,sl,p,T,T+1,T);y&&a.push(y)}if(this.isLineLoop){const T=su(this,e,sl,p,E-1,M,E-1);T&&a.push(T)}}}updateMorphTargets(){const a=this.geometry.morphAttributes,s=Object.keys(a);if(s.length>0){const c=a[s[0]];if(c!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=c.length;f<h;f++){const d=c[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}}function su(o,e,a,s,c,f,h){const d=o.geometry.attributes.position;if(yu.fromBufferAttribute(d,c),Su.fromBufferAttribute(d,f),a.distanceSqToSegment(yu,Su,Dd,Nv)>s)return;Dd.applyMatrix4(o.matrixWorld);const _=e.ray.origin.distanceTo(Dd);if(!(_<e.near||_>e.far))return{distance:_,point:Nv.clone().applyMatrix4(o.matrixWorld),index:h,face:null,faceIndex:null,barycoord:null,object:o}}const Dv=new nt,Uv=new nt;class vb extends _b{constructor(e,a){super(e,a),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const a=e.attributes.position,s=[];for(let c=0,f=a.count;c<f;c+=2)Dv.fromBufferAttribute(a,c),Uv.fromBufferAttribute(a,c+1),s[c]=c===0?0:s[c-1],s[c+1]=s[c]+Dv.distanceTo(Uv);e.setAttribute("lineDistance",new hn(s,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Hx extends Qn{constructor(e,a,s=Yr,c,f,h,d=Oi,p=Oi,_,v=fl){if(v!==fl&&v!==hl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,c,f,h,d,p,v,s,_),this.isDepthTexture=!0,this.image={width:e,height:a},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Pp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const a=super.toJSON(e);return this.compareFunction!==null&&(a.compareFunction=this.compareFunction),a}}class bu extends Si{constructor(e=1,a=1,s=1,c=32,f=1,h=!1,d=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:a,height:s,radialSegments:c,heightSegments:f,openEnded:h,thetaStart:d,thetaLength:p};const _=this;c=Math.floor(c),f=Math.floor(f);const v=[],m=[],x=[],M=[];let E=0;const T=[],S=s/2;let y=0;O(),h===!1&&(e>0&&L(!0),a>0&&L(!1)),this.setIndex(v),this.setAttribute("position",new hn(m,3)),this.setAttribute("normal",new hn(x,3)),this.setAttribute("uv",new hn(M,2));function O(){const A=new nt,X=new nt;let F=0;const P=(a-e)/s;for(let G=0;G<=f;G++){const R=[],w=G/f,B=w*(a-e)+e;for(let ot=0;ot<=c;ot++){const rt=ot/c,Q=rt*p+d,ut=Math.sin(Q),j=Math.cos(Q);X.x=B*ut,X.y=-w*s+S,X.z=B*j,m.push(X.x,X.y,X.z),A.set(ut,P,j).normalize(),x.push(A.x,A.y,A.z),M.push(rt,1-w),R.push(E++)}T.push(R)}for(let G=0;G<c;G++)for(let R=0;R<f;R++){const w=T[R][G],B=T[R+1][G],ot=T[R+1][G+1],rt=T[R][G+1];(e>0||R!==0)&&(v.push(w,B,rt),F+=3),(a>0||R!==f-1)&&(v.push(B,ot,rt),F+=3)}_.addGroup(y,F,0),y+=F}function L(A){const X=E,F=new Le,P=new nt;let G=0;const R=A===!0?e:a,w=A===!0?1:-1;for(let ot=1;ot<=c;ot++)m.push(0,S*w,0),x.push(0,w,0),M.push(.5,.5),E++;const B=E;for(let ot=0;ot<=c;ot++){const Q=ot/c*p+d,ut=Math.cos(Q),j=Math.sin(Q);P.x=R*j,P.y=S*w,P.z=R*ut,m.push(P.x,P.y,P.z),x.push(0,w,0),F.x=ut*.5+.5,F.y=j*.5*w+.5,M.push(F.x,F.y),E++}for(let ot=0;ot<c;ot++){const rt=X+ot,Q=B+ot;A===!0?v.push(Q,Q+1,rt):v.push(Q+1,Q,rt),G+=3}_.addGroup(y,G,A===!0?1:2),y+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bu(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ip extends bu{constructor(e=1,a=1,s=32,c=1,f=!1,h=0,d=Math.PI*2){super(0,e,a,s,c,f,h,d),this.type="ConeGeometry",this.parameters={radius:e,height:a,radialSegments:s,heightSegments:c,openEnded:f,thetaStart:h,thetaLength:d}}static fromJSON(e){return new Ip(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Tu extends Si{constructor(e=1,a=1,s=1,c=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:a,widthSegments:s,heightSegments:c};const f=e/2,h=a/2,d=Math.floor(s),p=Math.floor(c),_=d+1,v=p+1,m=e/d,x=a/p,M=[],E=[],T=[],S=[];for(let y=0;y<v;y++){const O=y*x-h;for(let L=0;L<_;L++){const A=L*m-f;E.push(A,-O,0),T.push(0,0,1),S.push(L/d),S.push(1-y/p)}}for(let y=0;y<p;y++)for(let O=0;O<d;O++){const L=O+_*y,A=O+_*(y+1),X=O+1+_*(y+1),F=O+1+_*y;M.push(L,A,F),M.push(A,X,F)}this.setIndex(M),this.setAttribute("position",new hn(E,3)),this.setAttribute("normal",new hn(T,3)),this.setAttribute("uv",new hn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tu(e.width,e.height,e.widthSegments,e.heightSegments)}}class Au extends Si{constructor(e=1,a=32,s=16,c=0,f=Math.PI*2,h=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:a,heightSegments:s,phiStart:c,phiLength:f,thetaStart:h,thetaLength:d},a=Math.max(3,Math.floor(a)),s=Math.max(2,Math.floor(s));const p=Math.min(h+d,Math.PI);let _=0;const v=[],m=new nt,x=new nt,M=[],E=[],T=[],S=[];for(let y=0;y<=s;y++){const O=[],L=y/s;let A=0;y===0&&h===0?A=.5/a:y===s&&p===Math.PI&&(A=-.5/a);for(let X=0;X<=a;X++){const F=X/a;m.x=-e*Math.cos(c+F*f)*Math.sin(h+L*d),m.y=e*Math.cos(h+L*d),m.z=e*Math.sin(c+F*f)*Math.sin(h+L*d),E.push(m.x,m.y,m.z),x.copy(m).normalize(),T.push(x.x,x.y,x.z),S.push(F+A,1-L),O.push(_++)}v.push(O)}for(let y=0;y<s;y++)for(let O=0;O<a;O++){const L=v[y][O+1],A=v[y][O],X=v[y+1][O],F=v[y+1][O+1];(y!==0||h>0)&&M.push(L,A,F),(y!==s-1||p<Math.PI)&&M.push(A,X,F)}this.setIndex(M),this.setAttribute("position",new hn(E,3)),this.setAttribute("normal",new hn(T,3)),this.setAttribute("uv",new hn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Au(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Bp extends Si{constructor(e=1,a=.4,s=12,c=48,f=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:a,radialSegments:s,tubularSegments:c,arc:f},s=Math.floor(s),c=Math.floor(c);const h=[],d=[],p=[],_=[],v=new nt,m=new nt,x=new nt;for(let M=0;M<=s;M++)for(let E=0;E<=c;E++){const T=E/c*f,S=M/s*Math.PI*2;m.x=(e+a*Math.cos(S))*Math.cos(T),m.y=(e+a*Math.cos(S))*Math.sin(T),m.z=a*Math.sin(S),d.push(m.x,m.y,m.z),v.x=e*Math.cos(T),v.y=e*Math.sin(T),x.subVectors(m,v).normalize(),p.push(x.x,x.y,x.z),_.push(E/c),_.push(M/s)}for(let M=1;M<=s;M++)for(let E=1;E<=c;E++){const T=(c+1)*M+E-1,S=(c+1)*(M-1)+E-1,y=(c+1)*(M-1)+E,O=(c+1)*M+E;h.push(T,S,O),h.push(S,y,O)}this.setIndex(h),this.setAttribute("position",new hn(d,3)),this.setAttribute("normal",new hn(p,3)),this.setAttribute("uv",new hn(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bp(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Gx extends ao{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tx,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class xb extends ao{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=N1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class yb extends ao{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Vx extends Ln{constructor(e,a=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(e),this.intensity=a}dispose(){}copy(e,a){return super.copy(e,a),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const a=super.toJSON(e);return a.object.color=this.color.getHex(),a.object.intensity=this.intensity,this.groundColor!==void 0&&(a.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(a.object.distance=this.distance),this.angle!==void 0&&(a.object.angle=this.angle),this.decay!==void 0&&(a.object.decay=this.decay),this.penumbra!==void 0&&(a.object.penumbra=this.penumbra),this.shadow!==void 0&&(a.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(a.object.target=this.target.uuid),a}}const Ud=new tn,Lv=new nt,Ov=new nt;class Sb{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.mapType=Ki,this.map=null,this.mapPass=null,this.matrix=new tn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zp,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new an(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const a=this.camera,s=this.matrix;Lv.setFromMatrixPosition(e.matrixWorld),a.position.copy(Lv),Ov.setFromMatrixPosition(e.target.matrixWorld),a.lookAt(Ov),a.updateMatrixWorld(),Ud.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ud),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(Ud)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class kx extends zx{constructor(e=-1,a=1,s=1,c=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=a,this.top=s,this.bottom=c,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(e,a){return super.copy(e,a),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,a,s,c,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=c,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),a=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,c=(this.top+this.bottom)/2;let f=s-e,h=s+e,d=c+a,p=c-a;if(this.view!==null&&this.view.enabled){const _=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=_*this.view.offsetX,h=f+_*this.view.width,d-=v*this.view.offsetY,p=d-v*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const a=super.toJSON(e);return a.object.zoom=this.zoom,a.object.left=this.left,a.object.right=this.right,a.object.top=this.top,a.object.bottom=this.bottom,a.object.near=this.near,a.object.far=this.far,this.view!==null&&(a.object.view=Object.assign({},this.view)),a}}class Mb extends Sb{constructor(){super(new kx(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Xx extends Vx{constructor(e,a){super(e,a),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.target=new Ln,this.shadow=new Mb}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class jx extends Vx{constructor(e,a){super(e,a),this.isAmbientLight=!0,this.type="AmbientLight"}}class Eb extends ci{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class qx extends vb{constructor(e=10,a=10,s=4473924,c=8947848){s=new Ee(s),c=new Ee(c);const f=a/2,h=e/a,d=e/2,p=[],_=[];for(let x=0,M=0,E=-d;x<=a;x++,E+=h){p.push(-d,0,E,d,0,E),p.push(E,0,-d,E,0,d);const T=x===f?s:c;T.toArray(_,M),M+=3,T.toArray(_,M),M+=3,T.toArray(_,M),M+=3,T.toArray(_,M),M+=3}const v=new Si;v.setAttribute("position",new hn(p,3)),v.setAttribute("color",new hn(_,3));const m=new Fx({vertexColors:!0,toneMapped:!1});super(v,m),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}function Pv(o,e,a,s){const c=bb(s);switch(a){case yx:return o*e;case Mx:return o*e/c.components*c.byteLength;case Up:return o*e/c.components*c.byteLength;case Ex:return o*e*2/c.components*c.byteLength;case Lp:return o*e*2/c.components*c.byteLength;case Sx:return o*e*3/c.components*c.byteLength;case Ui:return o*e*4/c.components*c.byteLength;case Op:return o*e*4/c.components*c.byteLength;case uu:case fu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case hu:case du:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case $d:case ep:return Math.max(o,16)*Math.max(e,8)/4;case Jd:case tp:return Math.max(o,8)*Math.max(e,8)/2;case np:case ip:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case ap:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case rp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case sp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case op:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case lp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case cp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case up:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case fp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case hp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case dp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case pp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case mp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case gp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case _p:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case vp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case pu:case xp:case yp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case bx:case Sp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Mp:case Ep:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${a} format.`)}function bb(o){switch(o){case Ki:case _x:return{byteLength:1,components:1};case cl:case vx:case pl:return{byteLength:2,components:1};case Np:case Dp:return{byteLength:2,components:4};case Yr:case wp:case Ea:return{byteLength:4,components:1};case xx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Cp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Cp);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Yx(){let o=null,e=!1,a=null,s=null;function c(f,h){a(f,h),s=o.requestAnimationFrame(c)}return{start:function(){e!==!0&&a!==null&&(s=o.requestAnimationFrame(c),e=!0)},stop:function(){o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(f){a=f},setContext:function(f){o=f}}}function Tb(o){const e=new WeakMap;function a(d,p){const _=d.array,v=d.usage,m=_.byteLength,x=o.createBuffer();o.bindBuffer(p,x),o.bufferData(p,_,v),d.onUploadCallback();let M;if(_ instanceof Float32Array)M=o.FLOAT;else if(_ instanceof Uint16Array)d.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(_ instanceof Int16Array)M=o.SHORT;else if(_ instanceof Uint32Array)M=o.UNSIGNED_INT;else if(_ instanceof Int32Array)M=o.INT;else if(_ instanceof Int8Array)M=o.BYTE;else if(_ instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(_ instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+_);return{buffer:x,type:M,bytesPerElement:_.BYTES_PER_ELEMENT,version:d.version,size:m}}function s(d,p,_){const v=p.array,m=p.updateRanges;if(o.bindBuffer(_,d),m.length===0)o.bufferSubData(_,0,v);else{m.sort((M,E)=>M.start-E.start);let x=0;for(let M=1;M<m.length;M++){const E=m[x],T=m[M];T.start<=E.start+E.count+1?E.count=Math.max(E.count,T.start+T.count-E.start):(++x,m[x]=T)}m.length=x+1;for(let M=0,E=m.length;M<E;M++){const T=m[M];o.bufferSubData(_,T.start*v.BYTES_PER_ELEMENT,v,T.start,T.count)}p.clearUpdateRanges()}p.onUploadCallback()}function c(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=e.get(d);p&&(o.deleteBuffer(p.buffer),e.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=e.get(d);(!v||v.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const _=e.get(d);if(_===void 0)e.set(d,a(d,p));else if(_.version<d.version){if(_.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(_.buffer,d,p),_.version=d.version}}return{get:c,remove:f,update:h}}var Ab=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rb=`#ifdef USE_ALPHAHASH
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
#endif`,Cb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Db=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ub=`#ifdef USE_AOMAP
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
#endif`,Lb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ob=`#ifdef USE_BATCHING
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
#endif`,Pb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ib=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fb=`#ifdef USE_IRIDESCENCE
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
#endif`,Hb=`#ifdef USE_BUMPMAP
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
#endif`,Gb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Yb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wb=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Zb=`#define PI 3.141592653589793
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
} // validated`,Kb=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Qb=`vec3 transformedNormal = objectNormal;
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
#endif`,Jb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$b=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,eT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nT="gl_FragColor = linearToOutputTexel( gl_FragColor );",iT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,aT=`#ifdef USE_ENVMAP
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
#endif`,rT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sT=`#ifdef USE_ENVMAP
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
#endif`,oT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lT=`#ifdef USE_ENVMAP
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
#endif`,cT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,uT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dT=`#ifdef USE_GRADIENTMAP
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
}`,pT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_T=`uniform bool receiveShadow;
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
#endif`,vT=`#ifdef USE_ENVMAP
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
#endif`,xT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ST=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,MT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ET=`PhysicalMaterial material;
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
#endif`,bT=`struct PhysicalMaterial {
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
}`,TT=`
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
#endif`,AT=`#if defined( RE_IndirectDiffuse )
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
#endif`,RT=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,CT=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wT=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,NT=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,DT=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,UT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,LT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,OT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,PT=`#if defined( USE_POINTS_UV )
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
#endif`,zT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,IT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,BT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,FT=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,HT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,GT=`#ifdef USE_MORPHTARGETS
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
#endif`,VT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,XT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,YT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,WT=`#ifdef USE_NORMALMAP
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
#endif`,ZT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,KT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,QT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,JT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$T=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,eA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,iA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,aA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,oA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,uA=`float getShadowMask() {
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
}`,fA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hA=`#ifdef USE_SKINNING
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
#endif`,dA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pA=`#ifdef USE_SKINNING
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
#endif`,mA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_A=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xA=`#ifdef USE_TRANSMISSION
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
#endif`,yA=`#ifdef USE_TRANSMISSION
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
#endif`,SA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,MA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,EA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const TA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,AA=`uniform sampler2D t2D;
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
}`,RA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,CA=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,NA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,DA=`#include <common>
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
}`,UA=`#if DEPTH_PACKING == 3200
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
}`,LA=`#define DISTANCE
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
}`,OA=`#define DISTANCE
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
}`,PA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,IA=`uniform float scale;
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
}`,BA=`uniform vec3 diffuse;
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
}`,FA=`#include <common>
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
}`,HA=`uniform vec3 diffuse;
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
}`,GA=`#define LAMBERT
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
}`,VA=`#define LAMBERT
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
}`,kA=`#define MATCAP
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
}`,XA=`#define MATCAP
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
}`,jA=`#define NORMAL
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
}`,qA=`#define NORMAL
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
}`,YA=`#define PHONG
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
}`,WA=`#define PHONG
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
}`,ZA=`#define STANDARD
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
}`,KA=`#define STANDARD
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
}`,QA=`#define TOON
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
}`,JA=`#define TOON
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
}`,$A=`uniform float size;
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
}`,t2=`uniform vec3 diffuse;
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
}`,e2=`#include <common>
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
}`,n2=`uniform vec3 color;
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
}`,i2=`uniform float rotation;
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
}`,a2=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:Ab,alphahash_pars_fragment:Rb,alphamap_fragment:Cb,alphamap_pars_fragment:wb,alphatest_fragment:Nb,alphatest_pars_fragment:Db,aomap_fragment:Ub,aomap_pars_fragment:Lb,batching_pars_vertex:Ob,batching_vertex:Pb,begin_vertex:zb,beginnormal_vertex:Ib,bsdfs:Bb,iridescence_fragment:Fb,bumpmap_pars_fragment:Hb,clipping_planes_fragment:Gb,clipping_planes_pars_fragment:Vb,clipping_planes_pars_vertex:kb,clipping_planes_vertex:Xb,color_fragment:jb,color_pars_fragment:qb,color_pars_vertex:Yb,color_vertex:Wb,common:Zb,cube_uv_reflection_fragment:Kb,defaultnormal_vertex:Qb,displacementmap_pars_vertex:Jb,displacementmap_vertex:$b,emissivemap_fragment:tT,emissivemap_pars_fragment:eT,colorspace_fragment:nT,colorspace_pars_fragment:iT,envmap_fragment:aT,envmap_common_pars_fragment:rT,envmap_pars_fragment:sT,envmap_pars_vertex:oT,envmap_physical_pars_fragment:vT,envmap_vertex:lT,fog_vertex:cT,fog_pars_vertex:uT,fog_fragment:fT,fog_pars_fragment:hT,gradientmap_pars_fragment:dT,lightmap_pars_fragment:pT,lights_lambert_fragment:mT,lights_lambert_pars_fragment:gT,lights_pars_begin:_T,lights_toon_fragment:xT,lights_toon_pars_fragment:yT,lights_phong_fragment:ST,lights_phong_pars_fragment:MT,lights_physical_fragment:ET,lights_physical_pars_fragment:bT,lights_fragment_begin:TT,lights_fragment_maps:AT,lights_fragment_end:RT,logdepthbuf_fragment:CT,logdepthbuf_pars_fragment:wT,logdepthbuf_pars_vertex:NT,logdepthbuf_vertex:DT,map_fragment:UT,map_pars_fragment:LT,map_particle_fragment:OT,map_particle_pars_fragment:PT,metalnessmap_fragment:zT,metalnessmap_pars_fragment:IT,morphinstance_vertex:BT,morphcolor_vertex:FT,morphnormal_vertex:HT,morphtarget_pars_vertex:GT,morphtarget_vertex:VT,normal_fragment_begin:kT,normal_fragment_maps:XT,normal_pars_fragment:jT,normal_pars_vertex:qT,normal_vertex:YT,normalmap_pars_fragment:WT,clearcoat_normal_fragment_begin:ZT,clearcoat_normal_fragment_maps:KT,clearcoat_pars_fragment:QT,iridescence_pars_fragment:JT,opaque_fragment:$T,packing:tA,premultiplied_alpha_fragment:eA,project_vertex:nA,dithering_fragment:iA,dithering_pars_fragment:aA,roughnessmap_fragment:rA,roughnessmap_pars_fragment:sA,shadowmap_pars_fragment:oA,shadowmap_pars_vertex:lA,shadowmap_vertex:cA,shadowmask_pars_fragment:uA,skinbase_vertex:fA,skinning_pars_vertex:hA,skinning_vertex:dA,skinnormal_vertex:pA,specularmap_fragment:mA,specularmap_pars_fragment:gA,tonemapping_fragment:_A,tonemapping_pars_fragment:vA,transmission_fragment:xA,transmission_pars_fragment:yA,uv_pars_fragment:SA,uv_pars_vertex:MA,uv_vertex:EA,worldpos_vertex:bA,background_vert:TA,background_frag:AA,backgroundCube_vert:RA,backgroundCube_frag:CA,cube_vert:wA,cube_frag:NA,depth_vert:DA,depth_frag:UA,distanceRGBA_vert:LA,distanceRGBA_frag:OA,equirect_vert:PA,equirect_frag:zA,linedashed_vert:IA,linedashed_frag:BA,meshbasic_vert:FA,meshbasic_frag:HA,meshlambert_vert:GA,meshlambert_frag:VA,meshmatcap_vert:kA,meshmatcap_frag:XA,meshnormal_vert:jA,meshnormal_frag:qA,meshphong_vert:YA,meshphong_frag:WA,meshphysical_vert:ZA,meshphysical_frag:KA,meshtoon_vert:QA,meshtoon_frag:JA,points_vert:$A,points_frag:t2,shadow_vert:e2,shadow_frag:n2,sprite_vert:i2,sprite_frag:a2},Ut={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},Yi={basic:{uniforms:kn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:kn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Ee(0)}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:kn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:kn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:kn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new Ee(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:kn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:kn([Ut.points,Ut.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:kn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:kn([Ut.common,Ut.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:kn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:kn([Ut.sprite,Ut.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distanceRGBA:{uniforms:kn([Ut.common,Ut.displacementmap,{referencePosition:{value:new nt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distanceRGBA_vert,fragmentShader:de.distanceRGBA_frag},shadow:{uniforms:kn([Ut.lights,Ut.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Yi.physical={uniforms:kn([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};const ou={r:0,b:0,g:0},Fr=new Qi,r2=new tn;function s2(o,e,a,s,c,f,h){const d=new Ee(0);let p=f===!0?0:1,_,v,m=null,x=0,M=null;function E(L){let A=L.isScene===!0?L.background:null;return A&&A.isTexture&&(A=(L.backgroundBlurriness>0?a:e).get(A)),A}function T(L){let A=!1;const X=E(L);X===null?y(d,p):X&&X.isColor&&(y(X,1),A=!0);const F=o.xr.getEnvironmentBlendMode();F==="additive"?s.buffers.color.setClear(0,0,0,1,h):F==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(o.autoClear||A)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function S(L,A){const X=E(A);X&&(X.isCubeTexture||X.mapping===Mu)?(v===void 0&&(v=new Li(new ro(1,1,1),new ur({name:"BackgroundCubeMaterial",uniforms:no(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(F,P,G){this.matrixWorld.copyPosition(G.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),c.update(v)),Fr.copy(A.backgroundRotation),Fr.x*=-1,Fr.y*=-1,Fr.z*=-1,X.isCubeTexture&&X.isRenderTargetTexture===!1&&(Fr.y*=-1,Fr.z*=-1),v.material.uniforms.envMap.value=X,v.material.uniforms.flipEnvMap.value=X.isCubeTexture&&X.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(r2.makeRotationFromEuler(Fr)),v.material.toneMapped=De.getTransfer(X.colorSpace)!==He,(m!==X||x!==X.version||M!==o.toneMapping)&&(v.material.needsUpdate=!0,m=X,x=X.version,M=o.toneMapping),v.layers.enableAll(),L.unshift(v,v.geometry,v.material,0,0,null)):X&&X.isTexture&&(_===void 0&&(_=new Li(new Tu(2,2),new ur({name:"BackgroundMaterial",uniforms:no(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:cr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),_.geometry.deleteAttribute("normal"),Object.defineProperty(_.material,"map",{get:function(){return this.uniforms.t2D.value}}),c.update(_)),_.material.uniforms.t2D.value=X,_.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,_.material.toneMapped=De.getTransfer(X.colorSpace)!==He,X.matrixAutoUpdate===!0&&X.updateMatrix(),_.material.uniforms.uvTransform.value.copy(X.matrix),(m!==X||x!==X.version||M!==o.toneMapping)&&(_.material.needsUpdate=!0,m=X,x=X.version,M=o.toneMapping),_.layers.enableAll(),L.unshift(_,_.geometry,_.material,0,0,null))}function y(L,A){L.getRGB(ou,Px(o)),s.buffers.color.setClear(ou.r,ou.g,ou.b,A,h)}function O(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0)}return{getClearColor:function(){return d},setClearColor:function(L,A=1){d.set(L),p=A,y(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(L){p=L,y(d,p)},render:T,addToRenderList:S,dispose:O}}function o2(o,e){const a=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},c=x(null);let f=c,h=!1;function d(w,B,ot,rt,Q){let ut=!1;const j=m(rt,ot,B);f!==j&&(f=j,_(f.object)),ut=M(w,rt,ot,Q),ut&&E(w,rt,ot,Q),Q!==null&&e.update(Q,o.ELEMENT_ARRAY_BUFFER),(ut||h)&&(h=!1,A(w,B,ot,rt),Q!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(Q).buffer))}function p(){return o.createVertexArray()}function _(w){return o.bindVertexArray(w)}function v(w){return o.deleteVertexArray(w)}function m(w,B,ot){const rt=ot.wireframe===!0;let Q=s[w.id];Q===void 0&&(Q={},s[w.id]=Q);let ut=Q[B.id];ut===void 0&&(ut={},Q[B.id]=ut);let j=ut[rt];return j===void 0&&(j=x(p()),ut[rt]=j),j}function x(w){const B=[],ot=[],rt=[];for(let Q=0;Q<a;Q++)B[Q]=0,ot[Q]=0,rt[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:ot,attributeDivisors:rt,object:w,attributes:{},index:null}}function M(w,B,ot,rt){const Q=f.attributes,ut=B.attributes;let j=0;const st=ot.getAttributes();for(const J in st)if(st[J].location>=0){const St=Q[J];let Bt=ut[J];if(Bt===void 0&&(J==="instanceMatrix"&&w.instanceMatrix&&(Bt=w.instanceMatrix),J==="instanceColor"&&w.instanceColor&&(Bt=w.instanceColor)),St===void 0||St.attribute!==Bt||Bt&&St.data!==Bt.data)return!0;j++}return f.attributesNum!==j||f.index!==rt}function E(w,B,ot,rt){const Q={},ut=B.attributes;let j=0;const st=ot.getAttributes();for(const J in st)if(st[J].location>=0){let St=ut[J];St===void 0&&(J==="instanceMatrix"&&w.instanceMatrix&&(St=w.instanceMatrix),J==="instanceColor"&&w.instanceColor&&(St=w.instanceColor));const Bt={};Bt.attribute=St,St&&St.data&&(Bt.data=St.data),Q[J]=Bt,j++}f.attributes=Q,f.attributesNum=j,f.index=rt}function T(){const w=f.newAttributes;for(let B=0,ot=w.length;B<ot;B++)w[B]=0}function S(w){y(w,0)}function y(w,B){const ot=f.newAttributes,rt=f.enabledAttributes,Q=f.attributeDivisors;ot[w]=1,rt[w]===0&&(o.enableVertexAttribArray(w),rt[w]=1),Q[w]!==B&&(o.vertexAttribDivisor(w,B),Q[w]=B)}function O(){const w=f.newAttributes,B=f.enabledAttributes;for(let ot=0,rt=B.length;ot<rt;ot++)B[ot]!==w[ot]&&(o.disableVertexAttribArray(ot),B[ot]=0)}function L(w,B,ot,rt,Q,ut,j){j===!0?o.vertexAttribIPointer(w,B,ot,Q,ut):o.vertexAttribPointer(w,B,ot,rt,Q,ut)}function A(w,B,ot,rt){T();const Q=rt.attributes,ut=ot.getAttributes(),j=B.defaultAttributeValues;for(const st in ut){const J=ut[st];if(J.location>=0){let xt=Q[st];if(xt===void 0&&(st==="instanceMatrix"&&w.instanceMatrix&&(xt=w.instanceMatrix),st==="instanceColor"&&w.instanceColor&&(xt=w.instanceColor)),xt!==void 0){const St=xt.normalized,Bt=xt.itemSize,ae=e.get(xt);if(ae===void 0)continue;const be=ae.buffer,D=ae.type,Z=ae.bytesPerElement,_t=D===o.INT||D===o.UNSIGNED_INT||xt.gpuType===wp;if(xt.isInterleavedBufferAttribute){const ht=xt.data,bt=ht.stride,kt=xt.offset;if(ht.isInstancedInterleavedBuffer){for(let Nt=0;Nt<J.locationSize;Nt++)y(J.location+Nt,ht.meshPerAttribute);w.isInstancedMesh!==!0&&rt._maxInstanceCount===void 0&&(rt._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Nt=0;Nt<J.locationSize;Nt++)S(J.location+Nt);o.bindBuffer(o.ARRAY_BUFFER,be);for(let Nt=0;Nt<J.locationSize;Nt++)L(J.location+Nt,Bt/J.locationSize,D,St,bt*Z,(kt+Bt/J.locationSize*Nt)*Z,_t)}else{if(xt.isInstancedBufferAttribute){for(let ht=0;ht<J.locationSize;ht++)y(J.location+ht,xt.meshPerAttribute);w.isInstancedMesh!==!0&&rt._maxInstanceCount===void 0&&(rt._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let ht=0;ht<J.locationSize;ht++)S(J.location+ht);o.bindBuffer(o.ARRAY_BUFFER,be);for(let ht=0;ht<J.locationSize;ht++)L(J.location+ht,Bt/J.locationSize,D,St,Bt*Z,Bt/J.locationSize*ht*Z,_t)}}else if(j!==void 0){const St=j[st];if(St!==void 0)switch(St.length){case 2:o.vertexAttrib2fv(J.location,St);break;case 3:o.vertexAttrib3fv(J.location,St);break;case 4:o.vertexAttrib4fv(J.location,St);break;default:o.vertexAttrib1fv(J.location,St)}}}}O()}function X(){G();for(const w in s){const B=s[w];for(const ot in B){const rt=B[ot];for(const Q in rt)v(rt[Q].object),delete rt[Q];delete B[ot]}delete s[w]}}function F(w){if(s[w.id]===void 0)return;const B=s[w.id];for(const ot in B){const rt=B[ot];for(const Q in rt)v(rt[Q].object),delete rt[Q];delete B[ot]}delete s[w.id]}function P(w){for(const B in s){const ot=s[B];if(ot[w.id]===void 0)continue;const rt=ot[w.id];for(const Q in rt)v(rt[Q].object),delete rt[Q];delete ot[w.id]}}function G(){R(),h=!0,f!==c&&(f=c,_(f.object))}function R(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:G,resetDefaultState:R,dispose:X,releaseStatesOfGeometry:F,releaseStatesOfProgram:P,initAttributes:T,enableAttribute:S,disableUnusedAttributes:O}}function l2(o,e,a){let s;function c(_){s=_}function f(_,v){o.drawArrays(s,_,v),a.update(v,s,1)}function h(_,v,m){m!==0&&(o.drawArraysInstanced(s,_,v,m),a.update(v,s,m))}function d(_,v,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,_,0,v,0,m);let M=0;for(let E=0;E<m;E++)M+=v[E];a.update(M,s,1)}function p(_,v,m,x){if(m===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let E=0;E<_.length;E++)h(_[E],v[E],x[E]);else{M.multiDrawArraysInstancedWEBGL(s,_,0,v,0,x,0,m);let E=0;for(let T=0;T<m;T++)E+=v[T]*x[T];a.update(E,s,1)}}this.setMode=c,this.render=f,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function c2(o,e,a,s){let c;function f(){if(c!==void 0)return c;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");c=o.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else c=0;return c}function h(P){return!(P!==Ui&&s.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(P){const G=P===pl&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Ki&&s.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Ea&&!G)}function p(P){if(P==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let _=a.precision!==void 0?a.precision:"highp";const v=p(_);v!==_&&(console.warn("THREE.WebGLRenderer:",_,"not supported, using",v,"instead."),_=v);const m=a.logarithmicDepthBuffer===!0,x=a.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_TEXTURE_SIZE),S=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),y=o.getParameter(o.MAX_VERTEX_ATTRIBS),O=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),L=o.getParameter(o.MAX_VARYING_VECTORS),A=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),X=E>0,F=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:_,logarithmicDepthBuffer:m,reverseDepthBuffer:x,maxTextures:M,maxVertexTextures:E,maxTextureSize:T,maxCubemapSize:S,maxAttributes:y,maxVertexUniforms:O,maxVaryings:L,maxFragmentUniforms:A,vertexTextures:X,maxSamples:F}}function u2(o){const e=this;let a=null,s=0,c=!1,f=!1;const h=new Gr,d=new he,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(m,x){const M=m.length!==0||x||s!==0||c;return c=x,s=m.length,M},this.beginShadows=function(){f=!0,v(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(m,x){a=v(m,x,0)},this.setState=function(m,x,M){const E=m.clippingPlanes,T=m.clipIntersection,S=m.clipShadows,y=o.get(m);if(!c||E===null||E.length===0||f&&!S)f?v(null):_();else{const O=f?0:s,L=O*4;let A=y.clippingState||null;p.value=A,A=v(E,x,L,M);for(let X=0;X!==L;++X)A[X]=a[X];y.clippingState=A,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=O}};function _(){p.value!==a&&(p.value=a,p.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function v(m,x,M,E){const T=m!==null?m.length:0;let S=null;if(T!==0){if(S=p.value,E!==!0||S===null){const y=M+T*4,O=x.matrixWorldInverse;d.getNormalMatrix(O),(S===null||S.length<y)&&(S=new Float32Array(y));for(let L=0,A=M;L!==T;++L,A+=4)h.copy(m[L]).applyMatrix4(O,d),h.normal.toArray(S,A),S[A+3]=h.constant}p.value=S,p.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,S}}function f2(o){let e=new WeakMap;function a(h,d){return d===Wd?h.mapping=$s:d===Zd&&(h.mapping=to),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===Wd||d===Zd)if(e.has(h)){const p=e.get(h).texture;return a(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const _=new db(p.height);return _.fromEquirectangularTexture(o,h),e.set(h,_),h.addEventListener("dispose",c),a(_.texture,h.mapping)}else return null}}return h}function c(h){const d=h.target;d.removeEventListener("dispose",c);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){e=new WeakMap}return{get:s,dispose:f}}const Zs=4,zv=[.125,.215,.35,.446,.526,.582],Xr=20,Ld=new kx,Iv=new Ee;let Od=null,Pd=0,zd=0,Id=!1;const Vr=(1+Math.sqrt(5))/2,Ws=1/Vr,Bv=[new nt(-Vr,Ws,0),new nt(Vr,Ws,0),new nt(-Ws,0,Vr),new nt(Ws,0,Vr),new nt(0,Vr,-Ws),new nt(0,Vr,Ws),new nt(-1,1,-1),new nt(1,1,-1),new nt(-1,1,1),new nt(1,1,1)],h2=new nt;class Fv{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,a=0,s=.1,c=100,f={}){const{size:h=256,position:d=h2}=f;Od=this._renderer.getRenderTarget(),Pd=this._renderer.getActiveCubeFace(),zd=this._renderer.getActiveMipmapLevel(),Id=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(e,s,c,p,d),a>0&&this._blur(p,0,0,a),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(e,a=null){return this._fromTexture(e,a)}fromCubemap(e,a=null){return this._fromTexture(e,a)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Od,Pd,zd),this._renderer.xr.enabled=Id,e.scissorTest=!1,lu(e,0,0,e.width,e.height)}_fromTexture(e,a){e.mapping===$s||e.mapping===to?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Od=this._renderer.getRenderTarget(),Pd=this._renderer.getActiveCubeFace(),zd=this._renderer.getActiveMipmapLevel(),Id=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=a||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),a=4*this._cubeSize,s={magFilter:Wi,minFilter:Wi,generateMipmaps:!1,type:pl,format:Ui,colorSpace:eo,depthBuffer:!1},c=Hv(e,a,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==a){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hv(e,a,s);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=d2(f)),this._blurMaterial=p2(f,e,a)}return c}_compileMaterial(e){const a=new Li(this._lodPlanes[0],e);this._renderer.compile(a,Ld)}_sceneToCubeUV(e,a,s,c,f){const p=new ci(90,1,a,s),_=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],m=this._renderer,x=m.autoClear,M=m.toneMapping;m.getClearColor(Iv),m.toneMapping=lr,m.autoClear=!1;const E=new Ux({name:"PMREM.Background",side:Kn,depthWrite:!1,depthTest:!1}),T=new Li(new ro,E);let S=!1;const y=e.background;y?y.isColor&&(E.color.copy(y),e.background=null,S=!0):(E.color.copy(Iv),S=!0);for(let O=0;O<6;O++){const L=O%3;L===0?(p.up.set(0,_[O],0),p.position.set(f.x,f.y,f.z),p.lookAt(f.x+v[O],f.y,f.z)):L===1?(p.up.set(0,0,_[O]),p.position.set(f.x,f.y,f.z),p.lookAt(f.x,f.y+v[O],f.z)):(p.up.set(0,_[O],0),p.position.set(f.x,f.y,f.z),p.lookAt(f.x,f.y,f.z+v[O]));const A=this._cubeSize;lu(c,L*A,O>2?A:0,A,A),m.setRenderTarget(c),S&&m.render(T,p),m.render(e,p)}T.geometry.dispose(),T.material.dispose(),m.toneMapping=M,m.autoClear=x,e.background=y}_textureToCubeUV(e,a){const s=this._renderer,c=e.mapping===$s||e.mapping===to;c?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vv()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gv());const f=c?this._cubemapMaterial:this._equirectMaterial,h=new Li(this._lodPlanes[0],f),d=f.uniforms;d.envMap.value=e;const p=this._cubeSize;lu(a,0,0,3*p,2*p),s.setRenderTarget(a),s.render(h,Ld)}_applyPMREM(e){const a=this._renderer,s=a.autoClear;a.autoClear=!1;const c=this._lodPlanes.length;for(let f=1;f<c;f++){const h=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),d=Bv[(c-f-1)%Bv.length];this._blur(e,f-1,f,h,d)}a.autoClear=s}_blur(e,a,s,c,f){const h=this._pingPongRenderTarget;this._halfBlur(e,h,a,s,c,"latitudinal",f),this._halfBlur(h,e,s,s,c,"longitudinal",f)}_halfBlur(e,a,s,c,f,h,d){const p=this._renderer,_=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,m=new Li(this._lodPlanes[c],_),x=_.uniforms,M=this._sizeLods[s]-1,E=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*Xr-1),T=f/E,S=isFinite(f)?1+Math.floor(v*T):Xr;S>Xr&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${Xr}`);const y=[];let O=0;for(let P=0;P<Xr;++P){const G=P/T,R=Math.exp(-G*G/2);y.push(R),P===0?O+=R:P<S&&(O+=2*R)}for(let P=0;P<y.length;P++)y[P]=y[P]/O;x.envMap.value=e.texture,x.samples.value=S,x.weights.value=y,x.latitudinal.value=h==="latitudinal",d&&(x.poleAxis.value=d);const{_lodMax:L}=this;x.dTheta.value=E,x.mipInt.value=L-s;const A=this._sizeLods[c],X=3*A*(c>L-Zs?c-L+Zs:0),F=4*(this._cubeSize-A);lu(a,X,F,3*A,2*A),p.setRenderTarget(a),p.render(m,Ld)}}function d2(o){const e=[],a=[],s=[];let c=o;const f=o-Zs+1+zv.length;for(let h=0;h<f;h++){const d=Math.pow(2,c);a.push(d);let p=1/d;h>o-Zs?p=zv[h-o+Zs-1]:h===0&&(p=0),s.push(p);const _=1/(d-2),v=-_,m=1+_,x=[v,v,m,v,m,m,v,v,m,m,v,m],M=6,E=6,T=3,S=2,y=1,O=new Float32Array(T*E*M),L=new Float32Array(S*E*M),A=new Float32Array(y*E*M);for(let F=0;F<M;F++){const P=F%3*2/3-1,G=F>2?0:-1,R=[P,G,0,P+2/3,G,0,P+2/3,G+1,0,P,G,0,P+2/3,G+1,0,P,G+1,0];O.set(R,T*E*F),L.set(x,S*E*F);const w=[F,F,F,F,F,F];A.set(w,y*E*F)}const X=new Si;X.setAttribute("position",new Zi(O,T)),X.setAttribute("uv",new Zi(L,S)),X.setAttribute("faceIndex",new Zi(A,y)),e.push(X),c>Zs&&c--}return{lodPlanes:e,sizeLods:a,sigmas:s}}function Hv(o,e,a){const s=new Wr(o,e,a);return s.texture.mapping=Mu,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function lu(o,e,a,s,c){o.viewport.set(e,a,s,c),o.scissor.set(e,a,s,c)}function p2(o,e,a){const s=new Float32Array(Xr),c=new nt(0,1,0);return new ur({name:"SphericalGaussianBlur",defines:{n:Xr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/a,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:c}},vertexShader:Fp(),fragmentShader:`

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
		`,blending:or,depthTest:!1,depthWrite:!1})}function Gv(){return new ur({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fp(),fragmentShader:`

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
		`,blending:or,depthTest:!1,depthWrite:!1})}function Vv(){return new ur({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:or,depthTest:!1,depthWrite:!1})}function Fp(){return`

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
	`}function m2(o){let e=new WeakMap,a=null;function s(d){if(d&&d.isTexture){const p=d.mapping,_=p===Wd||p===Zd,v=p===$s||p===to;if(_||v){let m=e.get(d);const x=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return a===null&&(a=new Fv(o)),m=_?a.fromEquirectangular(d,m):a.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{const M=d.image;return _&&M&&M.height>0||v&&M&&c(M)?(a===null&&(a=new Fv(o)),m=_?a.fromEquirectangular(d):a.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",f),m.texture):null}}}return d}function c(d){let p=0;const _=6;for(let v=0;v<_;v++)d[v]!==void 0&&p++;return p===_}function f(d){const p=d.target;p.removeEventListener("dispose",f);const _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function h(){e=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:s,dispose:h}}function g2(o){const e={};function a(s){if(e[s]!==void 0)return e[s];let c;switch(s){case"WEBGL_depth_texture":c=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":c=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":c=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":c=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:c=o.getExtension(s)}return e[s]=c,c}return{has:function(s){return a(s)!==null},init:function(){a("EXT_color_buffer_float"),a("WEBGL_clip_cull_distance"),a("OES_texture_float_linear"),a("EXT_color_buffer_half_float"),a("WEBGL_multisampled_render_to_texture"),a("WEBGL_render_shared_exponent")},get:function(s){const c=a(s);return c===null&&mu("THREE.WebGLRenderer: "+s+" extension not supported."),c}}}function _2(o,e,a,s){const c={},f=new WeakMap;function h(m){const x=m.target;x.index!==null&&e.remove(x.index);for(const E in x.attributes)e.remove(x.attributes[E]);x.removeEventListener("dispose",h),delete c[x.id];const M=f.get(x);M&&(e.remove(M),f.delete(x)),s.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,a.memory.geometries--}function d(m,x){return c[x.id]===!0||(x.addEventListener("dispose",h),c[x.id]=!0,a.memory.geometries++),x}function p(m){const x=m.attributes;for(const M in x)e.update(x[M],o.ARRAY_BUFFER)}function _(m){const x=[],M=m.index,E=m.attributes.position;let T=0;if(M!==null){const O=M.array;T=M.version;for(let L=0,A=O.length;L<A;L+=3){const X=O[L+0],F=O[L+1],P=O[L+2];x.push(X,F,F,P,P,X)}}else if(E!==void 0){const O=E.array;T=E.version;for(let L=0,A=O.length/3-1;L<A;L+=3){const X=L+0,F=L+1,P=L+2;x.push(X,F,F,P,P,X)}}else return;const S=new(Rx(x)?Ox:Lx)(x,1);S.version=T;const y=f.get(m);y&&e.remove(y),f.set(m,S)}function v(m){const x=f.get(m);if(x){const M=m.index;M!==null&&x.version<M.version&&_(m)}else _(m);return f.get(m)}return{get:d,update:p,getWireframeAttribute:v}}function v2(o,e,a){let s;function c(x){s=x}let f,h;function d(x){f=x.type,h=x.bytesPerElement}function p(x,M){o.drawElements(s,M,f,x*h),a.update(M,s,1)}function _(x,M,E){E!==0&&(o.drawElementsInstanced(s,M,f,x*h,E),a.update(M,s,E))}function v(x,M,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,f,x,0,E);let S=0;for(let y=0;y<E;y++)S+=M[y];a.update(S,s,1)}function m(x,M,E,T){if(E===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let y=0;y<x.length;y++)_(x[y]/h,M[y],T[y]);else{S.multiDrawElementsInstancedWEBGL(s,M,0,f,x,0,T,0,E);let y=0;for(let O=0;O<E;O++)y+=M[O]*T[O];a.update(y,s,1)}}this.setMode=c,this.setIndex=d,this.render=p,this.renderInstances=_,this.renderMultiDraw=v,this.renderMultiDrawInstances=m}function x2(o){const e={geometries:0,textures:0},a={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,h,d){switch(a.calls++,h){case o.TRIANGLES:a.triangles+=d*(f/3);break;case o.LINES:a.lines+=d*(f/2);break;case o.LINE_STRIP:a.lines+=d*(f-1);break;case o.LINE_LOOP:a.lines+=d*f;break;case o.POINTS:a.points+=d*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function c(){a.calls=0,a.triangles=0,a.points=0,a.lines=0}return{memory:e,render:a,programs:null,autoReset:!0,reset:c,update:s}}function y2(o,e,a){const s=new WeakMap,c=new an;function f(h,d,p){const _=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,m=v!==void 0?v.length:0;let x=s.get(d);if(x===void 0||x.count!==m){let w=function(){G.dispose(),s.delete(d),d.removeEventListener("dispose",w)};var M=w;x!==void 0&&x.texture.dispose();const E=d.morphAttributes.position!==void 0,T=d.morphAttributes.normal!==void 0,S=d.morphAttributes.color!==void 0,y=d.morphAttributes.position||[],O=d.morphAttributes.normal||[],L=d.morphAttributes.color||[];let A=0;E===!0&&(A=1),T===!0&&(A=2),S===!0&&(A=3);let X=d.attributes.position.count*A,F=1;X>e.maxTextureSize&&(F=Math.ceil(X/e.maxTextureSize),X=e.maxTextureSize);const P=new Float32Array(X*F*4*m),G=new Cx(P,X,F,m);G.type=Ea,G.needsUpdate=!0;const R=A*4;for(let B=0;B<m;B++){const ot=y[B],rt=O[B],Q=L[B],ut=X*F*4*B;for(let j=0;j<ot.count;j++){const st=j*R;E===!0&&(c.fromBufferAttribute(ot,j),P[ut+st+0]=c.x,P[ut+st+1]=c.y,P[ut+st+2]=c.z,P[ut+st+3]=0),T===!0&&(c.fromBufferAttribute(rt,j),P[ut+st+4]=c.x,P[ut+st+5]=c.y,P[ut+st+6]=c.z,P[ut+st+7]=0),S===!0&&(c.fromBufferAttribute(Q,j),P[ut+st+8]=c.x,P[ut+st+9]=c.y,P[ut+st+10]=c.z,P[ut+st+11]=Q.itemSize===4?c.w:1)}}x={count:m,texture:G,size:new Le(X,F)},s.set(d,x),d.addEventListener("dispose",w)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",h.morphTexture,a);else{let E=0;for(let S=0;S<_.length;S++)E+=_[S];const T=d.morphTargetsRelative?1:1-E;p.getUniforms().setValue(o,"morphTargetBaseInfluence",T),p.getUniforms().setValue(o,"morphTargetInfluences",_)}p.getUniforms().setValue(o,"morphTargetsTexture",x.texture,a),p.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:f}}function S2(o,e,a,s){let c=new WeakMap;function f(p){const _=s.render.frame,v=p.geometry,m=e.get(p,v);if(c.get(m)!==_&&(e.update(m),c.set(m,_)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),c.get(p)!==_&&(a.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&a.update(p.instanceColor,o.ARRAY_BUFFER),c.set(p,_))),p.isSkinnedMesh){const x=p.skeleton;c.get(x)!==_&&(x.update(),c.set(x,_))}return m}function h(){c=new WeakMap}function d(p){const _=p.target;_.removeEventListener("dispose",d),a.remove(_.instanceMatrix),_.instanceColor!==null&&a.remove(_.instanceColor)}return{update:f,dispose:h}}const Wx=new Qn,kv=new Hx(1,1),Zx=new Cx,Kx=new K1,Qx=new Ix,Xv=[],jv=[],qv=new Float32Array(16),Yv=new Float32Array(9),Wv=new Float32Array(4);function so(o,e,a){const s=o[0];if(s<=0||s>0)return o;const c=e*a;let f=Xv[c];if(f===void 0&&(f=new Float32Array(c),Xv[c]=f),e!==0){s.toArray(f,0);for(let h=1,d=0;h!==e;++h)d+=a,o[h].toArray(f,d)}return f}function gn(o,e){if(o.length!==e.length)return!1;for(let a=0,s=o.length;a<s;a++)if(o[a]!==e[a])return!1;return!0}function _n(o,e){for(let a=0,s=e.length;a<s;a++)o[a]=e[a]}function Ru(o,e){let a=jv[e];a===void 0&&(a=new Int32Array(e),jv[e]=a);for(let s=0;s!==e;++s)a[s]=o.allocateTextureUnit();return a}function M2(o,e){const a=this.cache;a[0]!==e&&(o.uniform1f(this.addr,e),a[0]=e)}function E2(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(gn(a,e))return;o.uniform2fv(this.addr,e),_n(a,e)}}function b2(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else if(e.r!==void 0)(a[0]!==e.r||a[1]!==e.g||a[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),a[0]=e.r,a[1]=e.g,a[2]=e.b);else{if(gn(a,e))return;o.uniform3fv(this.addr,e),_n(a,e)}}function T2(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(gn(a,e))return;o.uniform4fv(this.addr,e),_n(a,e)}}function A2(o,e){const a=this.cache,s=e.elements;if(s===void 0){if(gn(a,e))return;o.uniformMatrix2fv(this.addr,!1,e),_n(a,e)}else{if(gn(a,s))return;Wv.set(s),o.uniformMatrix2fv(this.addr,!1,Wv),_n(a,s)}}function R2(o,e){const a=this.cache,s=e.elements;if(s===void 0){if(gn(a,e))return;o.uniformMatrix3fv(this.addr,!1,e),_n(a,e)}else{if(gn(a,s))return;Yv.set(s),o.uniformMatrix3fv(this.addr,!1,Yv),_n(a,s)}}function C2(o,e){const a=this.cache,s=e.elements;if(s===void 0){if(gn(a,e))return;o.uniformMatrix4fv(this.addr,!1,e),_n(a,e)}else{if(gn(a,s))return;qv.set(s),o.uniformMatrix4fv(this.addr,!1,qv),_n(a,s)}}function w2(o,e){const a=this.cache;a[0]!==e&&(o.uniform1i(this.addr,e),a[0]=e)}function N2(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(gn(a,e))return;o.uniform2iv(this.addr,e),_n(a,e)}}function D2(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else{if(gn(a,e))return;o.uniform3iv(this.addr,e),_n(a,e)}}function U2(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(gn(a,e))return;o.uniform4iv(this.addr,e),_n(a,e)}}function L2(o,e){const a=this.cache;a[0]!==e&&(o.uniform1ui(this.addr,e),a[0]=e)}function O2(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(gn(a,e))return;o.uniform2uiv(this.addr,e),_n(a,e)}}function P2(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else{if(gn(a,e))return;o.uniform3uiv(this.addr,e),_n(a,e)}}function z2(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(gn(a,e))return;o.uniform4uiv(this.addr,e),_n(a,e)}}function I2(o,e,a){const s=this.cache,c=a.allocateTextureUnit();s[0]!==c&&(o.uniform1i(this.addr,c),s[0]=c);let f;this.type===o.SAMPLER_2D_SHADOW?(kv.compareFunction=Ax,f=kv):f=Wx,a.setTexture2D(e||f,c)}function B2(o,e,a){const s=this.cache,c=a.allocateTextureUnit();s[0]!==c&&(o.uniform1i(this.addr,c),s[0]=c),a.setTexture3D(e||Kx,c)}function F2(o,e,a){const s=this.cache,c=a.allocateTextureUnit();s[0]!==c&&(o.uniform1i(this.addr,c),s[0]=c),a.setTextureCube(e||Qx,c)}function H2(o,e,a){const s=this.cache,c=a.allocateTextureUnit();s[0]!==c&&(o.uniform1i(this.addr,c),s[0]=c),a.setTexture2DArray(e||Zx,c)}function G2(o){switch(o){case 5126:return M2;case 35664:return E2;case 35665:return b2;case 35666:return T2;case 35674:return A2;case 35675:return R2;case 35676:return C2;case 5124:case 35670:return w2;case 35667:case 35671:return N2;case 35668:case 35672:return D2;case 35669:case 35673:return U2;case 5125:return L2;case 36294:return O2;case 36295:return P2;case 36296:return z2;case 35678:case 36198:case 36298:case 36306:case 35682:return I2;case 35679:case 36299:case 36307:return B2;case 35680:case 36300:case 36308:case 36293:return F2;case 36289:case 36303:case 36311:case 36292:return H2}}function V2(o,e){o.uniform1fv(this.addr,e)}function k2(o,e){const a=so(e,this.size,2);o.uniform2fv(this.addr,a)}function X2(o,e){const a=so(e,this.size,3);o.uniform3fv(this.addr,a)}function j2(o,e){const a=so(e,this.size,4);o.uniform4fv(this.addr,a)}function q2(o,e){const a=so(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,a)}function Y2(o,e){const a=so(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,a)}function W2(o,e){const a=so(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,a)}function Z2(o,e){o.uniform1iv(this.addr,e)}function K2(o,e){o.uniform2iv(this.addr,e)}function Q2(o,e){o.uniform3iv(this.addr,e)}function J2(o,e){o.uniform4iv(this.addr,e)}function $2(o,e){o.uniform1uiv(this.addr,e)}function tR(o,e){o.uniform2uiv(this.addr,e)}function eR(o,e){o.uniform3uiv(this.addr,e)}function nR(o,e){o.uniform4uiv(this.addr,e)}function iR(o,e,a){const s=this.cache,c=e.length,f=Ru(a,c);gn(s,f)||(o.uniform1iv(this.addr,f),_n(s,f));for(let h=0;h!==c;++h)a.setTexture2D(e[h]||Wx,f[h])}function aR(o,e,a){const s=this.cache,c=e.length,f=Ru(a,c);gn(s,f)||(o.uniform1iv(this.addr,f),_n(s,f));for(let h=0;h!==c;++h)a.setTexture3D(e[h]||Kx,f[h])}function rR(o,e,a){const s=this.cache,c=e.length,f=Ru(a,c);gn(s,f)||(o.uniform1iv(this.addr,f),_n(s,f));for(let h=0;h!==c;++h)a.setTextureCube(e[h]||Qx,f[h])}function sR(o,e,a){const s=this.cache,c=e.length,f=Ru(a,c);gn(s,f)||(o.uniform1iv(this.addr,f),_n(s,f));for(let h=0;h!==c;++h)a.setTexture2DArray(e[h]||Zx,f[h])}function oR(o){switch(o){case 5126:return V2;case 35664:return k2;case 35665:return X2;case 35666:return j2;case 35674:return q2;case 35675:return Y2;case 35676:return W2;case 5124:case 35670:return Z2;case 35667:case 35671:return K2;case 35668:case 35672:return Q2;case 35669:case 35673:return J2;case 5125:return $2;case 36294:return tR;case 36295:return eR;case 36296:return nR;case 35678:case 36198:case 36298:case 36306:case 35682:return iR;case 35679:case 36299:case 36307:return aR;case 35680:case 36300:case 36308:case 36293:return rR;case 36289:case 36303:case 36311:case 36292:return sR}}class lR{constructor(e,a,s){this.id=e,this.addr=s,this.cache=[],this.type=a.type,this.setValue=G2(a.type)}}class cR{constructor(e,a,s){this.id=e,this.addr=s,this.cache=[],this.type=a.type,this.size=a.size,this.setValue=oR(a.type)}}class uR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,a,s){const c=this.seq;for(let f=0,h=c.length;f!==h;++f){const d=c[f];d.setValue(e,a[d.id],s)}}}const Bd=/(\w+)(\])?(\[|\.)?/g;function Zv(o,e){o.seq.push(e),o.map[e.id]=e}function fR(o,e,a){const s=o.name,c=s.length;for(Bd.lastIndex=0;;){const f=Bd.exec(s),h=Bd.lastIndex;let d=f[1];const p=f[2]==="]",_=f[3];if(p&&(d=d|0),_===void 0||_==="["&&h+2===c){Zv(a,_===void 0?new lR(d,o,e):new cR(d,o,e));break}else{let m=a.map[d];m===void 0&&(m=new uR(d),Zv(a,m)),a=m}}}class gu{constructor(e,a){this.seq=[],this.map={};const s=e.getProgramParameter(a,e.ACTIVE_UNIFORMS);for(let c=0;c<s;++c){const f=e.getActiveUniform(a,c),h=e.getUniformLocation(a,f.name);fR(f,h,this)}}setValue(e,a,s,c){const f=this.map[a];f!==void 0&&f.setValue(e,s,c)}setOptional(e,a,s){const c=a[s];c!==void 0&&this.setValue(e,s,c)}static upload(e,a,s,c){for(let f=0,h=a.length;f!==h;++f){const d=a[f],p=s[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,c)}}static seqWithValue(e,a){const s=[];for(let c=0,f=e.length;c!==f;++c){const h=e[c];h.id in a&&s.push(h)}return s}}function Kv(o,e,a){const s=o.createShader(e);return o.shaderSource(s,a),o.compileShader(s),s}const hR=37297;let dR=0;function pR(o,e){const a=o.split(`
`),s=[],c=Math.max(e-6,0),f=Math.min(e+6,a.length);for(let h=c;h<f;h++){const d=h+1;s.push(`${d===e?">":" "} ${d}: ${a[h]}`)}return s.join(`
`)}const Qv=new he;function mR(o){De._getMatrix(Qv,De.workingColorSpace,o);const e=`mat3( ${Qv.elements.map(a=>a.toFixed(4))} )`;switch(De.getTransfer(o)){case _u:return[e,"LinearTransferOETF"];case He:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function Jv(o,e,a){const s=o.getShaderParameter(e,o.COMPILE_STATUS),c=o.getShaderInfoLog(e).trim();if(s&&c==="")return"";const f=/ERROR: 0:(\d+)/.exec(c);if(f){const h=parseInt(f[1]);return a.toUpperCase()+`

`+c+`

`+pR(o.getShaderSource(e),h)}else return c}function gR(o,e){const a=mR(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${a[1]}( vec4( value.rgb * ${a[0]}, value.a ) );`,"}"].join(`
`)}function _R(o,e){let a;switch(e){case M1:a="Linear";break;case E1:a="Reinhard";break;case b1:a="Cineon";break;case T1:a="ACESFilmic";break;case R1:a="AgX";break;case C1:a="Neutral";break;case A1:a="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),a="Linear"}return"vec3 "+o+"( vec3 color ) { return "+a+"ToneMapping( color ); }"}const cu=new nt;function vR(){De.getLuminanceCoefficients(cu);const o=cu.x.toFixed(4),e=cu.y.toFixed(4),a=cu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${a} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xR(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ll).join(`
`)}function yR(o){const e=[];for(const a in o){const s=o[a];s!==!1&&e.push("#define "+a+" "+s)}return e.join(`
`)}function SR(o,e){const a={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let c=0;c<s;c++){const f=o.getActiveAttrib(e,c),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),a[h]={type:f.type,location:o.getAttribLocation(e,h),locationSize:d}}return a}function ll(o){return o!==""}function $v(o,e){const a=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,a).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function tx(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const MR=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tp(o){return o.replace(MR,bR)}const ER=new Map;function bR(o,e){let a=de[e];if(a===void 0){const s=ER.get(e);if(s!==void 0)a=de[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return Tp(a)}const TR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ex(o){return o.replace(TR,AR)}function AR(o,e,a,s){let c="";for(let f=parseInt(e);f<parseInt(a);f++)c+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return c}function nx(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}function RR(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===px?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===e1?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Sa&&(e="SHADOWMAP_TYPE_VSM"),e}function CR(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case $s:case to:e="ENVMAP_TYPE_CUBE";break;case Mu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function wR(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case to:e="ENVMAP_MODE_REFRACTION";break}return e}function NR(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case mx:e="ENVMAP_BLENDING_MULTIPLY";break;case y1:e="ENVMAP_BLENDING_MIX";break;case S1:e="ENVMAP_BLENDING_ADD";break}return e}function DR(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const a=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,a),112)),texelHeight:s,maxMip:a}}function UR(o,e,a,s){const c=o.getContext(),f=a.defines;let h=a.vertexShader,d=a.fragmentShader;const p=RR(a),_=CR(a),v=wR(a),m=NR(a),x=DR(a),M=xR(a),E=yR(f),T=c.createProgram();let S,y,O=a.glslVersion?"#version "+a.glslVersion+`
`:"";a.isRawShaderMaterial?(S=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,E].filter(ll).join(`
`),S.length>0&&(S+=`
`),y=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,E].filter(ll).join(`
`),y.length>0&&(y+=`
`)):(S=[nx(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,E,a.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",a.batching?"#define USE_BATCHING":"",a.batchingColor?"#define USE_BATCHING_COLOR":"",a.instancing?"#define USE_INSTANCING":"",a.instancingColor?"#define USE_INSTANCING_COLOR":"",a.instancingMorph?"#define USE_INSTANCING_MORPH":"",a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+v:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.displacementMap?"#define USE_DISPLACEMENTMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.mapUv?"#define MAP_UV "+a.mapUv:"",a.alphaMapUv?"#define ALPHAMAP_UV "+a.alphaMapUv:"",a.lightMapUv?"#define LIGHTMAP_UV "+a.lightMapUv:"",a.aoMapUv?"#define AOMAP_UV "+a.aoMapUv:"",a.emissiveMapUv?"#define EMISSIVEMAP_UV "+a.emissiveMapUv:"",a.bumpMapUv?"#define BUMPMAP_UV "+a.bumpMapUv:"",a.normalMapUv?"#define NORMALMAP_UV "+a.normalMapUv:"",a.displacementMapUv?"#define DISPLACEMENTMAP_UV "+a.displacementMapUv:"",a.metalnessMapUv?"#define METALNESSMAP_UV "+a.metalnessMapUv:"",a.roughnessMapUv?"#define ROUGHNESSMAP_UV "+a.roughnessMapUv:"",a.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+a.anisotropyMapUv:"",a.clearcoatMapUv?"#define CLEARCOATMAP_UV "+a.clearcoatMapUv:"",a.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+a.clearcoatNormalMapUv:"",a.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+a.clearcoatRoughnessMapUv:"",a.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+a.iridescenceMapUv:"",a.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+a.iridescenceThicknessMapUv:"",a.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+a.sheenColorMapUv:"",a.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+a.sheenRoughnessMapUv:"",a.specularMapUv?"#define SPECULARMAP_UV "+a.specularMapUv:"",a.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+a.specularColorMapUv:"",a.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+a.specularIntensityMapUv:"",a.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+a.transmissionMapUv:"",a.thicknessMapUv?"#define THICKNESSMAP_UV "+a.thicknessMapUv:"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&a.flatShading===!1?"#define USE_MORPHNORMALS":"",a.morphColors?"#define USE_MORPHCOLORS":"",a.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+a.morphTextureStride:"",a.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+a.morphTargetsCount:"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+p:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",a.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ll).join(`
`),y=[nx(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,E,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+_:"",a.envMap?"#define "+v:"",a.envMap?"#define "+m:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoat?"#define USE_CLEARCOAT":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.dispersion?"#define USE_DISPERSION":"",a.iridescence?"#define USE_IRIDESCENCE":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaTest?"#define USE_ALPHATEST":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.sheen?"#define USE_SHEEN":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors||a.instancingColor||a.batchingColor?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+p:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",a.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",a.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",a.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",a.toneMapping!==lr?"#define TONE_MAPPING":"",a.toneMapping!==lr?de.tonemapping_pars_fragment:"",a.toneMapping!==lr?_R("toneMapping",a.toneMapping):"",a.dithering?"#define DITHERING":"",a.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,gR("linearToOutputTexel",a.outputColorSpace),vR(),a.useDepthPacking?"#define DEPTH_PACKING "+a.depthPacking:"",`
`].filter(ll).join(`
`)),h=Tp(h),h=$v(h,a),h=tx(h,a),d=Tp(d),d=$v(d,a),d=tx(d,a),h=ex(h),d=ex(d),a.isRawShaderMaterial!==!0&&(O=`#version 300 es
`,S=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,y=["#define varying in",a.glslVersion===fv?"":"layout(location = 0) out highp vec4 pc_fragColor;",a.glslVersion===fv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const L=O+S+h,A=O+y+d,X=Kv(c,c.VERTEX_SHADER,L),F=Kv(c,c.FRAGMENT_SHADER,A);c.attachShader(T,X),c.attachShader(T,F),a.index0AttributeName!==void 0?c.bindAttribLocation(T,0,a.index0AttributeName):a.morphTargets===!0&&c.bindAttribLocation(T,0,"position"),c.linkProgram(T);function P(B){if(o.debug.checkShaderErrors){const ot=c.getProgramInfoLog(T).trim(),rt=c.getShaderInfoLog(X).trim(),Q=c.getShaderInfoLog(F).trim();let ut=!0,j=!0;if(c.getProgramParameter(T,c.LINK_STATUS)===!1)if(ut=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(c,T,X,F);else{const st=Jv(c,X,"vertex"),J=Jv(c,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+c.getError()+" - VALIDATE_STATUS "+c.getProgramParameter(T,c.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+ot+`
`+st+`
`+J)}else ot!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ot):(rt===""||Q==="")&&(j=!1);j&&(B.diagnostics={runnable:ut,programLog:ot,vertexShader:{log:rt,prefix:S},fragmentShader:{log:Q,prefix:y}})}c.deleteShader(X),c.deleteShader(F),G=new gu(c,T),R=SR(c,T)}let G;this.getUniforms=function(){return G===void 0&&P(this),G};let R;this.getAttributes=function(){return R===void 0&&P(this),R};let w=a.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=c.getProgramParameter(T,hR)),w},this.destroy=function(){s.releaseStatesOfProgram(this),c.deleteProgram(T),this.program=void 0},this.type=a.shaderType,this.name=a.shaderName,this.id=dR++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=X,this.fragmentShader=F,this}let LR=0;class OR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const a=e.vertexShader,s=e.fragmentShader,c=this._getShaderStage(a),f=this._getShaderStage(s),h=this._getShaderCacheForMaterial(e);return h.has(c)===!1&&(h.add(c),c.usedTimes++),h.has(f)===!1&&(h.add(f),f.usedTimes++),this}remove(e){const a=this.materialCache.get(e);for(const s of a)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const a=this.materialCache;let s=a.get(e);return s===void 0&&(s=new Set,a.set(e,s)),s}_getShaderStage(e){const a=this.shaderCache;let s=a.get(e);return s===void 0&&(s=new PR(e),a.set(e,s)),s}}class PR{constructor(e){this.id=LR++,this.code=e,this.usedTimes=0}}function zR(o,e,a,s,c,f,h){const d=new Nx,p=new OR,_=new Set,v=[],m=c.logarithmicDepthBuffer,x=c.vertexTextures;let M=c.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(R){return _.add(R),R===0?"uv":`uv${R}`}function S(R,w,B,ot,rt){const Q=ot.fog,ut=rt.geometry,j=R.isMeshStandardMaterial?ot.environment:null,st=(R.isMeshStandardMaterial?a:e).get(R.envMap||j),J=st&&st.mapping===Mu?st.image.height:null,xt=E[R.type];R.precision!==null&&(M=c.getMaxPrecision(R.precision),M!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",M,"instead."));const St=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,Bt=St!==void 0?St.length:0;let ae=0;ut.morphAttributes.position!==void 0&&(ae=1),ut.morphAttributes.normal!==void 0&&(ae=2),ut.morphAttributes.color!==void 0&&(ae=3);let be,D,Z,_t;if(xt){const Te=Yi[xt];be=Te.vertexShader,D=Te.fragmentShader}else be=R.vertexShader,D=R.fragmentShader,p.update(R),Z=p.getVertexShaderID(R),_t=p.getFragmentShaderID(R);const ht=o.getRenderTarget(),bt=o.state.buffers.depth.getReversed(),kt=rt.isInstancedMesh===!0,Nt=rt.isBatchedMesh===!0,Rt=!!R.map,It=!!R.matcap,se=!!st,V=!!R.aoMap,dn=!!R.lightMap,oe=!!R.bumpMap,Qt=!!R.normalMap,Ct=!!R.displacementMap,xe=!!R.emissiveMap,qt=!!R.metalnessMap,U=!!R.roughnessMap,C=R.anisotropy>0,it=R.clearcoat>0,gt=R.dispersion>0,yt=R.iridescence>0,mt=R.sheen>0,jt=R.transmission>0,Lt=C&&!!R.anisotropyMap,Wt=it&&!!R.clearcoatMap,$t=it&&!!R.clearcoatNormalMap,Mt=it&&!!R.clearcoatRoughnessMap,Vt=yt&&!!R.iridescenceMap,te=yt&&!!R.iridescenceThicknessMap,ne=mt&&!!R.sheenColorMap,Gt=mt&&!!R.sheenRoughnessMap,me=!!R.specularMap,ce=!!R.specularColorMap,Be=!!R.specularIntensityMap,k=jt&&!!R.transmissionMap,Pt=jt&&!!R.thicknessMap,ft=!!R.gradientMap,vt=!!R.alphaMap,Ot=R.alphaTest>0,zt=!!R.alphaHash,le=!!R.extensions;let Ke=lr;R.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(Ke=o.toneMapping);const vn={shaderID:xt,shaderType:R.type,shaderName:R.name,vertexShader:be,fragmentShader:D,defines:R.defines,customVertexShaderID:Z,customFragmentShaderID:_t,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:M,batching:Nt,batchingColor:Nt&&rt._colorsTexture!==null,instancing:kt,instancingColor:kt&&rt.instanceColor!==null,instancingMorph:kt&&rt.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:ht===null?o.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:eo,alphaToCoverage:!!R.alphaToCoverage,map:Rt,matcap:It,envMap:se,envMapMode:se&&st.mapping,envMapCubeUVHeight:J,aoMap:V,lightMap:dn,bumpMap:oe,normalMap:Qt,displacementMap:x&&Ct,emissiveMap:xe,normalMapObjectSpace:Qt&&R.normalMapType===U1,normalMapTangentSpace:Qt&&R.normalMapType===Tx,metalnessMap:qt,roughnessMap:U,anisotropy:C,anisotropyMap:Lt,clearcoat:it,clearcoatMap:Wt,clearcoatNormalMap:$t,clearcoatRoughnessMap:Mt,dispersion:gt,iridescence:yt,iridescenceMap:Vt,iridescenceThicknessMap:te,sheen:mt,sheenColorMap:ne,sheenRoughnessMap:Gt,specularMap:me,specularColorMap:ce,specularIntensityMap:Be,transmission:jt,transmissionMap:k,thicknessMap:Pt,gradientMap:ft,opaque:R.transparent===!1&&R.blending===Ks&&R.alphaToCoverage===!1,alphaMap:vt,alphaTest:Ot,alphaHash:zt,combine:R.combine,mapUv:Rt&&T(R.map.channel),aoMapUv:V&&T(R.aoMap.channel),lightMapUv:dn&&T(R.lightMap.channel),bumpMapUv:oe&&T(R.bumpMap.channel),normalMapUv:Qt&&T(R.normalMap.channel),displacementMapUv:Ct&&T(R.displacementMap.channel),emissiveMapUv:xe&&T(R.emissiveMap.channel),metalnessMapUv:qt&&T(R.metalnessMap.channel),roughnessMapUv:U&&T(R.roughnessMap.channel),anisotropyMapUv:Lt&&T(R.anisotropyMap.channel),clearcoatMapUv:Wt&&T(R.clearcoatMap.channel),clearcoatNormalMapUv:$t&&T(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&T(R.clearcoatRoughnessMap.channel),iridescenceMapUv:Vt&&T(R.iridescenceMap.channel),iridescenceThicknessMapUv:te&&T(R.iridescenceThicknessMap.channel),sheenColorMapUv:ne&&T(R.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&T(R.sheenRoughnessMap.channel),specularMapUv:me&&T(R.specularMap.channel),specularColorMapUv:ce&&T(R.specularColorMap.channel),specularIntensityMapUv:Be&&T(R.specularIntensityMap.channel),transmissionMapUv:k&&T(R.transmissionMap.channel),thicknessMapUv:Pt&&T(R.thicknessMap.channel),alphaMapUv:vt&&T(R.alphaMap.channel),vertexTangents:!!ut.attributes.tangent&&(Qt||C),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,pointsUvs:rt.isPoints===!0&&!!ut.attributes.uv&&(Rt||vt),fog:!!Q,useFog:R.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:R.flatShading===!0,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:bt,skinning:rt.isSkinnedMesh===!0,morphTargets:ut.morphAttributes.position!==void 0,morphNormals:ut.morphAttributes.normal!==void 0,morphColors:ut.morphAttributes.color!==void 0,morphTargetsCount:Bt,morphTextureStride:ae,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:R.dithering,shadowMapEnabled:o.shadowMap.enabled&&B.length>0,shadowMapType:o.shadowMap.type,toneMapping:Ke,decodeVideoTexture:Rt&&R.map.isVideoTexture===!0&&De.getTransfer(R.map.colorSpace)===He,decodeVideoTextureEmissive:xe&&R.emissiveMap.isVideoTexture===!0&&De.getTransfer(R.emissiveMap.colorSpace)===He,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===Ma,flipSided:R.side===Kn,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:le&&R.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(le&&R.extensions.multiDraw===!0||Nt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return vn.vertexUv1s=_.has(1),vn.vertexUv2s=_.has(2),vn.vertexUv3s=_.has(3),_.clear(),vn}function y(R){const w=[];if(R.shaderID?w.push(R.shaderID):(w.push(R.customVertexShaderID),w.push(R.customFragmentShaderID)),R.defines!==void 0)for(const B in R.defines)w.push(B),w.push(R.defines[B]);return R.isRawShaderMaterial===!1&&(O(w,R),L(w,R),w.push(o.outputColorSpace)),w.push(R.customProgramCacheKey),w.join()}function O(R,w){R.push(w.precision),R.push(w.outputColorSpace),R.push(w.envMapMode),R.push(w.envMapCubeUVHeight),R.push(w.mapUv),R.push(w.alphaMapUv),R.push(w.lightMapUv),R.push(w.aoMapUv),R.push(w.bumpMapUv),R.push(w.normalMapUv),R.push(w.displacementMapUv),R.push(w.emissiveMapUv),R.push(w.metalnessMapUv),R.push(w.roughnessMapUv),R.push(w.anisotropyMapUv),R.push(w.clearcoatMapUv),R.push(w.clearcoatNormalMapUv),R.push(w.clearcoatRoughnessMapUv),R.push(w.iridescenceMapUv),R.push(w.iridescenceThicknessMapUv),R.push(w.sheenColorMapUv),R.push(w.sheenRoughnessMapUv),R.push(w.specularMapUv),R.push(w.specularColorMapUv),R.push(w.specularIntensityMapUv),R.push(w.transmissionMapUv),R.push(w.thicknessMapUv),R.push(w.combine),R.push(w.fogExp2),R.push(w.sizeAttenuation),R.push(w.morphTargetsCount),R.push(w.morphAttributeCount),R.push(w.numDirLights),R.push(w.numPointLights),R.push(w.numSpotLights),R.push(w.numSpotLightMaps),R.push(w.numHemiLights),R.push(w.numRectAreaLights),R.push(w.numDirLightShadows),R.push(w.numPointLightShadows),R.push(w.numSpotLightShadows),R.push(w.numSpotLightShadowsWithMaps),R.push(w.numLightProbes),R.push(w.shadowMapType),R.push(w.toneMapping),R.push(w.numClippingPlanes),R.push(w.numClipIntersection),R.push(w.depthPacking)}function L(R,w){d.disableAll(),w.supportsVertexTextures&&d.enable(0),w.instancing&&d.enable(1),w.instancingColor&&d.enable(2),w.instancingMorph&&d.enable(3),w.matcap&&d.enable(4),w.envMap&&d.enable(5),w.normalMapObjectSpace&&d.enable(6),w.normalMapTangentSpace&&d.enable(7),w.clearcoat&&d.enable(8),w.iridescence&&d.enable(9),w.alphaTest&&d.enable(10),w.vertexColors&&d.enable(11),w.vertexAlphas&&d.enable(12),w.vertexUv1s&&d.enable(13),w.vertexUv2s&&d.enable(14),w.vertexUv3s&&d.enable(15),w.vertexTangents&&d.enable(16),w.anisotropy&&d.enable(17),w.alphaHash&&d.enable(18),w.batching&&d.enable(19),w.dispersion&&d.enable(20),w.batchingColor&&d.enable(21),R.push(d.mask),d.disableAll(),w.fog&&d.enable(0),w.useFog&&d.enable(1),w.flatShading&&d.enable(2),w.logarithmicDepthBuffer&&d.enable(3),w.reverseDepthBuffer&&d.enable(4),w.skinning&&d.enable(5),w.morphTargets&&d.enable(6),w.morphNormals&&d.enable(7),w.morphColors&&d.enable(8),w.premultipliedAlpha&&d.enable(9),w.shadowMapEnabled&&d.enable(10),w.doubleSided&&d.enable(11),w.flipSided&&d.enable(12),w.useDepthPacking&&d.enable(13),w.dithering&&d.enable(14),w.transmission&&d.enable(15),w.sheen&&d.enable(16),w.opaque&&d.enable(17),w.pointsUvs&&d.enable(18),w.decodeVideoTexture&&d.enable(19),w.decodeVideoTextureEmissive&&d.enable(20),w.alphaToCoverage&&d.enable(21),R.push(d.mask)}function A(R){const w=E[R.type];let B;if(w){const ot=Yi[w];B=cb.clone(ot.uniforms)}else B=R.uniforms;return B}function X(R,w){let B;for(let ot=0,rt=v.length;ot<rt;ot++){const Q=v[ot];if(Q.cacheKey===w){B=Q,++B.usedTimes;break}}return B===void 0&&(B=new UR(o,w,R,f),v.push(B)),B}function F(R){if(--R.usedTimes===0){const w=v.indexOf(R);v[w]=v[v.length-1],v.pop(),R.destroy()}}function P(R){p.remove(R)}function G(){p.dispose()}return{getParameters:S,getProgramCacheKey:y,getUniforms:A,acquireProgram:X,releaseProgram:F,releaseShaderCache:P,programs:v,dispose:G}}function IR(){let o=new WeakMap;function e(h){return o.has(h)}function a(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function c(h,d,p){o.get(h)[d]=p}function f(){o=new WeakMap}return{has:e,get:a,remove:s,update:c,dispose:f}}function BR(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function ix(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function ax(){const o=[];let e=0;const a=[],s=[],c=[];function f(){e=0,a.length=0,s.length=0,c.length=0}function h(m,x,M,E,T,S){let y=o[e];return y===void 0?(y={id:m.id,object:m,geometry:x,material:M,groupOrder:E,renderOrder:m.renderOrder,z:T,group:S},o[e]=y):(y.id=m.id,y.object=m,y.geometry=x,y.material=M,y.groupOrder=E,y.renderOrder=m.renderOrder,y.z=T,y.group=S),e++,y}function d(m,x,M,E,T,S){const y=h(m,x,M,E,T,S);M.transmission>0?s.push(y):M.transparent===!0?c.push(y):a.push(y)}function p(m,x,M,E,T,S){const y=h(m,x,M,E,T,S);M.transmission>0?s.unshift(y):M.transparent===!0?c.unshift(y):a.unshift(y)}function _(m,x){a.length>1&&a.sort(m||BR),s.length>1&&s.sort(x||ix),c.length>1&&c.sort(x||ix)}function v(){for(let m=e,x=o.length;m<x;m++){const M=o[m];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:a,transmissive:s,transparent:c,init:f,push:d,unshift:p,finish:v,sort:_}}function FR(){let o=new WeakMap;function e(s,c){const f=o.get(s);let h;return f===void 0?(h=new ax,o.set(s,[h])):c>=f.length?(h=new ax,f.push(h)):h=f[c],h}function a(){o=new WeakMap}return{get:e,dispose:a}}function HR(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let a;switch(e.type){case"DirectionalLight":a={direction:new nt,color:new Ee};break;case"SpotLight":a={position:new nt,direction:new nt,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":a={position:new nt,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":a={direction:new nt,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":a={color:new Ee,position:new nt,halfWidth:new nt,halfHeight:new nt};break}return o[e.id]=a,a}}}function GR(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let a;switch(e.type){case"DirectionalLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=a,a}}}let VR=0;function kR(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function XR(o){const e=new HR,a=GR(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let _=0;_<9;_++)s.probe.push(new nt);const c=new nt,f=new tn,h=new tn;function d(_){let v=0,m=0,x=0;for(let R=0;R<9;R++)s.probe[R].set(0,0,0);let M=0,E=0,T=0,S=0,y=0,O=0,L=0,A=0,X=0,F=0,P=0;_.sort(kR);for(let R=0,w=_.length;R<w;R++){const B=_[R],ot=B.color,rt=B.intensity,Q=B.distance,ut=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)v+=ot.r*rt,m+=ot.g*rt,x+=ot.b*rt;else if(B.isLightProbe){for(let j=0;j<9;j++)s.probe[j].addScaledVector(B.sh.coefficients[j],rt);P++}else if(B.isDirectionalLight){const j=e.get(B);if(j.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const st=B.shadow,J=a.get(B);J.shadowIntensity=st.intensity,J.shadowBias=st.bias,J.shadowNormalBias=st.normalBias,J.shadowRadius=st.radius,J.shadowMapSize=st.mapSize,s.directionalShadow[M]=J,s.directionalShadowMap[M]=ut,s.directionalShadowMatrix[M]=B.shadow.matrix,O++}s.directional[M]=j,M++}else if(B.isSpotLight){const j=e.get(B);j.position.setFromMatrixPosition(B.matrixWorld),j.color.copy(ot).multiplyScalar(rt),j.distance=Q,j.coneCos=Math.cos(B.angle),j.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),j.decay=B.decay,s.spot[T]=j;const st=B.shadow;if(B.map&&(s.spotLightMap[X]=B.map,X++,st.updateMatrices(B),B.castShadow&&F++),s.spotLightMatrix[T]=st.matrix,B.castShadow){const J=a.get(B);J.shadowIntensity=st.intensity,J.shadowBias=st.bias,J.shadowNormalBias=st.normalBias,J.shadowRadius=st.radius,J.shadowMapSize=st.mapSize,s.spotShadow[T]=J,s.spotShadowMap[T]=ut,A++}T++}else if(B.isRectAreaLight){const j=e.get(B);j.color.copy(ot).multiplyScalar(rt),j.halfWidth.set(B.width*.5,0,0),j.halfHeight.set(0,B.height*.5,0),s.rectArea[S]=j,S++}else if(B.isPointLight){const j=e.get(B);if(j.color.copy(B.color).multiplyScalar(B.intensity),j.distance=B.distance,j.decay=B.decay,B.castShadow){const st=B.shadow,J=a.get(B);J.shadowIntensity=st.intensity,J.shadowBias=st.bias,J.shadowNormalBias=st.normalBias,J.shadowRadius=st.radius,J.shadowMapSize=st.mapSize,J.shadowCameraNear=st.camera.near,J.shadowCameraFar=st.camera.far,s.pointShadow[E]=J,s.pointShadowMap[E]=ut,s.pointShadowMatrix[E]=B.shadow.matrix,L++}s.point[E]=j,E++}else if(B.isHemisphereLight){const j=e.get(B);j.skyColor.copy(B.color).multiplyScalar(rt),j.groundColor.copy(B.groundColor).multiplyScalar(rt),s.hemi[y]=j,y++}}S>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ut.LTC_FLOAT_1,s.rectAreaLTC2=Ut.LTC_FLOAT_2):(s.rectAreaLTC1=Ut.LTC_HALF_1,s.rectAreaLTC2=Ut.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=m,s.ambient[2]=x;const G=s.hash;(G.directionalLength!==M||G.pointLength!==E||G.spotLength!==T||G.rectAreaLength!==S||G.hemiLength!==y||G.numDirectionalShadows!==O||G.numPointShadows!==L||G.numSpotShadows!==A||G.numSpotMaps!==X||G.numLightProbes!==P)&&(s.directional.length=M,s.spot.length=T,s.rectArea.length=S,s.point.length=E,s.hemi.length=y,s.directionalShadow.length=O,s.directionalShadowMap.length=O,s.pointShadow.length=L,s.pointShadowMap.length=L,s.spotShadow.length=A,s.spotShadowMap.length=A,s.directionalShadowMatrix.length=O,s.pointShadowMatrix.length=L,s.spotLightMatrix.length=A+X-F,s.spotLightMap.length=X,s.numSpotLightShadowsWithMaps=F,s.numLightProbes=P,G.directionalLength=M,G.pointLength=E,G.spotLength=T,G.rectAreaLength=S,G.hemiLength=y,G.numDirectionalShadows=O,G.numPointShadows=L,G.numSpotShadows=A,G.numSpotMaps=X,G.numLightProbes=P,s.version=VR++)}function p(_,v){let m=0,x=0,M=0,E=0,T=0;const S=v.matrixWorldInverse;for(let y=0,O=_.length;y<O;y++){const L=_[y];if(L.isDirectionalLight){const A=s.directional[m];A.direction.setFromMatrixPosition(L.matrixWorld),c.setFromMatrixPosition(L.target.matrixWorld),A.direction.sub(c),A.direction.transformDirection(S),m++}else if(L.isSpotLight){const A=s.spot[M];A.position.setFromMatrixPosition(L.matrixWorld),A.position.applyMatrix4(S),A.direction.setFromMatrixPosition(L.matrixWorld),c.setFromMatrixPosition(L.target.matrixWorld),A.direction.sub(c),A.direction.transformDirection(S),M++}else if(L.isRectAreaLight){const A=s.rectArea[E];A.position.setFromMatrixPosition(L.matrixWorld),A.position.applyMatrix4(S),h.identity(),f.copy(L.matrixWorld),f.premultiply(S),h.extractRotation(f),A.halfWidth.set(L.width*.5,0,0),A.halfHeight.set(0,L.height*.5,0),A.halfWidth.applyMatrix4(h),A.halfHeight.applyMatrix4(h),E++}else if(L.isPointLight){const A=s.point[x];A.position.setFromMatrixPosition(L.matrixWorld),A.position.applyMatrix4(S),x++}else if(L.isHemisphereLight){const A=s.hemi[T];A.direction.setFromMatrixPosition(L.matrixWorld),A.direction.transformDirection(S),T++}}}return{setup:d,setupView:p,state:s}}function rx(o){const e=new XR(o),a=[],s=[];function c(v){_.camera=v,a.length=0,s.length=0}function f(v){a.push(v)}function h(v){s.push(v)}function d(){e.setup(a)}function p(v){e.setupView(a,v)}const _={lightsArray:a,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:c,state:_,setupLights:d,setupLightsView:p,pushLight:f,pushShadow:h}}function jR(o){let e=new WeakMap;function a(c,f=0){const h=e.get(c);let d;return h===void 0?(d=new rx(o),e.set(c,[d])):f>=h.length?(d=new rx(o),h.push(d)):d=h[f],d}function s(){e=new WeakMap}return{get:a,dispose:s}}const qR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,YR=`uniform sampler2D shadow_pass;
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
}`;function WR(o,e,a){let s=new zp;const c=new Le,f=new Le,h=new an,d=new xb({depthPacking:D1}),p=new yb,_={},v=a.maxTextureSize,m={[cr]:Kn,[Kn]:cr,[Ma]:Ma},x=new ur({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:qR,fragmentShader:YR}),M=x.clone();M.defines.HORIZONTAL_PASS=1;const E=new Si;E.setAttribute("position",new Zi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new Li(E,x),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=px;let y=this.type;this.render=function(F,P,G){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||F.length===0)return;const R=o.getRenderTarget(),w=o.getActiveCubeFace(),B=o.getActiveMipmapLevel(),ot=o.state;ot.setBlending(or),ot.buffers.color.setClear(1,1,1,1),ot.buffers.depth.setTest(!0),ot.setScissorTest(!1);const rt=y!==Sa&&this.type===Sa,Q=y===Sa&&this.type!==Sa;for(let ut=0,j=F.length;ut<j;ut++){const st=F[ut],J=st.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",st,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;c.copy(J.mapSize);const xt=J.getFrameExtents();if(c.multiply(xt),f.copy(J.mapSize),(c.x>v||c.y>v)&&(c.x>v&&(f.x=Math.floor(v/xt.x),c.x=f.x*xt.x,J.mapSize.x=f.x),c.y>v&&(f.y=Math.floor(v/xt.y),c.y=f.y*xt.y,J.mapSize.y=f.y)),J.map===null||rt===!0||Q===!0){const Bt=this.type!==Sa?{minFilter:Oi,magFilter:Oi}:{};J.map!==null&&J.map.dispose(),J.map=new Wr(c.x,c.y,Bt),J.map.texture.name=st.name+".shadowMap",J.camera.updateProjectionMatrix()}o.setRenderTarget(J.map),o.clear();const St=J.getViewportCount();for(let Bt=0;Bt<St;Bt++){const ae=J.getViewport(Bt);h.set(f.x*ae.x,f.y*ae.y,f.x*ae.z,f.y*ae.w),ot.viewport(h),J.updateMatrices(st,Bt),s=J.getFrustum(),A(P,G,J.camera,st,this.type)}J.isPointLightShadow!==!0&&this.type===Sa&&O(J,G),J.needsUpdate=!1}y=this.type,S.needsUpdate=!1,o.setRenderTarget(R,w,B)};function O(F,P){const G=e.update(T);x.defines.VSM_SAMPLES!==F.blurSamples&&(x.defines.VSM_SAMPLES=F.blurSamples,M.defines.VSM_SAMPLES=F.blurSamples,x.needsUpdate=!0,M.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new Wr(c.x,c.y)),x.uniforms.shadow_pass.value=F.map.texture,x.uniforms.resolution.value=F.mapSize,x.uniforms.radius.value=F.radius,o.setRenderTarget(F.mapPass),o.clear(),o.renderBufferDirect(P,null,G,x,T,null),M.uniforms.shadow_pass.value=F.mapPass.texture,M.uniforms.resolution.value=F.mapSize,M.uniforms.radius.value=F.radius,o.setRenderTarget(F.map),o.clear(),o.renderBufferDirect(P,null,G,M,T,null)}function L(F,P,G,R){let w=null;const B=G.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(B!==void 0)w=B;else if(w=G.isPointLight===!0?p:d,o.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const ot=w.uuid,rt=P.uuid;let Q=_[ot];Q===void 0&&(Q={},_[ot]=Q);let ut=Q[rt];ut===void 0&&(ut=w.clone(),Q[rt]=ut,P.addEventListener("dispose",X)),w=ut}if(w.visible=P.visible,w.wireframe=P.wireframe,R===Sa?w.side=P.shadowSide!==null?P.shadowSide:P.side:w.side=P.shadowSide!==null?P.shadowSide:m[P.side],w.alphaMap=P.alphaMap,w.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,w.map=P.map,w.clipShadows=P.clipShadows,w.clippingPlanes=P.clippingPlanes,w.clipIntersection=P.clipIntersection,w.displacementMap=P.displacementMap,w.displacementScale=P.displacementScale,w.displacementBias=P.displacementBias,w.wireframeLinewidth=P.wireframeLinewidth,w.linewidth=P.linewidth,G.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const ot=o.properties.get(w);ot.light=G}return w}function A(F,P,G,R,w){if(F.visible===!1)return;if(F.layers.test(P.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&w===Sa)&&(!F.frustumCulled||s.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,F.matrixWorld);const rt=e.update(F),Q=F.material;if(Array.isArray(Q)){const ut=rt.groups;for(let j=0,st=ut.length;j<st;j++){const J=ut[j],xt=Q[J.materialIndex];if(xt&&xt.visible){const St=L(F,xt,R,w);F.onBeforeShadow(o,F,P,G,rt,St,J),o.renderBufferDirect(G,null,rt,St,F,J),F.onAfterShadow(o,F,P,G,rt,St,J)}}}else if(Q.visible){const ut=L(F,Q,R,w);F.onBeforeShadow(o,F,P,G,rt,ut,null),o.renderBufferDirect(G,null,rt,ut,F,null),F.onAfterShadow(o,F,P,G,rt,ut,null)}}const ot=F.children;for(let rt=0,Q=ot.length;rt<Q;rt++)A(ot[rt],P,G,R,w)}function X(F){F.target.removeEventListener("dispose",X);for(const G in _){const R=_[G],w=F.target.uuid;w in R&&(R[w].dispose(),delete R[w])}}}const ZR={[Gd]:Vd,[kd]:qd,[Xd]:Yd,[Js]:jd,[Vd]:Gd,[qd]:kd,[Yd]:Xd,[jd]:Js};function KR(o,e){function a(){let k=!1;const Pt=new an;let ft=null;const vt=new an(0,0,0,0);return{setMask:function(Ot){ft!==Ot&&!k&&(o.colorMask(Ot,Ot,Ot,Ot),ft=Ot)},setLocked:function(Ot){k=Ot},setClear:function(Ot,zt,le,Ke,vn){vn===!0&&(Ot*=Ke,zt*=Ke,le*=Ke),Pt.set(Ot,zt,le,Ke),vt.equals(Pt)===!1&&(o.clearColor(Ot,zt,le,Ke),vt.copy(Pt))},reset:function(){k=!1,ft=null,vt.set(-1,0,0,0)}}}function s(){let k=!1,Pt=!1,ft=null,vt=null,Ot=null;return{setReversed:function(zt){if(Pt!==zt){const le=e.get("EXT_clip_control");zt?le.clipControlEXT(le.LOWER_LEFT_EXT,le.ZERO_TO_ONE_EXT):le.clipControlEXT(le.LOWER_LEFT_EXT,le.NEGATIVE_ONE_TO_ONE_EXT),Pt=zt;const Ke=Ot;Ot=null,this.setClear(Ke)}},getReversed:function(){return Pt},setTest:function(zt){zt?ht(o.DEPTH_TEST):bt(o.DEPTH_TEST)},setMask:function(zt){ft!==zt&&!k&&(o.depthMask(zt),ft=zt)},setFunc:function(zt){if(Pt&&(zt=ZR[zt]),vt!==zt){switch(zt){case Gd:o.depthFunc(o.NEVER);break;case Vd:o.depthFunc(o.ALWAYS);break;case kd:o.depthFunc(o.LESS);break;case Js:o.depthFunc(o.LEQUAL);break;case Xd:o.depthFunc(o.EQUAL);break;case jd:o.depthFunc(o.GEQUAL);break;case qd:o.depthFunc(o.GREATER);break;case Yd:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}vt=zt}},setLocked:function(zt){k=zt},setClear:function(zt){Ot!==zt&&(Pt&&(zt=1-zt),o.clearDepth(zt),Ot=zt)},reset:function(){k=!1,ft=null,vt=null,Ot=null,Pt=!1}}}function c(){let k=!1,Pt=null,ft=null,vt=null,Ot=null,zt=null,le=null,Ke=null,vn=null;return{setTest:function(Te){k||(Te?ht(o.STENCIL_TEST):bt(o.STENCIL_TEST))},setMask:function(Te){Pt!==Te&&!k&&(o.stencilMask(Te),Pt=Te)},setFunc:function(Te,We,xn){(ft!==Te||vt!==We||Ot!==xn)&&(o.stencilFunc(Te,We,xn),ft=Te,vt=We,Ot=xn)},setOp:function(Te,We,xn){(zt!==Te||le!==We||Ke!==xn)&&(o.stencilOp(Te,We,xn),zt=Te,le=We,Ke=xn)},setLocked:function(Te){k=Te},setClear:function(Te){vn!==Te&&(o.clearStencil(Te),vn=Te)},reset:function(){k=!1,Pt=null,ft=null,vt=null,Ot=null,zt=null,le=null,Ke=null,vn=null}}}const f=new a,h=new s,d=new c,p=new WeakMap,_=new WeakMap;let v={},m={},x=new WeakMap,M=[],E=null,T=!1,S=null,y=null,O=null,L=null,A=null,X=null,F=null,P=new Ee(0,0,0),G=0,R=!1,w=null,B=null,ot=null,rt=null,Q=null;const ut=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let j=!1,st=0;const J=o.getParameter(o.VERSION);J.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(J)[1]),j=st>=1):J.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),j=st>=2);let xt=null,St={};const Bt=o.getParameter(o.SCISSOR_BOX),ae=o.getParameter(o.VIEWPORT),be=new an().fromArray(Bt),D=new an().fromArray(ae);function Z(k,Pt,ft,vt){const Ot=new Uint8Array(4),zt=o.createTexture();o.bindTexture(k,zt),o.texParameteri(k,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(k,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let le=0;le<ft;le++)k===o.TEXTURE_3D||k===o.TEXTURE_2D_ARRAY?o.texImage3D(Pt,0,o.RGBA,1,1,vt,0,o.RGBA,o.UNSIGNED_BYTE,Ot):o.texImage2D(Pt+le,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ot);return zt}const _t={};_t[o.TEXTURE_2D]=Z(o.TEXTURE_2D,o.TEXTURE_2D,1),_t[o.TEXTURE_CUBE_MAP]=Z(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[o.TEXTURE_2D_ARRAY]=Z(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),_t[o.TEXTURE_3D]=Z(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),ht(o.DEPTH_TEST),h.setFunc(Js),oe(!1),Qt(rv),ht(o.CULL_FACE),V(or);function ht(k){v[k]!==!0&&(o.enable(k),v[k]=!0)}function bt(k){v[k]!==!1&&(o.disable(k),v[k]=!1)}function kt(k,Pt){return m[k]!==Pt?(o.bindFramebuffer(k,Pt),m[k]=Pt,k===o.DRAW_FRAMEBUFFER&&(m[o.FRAMEBUFFER]=Pt),k===o.FRAMEBUFFER&&(m[o.DRAW_FRAMEBUFFER]=Pt),!0):!1}function Nt(k,Pt){let ft=M,vt=!1;if(k){ft=x.get(Pt),ft===void 0&&(ft=[],x.set(Pt,ft));const Ot=k.textures;if(ft.length!==Ot.length||ft[0]!==o.COLOR_ATTACHMENT0){for(let zt=0,le=Ot.length;zt<le;zt++)ft[zt]=o.COLOR_ATTACHMENT0+zt;ft.length=Ot.length,vt=!0}}else ft[0]!==o.BACK&&(ft[0]=o.BACK,vt=!0);vt&&o.drawBuffers(ft)}function Rt(k){return E!==k?(o.useProgram(k),E=k,!0):!1}const It={[kr]:o.FUNC_ADD,[i1]:o.FUNC_SUBTRACT,[a1]:o.FUNC_REVERSE_SUBTRACT};It[r1]=o.MIN,It[s1]=o.MAX;const se={[o1]:o.ZERO,[l1]:o.ONE,[c1]:o.SRC_COLOR,[Fd]:o.SRC_ALPHA,[m1]:o.SRC_ALPHA_SATURATE,[d1]:o.DST_COLOR,[f1]:o.DST_ALPHA,[u1]:o.ONE_MINUS_SRC_COLOR,[Hd]:o.ONE_MINUS_SRC_ALPHA,[p1]:o.ONE_MINUS_DST_COLOR,[h1]:o.ONE_MINUS_DST_ALPHA,[g1]:o.CONSTANT_COLOR,[_1]:o.ONE_MINUS_CONSTANT_COLOR,[v1]:o.CONSTANT_ALPHA,[x1]:o.ONE_MINUS_CONSTANT_ALPHA};function V(k,Pt,ft,vt,Ot,zt,le,Ke,vn,Te){if(k===or){T===!0&&(bt(o.BLEND),T=!1);return}if(T===!1&&(ht(o.BLEND),T=!0),k!==n1){if(k!==S||Te!==R){if((y!==kr||A!==kr)&&(o.blendEquation(o.FUNC_ADD),y=kr,A=kr),Te)switch(k){case Ks:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case sv:o.blendFunc(o.ONE,o.ONE);break;case ov:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case lv:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Ks:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case sv:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case ov:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case lv:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}O=null,L=null,X=null,F=null,P.set(0,0,0),G=0,S=k,R=Te}return}Ot=Ot||Pt,zt=zt||ft,le=le||vt,(Pt!==y||Ot!==A)&&(o.blendEquationSeparate(It[Pt],It[Ot]),y=Pt,A=Ot),(ft!==O||vt!==L||zt!==X||le!==F)&&(o.blendFuncSeparate(se[ft],se[vt],se[zt],se[le]),O=ft,L=vt,X=zt,F=le),(Ke.equals(P)===!1||vn!==G)&&(o.blendColor(Ke.r,Ke.g,Ke.b,vn),P.copy(Ke),G=vn),S=k,R=!1}function dn(k,Pt){k.side===Ma?bt(o.CULL_FACE):ht(o.CULL_FACE);let ft=k.side===Kn;Pt&&(ft=!ft),oe(ft),k.blending===Ks&&k.transparent===!1?V(or):V(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),h.setFunc(k.depthFunc),h.setTest(k.depthTest),h.setMask(k.depthWrite),f.setMask(k.colorWrite);const vt=k.stencilWrite;d.setTest(vt),vt&&(d.setMask(k.stencilWriteMask),d.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),d.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),xe(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ht(o.SAMPLE_ALPHA_TO_COVERAGE):bt(o.SAMPLE_ALPHA_TO_COVERAGE)}function oe(k){w!==k&&(k?o.frontFace(o.CW):o.frontFace(o.CCW),w=k)}function Qt(k){k!==$E?(ht(o.CULL_FACE),k!==B&&(k===rv?o.cullFace(o.BACK):k===t1?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):bt(o.CULL_FACE),B=k}function Ct(k){k!==ot&&(j&&o.lineWidth(k),ot=k)}function xe(k,Pt,ft){k?(ht(o.POLYGON_OFFSET_FILL),(rt!==Pt||Q!==ft)&&(o.polygonOffset(Pt,ft),rt=Pt,Q=ft)):bt(o.POLYGON_OFFSET_FILL)}function qt(k){k?ht(o.SCISSOR_TEST):bt(o.SCISSOR_TEST)}function U(k){k===void 0&&(k=o.TEXTURE0+ut-1),xt!==k&&(o.activeTexture(k),xt=k)}function C(k,Pt,ft){ft===void 0&&(xt===null?ft=o.TEXTURE0+ut-1:ft=xt);let vt=St[ft];vt===void 0&&(vt={type:void 0,texture:void 0},St[ft]=vt),(vt.type!==k||vt.texture!==Pt)&&(xt!==ft&&(o.activeTexture(ft),xt=ft),o.bindTexture(k,Pt||_t[k]),vt.type=k,vt.texture=Pt)}function it(){const k=St[xt];k!==void 0&&k.type!==void 0&&(o.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function gt(){try{o.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function yt(){try{o.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function mt(){try{o.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function jt(){try{o.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Lt(){try{o.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Wt(){try{o.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function $t(){try{o.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Mt(){try{o.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Vt(){try{o.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function te(){try{o.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ne(k){be.equals(k)===!1&&(o.scissor(k.x,k.y,k.z,k.w),be.copy(k))}function Gt(k){D.equals(k)===!1&&(o.viewport(k.x,k.y,k.z,k.w),D.copy(k))}function me(k,Pt){let ft=_.get(Pt);ft===void 0&&(ft=new WeakMap,_.set(Pt,ft));let vt=ft.get(k);vt===void 0&&(vt=o.getUniformBlockIndex(Pt,k.name),ft.set(k,vt))}function ce(k,Pt){const vt=_.get(Pt).get(k);p.get(Pt)!==vt&&(o.uniformBlockBinding(Pt,vt,k.__bindingPointIndex),p.set(Pt,vt))}function Be(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},xt=null,St={},m={},x=new WeakMap,M=[],E=null,T=!1,S=null,y=null,O=null,L=null,A=null,X=null,F=null,P=new Ee(0,0,0),G=0,R=!1,w=null,B=null,ot=null,rt=null,Q=null,be.set(0,0,o.canvas.width,o.canvas.height),D.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:ht,disable:bt,bindFramebuffer:kt,drawBuffers:Nt,useProgram:Rt,setBlending:V,setMaterial:dn,setFlipSided:oe,setCullFace:Qt,setLineWidth:Ct,setPolygonOffset:xe,setScissorTest:qt,activeTexture:U,bindTexture:C,unbindTexture:it,compressedTexImage2D:gt,compressedTexImage3D:yt,texImage2D:Vt,texImage3D:te,updateUBOMapping:me,uniformBlockBinding:ce,texStorage2D:$t,texStorage3D:Mt,texSubImage2D:mt,texSubImage3D:jt,compressedTexSubImage2D:Lt,compressedTexSubImage3D:Wt,scissor:ne,viewport:Gt,reset:Be}}function QR(o,e,a,s,c,f,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),_=new Le,v=new WeakMap;let m;const x=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(U,C){return M?new OffscreenCanvas(U,C):xu("canvas")}function T(U,C,it){let gt=1;const yt=qt(U);if((yt.width>it||yt.height>it)&&(gt=it/Math.max(yt.width,yt.height)),gt<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const mt=Math.floor(gt*yt.width),jt=Math.floor(gt*yt.height);m===void 0&&(m=E(mt,jt));const Lt=C?E(mt,jt):m;return Lt.width=mt,Lt.height=jt,Lt.getContext("2d").drawImage(U,0,0,mt,jt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+mt+"x"+jt+")."),Lt}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),U;return U}function S(U){return U.generateMipmaps}function y(U){o.generateMipmap(U)}function O(U){return U.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?o.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function L(U,C,it,gt,yt=!1){if(U!==null){if(o[U]!==void 0)return o[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let mt=C;if(C===o.RED&&(it===o.FLOAT&&(mt=o.R32F),it===o.HALF_FLOAT&&(mt=o.R16F),it===o.UNSIGNED_BYTE&&(mt=o.R8)),C===o.RED_INTEGER&&(it===o.UNSIGNED_BYTE&&(mt=o.R8UI),it===o.UNSIGNED_SHORT&&(mt=o.R16UI),it===o.UNSIGNED_INT&&(mt=o.R32UI),it===o.BYTE&&(mt=o.R8I),it===o.SHORT&&(mt=o.R16I),it===o.INT&&(mt=o.R32I)),C===o.RG&&(it===o.FLOAT&&(mt=o.RG32F),it===o.HALF_FLOAT&&(mt=o.RG16F),it===o.UNSIGNED_BYTE&&(mt=o.RG8)),C===o.RG_INTEGER&&(it===o.UNSIGNED_BYTE&&(mt=o.RG8UI),it===o.UNSIGNED_SHORT&&(mt=o.RG16UI),it===o.UNSIGNED_INT&&(mt=o.RG32UI),it===o.BYTE&&(mt=o.RG8I),it===o.SHORT&&(mt=o.RG16I),it===o.INT&&(mt=o.RG32I)),C===o.RGB_INTEGER&&(it===o.UNSIGNED_BYTE&&(mt=o.RGB8UI),it===o.UNSIGNED_SHORT&&(mt=o.RGB16UI),it===o.UNSIGNED_INT&&(mt=o.RGB32UI),it===o.BYTE&&(mt=o.RGB8I),it===o.SHORT&&(mt=o.RGB16I),it===o.INT&&(mt=o.RGB32I)),C===o.RGBA_INTEGER&&(it===o.UNSIGNED_BYTE&&(mt=o.RGBA8UI),it===o.UNSIGNED_SHORT&&(mt=o.RGBA16UI),it===o.UNSIGNED_INT&&(mt=o.RGBA32UI),it===o.BYTE&&(mt=o.RGBA8I),it===o.SHORT&&(mt=o.RGBA16I),it===o.INT&&(mt=o.RGBA32I)),C===o.RGB&&it===o.UNSIGNED_INT_5_9_9_9_REV&&(mt=o.RGB9_E5),C===o.RGBA){const jt=yt?_u:De.getTransfer(gt);it===o.FLOAT&&(mt=o.RGBA32F),it===o.HALF_FLOAT&&(mt=o.RGBA16F),it===o.UNSIGNED_BYTE&&(mt=jt===He?o.SRGB8_ALPHA8:o.RGBA8),it===o.UNSIGNED_SHORT_4_4_4_4&&(mt=o.RGBA4),it===o.UNSIGNED_SHORT_5_5_5_1&&(mt=o.RGB5_A1)}return(mt===o.R16F||mt===o.R32F||mt===o.RG16F||mt===o.RG32F||mt===o.RGBA16F||mt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),mt}function A(U,C){let it;return U?C===null||C===Yr||C===ul?it=o.DEPTH24_STENCIL8:C===Ea?it=o.DEPTH32F_STENCIL8:C===cl&&(it=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Yr||C===ul?it=o.DEPTH_COMPONENT24:C===Ea?it=o.DEPTH_COMPONENT32F:C===cl&&(it=o.DEPTH_COMPONENT16),it}function X(U,C){return S(U)===!0||U.isFramebufferTexture&&U.minFilter!==Oi&&U.minFilter!==Wi?Math.log2(Math.max(C.width,C.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?C.mipmaps.length:1}function F(U){const C=U.target;C.removeEventListener("dispose",F),G(C),C.isVideoTexture&&v.delete(C)}function P(U){const C=U.target;C.removeEventListener("dispose",P),w(C)}function G(U){const C=s.get(U);if(C.__webglInit===void 0)return;const it=U.source,gt=x.get(it);if(gt){const yt=gt[C.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&R(U),Object.keys(gt).length===0&&x.delete(it)}s.remove(U)}function R(U){const C=s.get(U);o.deleteTexture(C.__webglTexture);const it=U.source,gt=x.get(it);delete gt[C.__cacheKey],h.memory.textures--}function w(U){const C=s.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),s.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(C.__webglFramebuffer[gt]))for(let yt=0;yt<C.__webglFramebuffer[gt].length;yt++)o.deleteFramebuffer(C.__webglFramebuffer[gt][yt]);else o.deleteFramebuffer(C.__webglFramebuffer[gt]);C.__webglDepthbuffer&&o.deleteRenderbuffer(C.__webglDepthbuffer[gt])}else{if(Array.isArray(C.__webglFramebuffer))for(let gt=0;gt<C.__webglFramebuffer.length;gt++)o.deleteFramebuffer(C.__webglFramebuffer[gt]);else o.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&o.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&o.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let gt=0;gt<C.__webglColorRenderbuffer.length;gt++)C.__webglColorRenderbuffer[gt]&&o.deleteRenderbuffer(C.__webglColorRenderbuffer[gt]);C.__webglDepthRenderbuffer&&o.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const it=U.textures;for(let gt=0,yt=it.length;gt<yt;gt++){const mt=s.get(it[gt]);mt.__webglTexture&&(o.deleteTexture(mt.__webglTexture),h.memory.textures--),s.remove(it[gt])}s.remove(U)}let B=0;function ot(){B=0}function rt(){const U=B;return U>=c.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+c.maxTextures),B+=1,U}function Q(U){const C=[];return C.push(U.wrapS),C.push(U.wrapT),C.push(U.wrapR||0),C.push(U.magFilter),C.push(U.minFilter),C.push(U.anisotropy),C.push(U.internalFormat),C.push(U.format),C.push(U.type),C.push(U.generateMipmaps),C.push(U.premultiplyAlpha),C.push(U.flipY),C.push(U.unpackAlignment),C.push(U.colorSpace),C.join()}function ut(U,C){const it=s.get(U);if(U.isVideoTexture&&Ct(U),U.isRenderTargetTexture===!1&&U.version>0&&it.__version!==U.version){const gt=U.image;if(gt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{D(it,U,C);return}}a.bindTexture(o.TEXTURE_2D,it.__webglTexture,o.TEXTURE0+C)}function j(U,C){const it=s.get(U);if(U.version>0&&it.__version!==U.version){D(it,U,C);return}a.bindTexture(o.TEXTURE_2D_ARRAY,it.__webglTexture,o.TEXTURE0+C)}function st(U,C){const it=s.get(U);if(U.version>0&&it.__version!==U.version){D(it,U,C);return}a.bindTexture(o.TEXTURE_3D,it.__webglTexture,o.TEXTURE0+C)}function J(U,C){const it=s.get(U);if(U.version>0&&it.__version!==U.version){Z(it,U,C);return}a.bindTexture(o.TEXTURE_CUBE_MAP,it.__webglTexture,o.TEXTURE0+C)}const xt={[Kd]:o.REPEAT,[jr]:o.CLAMP_TO_EDGE,[Qd]:o.MIRRORED_REPEAT},St={[Oi]:o.NEAREST,[w1]:o.NEAREST_MIPMAP_NEAREST,[Gc]:o.NEAREST_MIPMAP_LINEAR,[Wi]:o.LINEAR,[od]:o.LINEAR_MIPMAP_NEAREST,[qr]:o.LINEAR_MIPMAP_LINEAR},Bt={[L1]:o.NEVER,[F1]:o.ALWAYS,[O1]:o.LESS,[Ax]:o.LEQUAL,[P1]:o.EQUAL,[B1]:o.GEQUAL,[z1]:o.GREATER,[I1]:o.NOTEQUAL};function ae(U,C){if(C.type===Ea&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Wi||C.magFilter===od||C.magFilter===Gc||C.magFilter===qr||C.minFilter===Wi||C.minFilter===od||C.minFilter===Gc||C.minFilter===qr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(U,o.TEXTURE_WRAP_S,xt[C.wrapS]),o.texParameteri(U,o.TEXTURE_WRAP_T,xt[C.wrapT]),(U===o.TEXTURE_3D||U===o.TEXTURE_2D_ARRAY)&&o.texParameteri(U,o.TEXTURE_WRAP_R,xt[C.wrapR]),o.texParameteri(U,o.TEXTURE_MAG_FILTER,St[C.magFilter]),o.texParameteri(U,o.TEXTURE_MIN_FILTER,St[C.minFilter]),C.compareFunction&&(o.texParameteri(U,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(U,o.TEXTURE_COMPARE_FUNC,Bt[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Oi||C.minFilter!==Gc&&C.minFilter!==qr||C.type===Ea&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||s.get(C).__currentAnisotropy){const it=e.get("EXT_texture_filter_anisotropic");o.texParameterf(U,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,c.getMaxAnisotropy())),s.get(C).__currentAnisotropy=C.anisotropy}}}function be(U,C){let it=!1;U.__webglInit===void 0&&(U.__webglInit=!0,C.addEventListener("dispose",F));const gt=C.source;let yt=x.get(gt);yt===void 0&&(yt={},x.set(gt,yt));const mt=Q(C);if(mt!==U.__cacheKey){yt[mt]===void 0&&(yt[mt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,it=!0),yt[mt].usedTimes++;const jt=yt[U.__cacheKey];jt!==void 0&&(yt[U.__cacheKey].usedTimes--,jt.usedTimes===0&&R(C)),U.__cacheKey=mt,U.__webglTexture=yt[mt].texture}return it}function D(U,C,it){let gt=o.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(gt=o.TEXTURE_2D_ARRAY),C.isData3DTexture&&(gt=o.TEXTURE_3D);const yt=be(U,C),mt=C.source;a.bindTexture(gt,U.__webglTexture,o.TEXTURE0+it);const jt=s.get(mt);if(mt.version!==jt.__version||yt===!0){a.activeTexture(o.TEXTURE0+it);const Lt=De.getPrimaries(De.workingColorSpace),Wt=C.colorSpace===sr?null:De.getPrimaries(C.colorSpace),$t=C.colorSpace===sr||Lt===Wt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,C.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,C.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let Mt=T(C.image,!1,c.maxTextureSize);Mt=xe(C,Mt);const Vt=f.convert(C.format,C.colorSpace),te=f.convert(C.type);let ne=L(C.internalFormat,Vt,te,C.colorSpace,C.isVideoTexture);ae(gt,C);let Gt;const me=C.mipmaps,ce=C.isVideoTexture!==!0,Be=jt.__version===void 0||yt===!0,k=mt.dataReady,Pt=X(C,Mt);if(C.isDepthTexture)ne=A(C.format===hl,C.type),Be&&(ce?a.texStorage2D(o.TEXTURE_2D,1,ne,Mt.width,Mt.height):a.texImage2D(o.TEXTURE_2D,0,ne,Mt.width,Mt.height,0,Vt,te,null));else if(C.isDataTexture)if(me.length>0){ce&&Be&&a.texStorage2D(o.TEXTURE_2D,Pt,ne,me[0].width,me[0].height);for(let ft=0,vt=me.length;ft<vt;ft++)Gt=me[ft],ce?k&&a.texSubImage2D(o.TEXTURE_2D,ft,0,0,Gt.width,Gt.height,Vt,te,Gt.data):a.texImage2D(o.TEXTURE_2D,ft,ne,Gt.width,Gt.height,0,Vt,te,Gt.data);C.generateMipmaps=!1}else ce?(Be&&a.texStorage2D(o.TEXTURE_2D,Pt,ne,Mt.width,Mt.height),k&&a.texSubImage2D(o.TEXTURE_2D,0,0,0,Mt.width,Mt.height,Vt,te,Mt.data)):a.texImage2D(o.TEXTURE_2D,0,ne,Mt.width,Mt.height,0,Vt,te,Mt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){ce&&Be&&a.texStorage3D(o.TEXTURE_2D_ARRAY,Pt,ne,me[0].width,me[0].height,Mt.depth);for(let ft=0,vt=me.length;ft<vt;ft++)if(Gt=me[ft],C.format!==Ui)if(Vt!==null)if(ce){if(k)if(C.layerUpdates.size>0){const Ot=Pv(Gt.width,Gt.height,C.format,C.type);for(const zt of C.layerUpdates){const le=Gt.data.subarray(zt*Ot/Gt.data.BYTES_PER_ELEMENT,(zt+1)*Ot/Gt.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ft,0,0,zt,Gt.width,Gt.height,1,Vt,le)}C.clearLayerUpdates()}else a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ft,0,0,0,Gt.width,Gt.height,Mt.depth,Vt,Gt.data)}else a.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ft,ne,Gt.width,Gt.height,Mt.depth,0,Gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?k&&a.texSubImage3D(o.TEXTURE_2D_ARRAY,ft,0,0,0,Gt.width,Gt.height,Mt.depth,Vt,te,Gt.data):a.texImage3D(o.TEXTURE_2D_ARRAY,ft,ne,Gt.width,Gt.height,Mt.depth,0,Vt,te,Gt.data)}else{ce&&Be&&a.texStorage2D(o.TEXTURE_2D,Pt,ne,me[0].width,me[0].height);for(let ft=0,vt=me.length;ft<vt;ft++)Gt=me[ft],C.format!==Ui?Vt!==null?ce?k&&a.compressedTexSubImage2D(o.TEXTURE_2D,ft,0,0,Gt.width,Gt.height,Vt,Gt.data):a.compressedTexImage2D(o.TEXTURE_2D,ft,ne,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?k&&a.texSubImage2D(o.TEXTURE_2D,ft,0,0,Gt.width,Gt.height,Vt,te,Gt.data):a.texImage2D(o.TEXTURE_2D,ft,ne,Gt.width,Gt.height,0,Vt,te,Gt.data)}else if(C.isDataArrayTexture)if(ce){if(Be&&a.texStorage3D(o.TEXTURE_2D_ARRAY,Pt,ne,Mt.width,Mt.height,Mt.depth),k)if(C.layerUpdates.size>0){const ft=Pv(Mt.width,Mt.height,C.format,C.type);for(const vt of C.layerUpdates){const Ot=Mt.data.subarray(vt*ft/Mt.data.BYTES_PER_ELEMENT,(vt+1)*ft/Mt.data.BYTES_PER_ELEMENT);a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,vt,Mt.width,Mt.height,1,Vt,te,Ot)}C.clearLayerUpdates()}else a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,Vt,te,Mt.data)}else a.texImage3D(o.TEXTURE_2D_ARRAY,0,ne,Mt.width,Mt.height,Mt.depth,0,Vt,te,Mt.data);else if(C.isData3DTexture)ce?(Be&&a.texStorage3D(o.TEXTURE_3D,Pt,ne,Mt.width,Mt.height,Mt.depth),k&&a.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,Vt,te,Mt.data)):a.texImage3D(o.TEXTURE_3D,0,ne,Mt.width,Mt.height,Mt.depth,0,Vt,te,Mt.data);else if(C.isFramebufferTexture){if(Be)if(ce)a.texStorage2D(o.TEXTURE_2D,Pt,ne,Mt.width,Mt.height);else{let ft=Mt.width,vt=Mt.height;for(let Ot=0;Ot<Pt;Ot++)a.texImage2D(o.TEXTURE_2D,Ot,ne,ft,vt,0,Vt,te,null),ft>>=1,vt>>=1}}else if(me.length>0){if(ce&&Be){const ft=qt(me[0]);a.texStorage2D(o.TEXTURE_2D,Pt,ne,ft.width,ft.height)}for(let ft=0,vt=me.length;ft<vt;ft++)Gt=me[ft],ce?k&&a.texSubImage2D(o.TEXTURE_2D,ft,0,0,Vt,te,Gt):a.texImage2D(o.TEXTURE_2D,ft,ne,Vt,te,Gt);C.generateMipmaps=!1}else if(ce){if(Be){const ft=qt(Mt);a.texStorage2D(o.TEXTURE_2D,Pt,ne,ft.width,ft.height)}k&&a.texSubImage2D(o.TEXTURE_2D,0,0,0,Vt,te,Mt)}else a.texImage2D(o.TEXTURE_2D,0,ne,Vt,te,Mt);S(C)&&y(gt),jt.__version=mt.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function Z(U,C,it){if(C.image.length!==6)return;const gt=be(U,C),yt=C.source;a.bindTexture(o.TEXTURE_CUBE_MAP,U.__webglTexture,o.TEXTURE0+it);const mt=s.get(yt);if(yt.version!==mt.__version||gt===!0){a.activeTexture(o.TEXTURE0+it);const jt=De.getPrimaries(De.workingColorSpace),Lt=C.colorSpace===sr?null:De.getPrimaries(C.colorSpace),Wt=C.colorSpace===sr||jt===Lt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,C.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,C.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);const $t=C.isCompressedTexture||C.image[0].isCompressedTexture,Mt=C.image[0]&&C.image[0].isDataTexture,Vt=[];for(let vt=0;vt<6;vt++)!$t&&!Mt?Vt[vt]=T(C.image[vt],!0,c.maxCubemapSize):Vt[vt]=Mt?C.image[vt].image:C.image[vt],Vt[vt]=xe(C,Vt[vt]);const te=Vt[0],ne=f.convert(C.format,C.colorSpace),Gt=f.convert(C.type),me=L(C.internalFormat,ne,Gt,C.colorSpace),ce=C.isVideoTexture!==!0,Be=mt.__version===void 0||gt===!0,k=yt.dataReady;let Pt=X(C,te);ae(o.TEXTURE_CUBE_MAP,C);let ft;if($t){ce&&Be&&a.texStorage2D(o.TEXTURE_CUBE_MAP,Pt,me,te.width,te.height);for(let vt=0;vt<6;vt++){ft=Vt[vt].mipmaps;for(let Ot=0;Ot<ft.length;Ot++){const zt=ft[Ot];C.format!==Ui?ne!==null?ce?k&&a.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot,0,0,zt.width,zt.height,ne,zt.data):a.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot,me,zt.width,zt.height,0,zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ce?k&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot,0,0,zt.width,zt.height,ne,Gt,zt.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot,me,zt.width,zt.height,0,ne,Gt,zt.data)}}}else{if(ft=C.mipmaps,ce&&Be){ft.length>0&&Pt++;const vt=qt(Vt[0]);a.texStorage2D(o.TEXTURE_CUBE_MAP,Pt,me,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(Mt){ce?k&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Vt[vt].width,Vt[vt].height,ne,Gt,Vt[vt].data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,me,Vt[vt].width,Vt[vt].height,0,ne,Gt,Vt[vt].data);for(let Ot=0;Ot<ft.length;Ot++){const le=ft[Ot].image[vt].image;ce?k&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot+1,0,0,le.width,le.height,ne,Gt,le.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot+1,me,le.width,le.height,0,ne,Gt,le.data)}}else{ce?k&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,ne,Gt,Vt[vt]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,me,ne,Gt,Vt[vt]);for(let Ot=0;Ot<ft.length;Ot++){const zt=ft[Ot];ce?k&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot+1,0,0,ne,Gt,zt.image[vt]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ot+1,me,ne,Gt,zt.image[vt])}}}S(C)&&y(o.TEXTURE_CUBE_MAP),mt.__version=yt.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function _t(U,C,it,gt,yt,mt){const jt=f.convert(it.format,it.colorSpace),Lt=f.convert(it.type),Wt=L(it.internalFormat,jt,Lt,it.colorSpace),$t=s.get(C),Mt=s.get(it);if(Mt.__renderTarget=C,!$t.__hasExternalTextures){const Vt=Math.max(1,C.width>>mt),te=Math.max(1,C.height>>mt);yt===o.TEXTURE_3D||yt===o.TEXTURE_2D_ARRAY?a.texImage3D(yt,mt,Wt,Vt,te,C.depth,0,jt,Lt,null):a.texImage2D(yt,mt,Wt,Vt,te,0,jt,Lt,null)}a.bindFramebuffer(o.FRAMEBUFFER,U),Qt(C)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,gt,yt,Mt.__webglTexture,0,oe(C)):(yt===o.TEXTURE_2D||yt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,gt,yt,Mt.__webglTexture,mt),a.bindFramebuffer(o.FRAMEBUFFER,null)}function ht(U,C,it){if(o.bindRenderbuffer(o.RENDERBUFFER,U),C.depthBuffer){const gt=C.depthTexture,yt=gt&&gt.isDepthTexture?gt.type:null,mt=A(C.stencilBuffer,yt),jt=C.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Lt=oe(C);Qt(C)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Lt,mt,C.width,C.height):it?o.renderbufferStorageMultisample(o.RENDERBUFFER,Lt,mt,C.width,C.height):o.renderbufferStorage(o.RENDERBUFFER,mt,C.width,C.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,jt,o.RENDERBUFFER,U)}else{const gt=C.textures;for(let yt=0;yt<gt.length;yt++){const mt=gt[yt],jt=f.convert(mt.format,mt.colorSpace),Lt=f.convert(mt.type),Wt=L(mt.internalFormat,jt,Lt,mt.colorSpace),$t=oe(C);it&&Qt(C)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,$t,Wt,C.width,C.height):Qt(C)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,$t,Wt,C.width,C.height):o.renderbufferStorage(o.RENDERBUFFER,Wt,C.width,C.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function bt(U,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(a.bindFramebuffer(o.FRAMEBUFFER,U),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const gt=s.get(C.depthTexture);gt.__renderTarget=C,(!gt.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),ut(C.depthTexture,0);const yt=gt.__webglTexture,mt=oe(C);if(C.depthTexture.format===fl)Qt(C)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,yt,0,mt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,yt,0);else if(C.depthTexture.format===hl)Qt(C)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,yt,0,mt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,yt,0);else throw new Error("Unknown depthTexture format")}function kt(U){const C=s.get(U),it=U.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==U.depthTexture){const gt=U.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),gt){const yt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,gt.removeEventListener("dispose",yt)};gt.addEventListener("dispose",yt),C.__depthDisposeCallback=yt}C.__boundDepthTexture=gt}if(U.depthTexture&&!C.__autoAllocateDepthBuffer){if(it)throw new Error("target.depthTexture not supported in Cube render targets");const gt=U.texture.mipmaps;gt&&gt.length>0?bt(C.__webglFramebuffer[0],U):bt(C.__webglFramebuffer,U)}else if(it){C.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(a.bindFramebuffer(o.FRAMEBUFFER,C.__webglFramebuffer[gt]),C.__webglDepthbuffer[gt]===void 0)C.__webglDepthbuffer[gt]=o.createRenderbuffer(),ht(C.__webglDepthbuffer[gt],U,!1);else{const yt=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,mt=C.__webglDepthbuffer[gt];o.bindRenderbuffer(o.RENDERBUFFER,mt),o.framebufferRenderbuffer(o.FRAMEBUFFER,yt,o.RENDERBUFFER,mt)}}else{const gt=U.texture.mipmaps;if(gt&&gt.length>0?a.bindFramebuffer(o.FRAMEBUFFER,C.__webglFramebuffer[0]):a.bindFramebuffer(o.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=o.createRenderbuffer(),ht(C.__webglDepthbuffer,U,!1);else{const yt=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,mt=C.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,mt),o.framebufferRenderbuffer(o.FRAMEBUFFER,yt,o.RENDERBUFFER,mt)}}a.bindFramebuffer(o.FRAMEBUFFER,null)}function Nt(U,C,it){const gt=s.get(U);C!==void 0&&_t(gt.__webglFramebuffer,U,U.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),it!==void 0&&kt(U)}function Rt(U){const C=U.texture,it=s.get(U),gt=s.get(C);U.addEventListener("dispose",P);const yt=U.textures,mt=U.isWebGLCubeRenderTarget===!0,jt=yt.length>1;if(jt||(gt.__webglTexture===void 0&&(gt.__webglTexture=o.createTexture()),gt.__version=C.version,h.memory.textures++),mt){it.__webglFramebuffer=[];for(let Lt=0;Lt<6;Lt++)if(C.mipmaps&&C.mipmaps.length>0){it.__webglFramebuffer[Lt]=[];for(let Wt=0;Wt<C.mipmaps.length;Wt++)it.__webglFramebuffer[Lt][Wt]=o.createFramebuffer()}else it.__webglFramebuffer[Lt]=o.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){it.__webglFramebuffer=[];for(let Lt=0;Lt<C.mipmaps.length;Lt++)it.__webglFramebuffer[Lt]=o.createFramebuffer()}else it.__webglFramebuffer=o.createFramebuffer();if(jt)for(let Lt=0,Wt=yt.length;Lt<Wt;Lt++){const $t=s.get(yt[Lt]);$t.__webglTexture===void 0&&($t.__webglTexture=o.createTexture(),h.memory.textures++)}if(U.samples>0&&Qt(U)===!1){it.__webglMultisampledFramebuffer=o.createFramebuffer(),it.__webglColorRenderbuffer=[],a.bindFramebuffer(o.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let Lt=0;Lt<yt.length;Lt++){const Wt=yt[Lt];it.__webglColorRenderbuffer[Lt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,it.__webglColorRenderbuffer[Lt]);const $t=f.convert(Wt.format,Wt.colorSpace),Mt=f.convert(Wt.type),Vt=L(Wt.internalFormat,$t,Mt,Wt.colorSpace,U.isXRRenderTarget===!0),te=oe(U);o.renderbufferStorageMultisample(o.RENDERBUFFER,te,Vt,U.width,U.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Lt,o.RENDERBUFFER,it.__webglColorRenderbuffer[Lt])}o.bindRenderbuffer(o.RENDERBUFFER,null),U.depthBuffer&&(it.__webglDepthRenderbuffer=o.createRenderbuffer(),ht(it.__webglDepthRenderbuffer,U,!0)),a.bindFramebuffer(o.FRAMEBUFFER,null)}}if(mt){a.bindTexture(o.TEXTURE_CUBE_MAP,gt.__webglTexture),ae(o.TEXTURE_CUBE_MAP,C);for(let Lt=0;Lt<6;Lt++)if(C.mipmaps&&C.mipmaps.length>0)for(let Wt=0;Wt<C.mipmaps.length;Wt++)_t(it.__webglFramebuffer[Lt][Wt],U,C,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Wt);else _t(it.__webglFramebuffer[Lt],U,C,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0);S(C)&&y(o.TEXTURE_CUBE_MAP),a.unbindTexture()}else if(jt){for(let Lt=0,Wt=yt.length;Lt<Wt;Lt++){const $t=yt[Lt],Mt=s.get($t);a.bindTexture(o.TEXTURE_2D,Mt.__webglTexture),ae(o.TEXTURE_2D,$t),_t(it.__webglFramebuffer,U,$t,o.COLOR_ATTACHMENT0+Lt,o.TEXTURE_2D,0),S($t)&&y(o.TEXTURE_2D)}a.unbindTexture()}else{let Lt=o.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Lt=U.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),a.bindTexture(Lt,gt.__webglTexture),ae(Lt,C),C.mipmaps&&C.mipmaps.length>0)for(let Wt=0;Wt<C.mipmaps.length;Wt++)_t(it.__webglFramebuffer[Wt],U,C,o.COLOR_ATTACHMENT0,Lt,Wt);else _t(it.__webglFramebuffer,U,C,o.COLOR_ATTACHMENT0,Lt,0);S(C)&&y(Lt),a.unbindTexture()}U.depthBuffer&&kt(U)}function It(U){const C=U.textures;for(let it=0,gt=C.length;it<gt;it++){const yt=C[it];if(S(yt)){const mt=O(U),jt=s.get(yt).__webglTexture;a.bindTexture(mt,jt),y(mt),a.unbindTexture()}}}const se=[],V=[];function dn(U){if(U.samples>0){if(Qt(U)===!1){const C=U.textures,it=U.width,gt=U.height;let yt=o.COLOR_BUFFER_BIT;const mt=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,jt=s.get(U),Lt=C.length>1;if(Lt)for(let $t=0;$t<C.length;$t++)a.bindFramebuffer(o.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+$t,o.RENDERBUFFER,null),a.bindFramebuffer(o.FRAMEBUFFER,jt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+$t,o.TEXTURE_2D,null,0);a.bindFramebuffer(o.READ_FRAMEBUFFER,jt.__webglMultisampledFramebuffer);const Wt=U.texture.mipmaps;Wt&&Wt.length>0?a.bindFramebuffer(o.DRAW_FRAMEBUFFER,jt.__webglFramebuffer[0]):a.bindFramebuffer(o.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let $t=0;$t<C.length;$t++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(yt|=o.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(yt|=o.STENCIL_BUFFER_BIT)),Lt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,jt.__webglColorRenderbuffer[$t]);const Mt=s.get(C[$t]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Mt,0)}o.blitFramebuffer(0,0,it,gt,0,0,it,gt,yt,o.NEAREST),p===!0&&(se.length=0,V.length=0,se.push(o.COLOR_ATTACHMENT0+$t),U.depthBuffer&&U.resolveDepthBuffer===!1&&(se.push(mt),V.push(mt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,V)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,se))}if(a.bindFramebuffer(o.READ_FRAMEBUFFER,null),a.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Lt)for(let $t=0;$t<C.length;$t++){a.bindFramebuffer(o.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+$t,o.RENDERBUFFER,jt.__webglColorRenderbuffer[$t]);const Mt=s.get(C[$t]).__webglTexture;a.bindFramebuffer(o.FRAMEBUFFER,jt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+$t,o.TEXTURE_2D,Mt,0)}a.bindFramebuffer(o.DRAW_FRAMEBUFFER,jt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&p){const C=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[C])}}}function oe(U){return Math.min(c.maxSamples,U.samples)}function Qt(U){const C=s.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Ct(U){const C=h.render.frame;v.get(U)!==C&&(v.set(U,C),U.update())}function xe(U,C){const it=U.colorSpace,gt=U.format,yt=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||it!==eo&&it!==sr&&(De.getTransfer(it)===He?(gt!==Ui||yt!==Ki)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",it)),C}function qt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(_.width=U.naturalWidth||U.width,_.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(_.width=U.displayWidth,_.height=U.displayHeight):(_.width=U.width,_.height=U.height),_}this.allocateTextureUnit=rt,this.resetTextureUnits=ot,this.setTexture2D=ut,this.setTexture2DArray=j,this.setTexture3D=st,this.setTextureCube=J,this.rebindTextures=Nt,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=It,this.updateMultisampleRenderTarget=dn,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=Qt}function JR(o,e){function a(s,c=sr){let f;const h=De.getTransfer(c);if(s===Ki)return o.UNSIGNED_BYTE;if(s===Np)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Dp)return o.UNSIGNED_SHORT_5_5_5_1;if(s===xx)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===_x)return o.BYTE;if(s===vx)return o.SHORT;if(s===cl)return o.UNSIGNED_SHORT;if(s===wp)return o.INT;if(s===Yr)return o.UNSIGNED_INT;if(s===Ea)return o.FLOAT;if(s===pl)return o.HALF_FLOAT;if(s===yx)return o.ALPHA;if(s===Sx)return o.RGB;if(s===Ui)return o.RGBA;if(s===fl)return o.DEPTH_COMPONENT;if(s===hl)return o.DEPTH_STENCIL;if(s===Mx)return o.RED;if(s===Up)return o.RED_INTEGER;if(s===Ex)return o.RG;if(s===Lp)return o.RG_INTEGER;if(s===Op)return o.RGBA_INTEGER;if(s===uu||s===fu||s===hu||s===du)if(h===He)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===uu)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===fu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===hu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===du)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===uu)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===fu)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===hu)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===du)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Jd||s===$d||s===tp||s===ep)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===Jd)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===$d)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===tp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===ep)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===np||s===ip||s===ap)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(s===np||s===ip)return h===He?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===ap)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===rp||s===sp||s===op||s===lp||s===cp||s===up||s===fp||s===hp||s===dp||s===pp||s===mp||s===gp||s===_p||s===vp)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(s===rp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===sp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===op)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===lp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===cp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===up)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===fp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===hp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===dp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===pp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===mp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===gp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===_p)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===vp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===pu||s===xp||s===yp)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(s===pu)return h===He?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===xp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===yp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===bx||s===Sp||s===Mp||s===Ep)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(s===pu)return f.COMPRESSED_RED_RGTC1_EXT;if(s===Sp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Mp)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Ep)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===ul?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:a}}const $R=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tC=`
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

}`;class eC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,a,s){if(this.texture===null){const c=new Qn,f=e.properties.get(c);f.__webglTexture=a.texture,(a.depthNear!==s.depthNear||a.depthFar!==s.depthFar)&&(this.depthNear=a.depthNear,this.depthFar=a.depthFar),this.texture=c}}getMesh(e){if(this.texture!==null&&this.mesh===null){const a=e.cameras[0].viewport,s=new ur({vertexShader:$R,fragmentShader:tC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:a.z},depthHeight:{value:a.w}}});this.mesh=new Li(new Tu(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class nC extends io{constructor(e,a){super();const s=this;let c=null,f=1,h=null,d="local-floor",p=1,_=null,v=null,m=null,x=null,M=null,E=null;const T=new eC,S=a.getContextAttributes();let y=null,O=null;const L=[],A=[],X=new Le;let F=null;const P=new ci;P.viewport=new an;const G=new ci;G.viewport=new an;const R=[P,G],w=new Eb;let B=null,ot=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let Z=L[D];return Z===void 0&&(Z=new wd,L[D]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(D){let Z=L[D];return Z===void 0&&(Z=new wd,L[D]=Z),Z.getGripSpace()},this.getHand=function(D){let Z=L[D];return Z===void 0&&(Z=new wd,L[D]=Z),Z.getHandSpace()};function rt(D){const Z=A.indexOf(D.inputSource);if(Z===-1)return;const _t=L[Z];_t!==void 0&&(_t.update(D.inputSource,D.frame,_||h),_t.dispatchEvent({type:D.type,data:D.inputSource}))}function Q(){c.removeEventListener("select",rt),c.removeEventListener("selectstart",rt),c.removeEventListener("selectend",rt),c.removeEventListener("squeeze",rt),c.removeEventListener("squeezestart",rt),c.removeEventListener("squeezeend",rt),c.removeEventListener("end",Q),c.removeEventListener("inputsourceschange",ut);for(let D=0;D<L.length;D++){const Z=A[D];Z!==null&&(A[D]=null,L[D].disconnect(Z))}B=null,ot=null,T.reset(),e.setRenderTarget(y),M=null,x=null,m=null,c=null,O=null,be.stop(),s.isPresenting=!1,e.setPixelRatio(F),e.setSize(X.width,X.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){f=D,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){d=D,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return _||h},this.setReferenceSpace=function(D){_=D},this.getBaseLayer=function(){return x!==null?x:M},this.getBinding=function(){return m},this.getFrame=function(){return E},this.getSession=function(){return c},this.setSession=async function(D){if(c=D,c!==null){if(y=e.getRenderTarget(),c.addEventListener("select",rt),c.addEventListener("selectstart",rt),c.addEventListener("selectend",rt),c.addEventListener("squeeze",rt),c.addEventListener("squeezestart",rt),c.addEventListener("squeezeend",rt),c.addEventListener("end",Q),c.addEventListener("inputsourceschange",ut),S.xrCompatible!==!0&&await a.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(X),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,ht=null,bt=null;S.depth&&(bt=S.stencil?a.DEPTH24_STENCIL8:a.DEPTH_COMPONENT24,_t=S.stencil?hl:fl,ht=S.stencil?ul:Yr);const kt={colorFormat:a.RGBA8,depthFormat:bt,scaleFactor:f};m=new XRWebGLBinding(c,a),x=m.createProjectionLayer(kt),c.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),O=new Wr(x.textureWidth,x.textureHeight,{format:Ui,type:Ki,depthTexture:new Hx(x.textureWidth,x.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}else{const _t={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(c,a,_t),c.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),O=new Wr(M.framebufferWidth,M.framebufferHeight,{format:Ui,type:Ki,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}O.isXRRenderTarget=!0,this.setFoveation(p),_=null,h=await c.requestReferenceSpace(d),be.setContext(c),be.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(c!==null)return c.environmentBlendMode},this.getDepthTexture=function(){return T.getDepthTexture()};function ut(D){for(let Z=0;Z<D.removed.length;Z++){const _t=D.removed[Z],ht=A.indexOf(_t);ht>=0&&(A[ht]=null,L[ht].disconnect(_t))}for(let Z=0;Z<D.added.length;Z++){const _t=D.added[Z];let ht=A.indexOf(_t);if(ht===-1){for(let kt=0;kt<L.length;kt++)if(kt>=A.length){A.push(_t),ht=kt;break}else if(A[kt]===null){A[kt]=_t,ht=kt;break}if(ht===-1)break}const bt=L[ht];bt&&bt.connect(_t)}}const j=new nt,st=new nt;function J(D,Z,_t){j.setFromMatrixPosition(Z.matrixWorld),st.setFromMatrixPosition(_t.matrixWorld);const ht=j.distanceTo(st),bt=Z.projectionMatrix.elements,kt=_t.projectionMatrix.elements,Nt=bt[14]/(bt[10]-1),Rt=bt[14]/(bt[10]+1),It=(bt[9]+1)/bt[5],se=(bt[9]-1)/bt[5],V=(bt[8]-1)/bt[0],dn=(kt[8]+1)/kt[0],oe=Nt*V,Qt=Nt*dn,Ct=ht/(-V+dn),xe=Ct*-V;if(Z.matrixWorld.decompose(D.position,D.quaternion,D.scale),D.translateX(xe),D.translateZ(Ct),D.matrixWorld.compose(D.position,D.quaternion,D.scale),D.matrixWorldInverse.copy(D.matrixWorld).invert(),bt[10]===-1)D.projectionMatrix.copy(Z.projectionMatrix),D.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const qt=Nt+Ct,U=Rt+Ct,C=oe-xe,it=Qt+(ht-xe),gt=It*Rt/U*qt,yt=se*Rt/U*qt;D.projectionMatrix.makePerspective(C,it,gt,yt,qt,U),D.projectionMatrixInverse.copy(D.projectionMatrix).invert()}}function xt(D,Z){Z===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(Z.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(c===null)return;let Z=D.near,_t=D.far;T.texture!==null&&(T.depthNear>0&&(Z=T.depthNear),T.depthFar>0&&(_t=T.depthFar)),w.near=G.near=P.near=Z,w.far=G.far=P.far=_t,(B!==w.near||ot!==w.far)&&(c.updateRenderState({depthNear:w.near,depthFar:w.far}),B=w.near,ot=w.far),P.layers.mask=D.layers.mask|2,G.layers.mask=D.layers.mask|4,w.layers.mask=P.layers.mask|G.layers.mask;const ht=D.parent,bt=w.cameras;xt(w,ht);for(let kt=0;kt<bt.length;kt++)xt(bt[kt],ht);bt.length===2?J(w,P,G):w.projectionMatrix.copy(P.projectionMatrix),St(D,w,ht)};function St(D,Z,_t){_t===null?D.matrix.copy(Z.matrixWorld):(D.matrix.copy(_t.matrixWorld),D.matrix.invert(),D.matrix.multiply(Z.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(Z.projectionMatrix),D.projectionMatrixInverse.copy(Z.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=bp*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(x===null&&M===null))return p},this.setFoveation=function(D){p=D,x!==null&&(x.fixedFoveation=D),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=D)},this.hasDepthSensing=function(){return T.texture!==null},this.getDepthSensingMesh=function(){return T.getMesh(w)};let Bt=null;function ae(D,Z){if(v=Z.getViewerPose(_||h),E=Z,v!==null){const _t=v.views;M!==null&&(e.setRenderTargetFramebuffer(O,M.framebuffer),e.setRenderTarget(O));let ht=!1;_t.length!==w.cameras.length&&(w.cameras.length=0,ht=!0);for(let Nt=0;Nt<_t.length;Nt++){const Rt=_t[Nt];let It=null;if(M!==null)It=M.getViewport(Rt);else{const V=m.getViewSubImage(x,Rt);It=V.viewport,Nt===0&&(e.setRenderTargetTextures(O,V.colorTexture,V.depthStencilTexture),e.setRenderTarget(O))}let se=R[Nt];se===void 0&&(se=new ci,se.layers.enable(Nt),se.viewport=new an,R[Nt]=se),se.matrix.fromArray(Rt.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(Rt.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(It.x,It.y,It.width,It.height),Nt===0&&(w.matrix.copy(se.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),ht===!0&&w.cameras.push(se)}const bt=c.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&c.depthUsage=="gpu-optimized"&&m){const Nt=m.getDepthInformation(_t[0]);Nt&&Nt.isValid&&Nt.texture&&T.init(e,Nt,c.renderState)}}for(let _t=0;_t<L.length;_t++){const ht=A[_t],bt=L[_t];ht!==null&&bt!==void 0&&bt.update(ht,Z,_||h)}Bt&&Bt(D,Z),Z.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:Z}),E=null}const be=new Yx;be.setAnimationLoop(ae),this.setAnimationLoop=function(D){Bt=D},this.dispose=function(){}}}const Hr=new Qi,iC=new tn;function aC(o,e){function a(S,y){S.matrixAutoUpdate===!0&&S.updateMatrix(),y.value.copy(S.matrix)}function s(S,y){y.color.getRGB(S.fogColor.value,Px(o)),y.isFog?(S.fogNear.value=y.near,S.fogFar.value=y.far):y.isFogExp2&&(S.fogDensity.value=y.density)}function c(S,y,O,L,A){y.isMeshBasicMaterial||y.isMeshLambertMaterial?f(S,y):y.isMeshToonMaterial?(f(S,y),m(S,y)):y.isMeshPhongMaterial?(f(S,y),v(S,y)):y.isMeshStandardMaterial?(f(S,y),x(S,y),y.isMeshPhysicalMaterial&&M(S,y,A)):y.isMeshMatcapMaterial?(f(S,y),E(S,y)):y.isMeshDepthMaterial?f(S,y):y.isMeshDistanceMaterial?(f(S,y),T(S,y)):y.isMeshNormalMaterial?f(S,y):y.isLineBasicMaterial?(h(S,y),y.isLineDashedMaterial&&d(S,y)):y.isPointsMaterial?p(S,y,O,L):y.isSpriteMaterial?_(S,y):y.isShadowMaterial?(S.color.value.copy(y.color),S.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function f(S,y){S.opacity.value=y.opacity,y.color&&S.diffuse.value.copy(y.color),y.emissive&&S.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(S.map.value=y.map,a(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,a(y.alphaMap,S.alphaMapTransform)),y.bumpMap&&(S.bumpMap.value=y.bumpMap,a(y.bumpMap,S.bumpMapTransform),S.bumpScale.value=y.bumpScale,y.side===Kn&&(S.bumpScale.value*=-1)),y.normalMap&&(S.normalMap.value=y.normalMap,a(y.normalMap,S.normalMapTransform),S.normalScale.value.copy(y.normalScale),y.side===Kn&&S.normalScale.value.negate()),y.displacementMap&&(S.displacementMap.value=y.displacementMap,a(y.displacementMap,S.displacementMapTransform),S.displacementScale.value=y.displacementScale,S.displacementBias.value=y.displacementBias),y.emissiveMap&&(S.emissiveMap.value=y.emissiveMap,a(y.emissiveMap,S.emissiveMapTransform)),y.specularMap&&(S.specularMap.value=y.specularMap,a(y.specularMap,S.specularMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest);const O=e.get(y),L=O.envMap,A=O.envMapRotation;L&&(S.envMap.value=L,Hr.copy(A),Hr.x*=-1,Hr.y*=-1,Hr.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Hr.y*=-1,Hr.z*=-1),S.envMapRotation.value.setFromMatrix4(iC.makeRotationFromEuler(Hr)),S.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=y.reflectivity,S.ior.value=y.ior,S.refractionRatio.value=y.refractionRatio),y.lightMap&&(S.lightMap.value=y.lightMap,S.lightMapIntensity.value=y.lightMapIntensity,a(y.lightMap,S.lightMapTransform)),y.aoMap&&(S.aoMap.value=y.aoMap,S.aoMapIntensity.value=y.aoMapIntensity,a(y.aoMap,S.aoMapTransform))}function h(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,y.map&&(S.map.value=y.map,a(y.map,S.mapTransform))}function d(S,y){S.dashSize.value=y.dashSize,S.totalSize.value=y.dashSize+y.gapSize,S.scale.value=y.scale}function p(S,y,O,L){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.size.value=y.size*O,S.scale.value=L*.5,y.map&&(S.map.value=y.map,a(y.map,S.uvTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,a(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function _(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.rotation.value=y.rotation,y.map&&(S.map.value=y.map,a(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,a(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function v(S,y){S.specular.value.copy(y.specular),S.shininess.value=Math.max(y.shininess,1e-4)}function m(S,y){y.gradientMap&&(S.gradientMap.value=y.gradientMap)}function x(S,y){S.metalness.value=y.metalness,y.metalnessMap&&(S.metalnessMap.value=y.metalnessMap,a(y.metalnessMap,S.metalnessMapTransform)),S.roughness.value=y.roughness,y.roughnessMap&&(S.roughnessMap.value=y.roughnessMap,a(y.roughnessMap,S.roughnessMapTransform)),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)}function M(S,y,O){S.ior.value=y.ior,y.sheen>0&&(S.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),S.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(S.sheenColorMap.value=y.sheenColorMap,a(y.sheenColorMap,S.sheenColorMapTransform)),y.sheenRoughnessMap&&(S.sheenRoughnessMap.value=y.sheenRoughnessMap,a(y.sheenRoughnessMap,S.sheenRoughnessMapTransform))),y.clearcoat>0&&(S.clearcoat.value=y.clearcoat,S.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(S.clearcoatMap.value=y.clearcoatMap,a(y.clearcoatMap,S.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,a(y.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(S.clearcoatNormalMap.value=y.clearcoatNormalMap,a(y.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Kn&&S.clearcoatNormalScale.value.negate())),y.dispersion>0&&(S.dispersion.value=y.dispersion),y.iridescence>0&&(S.iridescence.value=y.iridescence,S.iridescenceIOR.value=y.iridescenceIOR,S.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(S.iridescenceMap.value=y.iridescenceMap,a(y.iridescenceMap,S.iridescenceMapTransform)),y.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=y.iridescenceThicknessMap,a(y.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),y.transmission>0&&(S.transmission.value=y.transmission,S.transmissionSamplerMap.value=O.texture,S.transmissionSamplerSize.value.set(O.width,O.height),y.transmissionMap&&(S.transmissionMap.value=y.transmissionMap,a(y.transmissionMap,S.transmissionMapTransform)),S.thickness.value=y.thickness,y.thicknessMap&&(S.thicknessMap.value=y.thicknessMap,a(y.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=y.attenuationDistance,S.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(S.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(S.anisotropyMap.value=y.anisotropyMap,a(y.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=y.specularIntensity,S.specularColor.value.copy(y.specularColor),y.specularColorMap&&(S.specularColorMap.value=y.specularColorMap,a(y.specularColorMap,S.specularColorMapTransform)),y.specularIntensityMap&&(S.specularIntensityMap.value=y.specularIntensityMap,a(y.specularIntensityMap,S.specularIntensityMapTransform))}function E(S,y){y.matcap&&(S.matcap.value=y.matcap)}function T(S,y){const O=e.get(y).light;S.referencePosition.value.setFromMatrixPosition(O.matrixWorld),S.nearDistance.value=O.shadow.camera.near,S.farDistance.value=O.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:c}}function rC(o,e,a,s){let c={},f={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(O,L){const A=L.program;s.uniformBlockBinding(O,A)}function _(O,L){let A=c[O.id];A===void 0&&(E(O),A=v(O),c[O.id]=A,O.addEventListener("dispose",S));const X=L.program;s.updateUBOMapping(O,X);const F=e.render.frame;f[O.id]!==F&&(x(O),f[O.id]=F)}function v(O){const L=m();O.__bindingPointIndex=L;const A=o.createBuffer(),X=O.__size,F=O.usage;return o.bindBuffer(o.UNIFORM_BUFFER,A),o.bufferData(o.UNIFORM_BUFFER,X,F),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,L,A),A}function m(){for(let O=0;O<d;O++)if(h.indexOf(O)===-1)return h.push(O),O;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(O){const L=c[O.id],A=O.uniforms,X=O.__cache;o.bindBuffer(o.UNIFORM_BUFFER,L);for(let F=0,P=A.length;F<P;F++){const G=Array.isArray(A[F])?A[F]:[A[F]];for(let R=0,w=G.length;R<w;R++){const B=G[R];if(M(B,F,R,X)===!0){const ot=B.__offset,rt=Array.isArray(B.value)?B.value:[B.value];let Q=0;for(let ut=0;ut<rt.length;ut++){const j=rt[ut],st=T(j);typeof j=="number"||typeof j=="boolean"?(B.__data[0]=j,o.bufferSubData(o.UNIFORM_BUFFER,ot+Q,B.__data)):j.isMatrix3?(B.__data[0]=j.elements[0],B.__data[1]=j.elements[1],B.__data[2]=j.elements[2],B.__data[3]=0,B.__data[4]=j.elements[3],B.__data[5]=j.elements[4],B.__data[6]=j.elements[5],B.__data[7]=0,B.__data[8]=j.elements[6],B.__data[9]=j.elements[7],B.__data[10]=j.elements[8],B.__data[11]=0):(j.toArray(B.__data,Q),Q+=st.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,ot,B.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(O,L,A,X){const F=O.value,P=L+"_"+A;if(X[P]===void 0)return typeof F=="number"||typeof F=="boolean"?X[P]=F:X[P]=F.clone(),!0;{const G=X[P];if(typeof F=="number"||typeof F=="boolean"){if(G!==F)return X[P]=F,!0}else if(G.equals(F)===!1)return G.copy(F),!0}return!1}function E(O){const L=O.uniforms;let A=0;const X=16;for(let P=0,G=L.length;P<G;P++){const R=Array.isArray(L[P])?L[P]:[L[P]];for(let w=0,B=R.length;w<B;w++){const ot=R[w],rt=Array.isArray(ot.value)?ot.value:[ot.value];for(let Q=0,ut=rt.length;Q<ut;Q++){const j=rt[Q],st=T(j),J=A%X,xt=J%st.boundary,St=J+xt;A+=xt,St!==0&&X-St<st.storage&&(A+=X-St),ot.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),ot.__offset=A,A+=st.storage}}}const F=A%X;return F>0&&(A+=X-F),O.__size=A,O.__cache={},this}function T(O){const L={boundary:0,storage:0};return typeof O=="number"||typeof O=="boolean"?(L.boundary=4,L.storage=4):O.isVector2?(L.boundary=8,L.storage=8):O.isVector3||O.isColor?(L.boundary=16,L.storage=12):O.isVector4?(L.boundary=16,L.storage=16):O.isMatrix3?(L.boundary=48,L.storage=48):O.isMatrix4?(L.boundary=64,L.storage=64):O.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",O),L}function S(O){const L=O.target;L.removeEventListener("dispose",S);const A=h.indexOf(L.__bindingPointIndex);h.splice(A,1),o.deleteBuffer(c[L.id]),delete c[L.id],delete f[L.id]}function y(){for(const O in c)o.deleteBuffer(c[O]);h=[],c={},f={}}return{bind:p,update:_,dispose:y}}class Jx{constructor(e={}){const{canvas:a=G1(),context:s=null,depth:c=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:_=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:m=!1,reverseDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=h;const E=new Uint32Array(4),T=new Int32Array(4);let S=null,y=null;const O=[],L=[];this.domElement=a,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=lr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let X=!1;this._outputColorSpace=yi;let F=0,P=0,G=null,R=-1,w=null;const B=new an,ot=new an;let rt=null;const Q=new Ee(0);let ut=0,j=a.width,st=a.height,J=1,xt=null,St=null;const Bt=new an(0,0,j,st),ae=new an(0,0,j,st);let be=!1;const D=new zp;let Z=!1,_t=!1;const ht=new tn,bt=new tn,kt=new nt,Nt=new an,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let It=!1;function se(){return G===null?J:1}let V=s;function dn(N,K){return a.getContext(N,K)}try{const N={alpha:!0,depth:c,stencil:f,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:_,powerPreference:v,failIfMajorPerformanceCaveat:m};if("setAttribute"in a&&a.setAttribute("data-engine",`three.js r${Cp}`),a.addEventListener("webglcontextlost",vt,!1),a.addEventListener("webglcontextrestored",Ot,!1),a.addEventListener("webglcontextcreationerror",zt,!1),V===null){const K="webgl2";if(V=dn(K,N),V===null)throw dn(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let oe,Qt,Ct,xe,qt,U,C,it,gt,yt,mt,jt,Lt,Wt,$t,Mt,Vt,te,ne,Gt,me,ce,Be,k;function Pt(){oe=new g2(V),oe.init(),ce=new JR(V,oe),Qt=new c2(V,oe,e,ce),Ct=new KR(V,oe),Qt.reverseDepthBuffer&&x&&Ct.buffers.depth.setReversed(!0),xe=new x2(V),qt=new IR,U=new QR(V,oe,Ct,qt,Qt,ce,xe),C=new f2(A),it=new m2(A),gt=new Tb(V),Be=new o2(V,gt),yt=new _2(V,gt,xe,Be),mt=new S2(V,yt,gt,xe),ne=new y2(V,Qt,U),Mt=new u2(qt),jt=new zR(A,C,it,oe,Qt,Be,Mt),Lt=new aC(A,qt),Wt=new FR,$t=new jR(oe),te=new s2(A,C,it,Ct,mt,M,p),Vt=new WR(A,mt,Qt),k=new rC(V,xe,Qt,Ct),Gt=new l2(V,oe,xe),me=new v2(V,oe,xe),xe.programs=jt.programs,A.capabilities=Qt,A.extensions=oe,A.properties=qt,A.renderLists=Wt,A.shadowMap=Vt,A.state=Ct,A.info=xe}Pt();const ft=new nC(A,V);this.xr=ft,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const N=oe.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){const N=oe.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(N){N!==void 0&&(J=N,this.setSize(j,st,!1))},this.getSize=function(N){return N.set(j,st)},this.setSize=function(N,K,lt=!0){if(ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=N,st=K,a.width=Math.floor(N*J),a.height=Math.floor(K*J),lt===!0&&(a.style.width=N+"px",a.style.height=K+"px"),this.setViewport(0,0,N,K)},this.getDrawingBufferSize=function(N){return N.set(j*J,st*J).floor()},this.setDrawingBufferSize=function(N,K,lt){j=N,st=K,J=lt,a.width=Math.floor(N*lt),a.height=Math.floor(K*lt),this.setViewport(0,0,N,K)},this.getCurrentViewport=function(N){return N.copy(B)},this.getViewport=function(N){return N.copy(Bt)},this.setViewport=function(N,K,lt,ct){N.isVector4?Bt.set(N.x,N.y,N.z,N.w):Bt.set(N,K,lt,ct),Ct.viewport(B.copy(Bt).multiplyScalar(J).round())},this.getScissor=function(N){return N.copy(ae)},this.setScissor=function(N,K,lt,ct){N.isVector4?ae.set(N.x,N.y,N.z,N.w):ae.set(N,K,lt,ct),Ct.scissor(ot.copy(ae).multiplyScalar(J).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(N){Ct.setScissorTest(be=N)},this.setOpaqueSort=function(N){xt=N},this.setTransparentSort=function(N){St=N},this.getClearColor=function(N){return N.copy(te.getClearColor())},this.setClearColor=function(){te.setClearColor(...arguments)},this.getClearAlpha=function(){return te.getClearAlpha()},this.setClearAlpha=function(){te.setClearAlpha(...arguments)},this.clear=function(N=!0,K=!0,lt=!0){let ct=0;if(N){let $=!1;if(G!==null){const Et=G.texture.format;$=Et===Op||Et===Lp||Et===Up}if($){const Et=G.texture.type,At=Et===Ki||Et===Yr||Et===cl||Et===ul||Et===Np||Et===Dp,Tt=te.getClearColor(),Dt=te.getClearAlpha(),Jt=Tt.r,ie=Tt.g,Kt=Tt.b;At?(E[0]=Jt,E[1]=ie,E[2]=Kt,E[3]=Dt,V.clearBufferuiv(V.COLOR,0,E)):(T[0]=Jt,T[1]=ie,T[2]=Kt,T[3]=Dt,V.clearBufferiv(V.COLOR,0,T))}else ct|=V.COLOR_BUFFER_BIT}K&&(ct|=V.DEPTH_BUFFER_BIT),lt&&(ct|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){a.removeEventListener("webglcontextlost",vt,!1),a.removeEventListener("webglcontextrestored",Ot,!1),a.removeEventListener("webglcontextcreationerror",zt,!1),te.dispose(),Wt.dispose(),$t.dispose(),qt.dispose(),C.dispose(),it.dispose(),mt.dispose(),Be.dispose(),k.dispose(),jt.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",On),ft.removeEventListener("sessionend",vl),Ji.stop()};function vt(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),X=!0}function Ot(){console.log("THREE.WebGLRenderer: Context Restored."),X=!1;const N=xe.autoReset,K=Vt.enabled,lt=Vt.autoUpdate,ct=Vt.needsUpdate,$=Vt.type;Pt(),xe.autoReset=N,Vt.enabled=K,Vt.autoUpdate=lt,Vt.needsUpdate=ct,Vt.type=$}function zt(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function le(N){const K=N.target;K.removeEventListener("dispose",le),Ke(K)}function Ke(N){vn(N),qt.remove(N)}function vn(N){const K=qt.get(N).programs;K!==void 0&&(K.forEach(function(lt){jt.releaseProgram(lt)}),N.isShaderMaterial&&jt.releaseShaderCache(N))}this.renderBufferDirect=function(N,K,lt,ct,$,Et){K===null&&(K=Rt);const At=$.isMesh&&$.matrixWorld.determinant()<0,Tt=Cu(N,K,lt,ct,$);Ct.setMaterial(ct,At);let Dt=lt.index,Jt=1;if(ct.wireframe===!0){if(Dt=yt.getWireframeAttribute(lt),Dt===void 0)return;Jt=2}const ie=lt.drawRange,Kt=lt.attributes.position;let Ae=ie.start*Jt,we=(ie.start+ie.count)*Jt;Et!==null&&(Ae=Math.max(Ae,Et.start*Jt),we=Math.min(we,(Et.start+Et.count)*Jt)),Dt!==null?(Ae=Math.max(Ae,0),we=Math.min(we,Dt.count)):Kt!=null&&(Ae=Math.max(Ae,0),we=Math.min(we,Kt.count));const Xe=we-Ae;if(Xe<0||Xe===1/0)return;Be.setup($,ct,Tt,lt,Dt);let Ge,ge=Gt;if(Dt!==null&&(Ge=gt.get(Dt),ge=me,ge.setIndex(Ge)),$.isMesh)ct.wireframe===!0?(Ct.setLineWidth(ct.wireframeLinewidth*se()),ge.setMode(V.LINES)):ge.setMode(V.TRIANGLES);else if($.isLine){let Yt=ct.linewidth;Yt===void 0&&(Yt=1),Ct.setLineWidth(Yt*se()),$.isLineSegments?ge.setMode(V.LINES):$.isLineLoop?ge.setMode(V.LINE_LOOP):ge.setMode(V.LINE_STRIP)}else $.isPoints?ge.setMode(V.POINTS):$.isSprite&&ge.setMode(V.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)mu("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ge.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(oe.get("WEBGL_multi_draw"))ge.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const Yt=$._multiDrawStarts,Qe=$._multiDrawCounts,ye=$._multiDrawCount,yn=Dt?gt.get(Dt).bytesPerElement:1,Ze=qt.get(ct).currentProgram.getUniforms();for(let Pn=0;Pn<ye;Pn++)Ze.setValue(V,"_gl_DrawID",Pn),ge.render(Yt[Pn]/yn,Qe[Pn])}else if($.isInstancedMesh)ge.renderInstances(Ae,Xe,$.count);else if(lt.isInstancedBufferGeometry){const Yt=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,Qe=Math.min(lt.instanceCount,Yt);ge.renderInstances(Ae,Xe,Qe)}else ge.render(Ae,Xe)};function Te(N,K,lt){N.transparent===!0&&N.side===Ma&&N.forceSinglePass===!1?(N.side=Kn,N.needsUpdate=!0,ta(N,K,lt),N.side=cr,N.needsUpdate=!0,ta(N,K,lt),N.side=Ma):ta(N,K,lt)}this.compile=function(N,K,lt=null){lt===null&&(lt=N),y=$t.get(lt),y.init(K),L.push(y),lt.traverseVisible(function($){$.isLight&&$.layers.test(K.layers)&&(y.pushLight($),$.castShadow&&y.pushShadow($))}),N!==lt&&N.traverseVisible(function($){$.isLight&&$.layers.test(K.layers)&&(y.pushLight($),$.castShadow&&y.pushShadow($))}),y.setupLights();const ct=new Set;return N.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const Et=$.material;if(Et)if(Array.isArray(Et))for(let At=0;At<Et.length;At++){const Tt=Et[At];Te(Tt,lt,$),ct.add(Tt)}else Te(Et,lt,$),ct.add(Et)}),y=L.pop(),ct},this.compileAsync=function(N,K,lt=null){const ct=this.compile(N,K,lt);return new Promise($=>{function Et(){if(ct.forEach(function(At){qt.get(At).currentProgram.isReady()&&ct.delete(At)}),ct.size===0){$(N);return}setTimeout(Et,10)}oe.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let We=null;function xn(N){We&&We(N)}function On(){Ji.stop()}function vl(){Ji.start()}const Ji=new Yx;Ji.setAnimationLoop(xn),typeof self<"u"&&Ji.setContext(self),this.setAnimationLoop=function(N){We=N,ft.setAnimationLoop(N),N===null?Ji.stop():Ji.start()},ft.addEventListener("sessionstart",On),ft.addEventListener("sessionend",vl),this.render=function(N,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(K),K=ft.getCamera()),N.isScene===!0&&N.onBeforeRender(A,N,K,G),y=$t.get(N,L.length),y.init(K),L.push(y),bt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),D.setFromProjectionMatrix(bt),_t=this.localClippingEnabled,Z=Mt.init(this.clippingPlanes,_t),S=Wt.get(N,O.length),S.init(),O.push(S),ft.enabled===!0&&ft.isPresenting===!0){const Et=A.xr.getDepthSensingMesh();Et!==null&&oo(Et,K,-1/0,A.sortObjects)}oo(N,K,0,A.sortObjects),S.finish(),A.sortObjects===!0&&S.sort(xt,St),It=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,It&&te.addToRenderList(S,N),this.info.render.frame++,Z===!0&&Mt.beginShadows();const lt=y.state.shadowsArray;Vt.render(lt,N,K),Z===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ct=S.opaque,$=S.transmissive;if(y.setupLights(),K.isArrayCamera){const Et=K.cameras;if($.length>0)for(let At=0,Tt=Et.length;At<Tt;At++){const Dt=Et[At];dr(ct,$,N,Dt)}It&&te.render(N);for(let At=0,Tt=Et.length;At<Tt;At++){const Dt=Et[At];hr(S,N,Dt,Dt.viewport)}}else $.length>0&&dr(ct,$,N,K),It&&te.render(N),hr(S,N,K);G!==null&&P===0&&(U.updateMultisampleRenderTarget(G),U.updateRenderTargetMipmap(G)),N.isScene===!0&&N.onAfterRender(A,N,K),Be.resetDefaultState(),R=-1,w=null,L.pop(),L.length>0?(y=L[L.length-1],Z===!0&&Mt.setGlobalState(A.clippingPlanes,y.state.camera)):y=null,O.pop(),O.length>0?S=O[O.length-1]:S=null};function oo(N,K,lt,ct){if(N.visible===!1)return;if(N.layers.test(K.layers)){if(N.isGroup)lt=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(K);else if(N.isLight)y.pushLight(N),N.castShadow&&y.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||D.intersectsSprite(N)){ct&&Nt.setFromMatrixPosition(N.matrixWorld).applyMatrix4(bt);const At=mt.update(N),Tt=N.material;Tt.visible&&S.push(N,At,Tt,lt,Nt.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||D.intersectsObject(N))){const At=mt.update(N),Tt=N.material;if(ct&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),Nt.copy(N.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Nt.copy(At.boundingSphere.center)),Nt.applyMatrix4(N.matrixWorld).applyMatrix4(bt)),Array.isArray(Tt)){const Dt=At.groups;for(let Jt=0,ie=Dt.length;Jt<ie;Jt++){const Kt=Dt[Jt],Ae=Tt[Kt.materialIndex];Ae&&Ae.visible&&S.push(N,At,Ae,lt,Nt.z,Kt)}}else Tt.visible&&S.push(N,At,Tt,lt,Nt.z,null)}}const Et=N.children;for(let At=0,Tt=Et.length;At<Tt;At++)oo(Et[At],K,lt,ct)}function hr(N,K,lt,ct){const $=N.opaque,Et=N.transmissive,At=N.transparent;y.setupLightsView(lt),Z===!0&&Mt.setGlobalState(A.clippingPlanes,lt),ct&&Ct.viewport(B.copy(ct)),$.length>0&&$i($,K,lt),Et.length>0&&$i(Et,K,lt),At.length>0&&$i(At,K,lt),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function dr(N,K,lt,ct){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[ct.id]===void 0&&(y.state.transmissionRenderTarget[ct.id]=new Wr(1,1,{generateMipmaps:!0,type:oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float")?pl:Ki,minFilter:qr,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:De.workingColorSpace}));const Et=y.state.transmissionRenderTarget[ct.id],At=ct.viewport||B;Et.setSize(At.z*A.transmissionResolutionScale,At.w*A.transmissionResolutionScale);const Tt=A.getRenderTarget();A.setRenderTarget(Et),A.getClearColor(Q),ut=A.getClearAlpha(),ut<1&&A.setClearColor(16777215,.5),A.clear(),It&&te.render(lt);const Dt=A.toneMapping;A.toneMapping=lr;const Jt=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),y.setupLightsView(ct),Z===!0&&Mt.setGlobalState(A.clippingPlanes,ct),$i(N,lt,ct),U.updateMultisampleRenderTarget(Et),U.updateRenderTargetMipmap(Et),oe.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let Kt=0,Ae=K.length;Kt<Ae;Kt++){const we=K[Kt],Xe=we.object,Ge=we.geometry,ge=we.material,Yt=we.group;if(ge.side===Ma&&Xe.layers.test(ct.layers)){const Qe=ge.side;ge.side=Kn,ge.needsUpdate=!0,Pi(Xe,lt,ct,Ge,ge,Yt),ge.side=Qe,ge.needsUpdate=!0,ie=!0}}ie===!0&&(U.updateMultisampleRenderTarget(Et),U.updateRenderTargetMipmap(Et))}A.setRenderTarget(Tt),A.setClearColor(Q,ut),Jt!==void 0&&(ct.viewport=Jt),A.toneMapping=Dt}function $i(N,K,lt){const ct=K.isScene===!0?K.overrideMaterial:null;for(let $=0,Et=N.length;$<Et;$++){const At=N[$],Tt=At.object,Dt=At.geometry,Jt=At.group;let ie=At.material;ie.allowOverride===!0&&ct!==null&&(ie=ct),Tt.layers.test(lt.layers)&&Pi(Tt,K,lt,Dt,ie,Jt)}}function Pi(N,K,lt,ct,$,Et){N.onBeforeRender(A,K,lt,ct,$,Et),N.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),$.onBeforeRender(A,K,lt,ct,N,Et),$.transparent===!0&&$.side===Ma&&$.forceSinglePass===!1?($.side=Kn,$.needsUpdate=!0,A.renderBufferDirect(lt,K,ct,$,N,Et),$.side=cr,$.needsUpdate=!0,A.renderBufferDirect(lt,K,ct,$,N,Et),$.side=Ma):A.renderBufferDirect(lt,K,ct,$,N,Et),N.onAfterRender(A,K,lt,ct,$,Et)}function ta(N,K,lt){K.isScene!==!0&&(K=Rt);const ct=qt.get(N),$=y.state.lights,Et=y.state.shadowsArray,At=$.state.version,Tt=jt.getParameters(N,$.state,Et,K,lt),Dt=jt.getProgramCacheKey(Tt);let Jt=ct.programs;ct.environment=N.isMeshStandardMaterial?K.environment:null,ct.fog=K.fog,ct.envMap=(N.isMeshStandardMaterial?it:C).get(N.envMap||ct.environment),ct.envMapRotation=ct.environment!==null&&N.envMap===null?K.environmentRotation:N.envMapRotation,Jt===void 0&&(N.addEventListener("dispose",le),Jt=new Map,ct.programs=Jt);let ie=Jt.get(Dt);if(ie!==void 0){if(ct.currentProgram===ie&&ct.lightsStateVersion===At)return lo(N,Tt),ie}else Tt.uniforms=jt.getUniforms(N),N.onBeforeCompile(Tt,A),ie=jt.acquireProgram(Tt,Dt),Jt.set(Dt,ie),ct.uniforms=Tt.uniforms;const Kt=ct.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Kt.clippingPlanes=Mt.uniform),lo(N,Tt),ct.needsLights=co(N),ct.lightsStateVersion=At,ct.needsLights&&(Kt.ambientLightColor.value=$.state.ambient,Kt.lightProbe.value=$.state.probe,Kt.directionalLights.value=$.state.directional,Kt.directionalLightShadows.value=$.state.directionalShadow,Kt.spotLights.value=$.state.spot,Kt.spotLightShadows.value=$.state.spotShadow,Kt.rectAreaLights.value=$.state.rectArea,Kt.ltc_1.value=$.state.rectAreaLTC1,Kt.ltc_2.value=$.state.rectAreaLTC2,Kt.pointLights.value=$.state.point,Kt.pointLightShadows.value=$.state.pointShadow,Kt.hemisphereLights.value=$.state.hemi,Kt.directionalShadowMap.value=$.state.directionalShadowMap,Kt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Kt.spotShadowMap.value=$.state.spotShadowMap,Kt.spotLightMatrix.value=$.state.spotLightMatrix,Kt.spotLightMap.value=$.state.spotLightMap,Kt.pointShadowMap.value=$.state.pointShadowMap,Kt.pointShadowMatrix.value=$.state.pointShadowMatrix),ct.currentProgram=ie,ct.uniformsList=null,ie}function Aa(N){if(N.uniformsList===null){const K=N.currentProgram.getUniforms();N.uniformsList=gu.seqWithValue(K.seq,N.uniforms)}return N.uniformsList}function lo(N,K){const lt=qt.get(N);lt.outputColorSpace=K.outputColorSpace,lt.batching=K.batching,lt.batchingColor=K.batchingColor,lt.instancing=K.instancing,lt.instancingColor=K.instancingColor,lt.instancingMorph=K.instancingMorph,lt.skinning=K.skinning,lt.morphTargets=K.morphTargets,lt.morphNormals=K.morphNormals,lt.morphColors=K.morphColors,lt.morphTargetsCount=K.morphTargetsCount,lt.numClippingPlanes=K.numClippingPlanes,lt.numIntersection=K.numClipIntersection,lt.vertexAlphas=K.vertexAlphas,lt.vertexTangents=K.vertexTangents,lt.toneMapping=K.toneMapping}function Cu(N,K,lt,ct,$){K.isScene!==!0&&(K=Rt),U.resetTextureUnits();const Et=K.fog,At=ct.isMeshStandardMaterial?K.environment:null,Tt=G===null?A.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:eo,Dt=(ct.isMeshStandardMaterial?it:C).get(ct.envMap||At),Jt=ct.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,ie=!!lt.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),Kt=!!lt.morphAttributes.position,Ae=!!lt.morphAttributes.normal,we=!!lt.morphAttributes.color;let Xe=lr;ct.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Xe=A.toneMapping);const Ge=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,ge=Ge!==void 0?Ge.length:0,Yt=qt.get(ct),Qe=y.state.lights;if(Z===!0&&(_t===!0||N!==w)){const Tn=N===w&&ct.id===R;Mt.setState(ct,N,Tn)}let ye=!1;ct.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==Qe.state.version||Yt.outputColorSpace!==Tt||$.isBatchedMesh&&Yt.batching===!1||!$.isBatchedMesh&&Yt.batching===!0||$.isBatchedMesh&&Yt.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Yt.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Yt.instancing===!1||!$.isInstancedMesh&&Yt.instancing===!0||$.isSkinnedMesh&&Yt.skinning===!1||!$.isSkinnedMesh&&Yt.skinning===!0||$.isInstancedMesh&&Yt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Yt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Yt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Yt.instancingMorph===!1&&$.morphTexture!==null||Yt.envMap!==Dt||ct.fog===!0&&Yt.fog!==Et||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==Mt.numPlanes||Yt.numIntersection!==Mt.numIntersection)||Yt.vertexAlphas!==Jt||Yt.vertexTangents!==ie||Yt.morphTargets!==Kt||Yt.morphNormals!==Ae||Yt.morphColors!==we||Yt.toneMapping!==Xe||Yt.morphTargetsCount!==ge)&&(ye=!0):(ye=!0,Yt.__version=ct.version);let yn=Yt.currentProgram;ye===!0&&(yn=ta(ct,K,$));let Ze=!1,Pn=!1,Ra=!1;const Ve=yn.getUniforms(),sn=Yt.uniforms;if(Ct.useProgram(yn.program)&&(Ze=!0,Pn=!0,Ra=!0),ct.id!==R&&(R=ct.id,Pn=!0),Ze||w!==N){Ct.buffers.depth.getReversed()?(ht.copy(N.projectionMatrix),k1(ht),X1(ht),Ve.setValue(V,"projectionMatrix",ht)):Ve.setValue(V,"projectionMatrix",N.projectionMatrix),Ve.setValue(V,"viewMatrix",N.matrixWorldInverse);const An=Ve.map.cameraPosition;An!==void 0&&An.setValue(V,kt.setFromMatrixPosition(N.matrixWorld)),Qt.logarithmicDepthBuffer&&Ve.setValue(V,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&Ve.setValue(V,"isOrthographic",N.isOrthographicCamera===!0),w!==N&&(w=N,Pn=!0,Ra=!0)}if($.isSkinnedMesh){Ve.setOptional(V,$,"bindMatrix"),Ve.setOptional(V,$,"bindMatrixInverse");const Tn=$.skeleton;Tn&&(Tn.boneTexture===null&&Tn.computeBoneTexture(),Ve.setValue(V,"boneTexture",Tn.boneTexture,U))}$.isBatchedMesh&&(Ve.setOptional(V,$,"batchingTexture"),Ve.setValue(V,"batchingTexture",$._matricesTexture,U),Ve.setOptional(V,$,"batchingIdTexture"),Ve.setValue(V,"batchingIdTexture",$._indirectTexture,U),Ve.setOptional(V,$,"batchingColorTexture"),$._colorsTexture!==null&&Ve.setValue(V,"batchingColorTexture",$._colorsTexture,U));const pn=lt.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&ne.update($,lt,yn),(Pn||Yt.receiveShadow!==$.receiveShadow)&&(Yt.receiveShadow=$.receiveShadow,Ve.setValue(V,"receiveShadow",$.receiveShadow)),ct.isMeshGouraudMaterial&&ct.envMap!==null&&(sn.envMap.value=Dt,sn.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),ct.isMeshStandardMaterial&&ct.envMap===null&&K.environment!==null&&(sn.envMapIntensity.value=K.environmentIntensity),Pn&&(Ve.setValue(V,"toneMappingExposure",A.toneMappingExposure),Yt.needsLights&&xl(sn,Ra),Et&&ct.fog===!0&&Lt.refreshFogUniforms(sn,Et),Lt.refreshMaterialUniforms(sn,ct,J,st,y.state.transmissionRenderTarget[N.id]),gu.upload(V,Aa(Yt),sn,U)),ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(gu.upload(V,Aa(Yt),sn,U),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&Ve.setValue(V,"center",$.center),Ve.setValue(V,"modelViewMatrix",$.modelViewMatrix),Ve.setValue(V,"normalMatrix",$.normalMatrix),Ve.setValue(V,"modelMatrix",$.matrixWorld),ct.isShaderMaterial||ct.isRawShaderMaterial){const Tn=ct.uniformsGroups;for(let An=0,Zr=Tn.length;An<Zr;An++){const ea=Tn[An];k.update(ea,yn),k.bind(ea,yn)}}return yn}function xl(N,K){N.ambientLightColor.needsUpdate=K,N.lightProbe.needsUpdate=K,N.directionalLights.needsUpdate=K,N.directionalLightShadows.needsUpdate=K,N.pointLights.needsUpdate=K,N.pointLightShadows.needsUpdate=K,N.spotLights.needsUpdate=K,N.spotLightShadows.needsUpdate=K,N.rectAreaLights.needsUpdate=K,N.hemisphereLights.needsUpdate=K}function co(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(N,K,lt){const ct=qt.get(N);ct.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,ct.__autoAllocateDepthBuffer===!1&&(ct.__useRenderToTexture=!1),qt.get(N.texture).__webglTexture=K,qt.get(N.depthTexture).__webglTexture=ct.__autoAllocateDepthBuffer?void 0:lt,ct.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,K){const lt=qt.get(N);lt.__webglFramebuffer=K,lt.__useDefaultFramebuffer=K===void 0};const pr=V.createFramebuffer();this.setRenderTarget=function(N,K=0,lt=0){G=N,F=K,P=lt;let ct=!0,$=null,Et=!1,At=!1;if(N){const Dt=qt.get(N);if(Dt.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(V.FRAMEBUFFER,null),ct=!1;else if(Dt.__webglFramebuffer===void 0)U.setupRenderTarget(N);else if(Dt.__hasExternalTextures)U.rebindTextures(N,qt.get(N.texture).__webglTexture,qt.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){const Kt=N.depthTexture;if(Dt.__boundDepthTexture!==Kt){if(Kt!==null&&qt.has(Kt)&&(N.width!==Kt.image.width||N.height!==Kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(N)}}const Jt=N.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(At=!0);const ie=qt.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(ie[K])?$=ie[K][lt]:$=ie[K],Et=!0):N.samples>0&&U.useMultisampledRTT(N)===!1?$=qt.get(N).__webglMultisampledFramebuffer:Array.isArray(ie)?$=ie[lt]:$=ie,B.copy(N.viewport),ot.copy(N.scissor),rt=N.scissorTest}else B.copy(Bt).multiplyScalar(J).floor(),ot.copy(ae).multiplyScalar(J).floor(),rt=be;if(lt!==0&&($=pr),Ct.bindFramebuffer(V.FRAMEBUFFER,$)&&ct&&Ct.drawBuffers(N,$),Ct.viewport(B),Ct.scissor(ot),Ct.setScissorTest(rt),Et){const Dt=qt.get(N.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+K,Dt.__webglTexture,lt)}else if(At){const Dt=qt.get(N.texture),Jt=K;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,Dt.__webglTexture,lt,Jt)}else if(N!==null&&lt!==0){const Dt=qt.get(N.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Dt.__webglTexture,lt)}R=-1},this.readRenderTargetPixels=function(N,K,lt,ct,$,Et,At){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=qt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&At!==void 0&&(Tt=Tt[At]),Tt){Ct.bindFramebuffer(V.FRAMEBUFFER,Tt);try{const Dt=N.texture,Jt=Dt.format,ie=Dt.type;if(!Qt.textureFormatReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Qt.textureTypeReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=N.width-ct&&lt>=0&&lt<=N.height-$&&V.readPixels(K,lt,ct,$,ce.convert(Jt),ce.convert(ie),Et)}finally{const Dt=G!==null?qt.get(G).__webglFramebuffer:null;Ct.bindFramebuffer(V.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(N,K,lt,ct,$,Et,At){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=qt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&At!==void 0&&(Tt=Tt[At]),Tt)if(K>=0&&K<=N.width-ct&&lt>=0&&lt<=N.height-$){Ct.bindFramebuffer(V.FRAMEBUFFER,Tt);const Dt=N.texture,Jt=Dt.format,ie=Dt.type;if(!Qt.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Qt.textureTypeReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Kt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Kt),V.bufferData(V.PIXEL_PACK_BUFFER,Et.byteLength,V.STREAM_READ),V.readPixels(K,lt,ct,$,ce.convert(Jt),ce.convert(ie),0);const Ae=G!==null?qt.get(G).__webglFramebuffer:null;Ct.bindFramebuffer(V.FRAMEBUFFER,Ae);const we=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await V1(V,we,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Kt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Et),V.deleteBuffer(Kt),V.deleteSync(we),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,K=null,lt=0){const ct=Math.pow(2,-lt),$=Math.floor(N.image.width*ct),Et=Math.floor(N.image.height*ct),At=K!==null?K.x:0,Tt=K!==null?K.y:0;U.setTexture2D(N,0),V.copyTexSubImage2D(V.TEXTURE_2D,lt,0,0,At,Tt,$,Et),Ct.unbindTexture()};const wu=V.createFramebuffer(),yl=V.createFramebuffer();this.copyTextureToTexture=function(N,K,lt=null,ct=null,$=0,Et=null){Et===null&&($!==0?(mu("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Et=$,$=0):Et=0);let At,Tt,Dt,Jt,ie,Kt,Ae,we,Xe;const Ge=N.isCompressedTexture?N.mipmaps[Et]:N.image;if(lt!==null)At=lt.max.x-lt.min.x,Tt=lt.max.y-lt.min.y,Dt=lt.isBox3?lt.max.z-lt.min.z:1,Jt=lt.min.x,ie=lt.min.y,Kt=lt.isBox3?lt.min.z:0;else{const pn=Math.pow(2,-$);At=Math.floor(Ge.width*pn),Tt=Math.floor(Ge.height*pn),N.isDataArrayTexture?Dt=Ge.depth:N.isData3DTexture?Dt=Math.floor(Ge.depth*pn):Dt=1,Jt=0,ie=0,Kt=0}ct!==null?(Ae=ct.x,we=ct.y,Xe=ct.z):(Ae=0,we=0,Xe=0);const ge=ce.convert(K.format),Yt=ce.convert(K.type);let Qe;K.isData3DTexture?(U.setTexture3D(K,0),Qe=V.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(U.setTexture2DArray(K,0),Qe=V.TEXTURE_2D_ARRAY):(U.setTexture2D(K,0),Qe=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,K.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,K.unpackAlignment);const ye=V.getParameter(V.UNPACK_ROW_LENGTH),yn=V.getParameter(V.UNPACK_IMAGE_HEIGHT),Ze=V.getParameter(V.UNPACK_SKIP_PIXELS),Pn=V.getParameter(V.UNPACK_SKIP_ROWS),Ra=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,Ge.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ge.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Jt),V.pixelStorei(V.UNPACK_SKIP_ROWS,ie),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Kt);const Ve=N.isDataArrayTexture||N.isData3DTexture,sn=K.isDataArrayTexture||K.isData3DTexture;if(N.isDepthTexture){const pn=qt.get(N),Tn=qt.get(K),An=qt.get(pn.__renderTarget),Zr=qt.get(Tn.__renderTarget);Ct.bindFramebuffer(V.READ_FRAMEBUFFER,An.__webglFramebuffer),Ct.bindFramebuffer(V.DRAW_FRAMEBUFFER,Zr.__webglFramebuffer);for(let ea=0;ea<Dt;ea++)Ve&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,qt.get(N).__webglTexture,$,Kt+ea),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,qt.get(K).__webglTexture,Et,Xe+ea)),V.blitFramebuffer(Jt,ie,At,Tt,Ae,we,At,Tt,V.DEPTH_BUFFER_BIT,V.NEAREST);Ct.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if($!==0||N.isRenderTargetTexture||qt.has(N)){const pn=qt.get(N),Tn=qt.get(K);Ct.bindFramebuffer(V.READ_FRAMEBUFFER,wu),Ct.bindFramebuffer(V.DRAW_FRAMEBUFFER,yl);for(let An=0;An<Dt;An++)Ve?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,pn.__webglTexture,$,Kt+An):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,pn.__webglTexture,$),sn?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Tn.__webglTexture,Et,Xe+An):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Tn.__webglTexture,Et),$!==0?V.blitFramebuffer(Jt,ie,At,Tt,Ae,we,At,Tt,V.COLOR_BUFFER_BIT,V.NEAREST):sn?V.copyTexSubImage3D(Qe,Et,Ae,we,Xe+An,Jt,ie,At,Tt):V.copyTexSubImage2D(Qe,Et,Ae,we,Jt,ie,At,Tt);Ct.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else sn?N.isDataTexture||N.isData3DTexture?V.texSubImage3D(Qe,Et,Ae,we,Xe,At,Tt,Dt,ge,Yt,Ge.data):K.isCompressedArrayTexture?V.compressedTexSubImage3D(Qe,Et,Ae,we,Xe,At,Tt,Dt,ge,Ge.data):V.texSubImage3D(Qe,Et,Ae,we,Xe,At,Tt,Dt,ge,Yt,Ge):N.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Et,Ae,we,At,Tt,ge,Yt,Ge.data):N.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Et,Ae,we,Ge.width,Ge.height,ge,Ge.data):V.texSubImage2D(V.TEXTURE_2D,Et,Ae,we,At,Tt,ge,Yt,Ge);V.pixelStorei(V.UNPACK_ROW_LENGTH,ye),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,yn),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Ze),V.pixelStorei(V.UNPACK_SKIP_ROWS,Pn),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Ra),Et===0&&K.generateMipmaps&&V.generateMipmap(Qe),Ct.unbindTexture()},this.copyTextureToTexture3D=function(N,K,lt=null,ct=null,$=0){return mu('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(N,K,lt,ct,$)},this.initRenderTarget=function(N){qt.get(N).__webglFramebuffer===void 0&&U.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?U.setTextureCube(N,0):N.isData3DTexture?U.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?U.setTexture2DArray(N,0):U.setTexture2D(N,0),Ct.unbindTexture()},this.resetState=function(){F=0,P=0,G=null,Ct.reset(),Be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ba}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const a=this.getContext();a.drawingBufferColorSpace=De._getDrawingBufferColorSpace(e),a.unpackColorSpace=De._getUnpackColorSpace()}}const sC=()=>{const o=Ht.useRef(null),e=Ht.useRef([]),a=Ht.useRef(null),[s,c]=Ht.useState(5),[f,h]=Ht.useState("Tiny blobs. Huge problems. Click Bounce or Spawn!"),[d,p]=Ht.useState(!1),_=x=>{const M=[58879,3800852,16723603,16765834,11032055],E=new Au(.45,24,24),T=new Gx({color:M[Math.floor(Math.random()*M.length)],roughness:.25,metalness:.15}),S=new Li(E,T);S.position.set((Math.random()-.5)*4,2+Math.random()*2,(Math.random()-.5)*4),x.add(S),e.current.push({mesh:S,vel:new nt((Math.random()-.5)*.06,.05,(Math.random()-.5)*.06),baseScale:.8+Math.random()*.45}),c(e.current.length)};Ht.useEffect(()=>{const x=o.current;if(!x)return;const M=new Bx;M.background=new Ee(395796),a.current=M;const E=new ci(50,x.clientWidth/230,.1,100);E.position.set(0,4.2,7.5),E.lookAt(0,.8,0);const T=new Jx({antialias:!0});T.setSize(x.clientWidth,230),x.innerHTML="",x.appendChild(T.domElement),M.add(new jx(16777215,.65));const S=new Xx(58879,1.3);S.position.set(4,8,5),M.add(S);const y=new qx(10,12,58879,1976635);M.add(y),e.current=[];for(let A=0;A<5;A++)_(M);let O=0;const L=()=>{for(const A of e.current)A.vel.y-=.0045,A.mesh.position.add(A.vel),A.mesh.position.y<A.baseScale*.45?(A.mesh.position.y=A.baseScale*.45,A.vel.y=Math.abs(A.vel.y)*.86+.04,A.mesh.scale.set(A.baseScale*1.25,A.baseScale*.72,A.baseScale*1.25)):A.mesh.scale.lerp(new nt(A.baseScale,A.baseScale,A.baseScale),.12),Math.abs(A.mesh.position.x)>4.2&&(A.vel.x*=-1),Math.abs(A.mesh.position.z)>4.2&&(A.vel.z*=-1);E.position.x=Math.sin(Date.now()*4e-4)*6.8,E.position.z=Math.cos(Date.now()*4e-4)*6.8,E.lookAt(0,.9,0),T.render(M,E),O=requestAnimationFrame(L)};return O=requestAnimationFrame(L),()=>{cancelAnimationFrame(O),T.dispose()}},[]);const v=()=>{for(const x of e.current)x.vel.y+=.14+Math.random()*.08,x.vel.x+=(Math.random()-.5)*.08,x.vel.z+=(Math.random()-.5)*.08},m=async()=>{p(!0);try{const x=await dl("fast",[{role:"system",content:"You are the DWEEBS 3D Blob Arena announcer. Give a funny 1-sentence physics chaos event!"},{role:"user",content:`There are ${s} squishy blobs bouncing in the arena.`}],{max_tokens:80});h(x.content),v()}catch{}finally{p(!1)}};return I.jsxs("div",{className:"flex flex-col gap-3 h-full",children:[I.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 text-xs font-mono",children:[I.jsxs("span",{className:"text-emerald-300",children:["BLOBS LIVE: ",I.jsx("b",{children:s})]}),I.jsxs("div",{className:"flex items-center gap-1.5",children:[I.jsxs("button",{type:"button",onClick:()=>a.current&&_(a.current),className:"px-2.5 py-1 rounded-lg bg-emerald-400 text-black font-bold flex items-center gap-1 cursor-pointer",children:[I.jsx(lx,{className:"w-3 h-3"})," SPAWN"]}),I.jsxs("button",{type:"button",onClick:v,className:"px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-slate-200 flex items-center gap-1 cursor-pointer",children:[I.jsx(zE,{className:"w-3 h-3"})," BOUNCE"]}),I.jsxs("button",{type:"button",onClick:m,disabled:d,className:"px-2.5 py-1 rounded-lg bg-violet-950/80 border border-violet-500/40 text-violet-200 flex items-center gap-1 cursor-pointer",children:[I.jsx(fr,{className:"w-3 h-3"})," ",d?"...":"AI CHAOS"]})]})]}),I.jsx("div",{ref:o,className:"w-full h-[230px] rounded-xl overflow-hidden border border-slate-800 bg-[#060a14]"}),I.jsx("p",{className:"text-xs text-slate-300 font-mono bg-slate-900/70 rounded-lg px-3 py-1.5 border border-slate-800",children:f})]})},sx=[{type:"box",pos:[0,.6,0],scale:[2.2,1.2,1.8],rot:[0,0,0],color:"#b45309",label:"Cabin Base"},{type:"cone",pos:[0,1.65,0],scale:[1.8,1.1,1.8],rot:[0,.78,0],color:"#dc2626",label:"Cabin Roof"},{type:"cylinder",pos:[-3,.8,-2],scale:[.25,1.6,.25],rot:[0,0,0],color:"#78350f",label:"Pine Trunk"},{type:"cone",pos:[-3,2,-2],scale:[1.1,1.6,1.1],rot:[0,0,0],color:"#15803d",label:"Pine Canopy"},{type:"torus",pos:[2.6,.4,1.8],scale:[.7,.7,.7],rot:[1.57,0,0],color:"#00e5ff",label:"Portal Ring"}],oC=()=>{const o=Ht.useRef(null),[e,a]=Ht.useState(sx),[s,c]=Ht.useState("cyberpunk neon shrine with floating monoliths"),[f,h]=Ht.useState(!1),[d,p]=Ht.useState("Starter Camp (Forma + Kitbash)");Ht.useEffect(()=>{const x=o.current;if(!x)return;const M=new Bx;M.background=new Ee(461590);const E=new ci(50,x.clientWidth/220,.1,100);E.position.set(5,4.5,6.5),E.lookAt(0,.8,0);const T=new Jx({antialias:!0});T.setSize(x.clientWidth,220),x.innerHTML="",x.appendChild(T.domElement),M.add(new jx(16777215,.75));const S=new Xx(16777215,1.2);S.position.set(6,10,6),M.add(S),M.add(new qx(16,16,3718648,1976635));const y=new ol;for(const A of e){let X;switch(A.type){case"sphere":X=new Au(.5,20,20);break;case"cone":X=new Ip(.6,1,8);break;case"cylinder":X=new bu(.5,.5,1,16);break;case"torus":X=new Bp(.5,.16,12,24);break;default:X=new ro(1,1,1)}const F=new Gx({color:A.color||"#38bdf8",roughness:.35,metalness:.25}),P=new Li(X,F);P.position.set(...A.pos||[0,.5,0]),P.scale.set(...A.scale||[1,1,1]),P.rotation.set(...A.rot||[0,0,0]),y.add(P)}M.add(y);let O=0;const L=()=>{y.rotation.y+=.004,T.render(M,E),O=requestAnimationFrame(L)};return O=requestAnimationFrame(L),()=>{cancelAnimationFrame(O),T.dispose()}},[e]);const _=async x=>{var M,E;if(x.preventDefault(),!!s.trim()){h(!0);try{const T=await ZE(s);(E=(M=T.scene)==null?void 0:M.objects)!=null&&E.length&&(a(T.scene.objects),p(`${T.scene.name} · ${T.routedTier} (${T.model})`))}catch{}finally{h(!1)}}},v=()=>{const x=["box","sphere","cone","cylinder","torus"],M=["#00e5ff","#ff2e93","#39ff14","#ffd38a","#8b5cf6"];a(E=>[...E,{type:x[Math.floor(Math.random()*x.length)],pos:[(Math.random()-.5)*6,.6+Math.random()*2,(Math.random()-.5)*6],scale:[.8,.8,.8],rot:[0,Math.random()*3,0],color:M[Math.floor(Math.random()*M.length)]}])},m=()=>{const x=new Blob([JSON.stringify({objects:e},null,2)],{type:"application/json"}),M=URL.createObjectURL(x),E=document.createElement("a");E.href=M,E.download="forma-kitbash-scene.json",E.click(),URL.revokeObjectURL(M)};return I.jsxs("div",{className:"flex flex-col gap-3 h-full",children:[I.jsxs("form",{onSubmit:_,className:"flex gap-2",children:[I.jsx("input",{value:s,onChange:x=>c(x.target.value),placeholder:"Describe a 3D world for Forma + Kitbash...",className:"flex-1 rounded-lg bg-slate-900 border border-slate-700 px-3 py-1.5 text-xs text-white focus:border-cyan-400 outline-none"}),I.jsxs("button",{type:"submit",disabled:f,className:"px-3 py-1.5 rounded-lg bg-cyan-400 text-black font-mono text-xs font-bold flex items-center gap-1 cursor-pointer shrink-0",children:[I.jsx(fr,{className:"w-3.5 h-3.5"})," ",f?"BUILDING...":"AI 3D"]})]}),I.jsx("div",{ref:o,className:"w-full h-[220px] rounded-xl overflow-hidden border border-slate-800 bg-[#070b16]"}),I.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono",children:[I.jsxs("span",{className:"text-slate-400 truncate max-w-[240px]",children:[d," (",e.length," objs)"]}),I.jsxs("div",{className:"flex items-center gap-1.5",children:[I.jsxs("button",{type:"button",onClick:v,className:"px-2 py-1 rounded bg-slate-800 text-slate-200 flex items-center gap-1 cursor-pointer",children:[I.jsx(eE,{className:"w-3 h-3"})," +PREFAB"]}),I.jsxs("button",{type:"button",onClick:m,className:"px-2 py-1 rounded bg-slate-800 text-cyan-300 flex items-center gap-1 cursor-pointer",children:[I.jsx(cE,{className:"w-3 h-3"})," JSON"]}),I.jsxs("button",{type:"button",onClick:()=>a(sx),className:"px-2 py-1 rounded bg-slate-800 text-rose-300 flex items-center gap-1 cursor-pointer",children:[I.jsx(fx,{className:"w-3 h-3"})," RESET"]})]})]})]})},lC=()=>{const[o,e]=Ht.useState([]),[a,s]=Ht.useState(""),[c,f]=Ht.useState(""),[h,d]=Ht.useState(""),[p,_]=Ht.useState(""),[v,m]=Ht.useState(!1),x=()=>GE().then(e).catch(()=>{});Ht.useEffect(()=>{x()},[]);const M=async S=>{if(S.preventDefault(),!!a.trim()){m(!0);try{const y=await jE(a);_(`Decomposed via ${y.routedTier} (${y.model})`),s(""),await x()}catch{}finally{m(!1)}}},E=async S=>{if(S.preventDefault(),!!c.trim()){m(!0);try{const y=await dl("swarm",[{role:"system",content:"You are SwarmAgent, an autonomous systems coordinator on SwarmConnect. Be concise and technical."},{role:"user",content:c}]);d(y.content),_(`${y.routedTier} · ${y.model}`),f("")}catch(y){d(String(y))}finally{m(!1)}}},T=async()=>{const S=prompt("Task title?");S&&(await VE({title:S,status:"open",agent:"coder",priority:"medium"}),await x())};return I.jsxs("div",{className:"flex flex-col gap-3 h-full",children:[I.jsxs("form",{onSubmit:M,className:"flex gap-2",children:[I.jsx("input",{value:a,onChange:S=>s(S.target.value),placeholder:"Goal to decompose into Swarm Board tasks...",className:"flex-1 rounded-lg bg-slate-900 border border-slate-700 px-3 py-1.5 text-xs text-white focus:border-emerald-400 outline-none"}),I.jsxs("button",{type:"submit",disabled:v,className:"px-3 py-1.5 rounded-lg bg-emerald-400 text-black font-mono text-xs font-bold flex items-center gap-1 cursor-pointer shrink-0",children:[I.jsx(fr,{className:"w-3.5 h-3.5"})," ",v?"...":"SWARM PLAN"]}),I.jsx("button",{type:"button",onClick:T,title:"Add manual task",className:"px-2 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-200 cursor-pointer",children:I.jsx(lx,{className:"w-3.5 h-3.5"})})]}),p&&I.jsx("div",{className:"font-mono text-[10px] text-emerald-300/90",children:p}),I.jsx("div",{className:"flex-1 overflow-y-auto space-y-2 max-h-[190px] pr-1",children:o.map(S=>I.jsxs("div",{className:"flex items-start justify-between gap-2 rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2 text-xs",children:[I.jsxs("div",{className:"min-w-0",children:[I.jsxs("div",{className:"flex items-center gap-2",children:[I.jsx("span",{className:`px-1.5 py-0.5 rounded font-mono text-[10px] uppercase ${S.status==="done"?"bg-emerald-500/20 text-emerald-300":"bg-amber-500/20 text-amber-300"}`,children:S.status}),I.jsx("span",{className:"font-semibold text-white truncate",children:S.title})]}),S.description&&I.jsx("p",{className:"text-[11px] text-slate-400 mt-0.5 line-clamp-2",children:S.description})]}),I.jsxs("div",{className:"flex items-center gap-1 shrink-0",children:[S.status!=="done"&&I.jsx("button",{type:"button",onClick:()=>kE(S.id,{status:"done"}).then(x),className:"p-1 rounded hover:bg-emerald-500/20 text-emerald-400 cursor-pointer",title:"Mark done",children:I.jsx(iE,{className:"w-3.5 h-3.5"})}),I.jsx("button",{type:"button",onClick:()=>XE(S.id).then(x),className:"p-1 rounded hover:bg-rose-500/20 text-rose-400 cursor-pointer",title:"Delete",children:I.jsx(fx,{className:"w-3.5 h-3.5"})})]})]},S.id))}),I.jsxs("form",{onSubmit:E,className:"flex gap-2 pt-1 border-t border-slate-800/80",children:[I.jsx("input",{value:c,onChange:S=>f(S.target.value),placeholder:"Ask SwarmAgent directly...",className:"flex-1 rounded-lg bg-slate-900 border border-slate-700 px-3 py-1.5 text-xs text-white focus:border-cyan-400 outline-none"}),I.jsxs("button",{type:"submit",disabled:v,className:"px-3 py-1.5 rounded-lg bg-slate-800 border border-cyan-500/40 text-cyan-300 font-mono text-xs flex items-center gap-1 cursor-pointer",children:[I.jsx($M,{className:"w-3.5 h-3.5"})," ASK"]})]}),h&&I.jsx("pre",{className:"text-[11px] font-mono text-slate-200 bg-slate-950/90 border border-slate-800 rounded-lg p-2.5 max-h-28 overflow-auto whitespace-pre-wrap",children:h})]})},cC=()=>{const[o,e]=Ht.useState("Write a fast TypeScript debounce utility with cancel() and zero dependencies."),[a,s]=Ht.useState(`// OMNEXX AUTONOMOUS CODE CORE READY
// Routed via LiteLLM Smart-Code (Mistral Codestral / NVIDIA Kimi K3.1 / Groq Qwen3.8)
// Enter a coding or architecture task above and hit EXECUTE.`),[c,f]=Ht.useState("smart-code"),[h,d]=Ht.useState(!1),p=async _=>{if(_.preventDefault(),!!o.trim()){d(!0);try{const v=await dl("code",[{role:"system",content:"You are OMNEXX, an autonomous neo-cybernetic coding engine. Output clean, production-grade code and brief technical notes."},{role:"user",content:o}],{temperature:.3,max_tokens:1200});s(v.content),f(`${v.routedTier} -> ${v.model}`)}catch(v){s(`ERROR: ${String(v)}`)}finally{d(!1)}}};return I.jsxs("div",{className:"flex flex-col gap-3 h-full",children:[I.jsxs("form",{onSubmit:p,className:"flex gap-2",children:[I.jsx("input",{value:o,onChange:_=>e(_.target.value),placeholder:"Prompt OMNEXX Code Core...",className:"flex-1 rounded-lg bg-[#030712] border border-cyan-500/35 px-3 py-1.5 font-mono text-xs text-cyan-100 focus:border-cyan-400 outline-none"}),I.jsxs("button",{type:"submit",disabled:h,className:"px-3 py-1.5 rounded-lg bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-mono text-xs font-bold flex items-center gap-1 cursor-pointer shrink-0",children:[I.jsx(Rp,{className:"w-3.5 h-3.5"})," ",h?"COMPILING...":"EXECUTE"]})]}),I.jsxs("div",{className:"flex items-center justify-between font-mono text-[10px] text-cyan-300/80 px-1",children:[I.jsxs("span",{className:"flex items-center gap-1.5",children:[I.jsx(RE,{className:"w-3 h-3"})," OMNEXX SUBSTRATE"]}),I.jsx("span",{className:"truncate max-w-[260px]",children:c})]}),I.jsx("pre",{className:"flex-1 min-h-[220px] max-h-[300px] overflow-auto rounded-xl border border-cyan-500/25 bg-[#030712] p-3 font-mono text-xs text-emerald-300 whitespace-pre-wrap leading-relaxed",children:a})]})},uC=()=>{const[o,e]=Ht.useState([]),[a,s]=Ht.useState([]),[c,f]=Ht.useState(""),[h,d]=Ht.useState(""),[p,_]=Ht.useState(!1);Ht.useEffect(()=>{qE().then(M=>{e(M.tallies||[]),s(M.notes||[])}).catch(()=>{})},[]);const v=o.reduce((M,E)=>M+E.count,0)||1,m=async M=>{const E=await YE(M,c.trim()||void 0);e(E.tallies||[]),s(E.notes||[]),c.trim()&&f("")},x=async()=>{_(!0);try{const M=await WE();d(M.content)}catch{}finally{_(!1)}};return I.jsxs("div",{className:"flex flex-col gap-3 h-full",children:[I.jsxs("div",{className:"flex items-center justify-between text-xs font-mono",children:[I.jsxs("span",{className:"text-amber-300 flex items-center gap-1.5",children:[I.jsx(ZM,{className:"w-3.5 h-3.5"})," MULTIMANGO LIVE PULSE"]}),I.jsxs("button",{type:"button",onClick:x,disabled:p,className:"px-2.5 py-1 rounded-lg bg-amber-400/20 border border-amber-400/40 text-amber-200 flex items-center gap-1 cursor-pointer",children:[I.jsx(fr,{className:"w-3 h-3"})," ",p?"...":"AI PULSE"]})]}),I.jsx("div",{className:"h-4 w-full rounded-full overflow-hidden flex bg-slate-900 border border-slate-800",children:o.map(M=>I.jsx("div",{style:{width:`${M.count/v*100}%`,backgroundColor:M.color},title:`${M.label}: ${M.count}`,className:"h-full transition-all duration-300"},M.id))}),I.jsx("div",{className:"grid grid-cols-2 gap-2",children:o.map(M=>I.jsxs("button",{type:"button",onClick:()=>m(M.id),className:"flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2.5 text-left hover:border-cyan-400/50 transition cursor-pointer",children:[I.jsxs("div",{className:"flex items-center gap-2",children:[I.jsx("span",{className:"w-2.5 h-2.5 rounded-full",style:{backgroundColor:M.color}}),I.jsx("span",{className:"text-xs font-medium text-white",children:M.label})]}),I.jsx("span",{className:"font-mono text-xs font-bold text-slate-300",children:M.count})]},M.id))}),I.jsxs("div",{className:"flex gap-2",children:[I.jsx("input",{value:c,onChange:M=>f(M.target.value),placeholder:"Optional now-note (click a mood above to log)...",className:"flex-1 rounded-lg bg-slate-900 border border-slate-700 px-3 py-1.5 text-xs text-white outline-none"}),I.jsx("button",{type:"button",onClick:()=>o[0]&&m(o[0].id),className:"px-2.5 py-1.5 rounded-lg bg-slate-800 text-slate-200 cursor-pointer",children:I.jsx(ux,{className:"w-3.5 h-3.5"})})]}),h&&I.jsx("p",{className:"text-xs text-amber-100 bg-amber-950/40 border border-amber-500/30 rounded-lg px-3 py-2",children:h}),a.length>0&&I.jsx("div",{className:"text-[11px] font-mono text-slate-400 space-y-1 max-h-20 overflow-y-auto",children:a.slice(0,3).map(M=>I.jsxs("div",{className:"truncate",children:[I.jsxs("span",{className:"text-cyan-400",children:["[",M.tag,"]"]})," ",M.text]},M.id))})]})},fC=()=>{const o=Ht.useRef(null),[e,a]=Ht.useState("dune"),[s,c]=Ht.useState("and thus it begins... 42 crypt: 42 deadline."),[f,h]=Ht.useState(!1);Ht.useEffect(()=>{const p=o.current;if(!p)return;const _=p.getContext("2d");if(!_)return;let v=0;const m=Array.from({length:70},()=>({x:Math.random()*p.width,y:Math.random()*p.height,r:1+Math.random()*2,vx:.4+Math.random()*.9,vy:(Math.random()-.5)*.3})),x=Math.floor(p.width/14),M=Array(x).fill(1),E=()=>{if(e==="dune"){const T=_.createLinearGradient(0,0,0,p.height);T.addColorStop(0,"#1b1020"),T.addColorStop(1,"#3b1d2e"),_.fillStyle=T,_.fillRect(0,0,p.width,p.height);for(const S of m)S.x+=S.vx,S.y+=S.vy+Math.sin(S.x*.02)*.25,S.x>p.width&&(S.x=0),_.fillStyle="rgba(255, 211, 138, 0.72)",_.beginPath(),_.arc(S.x,S.y,S.r,0,Math.PI*2),_.fill()}else{_.fillStyle="rgba(5, 7, 14, 0.14)",_.fillRect(0,0,p.width,p.height),_.fillStyle="#39ff14",_.font="12px JetBrains Mono, monospace";for(let T=0;T<M.length;T++){const S="42YAEGER01"[Math.floor(Math.random()*10)];_.fillText(S,T*14,M[T]*14),M[T]*14>p.height&&Math.random()>.975&&(M[T]=0),M[T]++}}v=requestAnimationFrame(E)};return v=requestAnimationFrame(E),()=>cancelAnimationFrame(v)},[e]);const d=async()=>{h(!0);try{const p=await dl("creative",[{role:"system",content:"You are the Journal Entry I narrator. Write one poetic, philosophical, slightly Jamaican-flavored 2-sentence reflection."},{role:"user",content:`Current act: ${e}. Previous line: ${s}`}],{max_tokens:120});c(p.content)}catch{}finally{h(!1)}};return I.jsxs("div",{className:"flex flex-col gap-3 h-full",children:[I.jsxs("div",{className:"flex items-center justify-between text-xs font-mono",children:[I.jsxs("div",{className:"flex gap-1.5",children:[I.jsx("button",{type:"button",onClick:()=>a("dune"),className:`px-2.5 py-1 rounded-lg cursor-pointer ${e==="dune"?"bg-amber-300 text-black font-bold":"bg-slate-900 text-slate-300 border border-slate-700"}`,children:"ACT I: DUNE"}),I.jsx("button",{type:"button",onClick:()=>a("crypt"),className:`px-2.5 py-1 rounded-lg cursor-pointer ${e==="crypt"?"bg-emerald-400 text-black font-bold":"bg-slate-900 text-slate-300 border border-slate-700"}`,children:"ACT VII: 42 CRYPT"})]}),I.jsxs("button",{type:"button",onClick:d,disabled:f,className:"px-2.5 py-1 rounded-lg bg-amber-950/80 border border-amber-400/40 text-amber-200 flex items-center gap-1 cursor-pointer",children:[I.jsx(fr,{className:"w-3 h-3"})," ",f?"...":"AI ENTRY"]})]}),I.jsxs("div",{className:"relative rounded-xl overflow-hidden border border-slate-800",children:[I.jsx("canvas",{ref:o,width:500,height:200,className:"w-full h-[190px] block"}),I.jsx("div",{className:"absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-3",children:I.jsxs("p",{className:"text-xs italic text-amber-100 flex items-start gap-2",children:[I.jsx(QM,{className:"w-3.5 h-3.5 shrink-0 mt-0.5 text-amber-300"}),I.jsx("span",{children:s})]})})]})]})},hC=({slug:o,title:e})=>{const[a,s]=Ht.useState(0);return I.jsxs("div",{className:"flex flex-col gap-2 h-full",children:[I.jsxs("div",{className:"flex items-center justify-between text-[11px] font-mono text-slate-400",children:[I.jsxs("span",{children:["SOURCE: /apps/",o,"/"]}),I.jsxs("button",{type:"button",onClick:()=>s(c=>c+1),className:"px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-300 hover:border-cyan-400 flex items-center gap-1 cursor-pointer",children:[I.jsx(EE,{className:"w-3 h-3"})," RELOAD"]})]}),I.jsx("div",{className:"flex-1 min-h-[280px] rounded-xl overflow-hidden border border-slate-800 bg-black",children:I.jsx("iframe",{src:`/apps/${o}/index.html`,title:e,loading:"lazy",className:"w-full h-full min-h-[280px] border-0 bg-white/5",sandbox:"allow-scripts allow-same-origin allow-forms allow-modals allow-popups allow-downloads allow-pointer-lock allow-popups-to-escape-sandbox allow-presentation",allow:"fullscreen; clipboard-write; gamepad; microphone; camera"},a)})]})};function dC(){const[o,e]=Ht.useState(null),[a,s]=Ht.useState("all"),[c,f]=Ht.useState(null),[h,d]=Ht.useState(""),[p,_]=Ht.useState(null),[v,m]=Ht.useState(!1);Ht.useEffect(()=>{HE().then(e).catch(()=>{})},[]);const x=S=>{f(y=>y===S?null:S)},M=async S=>{if(S.preventDefault(),!!h.trim()){m(!0);try{const y=await dl("auto",[{role:"system",content:"You are the Yaeger Showcase Arena Master Router. Answer crisply with helpful energy."},{role:"user",content:h}]);_({text:y.content,route:`${y.routedTier} · ${y.model}`})}catch(y){_({text:String(y),route:"error"})}finally{m(!1)}}},E=[{id:"media",cat:"arcade",title:"GBC & AI REELS",subtitle:"Game Boy Color Boot + Minimax H3 (47s) + Gemini Omni (47s)",badge:"SHOWCASE MEDIA",tierBadge:"Direct Edge",render:()=>I.jsx(FE,{onStartArcade:()=>{var S;(S=document.getElementById("pod-stickshot"))==null||S.scrollIntoView({behavior:"smooth"})}})},{id:"stickshot",cat:"arcade",title:"STICKSHOT",subtitle:"Fracture Protocol — Procedural Noir Shooter + AI Mission Director",badge:"CANVAS 2D",tierBadge:"smart-fast",render:()=>I.jsx(QE,{})},{id:"pulsebreaker",cat:"arcade",title:"PULSEBREAKER",subtitle:"Neon Rhythm Brick-Breaker + Live Combo Leaderboard",badge:"ARCADE",tierBadge:"smart-fast",render:()=>I.jsx(JE,{})},{id:"dweebs",cat:"3d",title:"DWEEBS 3D",subtitle:"Tiny Blobs. Huge Problems. Live Three.js Squishy Physics",badge:"3D PHYSICS",tierBadge:"smart-fast",render:()=>I.jsx(sC,{})},{id:"forma-kitbash",cat:"3d",title:"FORMA + KITBASH 3D",subtitle:"Unified 3D Studio, Modular Camp Kitbasher & AI Scene Generator",badge:"THREE.JS",tierBadge:"smart-code",render:()=>I.jsx(oC,{})},{id:"swarm",cat:"ai",title:"SWARMCONNECT",subtitle:"SwarmAgents Task Board, Goal Decomposer & Agent Coordinator",badge:"ORACLE API",tierBadge:"smart-reasoning",render:()=>I.jsx(lC,{})},{id:"omnexx",cat:"ai",title:"OMNEXX CORE",subtitle:"Autonomous Neo-Cybernetic Code & Architecture Terminal",badge:"CODE AGENT",tierBadge:"smart-code",render:()=>I.jsx(cC,{})},{id:"mynow",cat:"ai",title:"MYNOW PULSE",subtitle:"Multimango Continuous Tally Board & Live AI Synthesis",badge:"LIVE TALLY",tierBadge:"smart-fast",render:()=>I.jsx(uC,{})},{id:"journal",cat:"3d",title:"JOURNAL // 42 CRYPT",subtitle:"Sand Dune Particle Canvas, Matrix Crypt & AI Reflections",badge:"NARRATIVE",tierBadge:"smart-creative",render:()=>I.jsx(fC,{})},...[["raidball","arcade","RAIDBALL","Strike Lords: Faction Wars — 3D Trickshot Faction Raid (Mac Original)"],["gamewithfam","arcade","GAMEWITHFAM","Multiplayer Party & Family Game Hub (Monolith History)"],["zombie-game","arcade","ZOMBIE SURVIVAL","3D/Canvas Zombie Survival Experiment (Mac Original)"],["pictionary","arcade","PICTIONARY 100","100-Prompt Interactive Drawing & Guessing Game (Mac Original)"],["dweebs-orig","3d","DWEEBS ORIGINAL","Original Rapier3D + Three.js Dweebs Build (Monolith)"],["creature","3d","CREATURE 3D","Interactive 3D Creature Companion (Monolith History)"],["forma-orig","3d","FORMA STUDIO ORIGINAL","Original Forma 3D Prefab Studio Export (Monolith)"],["kitbash-orig","3d","KITBASH 3D ORIGINAL","Original Kitbash Modular Camp Export (Monolith)"],["evergrove","3d","EVERGROVE","Interactive World & Grove Environment (Monolith History)"],["unified","3d","UNIFIED FRONTIER","Persistent Frontier & Singularity World (Monolith History)"],["journal-orig","3d","JOURNAL ORIGINAL","Original 7-Act Sand Dune & 42 Crypt Experience (Monolith)"],["omnexx-orig","ai","OMNEXX ORIGINAL","Original Neo-Cybernetic Agent Terminal (Monolith)"],["hercules","ai","HERCULES","Heavy-Duty Automation & Task Runner (Monolith History)"],["whatisbest","ai","WHATISBEST","AI Comparison & Decision Matrix (Monolith History)"],["aria","ai","ARIA","AI Assistant & Interactive Interface (Monolith History)"],["aicoach","ai","AICOACH","Personal & Performance AI Coach (Monolith History)"],["spider-connect","ai","SPIDER CONNECT","Agent & Device Mesh Interface (Mac Original)"],["bucket","originals","BUCKET","Bucket List & Idea Capture Board (Monolith History)"],["cal","originals","CALENDAR // CAL","Time-Blocking & Schedule Workspace (Monolith History)"],["curaitor","originals","CURAITOR","AI Curation & Discovery Engine (Mac Original)"],["turbotoolbox","originals","TURBOTOOLBOX","Developer & Creator Utility Suite (Mac Original)"],["myainow","originals","MYAINOW","AI Workflow & Instant Workspace (Mac Original)"],["ourai","originals","OURAI","Collaborative AI Hub (Mac Original)"],["smartworkai","originals","SMARTWORKAI","AI Productivity & Automation (Mac Original)"],["earnwithai","originals","EARNWITHAI","AI Opportunity & Monetization Lab (Mac Original)"],["sugar","originals","SUGAR","Lightweight Web Companion App (Monolith History)"]].map(([S,y,O,L])=>({id:`orig-${S}`,cat:y,title:O,subtitle:L,badge:"ORIGINAL CODE",tierBadge:"LiteLLM Bridged",render:()=>I.jsx(hC,{slug:S,title:O})}))],T=E.filter(S=>a==="all"||S.cat===a);return I.jsxs("div",{className:"min-h-screen bg-[#05070e] text-slate-100 relative overflow-x-hidden",children:[I.jsx("div",{className:"pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(0,229,255,0.10),transparent_40%),radial-gradient(circle_at_80%_20%,rgba(255,46,147,0.08),transparent_40%)]"}),I.jsxs("header",{className:"sticky top-0 z-40 border-b border-slate-800/80 bg-[#05070e]/85 backdrop-blur-xl",children:[I.jsxs("div",{className:"mx-auto max-w-[1600px] px-4 py-3 flex flex-wrap items-center justify-between gap-3",children:[I.jsxs("div",{className:"flex items-center gap-3",children:[I.jsx("div",{className:"h-9 w-9 rounded-xl bg-gradient-to-br from-cyan-400 via-emerald-400 to-amber-300 flex items-center justify-center text-black font-display font-black text-sm shadow-[0_0_20px_rgba(0,229,255,0.35)]",children:"Y42"}),I.jsxs("div",{children:[I.jsx("h1",{className:"font-display text-base sm:text-lg font-black tracking-wider text-white",children:"YAEGER // SHOWCASE ARENA"}),I.jsx("p",{className:"text-[11px] font-mono text-slate-400",children:"Wah gwaan! 35 live app pods from Monolith + Mac running inna one unified arena."})]})]}),I.jsx("div",{className:"flex flex-wrap items-center gap-2 font-mono text-[11px]",children:I.jsxs("span",{className:`inline-flex items-center gap-1.5 rounded-full px-3 py-1 border ${o!=null&&o.litellm?"bg-emerald-950/60 border-emerald-500/40 text-emerald-300":"bg-amber-950/60 border-amber-500/40 text-amber-300"}`,children:[I.jsx(yE,{className:"w-3 h-3 animate-pulse"}),o!=null&&o.litellm?`VPS LITELLM ONLINE · GROQ(${o.providers.groq}) · MISTRAL(${o.providers.mistral}) · NVIDIA(${o.providers.nvidia})`:"CONNECTING ORACLE VPS..."]})})]}),I.jsxs("div",{className:"mx-auto max-w-[1600px] px-4 pb-3 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-2.5",children:[I.jsx("div",{className:"flex items-center gap-1.5 overflow-x-auto",children:[["all",`ALL ARENA PODS (${E.length})`],["arcade","ARCADE & MEDIA"],["3d","3D & WORLDS"],["ai","AI & AGENTS"],["originals","MAC & TOOLS"]].map(([S,y])=>I.jsx("button",{type:"button",onClick:()=>s(S),className:`px-3 py-1.5 rounded-lg font-mono text-xs shrink-0 cursor-pointer transition ${a===S?"bg-cyan-400 text-black font-bold":"bg-slate-900/90 text-slate-300 border border-slate-800 hover:border-cyan-400/40"}`,children:y},S))}),I.jsxs("form",{onSubmit:M,className:"flex items-center gap-2 flex-1 max-w-2xl",children:[I.jsxs("div",{className:"relative flex-1",children:[I.jsx(rE,{className:"w-3.5 h-3.5 text-cyan-400 absolute left-3 top-1/2 -translate-y-1/2"}),I.jsx("input",{value:h,onChange:S=>d(S.target.value),placeholder:"Ask the Smart Router anything (auto-routes Groq / Mistral / NVIDIA)...",className:"w-full rounded-lg bg-slate-900/90 border border-slate-700/80 pl-8 pr-3 py-1.5 text-xs text-white focus:border-cyan-400 outline-none"})]}),I.jsxs("button",{type:"submit",disabled:v,className:"px-3 py-1.5 rounded-lg bg-gradient-to-r from-cyan-400 to-emerald-400 text-black font-mono text-xs font-bold flex items-center gap-1 cursor-pointer shrink-0",children:[I.jsx(fr,{className:"w-3.5 h-3.5"})," ",v?"ROUTING...":"SMART ASK",I.jsx(ux,{className:"w-3 h-3"})]})]})]}),p&&I.jsx("div",{className:"mx-auto max-w-[1600px] px-4 pb-3",children:I.jsxs("div",{className:"rounded-xl border border-cyan-500/30 bg-slate-950/90 p-3 text-xs flex items-start justify-between gap-3",children:[I.jsxs("div",{className:"space-y-1",children:[I.jsxs("div",{className:"font-mono text-[10px] text-cyan-300 flex items-center gap-1",children:[I.jsx(hx,{className:"w-3 h-3"})," ROUTED: ",p.route]}),I.jsx("p",{className:"text-slate-200 whitespace-pre-wrap",children:p.text})]}),I.jsx("button",{type:"button",onClick:()=>_(null),className:"text-slate-400 hover:text-white font-mono text-xs cursor-pointer",children:"[X]"})]})})]}),I.jsx("main",{className:"mx-auto max-w-[1600px] p-4 sm:p-6",children:I.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5",children:T.map(S=>I.jsx(BE,{id:S.id,title:S.title,subtitle:S.subtitle,badge:S.badge,tierBadge:S.tierBadge,expanded:c===S.id,onToggleExpand:x,children:S.render()},S.id))})})]})}VM.createRoot(document.getElementById("root")).render(I.jsx(Ht.StrictMode,{children:I.jsx(dC,{})}));
