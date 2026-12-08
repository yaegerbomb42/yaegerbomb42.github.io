(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const f of l)if(f.type==="childList")for(const d of f.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const f={};return l.integrity&&(f.integrity=l.integrity),l.referrerPolicy&&(f.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?f.credentials="include":l.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(l){if(l.ep)return;l.ep=!0;const f=i(l);fetch(l.href,f)}})();var gh={exports:{}},sl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var h_;function vM(){if(h_)return sl;h_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,f){var d=null;if(f!==void 0&&(d=""+f),l.key!==void 0&&(d=""+l.key),"key"in l){f={};for(var h in l)h!=="key"&&(f[h]=l[h])}else f=l;return l=f.ref,{$$typeof:o,type:s,key:d,ref:l!==void 0?l:null,props:f}}return sl.Fragment=e,sl.jsx=i,sl.jsxs=i,sl}var p_;function _M(){return p_||(p_=1,gh.exports=vM()),gh.exports}var R=_M(),vh={exports:{}},se={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var m_;function xM(){if(m_)return se;m_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),_=Symbol.for("react.view_transition"),M=Symbol.iterator;function b(L){return L===null||typeof L!="object"?null:(L=M&&L[M]||L["@@iterator"],typeof L=="function"?L:null)}var T={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,S={};function U(L,Q,mt){this.props=L,this.context=Q,this.refs=S,this.updater=mt||T}U.prototype.isReactComponent={},U.prototype.setState=function(L,Q){if(typeof L!="object"&&typeof L!="function"&&L!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,L,Q,"setState")},U.prototype.forceUpdate=function(L){this.updater.enqueueForceUpdate(this,L,"forceUpdate")};function O(){}O.prototype=U.prototype;function E(L,Q,mt){this.props=L,this.context=Q,this.refs=S,this.updater=mt||T}var V=E.prototype=new O;V.constructor=E,y(V,U.prototype),V.isPureReactComponent=!0;var F=Array.isArray;function P(){}var k={H:null,A:null,T:null,S:null},w=Object.prototype.hasOwnProperty;function N(L,Q,mt){var ft=mt.ref;return{$$typeof:o,type:L,key:Q,ref:ft!==void 0?ft:null,props:mt}}function B(L,Q){return N(L.type,Q,L.props)}function et(L){return typeof L=="object"&&L!==null&&L.$$typeof===o}function Y(L){var Q={"=":"=0",":":"=2"};return"$"+L.replace(/[=:]/g,function(mt){return Q[mt]})}var H=/\/+/g;function st(L,Q){return typeof L=="object"&&L!==null&&L.key!=null?Y(""+L.key):Q.toString(36)}function G(L){switch(L.status){case"fulfilled":return L.value;case"rejected":throw L.reason;default:switch(typeof L.status=="string"?L.then(P,P):(L.status="pending",L.then(function(Q){L.status==="pending"&&(L.status="fulfilled",L.value=Q)},function(Q){L.status==="pending"&&(L.status="rejected",L.reason=Q)})),L.status){case"fulfilled":return L.value;case"rejected":throw L.reason}}throw L}function at(L,Q,mt,ft,Tt){var jt=typeof L;(jt==="undefined"||jt==="boolean")&&(L=null);var Ut=!1;if(L===null)Ut=!0;else switch(jt){case"bigint":case"string":case"number":Ut=!0;break;case"object":switch(L.$$typeof){case o:case e:Ut=!0;break;case v:return Ut=L._init,at(Ut(L._payload),Q,mt,ft,Tt)}}if(Ut)return Tt=Tt(L),Ut=ft===""?"."+st(L,0):ft,F(Tt)?(mt="",Ut!=null&&(mt=Ut.replace(H,"$&/")+"/"),at(Tt,Q,mt,"",function(oe){return oe})):Tt!=null&&(et(Tt)&&(Tt=B(Tt,mt+(Tt.key==null||L&&L.key===Tt.key?"":(""+Tt.key).replace(H,"$&/")+"/")+Ut)),Q.push(Tt)),1;Ut=0;var Rt=ft===""?".":ft+":";if(F(L))for(var Ht=0;Ht<L.length;Ht++)ft=L[Ht],jt=Rt+st(ft,Ht),Ut+=at(ft,Q,mt,jt,Tt);else if(Ht=b(L),typeof Ht=="function")for(L=Ht.call(L),Ht=0;!(ft=L.next()).done;)ft=ft.value,jt=Rt+st(ft,Ht++),Ut+=at(ft,Q,mt,jt,Tt);else if(jt==="object"){if(typeof L.then=="function")return at(G(L),Q,mt,ft,Tt);throw Q=String(L),Error("Objects are not valid as a React child (found: "+(Q==="[object Object]"?"object with keys {"+Object.keys(L).join(", ")+"}":Q)+"). If you meant to render a collection of children, use an array instead.")}return Ut}function J(L,Q,mt){if(L==null)return L;var ft=[],Tt=0;return at(L,ft,"","",function(jt){return Q.call(mt,jt,Tt++)}),ft}function xt(L){if(L._status===-1){var Q=L._result,mt=Q();mt.then(function(ft){(L._status===0||L._status===-1)&&(L._status=1,L._result=ft,mt.status===void 0&&(mt.status="fulfilled",mt.value=ft))},function(ft){(L._status===0||L._status===-1)&&(L._status=2,L._result=ft,mt.status===void 0&&(mt.status="rejected",mt.reason=ft))}),L._status===-1&&(L._status=0,L._result=mt)}if(L._status===1)return L._result.default;throw L._result}var Mt=typeof reportError=="function"?reportError:function(L){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var Q=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof L=="object"&&L!==null&&typeof L.message=="string"?String(L.message):String(L),error:L});if(!window.dispatchEvent(Q))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",L);return}console.error(L)};function Ft(L){var Q=k.T,mt={};mt.types=Q!==null?Q.types:null,k.T=mt;try{var ft=L(),Tt=k.S;Tt!==null&&Tt(mt,ft),typeof ft=="object"&&ft!==null&&typeof ft.then=="function"&&ft.then(P,Mt)}catch(jt){Mt(jt)}finally{Q!==null&&mt.types!==null&&(Q.types=mt.types),k.T=Q}}function te(L){var Q=k.T;if(Q!==null){var mt=Q.types;mt===null?Q.types=[L]:mt.indexOf(L)===-1&&mt.push(L)}else Ft(te.bind(null,L))}var ge={map:J,forEach:function(L,Q,mt){J(L,function(){Q.apply(this,arguments)},mt)},count:function(L){var Q=0;return J(L,function(){Q++}),Q},toArray:function(L){return J(L,function(Q){return Q})||[]},only:function(L){if(!et(L))throw Error("React.Children.only expected to receive a single React element child.");return L}};return se.Activity=m,se.Children=ge,se.Component=U,se.Fragment=i,se.Profiler=l,se.PureComponent=E,se.StrictMode=s,se.Suspense=p,se.ViewTransition=_,se.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=k,se.__COMPILER_RUNTIME={__proto__:null,c:function(L){return k.H.useMemoCache(L)}},se.addTransitionType=te,se.cache=function(L){return function(){return L.apply(null,arguments)}},se.cacheSignal=function(){return null},se.cloneElement=function(L,Q,mt){if(L==null)throw Error("The argument must be a React element, but you passed "+L+".");var ft=y({},L.props),Tt=L.key;if(Q!=null)for(jt in Q.key!==void 0&&(Tt=""+Q.key),Q)!w.call(Q,jt)||jt==="key"||jt==="__self"||jt==="__source"||jt==="ref"&&Q.ref===void 0||(ft[jt]=Q[jt]);var jt=arguments.length-2;if(jt===1)ft.children=mt;else if(1<jt){for(var Ut=Array(jt),Rt=0;Rt<jt;Rt++)Ut[Rt]=arguments[Rt+2];ft.children=Ut}return N(L.type,Tt,ft)},se.createContext=function(L){return L={$$typeof:d,_currentValue:L,_currentValue2:L,_threadCount:0,Provider:null,Consumer:null},L.Provider=L,L.Consumer={$$typeof:f,_context:L},L},se.createElement=function(L,Q,mt){var ft,Tt={},jt=null;if(Q!=null)for(ft in Q.key!==void 0&&(jt=""+Q.key),Q)w.call(Q,ft)&&ft!=="key"&&ft!=="__self"&&ft!=="__source"&&(Tt[ft]=Q[ft]);var Ut=arguments.length-2;if(Ut===1)Tt.children=mt;else if(1<Ut){for(var Rt=Array(Ut),Ht=0;Ht<Ut;Ht++)Rt[Ht]=arguments[Ht+2];Tt.children=Rt}if(L&&L.defaultProps)for(ft in Ut=L.defaultProps,Ut)Tt[ft]===void 0&&(Tt[ft]=Ut[ft]);return N(L,jt,Tt)},se.createRef=function(){return{current:null}},se.forwardRef=function(L){return{$$typeof:h,render:L}},se.isValidElement=et,se.lazy=function(L){return{$$typeof:v,_payload:{_status:-1,_result:L},_init:xt}},se.memo=function(L,Q){return{$$typeof:g,type:L,compare:Q===void 0?null:Q}},se.startTransition=Ft,se.unstable_useCacheRefresh=function(){return k.H.useCacheRefresh()},se.use=function(L){return k.H.use(L)},se.useActionState=function(L,Q,mt){return k.H.useActionState(L,Q,mt)},se.useCallback=function(L,Q){return k.H.useCallback(L,Q)},se.useContext=function(L){return k.H.useContext(L)},se.useDebugValue=function(){},se.useDeferredValue=function(L,Q){return k.H.useDeferredValue(L,Q)},se.useEffect=function(L,Q){return k.H.useEffect(L,Q)},se.useEffectEvent=function(L){return k.H.useEffectEvent(L)},se.useId=function(){return k.H.useId()},se.useImperativeHandle=function(L,Q,mt){return k.H.useImperativeHandle(L,Q,mt)},se.useInsertionEffect=function(L,Q){return k.H.useInsertionEffect(L,Q)},se.useLayoutEffect=function(L,Q){return k.H.useLayoutEffect(L,Q)},se.useMemo=function(L,Q){return k.H.useMemo(L,Q)},se.useOptimistic=function(L,Q){return k.H.useOptimistic(L,Q)},se.useReducer=function(L,Q,mt){return k.H.useReducer(L,Q,mt)},se.useRef=function(L){return k.H.useRef(L)},se.useState=function(L){return k.H.useState(L)},se.useSyncExternalStore=function(L,Q,mt){return k.H.useSyncExternalStore(L,Q,mt)},se.useTransition=function(){return k.H.useTransition()},se.version="19.3.1",se}var g_;function qp(){return g_||(g_=1,vh.exports=xM()),vh.exports}var yt=qp(),_h={exports:{}},ol={},xh={exports:{}},yh={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var v_;function yM(){return v_||(v_=1,(function(o){function e(G,at){var J=G.length;G.push(at);t:for(;0<J;){var xt=J-1>>>1,Mt=G[xt];if(0<l(Mt,at))G[xt]=at,G[J]=Mt,J=xt;else break t}}function i(G){return G.length===0?null:G[0]}function s(G){if(G.length===0)return null;var at=G[0],J=G.pop();if(J!==at){G[0]=J;t:for(var xt=0,Mt=G.length,Ft=Mt>>>1;xt<Ft;){var te=2*(xt+1)-1,ge=G[te],L=te+1,Q=G[L];if(0>l(ge,J))L<Mt&&0>l(Q,ge)?(G[xt]=Q,G[L]=J,xt=L):(G[xt]=ge,G[te]=J,xt=te);else if(L<Mt&&0>l(Q,J))G[xt]=Q,G[L]=J,xt=L;else break t}}return at}function l(G,at){var J=G.sortIndex-at.sortIndex;return J!==0?J:G.id-at.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var p=[],g=[],v=1,m=null,_=3,M=!1,b=!1,T=!1,y=!1,S=typeof setTimeout=="function"?setTimeout:null,U=typeof clearTimeout=="function"?clearTimeout:null,O=typeof setImmediate<"u"?setImmediate:null;function E(G){for(var at=i(g);at!==null;){if(at.callback===null)s(g);else if(at.startTime<=G)s(g),at.sortIndex=at.expirationTime,e(p,at);else break;at=i(g)}}function V(G){if(T=!1,E(G),!b)if(i(p)!==null)b=!0,F||(F=!0,et());else{var at=i(g);at!==null&&st(V,at.startTime-G)}}var F=!1,P=-1,k=5,w=-1;function N(){return y?!0:!(o.unstable_now()-w<k)}function B(){if(y=!1,F){var G=o.unstable_now();w=G;var at=!0;try{t:{b=!1,T&&(T=!1,U(P),P=-1),M=!0;var J=_;try{e:{for(E(G),m=i(p);m!==null&&!(m.expirationTime>G&&N());){var xt=m.callback;if(typeof xt=="function"){m.callback=null,_=m.priorityLevel;var Mt=xt(m.expirationTime<=G);if(G=o.unstable_now(),typeof Mt=="function"){m.callback=Mt,E(G),at=!0;break e}m===i(p)&&s(p),E(G)}else s(p);m=i(p)}if(m!==null)at=!0;else{var Ft=i(g);Ft!==null&&st(V,Ft.startTime-G),at=!1}}break t}finally{m=null,_=J,M=!1}at=void 0}}finally{at?et():F=!1}}}var et;if(typeof O=="function")et=function(){O(B)};else if(typeof MessageChannel<"u"){var Y=new MessageChannel,H=Y.port2;Y.port1.onmessage=B,et=function(){H.postMessage(null)}}else et=function(){S(B,0)};function st(G,at){P=S(function(){G(o.unstable_now())},at)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(G){G.callback=null},o.unstable_forceFrameRate=function(G){0>G||125<G?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):k=0<G?Math.floor(1e3/G):5},o.unstable_getCurrentPriorityLevel=function(){return _},o.unstable_next=function(G){switch(_){case 1:case 2:case 3:var at=3;break;default:at=_}var J=_;_=at;try{return G()}finally{_=J}},o.unstable_requestPaint=function(){y=!0},o.unstable_runWithPriority=function(G,at){switch(G){case 1:case 2:case 3:case 4:case 5:break;default:G=3}var J=_;_=G;try{return at()}finally{_=J}},o.unstable_scheduleCallback=function(G,at,J){var xt=o.unstable_now();switch(typeof J=="object"&&J!==null?(J=J.delay,J=typeof J=="number"&&0<J?xt+J:xt):J=xt,G){case 1:var Mt=-1;break;case 2:Mt=250;break;case 5:Mt=1073741823;break;case 4:Mt=1e4;break;default:Mt=5e3}return Mt=J+Mt,G={id:v++,callback:at,priorityLevel:G,startTime:J,expirationTime:Mt,sortIndex:-1},J>xt?(G.sortIndex=J,e(g,G),i(p)===null&&G===i(g)&&(T?(U(P),P=-1):T=!0,st(V,J-xt))):(G.sortIndex=Mt,e(p,G),b||M||(b=!0,F||(F=!0,et()))),G},o.unstable_shouldYield=N,o.unstable_wrapCallback=function(G){var at=_;return function(){var J=_;_=at;try{return G.apply(this,arguments)}finally{_=J}}}})(yh)),yh}var __;function SM(){return __||(__=1,xh.exports=yM()),xh.exports}var Sh={exports:{}},On={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var x_;function MM(){if(x_)return On;x_=1;var o=qp();function e(v){var m="https://react.dev/errors/"+v;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var _=2;_<arguments.length;_++)m+="&args[]="+encodeURIComponent(arguments[_])}return"Minified React error #"+v+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(v,m,_){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:M==null?null:M===d?d:""+M,children:v,containerInfo:m,implementation:_}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function g(v,m){if(v==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return On.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,On.browser=function(v){return{$$typeof:f,_reason:v}},On.createPortal=function(v,m){var _=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(e(299));return h(v,m,null,_)},On.flushSync=function(v){var m=p.T,_=s.p;try{if(p.T=null,s.p=2,v)return v()}finally{p.T=m,s.p=_,s.d.f()}},On.preconnect=function(v,m){typeof v=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,s.d.C(v,m))},On.prefetchDNS=function(v){typeof v=="string"&&s.d.D(v)},On.preinit=function(v,m){if(typeof v=="string"&&m&&typeof m.as=="string"){var _=m.as,M=g(_,m.crossOrigin),b=typeof m.integrity=="string"?m.integrity:void 0,T=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;_==="style"?s.d.S(v,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:M,integrity:b,fetchPriority:T}):_==="script"&&s.d.X(v,{crossOrigin:M,integrity:b,fetchPriority:T,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},On.preinitModule=function(v,m){if(typeof v=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var _=g(m.as,m.crossOrigin);s.d.M(v,{crossOrigin:_,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&s.d.M(v)},On.preload=function(v,m){if(typeof v=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var _=m.as,M=g(_,m.crossOrigin);s.d.L(v,_,{crossOrigin:M,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},On.preloadModule=function(v,m){if(typeof v=="string")if(m){var _=g(m.as,m.crossOrigin);s.d.m(v,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:_,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else s.d.m(v)},On.requestFormReset=function(v){s.d.r(v)},On.unstable_batchedUpdates=function(v,m){return v(m)},On.useFormState=function(v,m,_){return p.H.useFormState(v,m,_)},On.useFormStatus=function(){return p.H.useHostTransitionStatus()},On.version="19.3.1",On}var y_;function bM(){if(y_)return Sh.exports;y_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Sh.exports=MM(),Sh.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var S_;function EM(){if(S_)return ol;S_=1;var o=SM(),e=qp(),i=bM();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function d(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(f(t)!==t)throw Error(s(188))}function g(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var c=a.return;if(c===null)break;var u=c.alternate;if(u===null){if(r=c.return,r!==null){a=r;continue}break}if(c.child===u.child){for(u=c.child;u;){if(u===a)return p(c),t;if(u===r)return p(c),n;u=u.sibling}throw Error(s(188))}if(a.return!==r.return)a=c,r=u;else{for(var x=!1,A=c.child;A;){if(A===a){x=!0,a=c,r=u;break}if(A===r){x=!0,r=c,a=u;break}A=A.sibling}if(!x){for(A=u.child;A;){if(A===a){x=!0,a=u,r=c;break}if(A===r){x=!0,r=u,a=c;break}A=A.sibling}if(!x)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function m(t,n,a,r,c,u){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,c,u)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&m(t.child,n,a,r,c,u))return!0;t=t.sibling}return!1}function _(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function b(t){var n=[null,null],a=_(t);return a===null||T(n,t,a.child,{foundSelf:!1}),n}function T(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&T(t,n,a.child,r))return!0;a=a.sibling}return!1}function y(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var S=null,U=null;function O(t,n,a){return t===a?!0:t===n?(S=t,!0):!1}function E(t,n,a){return t===a?(U=t,!1):t===n?(U!==null&&(S=t),!0):!1}function V(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function F(t,n,a){for(var r=0,c=t;c;c=a(c))r++;c=0;for(var u=n;u;u=a(u))c++;for(;0<r-c;)t=a(t),r--;for(;0<c-r;)n=a(n),c--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var P=Object.assign,k=Symbol.for("react.element"),w=Symbol.for("react.transitional.element"),N=Symbol.for("react.portal"),B=Symbol.for("react.fragment"),et=Symbol.for("react.strict_mode"),Y=Symbol.for("react.profiler"),H=Symbol.for("react.consumer"),st=Symbol.for("react.context"),G=Symbol.for("react.forward_ref"),at=Symbol.for("react.suspense"),J=Symbol.for("react.suspense_list"),xt=Symbol.for("react.memo"),Mt=Symbol.for("react.lazy"),Ft=Symbol.for("react.activity"),te=Symbol.for("react.legacy_hidden"),ge=Symbol.for("react.memo_cache_sentinel"),L=Symbol.for("react.view_transition"),Q=Symbol.for("react.recoverable"),mt=Symbol.iterator;function ft(t){return t===null||typeof t!="object"?null:(t=mt&&t[mt]||t["@@iterator"],typeof t=="function"?t:null)}var Tt=Symbol.for("react.client.reference");function jt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Tt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case B:return"Fragment";case Y:return"Profiler";case et:return"StrictMode";case at:return"Suspense";case J:return"SuspenseList";case Ft:return"Activity";case L:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case N:return"Portal";case st:return t.displayName||"Context";case H:return(t._context.displayName||"Context")+".Consumer";case G:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case xt:return n=t.displayName||null,n!==null?n:jt(t.type)||"Memo";case Mt:n=t._payload,t=t._init;try{return jt(t(n))}catch{}}return null}var Ut=Array.isArray,Rt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ht=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,oe={pending:!1,data:null,method:null,action:null},X=[],pn=-1;function le(t){return{current:t}}function Jt(t){0>pn||(t.current=X[pn],X[pn]=null,pn--)}function Nt(t,n){pn++,X[pn]=t.current,t.current=n}var Se=le(null),Wt=le(null),I=le(null),C=le(null);function ot(t,n){switch(Nt(I,n),Nt(Wt,t),Nt(Se,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?Mv(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=Mv(n),t=bv(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Jt(Se),Nt(Se,t)}function vt(){Jt(Se),Jt(Wt),Jt(I)}function St(t){var n=t.memoizedState;n!==null&&(zs._currentValue=n.memoizedState,Nt(C,t)),n=Se.current;var a=bv(n,t.type);n!==a&&(Nt(Wt,t),Nt(Se,a))}function gt(t){Wt.current===t&&(Jt(Se),Jt(Wt)),C.current===t&&(Jt(C),zs._currentValue=oe)}var qt,It;function Zt(t){if(qt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);qt=n&&n[1]||"",It=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+qt+t+It}var ee=!1;function bt(t,n){if(!t||ee)return"";ee=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var pt=function(){throw Error()};if(Object.defineProperty(pt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(pt,[])}catch(Dt){var W=Dt}Reflect.construct(t,[],pt)}else{try{pt.call()}catch(Dt){W=Dt}pt=!1;try{var it=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),pt=!0,new t}finally{pt&&(it!==void 0?Object.defineProperty(t.prototype,"props",it):delete t.prototype.props)}}}else{try{throw Error()}catch(Dt){W=Dt}(pt=t())&&typeof pt.catch=="function"&&pt.catch(function(){})}}catch(Dt){if(Dt&&W&&typeof Dt.stack=="string")return[Dt.stack,W.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=r.DetermineComponentFrameRoot(),x=u[0],A=u[1];if(x&&A){var z=x.split(`
`),K=A.split(`
`);for(c=r=0;r<z.length&&!z[r].includes("DetermineComponentFrameRoot");)r++;for(;c<K.length&&!K[c].includes("DetermineComponentFrameRoot");)c++;if(r===z.length||c===K.length)for(r=z.length-1,c=K.length-1;1<=r&&0<=c&&z[r]!==K[c];)c--;for(;1<=r&&0<=c;r--,c--)if(z[r]!==K[c]){if(r!==1||c!==1)do if(r--,c--,0>c||z[r]!==K[c]){var lt=`
`+z[r].replace(" at new "," at ");return t.displayName&&lt.includes("<anonymous>")&&(lt=lt.replace("<anonymous>",t.displayName)),lt}while(1<=r&&0<=c);break}}}finally{ee=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Zt(a):""}function Vt(t,n){switch(t.tag){case 26:case 27:case 5:return Zt(t.type);case 16:return Zt("Lazy");case 13:return t.child!==n&&n!==null?Zt("Suspense Fallback"):Zt("Suspense");case 19:return Zt("SuspenseList");case 0:case 15:return bt(t.type,!1);case 11:return bt(t.type.render,!1);case 1:return bt(t.type,!0);case 31:return Zt("Activity");case 30:return Zt("ViewTransition");default:return""}}function ne(t){try{var n="",a=null;do n+=Vt(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var ae=Object.prototype.hasOwnProperty,Gt=o.unstable_scheduleCallback,ve=o.unstable_cancelCallback,ue=o.unstable_shouldYield,He=o.unstable_requestPaint,q=o.unstable_now,zt=o.unstable_getCurrentPriorityLevel,dt=o.unstable_ImmediatePriority,_t=o.unstable_UserBlockingPriority,Pt=o.unstable_NormalPriority,Bt=o.unstable_LowPriority,ce=o.unstable_IdlePriority,Qe=o.log,yn=o.unstable_setDisableYieldValue,Ae=null,Ze=null;function Sn(t){if(typeof Qe=="function"&&yn(t),Ze&&typeof Ze.setStrictMode=="function")try{Ze.setStrictMode(Ae,t)}catch{}}var Pn=Math.clz32?Math.clz32:mo,Nl=Math.log,ta=Math.LN2;function mo(t){return t>>>=0,t===0?32:31-(Nl(t)/ta|0)|0}var mr=256,gr=262144,ea=4194304;function zi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function na(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var c=0,u=t.suspendedLanes,x=t.pingedLanes;t=t.warmLanes;var A=r&134217727;return A!==0?(r=A&~u,r!==0?c=zi(r):(x&=A,x!==0?c=zi(x):a||(a=A&~t,a!==0&&(c=zi(a))))):(A=r&~u,A!==0?c=zi(A):x!==0?c=zi(x):a||(a=r&~t,a!==0&&(c=zi(a)))),c===0?0:n!==0&&n!==c&&(n&u)===0&&(u=c&-c,a=n&-n,u>=a||u===32&&(a&4194048)!==0)?n:c}function Ca(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function go(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-Pn(a),c=1<<r;n|=t[r],a&=~c}return n}function Vu(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Dl(){var t=ea;return ea<<=1,(ea&62914560)===0&&(ea=4194304),t}function vo(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function vr(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function ju(t,n,a,r,c,u){var x=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var A=t.entanglements,z=t.expirationTimes,K=t.hiddenUpdates;for(a=x&~a;0<a;){var lt=31-Pn(a),pt=1<<lt;A[lt]=0,z[lt]=-1;var W=K[lt];if(W!==null)for(K[lt]=null,lt=0;lt<W.length;lt++){var it=W[lt];it!==null&&(it.lane&=-536870913)}a&=~pt}r!==0&&Ul(t,r,0),u!==0&&c===0&&t.tag!==0&&(t.suspendedLanes|=u&~(x&~n))}function Ul(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-Pn(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function D(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-Pn(a),c=1<<r;c&n|t[r]&n&&(t[r]|=n),a&=~c}}function $(t,n){var a=n&-n;return a=(a&42)!==0?1:ct(a),(a&(t.suspendedLanes|n))!==0?0:a}function ct(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function ut(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function tt(){var t=Ht.p;return t!==0?t:(t=window.event,t===void 0?32:s_(t.type))}function Et(t,n){var a=Ht.p;try{return Ht.p=t,n()}finally{Ht.p=a}}var wt=Math.random().toString(36).slice(2),At="__reactFiber$"+wt,Lt="__reactProps$"+wt,$t="__reactContainer$"+wt,re="__reactEvents$"+wt,Qt="__reactListeners$"+wt,we="__reactHandles$"+wt,Ne="__reactResources$"+wt,qe="__reactMarker$"+wt,Ve="__reactLoad$"+wt;function _e(t){delete t[At],delete t[Lt],delete t[Qt],delete t[we]}function Yt(t){var n;if(n=t[At])return n;for(var a=t.parentNode;a;){if(n=a[$t]||a[At]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=Hv(t);t!==null;){if(a=t[At])return a;t=Hv(t)}return n}t=a,a=t.parentNode}return null}function Je(t){if(t=t[At]||t[$t]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Me(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function Mn(t){var n=t[Ne];return n||(n=t[Ne]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ke(t){t[qe]=!0}function zn(t){t[Ve]=void 0}var Na=new Set,je={};function on(t,n){mn(t,n),mn(t+"Capture",n)}function mn(t,n){for(je[t]=n,t=0;t<n.length;t++)Na.add(n[t])}var wn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Rn={},ts={};function ia(t){return ae.call(ts,t)?!0:ae.call(Rn,t)?!1:wn.test(t)?ts[t]=!0:(Rn[t]=!0,!1)}var De=!1;function lm(){var t=De;return De=!1,t}function Ll(t,n,a){if(ia(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Ol(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function aa(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function ei(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function cm(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function z1(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var c=r.get,u=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(x){a=""+x,u.call(this,x)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(x){a=""+x},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Xu(t){if(!t._valueTracker){var n=cm(t)?"checked":"value";t._valueTracker=z1(t,n,""+t[n])}}function um(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=cm(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var B1=/[\n"\\]/g;function di(t){return t.replace(B1,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function qu(t,n,a,r,c,u,x,A){t.name="",x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"?t.type=x:t.removeAttribute("type"),n!=null?x==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ei(n)):t.value!==""+ei(n)&&(t.value=""+ei(n)):x!=="submit"&&x!=="reset"||t.removeAttribute("value"),n!=null?x==="number"&&t.value==n?Wu(t,ei(t.value)):Wu(t,ei(n)):a!=null?Wu(t,ei(a)):r!=null&&t.removeAttribute("value"),c==null&&u!=null&&(t.defaultChecked=!!u),c!=null&&(t.checked=c&&typeof c!="function"&&typeof c!="symbol"),A!=null&&typeof A!="function"&&typeof A!="symbol"&&typeof A!="boolean"?t.name=""+ei(A):t.removeAttribute("name")}function fm(t,n,a,r,c,u,x,A){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(t.type=u),n!=null||a!=null){if(!(u!=="submit"&&u!=="reset"||n!=null)){Xu(t);return}a=a!=null?""+ei(a):"",n=n!=null?""+ei(n):a,A||n===t.value||(t.value=n),t.defaultValue=n}r=r??c,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=A?t.checked:!!r,t.defaultChecked=!!r,x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"&&(t.name=x),Xu(t)}function Wu(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function es(t,n,a,r){if(t=t.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<t.length;a++)c=n.hasOwnProperty("$"+t[a].value),t[a].selected!==c&&(t[a].selected=c),c&&r&&(t[a].defaultSelected=!0)}else{for(a=""+ei(a),n=null,c=0;c<t.length;c++){if(t[c].value===a){t[c].selected=!0,r&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function dm(t,n,a){if(n!=null&&(n=""+ei(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ei(a):""}function hm(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(Ut(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=ei(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),Xu(t)}function ns(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var F1=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function pm(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||F1.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function mm(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",De=!0);for(var c in n)r=n[c],n.hasOwnProperty(c)&&a[c]!==r&&(pm(t,c,r),De=!0)}else for(var u in n)n.hasOwnProperty(u)&&pm(t,u,n[u])}function Yu(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var H1=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),k1=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Il(t){return k1.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Bi(){}var Zu=null;function Ku(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var is=null,as=null;function gm(t){var n=Je(t);if(n&&(t=n.stateNode)){var a=t[Lt]||null;t:switch(t=n.stateNode,n.type){case"input":if(qu(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+di(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var c=r[Lt]||null;if(!c)throw Error(s(90));qu(r,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&um(r)}break t;case"textarea":dm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&es(t,!!a.multiple,n,!1)}}}var Qu=!1;function vm(t,n,a){if(Qu)return t(n,a);Qu=!0;try{var r=t(n);return r}finally{if(Qu=!1,(is!==null||as!==null)&&(Ic(),is&&(n=is,t=as,as=is=null,gm(n),t)))for(n=0;n<t.length;n++)gm(t[n])}}function _o(t,n){var a=t.stateNode;if(a===null)return null;var r=a[Lt]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var ra=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ju=!1;if(ra)try{var xo={};Object.defineProperty(xo,"passive",{get:function(){Ju=!0}}),window.addEventListener("test",xo,xo),window.removeEventListener("test",xo,xo)}catch{Ju=!1}var Da=null,$u=null,Pl=null;function _m(){if(Pl)return Pl;var t,n=$u,a=n.length,r,c="value"in Da?Da.value:Da.textContent,u=c.length;for(t=0;t<a&&n[t]===c[t];t++);var x=a-t;for(r=1;r<=x&&n[a-r]===c[u-r];r++);return Pl=c.slice(t,1<r?1-r:void 0)}function zl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Bl(){return!0}function xm(){return!1}function kn(t){function n(a,r,c,u,x){this._reactName=a,this._targetInst=c,this.type=r,this.nativeEvent=u,this.target=x,this.currentTarget=null;for(var A in t)t.hasOwnProperty(A)&&(a=t[A],this[A]=a?a(u):u[A]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Bl:xm,this.isPropagationStopped=xm,this}return P(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Bl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Bl)},persist:function(){},isPersistent:Bl}),n}var Ua={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Fl=kn(Ua),yo=P({},Ua,{view:0,detail:0}),G1=kn(yo),tf,ef,So,Hl=P({},yo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:af,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==So&&(So&&t.type==="mousemove"?(tf=t.screenX-So.screenX,ef=t.screenY-So.screenY):ef=tf=0,So=t),tf)},movementY:function(t){return"movementY"in t?t.movementY:ef}}),ym=kn(Hl),V1=P({},Hl,{dataTransfer:0}),j1=kn(V1),X1=P({},yo,{relatedTarget:0}),nf=kn(X1),q1=P({},Ua,{animationName:0,elapsedTime:0,pseudoElement:0}),W1=kn(q1),Y1=P({},Ua,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Z1=kn(Y1),K1=P({},Ua,{data:0}),Sm=kn(K1),Q1={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},J1={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},$1={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ty(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=$1[t])?!!n[t]:!1}function af(){return ty}var ey=P({},yo,{key:function(t){if(t.key){var n=Q1[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=zl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?J1[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:af,charCode:function(t){return t.type==="keypress"?zl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?zl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),ny=kn(ey),iy=P({},Hl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Mm=kn(iy),ay=P({},Ua,{submitter:0}),ry=kn(ay),sy=P({},yo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:af}),oy=kn(sy),ly=P({},Ua,{propertyName:0,elapsedTime:0,pseudoElement:0}),cy=kn(ly),uy=P({},Hl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),fy=kn(uy),dy=P({},Ua,{newState:0,oldState:0,source:0}),hy=kn(dy),py=[9,13,27,32],rf=ra&&"CompositionEvent"in window,Mo=null;ra&&"documentMode"in document&&(Mo=document.documentMode);var my=ra&&"TextEvent"in window&&!Mo,bm=ra&&(!rf||Mo&&8<Mo&&11>=Mo),Em=" ",Tm=!1;function Am(t,n){switch(t){case"keyup":return py.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function wm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var rs=!1;function gy(t,n){switch(t){case"compositionend":return wm(n);case"keypress":return n.which!==32?null:(Tm=!0,Em);case"textInput":return t=n.data,t===Em&&Tm?null:t;default:return null}}function vy(t,n){if(rs)return t==="compositionend"||!rf&&Am(t,n)?(t=_m(),Pl=$u=Da=null,rs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return bm&&n.locale!=="ko"?null:n.data;default:return null}}var _y={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Rm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!_y[t.type]:n==="textarea"}function Cm(t,n,a,r){is?as?as.push(r):as=[r]:is=r,n=kc(n,"onChange"),0<n.length&&(a=new Fl("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var bo=null,Eo=null;function xy(t){gv(t,0)}function kl(t){var n=Me(t);if(um(n))return t}function Nm(t,n){if(t==="change")return n}var Dm=!1;if(ra){var sf;if(ra){var of="oninput"in document;if(!of){var Um=document.createElement("div");Um.setAttribute("oninput","return;"),of=typeof Um.oninput=="function"}sf=of}else sf=!1;Dm=sf&&(!document.documentMode||9<document.documentMode)}function Lm(){bo&&(bo.detachEvent("onpropertychange",Om),Eo=bo=null)}function Om(t){if(t.propertyName==="value"&&kl(Eo)){var n=[];Cm(n,Eo,t,Ku(t)),vm(xy,n)}}function yy(t,n,a){t==="focusin"?(Lm(),bo=n,Eo=a,bo.attachEvent("onpropertychange",Om)):t==="focusout"&&Lm()}function Sy(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return kl(Eo)}function My(t,n){if(t==="click")return kl(n)}function by(t,n){if(t==="input"||t==="change")return kl(n)}function Ey(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ni=typeof Object.is=="function"?Object.is:Ey;function To(t,n){if(ni(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var c=a[r];if(!ae.call(n,c)||!ni(t[c],n[c]))return!1}return!0}function lf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Im(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Pm(t,n){var a=Im(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Im(a)}}function zm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?zm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Bm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=lf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=lf(t.document)}return n}function cf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var Ty=ra&&"documentMode"in document&&11>=document.documentMode,ss=null,uf=null,Ao=null,ff=!1;function Fm(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;ff||ss==null||ss!==lf(r)||(r=ss,"selectionStart"in r&&cf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Ao&&To(Ao,r)||(Ao=r,r=kc(uf,"onSelect"),0<r.length&&(n=new Fl("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=ss)))}function _r(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var os={animationend:_r("Animation","AnimationEnd"),animationiteration:_r("Animation","AnimationIteration"),animationstart:_r("Animation","AnimationStart"),transitionrun:_r("Transition","TransitionRun"),transitionstart:_r("Transition","TransitionStart"),transitioncancel:_r("Transition","TransitionCancel"),transitionend:_r("Transition","TransitionEnd")},df={},Hm={};ra&&(Hm=document.createElement("div").style,"AnimationEvent"in window||(delete os.animationend.animation,delete os.animationiteration.animation,delete os.animationstart.animation),"TransitionEvent"in window||delete os.transitionend.transition);function xr(t){if(df[t])return df[t];if(!os[t])return t;var n=os[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Hm)return df[t]=n[a];return t}var km=xr("animationend"),Gm=xr("animationiteration"),Vm=xr("animationstart"),Ay=xr("transitionrun"),wy=xr("transitionstart"),Ry=xr("transitioncancel"),jm=xr("transitionend"),Xm=new Map,hf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");hf.push("scrollEnd");function Ei(t,n){Xm.set(t,n),on(n,[t])}var Cy=0;function sa(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Ri.identifierPrefix;var a=Cy++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function qm(t){if(t==null||typeof t=="string")return t;var n=null,a=ws;if(a!==null)for(var r=0;r<a.length;r++){var c=t[a[r]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??t.default}function oa(t,n){return t=qm(t),n=qm(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Gl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},hi=[],ls=0,pf=0;function Vl(){for(var t=ls,n=pf=ls=0;n<t;){var a=hi[n];hi[n++]=null;var r=hi[n];hi[n++]=null;var c=hi[n];hi[n++]=null;var u=hi[n];if(hi[n++]=null,r!==null&&c!==null){var x=r.pending;x===null?c.next=c:(c.next=x.next,x.next=c),r.pending=c}u!==0&&Wm(a,c,u)}}function jl(t,n,a,r){hi[ls++]=t,hi[ls++]=n,hi[ls++]=a,hi[ls++]=r,pf|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function mf(t,n,a,r){return jl(t,n,a,r),Xl(t)}function yr(t,n){return jl(t,null,null,n),Xl(t)}function Wm(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var c=!1,u=t.return;u!==null;)u.childLanes|=a,r=u.alternate,r!==null&&(r.childLanes|=a),u.tag===22&&(t=u.stateNode,t===null||t._visibility&1||(c=!0)),t=u,u=u.return;return t.tag===3?(u=t.stateNode,c&&n!==null&&(c=31-Pn(a),t=u.hiddenUpdates,r=t[c],r===null?t[c]=[n]:r.push(n),n.lane=a|536870912),u):null}function Xl(t){if(50<Yo)throw Yo=0,Oc=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var cs={};function Ny(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Wn(t,n,a,r){return new Ny(t,n,a,r)}function gf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function la(t,n){var a=t.alternate;return a===null?(a=Wn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Ym(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function ql(t,n,a,r,c,u){var x=0;if(r=t,typeof r=="function")gf(r)&&(x=1);else if(typeof r=="string")x=aM(t,a,Se.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case Ft:return t=Wn(31,a,n,c),t.elementType=Ft,t.lanes=u,t;case B:return Sr(a.children,c,u,n);case et:x=8,c|=24;break;case Y:return t=Wn(12,a,n,c|2),t.elementType=Y,t.lanes=u,t;case at:return t=Wn(13,a,n,c),t.elementType=at,t.lanes=u,t;case J:return t=Wn(19,a,n,c),t.elementType=J,t.lanes=u,t;case te:case L:return t=c|32,t=Wn(30,a,n,t),t.elementType=L,t.lanes=u,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case st:x=10;break t;case H:x=9;break t;case G:x=11;break t;case xt:x=14;break t;case Mt:x=16,r=null;break t}x=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=Wn(x,a,n,c),n.elementType=t,n.type=r,n.lanes=u,n}function Sr(t,n,a,r){return t=Wn(7,t,r,n),t.lanes=a,t}function vf(t,n,a){return t=Wn(6,t,null,n),t.lanes=a,t}function Zm(t){var n=Wn(18,null,null,0);return n.stateNode=t,n}function _f(t,n,a){return n=Wn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Km=new WeakMap;function pi(t,n){if(typeof t=="object"&&t!==null){var a=Km.get(t);return a!==void 0?a:(n={value:t,source:n,stack:ne(n)},Km.set(t,n),n)}return{value:t,source:n,stack:ne(n)}}var us=[],fs=0,Wl=null,wo=0,mi=[],gi=0,La=null,Fi=1,Hi="";function ca(t,n){us[fs++]=wo,us[fs++]=Wl,Wl=t,wo=n}function Qm(t,n,a){mi[gi++]=Fi,mi[gi++]=Hi,mi[gi++]=La,La=t;var r=Fi;t=Hi;var c=32-Pn(r)-1;r&=~(1<<c),a+=1;var u=32-Pn(n)+c;if(30<u){var x=c-c%5;u=(r&(1<<x)-1).toString(32),r>>=x,c-=x,Fi=1<<32-Pn(n)+c|a<<c|r,Hi=u+t}else Fi=1<<u|a<<c|r,Hi=t}function Yl(t){t.return!==null&&(ca(t,1),Qm(t,1,0))}function xf(t){for(;t===Wl;)Wl=us[--fs],us[fs]=null,wo=us[--fs],us[fs]=null;for(;t===La;)La=mi[--gi],mi[gi]=null,Hi=mi[--gi],mi[gi]=null,Fi=mi[--gi],mi[gi]=null}function Jm(t,n){mi[gi++]=Fi,mi[gi++]=Hi,mi[gi++]=La,Fi=n.id,Hi=n.overflow,La=t}var bn=null,We=null,me=!1,Oa=null,vi=!1,yf=Error(s(519));function Ia(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Ro(pi(n,t)),yf}function $m(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[At]=t,n[Lt]=r,a){case"dialog":ye("cancel",n),ye("close",n);break;case"iframe":case"object":case"embed":ye("load",n);break;case"video":case"audio":for(a=0;a<Ko.length;a++)ye(Ko[a],n);break;case"source":ye("error",n);break;case"img":case"image":case"link":ye("error",n),ye("load",n);break;case"details":ye("toggle",n);break;case"input":ye("invalid",n),fm(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":ye("invalid",n);break;case"textarea":ye("invalid",n),hm(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||yv(n.textContent,a)?(r.popover!=null&&(ye("beforetoggle",n),ye("toggle",n)),r.onScroll!=null&&ye("scroll",n),r.onScrollEnd!=null&&ye("scrollend",n),r.onClick!=null&&(n.onclick=Bi),n=!0):n=!1,n||Ia(t,!0)}function Zl(t){for(bn=t.return;bn;)switch(bn.tag){case 5:case 31:case 13:vi=!1;return;case 27:case 3:vi=!0;return;default:bn=bn.return}}function ds(t){if(t!==bn)return!1;if(!me)return Zl(t),me=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Kd(t.type,t.memoizedProps)),a=!a),a&&We&&Ia(t),Zl(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));We=Fv(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));We=Fv(t)}else n===27?(n=We,Qa(t.type)?(t=rh,rh=null,We=t):We=n):We=bn?xi(t.stateNode.nextSibling):null;return!0}function Mr(){We=bn=null,me=!1}function Sf(){var t=Oa;return t!==null&&(Kn===null?Kn=t:Kn.push.apply(Kn,t),Oa=null),t}function Ro(t){Oa===null?Oa=[t]:Oa.push(t)}var Mf=le(null),br=null,ua=null;function Pa(t,n,a){Nt(Mf,n._currentValue),n._currentValue=a}function fa(t){t._currentValue=Mf.current,Jt(Mf)}function Kl(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function bf(t,n,a,r){var c=t.child;for(c!==null&&(c.return=t);c!==null;){var u=c.dependencies;if(u!==null){var x=c.child;u=u.firstContext;t:for(;u!==null;){var A=u;u=c;for(var z=0;z<n.length;z++)if(A.context===n[z]){u.lanes|=a,A=u.alternate,A!==null&&(A.lanes|=a),Kl(u.return,a,t),r||(x=null);break t}u=A.next}}else if(c.tag===18){if(x=c.return,x===null)throw Error(s(341));x.lanes|=a,u=x.alternate,u!==null&&(u.lanes|=a),Kl(x,a,t),x=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,x=c.alternate,x!==null&&(x.lanes|=a),Kl(c.return,a,t),x=c.child,x=x!==null?x.sibling:null):x=c.child;if(x!==null)x.return=c;else for(x=c;x!==null;){if(x===t){x=null;break}if(c=x.sibling,c!==null){c.return=x.return,x=c;break}x=x.return}c=x}}function Er(t,n,a,r){t=null;for(var c=n,u=!1;c!==null;){if(!u){if((c.flags&524288)!==0)u=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var x=c.alternate;if(x===null)throw Error(s(387));if(x=x.memoizedProps,x!==null){var A=c.type;ni(c.pendingProps.value,x.value)||(t!==null?t.push(A):t=[A])}}else if(c===C.current){if(x=c.alternate,x===null)throw Error(s(387));x.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(t!==null?t.push(zs):t=[zs])}c=c.return}return t!==null&&bf(n,t,a,r),n.flags|=262144,t!==null}function Ql(t){for(t=t.firstContext;t!==null;){if(!ni(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Tr(t){br=t,ua=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Cn(t){return t0(br,t)}function Jl(t,n){return br===null&&Tr(t),t0(t,n)}function t0(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},ua===null){if(t===null)throw Error(s(308));ua=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else ua=ua.next=n;return a}var Dy=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},Uy=o.unstable_scheduleCallback,Ly=o.unstable_NormalPriority,ln={$$typeof:st,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ef(){return{controller:new Dy,data:new Map,refCount:0}}function Co(t){t.refCount--,t.refCount===0&&Uy(Ly,function(){t.controller.abort()})}function e0(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var No=null;function Oy(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Do=null,Tf=0,Ar=0,hs=null;function Iy(t,n){if(Do===null){var a=Do=[];Tf=0,Ar=kd(),hs={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Tf++,n.then(n0,n0),n}function n0(){if(--Tf===0&&(No=null,Do!==null)){hs!==null&&(hs.status="fulfilled");var t=Do;Do=null,Ar=0,hs=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function Py(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(r.status="rejected",r.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),r}var i0=Rt.S;Rt.S=function(t,n){if(Zg=q(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&Iy(t,n),No!==null)for(var a=Ds;a!==null;)e0(a,No),a=a.next;if(a=t.types,a!==null){for(var r=Ds;r!==null;)e0(r,a),r=r.next;if(Ar!==0){r=No,r===null&&(r=No=[]);for(var c=0;c<a.length;c++){var u=a[c];r.indexOf(u)===-1&&r.push(u)}}}i0!==null&&i0(t,n)};var wr=le(null);function Af(){var t=wr.current;return t!==null?t:Xe.pooledCache}function $l(t,n){n===null?Nt(wr,wr.current):Nt(wr,n.pool)}function a0(){var t=Af();return t===null?null:{parent:ln._currentValue,pool:t}}var ps=Error(s(460)),wf=Error(s(474)),tc=Error(s(542)),ec={then:function(){}};function r0(t){return t=t.status,t==="fulfilled"||t==="rejected"}function s0(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Bi,Bi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,l0(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(Bi,Bi);else{if(t=Xe,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=r}},function(r){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,l0(t),t}throw Cr=n,ps}}function Rr(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Cr=a,ps):a}}var Cr=null;function o0(){if(Cr===null)throw Error(s(459));var t=Cr;return Cr=null,t}function l0(t){if(t===ps||t===tc)throw Error(s(483))}var ms=null,Uo=0;function nc(t){var n=Uo;return Uo+=1,ms===null&&(ms=[]),s0(ms,t,n)}function za(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function ic(t,n){throw n.$$typeof===k?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function c0(t){function n(Z,j){if(t){var nt=Z.deletions;nt===null?(Z.deletions=[j],Z.flags|=16):nt.push(j)}}function a(Z,j){if(!t)return null;for(;j!==null;)n(Z,j),j=j.sibling;return null}function r(Z){for(var j=new Map;Z!==null;)Z.key===null?j.set(Z.index,Z):j.set(Z.key,Z),Z=Z.sibling;return j}function c(Z,j){return Z=la(Z,j),Z.index=0,Z.sibling=null,Z}function u(Z,j,nt){return Z.index=nt,t?(nt=Z.alternate,nt!==null?(nt=nt.index,nt<j?(Z.flags|=2,j):nt):(Z.flags|=134217730,j)):(Z.flags|=1048576,j)}function x(Z){return t&&Z.alternate===null&&(Z.flags|=134217730),Z}function A(Z,j,nt,ht){return j===null||j.tag!==6?(j=vf(nt,Z.mode,ht),j.return=Z,j):(j=c(j,nt),j.return=Z,j)}function z(Z,j,nt,ht){var kt=nt.type;return kt===B?(Z=lt(Z,j,nt.props.children,ht,nt.key),za(Z,nt),Z):j!==null&&(j.elementType===kt||typeof kt=="object"&&kt!==null&&kt.$$typeof===Mt&&Rr(kt)===j.type)?(j=c(j,nt.props),za(j,nt),j.return=Z,j):(j=ql(nt.type,nt.key,nt.props,null,Z.mode,ht),za(j,nt),j.return=Z,j)}function K(Z,j,nt,ht){return j===null||j.tag!==4||j.stateNode.containerInfo!==nt.containerInfo||j.stateNode.implementation!==nt.implementation?(j=_f(nt,Z.mode,ht),j.return=Z,j):(j=c(j,nt.children||[]),j.return=Z,j)}function lt(Z,j,nt,ht,kt){return j===null||j.tag!==7?(j=Sr(nt,Z.mode,ht,kt),j.return=Z,j):(j=c(j,nt),j.return=Z,j)}function pt(Z,j,nt){if(typeof j=="string"&&j!==""||typeof j=="number"||typeof j=="bigint")return j=vf(""+j,Z.mode,nt),j.return=Z,j;if(typeof j=="object"&&j!==null){switch(j.$$typeof){case w:return nt=ql(j.type,j.key,j.props,null,Z.mode,nt),za(nt,j),nt.return=Z,nt;case N:return j=_f(j,Z.mode,nt),j.return=Z,j;case Mt:return j=Rr(j),pt(Z,j,nt)}if(Ut(j)||ft(j))return j=Sr(j,Z.mode,nt,null),j.return=Z,j;if(typeof j.then=="function")return pt(Z,nc(j),nt);if(j.$$typeof===st)return pt(Z,Jl(Z,j),nt);ic(Z,j)}return null}function W(Z,j,nt,ht){var kt=j!==null?j.key:null;if(typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint")return kt!==null?null:A(Z,j,""+nt,ht);if(typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case w:return nt.key===kt?z(Z,j,nt,ht):null;case N:return nt.key===kt?K(Z,j,nt,ht):null;case Mt:return nt=Rr(nt),W(Z,j,nt,ht)}if(Ut(nt)||ft(nt))return kt!==null?null:lt(Z,j,nt,ht,null);if(typeof nt.then=="function")return W(Z,j,nc(nt),ht);if(nt.$$typeof===st)return W(Z,j,Jl(Z,nt),ht);ic(Z,nt)}return null}function it(Z,j,nt,ht,kt){if(typeof ht=="string"&&ht!==""||typeof ht=="number"||typeof ht=="bigint")return Z=Z.get(nt)||null,A(j,Z,""+ht,kt);if(typeof ht=="object"&&ht!==null){switch(ht.$$typeof){case w:return Z=Z.get(ht.key===null?nt:ht.key)||null,z(j,Z,ht,kt);case N:return Z=Z.get(ht.key===null?nt:ht.key)||null,K(j,Z,ht,kt);case Mt:return ht=Rr(ht),it(Z,j,nt,ht,kt)}if(Ut(ht)||ft(ht))return Z=Z.get(nt)||null,lt(j,Z,ht,kt,null);if(typeof ht.then=="function")return it(Z,j,nt,nc(ht),kt);if(ht.$$typeof===st)return it(Z,j,nt,Jl(j,ht),kt);ic(j,ht)}return null}function Dt(Z,j,nt,ht){for(var kt=null,Ee=null,Kt=j,ie=j=0,fn=null;Kt!==null&&ie<nt.length;ie++){Kt.index>ie?(fn=Kt,Kt=null):fn=Kt.sibling;var Ce=W(Z,Kt,nt[ie],ht);if(Ce===null){Kt===null&&(Kt=fn);break}t&&Kt&&Ce.alternate===null&&n(Z,Kt),j=u(Ce,j,ie),Ee===null?kt=Ce:Ee.sibling=Ce,Ee=Ce,Kt=fn}if(ie===nt.length)return a(Z,Kt),me&&ca(Z,ie),kt;if(Kt===null){for(;ie<nt.length;ie++)Kt=pt(Z,nt[ie],ht),Kt!==null&&(j=u(Kt,j,ie),Ee===null?kt=Kt:Ee.sibling=Kt,Ee=Kt);return me&&ca(Z,ie),kt}for(Kt=r(Kt);ie<nt.length;ie++)fn=it(Kt,Z,ie,nt[ie],ht),fn!==null&&(t&&(Ce=fn.alternate,Ce!==null&&Kt.delete(Ce.key===null?ie:Ce.key)),j=u(fn,j,ie),Ee===null?kt=fn:Ee.sibling=fn,Ee=fn);return t&&Kt.forEach(function(nr){return n(Z,nr)}),me&&ca(Z,ie),kt}function Xt(Z,j,nt,ht){if(nt==null)throw Error(s(151));for(var kt=null,Ee=null,Kt=j,ie=j=0,fn=null,Ce=nt.next();Kt!==null&&!Ce.done;ie++,Ce=nt.next()){Kt.index>ie?(fn=Kt,Kt=null):fn=Kt.sibling;var nr=W(Z,Kt,Ce.value,ht);if(nr===null){Kt===null&&(Kt=fn);break}t&&Kt&&nr.alternate===null&&n(Z,Kt),j=u(nr,j,ie),Ee===null?kt=nr:Ee.sibling=nr,Ee=nr,Kt=fn}if(Ce.done)return a(Z,Kt),me&&ca(Z,ie),kt;if(Kt===null){for(;!Ce.done;ie++,Ce=nt.next())Ce=pt(Z,Ce.value,ht),Ce!==null&&(j=u(Ce,j,ie),Ee===null?kt=Ce:Ee.sibling=Ce,Ee=Ce);return me&&ca(Z,ie),kt}for(Kt=r(Kt);!Ce.done;ie++,Ce=nt.next())Ce=it(Kt,Z,ie,Ce.value,ht),Ce!==null&&(t&&(fn=Ce.alternate,fn!==null&&Kt.delete(fn.key===null?ie:fn.key)),j=u(Ce,j,ie),Ee===null?kt=Ce:Ee.sibling=Ce,Ee=Ce);return t&&Kt.forEach(function(gM){return n(Z,gM)}),me&&ca(Z,ie),kt}function de(Z,j,nt,ht){if(typeof nt=="object"&&nt!==null&&nt.type===B&&nt.key===null&&nt.props.ref===void 0&&(nt=nt.props.children),typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case w:t:{for(var kt=nt.key;j!==null;){if(j.key===kt){if(kt=nt.type,kt===B){if(j.tag===7){a(Z,j.sibling),ht=c(j,nt.props.children),za(ht,nt),ht.return=Z,Z=ht;break t}}else if(j.elementType===kt||typeof kt=="object"&&kt!==null&&kt.$$typeof===Mt&&Rr(kt)===j.type){a(Z,j.sibling),ht=c(j,nt.props),za(ht,nt),ht.return=Z,Z=ht;break t}a(Z,j);break}else n(Z,j);j=j.sibling}nt.type===B?(ht=Sr(nt.props.children,Z.mode,ht,nt.key),za(ht,nt),ht.return=Z,Z=ht):(ht=ql(nt.type,nt.key,nt.props,null,Z.mode,ht),za(ht,nt),ht.return=Z,Z=ht)}return x(Z);case N:t:{for(kt=nt.key;j!==null;){if(j.key===kt)if(j.tag===4&&j.stateNode.containerInfo===nt.containerInfo&&j.stateNode.implementation===nt.implementation){a(Z,j.sibling),ht=c(j,nt.children||[]),ht.return=Z,Z=ht;break t}else{a(Z,j);break}else n(Z,j);j=j.sibling}ht=_f(nt,Z.mode,ht),ht.return=Z,Z=ht}return x(Z);case Mt:return nt=Rr(nt),de(Z,j,nt,ht)}if(Ut(nt))return Dt(Z,j,nt,ht);if(ft(nt)){if(kt=ft(nt),typeof kt!="function")throw Error(s(150));return nt=kt.call(nt),Xt(Z,j,nt,ht)}if(typeof nt.then=="function")return de(Z,j,nc(nt),ht);if(nt.$$typeof===st)return de(Z,j,Jl(Z,nt),ht);ic(Z,nt)}return typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint"?(nt=""+nt,j!==null&&j.tag===6?(a(Z,j.sibling),ht=c(j,nt),ht.return=Z,Z=ht):(a(Z,j),ht=vf(nt,Z.mode,ht),ht.return=Z,Z=ht),x(Z)):a(Z,j)}return function(Z,j,nt,ht){try{Uo=0;var kt=de(Z,j,nt,ht);return ms=null,kt}catch(Kt){if(Kt===ps||Kt===tc)throw Kt;var Ee=Wn(29,Kt,null,Z.mode);return Ee.lanes=ht,Ee.return=Z,Ee}finally{}}}var Nr=c0(!0),u0=c0(!1),Ba=!1;function Rf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Cf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Fa(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ha(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Oe&2)!==0){var c=r.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),r.pending=n,n=Xl(t),Wm(t,null,a),n}return jl(t,r,n,a),Xl(t)}function Lo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,D(t,a)}}function Nf(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var c=null,u=null;if(a=a.firstBaseUpdate,a!==null){do{var x={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};u===null?c=u=x:u=u.next=x,a=a.next}while(a!==null);u===null?c=u=n:u=u.next=n}else c=u=n;a={baseState:r.baseState,firstBaseUpdate:c,lastBaseUpdate:u,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Df=!1;function Oo(){if(Df){var t=hs;if(t!==null)throw t}}function Io(t,n,a,r){Df=!1;var c=t.updateQueue;Ba=!1;var u=c.firstBaseUpdate,x=c.lastBaseUpdate,A=c.shared.pending;if(A!==null){c.shared.pending=null;var z=A,K=z.next;z.next=null,x===null?u=K:x.next=K,x=z;var lt=t.alternate;lt!==null&&(lt=lt.updateQueue,A=lt.lastBaseUpdate,A!==x&&(A===null?lt.firstBaseUpdate=K:A.next=K,lt.lastBaseUpdate=z))}if(u!==null){var pt=c.baseState;x=0,lt=K=z=null,A=u;do{var W=A.lane&-536870913,it=W!==A.lane;if(it?(be&W)===W:(r&W)===W){W!==0&&W===Ar&&(Df=!0),lt!==null&&(lt=lt.next={lane:0,tag:A.tag,payload:A.payload,callback:null,next:null});t:{var Dt=t,Xt=A;W=n;var de=a;switch(Xt.tag){case 1:if(Dt=Xt.payload,typeof Dt=="function"){pt=Dt.call(de,pt,W);break t}pt=Dt;break t;case 3:Dt.flags=Dt.flags&-65537|128;case 0:if(Dt=Xt.payload,W=typeof Dt=="function"?Dt.call(de,pt,W):Dt,W==null)break t;pt=P({},pt,W);break t;case 2:Ba=!0}}W=A.callback,W!==null&&(t.flags|=64,it&&(t.flags|=8192),it=c.callbacks,it===null?c.callbacks=[W]:it.push(W))}else it={lane:W,tag:A.tag,payload:A.payload,callback:A.callback,next:null},lt===null?(K=lt=it,z=pt):lt=lt.next=it,x|=W;if(A=A.next,A===null){if(A=c.shared.pending,A===null)break;it=A,A=it.next,it.next=null,c.lastBaseUpdate=it,c.shared.pending=null}}while(!0);lt===null&&(z=pt),c.baseState=z,c.firstBaseUpdate=K,c.lastBaseUpdate=lt,u===null&&(c.shared.lanes=0),Wa|=x,t.lanes=x,t.memoizedState=pt}}function f0(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function d0(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)f0(a[t],n)}var ka=le(null),ac=le(0);function h0(t,n){t=ga,Nt(ac,t),Nt(ka,n),ga=t|n.baseLanes}function Uf(){Nt(ac,ga),Nt(ka,ka.current)}function Lf(){ga=ac.current,Jt(ka),Jt(ac)}var Nn=le(null),Bn=null;function Ga(t){var n=t.alternate;Nt(Dn,Dn.current&1),Nt(Nn,t),Bn===null&&(n===null||ka.current!==null||n.memoizedState!==null)&&(Bn=t)}function Of(t){Nt(Dn,Dn.current),Nt(Nn,t),Bn===null&&(Bn=t)}function p0(t){t.tag===22?(Nt(Dn,Dn.current),Nt(Nn,t),Bn===null&&(Bn=t)):Va()}function Va(){Nt(Dn,Dn.current),Nt(Nn,Nn.current)}function ii(t){Jt(Nn),Bn===t&&(Bn=null),Jt(Dn)}var Dn=le(0);function Po(t,n){Nt(Nn,Nn.current),Nt(Dn,n)}function If(t){Jt(Dn),Jt(Nn),Bn===t&&(Bn=null)}function rc(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||ih(a)||ah(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var da=0,fe=null,ke=null,cn=null,sc=!1,gs=!1,Dr=!1,oc=0,zo=0,vs=null,zy=0;function nn(){throw Error(s(321))}function Pf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ni(t[a],n[a]))return!1;return!0}function zf(t,n,a,r,c,u){return da=u,fe=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Rt.H=t===null||t.memoizedState===null?Q0:J0,Dr=!1,u=a(r,c),Dr=!1,gs&&(u=g0(n,a,r,c)),m0(t),u}function m0(t){Rt.H=pc;var n=ke!==null&&ke.next!==null;if(da=0,cn=ke=fe=null,sc=!1,zo=0,vs=null,n)throw Error(s(300));t===null||un||(t=t.dependencies,t!==null&&Ql(t)&&(un=!0))}function g0(t,n,a,r){fe=t;var c=0;do{if(gs&&(vs=null),zo=0,gs=!1,25<=c)throw Error(s(301));if(c+=1,cn=ke=null,t.updateQueue!=null){var u=t.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}Rt.H=Xy,u=n(a,r)}while(gs);return u}function By(){var t=Rt.H,n=t.useState()[0];return n=typeof n.then=="function"?Bo(n):n,t=t.useState()[0],(ke!==null?ke.memoizedState:null)!==t&&(fe.flags|=1024),n}function Bf(){var t=oc!==0;return oc=0,t}function Ff(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Hf(t){if(sc){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}sc=!1}da=0,cn=ke=fe=null,gs=!1,zo=oc=0,vs=null}function Gn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return cn===null?fe.memoizedState=cn=t:cn=cn.next=t,cn}function sn(){if(ke===null){var t=fe.alternate;t=t!==null?t.memoizedState:null}else t=ke.next;var n=cn===null?fe.memoizedState:cn.next;if(n!==null)cn=n,ke=t;else{if(t===null)throw fe.alternate===null?Error(s(467)):Error(s(310));ke=t,t={memoizedState:ke.memoizedState,baseState:ke.baseState,baseQueue:ke.baseQueue,queue:ke.queue,next:null},cn===null?fe.memoizedState=cn=t:cn=cn.next=t}return cn}function lc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Bo(t){var n=zo;return zo+=1,vs===null&&(vs=[]),t=s0(vs,t,n),n=fe,(cn===null?n.memoizedState:cn.next)===null&&(n=n.alternate,Rt.H=n===null||n.memoizedState===null?Q0:J0),t}function cc(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Bo(t);if(t.$$typeof===Q)return;if(t.$$typeof===st)return Cn(t)}throw Error(s(438,String(t)))}function kf(t){var n=null,a=fe.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=fe.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=lc(),fe.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=ge;return n.index++,a}function ha(t,n){return typeof n=="function"?n(t):n}function uc(t){var n=sn();return Gf(n,ke,t)}function Gf(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var c=t.baseQueue,u=r.pending;if(u!==null){if(c!==null){var x=c.next;c.next=u.next,u.next=x}n.baseQueue=c=u,r.pending=null}if(u=t.baseState,c===null)t.memoizedState=u;else{n=c.next;var A=x=null,z=null,K=n,lt=!1;do{var pt=K.lane&-536870913;if(pt!==K.lane?(be&pt)===pt:(da&pt)===pt){var W=K.revertLane;if(W===0)z!==null&&(z=z.next={lane:0,revertLane:0,gesture:null,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null}),pt===Ar&&(lt=!0);else if((da&W)===W){K=K.next,W===Ar&&(lt=!0);continue}else pt={lane:0,revertLane:K.revertLane,gesture:null,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null},z===null?(A=z=pt,x=u):z=z.next=pt,fe.lanes|=W,Wa|=W;pt=K.action,Dr&&a(u,pt),u=K.hasEagerState?K.eagerState:a(u,pt)}else W={lane:pt,revertLane:K.revertLane,gesture:K.gesture,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null},z===null?(A=z=W,x=u):z=z.next=W,fe.lanes|=pt,Wa|=pt;K=K.next}while(K!==null&&K!==n);if(z===null?x=u:z.next=A,!ni(u,t.memoizedState)&&(un=!0,lt&&(a=hs,a!==null)))throw a;t.memoizedState=u,t.baseState=x,t.baseQueue=z,r.lastRenderedState=u}return c===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function Vf(t){var n=sn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,c=a.pending,u=n.memoizedState;if(c!==null){a.pending=null;var x=c=c.next;do u=t(u,x.action),x=x.next;while(x!==c);ni(u,n.memoizedState)||(un=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),a.lastRenderedState=u}return[u,r]}function v0(t,n,a){var r=fe,c=sn(),u=me;if(u){if(a===void 0)throw Error(s(407));a=a()}else a=n();var x=!ni((ke||c).memoizedState,a);if(x&&(c.memoizedState=a,un=!0),c=c.queue,qf(y0.bind(null,r,c,t),[t]),t=c.getSnapshot!==n||x||cn!==null&&(cn.memoizedState.tag&1)!==0,_s(t?9:8,{destroy:void 0},x0.bind(null,r,c,a,n),null),t){if(r.flags|=2048,Xe===null)throw Error(s(349));u||(da&127)!==0||_0(r,n,a)}return a}function _0(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=fe.updateQueue,n===null?(n=lc(),fe.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function x0(t,n,a,r){n.value=a,n.getSnapshot=r,S0(n)&&M0(t)}function y0(t,n,a){return a(function(){S0(n)&&M0(t)})}function S0(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ni(t,a)}catch{return!0}}function M0(t){var n=yr(t,2);n!==null&&Qn(n,t,2)}function jf(t){var n=Gn();if(typeof t=="function"){var a=t;if(t=a(),Dr){Sn(!0);try{a()}finally{Sn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ha,lastRenderedState:t},n}function b0(t,n,a,r){return t.baseState=a,Gf(t,ke,typeof r=="function"?r:ha)}function Fy(t,n,a,r,c){if(hc(t))throw Error(s(485));if(t=n.action,t!==null){var u={payload:c,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(x){u.listeners.push(x)}};Rt.T!==null?a(!0):u.isTransition=!1,r(u),a=n.pending,a===null?(u.next=n.pending=u,E0(n,u)):(u.next=a.next,n.pending=a.next=u)}}function E0(t,n){var a=n.action,r=n.payload,c=t.state;if(n.isTransition){var u=Rt.T,x={};x.types=u!==null?u.types:null,Rt.T=x;try{var A=a(c,r),z=Rt.S;z!==null&&z(x,A),T0(t,n,A)}catch(K){Xf(t,n,K)}finally{u!==null&&x.types!==null&&(u.types=x.types),Rt.T=u}}else try{u=a(c,r),T0(t,n,u)}catch(K){Xf(t,n,K)}}function T0(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){A0(t,n,r)},function(r){return Xf(t,n,r)}):A0(t,n,a)}function A0(t,n,a){n.status="fulfilled",n.value=a,w0(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,E0(t,a)))}function Xf(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,w0(n),n=n.next;while(n!==r)}t.action=null}function w0(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function R0(t,n){return n}function C0(t,n){if(me){var a=Xe.formState;if(a!==null){t:{var r=fe;if(me){if(We){e:{for(var c=We,u=vi;c.nodeType!==8;){if(!u){c=null;break e}if(c=xi(c.nextSibling),c===null){c=null;break e}}u=c.data,c=u==="F!"||u==="F"?c:null}if(c){We=xi(c.nextSibling),r=c.data==="F!";break t}}Ia(r)}r=!1}r&&(n=a[0])}}return a=Gn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:R0,lastRenderedState:n},a.queue=r,a=Y0.bind(null,fe,r),r.dispatch=a,r=jf(!1),u=Qf.bind(null,fe,!1,r.queue),r=Gn(),c={state:n,dispatch:null,action:t,pending:null},r.queue=c,a=Fy.bind(null,fe,c,u,a),c.dispatch=a,r.memoizedState=t,[n,a,!1]}function N0(t){var n=sn();return D0(n,ke,t)}function D0(t,n,a){if(n=Gf(t,n,R0)[0],t=uc(ha)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=Bo(n)}catch(x){throw x===ps?tc:x}else r=n;n=sn();var c=n.queue,u=c.dispatch;return a!==n.memoizedState&&(fe.flags|=2048,_s(9,{destroy:void 0},Hy.bind(null,c,a),null)),[r,u,t]}function Hy(t,n){t.action=n}function U0(t){var n=sn(),a=ke;if(a!==null)return D0(n,a,t);sn(),n=n.memoizedState,a=sn();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function _s(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=fe.updateQueue,n===null&&(n=lc(),fe.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function L0(){return sn().memoizedState}function fc(t,n,a,r){var c=Gn();fe.flags|=t,c.memoizedState=_s(1|n,{destroy:void 0},a,r===void 0?null:r)}function dc(t,n,a,r){var c=sn();r=r===void 0?null:r;var u=c.memoizedState.inst;ke!==null&&r!==null&&Pf(r,ke.memoizedState.deps)?c.memoizedState=_s(n,u,a,r):(fe.flags|=t,c.memoizedState=_s(1|n,u,a,r))}function O0(t,n){fc(8390656,8,t,n)}function qf(t,n){dc(2048,8,t,n)}function ky(t){fe.flags|=4;var n=fe.updateQueue;if(n===null)n=lc(),fe.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function I0(t){var n=sn().memoizedState;return ky({ref:n,nextImpl:t}),function(){if((Oe&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function P0(t,n){return dc(4,2,t,n)}function z0(t,n){return dc(4,4,t,n)}function B0(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function F0(t,n,a){a=a!=null?a.concat([t]):null,dc(4,4,B0.bind(null,n,t),a)}function Wf(){}function H0(t,n){var a=sn();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&Pf(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function k0(t,n){var a=sn();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&Pf(n,r[1]))return r[0];if(r=t(),Dr){Sn(!0);try{t()}finally{Sn(!1)}}return a.memoizedState=[r,n],r}function Yf(t,n,a){return a===void 0||(da&1073741824)!==0&&(be&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=Qg(),fe.lanes|=t,Wa|=t,a)}function G0(t,n,a,r){return ni(a,n)?a:ka.current!==null?(t=Yf(t,a,r),ni(t,n)||(un=!0),t):(da&106)===0||(da&1073741824)!==0&&(be&261930)===0?(un=!0,t.memoizedState=a):(t=Qg(),fe.lanes|=t,Wa|=t,n)}function V0(t,n,a,r,c){var u=Ht.p;Ht.p=u!==0&&8>u?u:8;var x=Rt.T,A={};A.types=x!==null?x.types:null,Rt.T=A,Qf(t,!1,n,a);try{var z=c(),K=Rt.S;if(K!==null&&K(A,z),z!==null&&typeof z=="object"&&typeof z.then=="function"){var lt=Py(z,r);Fo(t,n,lt,oi(t))}else Fo(t,n,r,oi(t))}catch(pt){Fo(t,n,{then:function(){},status:"rejected",reason:pt},oi())}finally{Ht.p=u,x!==null&&A.types!==null&&(x.types=A.types),Rt.T=x}}function Gy(){}function Zf(t,n,a,r){if(t.tag!==5)throw Error(s(476));var c=j0(t).queue;V0(t,c,n,oe,a===null?Gy:function(){return X0(t),a(r)})}function j0(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:oe,baseState:oe,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ha,lastRenderedState:oe},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ha,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function X0(t){var n=j0(t);n.next===null&&(n=t.alternate.memoizedState),Fo(t,n.next.queue,{},oi())}function Kf(){return Cn(zs)}function q0(){return sn().memoizedState}function W0(){return sn().memoizedState}function Vy(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=oi();t=Fa(a);var r=Ha(n,t,a);r!==null&&(Qn(r,n,a),Lo(r,n,a)),n={cache:Ef()},t.payload=n;return}n=n.return}}function jy(t,n,a){var r=oi();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},hc(t)?Z0(n,a):(a=mf(t,n,a,r),a!==null&&(Qn(a,t,r),K0(a,n,r)))}function Y0(t,n,a){var r=oi();Fo(t,n,a,r)}function Fo(t,n,a,r){var c={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(hc(t))Z0(n,c);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var x=n.lastRenderedState,A=u(x,a);if(c.hasEagerState=!0,c.eagerState=A,ni(A,x))return jl(t,n,c,0),Xe===null&&Vl(),!1}catch{}finally{}if(a=mf(t,n,c,r),a!==null)return Qn(a,t,r),K0(a,n,r),!0}return!1}function Qf(t,n,a,r){if(r={lane:2,revertLane:kd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},hc(t)){if(n)throw Error(s(479))}else n=mf(t,a,r,2),n!==null&&Qn(n,t,2)}function hc(t){var n=t.alternate;return t===fe||n!==null&&n===fe}function Z0(t,n){gs=sc=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function K0(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,D(t,a)}}var pc={readContext:Cn,use:cc,useCallback:nn,useContext:nn,useEffect:nn,useImperativeHandle:nn,useLayoutEffect:nn,useInsertionEffect:nn,useMemo:nn,useReducer:nn,useRef:nn,useState:nn,useDebugValue:nn,useDeferredValue:nn,useTransition:nn,useSyncExternalStore:nn,useId:nn,useHostTransitionStatus:nn,useFormState:nn,useActionState:nn,useOptimistic:nn,useMemoCache:nn,useCacheRefresh:nn,useEffectEvent:nn},Q0={readContext:Cn,use:cc,useCallback:function(t,n){return Gn().memoizedState=[t,n===void 0?null:n],t},useContext:Cn,useEffect:O0,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,fc(4194308,4,B0.bind(null,n,t),a)},useLayoutEffect:function(t,n){return fc(4194308,4,t,n)},useInsertionEffect:function(t,n){fc(4,2,t,n)},useMemo:function(t,n){var a=Gn();n=n===void 0?null:n;var r=t();if(Dr){Sn(!0);try{t()}finally{Sn(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=Gn();if(a!==void 0){var c=a(n);if(Dr){Sn(!0);try{a(n)}finally{Sn(!1)}}}else c=n;return r.memoizedState=r.baseState=c,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:c},r.queue=t,t=t.dispatch=jy.bind(null,fe,t),[r.memoizedState,t]},useRef:function(t){var n=Gn();return t={current:t},n.memoizedState=t},useState:function(t){t=jf(t);var n=t.queue,a=Y0.bind(null,fe,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Wf,useDeferredValue:function(t,n){var a=Gn();return Yf(a,t,n)},useTransition:function(){var t=jf(!1);return t=V0.bind(null,fe,t.queue,!0,!1),Gn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=fe,c=Gn();if(me){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),Xe===null)throw Error(s(349));(be&127)!==0||_0(r,n,a)}c.memoizedState=a;var u={value:a,getSnapshot:n};return c.queue=u,O0(y0.bind(null,r,u,t),[t]),r.flags|=2048,_s(9,{destroy:void 0},x0.bind(null,r,u,a,n),null),a},useId:function(){var t=Gn(),n=Xe.identifierPrefix;if(me){var a=Hi,r=Fi;a=(r&~(1<<32-Pn(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=oc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=zy++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Kf,useFormState:C0,useActionState:C0,useOptimistic:function(t){var n=Gn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Qf.bind(null,fe,!0,a),a.dispatch=n,[t,n]},useMemoCache:kf,useCacheRefresh:function(){return Gn().memoizedState=Vy.bind(null,fe)},useEffectEvent:function(t){var n=Gn(),a={impl:t};return n.memoizedState=a,function(){if((Oe&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},J0={readContext:Cn,use:cc,useCallback:H0,useContext:Cn,useEffect:qf,useImperativeHandle:F0,useInsertionEffect:P0,useLayoutEffect:z0,useMemo:k0,useReducer:uc,useRef:L0,useState:function(){return uc(ha)},useDebugValue:Wf,useDeferredValue:function(t,n){var a=sn();return G0(a,ke.memoizedState,t,n)},useTransition:function(){var t=uc(ha)[0],n=sn().memoizedState;return[typeof t=="boolean"?t:Bo(t),n]},useSyncExternalStore:v0,useId:q0,useHostTransitionStatus:Kf,useFormState:N0,useActionState:N0,useOptimistic:function(t,n){var a=sn();return b0(a,ke,t,n)},useMemoCache:kf,useCacheRefresh:W0,useEffectEvent:I0},Xy={readContext:Cn,use:cc,useCallback:H0,useContext:Cn,useEffect:qf,useImperativeHandle:F0,useInsertionEffect:P0,useLayoutEffect:z0,useMemo:k0,useReducer:Vf,useRef:L0,useState:function(){return Vf(ha)},useDebugValue:Wf,useDeferredValue:function(t,n){var a=sn();return ke===null?Yf(a,t,n):G0(a,ke.memoizedState,t,n)},useTransition:function(){var t=Vf(ha)[0],n=sn().memoizedState;return[typeof t=="boolean"?t:Bo(t),n]},useSyncExternalStore:v0,useId:q0,useHostTransitionStatus:Kf,useFormState:U0,useActionState:U0,useOptimistic:function(t,n){var a=sn();return ke!==null?b0(a,ke,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:kf,useCacheRefresh:W0,useEffectEvent:I0};function Jf(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:P({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var $f={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=oi(),c=Fa(r);c.payload=n,a!=null&&(c.callback=a),n=Ha(t,c,r),n!==null&&(Qn(n,t,r),Lo(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=oi(),c=Fa(r);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=Ha(t,c,r),n!==null&&(Qn(n,t,r),Lo(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=oi(),r=Fa(a);r.tag=2,n!=null&&(r.callback=n),n=Ha(t,r,a),n!==null&&(Qn(n,t,a),Lo(n,t,a))}};function $0(t,n,a,r,c,u,x){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,u,x):n.prototype&&n.prototype.isPureReactComponent?!To(a,r)||!To(c,u):!0}function tg(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&$f.enqueueReplaceState(n,n.state,null)}function Ur(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=P({},a));for(var c in t)a[c]===void 0&&(a[c]=t[c])}return a}function eg(t){Gl(t)}function ng(t){console.error(t)}function ig(t){Gl(t)}function mc(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function ag(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function td(t,n,a){return a=Fa(a),a.tag=3,a.payload={element:null},a.callback=function(){mc(t,n)},a}function rg(t){return t=Fa(t),t.tag=3,t}function sg(t,n,a,r){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var u=r.value;t.payload=function(){return c(u)},t.callback=function(){ag(n,a,r)}}var x=a.stateNode;x!==null&&typeof x.componentDidCatch=="function"&&(t.callback=function(){ag(n,a,r),typeof c!="function"&&(Ya===null?Ya=new Set([this]):Ya.add(this));var A=r.stack;this.componentDidCatch(r.value,{componentStack:A!==null?A:""})})}function qy(t,n,a,r,c){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Er(n,a,c,!0),a=Nn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Bn===null?Pc():a.alternate===null&&an===0&&(an=3),a.flags&=-257,a.flags|=65536,a.lanes=c,r===ec?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),Bd(t,r,c)),!1;case 22:return a.flags|=65536,r===ec?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),Bd(t,r,c)),!1}throw Error(s(435,a.tag))}return Bd(t,r,c),Pc(),!1}if(me)return n=Nn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,r!==yf&&(t=Error(s(422),{cause:r}),Ro(pi(t,a)))):(r!==yf&&(n=Error(s(423),{cause:r}),Ro(pi(n,a))),t=t.current.alternate,t.flags|=65536,c&=-c,t.lanes|=c,r=pi(r,a),c=td(t.stateNode,r,c),Nf(t,c),an!==4&&(an=2)),!1;var u=Error(s(520),{cause:r});if(u=pi(u,a),Wo===null?Wo=[u]:Wo.push(u),an!==4&&(an=2),n===null)return!0;r=pi(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=c&-c,a.lanes|=t,t=td(a.stateNode,r,t),Nf(a,t),!1;case 1:if(n=a.type,u=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(Ya===null||!Ya.has(u))))return a.flags|=65536,c&=-c,a.lanes|=c,c=rg(c),sg(c,t,a,r),Nf(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var ed=Error(s(461)),un=!1;function gn(t,n,a,r){n.child=t===null?u0(n,null,a,r):Nr(n,t.child,a,r)}function og(t,n,a,r,c){a=a.render;var u=n.ref;if("ref"in r){var x={};for(var A in r)A!=="ref"&&(x[A]=r[A])}else x=r;return Tr(n),r=zf(t,n,a,x,u,c),A=Bf(),t!==null&&!un?(Ff(t,n,c),pa(t,n,c)):(me&&A&&Yl(n),n.flags|=1,gn(t,n,r,c),n.child)}function lg(t,n,a,r,c){if(t===null){var u=a.type;return typeof u=="function"&&!gf(u)&&u.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=u,cg(t,n,u,r,c)):(t=ql(a.type,null,r,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(u=t.child,!cd(t,c)){var x=u.memoizedProps;if(a=a.compare,a=a!==null?a:To,a(x,r)&&t.ref===n.ref)return pa(t,n,c)}return n.flags|=1,t=la(u,r),t.ref=n.ref,t.return=n,n.child=t}function cg(t,n,a,r,c){if(t!==null){var u=t.memoizedProps;if(To(u,r)&&t.ref===n.ref)if(un=!1,n.pendingProps=r=u,cd(t,c))(t.flags&131072)!==0&&(un=!0);else return n.lanes=t.lanes,pa(t,n,c)}return nd(t,n,a,r,c)}function ug(t,n,a,r){var c=r.children,u=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(u=u!==null?u.baseLanes|a:a,t!==null){for(r=n.child=t.child,c=0;r!==null;)c=c|r.lanes|r.childLanes,r=r.sibling;r=c&~u}else r=0,n.child=null;return fg(t,n,u,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&$l(n,u!==null?u.cachePool:null),u!==null?h0(n,u):Uf(),p0(n);else return r=n.lanes=536870912,fg(t,n,u!==null?u.baseLanes|a:a,a,r)}else u!==null?($l(n,u.cachePool),h0(n,u),Va(),n.memoizedState=null):(t!==null&&$l(n,null),Uf(),Va());return gn(t,n,c,a),n.child}function Ho(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function fg(t,n,a,r,c){var u=Af();return u=u===null?null:{parent:ln._currentValue,pool:u},n.memoizedState={baseLanes:a,cachePool:u},t!==null&&$l(n,null),Uf(),p0(n),t!==null&&Er(t,n,r,!0),n.childLanes=c,null}function gc(t,n){return n=vc({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function dg(t,n,a){return Nr(n,t.child,null,a),t=gc(n,n.pendingProps),t.flags|=2,ii(n),n.memoizedState=null,t}function Wy(t,n,a){var r=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(me){if(r.mode==="hidden")return t=gc(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Ho(null,t);if(Of(n),(t=We)?(t=Bv(t,vi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:La!==null?{id:Fi,overflow:Hi}:null,retryLane:536870912,hydrationErrors:null},a=Zm(t),a.return=n,n.child=a,bn=n,We=null)):t=null,t===null)throw Ia(n);return n.lanes=536870912,null}return gc(n,r)}var u=t.memoizedState;if(u!==null){var x=u.dehydrated;if(Of(n),c)if(n.flags&256)n.flags&=-257,n=dg(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(un||Er(t,n,a,!1),c=(a&t.childLanes)!==0,un||c){if(ka.current===null){if(r=Xe,r!==null&&(x=$(r,a),x!==0&&x!==u.retryLane))throw u.retryLane=x,yr(t,x),Qn(r,t,x),ed;Pc()}n=dg(t,n,a)}else t=u.treeContext,We=xi(x.nextSibling),bn=n,me=!0,Oa=null,vi=!1,t!==null&&Jm(n,t),n=gc(n,r),n.flags|=134221824;return n}return t=la(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function xs(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function nd(t,n,a,r,c){return Tr(n),a=zf(t,n,a,r,void 0,c),r=Bf(),t!==null&&!un?(Ff(t,n,c),pa(t,n,c)):(me&&r&&Yl(n),n.flags|=1,gn(t,n,a,c),n.child)}function hg(t,n,a,r,c,u){return Tr(n),n.updateQueue=null,a=g0(n,r,a,c),m0(t),r=Bf(),t!==null&&!un?(Ff(t,n,u),pa(t,n,u)):(me&&r&&Yl(n),n.flags|=1,gn(t,n,a,u),n.child)}function pg(t,n,a,r,c){if(Tr(n),n.stateNode===null){var u=cs,x=a.contextType;typeof x=="object"&&x!==null&&(u=Cn(x)),u=new a(r,u),n.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=$f,n.stateNode=u,u._reactInternals=n,u=n.stateNode,u.props=r,u.state=n.memoizedState,u.refs={},Rf(n),x=a.contextType,u.context=typeof x=="object"&&x!==null?Cn(x):cs,u.state=n.memoizedState,x=a.getDerivedStateFromProps,typeof x=="function"&&(Jf(n,a,x,r),u.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(x=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),x!==u.state&&$f.enqueueReplaceState(u,u.state,null),Io(n,r,u,c),Oo(),u.state=n.memoizedState),typeof u.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){u=n.stateNode;var A=n.memoizedProps,z=Ur(a,A);u.props=z;var K=u.context,lt=a.contextType;x=cs,typeof lt=="object"&&lt!==null&&(x=Cn(lt));var pt=a.getDerivedStateFromProps;lt=typeof pt=="function"||typeof u.getSnapshotBeforeUpdate=="function",A=n.pendingProps!==A,lt||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(A||K!==x)&&tg(n,u,r,x),Ba=!1;var W=n.memoizedState;u.state=W,Io(n,r,u,c),Oo(),K=n.memoizedState,A||W!==K||Ba?(typeof pt=="function"&&(Jf(n,a,pt,r),K=n.memoizedState),(z=Ba||$0(n,a,z,r,W,K,x))?(lt||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(n.flags|=4194308)):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=K),u.props=r,u.state=K,u.context=x,r=z):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{u=n.stateNode,Cf(t,n),x=n.memoizedProps,lt=Ur(a,x),u.props=lt,pt=n.pendingProps,W=u.context,K=a.contextType,z=cs,typeof K=="object"&&K!==null&&(z=Cn(K)),A=a.getDerivedStateFromProps,(K=typeof A=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(x!==pt||W!==z)&&tg(n,u,r,z),Ba=!1,W=n.memoizedState,u.state=W,Io(n,r,u,c),Oo();var it=n.memoizedState;x!==pt||W!==it||Ba||t!==null&&t.dependencies!==null&&Ql(t.dependencies)?(typeof A=="function"&&(Jf(n,a,A,r),it=n.memoizedState),(lt=Ba||$0(n,a,lt,r,W,it,z)||t!==null&&t.dependencies!==null&&Ql(t.dependencies))?(K||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(r,it,z),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(r,it,z)),typeof u.componentDidUpdate=="function"&&(n.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof u.componentDidUpdate!="function"||x===t.memoizedProps&&W===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||x===t.memoizedProps&&W===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=it),u.props=r,u.state=it,u.context=z,r=lt):(typeof u.componentDidUpdate!="function"||x===t.memoizedProps&&W===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||x===t.memoizedProps&&W===t.memoizedState||(n.flags|=1024),r=!1)}return u=r,xs(t,n),r=(n.flags&128)!==0,u||r?(u=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:u.render(),n.flags|=1,t!==null&&r?(n.child=Nr(n,t.child,null,c),n.child=Nr(n,null,a,c)):gn(t,n,a,c),n.memoizedState=u.state,t=n.child):t=pa(t,n,c),t}function mg(t,n,a,r){return Mr(),n.flags|=256,gn(t,n,a,r),n.child}var id={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function ad(t){return{baseLanes:t,cachePool:a0()}}function rd(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=si),t}function gg(t,n,a){var r=n.pendingProps,c=!1,u=(n.flags&128)!==0,x;if((x=u)||(x=t!==null&&t.memoizedState===null?!1:(Dn.current&2)!==0),x&&(c=!0,n.flags&=-129),x=(n.flags&32)!==0,n.flags&=-33,t===null){if(me){if(c?Ga(n):Va(),(t=We)?(t=Bv(t,vi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:La!==null?{id:Fi,overflow:Hi}:null,retryLane:536870912,hydrationErrors:null},a=Zm(t),a.return=n,n.child=a,bn=n,We=null)):t=null,t===null)throw Ia(n);return ah(t)?n.lanes=32:n.lanes=536870912,null}return u=r.children,r=r.fallback,c?(Va(),c=n.mode,u=vc({mode:"hidden",children:u},c),r=Sr(r,c,a,null),u.return=n,r.return=n,u.sibling=r,n.child=u,r=n.child,r.memoizedState=ad(a),r.childLanes=rd(t,x,a),n.memoizedState=id,Ho(null,r)):(Ga(n),sd(n,u))}var A=t.memoizedState;if(A!==null){var z=A.dehydrated;if(z!==null)return Yy(t,n,u,x,r,z,A,a)}return c?(Va(),c=r.fallback,u=n.mode,A=t.child,z=A.sibling,r=la(A,{mode:"hidden",children:r.children}),r.subtreeFlags=A.subtreeFlags&1206910976,z!==null?c=la(z,c):(c=Sr(c,u,a,null),c.flags|=2),c.return=n,r.return=n,r.sibling=c,n.child=r,Ho(null,r),r=n.child,c=t.child.memoizedState,c===null?c=ad(a):(u=c.cachePool,u!==null?(A=ln._currentValue,u=u.parent!==A?{parent:A,pool:A}:u):u=a0(),c={baseLanes:c.baseLanes|a,cachePool:u}),r.memoizedState=c,r.childLanes=rd(t,x,a),n.memoizedState=id,Ho(t.child,r)):(Ga(n),a=t.child,t=a.sibling,a=la(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(x=n.deletions,x===null?(n.deletions=[t],n.flags|=16):x.push(t)),n.child=a,n.memoizedState=null,a)}function sd(t,n){return n=vc({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function vc(t,n){return t=Wn(22,t,null,n),t.lanes=0,t}function _c(t,n,a){return Nr(n,t.child,null,a),t=sd(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function Yy(t,n,a,r,c,u,x,A){if(a)return n.flags&256?(Ga(n),n.flags&=-257,_c(t,n,A)):n.memoizedState!==null?(Va(),n.child=t.child,n.flags|=128,null):(Va(),u=c.fallback,x=n.mode,c=vc({mode:"visible",children:c.children},x),u=Sr(u,x,A,null),u.flags|=2,c.return=n,u.return=n,c.sibling=u,n.child=c,Nr(n,t.child,null,A),c=n.child,c.memoizedState=ad(A),c.childLanes=rd(t,r,A),n.memoizedState=id,Ho(null,c));if(Ga(n),ah(u)){if(r=u.nextSibling&&u.nextSibling.dataset,r)var z=r.dgst;return r=z,r!==""&&(c=Error(s(419)),c.stack="",c.digest=r,Ro({value:c,source:null,stack:null})),_c(t,n,A)}if(un||Er(t,n,A,!1),r=(A&t.childLanes)!==0,un||r){if(ka.current!==null)return _c(t,n,A);if(r=Xe,r!==null&&(c=$(r,A),c!==0&&c!==x.retryLane))throw x.retryLane=c,yr(t,c),Qn(r,t,c),ed;return ih(u)||Pc(),_c(t,n,A)}return ih(u)?(n.flags|=192,n.child=t.child,null):(t=x.treeContext,We=xi(u.nextSibling),bn=n,me=!0,Oa=null,vi=!1,t!==null&&Jm(n,t),n=sd(n,c.children),n.flags|=134221824,n)}function vg(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),Kl(t.return,n,a)}function _g(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&rc(a)===null&&(n=t),t=t.sibling}return n}function xc(t,n,a,r,c,u){var x=t.memoizedState;x===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:c,treeForkCount:u}:(x.isBackwards=n,x.rendering=null,x.renderingStartTime=0,x.last=r,x.tail=a,x.tailMode=c,x.treeForkCount=u)}function od(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function ld(t,n,a){var r=n.pendingProps,c=r.revealOrder,u=r.tail;r=r.children;var x=Dn.current;if(n.flags&128)return Po(n,x),null;var A=(x&2)!==0;if(A?(x=x&1|2,n.flags|=128):x&=1,Po(n,x),c==="backwards"&&t!==null?(od(t),gn(t,n,r,a),od(t)):gn(t,n,r,a),r=me?wo:0,!A&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&vg(t,a,n);else if(t.tag===19)vg(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(c){case"backwards":a=_g(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,od(n)),xc(n,!0,c,null,u,r);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&rc(t)===null){n.child=c;break}t=c.sibling,c.sibling=a,a=c,c=t}xc(n,!0,a,null,u,r);break;case"together":xc(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=_g(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),xc(n,!1,c,a,u,r)}return n.child}function xg(t,n,a){var r=n.pendingProps;return Pa(n,n.type,r.value),gn(t,n,r.children,a),n.child}function pa(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Wa|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Er(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=la(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=la(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function cd(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Ql(t)))}function Zy(t,n,a){switch(n.tag){case 3:ot(n,n.stateNode.containerInfo),Pa(n,ln,t.memoizedState.cache),Mr();break;case 27:case 5:St(n);break;case 4:ot(n,n.stateNode.containerInfo);break;case 10:Pa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Of(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return Ga(n),n.flags|=128,null;r=Er(t,n,a,!1);var c=n.child.childLanes;return r||(a&c)!==0?gg(t,n,a):(Ga(n),t=pa(t,n,a),t!==null?t.sibling:null)}Ga(n);break;case 19:if(n.flags&128)return ld(t,n,a);if(c=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Er(t,n,a,!1),r=(a&n.childLanes)!==0),c){if(r)return ld(t,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),Po(n,Dn.current),r)break;return null;case 22:return n.lanes=0,ug(t,n,a,n.pendingProps);case 24:Pa(n,ln,t.memoizedState.cache)}return pa(t,n,a)}function yg(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)un=!0;else{if(!cd(t,a)&&(n.flags&128)===0)return un=!1,Zy(t,n,a);un=(t.flags&131072)!==0}else un=!1,me&&(n.flags&1048576)!==0&&Qm(n,wo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=Rr(n.elementType),n.type=t,typeof t=="function")gf(t)?(r=Ur(t,r),n.tag=1,n=pg(null,n,t,r,a)):(n.tag=0,n=nd(null,n,t,r,a));else{if(t!=null){var c=t.$$typeof;if(c===G){n.tag=11,n=og(null,n,t,r,a);break t}else if(c===xt){n.tag=14,n=lg(null,n,t,r,a);break t}else if(c===st){n.tag=10,n.type=t,n=xg(null,n,a);break t}}throw n=jt(t)||t,Error(s(306,n,""))}}return n;case 0:return nd(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,c=Ur(r,n.pendingProps),pg(t,n,r,c,a);case 3:t:{if(ot(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var u=n.memoizedState;c=u.element,Cf(t,n),Io(n,r,null,a);var x=n.memoizedState;if(r=x.cache,Pa(n,ln,r),r!==u.cache&&bf(n,[ln],a,!0),Oo(),r=x.element,u.isDehydrated)if(u={element:r,isDehydrated:!1,cache:x.cache},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){n=mg(t,n,r,a);break t}else if(r!==c){c=pi(Error(s(424)),n),Ro(c),n=mg(t,n,r,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(We=xi(t.firstChild),bn=n,me=!0,Oa=null,vi=!0,a=u0(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Mr(),r===c){n=pa(t,n,a);break t}gn(t,n,r,a)}n=n.child}return n;case 26:return xs(t,n),t===null?(a=Xv(n.type,null,n.pendingProps,null))?n.memoizedState=a:me||(n.stateNode=Ev(n.type,n.pendingProps,I.current,n)):n.memoizedState=Xv(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return St(n),t===null&&me&&(r=n.stateNode=kv(n.type,n.pendingProps,I.current),bn=n,vi=!0,c=We,Qa(n.type)?(rh=c,We=xi(r.firstChild)):We=c),gn(t,n,n.pendingProps.children,a),xs(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&me&&((c=r=We)&&(r=VS(r,n.type,n.pendingProps,vi),r!==null?(n.stateNode=r,bn=n,We=xi(r.firstChild),vi=!1,c=!0):c=!1),c||Ia(n)),St(n),c=n.type,u=n.pendingProps,x=t!==null?t.memoizedProps:null,r=u.children,Kd(c,u)?r=null:x!==null&&Kd(c,x)&&(n.flags|=32),n.memoizedState!==null&&(c=zf(t,n,By,null,null,a),zs._currentValue=c),xs(t,n),gn(t,n,r,a),n.child;case 6:return t===null&&me&&((t=a=We)&&(a=jS(a,n.pendingProps,vi),a!==null?(n.stateNode=a,bn=n,We=null,t=!0):t=!1),t||Ia(n)),null;case 13:return gg(t,n,a);case 4:return ot(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=Nr(n,null,r,a):gn(t,n,r,a),n.child;case 11:return og(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,xs(t,n),gn(t,n,r,a),n.child;case 8:return gn(t,n,n.pendingProps.children,a),n.child;case 12:return gn(t,n,n.pendingProps.children,a),n.child;case 10:return xg(t,n,a);case 9:return c=n.type._context,r=n.pendingProps.children,Tr(n),c=Cn(c),r=r(c),n.flags|=1,gn(t,n,r,a),n.child;case 14:return lg(t,n,n.type,n.pendingProps,a);case 15:return cg(t,n,n.type,n.pendingProps,a);case 19:return ld(t,n,a);case 31:return Wy(t,n,a);case 22:return ug(t,n,a,n.pendingProps);case 24:return Tr(n),r=Cn(ln),t===null?(c=Af(),c===null&&(c=Xe,u=Ef(),c.pooledCache=u,u.refCount++,u!==null&&(c.pooledCacheLanes|=a),c=u),n.memoizedState={parent:r,cache:c},Rf(n),Pa(n,ln,c)):((t.lanes&a)!==0&&(Cf(t,n),Io(n,null,null,a),Oo()),c=t.memoizedState,u=n.memoizedState,c.parent!==r?(c={parent:r,cache:r},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),Pa(n,ln,r)):(r=u.cache,Pa(n,ln,r),r!==c.cache&&bf(n,[ln],a,!0))),gn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:me&&Yl(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:xs(t,n),gn(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function ma(t){t.flags|=4}function ud(t,n,a,r,c){var u;if((u=(t.mode&32)!==0)&&(u=a===null?Zv(n,r):Zv(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),u){if(t.flags|=16777216,(c&335544128)===c)if(t.stateNode.complete)t.flags|=8192;else if(ev())t.flags|=8192;else throw Cr=ec,wf}else t.flags&=-16777217}function Sg(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Kv(n))if(ev())t.flags|=8192;else throw Cr=ec,wf}function yc(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Dl():536870912,t.lanes|=n,Es|=n)}function ko(t,n){if(!me)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function Ye(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var c=t.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags&1206910976,r|=c.flags&1206910976,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags,r|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function Ky(t,n,a){var r=n.pendingProps;switch(xf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ye(n),null;case 1:return Ye(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),fa(ln),vt(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(ds(n)?ma(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Sf())),Ye(n),null;case 26:var c=n.type,u=n.memoizedState;return t===null?(ma(n),u!==null?(Ye(n),Sg(n,u)):(Ye(n),ud(n,c,null,r,a))):u?u!==t.memoizedState?(ma(n),Ye(n),Sg(n,u)):(Ye(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&ma(n),Ye(n),ud(n,c,t,r,a)),null;case 27:if(gt(n),a=I.current,c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&ma(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Ye(n),n.subtreeFlags&=-33554433,null}t=Se.current,ds(n)?$m(n):(t=kv(c,r,a),n.stateNode=t,ma(n))}return Ye(n),n.subtreeFlags&=-33554433,null;case 5:if(gt(n),c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&ma(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Ye(n),n.subtreeFlags&=-33554433,null}if(u=Se.current,ds(n))$m(n);else{var x=Jo(I.current);switch(u){case 1:u=x.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:u=x.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":u=x.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":u=x.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":u=x.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof r.is=="string"?x.createElement("select",{is:r.is}):x.createElement("select"),r.multiple?u.multiple=!0:r.size&&(u.size=r.size);break;default:u=typeof r.is=="string"?x.createElement(c,{is:r.is}):x.createElement(c)}}u[At]=n,u[Lt]=r;t:for(x=n.child;x!==null;){if(x.tag===5||x.tag===6)u.appendChild(x.stateNode);else if(x.tag!==4&&x.tag!==27&&x.child!==null){x.child.return=x,x=x.child;continue}if(x===n)break t;for(;x.sibling===null;){if(x.return===null||x.return===n)break t;x=x.return}x.sibling.return=x.return,x=x.sibling}n.stateNode=u;t:switch(Ln(u,c,r),c){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&ma(n)}}return Ye(n),n.subtreeFlags&=-33554433,ud(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&ma(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=I.current,ds(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,c=bn,c!==null)switch(c.tag){case 27:case 5:r=c.memoizedProps}t[At]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||yv(t.nodeValue,a)),t||Ia(n,!0)}else t=Jo(t).createTextNode(r),t[At]=n,n.stateNode=t}return Ye(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=ds(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[At]=n}else Mr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ye(n),t=!1}else a=Sf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ii(n),n):(ii(n),null);if((n.flags&128)!==0)throw Error(s(558))}return Ye(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(c=ds(n),r!==null&&r.dehydrated!==null){if(t===null){if(!c)throw Error(s(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(s(317));c[At]=n}else Mr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ye(n),c=!1}else c=Sf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(ii(n),n):(ii(n),null)}return ii(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,c=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(c=r.alternate.memoizedState.cachePool.pool),u=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(u=r.memoizedState.cachePool.pool),u!==c&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),yc(n,n.updateQueue),Ye(n),null);case 4:return vt(),t===null&&Xd(n.stateNode.containerInfo),n.flags|=67108864,Ye(n),null;case 10:return fa(n.type),Ye(n),null;case 19:if(If(n),r=n.memoizedState,r===null)return Ye(n),null;if(c=(n.flags&128)!==0,u=r.rendering,u===null)if(c)ko(r,!1);else{if(an!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(u=rc(t),u!==null){for(n.flags|=128,ko(r,!1),t=u.updateQueue,n.updateQueue=t,yc(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Ym(a,t),a=a.sibling;return Po(n,Dn.current&1|2),me&&ca(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&q()>Uc&&(n.flags|=128,c=!0,ko(r,!1),n.lanes=4194304)}else{if(!c)if(t=rc(u),t!==null){if(n.flags|=128,c=!0,t=t.updateQueue,n.updateQueue=t,yc(n,t),ko(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!u.alternate&&!me)return Ye(n),null}else 2*q()-r.renderingStartTime>Uc&&a!==536870912&&(n.flags|=128,c=!0,ko(r,!1),n.lanes=4194304);r.isBackwards?(u.sibling=n.child,n.child=u):(t=r.last,t!==null?t.sibling=u:n.child=u,r.last=u)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=q(),t.sibling=null,u=Dn.current,u=c?u&1|2:u&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||me?Po(n,u):(a=u,Nt(Nn,n),Nt(Dn,a),Bn===null&&(Bn=n)),me&&ca(n,r.treeForkCount),t}return Ye(n),null;case 22:case 23:return ii(n),Lf(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(Ye(n),n.subtreeFlags&6&&(n.flags|=8192)):Ye(n),a=n.updateQueue,a!==null&&yc(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&Jt(wr),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),fa(ln),Ye(n),null;case 25:return null;case 30:return n.flags|=33554432,Ye(n),null}throw Error(s(156,n.tag))}function Qy(t,n){switch(xf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return fa(ln),vt(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return gt(n),null;case 31:if(n.memoizedState!==null){if(ii(n),n.alternate===null)throw Error(s(340));Mr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ii(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Mr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return If(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return vt(),null;case 10:return fa(n.type),null;case 22:case 23:return ii(n),Lf(),t!==null&&Jt(wr),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return fa(ln),null;case 25:return null;default:return null}}function Mg(t,n){switch(xf(n),n.tag){case 3:fa(ln),vt();break;case 26:case 27:case 5:gt(n);break;case 4:vt();break;case 31:n.memoizedState!==null&&ii(n);break;case 13:ii(n);break;case 19:If(n);break;case 10:fa(n.type);break;case 22:case 23:ii(n),Lf(),t!==null&&Jt(wr);break;case 24:fa(ln)}}function Go(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var c=r.next;a=c;do{if((a.tag&t)===t){r=void 0;var u=a.create,x=a.inst;r=u(),x.destroy=r}a=a.next}while(a!==c)}}catch(A){Be(n,n.return,A)}}function ja(t,n,a){try{var r=n.updateQueue,c=r!==null?r.lastEffect:null;if(c!==null){var u=c.next;r=u;do{if((r.tag&t)===t){var x=r.inst,A=x.destroy;if(A!==void 0){x.destroy=void 0,c=n;var z=a,K=A;try{K()}catch(lt){Be(c,z,lt)}}}r=r.next}while(r!==u)}}catch(lt){Be(n,n.return,lt)}}function bg(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{d0(n,a)}catch(r){Be(t,t.return,r)}}}function Eg(t,n,a){a.props=Ur(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){Be(t,n,r)}}function ki(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var c=t.stateNode,u=sa(t.memoizedProps,c);(c.ref===null||c.ref.name!==u)&&(c.ref=Dv(u)),r=c.ref;break;case 7:if(t.stateNode===null){var x=new li(t);m(t.child,!1,kS,x,void 0,void 0),t.stateNode=x}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(A){Be(t,n,A)}}function Un(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(c){Be(t,n,c)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){Be(t,n,c)}else a.current=null}function Sc(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)zv(t.stateNode,n[a])}function Tg(t){for(var n=t.return;n!==null&&(dd(n)&&zv(t.stateNode,n.stateNode),!fd(n));)n=n.return}function Vo(t){for(var n=t.return;n!==null&&(dd(n)&&GS(t.stateNode,n.stateNode),!fd(n));)n=n.return}function fd(t){return t.tag===5||t.tag===3||t.tag===27}function dd(t){return t&&t.tag===7&&t.stateNode!==null}function hd(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(c){Be(t,t.return,c)}}function pd(t,n,a){try{var r=t.stateNode;bS(r,t.type,a,n),r[Lt]=n}catch(c){Be(t,t.return,c)}}function Ag(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Qa(t.type)||t.tag===4}function md(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||Ag(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Qa(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function gd(t,n,a,r){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Bi)),Sc(t,r),De=!0;else if(c!==4&&(c===27&&(Sc(t,r),r=null,Qa(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(gd(t,n,a,r),t=t.sibling;t!==null;)gd(t,n,a,r),t=t.sibling}function Mc(t,n,a,r){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?a.insertBefore(c,n):a.appendChild(c),Sc(t,r),De=!0;else if(c!==4&&(c===27&&(Sc(t,r),r=null,Qa(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Mc(t,n,a,r),t=t.sibling;t!==null;)Mc(t,n,a,r),t=t.sibling}function wg(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);Ln(n,r,a),n[At]=t,n[Lt]=a}catch(u){Be(t,t.return,u)}}var bc=!1,ai=null;function Rg(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(bc=!0)}var Gi=null;function Cg(){var t=Gi;return Gi=null,t}var Yn=0;function ys(t,n,a,r,c){return Yn=0,Ng(t.child,n,a,r,c)}function Ng(t,n,a,r,c){for(var u=!1;t!==null;){if(t.tag===5){var x=t.stateNode;if(r!==null){var A=$d(x);r.push(A),A.view&&(u=!0)}else u||$d(x).view&&(u=!0);bc=!0,Cv(x,Yn===0?n:n+"_"+Yn,a),Yn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&c||Ng(t.child,n,a,r,c)&&(u=!0));t=t.sibling}return u}function Vi(t,n){for(;t!==null;)t.tag===5?Nv(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Vi(t.child,n)),t=t.sibling}function Ec(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Ec(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=oa(n.default,n.share),n!=="none"&&(ys(t,a,n,null,!1)||Vi(t.child,!1))}t=t.sibling}}function vd(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,c=sa(r,a),u=oa(r.default,a.paired?r.share:r.enter);u!=="none"?ys(t,c,u,null,!1)?(Ec(t),a.paired||n||Rs(t,r.onEnter)):Vi(t.child,!1):Ec(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)vd(t,n),t=t.sibling;else Ec(t)}function _d(t){if(ai!==null&&ai.size!==0){var n=ai;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var c=n.get(r);if(c!==void 0){var u=oa(a.default,a.share);if(u!=="none"&&(ys(t,r,u,null,!1)?(u=t.stateNode,c.paired=u,u.paired=c,Rs(t,a.onShare)):Vi(t.child,!1)),n.delete(r),n.size===0)break}}}_d(t)}t=t.sibling}}}function xd(t){if(t.tag===30){var n=t.memoizedProps,a=sa(n,t.stateNode),r=ai!==null?ai.get(a):void 0,c=oa(n.default,r!==void 0?n.share:n.exit);c!=="none"&&(ys(t,a,c,null,!1)?r!==void 0?(c=t.stateNode,r.paired=c,c.paired=r,ai.delete(a),Rs(t,n.onShare)):Rs(t,n.onExit):Vi(t.child,!1)),ai!==null&&_d(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)xd(t),t=t.sibling;else ai!==null&&_d(t)}function Dg(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=sa(n,t.stateNode);n=oa(n.default,n.update),t.flags&=-5,n!=="none"&&ys(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&Dg(t);t=t.sibling}}function yd(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Vi(t.child,!1))}yd(t)}t=t.sibling}}function Tc(t){if(t.tag===30)t.stateNode.paired=null,Vi(t.child,!1),yd(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Tc(t),t=t.sibling;else yd(t)}function Ug(t){for(t=t.child;t!==null;)t.tag===30?Vi(t.child,!1):(t.subtreeFlags&33554432)!==0&&Ug(t),t=t.sibling}function Sd(t,n,a,r,c,u,x){for(var A=!1;n!==null;){if(n.tag===5){var z=n.stateNode;if(u!==null&&Yn<u.length){var K=u[Yn],lt=$d(z);(K.view||lt.view)&&(A=!0);var pt;if(pt=(t.flags&4)===0)if(lt.clip)pt=!0;else{pt=K.rect;var W=lt.rect;pt=pt.y!==W.y||pt.x!==W.x||pt.height!==W.height||pt.width!==W.width}pt&&(t.flags|=4),lt.abs?lt=!K.abs:(K=K.rect,lt=lt.rect,lt=K.height!==lt.height||K.width!==lt.width),lt&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Cv(z,Yn===0?a:a+"_"+Yn,c),A&&(t.flags&4)!==0||(Gi===null&&(Gi=[]),Gi.push(z,Yn===0?r:r+"_"+Yn,n.memoizedProps)),Yn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&x?t.flags|=n.flags&32:Sd(t,n.child,a,r,c,u,x)&&(A=!0));n=n.sibling}return A}function Lg(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,c=sa(a,r),u=oa(a.default,a.update),x;x=t.memoizedState,t.memoizedState=null,r=t;var A=t.child;Yn=0,c=Sd(r,A,c,c,u,x,!1),(t.flags&4)!==0&&c&&Rs(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&Lg(t);t=t.sibling}}var En=!1,Pe=!1,ji=!1,Md=!1,Og=typeof WeakSet=="function"?WeakSet:Set,Tn=null,Xi=!1,jo=!1,Ac=!1,bd=!1;function Jy(t,n,a){if(t=t.containerInfo,Yd=Bs,t=Bm(t),cf(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var c=r.getSelection&&r.getSelection();if(c&&c.rangeCount!==0){r=c.anchorNode;var u=c.anchorOffset,x=c.focusNode;c=c.focusOffset;try{r.nodeType,x.nodeType}catch{r=null;break t}var A=0,z=-1,K=-1,lt=0,pt=0,W=t,it=null;e:for(;;){for(var Dt;W!==r||u!==0&&W.nodeType!==3||(z=A+u),W!==x||c!==0&&W.nodeType!==3||(K=A+c),W.nodeType===3&&(A+=W.nodeValue.length),(Dt=W.firstChild)!==null;)it=W,W=Dt;for(;;){if(W===t)break e;if(it===r&&++lt===u&&(z=A),it===x&&++pt===c&&(K=A),(Dt=W.nextSibling)!==null)break;W=it,it=W.parentNode}W=Dt}r=z===-1||K===-1?null:{start:z,end:K}}else r=null}r=r||{start:0,end:0}}else r=null;for(Zd={focusedElem:t,selectionRange:r},Bs=!1,a=(a&335544064)===a,Tn=n,n=a?9270:1024;Tn!==null;){if(t=Tn,a&&(r=t.deletions,r!==null))for(u=0;u<r.length;u++)a&&xd(r[u]);if(t.alternate===null&&(t.flags&2)!==0)a&&Rg(t),wc(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&xd(r),wc(a);continue}else if(r!==null&&r.memoizedState!==null){a&&Rg(t),wc(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,Tn=r):(a&&Dg(t),wc(a))}}ai=null}function wc(t){for(;Tn!==null;){var n=Tn,a=t,r=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&r!==null){a=void 0,c=r.memoizedProps,r=r.memoizedState;var u=n.stateNode;try{var x=Ur(n.type,c);a=u.getSnapshotBeforeUpdate(x,r),u.__reactInternalSnapshotBeforeUpdate=a}catch(A){Be(n,n.return,A)}}break;case 3:if((c&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)nh(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":nh(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=sa(r.memoizedProps,r.stateNode),c=n.memoizedProps,c=oa(c.default,c.update),c!=="none"&&ys(r,a,c,r.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,Tn=r;break}Tn=n.return}}function Ig(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:qi(t,a),r&4&&Go(5,a);break;case 1:if(qi(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(x){Be(a,a.return,x)}else{var c=Ur(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(c,n,t.__reactInternalSnapshotBeforeUpdate)}catch(x){Be(a,a.return,x)}}r&64&&bg(a),r&512&&ki(a,a.return);break;case 3:if(qi(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{d0(t,n)}catch(x){Be(a,a.return,x)}}break;case 27:n===null&&r&4&&wg(a);case 26:case 5:qi(t,a),n===null&&r&4&&hd(a),r&512&&ki(a,a.return);break;case 12:qi(t,a);break;case 31:qi(t,a),r&4&&Fg(t,a);break;case 13:qi(t,a),r&4&&Hg(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=uS.bind(null,a),XS(t,a))));break;case 22:if(r=a.memoizedState!==null||En,!r){var u=n!==null&&n.memoizedState!==null||Pe;n=En,c=Pe,En=r,(Pe=u)&&!c?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),wi(t,a,r)):qi(t,a),En=n,Pe=c}break;case 30:qi(t,a),r&512&&ki(a,a.return);break;case 7:r&512&&ki(a,a.return);default:qi(t,a)}}function Ed(t,n){for(t=t.child;t!==null;)Pg(t,n),t=t.sibling}function Pg(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var c=t.stateNode,u=t.memoizedProps.style,x=u!=null&&u.hasOwnProperty("display")?u.display:null;c.style.display=x==null||typeof x=="boolean"?"":(""+x).trim()}}catch(z){Be(t,t.return,z)}Td(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,De=!0}catch(z){Be(t,t.return,z)}break;case 18:try{var A=t.stateNode;n?Rv(A,!0):Rv(t.stateNode,!1)}catch(z){Be(t,t.return,z)}break;case 22:case 23:t.memoizedState===null&&Ed(t,n);break;default:Ed(t,n)}}function Td(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:Pg(a,r);break t;case 22:a.memoizedState===null&&Td(a,r);break t;default:Td(a,r)}}t=t.sibling}}function zg(t){var n=t.alternate;n!==null&&(t.alternate=null,zg(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&_e(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var $e=null,Zn=!1;function Ti(t,n,a){for(a=a.child;a!==null;)Bg(t,n,a),a=a.sibling}function Bg(t,n,a){if(Ze&&typeof Ze.onCommitFiberUnmount=="function")try{Ze.onCommitFiberUnmount(Ae,a)}catch{}switch(a.tag){case 26:Pe||Un(a,n),Ti(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Pe&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Pe||Un(a,n),Vo(a);var r=$e,c=Zn;Qa(a.type)&&($e=a.stateNode,Zn=!1),Ti(t,n,a),Gv(a.stateNode,a.type,a.memoizedProps),$e=r,Zn=c;break;case 5:Pe||Un(a,n),Vo(a);case 6:if(a.tag===6&&Vo(a),r=$e,c=Zn,$e=null,Ti(t,n,a),$e=r,Zn=c,$e!==null)if(Zn)try{($e.nodeType===9?$e.body:$e.nodeName==="HTML"?$e.ownerDocument.body:$e).removeChild(a.stateNode),De=!0}catch(u){Be(a,n,u)}else try{$e.removeChild(a.stateNode),De=!0}catch(u){Be(a,n,u)}break;case 18:$e!==null&&(Zn?(t=$e,wv(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Fs(t)):wv($e,a.stateNode));break;case 4:r=$e,c=Zn,$e=a.stateNode.containerInfo,Zn=!0,Ti(t,n,a),$e=r,Zn=c;break;case 0:case 11:case 14:case 15:ja(2,a,n),Pe||ja(4,a,n),Ti(t,n,a);break;case 1:Pe||(Un(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&Eg(a,n,r)),Ti(t,n,a);break;case 21:Ti(t,n,a);break;case 22:Pe=(r=Pe)||a.memoizedState!==null,Ti(t,n,a),Pe=r;break;case 30:Un(a,n),Ti(t,n,a);break;case 7:Pe||Un(a,n),Ti(t,n,a);break;default:Ti(t,n,a)}}function Fg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Fs(t)}catch(a){Be(n,n.return,a)}}}function Hg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Fs(t)}catch(a){Be(n,n.return,a)}}function $y(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new Og),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new Og),n;default:throw Error(s(435,t.tag))}}function Rc(t,n){var a=$y(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var c=fS.bind(null,t,r);r.then(c,c)}})}function Vn(t,n,a){var r=n.deletions;if(r!==null)for(var c=0;c<r.length;c++){var u=r[c],x=t,A=n,z=A;t:for(;z!==null;){switch(z.tag){case 27:if(Qa(z.type)){$e=z.stateNode,Zn=!1;break t}break;case 5:$e=z.stateNode,Zn=!1;break t;case 3:case 4:$e=z.stateNode.containerInfo,Zn=!0;break t}z=z.return}if($e===null)throw Error(s(160));Bg(x,A,u),$e=null,Zn=!1,x=u.alternate,x!==null&&(x.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)kg(n,t,a),n=n.sibling}var Ai=null;function kg(t,n,a){var r=t.alternate,c=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(c&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var u=0;u<r.length;u++){var x=r[u];x.ref.impl=x.nextImpl}Vn(n,t,a),jn(t),c&4&&(ja(3,t,t.return),Go(3,t),ja(5,t,t.return));break;case 1:Vn(n,t,a),jn(t),c&512&&(Pe||r===null||Un(r,r.return)),c&64&&En&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(u=Ai,Vn(n,t,a),jn(t),c&512&&(Pe||r===null||Un(r,r.return)),c&4)if(c=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(En)t.stateNode=Ev(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,c=u.ownerDocument||u;e:switch(n){case"title":r=c.getElementsByTagName("title")[0],(!r||r[qe]||r[At]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=c.createElement(n),c.head.insertBefore(r,c.querySelector("head > title"))),Ln(r,n,a),r[At]=t,Ke(r),n=r;break t;case"link":if(u=Yv("link","href",c).get(n+(a.href||""))){for(x=0;x<u.length;x++)if(r=u[x],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){u.splice(x,1);break e}}r=c.createElement(n),Ln(r,n,a),c.head.appendChild(r);break;case"meta":if(u=Yv("meta","content",c).get(n+(a.content||""))){for(x=0;x<u.length;x++)if(r=u[x],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){u.splice(x,1);break e}}r=c.createElement(n),Ln(r,n,a),c.head.appendChild(r);break;default:throw Error(s(468,n))}r[At]=t,Ke(r),n=r}t.stateNode=n}else En||ch(u,t.type,t.stateNode);else t.stateNode=Wv(u,a,t.memoizedProps);else c!==a?(c===null?(n=r.stateNode,n===null||Pe||n.parentNode.removeChild(n)):c.count--,a===null?En||ch(u,t.type,t.stateNode):Wv(u,a,t.memoizedProps)):a===null&&t.stateNode!==null&&pd(t,t.memoizedProps,r.memoizedProps);break;case 27:Vn(n,t,a),jn(t),c&512&&(Pe||r===null||Un(r,r.return)),r!==null&&c&4&&pd(t,t.memoizedProps,r.memoizedProps);break;case 5:if(u=ji,ji=!1,Vn(n,t,a),ji=u,jn(t),c&512&&(Pe||r===null||Un(r,r.return)),t.flags&32){n=t.stateNode;try{ns(n,""),De=!0}catch(lt){Be(t,t.return,lt)}}c&4&&t.stateNode!=null&&(n=t.memoizedProps,pd(t,n,r!==null?r.memoizedProps:n)),c&1024&&(Md=!0);break;case 6:if(Vn(n,t,a),jn(t),c&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,De=!0}catch(lt){Be(t,t.return,lt)}}break;case 3:if(De=!1,Vc=null,u=Ai,Ai=$o(n.containerInfo),Vn(n,t,a),Ai=u,jn(t),c&4&&r!==null&&r.memoizedState.isDehydrated)try{Fs(n.containerInfo)}catch(lt){Be(t,t.return,lt)}Md&&(Md=!1,Gg(t)),De=!1;break;case 4:c=ji,ji=En,r=lm(),u=Ai,Ai=$o(t.stateNode.containerInfo),Vn(n,t,a),jn(t),Ai=u,De&&jo&&(Ac=!0),De=r,ji=c;break;case 12:Vn(n,t,a),jn(t);break;case 31:Vn(n,t,a),jn(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Rc(t,n)));break;case 13:Vn(n,t,a),jn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Dc=q()),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Rc(t,n)));break;case 22:u=t.memoizedState!==null,x=r!==null&&r.memoizedState!==null;var A=En,z=Pe,K=ji;En=A||u,ji=K||u,Pe=z||x,Vn(n,t,a),Pe=z,ji=K,En=A,jn(t),c&8192&&(n=t.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,!u||r===null||x||En||Pe||(n=x||Pe,a=En,r=Pe,En=u||En,Pe=n,Xa(t,2),En=a,Pe=r),!u&&ji||Ed(t,u)),c&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Rc(t,a))));break;case 19:Vn(n,t,a),jn(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Rc(t,n)));break;case 30:c&512&&(Pe||r===null||Un(r,r.return)),c=lm(),u=jo,x=(a&335544064)===a,A=t.memoizedProps,jo=x&&oa(A.default,A.update)!=="none",Vn(n,t,a),jn(t),x&&r!==null&&De&&(t.flags|=4),jo=u,De=c;break;case 21:break;case 7:c&512&&(Pe||r===null||Un(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Vn(n,t,a),jn(t)}}function jn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(Ag(r)){a=r;break}r=r.return}r=null;for(var c=t.return;c!==null;){if(dd(c)){var u=c.stateNode;r===null?r=[u]:r.push(u)}if(fd(c))break;c=c.return}var x=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var A=a.stateNode,z=md(t);Mc(t,z,A,x);break;case 5:var K=a.stateNode;a.flags&32&&(ns(K,""),a.flags&=-33);var lt=md(t);Mc(t,lt,K,x);break;case 3:case 4:var pt=a.stateNode.containerInfo,W=md(t);gd(t,W,pt,x);break;default:throw Error(s(161))}}catch(it){Be(t,t.return,it)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function Gg(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;Gg(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Bs=!0,n.reset(),Bs=!1),t=t.sibling}}function Ss(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Vg(n,t),n=n.sibling;else Lg(n)}function Vg(t,n){var a=t.alternate;if(a===null)vd(t,!1);else switch(t.tag){case 3:if(bd=Xi=!1,Cg(),Ss(n,t),!Xi&&!Ac){if(t=Gi,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var c=t[r+1];Nv(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),bd=!0}Gi=null;break;case 5:Ss(n,t);break;case 4:r=Xi,Xi=!1,Ss(n,t),Xi&&(Ac=!0),Xi=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?vd(t,!1):Ss(n,t));break;case 30:r=Xi,c=Cg(),Xi=!1,Ss(n,t),Xi&&(t.flags|=4);var u=t.memoizedProps,x=t.stateNode;n=sa(u,x),x=sa(a.memoizedProps,x);var A=oa(u.default,u.update);A==="none"?n=!1:(u=a.memoizedState,a.memoizedState=null,a=t.child,Yn=0,n=Sd(t,a,n,x,A,u,!0),Yn!==(u===null?0:u.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Rs(t,t.memoizedProps.onUpdate),Gi=c):c!==null&&(c.push.apply(c,Gi),Gi=c),Xi=(t.flags&32)!==0?!0:r;break;default:Ss(n,t)}}function qi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Ig(t,n.alternate,n),n=n.sibling}function Xa(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:ja(4,a,a.return),Xa(a,r);break;case 1:Un(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&Eg(a,a.return,c),Xa(a,r);break;case 27:(r&2)!==0&&Gv(a.stateNode,a.type,a.memoizedProps);case 5:Un(a,a.return),a.tag!==5&&a.tag!==27||Vo(a),Xa(a,r);break;case 6:Vo(a);break;case 26:Un(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||Pe||c.parentNode.removeChild(c),Xa(a,r);break;case 22:a.memoizedState===null&&Xa(a,r);break;case 30:Un(a,a.return),Xa(a,r);break;case 7:Un(a,a.return);default:Xa(a,r)}t=t.sibling}}function wi(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,c=t,u=n,x=u.flags,A=(a&1)!==0;switch(u.tag){case 0:case 11:case 15:wi(c,u,a),Go(4,u);break;case 1:if(wi(c,u,a),r=u,c=r.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(lt){Be(r,r.return,lt)}if(r=u,c=r.updateQueue,c!==null){var z=r.stateNode;try{var K=c.shared.hiddenCallbacks;if(K!==null)for(c.shared.hiddenCallbacks=null,c=0;c<K.length;c++)f0(K[c],z)}catch(lt){Be(r,r.return,lt)}}A&&x&64&&bg(u),ki(u,u.return);break;case 27:(a&2)!==0&&wg(u);case 5:u.tag!==5&&u.tag!==27||Tg(u),wi(c,u,a),A&&r===null&&x&4&&hd(u),ki(u,u.return);break;case 6:Tg(u);break;case 26:z=u.stateNode,u.memoizedState!==null||z===null||En||ch($o(z.ownerDocument),u.type,z),wi(c,u,a),A&&r===null&&x&4&&hd(u),ki(u,u.return);break;case 12:wi(c,u,a);break;case 31:wi(c,u,a),A&&x&4&&Fg(c,u);break;case 13:wi(c,u,a),A&&x&4&&Hg(c,u);break;case 22:u.memoizedState===null&&wi(c,u,a),ki(u,u.return);break;case 30:wi(c,u,a),ki(u,u.return);break;case 7:ki(u,u.return);default:wi(c,u,a)}n=n.sibling}}function Ad(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Co(a))}function wd(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Co(t))}function _i(t,n,a,r){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)jg(t,n,a,r),n=n.sibling;else c&&Ug(n)}function jg(t,n,a,r){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Tc(n);var u=n.flags;switch(n.tag){case 0:case 11:case 15:_i(t,n,a,r),u&2048&&Go(9,n);break;case 1:_i(t,n,a,r);break;case 3:_i(t,n,a,r),c&&bd&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),u&2048&&(u=null,n.alternate!==null&&(u=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==u&&(n.refCount++,u!=null&&Co(u)));break;case 12:if(u&2048){_i(t,n,a,r),u=n.stateNode;try{var x=n.memoizedProps,A=x.id,z=x.onPostCommit;typeof z=="function"&&z(A,n.alternate===null?"mount":"update",u.passiveEffectDuration,-0)}catch(K){Be(n,n.return,K)}}else _i(t,n,a,r);break;case 31:_i(t,n,a,r);break;case 13:_i(t,n,a,r);break;case 23:break;case 22:x=n.stateNode,A=n.alternate,n.memoizedState!==null?(c&&A!==null&&A.memoizedState===null&&Tc(A),x._visibility&2?_i(t,n,a,r):Xo(t,n)):(c&&A!==null&&A.memoizedState!==null&&Tc(n),x._visibility&2?_i(t,n,a,r):(x._visibility|=2,Ms(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),u&2048&&Ad(A,n);break;case 24:_i(t,n,a,r),u&2048&&wd(n.alternate,n);break;case 30:c&&(u=n.alternate,u!==null&&(Vi(u.child,!0),Vi(n.child,!0))),_i(t,n,a,r);break;default:_i(t,n,a,r)}}function Ms(t,n,a,r,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var u=t,x=n,A=a,z=r,K=x.flags;switch(x.tag){case 0:case 11:case 15:Ms(u,x,A,z,c),Go(8,x);break;case 23:break;case 22:var lt=x.stateNode;x.memoizedState!==null?lt._visibility&2?Ms(u,x,A,z,c):Xo(u,x):(lt._visibility|=2,Ms(u,x,A,z,c)),c&&K&2048&&Ad(x.alternate,x);break;case 24:Ms(u,x,A,z,c),c&&K&2048&&wd(x.alternate,x);break;default:Ms(u,x,A,z,c)}n=n.sibling}}function Xo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,c=r.flags;switch(r.tag){case 22:Xo(a,r),c&2048&&Ad(r.alternate,r);break;case 24:Xo(a,r),c&2048&&wd(r.alternate,r);break;default:Xo(a,r)}n=n.sibling}}var Lr=8192;function Or(t,n,a){if(t.subtreeFlags&Lr)for(t=t.child;t!==null;)Xg(t,n,a),t=t.sibling}function Xg(t,n,a){switch(t.tag){case 26:Or(t,n,a),t.flags&Lr&&(t.memoizedState!==null?rM(a,Ai,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&Jv(a,t)));break;case 5:Or(t,n,a),t.flags&Lr&&(t=t.stateNode,(n&335544128)===n&&Jv(a,t));break;case 3:case 4:var r=Ai;Ai=$o(t.stateNode.containerInfo),Or(t,n,a),Ai=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Lr,Lr=16777216,Or(t,n,a),Lr=r):Or(t,n,a));break;case 30:if((t.flags&Lr)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var c=t.stateNode;c.paired=null,ai===null&&(ai=new Map),ai.set(r,c)}Or(t,n,a);break;default:Or(t,n,a)}}function qg(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function qo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Tn=r,Yg(r,t)}qg(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Wg(t),t=t.sibling}function Wg(t){switch(t.tag){case 0:case 11:case 15:qo(t),t.flags&2048&&ja(9,t,t.return);break;case 3:qo(t);break;case 12:qo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Cc(t)):qo(t);break;default:qo(t)}}function Cc(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Tn=r,Yg(r,t)}qg(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:ja(8,n,n.return),Cc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Cc(n));break;default:Cc(n)}t=t.sibling}}function Yg(t,n){for(;Tn!==null;){var a=Tn;switch(a.tag){case 0:case 11:case 15:ja(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Co(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,Tn=r;else t:for(a=t;Tn!==null;){r=Tn;var c=r.sibling,u=r.return;if(zg(r),r===a){Tn=null;break t}if(c!==null){c.return=u,Tn=c;break t}Tn=u}}}var tS={getCacheForType:function(t){var n=Cn(ln),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Cn(ln).controller.signal}},eS=typeof WeakMap=="function"?WeakMap:Map,Oe=0,Xe=null,xe=null,be=0,ze=0,ri=null,qa=!1,bs=!1,Rd=!1,ga=0,an=0,Wa=0,Ir=0,Nc=0,si=0,Es=0,Wo=null,Kn=null,Cd=!1,Dc=0,Zg=0,Uc=1/0,Lc=null,Ya=null,tn=0,Ri=null,Pr=null,Wi=0,Nd=0,Dd=null,Kg=null,Ts=null,As=null,ws=null,Yo=0,Oc=null;function oi(){return(Oe&2)!==0&&be!==0?be&-be:Rt.T!==null?kd():tt()}function Qg(){if(si===0)if((be&536870912)===0||me){var t=gr;gr<<=1,(gr&3932160)===0&&(gr=262144),si=t}else si=536870912;return t=Nn.current,t!==null&&(t.flags|=32),si}function Rs(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=Dv(sa(t.memoizedProps,a))),As===null&&(As=[]),As.push(n.bind(null,r))}}function Qn(t,n,a){(t===Xe&&(ze===2||ze===9)||t.cancelPendingCommit!==null)&&(Cs(t,0),Za(t,be,si,!1)),vr(t,a),((Oe&2)===0||t!==Xe)&&(t===Xe&&((Oe&2)===0&&(Ir|=a),an===4&&Za(t,be,si,!1)),Yi(t))}function Jg(t,n,a){if((Oe&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Ca(t,n),c=r?aS(t,n):Ld(t,n,!0),u=r;do{if(c===0){bs&&!r&&Za(t,n,0,!1);break}else{if(a=t.current.alternate,u&&!nS(a)){c=Ld(t,n,!1),u=!1;continue}if(c===2){if(u=n,t.errorRecoveryDisabledLanes&u)var x=0;else x=t.pendingLanes&-536870913,x=x!==0?x:x&536870912?536870912:0;if(x!==0){n=x;t:{var A=t;c=Wo;var z=A.current.memoizedState.isDehydrated;if(z&&(Cs(A,x).flags|=256),x=Ld(A,x,!1),x!==2&&x!==6){if(Rd&&!z){A.errorRecoveryDisabledLanes|=u,Ir|=u,c=4;break t}u=Kn,Kn=c,u!==null&&(Kn===null?Kn=u:Kn.push.apply(Kn,u))}c=x}if(u=!1,c!==2)continue}}if(c===1){Cs(t,0),Za(t,n,0,!0);break}t:{switch(r=t,u=c,u){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Za(r,n,si,!qa);break t;case 2:Kn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(c=Dc+300-q(),10<c)){if(Za(r,n,si,!qa),na(r,0,!0)!==0)break t;Wi=n,r.timeoutHandle=Jd($g.bind(null,r,a,Kn,Lc,Cd,n,si,Ir,Es,qa,u,"Throttled",-0,0),c);break t}$g(r,a,Kn,Lc,Cd,n,si,Ir,Es,qa,u,null,-0,0)}}break}while(!0);Yi(t)}function $g(t,n,a,r,c,u,x,A,z,K,lt,pt,W,it){t.timeoutHandle=-1;var Dt=n.subtreeFlags,Xt=(u&335544064)===u;if(pt=null,(Xt||Dt&8192||(Dt&16785408)===16785408)&&(pt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Bi},ai=null,Xg(n,u,pt),Xt&&(Dt=pt,Xt=t.containerInfo,Xt=(Xt.nodeType===9?Xt:Xt.ownerDocument).__reactViewTransition,Xt!=null&&(Dt.count++,Dt.waitingForViewTransition=!0,Dt=nl.bind(Dt),Xt.finished.then(Dt,Dt))),Dt=(u&62914560)===u?Dc-q():(u&4194048)===u?Zg-q():0,Dt=sM(pt,Dt),Dt!==null)){Wi=u,t.cancelPendingCommit=Dt(ov.bind(null,t,n,u,a,r,c,x,A,z,K,lt,pt,null,W,it)),Za(t,u,x,!K);return}ov(t,n,u,a,r,c,x,A,z,K,lt,pt)}function nS(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var c=a[r],u=c.getSnapshot;c=c.value;try{if(!ni(u(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Za(t,n,a,r){n=go(t,n),n&=~Nc,n&=~Ir,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var c=n;0<c;){var u=31-Pn(c),x=1<<u;r[u]=-1,c&=~x}a!==0&&Ul(t,a,n)}function Ic(){return(Oe&6)===0?(Zo(0),!1):!0}function Ud(){if(xe!==null){if(ze===0)var t=xe.return;else t=xe,ua=br=null,Hf(t),ms=null,Uo=0,t=xe;for(;t!==null;)Mg(t.alternate,t),t=t.return;xe=null}}function Cs(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,AS(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Wi=0,Ud(),Xe=t,xe=a=la(t.current,null),be=n,ze=0,ri=null,qa=!1,bs=Ca(t,n),Rd=!1,Es=si=Nc=Ir=Wa=an=0,Kn=Wo=null,Cd=!1,ga=go(t,n),Vl(),a}function tv(t,n){fe=null,Rt.H=pc,n===ps||n===tc?(n=o0(),ze=3):n===wf?(n=o0(),ze=4):ze=n===ed?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ri=n,xe===null&&(an=1,mc(t,pi(n,t.current)))}function ev(){var t=Nn.current;return t===null?!0:(be&4194048)===be?Bn===null:(be&62914560)===be||(be&536870912)!==0?t===Bn:!1}function nv(){var t=Rt.H;return Rt.H=pc,t===null?pc:t}function iv(){var t=Rt.A;return Rt.A=tS,t}function Pc(){an=4,qa||(be&4194048)!==be&&Nn.current!==null||(bs=!0),(Wa&134217727)===0&&(Ir&134217727)===0||Xe===null||Za(Xe,be,si,!1)}function Ld(t,n,a){var r=Oe;Oe|=2;var c=nv(),u=iv();(Xe!==t||be!==n)&&(Lc=null,Cs(t,n)),n=!1;var x=an;t:do try{if(ze!==0&&xe!==null){var A=xe,z=ri;switch(ze){case 8:Ud(),x=6;break t;case 3:case 2:case 9:case 6:Nn.current===null&&(n=!0);var K=ze;if(ze=0,ri=null,Ns(t,A,z,K),a&&bs){x=0;break t}break;default:K=ze,ze=0,ri=null,Ns(t,A,z,K)}}iS(),x=an;break}catch(lt){tv(t,lt)}while(!0);return n&&t.shellSuspendCounter++,ua=br=null,Oe=r,Rt.H=c,Rt.A=u,xe===null&&(Xe=null,be=0,Vl()),x}function iS(){for(;xe!==null;)av(xe)}function aS(t,n){var a=Oe;Oe|=2;var r=nv(),c=iv();Xe!==t||be!==n?(Lc=null,Uc=q()+500,Cs(t,n)):bs=Ca(t,n);t:do try{if(ze!==0&&xe!==null){n=xe;var u=ri;e:switch(ze){case 1:ze=0,ri=null,Ns(t,n,u,1);break;case 2:case 9:if(r0(u)){ze=0,ri=null,rv(n);break}n=function(){ze!==2&&ze!==9||Xe!==t||(ze=7),Yi(t)},u.then(n,n);break t;case 3:ze=7;break t;case 4:ze=5;break t;case 7:r0(u)?(ze=0,ri=null,rv(n)):(ze=0,ri=null,Ns(t,n,u,7));break;case 5:var x=null;switch(xe.tag){case 26:x=xe.memoizedState;case 5:case 27:var A=xe;if(x?Kv(x):A.stateNode.complete){ze=0,ri=null;var z=A.sibling;if(z!==null)xe=z;else{var K=A.return;K!==null?(xe=K,zc(K)):xe=null}break e}}ze=0,ri=null,Ns(t,n,u,5);break;case 6:ze=0,ri=null,Ns(t,n,u,6);break;case 8:Ud(),an=6;break t;default:throw Error(s(462))}}rS();break}catch(lt){tv(t,lt)}while(!0);return ua=br=null,Rt.H=r,Rt.A=c,Oe=a,xe!==null?0:(Xe=null,be=0,Vl(),an)}function rS(){for(;xe!==null&&!ue();)av(xe)}function av(t){var n=yg(t.alternate,t,ga);t.memoizedProps=t.pendingProps,n===null?zc(t):xe=n}function rv(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=hg(a,n,n.pendingProps,n.type,void 0,be);break;case 11:n=hg(a,n,n.pendingProps,n.type.render,n.ref,be);break;case 5:Hf(n);var r=n;r===bn&&(me?(Zl(r),r.tag===5&&r.stateNode!=null&&(We=r.stateNode)):(Zl(r),me=!0));default:Mg(a,n),n=xe=Ym(n,ga),n=yg(a,n,ga)}t.memoizedProps=t.pendingProps,n===null?zc(t):xe=n}function Ns(t,n,a,r){ua=br=null,Hf(n),ms=null,Uo=0;var c=n.return;try{if(qy(t,c,n,a,be)){an=1,mc(t,pi(a,t.current)),xe=null;return}}catch(u){if(c!==null)throw xe=c,u;an=1,mc(t,pi(a,t.current)),xe=null;return}n.flags&32768?(me||r===1?t=!0:bs||(be&536870912)!==0?t=!1:(qa=t=!0,(r===2||r===9||r===3||r===6)&&(r=Nn.current,r!==null&&r.tag===13&&(r.flags|=16384))),sv(n,t)):zc(n)}function zc(t){var n=t;do{if((n.flags&32768)!==0){sv(n,qa);return}t=n.return;var a=Ky(n.alternate,n,ga);if(a!==null){xe=a;return}if(n=n.sibling,n!==null){xe=n;return}xe=n=t}while(n!==null);an===0&&(an=5)}function sv(t,n){do{var a=Qy(t.alternate,t);if(a!==null){a.flags&=32767,xe=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){xe=t;return}xe=t=a}while(t!==null);an=6,xe=null}function ov(t,n,a,r,c,u,x,A,z,K,lt,pt){t.cancelPendingCommit=null;do Bc();while(tn!==0);if((Oe&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===Xe&&(xe=Xe=null,be=0),Pr=n,Ri=t,Wi=a,Dd=c,Kg=r,sS(t,n,a,x,A,z,pt)}}function sS(t,n,a,r,c,u,x){var A=n.lanes|n.childLanes;if(Nd=A,A|=pf,ju(t,a,A,r,c,u),As=null,(a&335544064)===a?(ws=Oy(t),r=10262):(ws=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,dS(Pt,function(){return zd(),null})):(t.callbackNode=null,t.callbackPriority=0),bc=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=Rt.T,Rt.T=null,c=Ht.p,Ht.p=2,u=Oe,Oe|=4;try{Jy(t,n,a)}finally{Oe=u,Ht.p=c,Rt.T=r}}tn=1,bc?Ts=US(x,t.containerInfo,ws,Od,Id,lS,Pd,zd,oS):(Od(),Id(),Pd())}function oS(t){if(tn!==0){var n=Ri.onRecoverableError;n(t,{componentStack:null})}}function lS(){tn===3&&(tn=0,Vg(Pr,Ri),tn=4)}function Od(){if(tn===1){tn=0;var t=Ri,n=Pr,a=Wi,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=Rt.T,Rt.T=null;var c=Ht.p;Ht.p=2;var u=Oe;Oe|=4;try{jo=Ac=!1,kg(n,t,a),a=Zd;var x=Bm(t.containerInfo),A=a.focusedElem,z=a.selectionRange;if(x!==A&&A&&A.ownerDocument&&zm(A.ownerDocument.documentElement,A)){if(z!==null&&cf(A)){var K=z.start,lt=z.end;if(lt===void 0&&(lt=K),"selectionStart"in A)A.selectionStart=K,A.selectionEnd=Math.min(lt,A.value.length);else{var pt=A.ownerDocument||document,W=pt&&pt.defaultView||window;if(W.getSelection){var it=W.getSelection(),Dt=A.textContent.length,Xt=Math.min(z.start,Dt),de=z.end===void 0?Xt:Math.min(z.end,Dt);!it.extend&&Xt>de&&(x=de,de=Xt,Xt=x);var Z=Pm(A,Xt),j=Pm(A,de);if(Z&&j&&(it.rangeCount!==1||it.anchorNode!==Z.node||it.anchorOffset!==Z.offset||it.focusNode!==j.node||it.focusOffset!==j.offset)){var nt=pt.createRange();nt.setStart(Z.node,Z.offset),it.removeAllRanges(),Xt>de?(it.addRange(nt),it.extend(j.node,j.offset)):(nt.setEnd(j.node,j.offset),it.addRange(nt))}}}}for(pt=[],it=A;it=it.parentNode;)it.nodeType===1&&pt.push({element:it,left:it.scrollLeft,top:it.scrollTop});for(typeof A.focus=="function"&&A.focus(),A=0;A<pt.length;A++){var ht=pt[A];ht.element.scrollLeft=ht.left,ht.element.scrollTop=ht.top}}Bs=!!Yd,Zd=Yd=null}finally{Oe=u,Ht.p=c,Rt.T=r}}t.current=n,tn=2}}function Id(){if(tn===2){tn=0;var t=Ri,n=Pr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Rt.T,Rt.T=null;var r=Ht.p;Ht.p=2;var c=Oe;Oe|=4;try{Ig(t,n.alternate,n)}finally{Oe=c,Ht.p=r,Rt.T=a}}tn=3}}function Pd(){if(tn===4||tn===3){tn=0;var t=Ts;Ts=null,He();var n=Ri,a=Pr,r=Wi,c=Kg,u=(r&335544064)===r?10262:10256;if((a.subtreeFlags&u)!==0||(a.flags&u)!==0?tn=5:(tn=0,Pr=Ri=null,lv(n,n.pendingLanes)),u=n.pendingLanes,u===0&&(Ya=null),ut(r),a=a.stateNode,Ze&&typeof Ze.onCommitFiberRoot=="function")try{Ze.onCommitFiberRoot(Ae,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=Rt.T,u=Ht.p,Ht.p=2,Rt.T=null;try{for(var x=n.onRecoverableError,A=0;A<c.length;A++){var z=c[A];x(z.value,{componentStack:z.stack})}}finally{Rt.T=a,Ht.p=u}}if(c=As,x=ws,ws=null,c!==null&&(As=null,x===null&&(x=[]),t!==null))for(z=0;z<c.length;z++)a=(0,c[z])(x),a!==void 0&&t.finished.finally(a);(Wi&3)!==0&&Bc(),Yi(n),u=n.pendingLanes,(r&261930)!==0&&(u&42)!==0?n===Oc?Yo++:(Yo=0,Oc=n):(Yo=0,Oc=null),Zo(0)}}function lv(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Co(n)))}function Bc(){return Ts!==null&&(Ts.skipTransition(),Ts=null),Od(),Id(),Pd(),zd()}function zd(){if(tn!==5)return!1;var t=Ri,n=Nd;Nd=0;var a=ut(Wi),r=Rt.T,c=Ht.p;try{Ht.p=32>a?32:a,Rt.T=null,a=Dd,Dd=null;var u=Ri,x=Wi;if(tn=0,Pr=Ri=null,Wi=0,(Oe&6)!==0)throw Error(s(331));var A=Oe;if(Oe|=4,Wg(u.current),jg(u,u.current,x,a),Oe=A,Zo(0,!1),Ze&&typeof Ze.onPostCommitFiberRoot=="function")try{Ze.onPostCommitFiberRoot(Ae,u)}catch{}return!0}finally{Ht.p=c,Rt.T=r,lv(t,n)}}function cv(t,n,a){n=pi(a,n),n=td(t.stateNode,n,2),t=Ha(t,n,2),t!==null&&(vr(t,2),Yi(t))}function Be(t,n,a){if(t.tag===3)cv(t,t,a);else for(;n!==null;){if(n.tag===3){cv(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Ya===null||!Ya.has(r))){t=pi(a,t),a=rg(2),r=Ha(n,a,2),r!==null&&(sg(a,r,n,t),vr(r,2),Yi(r));break}}n=n.return}}function Bd(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new eS;var c=new Set;r.set(n,c)}else c=r.get(n),c===void 0&&(c=new Set,r.set(n,c));c.has(a)||(Rd=!0,c.add(a),t=cS.bind(null,t,n,a),n.then(t,t))}function cS(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Xe===t&&(be&a)===a&&((an===4||an===3&&(be&62914560)===be&&300>q()-Dc)&&(Oe&2)===0?Cs(t,0):Nc|=a,Es===be&&(Es=0)),Yi(t)}function uv(t,n){n===0&&(n=Dl()),t=yr(t,n),t!==null&&(vr(t,n),Yi(t))}function uS(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),uv(t,a)}function fS(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,c=t.memoizedState;c!==null&&(a=c.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),uv(t,a)}function dS(t,n){return Gt(t,n)}var Ds=null,Us=null,Fd=!1,Fc=!1,Hd=!1,Ka=0;function Yi(t){t!==Us&&t.next===null&&(Us===null?Ds=Us=t:Us=Us.next=t),Fc=!0,Fd||(Fd=!0,pS())}function Zo(t,n){if(!Hd&&Fc){Hd=!0;do for(var a=!1,r=Ds;r!==null;){if(t!==0){var c=r.pendingLanes;if(c===0)var u=0;else{var x=r.suspendedLanes,A=r.pingedLanes;u=(1<<31-Pn(42|t)+1)-1,u&=c&~(x&~A),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(a=!0,pv(r,u))}else u=be,u=na(r,r===Xe?u:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(u&3)===0||Ca(r,u)||(a=!0,pv(r,u));r=r.next}while(a);Hd=!1}}function hS(){fv()}function fv(){Fc=Fd=!1;var t=0;Ka!==0&&TS()&&(t=Ka);for(var n=q(),a=null,r=Ds;r!==null;){var c=r.next,u=dv(r,n);u===0?(r.next=null,a===null?Ds=c:a.next=c,c===null&&(Us=a)):(a=r,(t!==0||(u&3)!==0)&&(Fc=!0)),r=c}tn!==0&&tn!==5||Zo(t),Ka!==0&&(Ka=0)}function dv(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,c=t.expirationTimes,u=t.pendingLanes&-62914561;0<u;){var x=31-Pn(u),A=1<<x,z=c[x];z===-1?((A&a)===0||(A&r)!==0)&&(c[x]=Vu(A,n)):z<=n&&(t.expiredLanes|=A),u&=~A}if(n=Xe,a=be,a=na(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(ze===2||ze===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&ve(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Ca(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&ve(r),ut(a)){case 2:case 8:a=_t;break;case 32:a=Pt;break;case 268435456:a=ce;break;default:a=Pt}return r=hv.bind(null,t),a=Gt(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&ve(r),t.callbackPriority=2,t.callbackNode=null,2}function hv(t,n){if(tn!==0&&tn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Bc()&&t.callbackNode!==a)return null;var r=be;return r=na(t,t===Xe?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(Jg(t,r,n),dv(t,q()),t.callbackNode!=null&&t.callbackNode===a?hv.bind(null,t):null)}function pv(t,n){if(Bc())return null;Jg(t,n,!0)}function pS(){wS(function(){(Oe&6)!==0?Gt(dt,hS):fv()})}function kd(){if(Ka===0){var t=Ar;t===0&&(t=mr,mr<<=1,(mr&261888)===0&&(mr=256)),Ka=t}return Ka}function mv(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Il(t)}function mS(t,n,a,r,c){if(n==="submit"&&a&&a.stateNode===c){var u=mv((c[Lt]||null).action),x=r.submitter;x&&(n=(n=x[Lt]||null)?mv(n.formAction):x.getAttribute("formAction"),n!==null&&(u=n,x=null));var A=new Fl("action","action",null,r,c);t.push({event:A,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Ka!==0){var z=new FormData(c,x);Zf(a,{pending:!0,data:z,method:c.method,action:u},null,z)}}else typeof u=="function"&&(A.preventDefault(),z=new FormData(c,x),Zf(a,{pending:!0,data:z,method:c.method,action:u},u,z))},currentTarget:c}]})}}for(var Gd=0;Gd<hf.length;Gd++){var Vd=hf[Gd],gS=Vd.toLowerCase(),vS=Vd[0].toUpperCase()+Vd.slice(1);Ei(gS,"on"+vS)}Ei(km,"onAnimationEnd"),Ei(Gm,"onAnimationIteration"),Ei(Vm,"onAnimationStart"),Ei("dblclick","onDoubleClick"),Ei("focusin","onFocus"),Ei("focusout","onBlur"),Ei(Ay,"onTransitionRun"),Ei(wy,"onTransitionStart"),Ei(Ry,"onTransitionCancel"),Ei(jm,"onTransitionEnd"),mn("onMouseEnter",["mouseout","mouseover"]),mn("onMouseLeave",["mouseout","mouseover"]),mn("onPointerEnter",["pointerout","pointerover"]),mn("onPointerLeave",["pointerout","pointerover"]),on("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),on("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),on("onBeforeInput",["compositionend","keypress","textInput","paste"]),on("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),on("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),on("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ko="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),_S=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ko));function gv(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],c=r.event;r=r.listeners;t:{var u=void 0;if(n)for(var x=r.length-1;0<=x;x--){var A=r[x],z=A.instance,K=A.currentTarget;if(A=A.listener,z!==u&&c.isPropagationStopped())break t;u=A,c.currentTarget=K;try{u(c)}catch(lt){Gl(lt)}c.currentTarget=null,u=z}else for(x=0;x<r.length;x++){if(A=r[x],z=A.instance,K=A.currentTarget,A=A.listener,z!==u&&c.isPropagationStopped())break t;u=A,c.currentTarget=K;try{u(c)}catch(lt){Gl(lt)}c.currentTarget=null,u=z}}}}function ye(t,n){var a=n[re];a===void 0&&(a=n[re]=new Set);var r=t+"__bubble";a.has(r)||(vv(n,t,2,!1),a.add(r))}function jd(t,n,a){var r=0;n&&(r|=4),vv(a,t,r,n)}var Hc="_reactListening"+Math.random().toString(36).slice(2);function Xd(t){if(!t[Hc]){t[Hc]=!0,Na.forEach(function(a){a!=="selectionchange"&&(_S.has(a)||jd(a,!1,t),jd(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Hc]||(n[Hc]=!0,jd("selectionchange",!1,n))}}function vv(t,n,a,r){switch(s_(n)){case 2:var c=uM;break;case 8:c=fM;break;default:c=fh}a=c.bind(null,n,a,t),c=void 0,!Ju||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),r?c!==void 0?t.addEventListener(n,a,{capture:!0,passive:c}):t.addEventListener(n,a,!0):c!==void 0?t.addEventListener(n,a,{passive:c}):t.addEventListener(n,a,!1)}function qd(t,n,a,r,c){var u=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var x=r.tag;if(x===3||x===4){var A=r.stateNode.containerInfo;if(A===c)break;if(x===4)for(x=r.return;x!==null;){var z=x.tag;if((z===3||z===4)&&x.stateNode.containerInfo===c)return;x=x.return}for(;A!==null;){if(x=Yt(A),x===null)return;if(z=x.tag,z===5||z===6||z===26||z===27){r=u=x;continue t}A=A.parentNode}}r=r.return}vm(function(){var K=u,lt=Ku(a),pt=[];t:{var W=Xm.get(t);if(W!==void 0){var it=Fl,Dt=t;switch(t){case"keypress":if(zl(a)===0)break t;case"keydown":case"keyup":it=ny;break;case"focusin":Dt="focus",it=nf;break;case"focusout":Dt="blur",it=nf;break;case"beforeblur":case"afterblur":it=nf;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":it=ym;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":it=j1;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":it=oy;break;case km:case Gm:case Vm:it=W1;break;case jm:it=cy;break;case"scroll":case"scrollend":it=G1;break;case"wheel":it=fy;break;case"copy":case"cut":case"paste":it=Z1;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":it=Mm;break;case"submit":it=ry;break;case"toggle":case"beforetoggle":it=hy}var Xt=(n&4)!==0,de=!Xt&&(t==="scroll"||t==="scrollend"),Z=Xt?W!==null?W+"Capture":null:W;Xt=[];for(var j=K,nt;j!==null;){var ht=j;if(nt=ht.stateNode,ht=ht.tag,ht!==5&&ht!==26&&ht!==27||nt===null||Z===null||(ht=_o(j,Z),ht!=null&&Xt.push(Qo(j,ht,nt))),de)break;j=j.return}0<Xt.length&&(W=new it(W,Dt,null,a,lt),pt.push({event:W,listeners:Xt}))}}if((n&7)===0){t:{if(it=t==="mouseover"||t==="pointerover",W=t==="mouseout"||t==="pointerout",it&&a!==Zu&&(Dt=a.relatedTarget||a.fromElement)&&(Yt(Dt)||Dt[$t]))break t;(W||it)&&(Dt=lt.window===lt?lt:(it=lt.ownerDocument)?it.defaultView||it.parentWindow:window,W?(it=a.relatedTarget||a.toElement,W=K,it=it?Yt(it):null,it!==null&&(de=f(it),Xt=it.tag,it!==de||Xt!==5&&Xt!==27&&Xt!==6)&&(it=null)):(W=null,it=K),W!==it&&(Xt=ym,ht="onMouseLeave",Z="onMouseEnter",j="mouse",(t==="pointerout"||t==="pointerover")&&(Xt=Mm,ht="onPointerLeave",Z="onPointerEnter",j="pointer"),de=W==null?Dt:Me(W),nt=it==null?Dt:Me(it),Dt=new Xt(ht,j+"leave",W,a,lt),Dt.target=de,Dt.relatedTarget=nt,ht=null,Yt(lt)===K&&(Xt=new Xt(Z,j+"enter",it,a,lt),Xt.target=nt,Xt.relatedTarget=de,ht=Xt),de=ht,Xt=W&&it?F(W,it,xS):null,W!==null&&_v(pt,Dt,W,Xt,!1),it!==null&&de!==null&&_v(pt,de,it,Xt,!0)))}t:{if(W=K?Me(K):window,it=W.nodeName&&W.nodeName.toLowerCase(),it==="select"||it==="input"&&W.type==="file")var kt=Nm;else if(Rm(W))if(Dm)kt=by;else{kt=Sy;var Ee=yy}else it=W.nodeName,!it||it.toLowerCase()!=="input"||W.type!=="checkbox"&&W.type!=="radio"?K&&Yu(K.elementType)&&(kt=Nm):kt=My;if(kt&&(kt=kt(t,K))){Cm(pt,kt,a,lt);break t}Ee&&Ee(t,W,K)}switch(Ee=K?Me(K):window,t){case"focusin":(Rm(Ee)||Ee.contentEditable==="true")&&(ss=Ee,uf=K,Ao=null);break;case"focusout":Ao=uf=ss=null;break;case"mousedown":ff=!0;break;case"contextmenu":case"mouseup":case"dragend":ff=!1,Fm(pt,a,lt);break;case"selectionchange":if(Ty)break;case"keydown":case"keyup":Fm(pt,a,lt)}var Kt;if(rf)t:{switch(t){case"compositionstart":var ie="onCompositionStart";break t;case"compositionend":ie="onCompositionEnd";break t;case"compositionupdate":ie="onCompositionUpdate";break t}ie=void 0}else rs?Am(t,a)&&(ie="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ie="onCompositionStart");ie&&(bm&&a.locale!=="ko"&&(rs||ie!=="onCompositionStart"?ie==="onCompositionEnd"&&rs&&(Kt=_m()):(Da=lt,$u="value"in Da?Da.value:Da.textContent,rs=!0)),Ee=kc(K,ie),0<Ee.length&&(ie=new Sm(ie,t,null,a,lt),pt.push({event:ie,listeners:Ee}),Kt?ie.data=Kt:(Kt=wm(a),Kt!==null&&(ie.data=Kt)))),(Kt=my?gy(t,a):vy(t,a))&&(ie=kc(K,"onBeforeInput"),0<ie.length&&(Ee=new Sm("onBeforeInput","beforeinput",null,a,lt),pt.push({event:Ee,listeners:ie}),Ee.data=Kt)),mS(pt,t,K,a,lt)}gv(pt,n)})}function Qo(t,n,a){return{instance:t,listener:n,currentTarget:a}}function kc(t,n){for(var a=n+"Capture",r=[];t!==null;){var c=t,u=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||u===null||(c=_o(t,a),c!=null&&r.unshift(Qo(t,c,u)),c=_o(t,n),c!=null&&r.push(Qo(t,c,u))),t.tag===3)return r;t=t.return}return[]}function xS(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function _v(t,n,a,r,c){for(var u=n._reactName,x=[];a!==null&&a!==r;){var A=a,z=A.alternate,K=A.stateNode;if(A=A.tag,z!==null&&z===r)break;A!==5&&A!==26&&A!==27||K===null||(z=K,c?(K=_o(a,u),K!=null&&x.unshift(Qo(a,K,z))):c||(K=_o(a,u),K!=null&&x.push(Qo(a,K,z)))),a=a.return}x.length!==0&&t.push({event:n,listeners:x})}var yS=/\r\n?/g,SS=/\u0000|\uFFFD/g;function xv(t){return(typeof t=="string"?t:""+t).replace(yS,`
`).replace(SS,"")}function yv(t,n){return n=xv(n),xv(t)===n}function Fe(t,n,a,r,c,u){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||ns(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&ns(t,""+r);else return;break;case"className":Ol(t,"class",r);break;case"tabIndex":Ol(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Ol(t,a,r);break;case"style":mm(t,r,u);return;case"data":if(n!=="object"){Ol(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Il(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(a==="formAction"?(n!=="input"&&Fe(t,n,"name",c.name,c,null),Fe(t,n,"formEncType",c.formEncType,c,null),Fe(t,n,"formMethod",c.formMethod,c,null),Fe(t,n,"formTarget",c.formTarget,c,null)):(Fe(t,n,"encType",c.encType,c,null),Fe(t,n,"method",c.method,c,null),Fe(t,n,"target",c.target,c,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Il(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=Bi);return;case"onScroll":r!=null&&ye("scroll",t);return;case"onScrollEnd":r!=null&&ye("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));(u!=null?u.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=Il(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":ye("beforetoggle",t),ye("toggle",t),Ll(t,"popover",r);break;case"xlinkActuate":aa(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":aa(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":aa(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":aa(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":aa(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":aa(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":aa(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":aa(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":aa(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":Ll(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=H1.get(a)||a,Ll(t,a,r);else return}De=!0}function Wd(t,n,a,r,c,u){switch(a){case"style":mm(t,r,u);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));(u!=null?u.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")ns(t,r);else if(typeof r=="number"||typeof r=="bigint")ns(t,""+r);else return;break;case"onScroll":r!=null&&ye("scroll",t);return;case"onScrollEnd":r!=null&&ye("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Bi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!je.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),u=a.slice(2,c?a.length-7:void 0),n=t[Lt]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(u,n,c),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(u,r,c);break t}De=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):Ll(t,a,r)}return}De=!0}function Ln(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ye("error",t),ye("load",t);var r=!1,c=!1,u;for(u in a)if(a.hasOwnProperty(u)){var x=a[u];if(x!=null)switch(u){case"src":r=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Fe(t,n,u,x,a,null)}}c&&Fe(t,n,"srcSet",a.srcSet,a,null),r&&Fe(t,n,"src",a.src,a,null);return;case"input":ye("invalid",t);var A=u=x=c=null,z=null,K=null;for(r in a)if(a.hasOwnProperty(r)){var lt=a[r];if(lt!=null)switch(r){case"name":c=lt;break;case"type":x=lt;break;case"checked":z=lt;break;case"defaultChecked":K=lt;break;case"value":u=lt;break;case"defaultValue":A=lt;break;case"children":case"dangerouslySetInnerHTML":if(lt!=null)throw Error(s(137,n));break;default:Fe(t,n,r,lt,a,null)}}fm(t,u,A,z,K,x,c,!1);return;case"select":ye("invalid",t),r=x=u=null;for(c in a)if(a.hasOwnProperty(c)&&(A=a[c],A!=null))switch(c){case"value":u=A;break;case"defaultValue":x=A;break;case"multiple":r=A;default:Fe(t,n,c,A,a,null)}n=u,a=x,t.multiple=!!r,n!=null?es(t,!!r,n,!1):a!=null&&es(t,!!r,a,!0);return;case"textarea":ye("invalid",t),u=c=r=null;for(x in a)if(a.hasOwnProperty(x)&&(A=a[x],A!=null))switch(x){case"value":r=A;break;case"defaultValue":c=A;break;case"children":u=A;break;case"dangerouslySetInnerHTML":if(A!=null)throw Error(s(91));break;default:Fe(t,n,x,A,a,null)}hm(t,r,c,u);return;case"option":for(z in a)if(a.hasOwnProperty(z)&&(r=a[z],r!=null))switch(z){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Fe(t,n,z,r,a,null)}return;case"dialog":ye("beforetoggle",t),ye("toggle",t),ye("cancel",t),ye("close",t);break;case"iframe":case"object":ye("load",t);break;case"video":case"audio":for(r=0;r<Ko.length;r++)ye(Ko[r],t);break;case"image":ye("error",t),ye("load",t);break;case"details":ye("toggle",t);break;case"embed":case"source":case"link":ye("error",t),ye("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(K in a)if(a.hasOwnProperty(K)&&(r=a[K],r!=null))switch(K){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Fe(t,n,K,r,a,null)}return;default:if(Yu(n)){for(lt in a)a.hasOwnProperty(lt)&&(r=a[lt],r!==void 0&&Wd(t,n,lt,r,a,void 0));return}}for(A in a)a.hasOwnProperty(A)&&(r=a[A],r!=null&&Fe(t,n,A,r,a,null))}var MS={};function bS(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,u=null,x=null,A=null,z=null,K=null,lt=null;for(it in a){var pt=a[it];if(a.hasOwnProperty(it)&&pt!=null)switch(it){case"checked":break;case"value":break;case"defaultValue":z=pt;default:r.hasOwnProperty(it)||Fe(t,n,it,null,r,pt)}}for(var W in r){var it=r[W];if(pt=a[W],r.hasOwnProperty(W)&&(it!=null||pt!=null))switch(W){case"type":it!==pt&&(De=!0),u=it;break;case"name":it!==pt&&(De=!0),c=it;break;case"checked":it!==pt&&(De=!0),K=it;break;case"defaultChecked":it!==pt&&(De=!0),lt=it;break;case"value":it!==pt&&(De=!0),x=it;break;case"defaultValue":it!==pt&&(De=!0),A=it;break;case"children":case"dangerouslySetInnerHTML":if(it!=null)throw Error(s(137,n));break;default:it!==pt&&Fe(t,n,W,it,r,pt)}}qu(t,x,A,z,K,lt,u,c);return;case"select":it=x=A=W=null;for(u in a)if(z=a[u],a.hasOwnProperty(u)&&z!=null)switch(u){case"value":break;case"multiple":it=z;default:r.hasOwnProperty(u)||Fe(t,n,u,null,r,z)}for(c in r)if(u=r[c],z=a[c],r.hasOwnProperty(c)&&(u!=null||z!=null))switch(c){case"value":u!==z&&(De=!0),W=u;break;case"defaultValue":u!==z&&(De=!0),A=u;break;case"multiple":u!==z&&(De=!0),x=u;default:u!==z&&Fe(t,n,c,u,r,z)}n=A,a=x,r=it,W!=null?es(t,!!a,W,!1):!!r!=!!a&&(n!=null?es(t,!!a,n,!0):es(t,!!a,a?[]:"",!1));return;case"textarea":it=W=null;for(A in a)if(c=a[A],a.hasOwnProperty(A)&&c!=null&&!r.hasOwnProperty(A))switch(A){case"value":break;case"children":break;default:Fe(t,n,A,null,r,c)}for(x in r)if(c=r[x],u=a[x],r.hasOwnProperty(x)&&(c!=null||u!=null))switch(x){case"value":c!==u&&(De=!0),W=c;break;case"defaultValue":c!==u&&(De=!0),it=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(s(91));break;default:c!==u&&Fe(t,n,x,c,r,u)}dm(t,W,it);return;case"option":for(var Dt in a)if(W=a[Dt],a.hasOwnProperty(Dt)&&W!=null&&!r.hasOwnProperty(Dt))switch(Dt){case"selected":t.selected=!1;break;default:Fe(t,n,Dt,null,r,W)}for(z in r)if(W=r[z],it=a[z],r.hasOwnProperty(z)&&W!==it&&(W!=null||it!=null))switch(z){case"selected":W!==it&&(De=!0),t.selected=W&&typeof W!="function"&&typeof W!="symbol";break;default:Fe(t,n,z,W,r,it)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Xt in a)W=a[Xt],a.hasOwnProperty(Xt)&&W!=null&&!r.hasOwnProperty(Xt)&&Fe(t,n,Xt,null,r,W);for(K in r)if(W=r[K],it=a[K],r.hasOwnProperty(K)&&W!==it&&(W!=null||it!=null))switch(K){case"children":case"dangerouslySetInnerHTML":if(W!=null)throw Error(s(137,n));break;default:Fe(t,n,K,W,r,it)}return;default:if(Yu(n)){for(var de in a)W=a[de],a.hasOwnProperty(de)&&W!==void 0&&!r.hasOwnProperty(de)&&Wd(t,n,de,void 0,r,W);for(lt in r)W=r[lt],it=a[lt],!r.hasOwnProperty(lt)||W===it||W===void 0&&it===void 0||Wd(t,n,lt,W,r,it);return}}for(var Z in a)W=a[Z],a.hasOwnProperty(Z)&&W!=null&&!r.hasOwnProperty(Z)&&Fe(t,n,Z,null,r,W);for(pt in r)W=r[pt],it=a[pt],!r.hasOwnProperty(pt)||W===it||W==null&&it==null||Fe(t,n,pt,W,r,it)}function Sv(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function ES(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var c=a[r],u=c.transferSize,x=c.initiatorType,A=c.duration;if(u&&A&&Sv(x)){for(x=0,A=c.responseEnd,r+=1;r<a.length;r++){var z=a[r],K=z.startTime;if(K>A)break;var lt=z.transferSize,pt=z.initiatorType;lt&&Sv(pt)&&(z=z.responseEnd,x+=lt*(z<A?1:(A-K)/(z-K)))}if(--r,n+=8*(u+x)/(c.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Yd=null,Zd=null;function Jo(t){return t.nodeType===9?t:t.ownerDocument}function Mv(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function bv(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Ev(t,n,a,r){return a=Jo(a).createElement(t),a[At]=r,a[Lt]=n,Ln(a,t,n),Ke(a),a}function Kd(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Qd=null;function TS(){var t=window.event;return t&&t.type==="popstate"?t===Qd?!1:(Qd=t,!0):(Qd=null,!1)}var Jd=typeof setTimeout=="function"?setTimeout:void 0,AS=typeof clearTimeout=="function"?clearTimeout:void 0,Tv=typeof Promise=="function"?Promise:void 0,Av=typeof requestAnimationFrame=="function"?requestAnimationFrame:Jd,wS=typeof queueMicrotask=="function"?queueMicrotask:typeof Tv<"u"?function(t){return Tv.resolve(null).then(t).catch(RS)}:Jd;function RS(t){setTimeout(function(){throw t})}function Qa(t){return t==="head"}function wv(t,n){var a=n,r=0;do{var c=a.nextSibling;if(t.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(c),Fs(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")sh(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,sh(a);for(var u=a.firstChild;u;){var x=u.nextSibling,A=u.nodeName;u[qe]||A==="SCRIPT"||A==="STYLE"||A==="LINK"&&u.rel.toLowerCase()==="stylesheet"||a.removeChild(u),u=x}}else a==="body"&&sh(t.ownerDocument.body);a=c}while(a);Fs(n)}function Rv(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function Cv(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var c=r=0;c<n.length;c++){var u=n[c];0<u.width&&0<u.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function Nv(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function CS(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function $d(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return CS(n,a,t)}function NS(t){return t.documentElement.clientHeight}function DS(t){this.addEventListener("load",t),this.addEventListener("error",t)}function US(t,n,a,r,c,u,x,A,z){var K=n.nodeType===9?n:n.ownerDocument;try{var lt=K.startViewTransition({update:function(){var W=K.defaultView,it=W.navigation&&W.navigation.transition,Dt=K.fonts.status;r();var Xt=[];if(Dt==="loaded"&&(NS(K),K.fonts.status==="loading"&&Xt.push(K.fonts.ready)),Dt=Xt.length,t!==null)for(var de=t.suspenseyImages,Z=0,j=0;j<de.length;j++){var nt=de[j];if(!nt.complete){var ht=nt.getBoundingClientRect();if(0<ht.bottom&&0<ht.right&&ht.top<W.innerHeight&&ht.left<W.innerWidth){if(Z+=Qv(nt),Z>jc){Xt.length=Dt;break}nt=new Promise(DS.bind(nt)),Xt.push(nt)}}}if(0<Xt.length)return W=Promise.race([Promise.all(Xt),new Promise(function(kt){return setTimeout(kt,500)})]).then(c,c),(it?Promise.allSettled([it.finished,W]):W).then(u,u);if(c(),it)return it.finished.then(u,u);u()},types:a});K.__reactViewTransition=lt;var pt=[];return lt.ready.then(function(){for(var W=K.documentElement.getAnimations({subtree:!0}),it=0;it<W.length;it++){var Dt=W[it],Xt=Dt.effect,de=Xt.pseudoElement;if(de!=null&&de.startsWith("::view-transition")){pt.push(Dt),Dt=Xt.getKeyframes();for(var Z=de=void 0,j=!0,nt=0;nt<Dt.length;nt++){var ht=Dt[nt],kt=ht.width;if(de===void 0)de=kt;else if(de!==kt){j=!1;break}if(kt=ht.height,Z===void 0)Z=kt;else if(Z!==kt){j=!1;break}delete ht.width,delete ht.height,ht.transform==="none"&&delete ht.transform}j&&de!==void 0&&Z!==void 0&&(Xt.setKeyframes(Dt),j=getComputedStyle(Xt.target,Xt.pseudoElement),j.width!==de||j.height!==Z)&&(j=Dt[0],j.width=de,j.height=Z,j=Dt[Dt.length-1],j.width=de,j.height=Z,Xt.setKeyframes(Dt))}}x()},function(W){K.__reactViewTransition===lt&&(K.__reactViewTransition=null);try{if(typeof W=="object"&&W!==null)switch(W.name){case"InvalidStateError":(W.message==="View transition was skipped because document visibility state is hidden."||W.message==="Skipping view transition because document visibility state has become hidden."||W.message==="Skipping view transition because viewport size changed."||W.message==="Transition was aborted because of invalid state")&&(W=null)}W!==null&&z(W)}finally{r(),c(),x()}}),lt.finished.finally(function(){for(var W=0;W<pt.length;W++)pt[W].cancel();K.__reactViewTransition===lt&&(K.__reactViewTransition=null),A()}),lt}catch{return r(),c(),x(),null}}function zr(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}zr.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:P({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},zr.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],c=0;c<a.length;c++){var u=a[c].effect;u!==null&&u.target===t&&u.pseudoElement===n&&r.push(a[c])}return r},zr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Dv(t){return{name:t,group:new zr("group",t),imagePair:new zr("image-pair",t),old:new zr("old",t),new:new zr("new",t)}}function li(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}li.prototype.addEventListener=function(t,n,a){var r=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var u=this._eventListeners;if(Lv(u,t,n,a)===-1){var x=this,A=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(A=function(z){x.removeEventListener(t,n,a),typeof n=="function"?n.call(this,z):n.handleEvent(z)}),r!==null&&(c=x.removeEventListener.bind(x,t,n,a),r.addEventListener("abort",c,{once:!0}),c=r.removeEventListener.bind(r,"abort",c)),r=Ls(a),u.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:A,cleanup:c}),m(this._fragmentFiber.child,!1,LS,t,A,r)}this._eventListeners=u}};function LS(t,n,a,r){return y(t).addEventListener(n,a,r),!1}li.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=Lv(r,t,n,a),n!==-1)){var c=r[n];a=c.attachedListener;var u=c.cleanup;c=Ls(c.optionsOrUseCapture),m(this._fragmentFiber.child,!1,OS,t,a,c),r.splice(n,1),u!==null&&u()}};function OS(t,n,a,r){return y(t).removeEventListener(n,a,r),!1}function Ls(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function Uv(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function Lv(t,n,a,r){if(t.length===0)return-1;r=Uv(r);for(var c=0;c<t.length;c++){var u=t[c];if(u.type===n&&u.listener===a&&Uv(u.optionsOrUseCapture)===r)return c}return-1}li.prototype.dispatchEvent=function(t){var n=_(this._fragmentFiber);if(n===null)return!0;n=y(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var u=a[c];r.addEventListener(u.type,u.attachedListener,Ls(u.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(c=0;c<a.length;c++)u=a[c],r.removeEventListener(u.type,u.attachedListener,Ls(u.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},li.prototype.focus=function(t){m(this._fragmentFiber.child,!0,Ov,t,void 0,void 0)};function Ov(t,n){return t.tag===6?!1:(t=y(t),qS(t,n))}li.prototype.focusLast=function(t){var n=[];m(this._fragmentFiber.child,!0,th,n,void 0,void 0);for(var a=n.length-1;0<=a&&!Ov(n[a],t);a--);};function th(t,n){return n.push(t),!1}li.prototype.blur=function(){var t=_(this._fragmentFiber);t!==null&&(t=y(t),t=Jo(t).activeElement,t!==null&&m(this._fragmentFiber.child,!1,IS,t,void 0,void 0))};function IS(t,n){return t.tag===6?!1:(t=y(t),t===n||t.contains(n)?(n.blur(),!0):!1)}li.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),m(this._fragmentFiber.child,!1,PS,t,void 0,void 0)};function PS(t,n){return t.tag===6||(t=y(t),n.observe(t)),!1}li.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),m(this._fragmentFiber.child,!1,zS,t,void 0,void 0);for(var a=n=0;a<Ci.length;a++){var r=Ci[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Ci[n++]=r}Ci.length=n}};function zS(t,n){return t.tag===6||(t=y(t),n.unobserve(t)),!1}var Ci=[],eh=!1;function BS(t,n,a){Ci.push({fragmentInstance:t,observer:n,instance:a}),eh||(eh=!0,WS(function(){eh=!1;var r=Ci;Ci=[];for(var c=0;c<r.length;c++){var u=r[c];u.observer.unobserve(u.instance)}}))}li.prototype.getClientRects=function(){var t=[];return m(this._fragmentFiber.child,!1,FS,t,void 0,void 0),t};function FS(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=y(t),n.push.apply(n,t.getClientRects());return!1}li.prototype.getRootNode=function(t){var n=_(this._fragmentFiber);return n===null?this:y(n).getRootNode(t)},li.prototype.compareDocumentPosition=function(t){var n=_(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];m(this._fragmentFiber.child,!1,th,a,void 0,void 0);var r=y(n);if(a.length===0){if(a=r,M(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=r=a.compareDocumentPosition(t);return a===t?c=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=b(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(t=y(a).compareDocumentPosition(t),c=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=y(a[0]),c=y(a[a.length-1]);var u=M(this._fragmentFiber)?n.parentElement:r;if(u==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=u.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,u=u.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var x=n.compareDocumentPosition(t),A=c.compareDocumentPosition(t),z=x&Node.DOCUMENT_POSITION_CONTAINED_BY||A&Node.DOCUMENT_POSITION_CONTAINED_BY;return A=r&&u&&x&Node.DOCUMENT_POSITION_FOLLOWING&&A&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||u&&c===t||z||A?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!u&&c===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:x,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||HS(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function HS(t,n,a,r,c){var u=Yt(c);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!u)t:{for(;u!==null;){if(u.tag===7&&(u===n||u.alternate===n)){a=!0;break t}u=u.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(u===null)return u=c.ownerDocument,c===u||c===u.documentElement||c===u.body;t:{for(u=n,n=_(n);u!==null;){if(!(u.tag!==5&&u.tag!==3&&u.tag!==27||u!==n&&u.alternate!==n)){u=!0;break t}u=u.return}u=!1}return u}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!u)&&!(n=u===a)&&(n=F(a,u,V),n===null?n=!1:(m(n,!0,O,u,a),u=S,S=null,n=u!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!u)&&!(n=u===r)&&(n=F(r,u,V),n===null?n=!1:(m(n,!0,E,u,r),u=S,U=S=null,n=u!==null)),n):!1}function Iv(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}li.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];m(this._fragmentFiber.child,!1,th,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=b(this._fragmentFiber);if(r=a?r[1]||r[0]||_(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=y(r),Iv(t,a);return}if(r=y(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var c=n[r];c.tag===6?(c=y(c),Iv(c,a)):y(c).scrollIntoView(t),r+=a?-1:1}};function kS(t,n){return t=y(t),Pv(t,n),!1}function Pv(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function zv(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];t.addEventListener(c.type,c.attachedListener,Ls(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){for(var x=0,A=0;A<Ci.length;A++){var z=Ci[A];(z.fragmentInstance!==n||z.observer!==u||z.instance!==t)&&(Ci[x++]=z)}Ci.length=x,u.observe(t)}),Pv(t,n))}function GS(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];t.removeEventListener(c.type,c.attachedListener,Ls(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){typeof u.rootMargin=="string"?BS(n,u,t):u.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function nh(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":nh(a),_e(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function VS(t,n,a,r){for(;t.nodeType===1;){var c=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[qe])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(u=t.getAttribute("rel"),u==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(u!==c.rel||t.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||t.getAttribute("title")!==(c.title==null?null:c.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(u=t.getAttribute("src"),(u!==(c.src==null?null:c.src)||t.getAttribute("type")!==(c.type==null?null:c.type)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&u&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var u=c.name==null?null:""+c.name;if(c.type==="hidden"&&t.getAttribute("name")===u)return t}else return t;if(t=xi(t.nextSibling),t===null)break}return null}function jS(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=xi(t.nextSibling),t===null))return null;return t}function Bv(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=xi(t.nextSibling),t===null))return null;return t}function ih(t){return t.data==="$?"||t.data==="$~"}function ah(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function XS(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function xi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var rh=null;function Fv(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return xi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function Hv(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function qS(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function WS(t){Av(function(){Av(function(n){return t(n)})})}function kv(t,n,a){switch(n=Jo(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function Gv(t,n,a){for(var r in a){var c=a[r];a.hasOwnProperty(r)&&c!=null&&Fe(t,n,r,null,MS,c)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Bi&&(t.onclick=null),_e(t)}function sh(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);_e(t)}var yi=new Map,Vv=new Set;function $o(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var va=Ht.d;Ht.d={f:YS,r:ZS,D:KS,C:QS,L:JS,m:$S,X:eM,S:tM,M:nM};function YS(){var t=va.f(),n=Ic();return t||n}function ZS(t){var n=Je(t);n!==null&&n.tag===5&&n.type==="form"?X0(n):va.r(t)}var Os=typeof document>"u"?null:document;function jv(t,n,a){var r=Os;if(r&&typeof n=="string"&&n){var c=di(n);c='link[rel="'+t+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),Vv.has(c)||(Vv.add(c),t={rel:t,crossOrigin:a,href:n},r.querySelector(c)===null&&(n=r.createElement("link"),Ln(n,"link",t),Ke(n),r.head.appendChild(n)))}}function KS(t){va.D(t),jv("dns-prefetch",t,null)}function QS(t,n){va.C(t,n),jv("preconnect",t,n)}function JS(t,n,a){va.L(t,n,a);var r=Os;if(r&&t&&n){var c='link[rel="preload"][as="'+di(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+di(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+di(a.imageSizes)+'"]')):c+='[href="'+di(t)+'"]';var u=c;switch(n){case"style":u=Is(t);break;case"script":u=Ps(t)}if(!(yi.has(u)||(t=P({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),yi.set(u,t),r.querySelector(c)!==null||n==="style"&&r.querySelector(tl(u))||n==="script"&&r.querySelector(el(u))))){var x=r.createElement("link");Ln(x,"link",t),n==="style"&&(x[Ve]=!0,x.onload=x.onerror=function(){zn(x)}),Ke(x),r.head.appendChild(x)}}}function $S(t,n){va.m(t,n);var a=Os;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+di(r)+'"][href="'+di(t)+'"]',u=c;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=Ps(t)}if(!yi.has(u)&&(t=P({rel:"modulepreload",href:t},n),yi.set(u,t),a.querySelector(c)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(el(u)))return}r=a.createElement("link"),Ln(r,"link",t),Ke(r),a.head.appendChild(r)}}}function tM(t,n,a){va.S(t,n,a);var r=Os;if(r&&t){var c=Mn(r).hoistableStyles,u=Is(t);n=n||"default";var x=c.get(u);if(!x){var A={loading:0,preload:null};if(x=r.querySelector(tl(u)))A.loading=5;else{t=P({rel:"stylesheet",href:t,"data-precedence":n},a),(a=yi.get(u))&&oh(t,a);var z=x=r.createElement("link");Ke(z),Ln(z,"link",t),z._p=new Promise(function(K,lt){z.onload=K,z.onerror=lt}),z.addEventListener("load",function(){A.loading|=1}),z.addEventListener("error",function(){A.loading|=2}),A.loading|=4,Gc(x,n,r)}x={type:"stylesheet",instance:x,count:1,state:A},c.set(u,x)}}}function eM(t,n){va.X(t,n);var a=Os;if(a&&t){var r=Mn(a).hoistableScripts,c=Ps(t),u=r.get(c);u||(u=a.querySelector(el(c)),u||(t=P({src:t,async:!0},n),(n=yi.get(c))&&lh(t,n),u=a.createElement("script"),Ke(u),Ln(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},r.set(c,u))}}function nM(t,n){va.M(t,n);var a=Os;if(a&&t){var r=Mn(a).hoistableScripts,c=Ps(t),u=r.get(c);u||(u=a.querySelector(el(c)),u||(t=P({src:t,async:!0,type:"module"},n),(n=yi.get(c))&&lh(t,n),u=a.createElement("script"),Ke(u),Ln(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},r.set(c,u))}}function Xv(t,n,a,r){var c=(c=I.current)?$o(c):null;if(!c)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Is(a.href),n=Mn(c).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Is(a.href);var u=Mn(c).hoistableStyles,x=u.get(t);if(x||(c=c.ownerDocument||c,x={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(t,x),(u=c.querySelector(tl(t)))?u._p||(x.instance=u,x.state.loading=5):(u=yi.get(t),u||(u={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},yi.set(t,u)),iM(c,t,u,x.state))),n&&r===null)throw Error(s(528,""));return x}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Ps(a),n=Mn(c).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Is(t){return'href="'+di(t)+'"'}function tl(t){return'link[rel="stylesheet"]['+t+"]"}function qv(t){return P({},t,{"data-precedence":t.precedence,precedence:null})}function iM(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Ve]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[Ve]=!0,n.onload=n.onerror=zn.bind(null,n),Ln(n,"link",a),Ke(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Ps(t){return'[src="'+di(t)+'"]'}function el(t){return"script[async]"+t}function Wv(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+di(a.href)+'"]');if(r)return n.instance=r,Ke(r),r;var c=P({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Ke(r),Ln(r,"style",c),Gc(r,a.precedence,t),n.instance=r;case"stylesheet":c=Is(a.href);var u=t.querySelector(tl(c));if(u)return n.state.loading|=4,n.instance=u,Ke(u),u;r=qv(a),(c=yi.get(c))&&oh(r,c),u=(t.ownerDocument||t).createElement("link"),Ke(u);var x=u;return x._p=new Promise(function(A,z){x.onload=A,x.onerror=z}),Ln(u,"link",r),n.state.loading|=4,Gc(u,a.precedence,t),n.instance=u;case"script":return u=Ps(a.src),(c=t.querySelector(el(u)))?(n.instance=c,Ke(c),c):(r=a,(c=yi.get(u))&&(r=P({},a),lh(r,c)),t=t.ownerDocument||t,c=t.createElement("script"),Ke(c),Ln(c,"link",r),t.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Gc(r,a.precedence,t));return n.instance}function Gc(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=r.length?r[r.length-1]:null,u=c,x=0;x<r.length;x++){var A=r[x];if(A.dataset.precedence===n)u=A;else if(u!==c)break}u?u.parentNode.insertBefore(t,u.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function oh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function lh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Vc=null;function Yv(t,n,a){if(Vc===null){var r=new Map,c=Vc=new Map;c.set(a,r)}else c=Vc,r=c.get(a),r||(r=new Map,c.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),c=0;c<a.length;c++){var u=a[c];if(!(u[qe]||u[At]||t==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var x=u.getAttribute(n)||"";x=t+x;var A=r.get(x);A?A.push(u):r.set(x,[u])}}return r}function ch(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function aM(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Zv(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Kv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function Qv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Jv(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=Qv(n),t.suspenseyImages.push(n)),t=oM.bind(t),n.decode().then(t,t))}function rM(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=Is(r.href),u=n.querySelector(tl(c));if(u){n=u._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=nl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=u,Ke(u);return}u=n.ownerDocument||n,r=qv(r),(c=yi.get(c))&&oh(r,c),u=u.createElement("link"),Ke(u);var x=u;x._p=new Promise(function(A,z){x.onload=A,x.onerror=z}),Ln(u,"link",r),a.instance=u}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=nl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var jc=0;function sM(t,n){return t.stylesheets&&t.count===0&&qc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&qc(t,t.stylesheets),t.unsuspend){var u=t.unsuspend;t.unsuspend=null,u()}},6e4+n);0<t.imgBytes&&jc===0&&(jc=62500*ES());var c=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&qc(t,t.stylesheets),t.unsuspend)){var u=t.unsuspend;t.unsuspend=null,u()}},(t.imgBytes>jc?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(c)}}:null}function $v(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)qc(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function nl(){this.count--,$v(this)}function oM(){this.imgCount--,$v(this)}var Xc=null;function qc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Xc=new Map,n.forEach(lM,t),Xc=null,nl.call(t))}function lM(t,n){if(!(n.state.loading&4)){var a=Xc.get(t);if(a)var r=a.get(null);else{a=new Map,Xc.set(t,a);for(var c=t.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<c.length;u++){var x=c[u];(x.nodeName==="LINK"||x.getAttribute("media")!=="not all")&&(a.set(x.dataset.precedence,x),r=x)}r&&a.set(null,r)}c=n.instance,x=c.getAttribute("data-precedence"),u=a.get(x)||r,u===r&&a.set(null,c),a.set(x,c),this.count++,r=nl.bind(this),c.addEventListener("load",r),c.addEventListener("error",r),u?u.parentNode.insertBefore(c,u.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(c,t.firstChild)),n.state.loading|=4}}var zs={$$typeof:st,Provider:null,Consumer:null,_currentValue:oe,_currentValue2:oe,_threadCount:0};function cM(t,n,a,r,c,u,x,A,z){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=vo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=vo(0),this.hiddenUpdates=vo(null),this.identifierPrefix=r,this.onUncaughtError=c,this.onCaughtError=u,this.onRecoverableError=x,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=z,this.transitionTypes=null,this.incompleteTransitions=new Map}function t_(t,n,a,r,c,u,x,A,z,K,lt,pt){return t=new cM(t,n,a,x,z,K,lt,pt,A),n=1,u===!0&&(n|=24),u=Wn(3,null,null,n),t.current=u,u.stateNode=t,n=Ef(),n.refCount++,t.pooledCache=n,n.refCount++,u.memoizedState={element:r,isDehydrated:a,cache:n},Rf(u),t}function e_(t){return t?(t=cs,t):cs}function n_(t,n,a,r,c,u){c=e_(c),r.context===null?r.context=c:r.pendingContext=c,r=Fa(n),r.payload={element:a},u=u===void 0?null:u,u!==null&&(r.callback=u),a=Ha(t,r,n),a!==null&&(Qn(a,t,n),Lo(a,t,n))}function i_(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function uh(t,n){i_(t,n),(t=t.alternate)&&i_(t,n)}function a_(t){if(t.tag===13||t.tag===31){var n=yr(t,67108864);n!==null&&Qn(n,t,67108864),uh(t,67108864)}}function r_(t){if(t.tag===13||t.tag===31){var n=oi();n=ct(n);var a=yr(t,n);a!==null&&Qn(a,t,n),uh(t,n)}}var Bs=!0;function uM(t,n,a,r){var c=Rt.T;Rt.T=null;var u=Ht.p;try{Ht.p=2,fh(t,n,a,r)}finally{Ht.p=u,Rt.T=c}}function fM(t,n,a,r){var c=Rt.T;Rt.T=null;var u=Ht.p;try{Ht.p=8,fh(t,n,a,r)}finally{Ht.p=u,Rt.T=c}}function fh(t,n,a,r){if(Bs){var c=dh(r);if(c===null)qd(t,n,r,Wc,a),o_(t,r);else if(hM(c,t,n,a,r))r.stopPropagation();else if(o_(t,r),n&4&&-1<dM.indexOf(t)){for(;c!==null;){var u=Je(c);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var x=zi(u.pendingLanes);if(x!==0){var A=u;for(A.pendingLanes|=2,A.entangledLanes|=2;x;){var z=1<<31-Pn(x);A.entanglements[1]|=z,x&=~z}Yi(u),(Oe&6)===0&&(Uc=q()+500,Zo(0))}}break;case 31:case 13:A=yr(u,2),A!==null&&Qn(A,u,2),Ic(),uh(u,2)}if(u=dh(r),u===null&&qd(t,n,r,Wc,a),u===c)break;c=u}c!==null&&r.stopPropagation()}else qd(t,n,r,null,a)}}function dh(t){return t=Ku(t),hh(t)}var Wc=null;function hh(t){if(Wc=null,t=Yt(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=d(n),t!==null)return t;t=null}else if(a===31){if(t=h(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Wc=t,null}function s_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(zt()){case dt:return 2;case _t:return 8;case Pt:case Bt:return 32;case ce:return 268435456;default:return 32}default:return 32}}var ph=!1,Ja=null,$a=null,tr=null,il=new Map,al=new Map,er=[],dM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function o_(t,n){switch(t){case"focusin":case"focusout":Ja=null;break;case"dragenter":case"dragleave":$a=null;break;case"mouseover":case"mouseout":tr=null;break;case"pointerover":case"pointerout":il.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":al.delete(n.pointerId)}}function rl(t,n,a,r,c,u){return t===null||t.nativeEvent!==u?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:u,targetContainers:[c]},n!==null&&(n=Je(n),n!==null&&a_(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function hM(t,n,a,r,c){switch(n){case"focusin":return Ja=rl(Ja,t,n,a,r,c),!0;case"dragenter":return $a=rl($a,t,n,a,r,c),!0;case"mouseover":return tr=rl(tr,t,n,a,r,c),!0;case"pointerover":var u=c.pointerId;return il.set(u,rl(il.get(u)||null,t,n,a,r,c)),!0;case"gotpointercapture":return u=c.pointerId,al.set(u,rl(al.get(u)||null,t,n,a,r,c)),!0}return!1}function l_(t){var n=Yt(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){t.blockedOn=n,Et(t.priority,function(){r_(a)});return}}else if(n===31){if(n=h(a),n!==null){t.blockedOn=n,Et(t.priority,function(){r_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Yc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=dh(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);Zu=r,a.target.dispatchEvent(r),Zu=null}else return n=Je(a),n!==null&&a_(n),t.blockedOn=a,!1;n.shift()}return!0}function c_(t,n,a){Yc(t)&&a.delete(n)}function pM(){ph=!1,Ja!==null&&Yc(Ja)&&(Ja=null),$a!==null&&Yc($a)&&($a=null),tr!==null&&Yc(tr)&&(tr=null),il.forEach(c_),al.forEach(c_)}function Zc(t,n){t.blockedOn===n&&(t.blockedOn=null,ph||(ph=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,pM)))}var Kc=null;function u_(t){Kc!==t&&(Kc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Kc===t&&(Kc=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],c=t[n+2];if(typeof r!="function"){if(hh(r||a)===null)continue;break}var u=Je(a);u!==null&&(t.splice(n,3),n-=3,Zf(u,{pending:!0,data:c,method:a.method,action:r},r,c))}}))}function Fs(t){function n(z){return Zc(z,t)}Ja!==null&&Zc(Ja,t),$a!==null&&Zc($a,t),tr!==null&&Zc(tr,t),il.forEach(n),al.forEach(n);for(var a=0;a<er.length;a++){var r=er[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<er.length&&(a=er[0],a.blockedOn===null);)l_(a),a.blockedOn===null&&er.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var c=a[r],u=a[r+1],x=c[Lt]||null;if(typeof u=="function")x||u_(a);else if(x){var A=null;if(u&&u.hasAttribute("formAction")){if(c=u,x=u[Lt]||null)A=x.formAction;else if(hh(c)!==null)continue}else A=x.action;typeof A=="function"?a[r+1]=A:(a.splice(r,3),r-=3),u_(a)}}}function f_(){function t(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(x){return c=x})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,c=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function mh(t){this._internalRoot=t}Qc.prototype.render=mh.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=oi();n_(a,r,t,n,null,null)},Qc.prototype.unmount=mh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;n_(t.current,2,null,t,null,null),Ic(),n[$t]=null}};function Qc(t){this._internalRoot=t}Qc.prototype.unstable_scheduleHydration=function(t){if(t){var n=tt();t={blockedOn:null,target:t,priority:n};for(var a=0;a<er.length&&n!==0&&n<er[a].priority;a++);er.splice(a,0,t),a===0&&l_(t)}};var d_=e.version;if(d_!=="19.3.1")throw Error(s(527,d_,"19.3.1"));Ht.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=g(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var mM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Rt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Jc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jc.isDisabled&&Jc.supportsFiber)try{Ae=Jc.inject(mM),Ze=Jc}catch{}}return ol.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",c=eg,u=ng,x=ig;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(u=n.onCaughtError),n.onRecoverableError!==void 0&&(x=n.onRecoverableError)),n=t_(t,1,!1,null,null,a,r,null,c,u,x,f_),t[$t]=n.current,Xd(t),new mh(n)},ol.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,c="",u=eg,x=ng,A=ig,z=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(u=a.onUncaughtError),a.onCaughtError!==void 0&&(x=a.onCaughtError),a.onRecoverableError!==void 0&&(A=a.onRecoverableError),a.formState!==void 0&&(z=a.formState)),n=t_(t,1,!0,n,a??null,r,c,z,u,x,A,f_),n.context=e_(null),a=n.current,r=oi(),r=ct(r),c=Fa(r),c.callback=null,Ha(a,c,r),a=r,n.current.lanes=a,vr(n,a),Yi(n),t[$t]=n.current,Xd(t),new Qc(n)},ol.version="19.3.1",ol}var M_;function TM(){if(M_)return _h.exports;M_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),_h.exports=EM(),_h.exports}var AM=TM();/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wM=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),RM=o=>o.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,i,s)=>s?s.toUpperCase():i.toLowerCase()),b_=o=>{const e=RM(o);return e.charAt(0).toUpperCase()+e.slice(1)},zx=(...o)=>o.filter((e,i,s)=>!!e&&e.trim()!==""&&s.indexOf(e)===i).join(" ").trim(),CM=o=>{for(const e in o)if(e.startsWith("aria-")||e==="role"||e==="title")return!0};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var NM={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DM=yt.forwardRef(({color:o="currentColor",size:e=24,strokeWidth:i=2,absoluteStrokeWidth:s,className:l="",children:f,iconNode:d,...h},p)=>yt.createElement("svg",{ref:p,...NM,width:e,height:e,stroke:o,strokeWidth:s?Number(i)*24/Number(e):i,className:zx("lucide",l),...!f&&!CM(h)&&{"aria-hidden":"true"},...h},[...d.map(([g,v])=>yt.createElement(g,v)),...Array.isArray(f)?f:[f]]));/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ct=(o,e)=>{const i=yt.forwardRef(({className:s,...l},f)=>yt.createElement(DM,{ref:f,iconNode:e,className:zx(`lucide-${wM(b_(o))}`,`lucide-${o}`,s),...l}));return i.displayName=b_(o),i};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const UM=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]],tp=Ct("activity",UM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LM=[["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["path",{d:"M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5Z",key:"1l2ple"}],["path",{d:"M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5Z",key:"1wam0m"}]],OM=Ct("atom",LM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IM=[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]],Cu=Ct("book-open",IM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PM=[["path",{d:"M12 8V4H8",key:"hb8ula"}],["rect",{width:"16",height:"12",x:"4",y:"8",rx:"2",key:"enze0r"}],["path",{d:"M2 14h2",key:"vft8re"}],["path",{d:"M20 14h2",key:"4cs60a"}],["path",{d:"M15 13v2",key:"1xurst"}],["path",{d:"M9 13v2",key:"rq6x2g"}]],Bx=Ct("bot",PM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zM=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]],BM=Ct("box",zM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FM=[["path",{d:"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z",key:"lc1i9w"}],["path",{d:"m7 16.5-4.74-2.85",key:"1o9zyk"}],["path",{d:"m7 16.5 5-3",key:"va8pkn"}],["path",{d:"M7 16.5v5.17",key:"jnp8gn"}],["path",{d:"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z",key:"8zsnat"}],["path",{d:"m17 16.5-5-3",key:"8arw3v"}],["path",{d:"m17 16.5 4.74-2.85",key:"8rfmw"}],["path",{d:"M17 16.5v5.17",key:"k6z78m"}],["path",{d:"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z",key:"1xygjf"}],["path",{d:"M12 8 7.26 5.15",key:"1vbdud"}],["path",{d:"m12 8 4.74-2.85",key:"3rx089"}],["path",{d:"M12 13.5V8",key:"1io7kd"}]],E_=Ct("boxes",FM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HM=[["path",{d:"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16",key:"jecpp"}],["rect",{width:"20",height:"14",x:"2",y:"6",rx:"2",key:"i6l2r4"}]],kM=Ct("briefcase",HM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GM=[["path",{d:"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z",key:"1b4qmf"}],["path",{d:"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2",key:"i71pzd"}],["path",{d:"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2",key:"10jefs"}],["path",{d:"M10 6h4",key:"1itunk"}],["path",{d:"M10 10h4",key:"tcdvrf"}],["path",{d:"M10 14h4",key:"kelpxr"}],["path",{d:"M10 18h4",key:"1ulq68"}]],VM=Ct("building-2",GM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jM=[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M16 14h.01",key:"1gbofw"}],["path",{d:"M8 18h.01",key:"lrp35t"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M16 18h.01",key:"kzsmim"}]],XM=Ct("calendar-days",jM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qM=[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2",key:"5owen"}],["circle",{cx:"7",cy:"17",r:"2",key:"u2ysq9"}],["path",{d:"M9 17h6",key:"r8uit2"}],["circle",{cx:"17",cy:"17",r:"2",key:"axvx0g"}]],WM=Ct("car",qM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YM=[["path",{d:"M12 5c.67 0 1.35.09 2 .26 1.78-2 5.03-2.84 6.42-2.26 1.4.58-.42 7-.42 7 .57 1.07 1 2.24 1 3.44C21 17.9 16.97 21 12 21s-9-3-9-7.56c0-1.25.5-2.4 1-3.44 0 0-1.89-6.42-.5-7 1.39-.58 4.72.23 6.5 2.23A9.04 9.04 0 0 1 12 5Z",key:"x6xyqk"}],["path",{d:"M8 14v.5",key:"1nzgdb"}],["path",{d:"M16 14v.5",key:"1lajdz"}],["path",{d:"M11.25 16.25h1.5L12 17l-.75-.75Z",key:"12kq1m"}]],ZM=Ct("cat",YM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KM=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16",key:"c24i48"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"17ska0"}]],QM=Ct("chart-column",KM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JM=[["path",{d:"M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z",key:"pzmjnu"}],["path",{d:"M21.21 15.89A10 10 0 1 1 8 2.83",key:"k2fpak"}]],$M=Ct("chart-pie",JM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tb=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Fx=Ct("check",tb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eb=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],nb=Ct("chevron-down",eb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ib=[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]],ab=Ct("chevron-up",ib);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rb=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],sb=Ct("circle-check",rb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ob=[["path",{d:"M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z",key:"1tn4o7"}],["path",{d:"m6.2 5.3 3.1 3.9",key:"iuk76l"}],["path",{d:"m12.4 3.4 3.1 4",key:"6hsd6n"}],["path",{d:"M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z",key:"ltgou9"}]],lb=Ct("clapperboard",ob);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cb=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]],ub=Ct("clock",cb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fb=[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]],db=Ct("code-xml",fb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hb=[["path",{d:"M10 2v2",key:"7u0qdc"}],["path",{d:"M14 2v2",key:"6buw04"}],["path",{d:"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1",key:"pwadti"}],["path",{d:"M6 2v2",key:"colzsn"}]],pb=Ct("coffee",hb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mb=[["circle",{cx:"8",cy:"8",r:"6",key:"3yglwk"}],["path",{d:"M18.09 10.37A6 6 0 1 1 10.34 18",key:"t5s6rm"}],["path",{d:"M7 6h1v4",key:"1obek4"}],["path",{d:"m16.71 13.88.7.71-2.82 2.82",key:"1rbuyh"}]],gb=Ct("coins",mb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vb=[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],_b=Ct("compass",vb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xb=[["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M17 20v2",key:"1rnc9c"}],["path",{d:"M17 2v2",key:"11trls"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M2 17h2",key:"7oei6x"}],["path",{d:"M2 7h2",key:"asdhe0"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"M20 17h2",key:"1fpfkl"}],["path",{d:"M20 7h2",key:"1o8tra"}],["path",{d:"M7 20v2",key:"4gnj0m"}],["path",{d:"M7 2v2",key:"1i4yhu"}],["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2",key:"1vbyd7"}],["rect",{x:"8",y:"8",width:"8",height:"8",rx:"1",key:"z9xiuo"}]],Hx=Ct("cpu",xb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yb=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12",key:"l9bcsi"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12",key:"13hhkx"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2",key:"10w3f3"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18",key:"15g9kq"}]],ep=Ct("crosshair",yb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sb=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]],Mb=Ct("disc",Sb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bb=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],Eb=Ct("download",bb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tb=[["path",{d:"M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z",key:"9m4mmf"}],["path",{d:"m2.5 21.5 1.4-1.4",key:"17g3f0"}],["path",{d:"m20.1 3.9 1.4-1.4",key:"1qn309"}],["path",{d:"M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z",key:"1t2c92"}],["path",{d:"m9.6 14.4 4.8-4.8",key:"6umqxw"}]],Ab=Ct("dumbbell",Tb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wb=[["path",{d:"M21.54 15H17a2 2 0 0 0-2 2v4.54",key:"1djwo0"}],["path",{d:"M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17",key:"1tzkfa"}],["path",{d:"M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05",key:"14pb5j"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],Rb=Ct("earth",wb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cb=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]],kx=Ct("external-link",Cb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nb=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M7 3v18",key:"bbkbws"}],["path",{d:"M3 7.5h4",key:"zfgn84"}],["path",{d:"M3 12h18",key:"1i2n21"}],["path",{d:"M3 16.5h4",key:"1230mu"}],["path",{d:"M17 3v18",key:"in4fa5"}],["path",{d:"M17 7.5h4",key:"myr1c1"}],["path",{d:"M17 16.5h4",key:"go4c1d"}]],T_=Ct("film",Nb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Db=[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]],Ub=Ct("flame",Db);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lb=[["line",{x1:"6",x2:"10",y1:"11",y2:"11",key:"1gktln"}],["line",{x1:"8",x2:"8",y1:"9",y2:"13",key:"qnk9ow"}],["line",{x1:"15",x2:"15.01",y1:"12",y2:"12",key:"krot7o"}],["line",{x1:"18",x2:"18.01",y1:"10",y2:"10",key:"1lcuu1"}],["path",{d:"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z",key:"mfqc10"}]],Gx=Ct("gamepad-2",Lb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ob=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]],Ib=Ct("globe",Ob);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pb=[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",key:"j76jl0"}],["path",{d:"M22 10v6",key:"1lu8f3"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5",key:"1r8lef"}]],zb=Ct("graduation-cap",Pb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bb=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M3 15h18",key:"5xshup"}],["path",{d:"M9 3v18",key:"fh3hqa"}],["path",{d:"M15 3v18",key:"14nvp0"}]],Fb=Ct("grid-3x3",Bb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hb=[["path",{d:"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",key:"c3ymky"}],["path",{d:"M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27",key:"1uw2ng"}]],kb=Ct("heart-pulse",Hb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gb=[["path",{d:"M6 16c5 0 7-8 12-8a4 4 0 0 1 0 8c-5 0-7-8-12-8a4 4 0 1 0 0 8",key:"18ogeb"}]],Vb=Ct("infinity",Gb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jb=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],Xb=Ct("layers",jb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qb=[["rect",{width:"7",height:"9",x:"3",y:"3",rx:"1",key:"10lvy0"}],["rect",{width:"7",height:"5",x:"14",y:"3",rx:"1",key:"16une8"}],["rect",{width:"7",height:"9",x:"14",y:"12",rx:"1",key:"1hutg5"}],["rect",{width:"7",height:"5",x:"3",y:"16",rx:"1",key:"ldoo1y"}]],Wb=Ct("layout-dashboard",qb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yb=[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2",key:"8i5ue5"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2",key:"1b9ql8"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12",key:"1jonct"}]],Zb=Ct("link-2",Yb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kb=[["rect",{x:"3",y:"5",width:"6",height:"6",rx:"1",key:"1defrl"}],["path",{d:"m3 17 2 2 4-4",key:"1jhpwq"}],["path",{d:"M13 6h8",key:"15sg57"}],["path",{d:"M13 12h8",key:"h98zly"}],["path",{d:"M13 18h8",key:"oe0vm4"}]],Qb=Ct("list-todo",Kb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jb=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z",key:"169xi5"}],["path",{d:"M15 5.764v15",key:"1pn4in"}],["path",{d:"M9 3.236v15",key:"1uimfh"}]],$b=Ct("map",Jb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tE=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"m21 3-7 7",key:"1l2asr"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M9 21H3v-6",key:"wtvkvv"}]],eE=Ct("maximize-2",tE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nE=[["path",{d:"M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z",key:"131961"}],["path",{d:"M19 10v2a7 7 0 0 1-14 0v-2",key:"1vc78b"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22",key:"x3vr5v"}]],iE=Ct("mic",nE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aE=[["path",{d:"m14 10 7-7",key:"oa77jy"}],["path",{d:"M20 10h-6V4",key:"mjg0md"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M4 14h6v6",key:"rmj7iw"}]],rE=Ct("minimize-2",aE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sE=[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]],oE=Ct("moon",sE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lE=[["path",{d:"M14 4.1 12 6",key:"ita8i4"}],["path",{d:"m5.1 8-2.9-.8",key:"1go3kf"}],["path",{d:"m6 12-1.9 2",key:"mnht97"}],["path",{d:"M7.2 2.2 8 5.1",key:"1cfko1"}],["path",{d:"M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z",key:"s0h3yz"}]],A_=Ct("mouse-pointer-click",lE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cE=[["rect",{x:"16",y:"16",width:"6",height:"6",rx:"1",key:"4q2zg0"}],["rect",{x:"2",y:"16",width:"6",height:"6",rx:"1",key:"8cvhb9"}],["rect",{x:"9",y:"2",width:"6",height:"6",rx:"1",key:"1egb70"}],["path",{d:"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3",key:"1jsf9p"}],["path",{d:"M12 12V8",key:"2874zd"}]],w_=Ct("network",cE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uE=[["path",{d:"M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4",key:"re6nr2"}],["path",{d:"M2 6h4",key:"aawbzj"}],["path",{d:"M2 10h4",key:"l0bgd4"}],["path",{d:"M2 14h4",key:"1gsvsf"}],["path",{d:"M2 18h4",key:"1bu2t1"}],["path",{d:"M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z",key:"pqwjuv"}]],fE=Ct("notebook-pen",uE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dE=[["path",{d:"M20.341 6.484A10 10 0 0 1 10.266 21.85",key:"1enhxb"}],["path",{d:"M3.659 17.516A10 10 0 0 1 13.74 2.152",key:"1crzgf"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}],["circle",{cx:"19",cy:"5",r:"2",key:"mhkx31"}],["circle",{cx:"5",cy:"19",r:"2",key:"v8kfzx"}]],R_=Ct("orbit",dE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hE=[["path",{d:"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z",key:"e79jfc"}],["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor",key:"1okk4w"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor",key:"f64h9f"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor",key:"qy21gx"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor",key:"fotxhn"}]],pE=Ct("palette",hE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mE=[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]],Wp=Ct("play",mE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gE=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],Vx=Ct("plus",gE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vE=[["path",{d:"M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z",key:"w46dr5"}]],_E=Ct("puzzle",vE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xE=[["path",{d:"M4.9 19.1C1 15.2 1 8.8 4.9 4.9",key:"1vaf9d"}],["path",{d:"M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5",key:"u1ii0m"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}],["path",{d:"M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5",key:"1j5fej"}],["path",{d:"M19.1 4.9C23 8.8 23 15.1 19.1 19",key:"10b0cb"}]],jx=Ct("radio",xE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yE=[["path",{d:"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z",key:"m3kijz"}],["path",{d:"m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z",key:"1fmvmk"}],["path",{d:"M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0",key:"1f8sc4"}],["path",{d:"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5",key:"qeys4"}]],SE=Ct("rocket",yE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ME=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],Yp=Ct("rotate-ccw",ME);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bE=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",key:"1p45f6"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}]],EE=Ct("rotate-cw",bE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TE=[["path",{d:"m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z",key:"7g6ntu"}],["path",{d:"m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z",key:"ijws7r"}],["path",{d:"M7 21h10",key:"1b0cd5"}],["path",{d:"M12 3v18",key:"108xh3"}],["path",{d:"M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2",key:"3gwbw2"}]],AE=Ct("scale",TE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wE=[["circle",{cx:"6",cy:"6",r:"3",key:"1lh9wr"}],["path",{d:"M8.12 8.12 12 12",key:"1alkpv"}],["path",{d:"M20 4 8.12 15.88",key:"xgtan2"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["path",{d:"M14.8 14.8 20 20",key:"ptml3r"}]],RE=Ct("scissors",wE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CE=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],Xx=Ct("search",CE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NE=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]],qx=Ct("send",NE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DE=[["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}],["circle",{cx:"6",cy:"12",r:"3",key:"w7nqdw"}],["circle",{cx:"18",cy:"19",r:"3",key:"1xt0gg"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49",key:"47mynk"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49",key:"1n3mei"}]],UE=Ct("share-2",DE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LE=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]],OE=Ct("shield",LE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IE=[["path",{d:"m12.5 17-.5-1-.5 1h1z",key:"3me087"}],["path",{d:"M15 22a1 1 0 0 0 1-1v-1a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20v1a1 1 0 0 0 1 1z",key:"1o5pge"}],["circle",{cx:"15",cy:"12",r:"1",key:"1tmaij"}],["circle",{cx:"9",cy:"12",r:"1",key:"1vctgf"}]],PE=Ct("skull",IE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zE=[["line",{x1:"4",x2:"4",y1:"21",y2:"14",key:"1p332r"}],["line",{x1:"4",x2:"4",y1:"10",y2:"3",key:"gb41h5"}],["line",{x1:"12",x2:"12",y1:"21",y2:"12",key:"hf2csr"}],["line",{x1:"12",x2:"12",y1:"8",y2:"3",key:"1kfi7u"}],["line",{x1:"20",x2:"20",y1:"21",y2:"16",key:"1lhrwl"}],["line",{x1:"20",x2:"20",y1:"12",y2:"3",key:"16vvfq"}],["line",{x1:"2",x2:"6",y1:"14",y2:"14",key:"1uebub"}],["line",{x1:"10",x2:"14",y1:"8",y2:"8",key:"1yglbp"}],["line",{x1:"18",x2:"22",y1:"16",y2:"16",key:"1jxqpz"}]],BE=Ct("sliders-vertical",zE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FE=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}]],HE=Ct("sparkle",FE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kE=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],Ra=Ct("sparkles",kE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GE=[["polyline",{points:"14.5 17.5 3 6 3 3 6 3 17.5 14.5",key:"1hfsw2"}],["line",{x1:"13",x2:"19",y1:"19",y2:"13",key:"1vrmhu"}],["line",{x1:"16",x2:"20",y1:"16",y2:"20",key:"1bron3"}],["line",{x1:"19",x2:"21",y1:"21",y2:"19",key:"13pww6"}],["polyline",{points:"14.5 6.5 18 3 21 3 21 6 17.5 9.5",key:"hbey2j"}],["line",{x1:"5",x2:"9",y1:"14",y2:"18",key:"1hf58s"}],["line",{x1:"7",x2:"4",y1:"17",y2:"20",key:"pidxm4"}],["line",{x1:"3",x2:"5",y1:"19",y2:"21",key:"1pehsh"}]],VE=Ct("swords",GE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jE=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]],XE=Ct("target",jE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qE=[["path",{d:"M12 19h8",key:"baeox8"}],["path",{d:"m4 17 6-6-6-6",key:"1yngyt"}]],np=Ct("terminal",qE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WE=[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]],Wx=Ct("trash-2",WE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YE=[["path",{d:"M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z",key:"1l6gj6"}],["path",{d:"M7 16v6",key:"1a82de"}],["path",{d:"M13 19v3",key:"13sx9i"}],["path",{d:"M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5",key:"1sj9kv"}]],ZE=Ct("trees",YE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KE=[["path",{d:"M6 9H4.5a2.5 2.5 0 0 1 0-5H6",key:"17hqa7"}],["path",{d:"M18 9h1.5a2.5 2.5 0 0 0 0-5H18",key:"lmptdp"}],["path",{d:"M4 22h16",key:"57wxv0"}],["path",{d:"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22",key:"1nw9bq"}],["path",{d:"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22",key:"1np0yb"}],["path",{d:"M18 2H6v7a6 6 0 0 0 12 0V2Z",key:"u46fv3"}]],QE=Ct("trophy",KE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JE=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744",key:"16gr8j"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}]],$E=Ct("users",JE);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const t2=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],Yx=Ct("volume-2",t2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const e2=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]],n2=Ct("volume-x",e2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i2=[["path",{d:"M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"knzxuh"}],["path",{d:"M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"2jd2cc"}],["path",{d:"M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"rd2r6e"}]],ip=Ct("waves",i2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const a2=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",key:"cbrjhi"}]],r2=Ct("wrench",a2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const s2=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],Zp=Ct("zap",s2),o2=({id:o,title:e,subtitle:i,badge:s,tierBadge:l,accent:f="from-cyan-500/20 to-blue-500/10 border-cyan-500/30",expanded:d,onToggleExpand:h,children:p})=>{const[g,v]=yt.useState(!1),m=()=>{var b;const _=o.replace(/^orig-/,""),M=`${window.location.origin}/?app=${encodeURIComponent(_)}`;(b=navigator.clipboard)==null||b.writeText(M).catch(()=>{}),v(!0),setTimeout(()=>v(!1),1500)};return R.jsxs("section",{id:`pod-${o}`,className:`scroll-mt-32 group relative flex flex-col rounded-2xl border bg-[#090e1c]/90 backdrop-blur-xl shadow-2xl transition-all duration-300 ${d?"fixed inset-2 z-50 border-cyan-400/70 shadow-[0_0_80px_rgba(0,229,255,0.28)]":`border-slate-800/90 hover:border-cyan-400/40 ${f}`}`,children:[R.jsxs("header",{className:"flex items-center justify-between gap-3 border-b border-slate-800/80 px-4 py-3 bg-slate-950/60 rounded-t-2xl",children:[R.jsxs("div",{className:"flex items-center gap-3 min-w-0",children:[R.jsx("span",{className:"h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]"}),R.jsxs("div",{className:"min-w-0",children:[R.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[R.jsx("h2",{className:"font-display text-sm sm:text-base font-bold tracking-wider text-white truncate",children:e}),R.jsx("span",{className:"rounded-full bg-slate-800/90 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-cyan-300 border border-cyan-500/25",children:s}),l&&R.jsxs("span",{className:"inline-flex items-center gap-1 rounded-full bg-violet-950/70 px-2 py-0.5 font-mono text-[10px] text-violet-300 border border-violet-500/30",children:[R.jsx(Ra,{className:"w-2.5 h-2.5"}),l]})]}),R.jsx("p",{className:"text-xs text-slate-400 truncate",children:i})]})]}),R.jsxs("div",{className:"flex items-center gap-1.5 shrink-0",children:[R.jsxs("button",{type:"button",onClick:m,title:"Copy direct ?app= share link",className:"rounded-lg border border-slate-700/80 bg-slate-900/80 px-2 py-1.5 font-mono text-[10px] text-slate-300 hover:border-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer flex items-center gap-1",children:[g?R.jsx(Fx,{className:"w-3 h-3 text-emerald-400"}):R.jsx(Zb,{className:"w-3 h-3"}),g?"COPIED":"LINK"]}),R.jsx("button",{type:"button",onClick:()=>h(o),title:d?"Exit theater mode":"Play / Expand fullscreen",className:"rounded-lg border border-cyan-500/40 bg-slate-900/90 px-2.5 py-1.5 font-mono text-[11px] font-semibold text-cyan-300 hover:bg-cyan-400 hover:text-black transition-colors cursor-pointer flex items-center gap-1.5",children:d?R.jsxs(R.Fragment,{children:[R.jsx(rE,{className:"w-3.5 h-3.5"})," EXIT"]}):R.jsxs(R.Fragment,{children:[R.jsx(eE,{className:"w-3.5 h-3.5"})," PLAY"]})})]})]}),R.jsx("div",{className:`flex-1 overflow-auto p-3 sm:p-4 ${d?"h-[calc(100vh-5rem)] flex flex-col":"min-h-[380px] max-h-[520px]"}`,children:p})]})},l2=({onStartArcade:o})=>{const[e,i]=yt.useState("gbc"),[s,l]=yt.useState(!0);return R.jsxs("div",{className:"flex flex-col h-full gap-3",children:[R.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[R.jsxs("div",{className:"flex items-center gap-1.5",children:[R.jsxs("button",{type:"button",onClick:()=>i("gbc"),className:`px-3 py-1.5 rounded-lg font-mono text-xs flex items-center gap-1.5 cursor-pointer transition ${e==="gbc"?"bg-amber-400 text-black font-bold":"bg-slate-900 text-slate-300 border border-slate-700 hover:border-amber-400/50"}`,children:[R.jsx(Gx,{className:"w-3.5 h-3.5"})," GBC BOOT"]}),R.jsxs("button",{type:"button",onClick:()=>i("minimax"),className:`px-3 py-1.5 rounded-lg font-mono text-xs flex items-center gap-1.5 cursor-pointer transition ${e==="minimax"?"bg-cyan-400 text-black font-bold":"bg-slate-900 text-slate-300 border border-slate-700 hover:border-cyan-400/50"}`,children:[R.jsx(T_,{className:"w-3.5 h-3.5"})," MINIMAX H3 (47s)"]}),R.jsxs("button",{type:"button",onClick:()=>i("gemini"),className:`px-3 py-1.5 rounded-lg font-mono text-xs flex items-center gap-1.5 cursor-pointer transition ${e==="gemini"?"bg-pink-500 text-white font-bold":"bg-slate-900 text-slate-300 border border-slate-700 hover:border-pink-400/50"}`,children:[R.jsx(T_,{className:"w-3.5 h-3.5"})," GEMINI OMNI (47s)"]})]}),e!=="gbc"&&R.jsxs("button",{type:"button",onClick:()=>l(f=>!f),className:"px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono text-slate-300 flex items-center gap-1 cursor-pointer hover:border-cyan-400",children:[s?R.jsx(n2,{className:"w-3.5 h-3.5"}):R.jsx(Yx,{className:"w-3.5 h-3.5"}),s?"MUTED":"SOUND ON"]})]}),R.jsxs("div",{className:"relative flex-1 min-h-[260px] rounded-xl overflow-hidden border border-slate-800 bg-black flex items-center justify-center",children:[e==="gbc"&&R.jsxs("div",{className:"relative w-full h-full flex flex-col items-center justify-center bg-black p-2",children:[R.jsx("img",{src:"/media/gbc-press-start.png",alt:"Game Boy Color Press Start",className:"max-h-[260px] w-auto object-contain rounded-lg shadow-[0_0_30px_rgba(168,85,247,0.35)]"}),R.jsx("button",{type:"button",onClick:o,className:"mt-3 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-400 via-pink-500 to-cyan-400 text-black font-display text-xs font-black tracking-widest hover:scale-105 transition cursor-pointer shadow-lg",children:"> PRESS START (JUMP TO ARCADE)"})]}),e==="minimax"&&R.jsx("video",{src:"/media/minimax-reel.mp4",controls:!0,autoPlay:!0,loop:!0,muted:s,playsInline:!0,className:"w-full h-full max-h-[340px] object-contain bg-black"},"minimax"),e==="gemini"&&R.jsx("video",{src:"/media/gemini-omni-reel.mp4",controls:!0,autoPlay:!0,loop:!0,muted:s,playsInline:!0,className:"w-full h-full max-h-[340px] object-contain bg-black"},"gemini")]})]})},vn="https://147-224-158-118.sslip.io/api",qn={swarm:"yaeger_offline_swarm_tasks",mynow:"yaeger_offline_mynow",scores:"yaeger_offline_scores"};function pr(o,e){try{const i=localStorage.getItem(o);return i?JSON.parse(i):e}catch{return e}}function $r(o,e){try{localStorage.setItem(o,JSON.stringify(e))}catch{}}async function c2(){const o=await fetch(`${vn}/health`);if(!o.ok)throw new Error(`Health check failed: ${o.status}`);return o.json()}async function Tl(o,e,i={}){var s;try{const l=await fetch(`${vn}/llm/chat`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({taskType:o,messages:e,temperature:i.temperature??.6,max_tokens:i.max_tokens??1200})}),f=await l.json();if(!l.ok)throw new Error(f.error||`LLM error ${l.status}`);return f}catch{const l=((s=e[e.length-1])==null?void 0:s.content)||"";return{content:`[Local Offline Fallback · ${o}] Received: "${l.slice(0,120)}". Connect Oracle VPS (${vn}) for live Groq/Mistral/NVIDIA inference.`,model:"local-fallback",routedTier:`offline-${o}`}}}const Iu=[{id:"local-1",title:"Showcase Arena Unified on GitHub Pages",description:"All historical apps running under yaegerbomb42.github.io with VPS + localStorage sync.",status:"done",agent:"orchestrator",priority:"high",createdAt:new Date().toISOString()}];async function u2(){try{const i=(await(await fetch(`${vn}/swarm/board`)).json()).tasks||[];return $r(qn.swarm,i),i}catch{return pr(qn.swarm,Iu)}}async function Zx(o){try{return(await(await fetch(`${vn}/swarm/board`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(o)})).json()).task}catch{const e={id:"local-"+Date.now(),title:o.title||"Untitled Task",description:o.description||"",status:o.status||"open",agent:o.agent||"unassigned",priority:o.priority||"medium",createdAt:new Date().toISOString()},i=pr(qn.swarm,Iu);return $r(qn.swarm,[e,...i]),e}}async function f2(o,e){try{return(await(await fetch(`${vn}/swarm/board/${o}`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)})).json()).task}catch{const s=pr(qn.swarm,Iu).map(l=>l.id===o?{...l,...e}:l);return $r(qn.swarm,s),s.find(l=>l.id===o)||{id:o,...e}}}async function d2(o){try{await fetch(`${vn}/swarm/board/${o}`,{method:"DELETE"})}catch{const e=pr(qn.swarm,Iu);$r(qn.swarm,e.filter(i=>i.id!==o))}}async function h2(o){try{return(await fetch(`${vn}/swarm/decompose`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({goal:o})})).json()}catch{return{created:[await Zx({title:o.slice(0,80),description:"Offline decomposed task",agent:"coder",priority:"high"})],routedTier:"offline-fallback",model:"local"}}}const Kx={tallies:[{id:"focus",label:"Deep Focus",count:12,color:"#00e5ff"},{id:"build",label:"Shipping Code",count:19,color:"#39ff14"},{id:"explore",label:"Exploring 3D/AI",count:8,color:"#ffd38a"},{id:"chill",label:"Vibe & Recharge",count:5,color:"#ff2e93"}],notes:[]};async function p2(){try{const e=await(await fetch(`${vn}/mynow/tally`)).json();return $r(qn.mynow,e),e}catch{return pr(qn.mynow,Kx)}}async function m2(o,e){try{return(await fetch(`${vn}/mynow/tally`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:o,note:e})})).json()}catch{const i=pr(qn.mynow,Kx),s=i.tallies.map(d=>d.id===o?{...d,count:d.count+1}:d),l=e?[{id:String(Date.now()),text:e,tag:o,createdAt:new Date().toISOString()},...i.notes]:i.notes,f={tallies:s,notes:l};return $r(qn.mynow,f),f}}async function g2(){try{return(await fetch(`${vn}/mynow/insight`,{method:"POST"})).json()}catch{return{content:"Local pulse steady — shipping momentum remains highest across active tallies.",model:"local-fallback",routedTier:"offline"}}}async function v2(o){try{return(await fetch(`${vn}/3d/generate`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({prompt:o})})).json()}catch{return{scene:{name:o,objects:[{type:"box",pos:[0,1,0],scale:[2,2,2],rot:[0,.4,0],color:"#00e5ff",label:"Core"},{type:"torus",pos:[0,2.5,0],scale:[1.5,1.5,1.5],rot:[1.2,0,0],color:"#ff2e93",label:"Halo"}]},routedTier:"offline-fallback",model:"local"}}}async function C_(o){try{const e=o?`${vn}/games/scores?game=${encodeURIComponent(o)}`:`${vn}/games/scores`;return(await(await fetch(e)).json()).scores||[]}catch{const e=pr(qn.scores,[]);return o?e.filter(i=>i.game===o):e}}async function Qx(o){try{return(await fetch(`${vn}/games/scores`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(o)})).json()}catch{const e={...o,id:String(Date.now()),createdAt:new Date().toISOString()},i=[e,...pr(qn.scores,[])].sort((s,l)=>l.score-s.score).slice(0,50);return $r(qn.scores,i),{entry:e}}}async function _2(o,e=1){try{return(await fetch(`${vn}/games/mission`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({game:o,level:e})})).json()}catch{return{mission:{codename:`SECTOR-${e}42`,briefing:`Clear wave ${e} in ${o}.`,modifier:"Offline Overdrive",enemySpeed:1.1,waveBonus:200},routedTier:"offline-fallback",model:"local"}}}async function x2(){try{const o=await fetch(`${vn}/funnel`);if(!o.ok)throw new Error("Funnel fetch failed");return await o.json()}catch{return{totalVisits:0,bySource:{},byApp:{}}}}async function y2(o,e="wheel"){try{await fetch(`${vn}/track-visit`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({app:o,utm_source:e})})}catch{}}function N_(o=220,e=.08){try{const i=window.AudioContext||window.webkitAudioContext,s=new i,l=s.createOscillator(),f=s.createGain();l.type="sawtooth",l.frequency.setValueAtTime(o,s.currentTime),l.frequency.exponentialRampToValueAtTime(55,s.currentTime+e),f.gain.setValueAtTime(.12,s.currentTime),f.gain.exponentialRampToValueAtTime(.001,s.currentTime+e),l.connect(f),f.connect(s.destination),l.start(),l.stop(s.currentTime+e)}catch{}}const S2=()=>{const o=yt.useRef(null),[e,i]=yt.useState(!1),[s,l]=yt.useState(0),[f,d]=yt.useState(100),[h,p]=yt.useState(1),[g,v]=yt.useState(null),[m,_]=yt.useState([]),[M,b]=yt.useState(!1),T=yt.useRef({px:260,py:160,hp:100,score:0,wave:1,keys:new Set,mouse:{x:300,y:160},bullets:[],enemies:[],particles:[],enemySpeedMult:1,spawnTimer:0});yt.useEffect(()=>{C_("stickshot").then(_).catch(()=>{})},[]);const y=async()=>{b(!0);try{const O=await _2("stickshot",h);O.mission&&(v(O.mission),T.current.enemySpeedMult=Number(O.mission.enemySpeed||1.1))}catch{}finally{b(!1)}},S=()=>{T.current={px:260,py:160,hp:100,score:0,wave:1,keys:new Set,mouse:{x:300,y:160},bullets:[],enemies:[],particles:[],enemySpeedMult:(g==null?void 0:g.enemySpeed)||1,spawnTimer:0},l(0),d(100),p(1),i(!0)};yt.useEffect(()=>{if(!e)return;const O=o.current;if(!O)return;const E=O.getContext("2d");if(!E)return;const V=w=>{["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"].includes(w.key.toLowerCase())&&T.current.keys.add(w.key.toLowerCase())},F=w=>T.current.keys.delete(w.key.toLowerCase());window.addEventListener("keydown",V),window.addEventListener("keyup",F);let P=0;const k=()=>{const w=T.current,N=O.width,B=O.height,et=3.2;if((w.keys.has("w")||w.keys.has("arrowup"))&&(w.py-=et),(w.keys.has("s")||w.keys.has("arrowdown"))&&(w.py+=et),(w.keys.has("a")||w.keys.has("arrowleft"))&&(w.px-=et),(w.keys.has("d")||w.keys.has("arrowright"))&&(w.px+=et),w.px=Math.max(16,Math.min(N-16,w.px)),w.py=Math.max(16,Math.min(B-16,w.py)),w.spawnTimer+=1,w.spawnTimer>Math.max(22,60-w.wave*4)){w.spawnTimer=0;const H=Math.floor(Math.random()*4),st=H===0?0:H===1?N:Math.random()*N,G=H===2?0:H===3?B:Math.random()*B;w.enemies.push({x:st,y:G,speed:(1+w.wave*.12)*w.enemySpeedMult,hp:1})}w.bullets=w.bullets.filter(H=>(H.x+=H.vx,H.y+=H.vy,H.x>=0&&H.x<=N&&H.y>=0&&H.y<=B));for(let H=w.enemies.length-1;H>=0;H--){const st=w.enemies[H],G=Math.atan2(w.py-st.y,w.px-st.x);if(st.x+=Math.cos(G)*st.speed,st.y+=Math.sin(G)*st.speed,Math.hypot(st.x-w.px,st.y-w.py)<16){if(w.enemies.splice(H,1),w.hp-=20,d(Math.max(0,w.hp)),N_(110,.14),w.hp<=0){i(!1),Qx({game:"stickshot",player:"yaeger",score:w.score,meta:`Wave ${w.wave}`}).then(()=>C_("stickshot").then(_)).catch(()=>{});return}continue}for(let at=w.bullets.length-1;at>=0;at--){const J=w.bullets[at];if(Math.hypot(st.x-J.x,st.y-J.y)<14){w.bullets.splice(at,1),w.enemies.splice(H,1),w.score+=100;const xt=Math.floor(w.score/800)+1;xt!==w.wave&&(w.wave=xt,p(xt)),l(w.score);for(let Mt=0;Mt<8;Mt++){const Ft=Math.random()*Math.PI*2;w.particles.push({x:st.x,y:st.y,vx:Math.cos(Ft)*3,vy:Math.sin(Ft)*3,life:18,color:"#ff2e93"})}break}}}E.fillStyle="#06080f",E.fillRect(0,0,N,B),E.strokeStyle="rgba(0,229,255,0.08)";for(let H=0;H<N;H+=32)E.beginPath(),E.moveTo(H,0),E.lineTo(H,B),E.stroke();for(let H=0;H<B;H+=32)E.beginPath(),E.moveTo(0,H),E.lineTo(N,H),E.stroke();const Y=Math.atan2(w.mouse.y-w.py,w.mouse.x-w.px);E.strokeStyle="#00e5ff",E.lineWidth=2.2,E.beginPath(),E.arc(w.px,w.py-8,5,0,Math.PI*2),E.stroke(),E.beginPath(),E.moveTo(w.px,w.py-3),E.lineTo(w.px,w.py+8),E.moveTo(w.px,w.py+8),E.lineTo(w.px-5,w.py+16),E.moveTo(w.px,w.py+8),E.lineTo(w.px+5,w.py+16),E.moveTo(w.px,w.py),E.lineTo(w.px+Math.cos(Y)*14,w.py+Math.sin(Y)*14),E.stroke(),E.strokeStyle="#ff2e93";for(const H of w.enemies)E.beginPath(),E.arc(H.x,H.y-6,4.5,0,Math.PI*2),E.stroke(),E.beginPath(),E.moveTo(H.x,H.y-1.5),E.lineTo(H.x,H.y+8),E.moveTo(H.x-5,H.y+2),E.lineTo(H.x+5,H.y+2),E.stroke();E.fillStyle="#39ff14";for(const H of w.bullets)E.beginPath(),E.arc(H.x,H.y,3,0,Math.PI*2),E.fill();w.particles=w.particles.filter(H=>(H.x+=H.vx,H.y+=H.vy,H.life-=1,E.fillStyle=H.color,E.globalAlpha=Math.max(0,H.life/18),E.fillRect(H.x,H.y,2.5,2.5),E.globalAlpha=1,H.life>0)),P=requestAnimationFrame(k)};return P=requestAnimationFrame(k),()=>{cancelAnimationFrame(P),window.removeEventListener("keydown",V),window.removeEventListener("keyup",F)}},[e]);const U=O=>{if(!e||!o.current)return;const E=o.current.getBoundingClientRect(),V=(O.clientX-E.left)/E.width*o.current.width,F=(O.clientY-E.top)/E.height*o.current.height,P=T.current,k=Math.atan2(F-P.py,V-P.px);P.bullets.push({x:P.px,y:P.py,vx:Math.cos(k)*8.5,vy:Math.sin(k)*8.5}),N_(340,.06)};return R.jsxs("div",{className:"flex flex-col gap-3 h-full",children:[R.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 text-xs font-mono",children:[R.jsxs("div",{className:"flex items-center gap-3",children:[R.jsxs("span",{className:"text-cyan-300",children:["SCORE: ",R.jsx("b",{children:s})]}),R.jsxs("span",{className:"text-emerald-300",children:["HP: ",R.jsx("b",{children:f})]}),R.jsxs("span",{className:"text-amber-300",children:["WAVE: ",R.jsx("b",{children:h})]})]}),R.jsxs("div",{className:"flex items-center gap-2",children:[R.jsxs("button",{type:"button",onClick:y,disabled:M,className:"px-2.5 py-1 rounded-lg bg-violet-950/80 border border-violet-500/40 text-violet-200 hover:bg-violet-900 flex items-center gap-1 cursor-pointer",children:[R.jsx(Ra,{className:"w-3 h-3"})," ",M?"BRIEFING...":"AI MISSION"]}),R.jsxs("button",{type:"button",onClick:S,className:"px-2.5 py-1 rounded-lg bg-cyan-400 text-black font-bold hover:bg-cyan-300 flex items-center gap-1 cursor-pointer",children:[e?R.jsx(Yp,{className:"w-3 h-3"}):R.jsx(Wp,{className:"w-3 h-3"}),e?"RESTART":"DEPLOY"]})]})]}),g&&R.jsxs("div",{className:"rounded-lg bg-slate-900/90 border border-violet-500/30 px-3 py-1.5 text-xs text-slate-300",children:[R.jsxs("span",{className:"font-mono text-violet-300 font-bold",children:["[",g.codename,"]"]})," ",g.briefing]}),R.jsxs("div",{className:"relative rounded-xl overflow-hidden border border-slate-800 bg-[#06080f]",children:[R.jsx("canvas",{ref:o,width:520,height:260,onClick:U,onMouseMove:O=>{if(!o.current)return;const E=o.current.getBoundingClientRect();T.current.mouse={x:(O.clientX-E.left)/E.width*o.current.width,y:(O.clientY-E.top)/E.height*o.current.height}},className:"w-full h-[220px] cursor-crosshair block"}),!e&&R.jsxs("div",{className:"absolute inset-0 bg-black/65 backdrop-blur-xs flex flex-col items-center justify-center gap-2 text-center p-4",children:[R.jsx(ep,{className:"w-8 h-8 text-cyan-400"}),R.jsx("p",{className:"font-display text-sm text-white",children:"STICKSHOT: FRACTURE PROTOCOL"}),R.jsx("p",{className:"text-xs text-slate-400",children:"WASD / Arrows to move · Click to fire"}),R.jsx("button",{type:"button",onClick:S,className:"mt-1 px-4 py-1.5 rounded-full bg-cyan-400 text-black font-mono text-xs font-bold cursor-pointer",children:"START RUN"})]})]}),R.jsxs("div",{className:"flex items-center gap-2 text-[11px] font-mono text-slate-400 overflow-x-auto",children:[R.jsx(QE,{className:"w-3.5 h-3.5 text-amber-400 shrink-0"}),m.slice(0,4).map(O=>R.jsxs("span",{className:"shrink-0 rounded bg-slate-900 px-2 py-0.5 border border-slate-800",children:[O.player,": ",R.jsx("b",{className:"text-amber-300",children:O.score})]},O.id))]})]})},M2=()=>{const o=yt.useRef(null),[e,i]=yt.useState(!1),[s,l]=yt.useState(0),[f,d]=yt.useState(1),h=yt.useRef({paddleX:210,ball:{x:250,y:190,vx:3.2,vy:-3.2},bricks:[],score:0,combo:1}),p=()=>{const v=["#00e5ff","#39ff14","#ffd38a","#ff2e93"],m=[];for(let _=0;_<4;_++)for(let M=0;M<8;M++)m.push({x:18+M*59,y:20+_*22,w:52,h:14,alive:!0,color:v[_]});return m},g=()=>{h.current={paddleX:210,ball:{x:250,y:190,vx:3.1,vy:-3.3},bricks:p(),score:0,combo:1},l(0),d(1),i(!0)};return yt.useEffect(()=>{if(!e)return;const v=o.current;if(!v)return;const m=v.getContext("2d");if(!m)return;let _=0;const M=()=>{const b=h.current,T=v.width,y=v.height;if(b.ball.x+=b.ball.vx,b.ball.y+=b.ball.vy,(b.ball.x<7||b.ball.x>T-7)&&(b.ball.vx*=-1),b.ball.y<7&&(b.ball.vy*=-1),b.ball.y>=y-22&&b.ball.y<=y-10&&b.ball.x>=b.paddleX&&b.ball.x<=b.paddleX+86&&b.ball.vy>0){const U=(b.ball.x-(b.paddleX+43))/43;b.ball.vx=U*4.6,b.ball.vy=-Math.abs(b.ball.vy)*1.02,b.combo=1,d(1)}let S=0;for(const U of b.bricks)U.alive&&(S++,b.ball.x>U.x&&b.ball.x<U.x+U.w&&b.ball.y>U.y&&b.ball.y<U.y+U.h&&(U.alive=!1,b.ball.vy*=-1,b.score+=50*b.combo,b.combo=Math.min(8,b.combo+1),l(b.score),d(b.combo)));if(S===0&&(b.bricks=p()),b.ball.y>y+10){i(!1),Qx({game:"pulsebreaker",player:"yaeger",score:b.score,meta:`Combo x${b.combo}`}).catch(()=>{});return}m.fillStyle="#060812",m.fillRect(0,0,T,y);for(const U of b.bricks)U.alive&&(m.fillStyle=U.color,m.fillRect(U.x,U.y,U.w,U.h));m.fillStyle="#00e5ff",m.fillRect(b.paddleX,y-16,86,8),m.fillStyle="#ffffff",m.beginPath(),m.arc(b.ball.x,b.ball.y,6,0,Math.PI*2),m.fill(),_=requestAnimationFrame(M)};return _=requestAnimationFrame(M),()=>cancelAnimationFrame(_)},[e]),R.jsxs("div",{className:"flex flex-col gap-3 h-full",children:[R.jsxs("div",{className:"flex items-center justify-between text-xs font-mono",children:[R.jsxs("div",{className:"flex items-center gap-3",children:[R.jsxs("span",{className:"text-pink-300",children:["SCORE: ",R.jsx("b",{children:s})]}),R.jsxs("span",{className:"text-cyan-300",children:["COMBO: ",R.jsxs("b",{children:["x",f]})]})]}),R.jsxs("button",{type:"button",onClick:g,className:"px-2.5 py-1 rounded-lg bg-pink-500 text-white font-bold hover:bg-pink-400 flex items-center gap-1 cursor-pointer",children:[e?R.jsx(Yp,{className:"w-3 h-3"}):R.jsx(Wp,{className:"w-3 h-3"}),e?"RESET":"PLAY"]})]}),R.jsxs("div",{className:"relative rounded-xl overflow-hidden border border-slate-800 bg-[#060812]",children:[R.jsx("canvas",{ref:o,width:500,height:250,onMouseMove:v=>{if(!o.current)return;const m=o.current.getBoundingClientRect(),_=(v.clientX-m.left)/m.width*o.current.width;h.current.paddleX=Math.max(0,Math.min(414,_-43))},className:"w-full h-[220px] block cursor-ew-resize"}),!e&&R.jsxs("div",{className:"absolute inset-0 bg-black/65 backdrop-blur-xs flex flex-col items-center justify-center gap-2",children:[R.jsx(Zp,{className:"w-7 h-7 text-pink-400"}),R.jsx("p",{className:"font-display text-sm text-white",children:"PULSEBREAKER"}),R.jsx("p",{className:"text-xs text-slate-400",children:"Move mouse to steer neon paddle"}),R.jsx("button",{type:"button",onClick:g,className:"mt-1 px-4 py-1.5 rounded-full bg-pink-500 text-white font-mono text-xs font-bold cursor-pointer",children:"LAUNCH PULSE"})]})]})]})};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Kp="176",b2=0,D_=1,E2=2,Jx=1,T2=2,ba=3,dr=0,$n=1,Ea=2,ur=0,no=1,U_=2,L_=3,O_=4,A2=5,qr=100,w2=101,R2=102,C2=103,N2=104,D2=200,U2=201,L2=202,O2=203,ap=204,rp=205,I2=206,P2=207,z2=208,B2=209,F2=210,H2=211,k2=212,G2=213,V2=214,sp=0,op=1,lp=2,ro=3,cp=4,up=5,fp=6,dp=7,$x=0,j2=1,X2=2,fr=0,q2=1,W2=2,Y2=3,Z2=4,K2=5,Q2=6,J2=7,t1=300,so=301,oo=302,hp=303,pp=304,Pu=306,mp=1e3,Yr=1001,gp=1002,Pi=1003,$2=1004,$c=1005,Ki=1006,Mh=1007,Zr=1008,Ji=1009,e1=1010,n1=1011,Sl=1012,Qp=1013,Qr=1014,Ta=1015,Al=1016,Jp=1017,$p=1018,Ml=1020,i1=35902,a1=1021,r1=1022,Oi=1023,bl=1026,El=1027,s1=1028,tm=1029,o1=1030,em=1031,nm=1033,Mu=33776,bu=33777,Eu=33778,Tu=33779,vp=35840,_p=35841,xp=35842,yp=35843,Sp=36196,Mp=37492,bp=37496,Ep=37808,Tp=37809,Ap=37810,wp=37811,Rp=37812,Cp=37813,Np=37814,Dp=37815,Up=37816,Lp=37817,Op=37818,Ip=37819,Pp=37820,zp=37821,Au=36492,Bp=36494,Fp=36495,l1=36283,Hp=36284,kp=36285,Gp=36286,tT=3200,eT=3201,c1=0,nT=1,cr="",Mi="srgb",lo="srgb-linear",Nu="linear",Ge="srgb",Hs=7680,I_=519,iT=512,aT=513,rT=514,u1=515,sT=516,oT=517,lT=518,cT=519,P_=35044,z_="300 es",Aa=2e3,Du=2001;class uo{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const l=s[e];if(l!==void 0){const f=l.indexOf(i);f!==-1&&l.splice(f,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let f=0,d=l.length;f<d;f++)l[f].call(this,e);e.target=null}}}const Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bh=Math.PI/180,Vp=180/Math.PI;function wl(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Fn[o&255]+Fn[o>>8&255]+Fn[o>>16&255]+Fn[o>>24&255]+"-"+Fn[e&255]+Fn[e>>8&255]+"-"+Fn[e>>16&15|64]+Fn[e>>24&255]+"-"+Fn[i&63|128]+Fn[i>>8&255]+"-"+Fn[i>>16&255]+Fn[i>>24&255]+Fn[s&255]+Fn[s>>8&255]+Fn[s>>16&255]+Fn[s>>24&255]).toLowerCase()}function Re(o,e,i){return Math.max(e,Math.min(i,o))}function uT(o,e){return(o%e+e)%e}function Eh(o,e,i){return(1-i)*o+i*e}function ll(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Jn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class Ie{constructor(e=0,i=0){Ie.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Re(this.x,e.x,i.x),this.y=Re(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Re(this.x,e,i),this.y=Re(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Re(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Re(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),f=this.x-e.x,d=this.y-e.y;return this.x=f*s-d*l+e.x,this.y=f*l+d*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class he{constructor(e,i,s,l,f,d,h,p,g){he.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,f,d,h,p,g)}set(e,i,s,l,f,d,h,p,g){const v=this.elements;return v[0]=e,v[1]=l,v[2]=h,v[3]=i,v[4]=f,v[5]=p,v[6]=s,v[7]=d,v[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,f=this.elements,d=s[0],h=s[3],p=s[6],g=s[1],v=s[4],m=s[7],_=s[2],M=s[5],b=s[8],T=l[0],y=l[3],S=l[6],U=l[1],O=l[4],E=l[7],V=l[2],F=l[5],P=l[8];return f[0]=d*T+h*U+p*V,f[3]=d*y+h*O+p*F,f[6]=d*S+h*E+p*P,f[1]=g*T+v*U+m*V,f[4]=g*y+v*O+m*F,f[7]=g*S+v*E+m*P,f[2]=_*T+M*U+b*V,f[5]=_*y+M*O+b*F,f[8]=_*S+M*E+b*P,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],d=e[4],h=e[5],p=e[6],g=e[7],v=e[8];return i*d*v-i*h*g-s*f*v+s*h*p+l*f*g-l*d*p}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],d=e[4],h=e[5],p=e[6],g=e[7],v=e[8],m=v*d-h*g,_=h*p-v*f,M=g*f-d*p,b=i*m+s*_+l*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/b;return e[0]=m*T,e[1]=(l*g-v*s)*T,e[2]=(h*s-l*d)*T,e[3]=_*T,e[4]=(v*i-l*p)*T,e[5]=(l*f-h*i)*T,e[6]=M*T,e[7]=(s*p-g*i)*T,e[8]=(d*i-s*f)*T,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,f,d,h){const p=Math.cos(f),g=Math.sin(f);return this.set(s*p,s*g,-s*(p*d+g*h)+d+e,-l*g,l*p,-l*(-g*d+p*h)+h+i,0,0,1),this}scale(e,i){return this.premultiply(Th.makeScale(e,i)),this}rotate(e){return this.premultiply(Th.makeRotation(-e)),this}translate(e,i){return this.premultiply(Th.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Th=new he;function f1(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Uu(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function fT(){const o=Uu("canvas");return o.style.display="block",o}const B_={};function wu(o){o in B_||(B_[o]=!0,console.warn(o))}function dT(o,e,i){return new Promise(function(s,l){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:s()}}setTimeout(f,i)})}function hT(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function pT(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const F_=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),H_=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mT(){const o={enabled:!0,workingColorSpace:lo,spaces:{},convert:function(l,f,d){return this.enabled===!1||f===d||!f||!d||(this.spaces[f].transfer===Ge&&(l.r=wa(l.r),l.g=wa(l.g),l.b=wa(l.b)),this.spaces[f].primaries!==this.spaces[d].primaries&&(l.applyMatrix3(this.spaces[f].toXYZ),l.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===Ge&&(l.r=io(l.r),l.g=io(l.g),l.b=io(l.b))),l},fromWorkingColorSpace:function(l,f){return this.convert(l,this.workingColorSpace,f)},toWorkingColorSpace:function(l,f){return this.convert(l,f,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===cr?Nu:this.spaces[l].transfer},getLuminanceCoefficients:function(l,f=this.workingColorSpace){return l.fromArray(this.spaces[f].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,f,d){return l.copy(this.spaces[f].toXYZ).multiply(this.spaces[d].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[lo]:{primaries:e,whitePoint:s,transfer:Nu,toXYZ:F_,fromXYZ:H_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Mi},outputColorSpaceConfig:{drawingBufferColorSpace:Mi}},[Mi]:{primaries:e,whitePoint:s,transfer:Ge,toXYZ:F_,fromXYZ:H_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Mi}}}),o}const Le=mT();function wa(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function io(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let ks;class gT{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{ks===void 0&&(ks=Uu("canvas")),ks.width=e.width,ks.height=e.height;const l=ks.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),s=ks}return s.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Uu("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),f=l.data;for(let d=0;d<f.length;d++)f[d]=wa(f[d]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(wa(i[s]/255)*255):i[s]=wa(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let vT=0;class im{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vT++}),this.uuid=wl(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let f;if(Array.isArray(l)){f=[];for(let d=0,h=l.length;d<h;d++)l[d].isDataTexture?f.push(Ah(l[d].image)):f.push(Ah(l[d]))}else f=Ah(l);s.url=f}return i||(e.images[this.uuid]=s),s}}function Ah(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?gT.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let _T=0;class ti extends uo{constructor(e=ti.DEFAULT_IMAGE,i=ti.DEFAULT_MAPPING,s=Yr,l=Yr,f=Ki,d=Zr,h=Oi,p=Ji,g=ti.DEFAULT_ANISOTROPY,v=cr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_T++}),this.uuid=wl(),this.name="",this.source=new im(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=f,this.minFilter=d,this.anisotropy=g,this.format=h,this.internalFormat=null,this.type=p,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isTextureArray=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isTextureArray=e.isTextureArray,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==t1)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mp:e.x=e.x-Math.floor(e.x);break;case Yr:e.x=e.x<0?0:1;break;case gp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case mp:e.y=e.y-Math.floor(e.y);break;case Yr:e.y=e.y<0?0:1;break;case gp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}ti.DEFAULT_IMAGE=null;ti.DEFAULT_MAPPING=t1;ti.DEFAULT_ANISOTROPY=1;class rn{constructor(e=0,i=0,s=0,l=1){rn.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,f=this.w,d=e.elements;return this.x=d[0]*i+d[4]*s+d[8]*l+d[12]*f,this.y=d[1]*i+d[5]*s+d[9]*l+d[13]*f,this.z=d[2]*i+d[6]*s+d[10]*l+d[14]*f,this.w=d[3]*i+d[7]*s+d[11]*l+d[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,f;const p=e.elements,g=p[0],v=p[4],m=p[8],_=p[1],M=p[5],b=p[9],T=p[2],y=p[6],S=p[10];if(Math.abs(v-_)<.01&&Math.abs(m-T)<.01&&Math.abs(b-y)<.01){if(Math.abs(v+_)<.1&&Math.abs(m+T)<.1&&Math.abs(b+y)<.1&&Math.abs(g+M+S-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const O=(g+1)/2,E=(M+1)/2,V=(S+1)/2,F=(v+_)/4,P=(m+T)/4,k=(b+y)/4;return O>E&&O>V?O<.01?(s=0,l=.707106781,f=.707106781):(s=Math.sqrt(O),l=F/s,f=P/s):E>V?E<.01?(s=.707106781,l=0,f=.707106781):(l=Math.sqrt(E),s=F/l,f=k/l):V<.01?(s=.707106781,l=.707106781,f=0):(f=Math.sqrt(V),s=P/f,l=k/f),this.set(s,l,f,i),this}let U=Math.sqrt((y-b)*(y-b)+(m-T)*(m-T)+(_-v)*(_-v));return Math.abs(U)<.001&&(U=1),this.x=(y-b)/U,this.y=(m-T)/U,this.z=(_-v)/U,this.w=Math.acos((g+M+S-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Re(this.x,e.x,i.x),this.y=Re(this.y,e.y,i.y),this.z=Re(this.z,e.z,i.z),this.w=Re(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Re(this.x,e,i),this.y=Re(this.y,e,i),this.z=Re(this.z,e,i),this.w=Re(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Re(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class xT extends uo{constructor(e=1,i=1,s={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=s.depth?s.depth:1,this.scissor=new rn(0,0,e,i),this.scissorTest=!1,this.viewport=new rn(0,0,e,i);const l={width:e,height:i,depth:this.depth};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ki,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,multiview:!1},s);const f=new ti(l,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);f.flipY=!1,f.generateMipmaps=s.generateMipmaps,f.internalFormat=s.internalFormat,this.textures=[];const d=s.count;for(let h=0;h<d;h++)this.textures[h]=f.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,f=this.textures.length;l<f;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new im(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Jr extends xT{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class d1 extends ti{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Pi,this.minFilter=Pi,this.wrapR=Yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class yT extends ti{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Pi,this.minFilter=Pi,this.wrapR=Yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Rl{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,f,d,h){let p=s[l+0],g=s[l+1],v=s[l+2],m=s[l+3];const _=f[d+0],M=f[d+1],b=f[d+2],T=f[d+3];if(h===0){e[i+0]=p,e[i+1]=g,e[i+2]=v,e[i+3]=m;return}if(h===1){e[i+0]=_,e[i+1]=M,e[i+2]=b,e[i+3]=T;return}if(m!==T||p!==_||g!==M||v!==b){let y=1-h;const S=p*_+g*M+v*b+m*T,U=S>=0?1:-1,O=1-S*S;if(O>Number.EPSILON){const V=Math.sqrt(O),F=Math.atan2(V,S*U);y=Math.sin(y*F)/V,h=Math.sin(h*F)/V}const E=h*U;if(p=p*y+_*E,g=g*y+M*E,v=v*y+b*E,m=m*y+T*E,y===1-h){const V=1/Math.sqrt(p*p+g*g+v*v+m*m);p*=V,g*=V,v*=V,m*=V}}e[i]=p,e[i+1]=g,e[i+2]=v,e[i+3]=m}static multiplyQuaternionsFlat(e,i,s,l,f,d){const h=s[l],p=s[l+1],g=s[l+2],v=s[l+3],m=f[d],_=f[d+1],M=f[d+2],b=f[d+3];return e[i]=h*b+v*m+p*M-g*_,e[i+1]=p*b+v*_+g*m-h*M,e[i+2]=g*b+v*M+h*_-p*m,e[i+3]=v*b-h*m-p*_-g*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,f=e._z,d=e._order,h=Math.cos,p=Math.sin,g=h(s/2),v=h(l/2),m=h(f/2),_=p(s/2),M=p(l/2),b=p(f/2);switch(d){case"XYZ":this._x=_*v*m+g*M*b,this._y=g*M*m-_*v*b,this._z=g*v*b+_*M*m,this._w=g*v*m-_*M*b;break;case"YXZ":this._x=_*v*m+g*M*b,this._y=g*M*m-_*v*b,this._z=g*v*b-_*M*m,this._w=g*v*m+_*M*b;break;case"ZXY":this._x=_*v*m-g*M*b,this._y=g*M*m+_*v*b,this._z=g*v*b+_*M*m,this._w=g*v*m-_*M*b;break;case"ZYX":this._x=_*v*m-g*M*b,this._y=g*M*m+_*v*b,this._z=g*v*b-_*M*m,this._w=g*v*m+_*M*b;break;case"YZX":this._x=_*v*m+g*M*b,this._y=g*M*m+_*v*b,this._z=g*v*b-_*M*m,this._w=g*v*m-_*M*b;break;case"XZY":this._x=_*v*m-g*M*b,this._y=g*M*m-_*v*b,this._z=g*v*b+_*M*m,this._w=g*v*m+_*M*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],f=i[8],d=i[1],h=i[5],p=i[9],g=i[2],v=i[6],m=i[10],_=s+h+m;if(_>0){const M=.5/Math.sqrt(_+1);this._w=.25/M,this._x=(v-p)*M,this._y=(f-g)*M,this._z=(d-l)*M}else if(s>h&&s>m){const M=2*Math.sqrt(1+s-h-m);this._w=(v-p)/M,this._x=.25*M,this._y=(l+d)/M,this._z=(f+g)/M}else if(h>m){const M=2*Math.sqrt(1+h-s-m);this._w=(f-g)/M,this._x=(l+d)/M,this._y=.25*M,this._z=(p+v)/M}else{const M=2*Math.sqrt(1+m-s-h);this._w=(d-l)/M,this._x=(f+g)/M,this._y=(p+v)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Re(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,f=e._z,d=e._w,h=i._x,p=i._y,g=i._z,v=i._w;return this._x=s*v+d*h+l*g-f*p,this._y=l*v+d*p+f*h-s*g,this._z=f*v+d*g+s*p-l*h,this._w=d*v-s*h-l*p-f*g,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,l=this._y,f=this._z,d=this._w;let h=d*e._w+s*e._x+l*e._y+f*e._z;if(h<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,h=-h):this.copy(e),h>=1)return this._w=d,this._x=s,this._y=l,this._z=f,this;const p=1-h*h;if(p<=Number.EPSILON){const M=1-i;return this._w=M*d+i*this._w,this._x=M*s+i*this._x,this._y=M*l+i*this._y,this._z=M*f+i*this._z,this.normalize(),this}const g=Math.sqrt(p),v=Math.atan2(g,h),m=Math.sin((1-i)*v)/g,_=Math.sin(i*v)/g;return this._w=d*m+this._w*_,this._x=s*m+this._x*_,this._y=l*m+this._y*_,this._z=f*m+this._z*_,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class rt{constructor(e=0,i=0,s=0){rt.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(k_.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(k_.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[3]*s+f[6]*l,this.y=f[1]*i+f[4]*s+f[7]*l,this.z=f[2]*i+f[5]*s+f[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,f=e.elements,d=1/(f[3]*i+f[7]*s+f[11]*l+f[15]);return this.x=(f[0]*i+f[4]*s+f[8]*l+f[12])*d,this.y=(f[1]*i+f[5]*s+f[9]*l+f[13])*d,this.z=(f[2]*i+f[6]*s+f[10]*l+f[14])*d,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,f=e.x,d=e.y,h=e.z,p=e.w,g=2*(d*l-h*s),v=2*(h*i-f*l),m=2*(f*s-d*i);return this.x=i+p*g+d*m-h*v,this.y=s+p*v+h*g-f*m,this.z=l+p*m+f*v-d*g,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[4]*s+f[8]*l,this.y=f[1]*i+f[5]*s+f[9]*l,this.z=f[2]*i+f[6]*s+f[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Re(this.x,e.x,i.x),this.y=Re(this.y,e.y,i.y),this.z=Re(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Re(this.x,e,i),this.y=Re(this.y,e,i),this.z=Re(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Re(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,f=e.z,d=i.x,h=i.y,p=i.z;return this.x=l*p-f*h,this.y=f*d-s*p,this.z=s*h-l*d,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return wh.copy(this).projectOnVector(e),this.sub(wh)}reflect(e){return this.sub(wh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Re(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const wh=new rt,k_=new Rl;class Cl{constructor(e=new rt(1/0,1/0,1/0),i=new rt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(Ni.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(Ni.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=Ni.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const f=s.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0)for(let d=0,h=f.count;d<h;d++)e.isMesh===!0?e.getVertexPosition(d,Ni):Ni.fromBufferAttribute(f,d),Ni.applyMatrix4(e.matrixWorld),this.expandByPoint(Ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),tu.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),tu.copy(s.boundingBox)),tu.applyMatrix4(e.matrixWorld),this.union(tu)}const l=e.children;for(let f=0,d=l.length;f<d;f++)this.expandByObject(l[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ni),Ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(cl),eu.subVectors(this.max,cl),Gs.subVectors(e.a,cl),Vs.subVectors(e.b,cl),js.subVectors(e.c,cl),ir.subVectors(Vs,Gs),ar.subVectors(js,Vs),Br.subVectors(Gs,js);let i=[0,-ir.z,ir.y,0,-ar.z,ar.y,0,-Br.z,Br.y,ir.z,0,-ir.x,ar.z,0,-ar.x,Br.z,0,-Br.x,-ir.y,ir.x,0,-ar.y,ar.x,0,-Br.y,Br.x,0];return!Rh(i,Gs,Vs,js,eu)||(i=[1,0,0,0,1,0,0,0,1],!Rh(i,Gs,Vs,js,eu))?!1:(nu.crossVectors(ir,ar),i=[nu.x,nu.y,nu.z],Rh(i,Gs,Vs,js,eu))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_a[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_a[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_a[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_a[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_a[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_a[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_a[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_a[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_a),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const _a=[new rt,new rt,new rt,new rt,new rt,new rt,new rt,new rt],Ni=new rt,tu=new Cl,Gs=new rt,Vs=new rt,js=new rt,ir=new rt,ar=new rt,Br=new rt,cl=new rt,eu=new rt,nu=new rt,Fr=new rt;function Rh(o,e,i,s,l){for(let f=0,d=o.length-3;f<=d;f+=3){Fr.fromArray(o,f);const h=l.x*Math.abs(Fr.x)+l.y*Math.abs(Fr.y)+l.z*Math.abs(Fr.z),p=e.dot(Fr),g=i.dot(Fr),v=s.dot(Fr);if(Math.max(-Math.max(p,g,v),Math.min(p,g,v))>h)return!1}return!0}const ST=new Cl,ul=new rt,Ch=new rt;class zu{constructor(e=new rt,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):ST.setFromPoints(e).getCenter(s);let l=0;for(let f=0,d=e.length;f<d;f++)l=Math.max(l,s.distanceToSquared(e[f]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ul.subVectors(e,this.center);const i=ul.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(ul,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ch.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ul.copy(e.center).add(Ch)),this.expandByPoint(ul.copy(e.center).sub(Ch))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const xa=new rt,Nh=new rt,iu=new rt,rr=new rt,Dh=new rt,au=new rt,Uh=new rt;class h1{constructor(e=new rt,i=new rt(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xa)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=xa.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(xa.copy(this.origin).addScaledVector(this.direction,i),xa.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){Nh.copy(e).add(i).multiplyScalar(.5),iu.copy(i).sub(e).normalize(),rr.copy(this.origin).sub(Nh);const f=e.distanceTo(i)*.5,d=-this.direction.dot(iu),h=rr.dot(this.direction),p=-rr.dot(iu),g=rr.lengthSq(),v=Math.abs(1-d*d);let m,_,M,b;if(v>0)if(m=d*p-h,_=d*h-p,b=f*v,m>=0)if(_>=-b)if(_<=b){const T=1/v;m*=T,_*=T,M=m*(m+d*_+2*h)+_*(d*m+_+2*p)+g}else _=f,m=Math.max(0,-(d*_+h)),M=-m*m+_*(_+2*p)+g;else _=-f,m=Math.max(0,-(d*_+h)),M=-m*m+_*(_+2*p)+g;else _<=-b?(m=Math.max(0,-(-d*f+h)),_=m>0?-f:Math.min(Math.max(-f,-p),f),M=-m*m+_*(_+2*p)+g):_<=b?(m=0,_=Math.min(Math.max(-f,-p),f),M=_*(_+2*p)+g):(m=Math.max(0,-(d*f+h)),_=m>0?f:Math.min(Math.max(-f,-p),f),M=-m*m+_*(_+2*p)+g);else _=d>0?-f:f,m=Math.max(0,-(d*_+h)),M=-m*m+_*(_+2*p)+g;return s&&s.copy(this.origin).addScaledVector(this.direction,m),l&&l.copy(Nh).addScaledVector(iu,_),M}intersectSphere(e,i){xa.subVectors(e.center,this.origin);const s=xa.dot(this.direction),l=xa.dot(xa)-s*s,f=e.radius*e.radius;if(l>f)return null;const d=Math.sqrt(f-l),h=s-d,p=s+d;return p<0?null:h<0?this.at(p,i):this.at(h,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,f,d,h,p;const g=1/this.direction.x,v=1/this.direction.y,m=1/this.direction.z,_=this.origin;return g>=0?(s=(e.min.x-_.x)*g,l=(e.max.x-_.x)*g):(s=(e.max.x-_.x)*g,l=(e.min.x-_.x)*g),v>=0?(f=(e.min.y-_.y)*v,d=(e.max.y-_.y)*v):(f=(e.max.y-_.y)*v,d=(e.min.y-_.y)*v),s>d||f>l||((f>s||isNaN(s))&&(s=f),(d<l||isNaN(l))&&(l=d),m>=0?(h=(e.min.z-_.z)*m,p=(e.max.z-_.z)*m):(h=(e.max.z-_.z)*m,p=(e.min.z-_.z)*m),s>p||h>l)||((h>s||s!==s)&&(s=h),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,xa)!==null}intersectTriangle(e,i,s,l,f){Dh.subVectors(i,e),au.subVectors(s,e),Uh.crossVectors(Dh,au);let d=this.direction.dot(Uh),h;if(d>0){if(l)return null;h=1}else if(d<0)h=-1,d=-d;else return null;rr.subVectors(this.origin,e);const p=h*this.direction.dot(au.crossVectors(rr,au));if(p<0)return null;const g=h*this.direction.dot(Dh.cross(rr));if(g<0||p+g>d)return null;const v=-h*rr.dot(Uh);return v<0?null:this.at(v/d,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class en{constructor(e,i,s,l,f,d,h,p,g,v,m,_,M,b,T,y){en.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,f,d,h,p,g,v,m,_,M,b,T,y)}set(e,i,s,l,f,d,h,p,g,v,m,_,M,b,T,y){const S=this.elements;return S[0]=e,S[4]=i,S[8]=s,S[12]=l,S[1]=f,S[5]=d,S[9]=h,S[13]=p,S[2]=g,S[6]=v,S[10]=m,S[14]=_,S[3]=M,S[7]=b,S[11]=T,S[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new en().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,l=1/Xs.setFromMatrixColumn(e,0).length(),f=1/Xs.setFromMatrixColumn(e,1).length(),d=1/Xs.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*f,i[5]=s[5]*f,i[6]=s[6]*f,i[7]=0,i[8]=s[8]*d,i[9]=s[9]*d,i[10]=s[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,f=e.z,d=Math.cos(s),h=Math.sin(s),p=Math.cos(l),g=Math.sin(l),v=Math.cos(f),m=Math.sin(f);if(e.order==="XYZ"){const _=d*v,M=d*m,b=h*v,T=h*m;i[0]=p*v,i[4]=-p*m,i[8]=g,i[1]=M+b*g,i[5]=_-T*g,i[9]=-h*p,i[2]=T-_*g,i[6]=b+M*g,i[10]=d*p}else if(e.order==="YXZ"){const _=p*v,M=p*m,b=g*v,T=g*m;i[0]=_+T*h,i[4]=b*h-M,i[8]=d*g,i[1]=d*m,i[5]=d*v,i[9]=-h,i[2]=M*h-b,i[6]=T+_*h,i[10]=d*p}else if(e.order==="ZXY"){const _=p*v,M=p*m,b=g*v,T=g*m;i[0]=_-T*h,i[4]=-d*m,i[8]=b+M*h,i[1]=M+b*h,i[5]=d*v,i[9]=T-_*h,i[2]=-d*g,i[6]=h,i[10]=d*p}else if(e.order==="ZYX"){const _=d*v,M=d*m,b=h*v,T=h*m;i[0]=p*v,i[4]=b*g-M,i[8]=_*g+T,i[1]=p*m,i[5]=T*g+_,i[9]=M*g-b,i[2]=-g,i[6]=h*p,i[10]=d*p}else if(e.order==="YZX"){const _=d*p,M=d*g,b=h*p,T=h*g;i[0]=p*v,i[4]=T-_*m,i[8]=b*m+M,i[1]=m,i[5]=d*v,i[9]=-h*v,i[2]=-g*v,i[6]=M*m+b,i[10]=_-T*m}else if(e.order==="XZY"){const _=d*p,M=d*g,b=h*p,T=h*g;i[0]=p*v,i[4]=-m,i[8]=g*v,i[1]=_*m+T,i[5]=d*v,i[9]=M*m-b,i[2]=b*m-M,i[6]=h*v,i[10]=T*m+_}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(MT,e,bT)}lookAt(e,i,s){const l=this.elements;return ci.subVectors(e,i),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),sr.crossVectors(s,ci),sr.lengthSq()===0&&(Math.abs(s.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),sr.crossVectors(s,ci)),sr.normalize(),ru.crossVectors(ci,sr),l[0]=sr.x,l[4]=ru.x,l[8]=ci.x,l[1]=sr.y,l[5]=ru.y,l[9]=ci.y,l[2]=sr.z,l[6]=ru.z,l[10]=ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,f=this.elements,d=s[0],h=s[4],p=s[8],g=s[12],v=s[1],m=s[5],_=s[9],M=s[13],b=s[2],T=s[6],y=s[10],S=s[14],U=s[3],O=s[7],E=s[11],V=s[15],F=l[0],P=l[4],k=l[8],w=l[12],N=l[1],B=l[5],et=l[9],Y=l[13],H=l[2],st=l[6],G=l[10],at=l[14],J=l[3],xt=l[7],Mt=l[11],Ft=l[15];return f[0]=d*F+h*N+p*H+g*J,f[4]=d*P+h*B+p*st+g*xt,f[8]=d*k+h*et+p*G+g*Mt,f[12]=d*w+h*Y+p*at+g*Ft,f[1]=v*F+m*N+_*H+M*J,f[5]=v*P+m*B+_*st+M*xt,f[9]=v*k+m*et+_*G+M*Mt,f[13]=v*w+m*Y+_*at+M*Ft,f[2]=b*F+T*N+y*H+S*J,f[6]=b*P+T*B+y*st+S*xt,f[10]=b*k+T*et+y*G+S*Mt,f[14]=b*w+T*Y+y*at+S*Ft,f[3]=U*F+O*N+E*H+V*J,f[7]=U*P+O*B+E*st+V*xt,f[11]=U*k+O*et+E*G+V*Mt,f[15]=U*w+O*Y+E*at+V*Ft,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],f=e[12],d=e[1],h=e[5],p=e[9],g=e[13],v=e[2],m=e[6],_=e[10],M=e[14],b=e[3],T=e[7],y=e[11],S=e[15];return b*(+f*p*m-l*g*m-f*h*_+s*g*_+l*h*M-s*p*M)+T*(+i*p*M-i*g*_+f*d*_-l*d*M+l*g*v-f*p*v)+y*(+i*g*m-i*h*M-f*d*m+s*d*M+f*h*v-s*g*v)+S*(-l*h*v-i*p*m+i*h*_+l*d*m-s*d*_+s*p*v)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],d=e[4],h=e[5],p=e[6],g=e[7],v=e[8],m=e[9],_=e[10],M=e[11],b=e[12],T=e[13],y=e[14],S=e[15],U=m*y*g-T*_*g+T*p*M-h*y*M-m*p*S+h*_*S,O=b*_*g-v*y*g-b*p*M+d*y*M+v*p*S-d*_*S,E=v*T*g-b*m*g+b*h*M-d*T*M-v*h*S+d*m*S,V=b*m*p-v*T*p-b*h*_+d*T*_+v*h*y-d*m*y,F=i*U+s*O+l*E+f*V;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/F;return e[0]=U*P,e[1]=(T*_*f-m*y*f-T*l*M+s*y*M+m*l*S-s*_*S)*P,e[2]=(h*y*f-T*p*f+T*l*g-s*y*g-h*l*S+s*p*S)*P,e[3]=(m*p*f-h*_*f-m*l*g+s*_*g+h*l*M-s*p*M)*P,e[4]=O*P,e[5]=(v*y*f-b*_*f+b*l*M-i*y*M-v*l*S+i*_*S)*P,e[6]=(b*p*f-d*y*f-b*l*g+i*y*g+d*l*S-i*p*S)*P,e[7]=(d*_*f-v*p*f+v*l*g-i*_*g-d*l*M+i*p*M)*P,e[8]=E*P,e[9]=(b*m*f-v*T*f-b*s*M+i*T*M+v*s*S-i*m*S)*P,e[10]=(d*T*f-b*h*f+b*s*g-i*T*g-d*s*S+i*h*S)*P,e[11]=(v*h*f-d*m*f-v*s*g+i*m*g+d*s*M-i*h*M)*P,e[12]=V*P,e[13]=(v*T*l-b*m*l+b*s*_-i*T*_-v*s*y+i*m*y)*P,e[14]=(b*h*l-d*T*l-b*s*p+i*T*p+d*s*y-i*h*y)*P,e[15]=(d*m*l-v*h*l+v*s*p-i*m*p-d*s*_+i*h*_)*P,this}scale(e){const i=this.elements,s=e.x,l=e.y,f=e.z;return i[0]*=s,i[4]*=l,i[8]*=f,i[1]*=s,i[5]*=l,i[9]*=f,i[2]*=s,i[6]*=l,i[10]*=f,i[3]*=s,i[7]*=l,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),f=1-s,d=e.x,h=e.y,p=e.z,g=f*d,v=f*h;return this.set(g*d+s,g*h-l*p,g*p+l*h,0,g*h+l*p,v*h+s,v*p-l*d,0,g*p-l*h,v*p+l*d,f*p*p+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,f,d){return this.set(1,s,f,0,e,1,d,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,f=i._x,d=i._y,h=i._z,p=i._w,g=f+f,v=d+d,m=h+h,_=f*g,M=f*v,b=f*m,T=d*v,y=d*m,S=h*m,U=p*g,O=p*v,E=p*m,V=s.x,F=s.y,P=s.z;return l[0]=(1-(T+S))*V,l[1]=(M+E)*V,l[2]=(b-O)*V,l[3]=0,l[4]=(M-E)*F,l[5]=(1-(_+S))*F,l[6]=(y+U)*F,l[7]=0,l[8]=(b+O)*P,l[9]=(y-U)*P,l[10]=(1-(_+T))*P,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;let f=Xs.set(l[0],l[1],l[2]).length();const d=Xs.set(l[4],l[5],l[6]).length(),h=Xs.set(l[8],l[9],l[10]).length();this.determinant()<0&&(f=-f),e.x=l[12],e.y=l[13],e.z=l[14],Di.copy(this);const g=1/f,v=1/d,m=1/h;return Di.elements[0]*=g,Di.elements[1]*=g,Di.elements[2]*=g,Di.elements[4]*=v,Di.elements[5]*=v,Di.elements[6]*=v,Di.elements[8]*=m,Di.elements[9]*=m,Di.elements[10]*=m,i.setFromRotationMatrix(Di),s.x=f,s.y=d,s.z=h,this}makePerspective(e,i,s,l,f,d,h=Aa){const p=this.elements,g=2*f/(i-e),v=2*f/(s-l),m=(i+e)/(i-e),_=(s+l)/(s-l);let M,b;if(h===Aa)M=-(d+f)/(d-f),b=-2*d*f/(d-f);else if(h===Du)M=-d/(d-f),b=-d*f/(d-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=g,p[4]=0,p[8]=m,p[12]=0,p[1]=0,p[5]=v,p[9]=_,p[13]=0,p[2]=0,p[6]=0,p[10]=M,p[14]=b,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,s,l,f,d,h=Aa){const p=this.elements,g=1/(i-e),v=1/(s-l),m=1/(d-f),_=(i+e)*g,M=(s+l)*v;let b,T;if(h===Aa)b=(d+f)*m,T=-2*m;else if(h===Du)b=f*m,T=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=2*g,p[4]=0,p[8]=0,p[12]=-_,p[1]=0,p[5]=2*v,p[9]=0,p[13]=-M,p[2]=0,p[6]=0,p[10]=T,p[14]=-b,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const Xs=new rt,Di=new en,MT=new rt(0,0,0),bT=new rt(1,1,1),sr=new rt,ru=new rt,ci=new rt,G_=new en,V_=new Rl;class $i{constructor(e=0,i=0,s=0,l=$i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,f=l[0],d=l[4],h=l[8],p=l[1],g=l[5],v=l[9],m=l[2],_=l[6],M=l[10];switch(i){case"XYZ":this._y=Math.asin(Re(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-v,M),this._z=Math.atan2(-d,f)):(this._x=Math.atan2(_,g),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(h,M),this._z=Math.atan2(p,g)):(this._y=Math.atan2(-m,f),this._z=0);break;case"ZXY":this._x=Math.asin(Re(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-m,M),this._z=Math.atan2(-d,g)):(this._y=0,this._z=Math.atan2(p,f));break;case"ZYX":this._y=Math.asin(-Re(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(_,M),this._z=Math.atan2(p,f)):(this._x=0,this._z=Math.atan2(-d,g));break;case"YZX":this._z=Math.asin(Re(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,g),this._y=Math.atan2(-m,f)):(this._x=0,this._y=Math.atan2(h,M));break;case"XZY":this._z=Math.asin(-Re(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(_,g),this._y=Math.atan2(h,f)):(this._x=Math.atan2(-v,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return G_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(G_,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return V_.setFromEuler(this),this.setFromQuaternion(V_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$i.DEFAULT_ORDER="XYZ";class p1{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ET=0;const j_=new rt,qs=new Rl,ya=new en,su=new rt,fl=new rt,TT=new rt,AT=new Rl,X_=new rt(1,0,0),q_=new rt(0,1,0),W_=new rt(0,0,1),Y_={type:"added"},wT={type:"removed"},Ws={type:"childadded",child:null},Lh={type:"childremoved",child:null};class In extends uo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ET++}),this.uuid=wl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=In.DEFAULT_UP.clone();const e=new rt,i=new $i,s=new Rl,l=new rt(1,1,1);function f(){s.setFromEuler(i,!1)}function d(){i.setFromQuaternion(s,void 0,!1)}i._onChange(f),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new en},normalMatrix:{value:new he}}),this.matrix=new en,this.matrixWorld=new en,this.matrixAutoUpdate=In.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new p1,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return qs.setFromAxisAngle(e,i),this.quaternion.multiply(qs),this}rotateOnWorldAxis(e,i){return qs.setFromAxisAngle(e,i),this.quaternion.premultiply(qs),this}rotateX(e){return this.rotateOnAxis(X_,e)}rotateY(e){return this.rotateOnAxis(q_,e)}rotateZ(e){return this.rotateOnAxis(W_,e)}translateOnAxis(e,i){return j_.copy(e).applyQuaternion(this.quaternion),this.position.add(j_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(X_,e)}translateY(e){return this.translateOnAxis(q_,e)}translateZ(e){return this.translateOnAxis(W_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ya.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?su.copy(e):su.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),fl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ya.lookAt(fl,su,this.up):ya.lookAt(su,fl,this.up),this.quaternion.setFromRotationMatrix(ya),l&&(ya.extractRotation(l.matrixWorld),qs.setFromRotationMatrix(ya),this.quaternion.premultiply(qs.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Y_),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(wT),Lh.child=e,this.dispatchEvent(Lh),Lh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ya.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ya.multiply(e.parent.matrixWorld)),e.applyMatrix4(ya),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Y_),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const d=this.children[s].getObjectByProperty(e,i);if(d!==void 0)return d}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let f=0,d=l.length;f<d;f++)l[f].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fl,e,TT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fl,AT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let f=0,d=l.length;f<d;f++)l[f].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?{min:h.boundingBox.min.toArray(),max:h.boundingBox.max.toArray()}:void 0,boundingSphere:h.boundingSphere?{radius:h.boundingSphere.radius,center:h.boundingSphere.center.toArray()}:void 0})),l.instanceInfo=this._instanceInfo.map(h=>({...h})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere={center:this.boundingSphere.center.toArray(),radius:this.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:this.boundingBox.min.toArray(),max:this.boundingBox.max.toArray()}));function f(h,p){return h[p.uuid]===void 0&&(h[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=f(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const p=h.shapes;if(Array.isArray(p))for(let g=0,v=p.length;g<v;g++){const m=p[g];f(e.shapes,m)}else f(e.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let p=0,g=this.material.length;p<g;p++)h.push(f(e.materials,this.material[p]));l.material=h}else l.material=f(e.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const p=this.animations[h];l.animations.push(f(e.animations,p))}}if(i){const h=d(e.geometries),p=d(e.materials),g=d(e.textures),v=d(e.images),m=d(e.shapes),_=d(e.skeletons),M=d(e.animations),b=d(e.nodes);h.length>0&&(s.geometries=h),p.length>0&&(s.materials=p),g.length>0&&(s.textures=g),v.length>0&&(s.images=v),m.length>0&&(s.shapes=m),_.length>0&&(s.skeletons=_),M.length>0&&(s.animations=M),b.length>0&&(s.nodes=b)}return s.object=l,s;function d(h){const p=[];for(const g in h){const v=h[g];delete v.metadata,p.push(v)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}In.DEFAULT_UP=new rt(0,1,0);In.DEFAULT_MATRIX_AUTO_UPDATE=!0;In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ui=new rt,Sa=new rt,Oh=new rt,Ma=new rt,Ys=new rt,Zs=new rt,Z_=new rt,Ih=new rt,Ph=new rt,zh=new rt,Bh=new rn,Fh=new rn,Hh=new rn;class Li{constructor(e=new rt,i=new rt,s=new rt){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),Ui.subVectors(e,i),l.cross(Ui);const f=l.lengthSq();return f>0?l.multiplyScalar(1/Math.sqrt(f)):l.set(0,0,0)}static getBarycoord(e,i,s,l,f){Ui.subVectors(l,i),Sa.subVectors(s,i),Oh.subVectors(e,i);const d=Ui.dot(Ui),h=Ui.dot(Sa),p=Ui.dot(Oh),g=Sa.dot(Sa),v=Sa.dot(Oh),m=d*g-h*h;if(m===0)return f.set(0,0,0),null;const _=1/m,M=(g*p-h*v)*_,b=(d*v-h*p)*_;return f.set(1-M-b,b,M)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,Ma)===null?!1:Ma.x>=0&&Ma.y>=0&&Ma.x+Ma.y<=1}static getInterpolation(e,i,s,l,f,d,h,p){return this.getBarycoord(e,i,s,l,Ma)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(f,Ma.x),p.addScaledVector(d,Ma.y),p.addScaledVector(h,Ma.z),p)}static getInterpolatedAttribute(e,i,s,l,f,d){return Bh.setScalar(0),Fh.setScalar(0),Hh.setScalar(0),Bh.fromBufferAttribute(e,i),Fh.fromBufferAttribute(e,s),Hh.fromBufferAttribute(e,l),d.setScalar(0),d.addScaledVector(Bh,f.x),d.addScaledVector(Fh,f.y),d.addScaledVector(Hh,f.z),d}static isFrontFacing(e,i,s,l){return Ui.subVectors(s,i),Sa.subVectors(e,i),Ui.cross(Sa).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ui.subVectors(this.c,this.b),Sa.subVectors(this.a,this.b),Ui.cross(Sa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Li.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Li.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,f){return Li.getInterpolation(e,this.a,this.b,this.c,i,s,l,f)}containsPoint(e){return Li.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Li.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,f=this.c;let d,h;Ys.subVectors(l,s),Zs.subVectors(f,s),Ih.subVectors(e,s);const p=Ys.dot(Ih),g=Zs.dot(Ih);if(p<=0&&g<=0)return i.copy(s);Ph.subVectors(e,l);const v=Ys.dot(Ph),m=Zs.dot(Ph);if(v>=0&&m<=v)return i.copy(l);const _=p*m-v*g;if(_<=0&&p>=0&&v<=0)return d=p/(p-v),i.copy(s).addScaledVector(Ys,d);zh.subVectors(e,f);const M=Ys.dot(zh),b=Zs.dot(zh);if(b>=0&&M<=b)return i.copy(f);const T=M*g-p*b;if(T<=0&&g>=0&&b<=0)return h=g/(g-b),i.copy(s).addScaledVector(Zs,h);const y=v*b-M*m;if(y<=0&&m-v>=0&&M-b>=0)return Z_.subVectors(f,l),h=(m-v)/(m-v+(M-b)),i.copy(l).addScaledVector(Z_,h);const S=1/(y+T+_);return d=T*S,h=_*S,i.copy(s).addScaledVector(Ys,d).addScaledVector(Zs,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const m1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},or={h:0,s:0,l:0},ou={h:0,s:0,l:0};function kh(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Te{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Mi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Le.toWorkingColorSpace(this,i),this}setRGB(e,i,s,l=Le.workingColorSpace){return this.r=e,this.g=i,this.b=s,Le.toWorkingColorSpace(this,l),this}setHSL(e,i,s,l=Le.workingColorSpace){if(e=uT(e,1),i=Re(i,0,1),s=Re(s,0,1),i===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+i):s+i-s*i,d=2*s-f;this.r=kh(d,f,e+1/3),this.g=kh(d,f,e),this.b=kh(d,f,e-1/3)}return Le.toWorkingColorSpace(this,l),this}setStyle(e,i=Mi){function s(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const d=l[1],h=l[2];switch(d){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,i);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=l[1],d=f.length;if(d===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(f,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Mi){const s=m1[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wa(e.r),this.g=wa(e.g),this.b=wa(e.b),this}copyLinearToSRGB(e){return this.r=io(e.r),this.g=io(e.g),this.b=io(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mi){return Le.fromWorkingColorSpace(Hn.copy(this),e),Math.round(Re(Hn.r*255,0,255))*65536+Math.round(Re(Hn.g*255,0,255))*256+Math.round(Re(Hn.b*255,0,255))}getHexString(e=Mi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Le.workingColorSpace){Le.fromWorkingColorSpace(Hn.copy(this),i);const s=Hn.r,l=Hn.g,f=Hn.b,d=Math.max(s,l,f),h=Math.min(s,l,f);let p,g;const v=(h+d)/2;if(h===d)p=0,g=0;else{const m=d-h;switch(g=v<=.5?m/(d+h):m/(2-d-h),d){case s:p=(l-f)/m+(l<f?6:0);break;case l:p=(f-s)/m+2;break;case f:p=(s-l)/m+4;break}p/=6}return e.h=p,e.s=g,e.l=v,e}getRGB(e,i=Le.workingColorSpace){return Le.fromWorkingColorSpace(Hn.copy(this),i),e.r=Hn.r,e.g=Hn.g,e.b=Hn.b,e}getStyle(e=Mi){Le.fromWorkingColorSpace(Hn.copy(this),e);const i=Hn.r,s=Hn.g,l=Hn.b;return e!==Mi?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(or),this.setHSL(or.h+e,or.s+i,or.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(or),e.getHSL(ou);const s=Eh(or.h,ou.h,i),l=Eh(or.s,ou.s,i),f=Eh(or.l,ou.l,i);return this.setHSL(s,l,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,f=e.elements;return this.r=f[0]*i+f[3]*s+f[6]*l,this.g=f[1]*i+f[4]*s+f[7]*l,this.b=f[2]*i+f[5]*s+f[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Hn=new Te;Te.NAMES=m1;let RT=0;class fo extends uo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:RT++}),this.uuid=wl(),this.name="",this.type="Material",this.blending=no,this.side=dr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ap,this.blendDst=rp,this.blendEquation=qr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=ro,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=I_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hs,this.stencilZFail=Hs,this.stencilZPass=Hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==no&&(s.blending=this.blending),this.side!==dr&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==ap&&(s.blendSrc=this.blendSrc),this.blendDst!==rp&&(s.blendDst=this.blendDst),this.blendEquation!==qr&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==ro&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==I_&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hs&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Hs&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Hs&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(f){const d=[];for(const h in f){const p=f[h];delete p.metadata,d.push(p)}return d}if(i){const f=l(e.textures),d=l(e.images);f.length>0&&(s.textures=f),d.length>0&&(s.images=d)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let f=0;f!==l;++f)s[f]=i[f].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class g1 extends fo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=$x,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const dn=new rt,lu=new Ie;let CT=0;class Qi{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:CT++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=P_,this.updateRanges=[],this.gpuType=Ta,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,f=this.itemSize;l<f;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)lu.fromBufferAttribute(this,i),lu.applyMatrix3(e),this.setXY(i,lu.x,lu.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)dn.fromBufferAttribute(this,i),dn.applyMatrix3(e),this.setXYZ(i,dn.x,dn.y,dn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)dn.fromBufferAttribute(this,i),dn.applyMatrix4(e),this.setXYZ(i,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)dn.fromBufferAttribute(this,i),dn.applyNormalMatrix(e),this.setXYZ(i,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)dn.fromBufferAttribute(this,i),dn.transformDirection(e),this.setXYZ(i,dn.x,dn.y,dn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=ll(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=Jn(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=ll(i,this.array)),i}setX(e,i){return this.normalized&&(i=Jn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=ll(i,this.array)),i}setY(e,i){return this.normalized&&(i=Jn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=ll(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Jn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=ll(i,this.array)),i}setW(e,i){return this.normalized&&(i=Jn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=Jn(i,this.array),s=Jn(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=Jn(i,this.array),s=Jn(s,this.array),l=Jn(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,f){return e*=this.itemSize,this.normalized&&(i=Jn(i,this.array),s=Jn(s,this.array),l=Jn(l,this.array),f=Jn(f,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==P_&&(e.usage=this.usage),e}}class v1 extends Qi{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class _1 extends Qi{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class hn extends Qi{constructor(e,i,s){super(new Float32Array(e),i,s)}}let NT=0;const Si=new en,Gh=new In,Ks=new rt,ui=new Cl,dl=new Cl,An=new rt;class bi extends uo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:NT++}),this.uuid=wl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(f1(e)?_1:v1)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new he().getNormalMatrix(e);s.applyNormalMatrix(f),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Si.makeRotationFromQuaternion(e),this.applyMatrix4(Si),this}rotateX(e){return Si.makeRotationX(e),this.applyMatrix4(Si),this}rotateY(e){return Si.makeRotationY(e),this.applyMatrix4(Si),this}rotateZ(e){return Si.makeRotationZ(e),this.applyMatrix4(Si),this}translate(e,i,s){return Si.makeTranslation(e,i,s),this.applyMatrix4(Si),this}scale(e,i,s){return Si.makeScale(e,i,s),this.applyMatrix4(Si),this}lookAt(e){return Gh.lookAt(e),Gh.updateMatrix(),this.applyMatrix4(Gh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,f=e.length;l<f;l++){const d=e[l];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new hn(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const f=e[l];i.setXYZ(l,f.x,f.y,f.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new rt(-1/0,-1/0,-1/0),new rt(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const f=i[s];ui.setFromBufferAttribute(f),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zu);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new rt,1/0);return}if(e){const s=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),i)for(let f=0,d=i.length;f<d;f++){const h=i[f];dl.setFromBufferAttribute(h),this.morphTargetsRelative?(An.addVectors(ui.min,dl.min),ui.expandByPoint(An),An.addVectors(ui.max,dl.max),ui.expandByPoint(An)):(ui.expandByPoint(dl.min),ui.expandByPoint(dl.max))}ui.getCenter(s);let l=0;for(let f=0,d=e.count;f<d;f++)An.fromBufferAttribute(e,f),l=Math.max(l,s.distanceToSquared(An));if(i)for(let f=0,d=i.length;f<d;f++){const h=i[f],p=this.morphTargetsRelative;for(let g=0,v=h.count;g<v;g++)An.fromBufferAttribute(h,g),p&&(Ks.fromBufferAttribute(e,g),An.add(Ks)),l=Math.max(l,s.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,f=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qi(new Float32Array(4*s.count),4));const d=this.getAttribute("tangent"),h=[],p=[];for(let k=0;k<s.count;k++)h[k]=new rt,p[k]=new rt;const g=new rt,v=new rt,m=new rt,_=new Ie,M=new Ie,b=new Ie,T=new rt,y=new rt;function S(k,w,N){g.fromBufferAttribute(s,k),v.fromBufferAttribute(s,w),m.fromBufferAttribute(s,N),_.fromBufferAttribute(f,k),M.fromBufferAttribute(f,w),b.fromBufferAttribute(f,N),v.sub(g),m.sub(g),M.sub(_),b.sub(_);const B=1/(M.x*b.y-b.x*M.y);isFinite(B)&&(T.copy(v).multiplyScalar(b.y).addScaledVector(m,-M.y).multiplyScalar(B),y.copy(m).multiplyScalar(M.x).addScaledVector(v,-b.x).multiplyScalar(B),h[k].add(T),h[w].add(T),h[N].add(T),p[k].add(y),p[w].add(y),p[N].add(y))}let U=this.groups;U.length===0&&(U=[{start:0,count:e.count}]);for(let k=0,w=U.length;k<w;++k){const N=U[k],B=N.start,et=N.count;for(let Y=B,H=B+et;Y<H;Y+=3)S(e.getX(Y+0),e.getX(Y+1),e.getX(Y+2))}const O=new rt,E=new rt,V=new rt,F=new rt;function P(k){V.fromBufferAttribute(l,k),F.copy(V);const w=h[k];O.copy(w),O.sub(V.multiplyScalar(V.dot(w))).normalize(),E.crossVectors(F,w);const B=E.dot(p[k])<0?-1:1;d.setXYZW(k,O.x,O.y,O.z,B)}for(let k=0,w=U.length;k<w;++k){const N=U[k],B=N.start,et=N.count;for(let Y=B,H=B+et;Y<H;Y+=3)P(e.getX(Y+0)),P(e.getX(Y+1)),P(e.getX(Y+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Qi(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let _=0,M=s.count;_<M;_++)s.setXYZ(_,0,0,0);const l=new rt,f=new rt,d=new rt,h=new rt,p=new rt,g=new rt,v=new rt,m=new rt;if(e)for(let _=0,M=e.count;_<M;_+=3){const b=e.getX(_+0),T=e.getX(_+1),y=e.getX(_+2);l.fromBufferAttribute(i,b),f.fromBufferAttribute(i,T),d.fromBufferAttribute(i,y),v.subVectors(d,f),m.subVectors(l,f),v.cross(m),h.fromBufferAttribute(s,b),p.fromBufferAttribute(s,T),g.fromBufferAttribute(s,y),h.add(v),p.add(v),g.add(v),s.setXYZ(b,h.x,h.y,h.z),s.setXYZ(T,p.x,p.y,p.z),s.setXYZ(y,g.x,g.y,g.z)}else for(let _=0,M=i.count;_<M;_+=3)l.fromBufferAttribute(i,_+0),f.fromBufferAttribute(i,_+1),d.fromBufferAttribute(i,_+2),v.subVectors(d,f),m.subVectors(l,f),v.cross(m),s.setXYZ(_+0,v.x,v.y,v.z),s.setXYZ(_+1,v.x,v.y,v.z),s.setXYZ(_+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)An.fromBufferAttribute(e,i),An.normalize(),e.setXYZ(i,An.x,An.y,An.z)}toNonIndexed(){function e(h,p){const g=h.array,v=h.itemSize,m=h.normalized,_=new g.constructor(p.length*v);let M=0,b=0;for(let T=0,y=p.length;T<y;T++){h.isInterleavedBufferAttribute?M=p[T]*h.data.stride+h.offset:M=p[T]*v;for(let S=0;S<v;S++)_[b++]=g[M++]}return new Qi(_,v,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new bi,s=this.index.array,l=this.attributes;for(const h in l){const p=l[h],g=e(p,s);i.setAttribute(h,g)}const f=this.morphAttributes;for(const h in f){const p=[],g=f[h];for(let v=0,m=g.length;v<m;v++){const _=g[v],M=e(_,s);p.push(M)}i.morphAttributes[h]=p}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,p=d.length;h<p;h++){const g=d[h];i.addGroup(g.start,g.count,g.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const g in p)p[g]!==void 0&&(e[g]=p[g]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const g=s[p];e.data.attributes[p]=g.toJSON(e.data)}const l={};let f=!1;for(const p in this.morphAttributes){const g=this.morphAttributes[p],v=[];for(let m=0,_=g.length;m<_;m++){const M=g[m];v.push(M.toJSON(e.data))}v.length>0&&(l[p]=v,f=!0)}f&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere={center:h.center.toArray(),radius:h.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const l=e.attributes;for(const g in l){const v=l[g];this.setAttribute(g,v.clone(i))}const f=e.morphAttributes;for(const g in f){const v=[],m=f[g];for(let _=0,M=m.length;_<M;_++)v.push(m[_].clone(i));this.morphAttributes[g]=v}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let g=0,v=d.length;g<v;g++){const m=d[g];this.addGroup(m.start,m.count,m.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const K_=new en,Hr=new h1,cu=new zu,Q_=new rt,uu=new rt,fu=new rt,du=new rt,Vh=new rt,hu=new rt,J_=new rt,pu=new rt;class Ii extends In{constructor(e=new bi,i=new g1){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=l.length;f<d;f++){const h=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,f=s.morphAttributes.position,d=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const h=this.morphTargetInfluences;if(f&&h){hu.set(0,0,0);for(let p=0,g=f.length;p<g;p++){const v=h[p],m=f[p];v!==0&&(Vh.fromBufferAttribute(m,e),d?hu.addScaledVector(Vh,v):hu.addScaledVector(Vh.sub(i),v))}i.add(hu)}return i}raycast(e,i){const s=this.geometry,l=this.material,f=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),cu.copy(s.boundingSphere),cu.applyMatrix4(f),Hr.copy(e.ray).recast(e.near),!(cu.containsPoint(Hr.origin)===!1&&(Hr.intersectSphere(cu,Q_)===null||Hr.origin.distanceToSquared(Q_)>(e.far-e.near)**2))&&(K_.copy(f).invert(),Hr.copy(e.ray).applyMatrix4(K_),!(s.boundingBox!==null&&Hr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,Hr)))}_computeIntersections(e,i,s){let l;const f=this.geometry,d=this.material,h=f.index,p=f.attributes.position,g=f.attributes.uv,v=f.attributes.uv1,m=f.attributes.normal,_=f.groups,M=f.drawRange;if(h!==null)if(Array.isArray(d))for(let b=0,T=_.length;b<T;b++){const y=_[b],S=d[y.materialIndex],U=Math.max(y.start,M.start),O=Math.min(h.count,Math.min(y.start+y.count,M.start+M.count));for(let E=U,V=O;E<V;E+=3){const F=h.getX(E),P=h.getX(E+1),k=h.getX(E+2);l=mu(this,S,e,s,g,v,m,F,P,k),l&&(l.faceIndex=Math.floor(E/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const b=Math.max(0,M.start),T=Math.min(h.count,M.start+M.count);for(let y=b,S=T;y<S;y+=3){const U=h.getX(y),O=h.getX(y+1),E=h.getX(y+2);l=mu(this,d,e,s,g,v,m,U,O,E),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(d))for(let b=0,T=_.length;b<T;b++){const y=_[b],S=d[y.materialIndex],U=Math.max(y.start,M.start),O=Math.min(p.count,Math.min(y.start+y.count,M.start+M.count));for(let E=U,V=O;E<V;E+=3){const F=E,P=E+1,k=E+2;l=mu(this,S,e,s,g,v,m,F,P,k),l&&(l.faceIndex=Math.floor(E/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const b=Math.max(0,M.start),T=Math.min(p.count,M.start+M.count);for(let y=b,S=T;y<S;y+=3){const U=y,O=y+1,E=y+2;l=mu(this,d,e,s,g,v,m,U,O,E),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}}}function DT(o,e,i,s,l,f,d,h){let p;if(e.side===$n?p=s.intersectTriangle(d,f,l,!0,h):p=s.intersectTriangle(l,f,d,e.side===dr,h),p===null)return null;pu.copy(h),pu.applyMatrix4(o.matrixWorld);const g=i.ray.origin.distanceTo(pu);return g<i.near||g>i.far?null:{distance:g,point:pu.clone(),object:o}}function mu(o,e,i,s,l,f,d,h,p,g){o.getVertexPosition(h,uu),o.getVertexPosition(p,fu),o.getVertexPosition(g,du);const v=DT(o,e,i,s,uu,fu,du,J_);if(v){const m=new rt;Li.getBarycoord(J_,uu,fu,du,m),l&&(v.uv=Li.getInterpolatedAttribute(l,h,p,g,m,new Ie)),f&&(v.uv1=Li.getInterpolatedAttribute(f,h,p,g,m,new Ie)),d&&(v.normal=Li.getInterpolatedAttribute(d,h,p,g,m,new rt),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const _={a:h,b:p,c:g,normal:new rt,materialIndex:0};Li.getNormal(uu,fu,du,_.normal),v.face=_,v.barycoord=m}return v}class ho extends bi{constructor(e=1,i=1,s=1,l=1,f=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:f,depthSegments:d};const h=this;l=Math.floor(l),f=Math.floor(f),d=Math.floor(d);const p=[],g=[],v=[],m=[];let _=0,M=0;b("z","y","x",-1,-1,s,i,e,d,f,0),b("z","y","x",1,-1,s,i,-e,d,f,1),b("x","z","y",1,1,e,s,i,l,d,2),b("x","z","y",1,-1,e,s,-i,l,d,3),b("x","y","z",1,-1,e,i,s,l,f,4),b("x","y","z",-1,-1,e,i,-s,l,f,5),this.setIndex(p),this.setAttribute("position",new hn(g,3)),this.setAttribute("normal",new hn(v,3)),this.setAttribute("uv",new hn(m,2));function b(T,y,S,U,O,E,V,F,P,k,w){const N=E/P,B=V/k,et=E/2,Y=V/2,H=F/2,st=P+1,G=k+1;let at=0,J=0;const xt=new rt;for(let Mt=0;Mt<G;Mt++){const Ft=Mt*B-Y;for(let te=0;te<st;te++){const ge=te*N-et;xt[T]=ge*U,xt[y]=Ft*O,xt[S]=H,g.push(xt.x,xt.y,xt.z),xt[T]=0,xt[y]=0,xt[S]=F>0?1:-1,v.push(xt.x,xt.y,xt.z),m.push(te/P),m.push(1-Mt/k),at+=1}}for(let Mt=0;Mt<k;Mt++)for(let Ft=0;Ft<P;Ft++){const te=_+Ft+st*Mt,ge=_+Ft+st*(Mt+1),L=_+(Ft+1)+st*(Mt+1),Q=_+(Ft+1)+st*Mt;p.push(te,ge,Q),p.push(ge,L,Q),J+=6}h.addGroup(M,J,w),M+=J,_+=at}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ho(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function co(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone():Array.isArray(l)?e[i][s]=l.slice():e[i][s]=l}}return e}function Xn(o){const e={};for(let i=0;i<o.length;i++){const s=co(o[i]);for(const l in s)e[l]=s[l]}return e}function UT(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function x1(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Le.workingColorSpace}const LT={clone:co,merge:Xn};var OT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,IT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class hr extends fo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=OT,this.fragmentShader=IT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=co(e.uniforms),this.uniformsGroups=UT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class y1 extends In{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new en,this.projectionMatrix=new en,this.projectionMatrixInverse=new en,this.coordinateSystem=Aa}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const lr=new rt,$_=new Ie,tx=new Ie;class fi extends y1{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Vp*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(bh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vp*2*Math.atan(Math.tan(bh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){lr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(lr.x,lr.y).multiplyScalar(-e/lr.z),lr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(lr.x,lr.y).multiplyScalar(-e/lr.z)}getViewSize(e,i){return this.getViewBounds(e,$_,tx),i.subVectors(tx,$_)}setViewOffset(e,i,s,l,f,d){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(bh*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,f=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const p=d.fullWidth,g=d.fullHeight;f+=d.offsetX*l/p,i-=d.offsetY*s/g,l*=d.width/p,s*=d.height/g}const h=this.filmOffset;h!==0&&(f+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+l,i,i-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const Qs=-90,Js=1;class PT extends In{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new fi(Qs,Js,e,i);l.layers=this.layers,this.add(l);const f=new fi(Qs,Js,e,i);f.layers=this.layers,this.add(f);const d=new fi(Qs,Js,e,i);d.layers=this.layers,this.add(d);const h=new fi(Qs,Js,e,i);h.layers=this.layers,this.add(h);const p=new fi(Qs,Js,e,i);p.layers=this.layers,this.add(p);const g=new fi(Qs,Js,e,i);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,f,d,h,p]=i;for(const g of i)this.remove(g);if(e===Aa)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Du)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const g of i)this.add(g),g.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,d,h,p,g,v]=this.children,m=e.getRenderTarget(),_=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;const T=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,l),e.render(i,f),e.setRenderTarget(s,1,l),e.render(i,d),e.setRenderTarget(s,2,l),e.render(i,h),e.setRenderTarget(s,3,l),e.render(i,p),e.setRenderTarget(s,4,l),e.render(i,g),s.texture.generateMipmaps=T,e.setRenderTarget(s,5,l),e.render(i,v),e.setRenderTarget(m,_,M),e.xr.enabled=b,s.texture.needsPMREMUpdate=!0}}class S1 extends ti{constructor(e=[],i=so,s,l,f,d,h,p,g,v){super(e,i,s,l,f,d,h,p,g,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class zT extends Jr{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new S1(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Ki}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new ho(5,5,5),f=new hr({name:"CubemapFromEquirect",uniforms:co(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:$n,blending:ur});f.uniforms.tEquirect.value=i;const d=new Ii(l,f),h=i.minFilter;return i.minFilter===Zr&&(i.minFilter=Ki),new PT(1,10,this).update(e,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(e,i=!0,s=!0,l=!0){const f=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(i,s,l);e.setRenderTarget(f)}}class vl extends In{constructor(){super(),this.isGroup=!0,this.type="Group"}}const BT={type:"move"};class jh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new rt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new rt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new rt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new rt),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,f=null,d=null;const h=this._targetRay,p=this._grip,g=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(g&&e.hand){d=!0;for(const T of e.hand.values()){const y=i.getJointPose(T,s),S=this._getHandJoint(g,T);y!==null&&(S.matrix.fromArray(y.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=y.radius),S.visible=y!==null}const v=g.joints["index-finger-tip"],m=g.joints["thumb-tip"],_=v.position.distanceTo(m.position),M=.02,b=.005;g.inputState.pinching&&_>M+b?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!g.inputState.pinching&&_<=M-b&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,s),f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,f.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(f.linearVelocity)):p.hasLinearVelocity=!1,f.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(f.angularVelocity)):p.hasAngularVelocity=!1));h!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&f!==null&&(l=f),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(BT)))}return h!==null&&(h.visible=l!==null),p!==null&&(p.visible=f!==null),g!==null&&(g.visible=d!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new vl;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}class M1 extends In{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $i,this.environmentIntensity=1,this.environmentRotation=new $i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Xh=new rt,FT=new rt,HT=new he;class jr{constructor(e=new rt(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=Xh.subVectors(s,i).cross(FT.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta(Xh),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/l;return f<0||f>1?null:i.copy(e.start).addScaledVector(s,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||HT.getNormalMatrix(e),l=this.coplanarPoint(Xh).applyMatrix4(e),f=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const kr=new zu,gu=new rt;class am{constructor(e=new jr,i=new jr,s=new jr,l=new jr,f=new jr,d=new jr){this.planes=[e,i,s,l,f,d]}set(e,i,s,l,f,d){const h=this.planes;return h[0].copy(e),h[1].copy(i),h[2].copy(s),h[3].copy(l),h[4].copy(f),h[5].copy(d),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=Aa){const s=this.planes,l=e.elements,f=l[0],d=l[1],h=l[2],p=l[3],g=l[4],v=l[5],m=l[6],_=l[7],M=l[8],b=l[9],T=l[10],y=l[11],S=l[12],U=l[13],O=l[14],E=l[15];if(s[0].setComponents(p-f,_-g,y-M,E-S).normalize(),s[1].setComponents(p+f,_+g,y+M,E+S).normalize(),s[2].setComponents(p+d,_+v,y+b,E+U).normalize(),s[3].setComponents(p-d,_-v,y-b,E-U).normalize(),s[4].setComponents(p-h,_-m,y-T,E-O).normalize(),i===Aa)s[5].setComponents(p+h,_+m,y+T,E+O).normalize();else if(i===Du)s[5].setComponents(h,m,T,O).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),kr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),kr.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(kr)}intersectsSprite(e){return kr.center.set(0,0,0),kr.radius=.7071067811865476,kr.applyMatrix4(e.matrixWorld),this.intersectsSphere(kr)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(gu.x=l.normal.x>0?e.max.x:e.min.x,gu.y=l.normal.y>0?e.max.y:e.min.y,gu.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(gu)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class b1 extends fo{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Lu=new rt,Ou=new rt,ex=new en,hl=new h1,vu=new zu,qh=new rt,nx=new rt;class kT extends In{constructor(e=new bi,i=new b1){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,s=[0];for(let l=1,f=i.count;l<f;l++)Lu.fromBufferAttribute(i,l-1),Ou.fromBufferAttribute(i,l),s[l]=s[l-1],s[l]+=Lu.distanceTo(Ou);e.setAttribute("lineDistance",new hn(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,i){const s=this.geometry,l=this.matrixWorld,f=e.params.Line.threshold,d=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),vu.copy(s.boundingSphere),vu.applyMatrix4(l),vu.radius+=f,e.ray.intersectsSphere(vu)===!1)return;ex.copy(l).invert(),hl.copy(e.ray).applyMatrix4(ex);const h=f/((this.scale.x+this.scale.y+this.scale.z)/3),p=h*h,g=this.isLineSegments?2:1,v=s.index,_=s.attributes.position;if(v!==null){const M=Math.max(0,d.start),b=Math.min(v.count,d.start+d.count);for(let T=M,y=b-1;T<y;T+=g){const S=v.getX(T),U=v.getX(T+1),O=_u(this,e,hl,p,S,U,T);O&&i.push(O)}if(this.isLineLoop){const T=v.getX(b-1),y=v.getX(M),S=_u(this,e,hl,p,T,y,b-1);S&&i.push(S)}}else{const M=Math.max(0,d.start),b=Math.min(_.count,d.start+d.count);for(let T=M,y=b-1;T<y;T+=g){const S=_u(this,e,hl,p,T,T+1,T);S&&i.push(S)}if(this.isLineLoop){const T=_u(this,e,hl,p,b-1,M,b-1);T&&i.push(T)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=l.length;f<d;f++){const h=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}}function _u(o,e,i,s,l,f,d){const h=o.geometry.attributes.position;if(Lu.fromBufferAttribute(h,l),Ou.fromBufferAttribute(h,f),i.distanceSqToSegment(Lu,Ou,qh,nx)>s)return;qh.applyMatrix4(o.matrixWorld);const g=e.ray.origin.distanceTo(qh);if(!(g<e.near||g>e.far))return{distance:g,point:nx.clone().applyMatrix4(o.matrixWorld),index:d,face:null,faceIndex:null,barycoord:null,object:o}}const ix=new rt,ax=new rt;class GT extends kT{constructor(e,i){super(e,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,s=[];for(let l=0,f=i.count;l<f;l+=2)ix.fromBufferAttribute(i,l),ax.fromBufferAttribute(i,l+1),s[l]=l===0?0:s[l-1],s[l+1]=s[l]+ix.distanceTo(ax);e.setAttribute("lineDistance",new hn(s,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class E1 extends ti{constructor(e,i,s=Qr,l,f,d,h=Pi,p=Pi,g,v=bl){if(v!==bl&&v!==El)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,l,f,d,h,p,v,s,g),this.isDepthTexture=!0,this.image={width:e,height:i},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new im(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class Bu extends bi{constructor(e=1,i=1,s=1,l=32,f=1,d=!1,h=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:s,radialSegments:l,heightSegments:f,openEnded:d,thetaStart:h,thetaLength:p};const g=this;l=Math.floor(l),f=Math.floor(f);const v=[],m=[],_=[],M=[];let b=0;const T=[],y=s/2;let S=0;U(),d===!1&&(e>0&&O(!0),i>0&&O(!1)),this.setIndex(v),this.setAttribute("position",new hn(m,3)),this.setAttribute("normal",new hn(_,3)),this.setAttribute("uv",new hn(M,2));function U(){const E=new rt,V=new rt;let F=0;const P=(i-e)/s;for(let k=0;k<=f;k++){const w=[],N=k/f,B=N*(i-e)+e;for(let et=0;et<=l;et++){const Y=et/l,H=Y*p+h,st=Math.sin(H),G=Math.cos(H);V.x=B*st,V.y=-N*s+y,V.z=B*G,m.push(V.x,V.y,V.z),E.set(st,P,G).normalize(),_.push(E.x,E.y,E.z),M.push(Y,1-N),w.push(b++)}T.push(w)}for(let k=0;k<l;k++)for(let w=0;w<f;w++){const N=T[w][k],B=T[w+1][k],et=T[w+1][k+1],Y=T[w][k+1];(e>0||w!==0)&&(v.push(N,B,Y),F+=3),(i>0||w!==f-1)&&(v.push(B,et,Y),F+=3)}g.addGroup(S,F,0),S+=F}function O(E){const V=b,F=new Ie,P=new rt;let k=0;const w=E===!0?e:i,N=E===!0?1:-1;for(let et=1;et<=l;et++)m.push(0,y*N,0),_.push(0,N,0),M.push(.5,.5),b++;const B=b;for(let et=0;et<=l;et++){const H=et/l*p+h,st=Math.cos(H),G=Math.sin(H);P.x=w*G,P.y=y*N,P.z=w*st,m.push(P.x,P.y,P.z),_.push(0,N,0),F.x=st*.5+.5,F.y=G*.5*N+.5,M.push(F.x,F.y),b++}for(let et=0;et<l;et++){const Y=V+et,H=B+et;E===!0?v.push(H,H+1,Y):v.push(H+1,H,Y),k+=3}g.addGroup(S,k,E===!0?1:2),S+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bu(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class rm extends Bu{constructor(e=1,i=1,s=32,l=1,f=!1,d=0,h=Math.PI*2){super(0,e,i,s,l,f,d,h),this.type="ConeGeometry",this.parameters={radius:e,height:i,radialSegments:s,heightSegments:l,openEnded:f,thetaStart:d,thetaLength:h}}static fromJSON(e){return new rm(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Fu extends bi{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const f=e/2,d=i/2,h=Math.floor(s),p=Math.floor(l),g=h+1,v=p+1,m=e/h,_=i/p,M=[],b=[],T=[],y=[];for(let S=0;S<v;S++){const U=S*_-d;for(let O=0;O<g;O++){const E=O*m-f;b.push(E,-U,0),T.push(0,0,1),y.push(O/h),y.push(1-S/p)}}for(let S=0;S<p;S++)for(let U=0;U<h;U++){const O=U+g*S,E=U+g*(S+1),V=U+1+g*(S+1),F=U+1+g*S;M.push(O,E,F),M.push(E,V,F)}this.setIndex(M),this.setAttribute("position",new hn(b,3)),this.setAttribute("normal",new hn(T,3)),this.setAttribute("uv",new hn(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fu(e.width,e.height,e.widthSegments,e.heightSegments)}}class Hu extends bi{constructor(e=1,i=32,s=16,l=0,f=Math.PI*2,d=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:s,phiStart:l,phiLength:f,thetaStart:d,thetaLength:h},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const p=Math.min(d+h,Math.PI);let g=0;const v=[],m=new rt,_=new rt,M=[],b=[],T=[],y=[];for(let S=0;S<=s;S++){const U=[],O=S/s;let E=0;S===0&&d===0?E=.5/i:S===s&&p===Math.PI&&(E=-.5/i);for(let V=0;V<=i;V++){const F=V/i;m.x=-e*Math.cos(l+F*f)*Math.sin(d+O*h),m.y=e*Math.cos(d+O*h),m.z=e*Math.sin(l+F*f)*Math.sin(d+O*h),b.push(m.x,m.y,m.z),_.copy(m).normalize(),T.push(_.x,_.y,_.z),y.push(F+E,1-O),U.push(g++)}v.push(U)}for(let S=0;S<s;S++)for(let U=0;U<i;U++){const O=v[S][U+1],E=v[S][U],V=v[S+1][U],F=v[S+1][U+1];(S!==0||d>0)&&M.push(O,E,F),(S!==s-1||p<Math.PI)&&M.push(E,V,F)}this.setIndex(M),this.setAttribute("position",new hn(b,3)),this.setAttribute("normal",new hn(T,3)),this.setAttribute("uv",new hn(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hu(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class sm extends bi{constructor(e=1,i=.4,s=12,l=48,f=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:i,radialSegments:s,tubularSegments:l,arc:f},s=Math.floor(s),l=Math.floor(l);const d=[],h=[],p=[],g=[],v=new rt,m=new rt,_=new rt;for(let M=0;M<=s;M++)for(let b=0;b<=l;b++){const T=b/l*f,y=M/s*Math.PI*2;m.x=(e+i*Math.cos(y))*Math.cos(T),m.y=(e+i*Math.cos(y))*Math.sin(T),m.z=i*Math.sin(y),h.push(m.x,m.y,m.z),v.x=e*Math.cos(T),v.y=e*Math.sin(T),_.subVectors(m,v).normalize(),p.push(_.x,_.y,_.z),g.push(b/l),g.push(M/s)}for(let M=1;M<=s;M++)for(let b=1;b<=l;b++){const T=(l+1)*M+b-1,y=(l+1)*(M-1)+b-1,S=(l+1)*(M-1)+b,U=(l+1)*M+b;d.push(T,y,U),d.push(y,S,U)}this.setIndex(d),this.setAttribute("position",new hn(h,3)),this.setAttribute("normal",new hn(p,3)),this.setAttribute("uv",new hn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sm(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class T1 extends fo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=c1,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class VT extends fo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tT,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class jT extends fo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class A1 extends In{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}const Wh=new en,rx=new rt,sx=new rt;class XT{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ie(512,512),this.mapType=Ji,this.map=null,this.mapPass=null,this.matrix=new en,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new am,this._frameExtents=new Ie(1,1),this._viewportCount=1,this._viewports=[new rn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,s=this.matrix;rx.setFromMatrixPosition(e.matrixWorld),i.position.copy(rx),sx.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(sx),i.updateMatrixWorld(),Wh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wh),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(Wh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class w1 extends y1{constructor(e=-1,i=1,s=1,l=-1,f=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=f,this.far=d,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,f,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let f=s-e,d=s+e,h=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=g*this.view.offsetX,d=f+g*this.view.width,h-=v*this.view.offsetY,p=h-v*this.view.height}this.projectionMatrix.makeOrthographic(f,d,h,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class qT extends XT{constructor(){super(new w1(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class R1 extends A1{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.target=new In,this.shadow=new qT}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class C1 extends A1{constructor(e,i){super(e,i),this.isAmbientLight=!0,this.type="AmbientLight"}}class WT extends fi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class N1 extends GT{constructor(e=10,i=10,s=4473924,l=8947848){s=new Te(s),l=new Te(l);const f=i/2,d=e/i,h=e/2,p=[],g=[];for(let _=0,M=0,b=-h;_<=i;_++,b+=d){p.push(-h,0,b,h,0,b),p.push(b,0,-h,b,0,h);const T=_===f?s:l;T.toArray(g,M),M+=3,T.toArray(g,M),M+=3,T.toArray(g,M),M+=3,T.toArray(g,M),M+=3}const v=new bi;v.setAttribute("position",new hn(p,3)),v.setAttribute("color",new hn(g,3));const m=new b1({vertexColors:!0,toneMapped:!1});super(v,m),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}function ox(o,e,i,s){const l=YT(s);switch(i){case a1:return o*e;case s1:return o*e/l.components*l.byteLength;case tm:return o*e/l.components*l.byteLength;case o1:return o*e*2/l.components*l.byteLength;case em:return o*e*2/l.components*l.byteLength;case r1:return o*e*3/l.components*l.byteLength;case Oi:return o*e*4/l.components*l.byteLength;case nm:return o*e*4/l.components*l.byteLength;case Mu:case bu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Eu:case Tu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case _p:case yp:return Math.max(o,16)*Math.max(e,8)/4;case vp:case xp:return Math.max(o,8)*Math.max(e,8)/2;case Sp:case Mp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case bp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Ep:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Tp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Ap:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case wp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Rp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Cp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Np:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Dp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Up:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Lp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Op:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Ip:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Pp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case zp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Au:case Bp:case Fp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case l1:case Hp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case kp:case Gp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function YT(o){switch(o){case Ji:case e1:return{byteLength:1,components:1};case Sl:case n1:case Al:return{byteLength:2,components:1};case Jp:case $p:return{byteLength:2,components:4};case Qr:case Qp:case Ta:return{byteLength:4,components:1};case i1:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Kp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Kp);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function D1(){let o=null,e=!1,i=null,s=null;function l(f,d){i(f,d),s=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function ZT(o){const e=new WeakMap;function i(h,p){const g=h.array,v=h.usage,m=g.byteLength,_=o.createBuffer();o.bindBuffer(p,_),o.bufferData(p,g,v),h.onUploadCallback();let M;if(g instanceof Float32Array)M=o.FLOAT;else if(g instanceof Uint16Array)h.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(g instanceof Int16Array)M=o.SHORT;else if(g instanceof Uint32Array)M=o.UNSIGNED_INT;else if(g instanceof Int32Array)M=o.INT;else if(g instanceof Int8Array)M=o.BYTE;else if(g instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:_,type:M,bytesPerElement:g.BYTES_PER_ELEMENT,version:h.version,size:m}}function s(h,p,g){const v=p.array,m=p.updateRanges;if(o.bindBuffer(g,h),m.length===0)o.bufferSubData(g,0,v);else{m.sort((M,b)=>M.start-b.start);let _=0;for(let M=1;M<m.length;M++){const b=m[_],T=m[M];T.start<=b.start+b.count+1?b.count=Math.max(b.count,T.start+T.count-b.start):(++_,m[_]=T)}m.length=_+1;for(let M=0,b=m.length;M<b;M++){const T=m[M];o.bufferSubData(g,T.start*v.BYTES_PER_ELEMENT,v,T.start,T.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function f(h){h.isInterleavedBufferAttribute&&(h=h.data);const p=e.get(h);p&&(o.deleteBuffer(p.buffer),e.delete(h))}function d(h,p){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const v=e.get(h);(!v||v.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const g=e.get(h);if(g===void 0)e.set(h,i(h,p));else if(g.version<h.version){if(g.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(g.buffer,h,p),g.version=h.version}}return{get:l,remove:f,update:d}}var KT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,QT=`#ifdef USE_ALPHAHASH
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
#endif`,JT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$T=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tA=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,eA=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nA=`#ifdef USE_AOMAP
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
#endif`,iA=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,aA=`#ifdef USE_BATCHING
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
#endif`,rA=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sA=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,oA=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lA=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cA=`#ifdef USE_IRIDESCENCE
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
#endif`,uA=`#ifdef USE_BUMPMAP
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
#endif`,fA=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pA=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mA=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gA=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vA=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_A=`#if defined( USE_COLOR_ALPHA )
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
#endif`,xA=`#define PI 3.141592653589793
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
} // validated`,yA=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,SA=`vec3 transformedNormal = objectNormal;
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
#endif`,MA=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bA=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,EA=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,TA=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,AA="gl_FragColor = linearToOutputTexel( gl_FragColor );",wA=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,RA=`#ifdef USE_ENVMAP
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
#endif`,CA=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,NA=`#ifdef USE_ENVMAP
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
#endif`,DA=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,UA=`#ifdef USE_ENVMAP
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
#endif`,LA=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,OA=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,IA=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,PA=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zA=`#ifdef USE_GRADIENTMAP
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
}`,BA=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,FA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,HA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kA=`uniform bool receiveShadow;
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
#endif`,GA=`#ifdef USE_ENVMAP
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
#endif`,VA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,XA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,WA=`PhysicalMaterial material;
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
#endif`,YA=`struct PhysicalMaterial {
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
}`,ZA=`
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
#endif`,KA=`#if defined( RE_IndirectDiffuse )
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
#endif`,QA=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,JA=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$A=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t3=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e3=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,n3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,i3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,a3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,r3=`#if defined( USE_POINTS_UV )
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
#endif`,s3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,o3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,l3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c3=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,u3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f3=`#ifdef USE_MORPHTARGETS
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
#endif`,d3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,p3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,m3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_3=`#ifdef USE_NORMALMAP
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
#endif`,x3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,y3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,S3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,M3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,b3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,E3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,T3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,A3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,w3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,R3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,C3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,N3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,D3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,O3=`float getShadowMask() {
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
}`,I3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,P3=`#ifdef USE_SKINNING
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
#endif`,z3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,B3=`#ifdef USE_SKINNING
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
#endif`,F3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,H3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,k3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,G3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,V3=`#ifdef USE_TRANSMISSION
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
#endif`,j3=`#ifdef USE_TRANSMISSION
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
#endif`,X3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Z3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,K3=`uniform sampler2D t2D;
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
}`,Q3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J3=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ew=`#include <common>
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
}`,nw=`#if DEPTH_PACKING == 3200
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
}`,iw=`#define DISTANCE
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
}`,aw=`#define DISTANCE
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
}`,rw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ow=`uniform float scale;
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
}`,lw=`uniform vec3 diffuse;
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
}`,cw=`#include <common>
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
}`,uw=`uniform vec3 diffuse;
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
}`,fw=`#define LAMBERT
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
}`,dw=`#define LAMBERT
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
}`,hw=`#define MATCAP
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
}`,pw=`#define MATCAP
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
}`,mw=`#define NORMAL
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
}`,gw=`#define NORMAL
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
}`,vw=`#define PHONG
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
}`,_w=`#define PHONG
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
}`,xw=`#define STANDARD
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
}`,yw=`#define STANDARD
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
}`,Sw=`#define TOON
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
}`,Mw=`#define TOON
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
}`,bw=`uniform float size;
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
}`,Ew=`uniform vec3 diffuse;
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
}`,Tw=`#include <common>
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
}`,Aw=`uniform vec3 color;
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
}`,ww=`uniform float rotation;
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
}`,Rw=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:KT,alphahash_pars_fragment:QT,alphamap_fragment:JT,alphamap_pars_fragment:$T,alphatest_fragment:tA,alphatest_pars_fragment:eA,aomap_fragment:nA,aomap_pars_fragment:iA,batching_pars_vertex:aA,batching_vertex:rA,begin_vertex:sA,beginnormal_vertex:oA,bsdfs:lA,iridescence_fragment:cA,bumpmap_pars_fragment:uA,clipping_planes_fragment:fA,clipping_planes_pars_fragment:dA,clipping_planes_pars_vertex:hA,clipping_planes_vertex:pA,color_fragment:mA,color_pars_fragment:gA,color_pars_vertex:vA,color_vertex:_A,common:xA,cube_uv_reflection_fragment:yA,defaultnormal_vertex:SA,displacementmap_pars_vertex:MA,displacementmap_vertex:bA,emissivemap_fragment:EA,emissivemap_pars_fragment:TA,colorspace_fragment:AA,colorspace_pars_fragment:wA,envmap_fragment:RA,envmap_common_pars_fragment:CA,envmap_pars_fragment:NA,envmap_pars_vertex:DA,envmap_physical_pars_fragment:GA,envmap_vertex:UA,fog_vertex:LA,fog_pars_vertex:OA,fog_fragment:IA,fog_pars_fragment:PA,gradientmap_pars_fragment:zA,lightmap_pars_fragment:BA,lights_lambert_fragment:FA,lights_lambert_pars_fragment:HA,lights_pars_begin:kA,lights_toon_fragment:VA,lights_toon_pars_fragment:jA,lights_phong_fragment:XA,lights_phong_pars_fragment:qA,lights_physical_fragment:WA,lights_physical_pars_fragment:YA,lights_fragment_begin:ZA,lights_fragment_maps:KA,lights_fragment_end:QA,logdepthbuf_fragment:JA,logdepthbuf_pars_fragment:$A,logdepthbuf_pars_vertex:t3,logdepthbuf_vertex:e3,map_fragment:n3,map_pars_fragment:i3,map_particle_fragment:a3,map_particle_pars_fragment:r3,metalnessmap_fragment:s3,metalnessmap_pars_fragment:o3,morphinstance_vertex:l3,morphcolor_vertex:c3,morphnormal_vertex:u3,morphtarget_pars_vertex:f3,morphtarget_vertex:d3,normal_fragment_begin:h3,normal_fragment_maps:p3,normal_pars_fragment:m3,normal_pars_vertex:g3,normal_vertex:v3,normalmap_pars_fragment:_3,clearcoat_normal_fragment_begin:x3,clearcoat_normal_fragment_maps:y3,clearcoat_pars_fragment:S3,iridescence_pars_fragment:M3,opaque_fragment:b3,packing:E3,premultiplied_alpha_fragment:T3,project_vertex:A3,dithering_fragment:w3,dithering_pars_fragment:R3,roughnessmap_fragment:C3,roughnessmap_pars_fragment:N3,shadowmap_pars_fragment:D3,shadowmap_pars_vertex:U3,shadowmap_vertex:L3,shadowmask_pars_fragment:O3,skinbase_vertex:I3,skinning_pars_vertex:P3,skinning_vertex:z3,skinnormal_vertex:B3,specularmap_fragment:F3,specularmap_pars_fragment:H3,tonemapping_fragment:k3,tonemapping_pars_fragment:G3,transmission_fragment:V3,transmission_pars_fragment:j3,uv_pars_fragment:X3,uv_pars_vertex:q3,uv_vertex:W3,worldpos_vertex:Y3,background_vert:Z3,background_frag:K3,backgroundCube_vert:Q3,backgroundCube_frag:J3,cube_vert:$3,cube_frag:tw,depth_vert:ew,depth_frag:nw,distanceRGBA_vert:iw,distanceRGBA_frag:aw,equirect_vert:rw,equirect_frag:sw,linedashed_vert:ow,linedashed_frag:lw,meshbasic_vert:cw,meshbasic_frag:uw,meshlambert_vert:fw,meshlambert_frag:dw,meshmatcap_vert:hw,meshmatcap_frag:pw,meshnormal_vert:mw,meshnormal_frag:gw,meshphong_vert:vw,meshphong_frag:_w,meshphysical_vert:xw,meshphysical_frag:yw,meshtoon_vert:Sw,meshtoon_frag:Mw,points_vert:bw,points_frag:Ew,shadow_vert:Tw,shadow_frag:Aw,sprite_vert:ww,sprite_frag:Rw},Ot={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},Zi={basic:{uniforms:Xn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:Xn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Te(0)}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:Xn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:Xn([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:Xn([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new Te(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:Xn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:Xn([Ot.points,Ot.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:Xn([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:Xn([Ot.common,Ot.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:Xn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:Xn([Ot.sprite,Ot.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distanceRGBA:{uniforms:Xn([Ot.common,Ot.displacementmap,{referencePosition:{value:new rt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distanceRGBA_vert,fragmentShader:pe.distanceRGBA_frag},shadow:{uniforms:Xn([Ot.lights,Ot.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};Zi.physical={uniforms:Xn([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};const xu={r:0,b:0,g:0},Gr=new $i,Cw=new en;function Nw(o,e,i,s,l,f,d){const h=new Te(0);let p=f===!0?0:1,g,v,m=null,_=0,M=null;function b(O){let E=O.isScene===!0?O.background:null;return E&&E.isTexture&&(E=(O.backgroundBlurriness>0?i:e).get(E)),E}function T(O){let E=!1;const V=b(O);V===null?S(h,p):V&&V.isColor&&(S(V,1),E=!0);const F=o.xr.getEnvironmentBlendMode();F==="additive"?s.buffers.color.setClear(0,0,0,1,d):F==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,d),(o.autoClear||E)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function y(O,E){const V=b(E);V&&(V.isCubeTexture||V.mapping===Pu)?(v===void 0&&(v=new Ii(new ho(1,1,1),new hr({name:"BackgroundCubeMaterial",uniforms:co(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(F,P,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(v)),Gr.copy(E.backgroundRotation),Gr.x*=-1,Gr.y*=-1,Gr.z*=-1,V.isCubeTexture&&V.isRenderTargetTexture===!1&&(Gr.y*=-1,Gr.z*=-1),v.material.uniforms.envMap.value=V,v.material.uniforms.flipEnvMap.value=V.isCubeTexture&&V.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(Cw.makeRotationFromEuler(Gr)),v.material.toneMapped=Le.getTransfer(V.colorSpace)!==Ge,(m!==V||_!==V.version||M!==o.toneMapping)&&(v.material.needsUpdate=!0,m=V,_=V.version,M=o.toneMapping),v.layers.enableAll(),O.unshift(v,v.geometry,v.material,0,0,null)):V&&V.isTexture&&(g===void 0&&(g=new Ii(new Fu(2,2),new hr({name:"BackgroundMaterial",uniforms:co(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:dr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(g)),g.material.uniforms.t2D.value=V,g.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,g.material.toneMapped=Le.getTransfer(V.colorSpace)!==Ge,V.matrixAutoUpdate===!0&&V.updateMatrix(),g.material.uniforms.uvTransform.value.copy(V.matrix),(m!==V||_!==V.version||M!==o.toneMapping)&&(g.material.needsUpdate=!0,m=V,_=V.version,M=o.toneMapping),g.layers.enableAll(),O.unshift(g,g.geometry,g.material,0,0,null))}function S(O,E){O.getRGB(xu,x1(o)),s.buffers.color.setClear(xu.r,xu.g,xu.b,E,d)}function U(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0)}return{getClearColor:function(){return h},setClearColor:function(O,E=1){h.set(O),p=E,S(h,p)},getClearAlpha:function(){return p},setClearAlpha:function(O){p=O,S(h,p)},render:T,addToRenderList:y,dispose:U}}function Dw(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=_(null);let f=l,d=!1;function h(N,B,et,Y,H){let st=!1;const G=m(Y,et,B);f!==G&&(f=G,g(f.object)),st=M(N,Y,et,H),st&&b(N,Y,et,H),H!==null&&e.update(H,o.ELEMENT_ARRAY_BUFFER),(st||d)&&(d=!1,E(N,B,et,Y),H!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function p(){return o.createVertexArray()}function g(N){return o.bindVertexArray(N)}function v(N){return o.deleteVertexArray(N)}function m(N,B,et){const Y=et.wireframe===!0;let H=s[N.id];H===void 0&&(H={},s[N.id]=H);let st=H[B.id];st===void 0&&(st={},H[B.id]=st);let G=st[Y];return G===void 0&&(G=_(p()),st[Y]=G),G}function _(N){const B=[],et=[],Y=[];for(let H=0;H<i;H++)B[H]=0,et[H]=0,Y[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:et,attributeDivisors:Y,object:N,attributes:{},index:null}}function M(N,B,et,Y){const H=f.attributes,st=B.attributes;let G=0;const at=et.getAttributes();for(const J in at)if(at[J].location>=0){const Mt=H[J];let Ft=st[J];if(Ft===void 0&&(J==="instanceMatrix"&&N.instanceMatrix&&(Ft=N.instanceMatrix),J==="instanceColor"&&N.instanceColor&&(Ft=N.instanceColor)),Mt===void 0||Mt.attribute!==Ft||Ft&&Mt.data!==Ft.data)return!0;G++}return f.attributesNum!==G||f.index!==Y}function b(N,B,et,Y){const H={},st=B.attributes;let G=0;const at=et.getAttributes();for(const J in at)if(at[J].location>=0){let Mt=st[J];Mt===void 0&&(J==="instanceMatrix"&&N.instanceMatrix&&(Mt=N.instanceMatrix),J==="instanceColor"&&N.instanceColor&&(Mt=N.instanceColor));const Ft={};Ft.attribute=Mt,Mt&&Mt.data&&(Ft.data=Mt.data),H[J]=Ft,G++}f.attributes=H,f.attributesNum=G,f.index=Y}function T(){const N=f.newAttributes;for(let B=0,et=N.length;B<et;B++)N[B]=0}function y(N){S(N,0)}function S(N,B){const et=f.newAttributes,Y=f.enabledAttributes,H=f.attributeDivisors;et[N]=1,Y[N]===0&&(o.enableVertexAttribArray(N),Y[N]=1),H[N]!==B&&(o.vertexAttribDivisor(N,B),H[N]=B)}function U(){const N=f.newAttributes,B=f.enabledAttributes;for(let et=0,Y=B.length;et<Y;et++)B[et]!==N[et]&&(o.disableVertexAttribArray(et),B[et]=0)}function O(N,B,et,Y,H,st,G){G===!0?o.vertexAttribIPointer(N,B,et,H,st):o.vertexAttribPointer(N,B,et,Y,H,st)}function E(N,B,et,Y){T();const H=Y.attributes,st=et.getAttributes(),G=B.defaultAttributeValues;for(const at in st){const J=st[at];if(J.location>=0){let xt=H[at];if(xt===void 0&&(at==="instanceMatrix"&&N.instanceMatrix&&(xt=N.instanceMatrix),at==="instanceColor"&&N.instanceColor&&(xt=N.instanceColor)),xt!==void 0){const Mt=xt.normalized,Ft=xt.itemSize,te=e.get(xt);if(te===void 0)continue;const ge=te.buffer,L=te.type,Q=te.bytesPerElement,mt=L===o.INT||L===o.UNSIGNED_INT||xt.gpuType===Qp;if(xt.isInterleavedBufferAttribute){const ft=xt.data,Tt=ft.stride,jt=xt.offset;if(ft.isInstancedInterleavedBuffer){for(let Ut=0;Ut<J.locationSize;Ut++)S(J.location+Ut,ft.meshPerAttribute);N.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Ut=0;Ut<J.locationSize;Ut++)y(J.location+Ut);o.bindBuffer(o.ARRAY_BUFFER,ge);for(let Ut=0;Ut<J.locationSize;Ut++)O(J.location+Ut,Ft/J.locationSize,L,Mt,Tt*Q,(jt+Ft/J.locationSize*Ut)*Q,mt)}else{if(xt.isInstancedBufferAttribute){for(let ft=0;ft<J.locationSize;ft++)S(J.location+ft,xt.meshPerAttribute);N.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let ft=0;ft<J.locationSize;ft++)y(J.location+ft);o.bindBuffer(o.ARRAY_BUFFER,ge);for(let ft=0;ft<J.locationSize;ft++)O(J.location+ft,Ft/J.locationSize,L,Mt,Ft*Q,Ft/J.locationSize*ft*Q,mt)}}else if(G!==void 0){const Mt=G[at];if(Mt!==void 0)switch(Mt.length){case 2:o.vertexAttrib2fv(J.location,Mt);break;case 3:o.vertexAttrib3fv(J.location,Mt);break;case 4:o.vertexAttrib4fv(J.location,Mt);break;default:o.vertexAttrib1fv(J.location,Mt)}}}}U()}function V(){k();for(const N in s){const B=s[N];for(const et in B){const Y=B[et];for(const H in Y)v(Y[H].object),delete Y[H];delete B[et]}delete s[N]}}function F(N){if(s[N.id]===void 0)return;const B=s[N.id];for(const et in B){const Y=B[et];for(const H in Y)v(Y[H].object),delete Y[H];delete B[et]}delete s[N.id]}function P(N){for(const B in s){const et=s[B];if(et[N.id]===void 0)continue;const Y=et[N.id];for(const H in Y)v(Y[H].object),delete Y[H];delete et[N.id]}}function k(){w(),d=!0,f!==l&&(f=l,g(f.object))}function w(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:k,resetDefaultState:w,dispose:V,releaseStatesOfGeometry:F,releaseStatesOfProgram:P,initAttributes:T,enableAttribute:y,disableUnusedAttributes:U}}function Uw(o,e,i){let s;function l(g){s=g}function f(g,v){o.drawArrays(s,g,v),i.update(v,s,1)}function d(g,v,m){m!==0&&(o.drawArraysInstanced(s,g,v,m),i.update(v,s,m))}function h(g,v,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,g,0,v,0,m);let M=0;for(let b=0;b<m;b++)M+=v[b];i.update(M,s,1)}function p(g,v,m,_){if(m===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let b=0;b<g.length;b++)d(g[b],v[b],_[b]);else{M.multiDrawArraysInstancedWEBGL(s,g,0,v,0,_,0,m);let b=0;for(let T=0;T<m;T++)b+=v[T]*_[T];i.update(b,s,1)}}this.setMode=l,this.render=f,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function Lw(o,e,i,s){let l;function f(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(P){return!(P!==Oi&&s.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(P){const k=P===Al&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Ji&&s.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Ta&&!k)}function p(P){if(P==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=i.precision!==void 0?i.precision:"highp";const v=p(g);v!==g&&(console.warn("THREE.WebGLRenderer:",g,"not supported, using",v,"instead."),g=v);const m=i.logarithmicDepthBuffer===!0,_=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_TEXTURE_SIZE),y=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),S=o.getParameter(o.MAX_VERTEX_ATTRIBS),U=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),O=o.getParameter(o.MAX_VARYING_VECTORS),E=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),V=b>0,F=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:p,textureFormatReadable:d,textureTypeReadable:h,precision:g,logarithmicDepthBuffer:m,reverseDepthBuffer:_,maxTextures:M,maxVertexTextures:b,maxTextureSize:T,maxCubemapSize:y,maxAttributes:S,maxVertexUniforms:U,maxVaryings:O,maxFragmentUniforms:E,vertexTextures:V,maxSamples:F}}function Ow(o){const e=this;let i=null,s=0,l=!1,f=!1;const d=new jr,h=new he,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(m,_){const M=m.length!==0||_||s!==0||l;return l=_,s=m.length,M},this.beginShadows=function(){f=!0,v(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(m,_){i=v(m,_,0)},this.setState=function(m,_,M){const b=m.clippingPlanes,T=m.clipIntersection,y=m.clipShadows,S=o.get(m);if(!l||b===null||b.length===0||f&&!y)f?v(null):g();else{const U=f?0:s,O=U*4;let E=S.clippingState||null;p.value=E,E=v(b,_,O,M);for(let V=0;V!==O;++V)E[V]=i[V];S.clippingState=E,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=U}};function g(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function v(m,_,M,b){const T=m!==null?m.length:0;let y=null;if(T!==0){if(y=p.value,b!==!0||y===null){const S=M+T*4,U=_.matrixWorldInverse;h.getNormalMatrix(U),(y===null||y.length<S)&&(y=new Float32Array(S));for(let O=0,E=M;O!==T;++O,E+=4)d.copy(m[O]).applyMatrix4(U,h),d.normal.toArray(y,E),y[E+3]=d.constant}p.value=y,p.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,y}}function Iw(o){let e=new WeakMap;function i(d,h){return h===hp?d.mapping=so:h===pp&&(d.mapping=oo),d}function s(d){if(d&&d.isTexture){const h=d.mapping;if(h===hp||h===pp)if(e.has(d)){const p=e.get(d).texture;return i(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const g=new zT(p.height);return g.fromEquirectangularTexture(o,d),e.set(d,g),d.addEventListener("dispose",l),i(g.texture,d.mapping)}else return null}}return d}function l(d){const h=d.target;h.removeEventListener("dispose",l);const p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function f(){e=new WeakMap}return{get:s,dispose:f}}const eo=4,lx=[.125,.215,.35,.446,.526,.582],Wr=20,Yh=new w1,cx=new Te;let Zh=null,Kh=0,Qh=0,Jh=!1;const Xr=(1+Math.sqrt(5))/2,$s=1/Xr,ux=[new rt(-Xr,$s,0),new rt(Xr,$s,0),new rt(-$s,0,Xr),new rt($s,0,Xr),new rt(0,Xr,-$s),new rt(0,Xr,$s),new rt(-1,1,-1),new rt(1,1,-1),new rt(-1,1,1),new rt(1,1,1)],Pw=new rt;class fx{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,l=100,f={}){const{size:d=256,position:h=Pw}=f;Zh=this._renderer.getRenderTarget(),Kh=this._renderer.getActiveCubeFace(),Qh=this._renderer.getActiveMipmapLevel(),Jh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(d);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(e,s,l,p,h),i>0&&this._blur(p,0,0,i),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=px(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Zh,Kh,Qh),this._renderer.xr.enabled=Jh,e.scissorTest=!1,yu(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===so||e.mapping===oo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Zh=this._renderer.getRenderTarget(),Kh=this._renderer.getActiveCubeFace(),Qh=this._renderer.getActiveMipmapLevel(),Jh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:Ki,minFilter:Ki,generateMipmaps:!1,type:Al,format:Oi,colorSpace:lo,depthBuffer:!1},l=dx(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dx(e,i,s);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zw(f)),this._blurMaterial=Bw(f,e,i)}return l}_compileMaterial(e){const i=new Ii(this._lodPlanes[0],e);this._renderer.compile(i,Yh)}_sceneToCubeUV(e,i,s,l,f){const p=new fi(90,1,i,s),g=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],m=this._renderer,_=m.autoClear,M=m.toneMapping;m.getClearColor(cx),m.toneMapping=fr,m.autoClear=!1;const b=new g1({name:"PMREM.Background",side:$n,depthWrite:!1,depthTest:!1}),T=new Ii(new ho,b);let y=!1;const S=e.background;S?S.isColor&&(b.color.copy(S),e.background=null,y=!0):(b.color.copy(cx),y=!0);for(let U=0;U<6;U++){const O=U%3;O===0?(p.up.set(0,g[U],0),p.position.set(f.x,f.y,f.z),p.lookAt(f.x+v[U],f.y,f.z)):O===1?(p.up.set(0,0,g[U]),p.position.set(f.x,f.y,f.z),p.lookAt(f.x,f.y+v[U],f.z)):(p.up.set(0,g[U],0),p.position.set(f.x,f.y,f.z),p.lookAt(f.x,f.y,f.z+v[U]));const E=this._cubeSize;yu(l,O*E,U>2?E:0,E,E),m.setRenderTarget(l),y&&m.render(T,p),m.render(e,p)}T.geometry.dispose(),T.material.dispose(),m.toneMapping=M,m.autoClear=_,e.background=S}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===so||e.mapping===oo;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=px()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hx());const f=l?this._cubemapMaterial:this._equirectMaterial,d=new Ii(this._lodPlanes[0],f),h=f.uniforms;h.envMap.value=e;const p=this._cubeSize;yu(i,0,0,3*p,2*p),s.setRenderTarget(i),s.render(d,Yh)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let f=1;f<l;f++){const d=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),h=ux[(l-f-1)%ux.length];this._blur(e,f-1,f,d,h)}i.autoClear=s}_blur(e,i,s,l,f){const d=this._pingPongRenderTarget;this._halfBlur(e,d,i,s,l,"latitudinal",f),this._halfBlur(d,e,s,s,l,"longitudinal",f)}_halfBlur(e,i,s,l,f,d,h){const p=this._renderer,g=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,m=new Ii(this._lodPlanes[l],g),_=g.uniforms,M=this._sizeLods[s]-1,b=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*Wr-1),T=f/b,y=isFinite(f)?1+Math.floor(v*T):Wr;y>Wr&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Wr}`);const S=[];let U=0;for(let P=0;P<Wr;++P){const k=P/T,w=Math.exp(-k*k/2);S.push(w),P===0?U+=w:P<y&&(U+=2*w)}for(let P=0;P<S.length;P++)S[P]=S[P]/U;_.envMap.value=e.texture,_.samples.value=y,_.weights.value=S,_.latitudinal.value=d==="latitudinal",h&&(_.poleAxis.value=h);const{_lodMax:O}=this;_.dTheta.value=b,_.mipInt.value=O-s;const E=this._sizeLods[l],V=3*E*(l>O-eo?l-O+eo:0),F=4*(this._cubeSize-E);yu(i,V,F,3*E,2*E),p.setRenderTarget(i),p.render(m,Yh)}}function zw(o){const e=[],i=[],s=[];let l=o;const f=o-eo+1+lx.length;for(let d=0;d<f;d++){const h=Math.pow(2,l);i.push(h);let p=1/h;d>o-eo?p=lx[d-o+eo-1]:d===0&&(p=0),s.push(p);const g=1/(h-2),v=-g,m=1+g,_=[v,v,m,v,m,m,v,v,m,m,v,m],M=6,b=6,T=3,y=2,S=1,U=new Float32Array(T*b*M),O=new Float32Array(y*b*M),E=new Float32Array(S*b*M);for(let F=0;F<M;F++){const P=F%3*2/3-1,k=F>2?0:-1,w=[P,k,0,P+2/3,k,0,P+2/3,k+1,0,P,k,0,P+2/3,k+1,0,P,k+1,0];U.set(w,T*b*F),O.set(_,y*b*F);const N=[F,F,F,F,F,F];E.set(N,S*b*F)}const V=new bi;V.setAttribute("position",new Qi(U,T)),V.setAttribute("uv",new Qi(O,y)),V.setAttribute("faceIndex",new Qi(E,S)),e.push(V),l>eo&&l--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function dx(o,e,i){const s=new Jr(o,e,i);return s.texture.mapping=Pu,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function yu(o,e,i,s,l){o.viewport.set(e,i,s,l),o.scissor.set(e,i,s,l)}function Bw(o,e,i){const s=new Float32Array(Wr),l=new rt(0,1,0);return new hr({name:"SphericalGaussianBlur",defines:{n:Wr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:om(),fragmentShader:`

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
		`,blending:ur,depthTest:!1,depthWrite:!1})}function hx(){return new hr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:om(),fragmentShader:`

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
		`,blending:ur,depthTest:!1,depthWrite:!1})}function px(){return new hr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:om(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ur,depthTest:!1,depthWrite:!1})}function om(){return`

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
	`}function Fw(o){let e=new WeakMap,i=null;function s(h){if(h&&h.isTexture){const p=h.mapping,g=p===hp||p===pp,v=p===so||p===oo;if(g||v){let m=e.get(h);const _=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==_)return i===null&&(i=new fx(o)),m=g?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{const M=h.image;return g&&M&&M.height>0||v&&M&&l(M)?(i===null&&(i=new fx(o)),m=g?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",f),m.texture):null}}}return h}function l(h){let p=0;const g=6;for(let v=0;v<g;v++)h[v]!==void 0&&p++;return p===g}function f(h){const p=h.target;p.removeEventListener("dispose",f);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function d(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Hw(o){const e={};function i(s){if(e[s]!==void 0)return e[s];let l;switch(s){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(s)}return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&wu("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function kw(o,e,i,s){const l={},f=new WeakMap;function d(m){const _=m.target;_.index!==null&&e.remove(_.index);for(const b in _.attributes)e.remove(_.attributes[b]);_.removeEventListener("dispose",d),delete l[_.id];const M=f.get(_);M&&(e.remove(M),f.delete(_)),s.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,i.memory.geometries--}function h(m,_){return l[_.id]===!0||(_.addEventListener("dispose",d),l[_.id]=!0,i.memory.geometries++),_}function p(m){const _=m.attributes;for(const M in _)e.update(_[M],o.ARRAY_BUFFER)}function g(m){const _=[],M=m.index,b=m.attributes.position;let T=0;if(M!==null){const U=M.array;T=M.version;for(let O=0,E=U.length;O<E;O+=3){const V=U[O+0],F=U[O+1],P=U[O+2];_.push(V,F,F,P,P,V)}}else if(b!==void 0){const U=b.array;T=b.version;for(let O=0,E=U.length/3-1;O<E;O+=3){const V=O+0,F=O+1,P=O+2;_.push(V,F,F,P,P,V)}}else return;const y=new(f1(_)?_1:v1)(_,1);y.version=T;const S=f.get(m);S&&e.remove(S),f.set(m,y)}function v(m){const _=f.get(m);if(_){const M=m.index;M!==null&&_.version<M.version&&g(m)}else g(m);return f.get(m)}return{get:h,update:p,getWireframeAttribute:v}}function Gw(o,e,i){let s;function l(_){s=_}let f,d;function h(_){f=_.type,d=_.bytesPerElement}function p(_,M){o.drawElements(s,M,f,_*d),i.update(M,s,1)}function g(_,M,b){b!==0&&(o.drawElementsInstanced(s,M,f,_*d,b),i.update(M,s,b))}function v(_,M,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,f,_,0,b);let y=0;for(let S=0;S<b;S++)y+=M[S];i.update(y,s,1)}function m(_,M,b,T){if(b===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let S=0;S<_.length;S++)g(_[S]/d,M[S],T[S]);else{y.multiDrawElementsInstancedWEBGL(s,M,0,f,_,0,T,0,b);let S=0;for(let U=0;U<b;U++)S+=M[U]*T[U];i.update(S,s,1)}}this.setMode=l,this.setIndex=h,this.render=p,this.renderInstances=g,this.renderMultiDraw=v,this.renderMultiDrawInstances=m}function Vw(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,d,h){switch(i.calls++,d){case o.TRIANGLES:i.triangles+=h*(f/3);break;case o.LINES:i.lines+=h*(f/2);break;case o.LINE_STRIP:i.lines+=h*(f-1);break;case o.LINE_LOOP:i.lines+=h*f;break;case o.POINTS:i.points+=h*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function jw(o,e,i){const s=new WeakMap,l=new rn;function f(d,h,p){const g=d.morphTargetInfluences,v=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,m=v!==void 0?v.length:0;let _=s.get(h);if(_===void 0||_.count!==m){let N=function(){k.dispose(),s.delete(h),h.removeEventListener("dispose",N)};var M=N;_!==void 0&&_.texture.dispose();const b=h.morphAttributes.position!==void 0,T=h.morphAttributes.normal!==void 0,y=h.morphAttributes.color!==void 0,S=h.morphAttributes.position||[],U=h.morphAttributes.normal||[],O=h.morphAttributes.color||[];let E=0;b===!0&&(E=1),T===!0&&(E=2),y===!0&&(E=3);let V=h.attributes.position.count*E,F=1;V>e.maxTextureSize&&(F=Math.ceil(V/e.maxTextureSize),V=e.maxTextureSize);const P=new Float32Array(V*F*4*m),k=new d1(P,V,F,m);k.type=Ta,k.needsUpdate=!0;const w=E*4;for(let B=0;B<m;B++){const et=S[B],Y=U[B],H=O[B],st=V*F*4*B;for(let G=0;G<et.count;G++){const at=G*w;b===!0&&(l.fromBufferAttribute(et,G),P[st+at+0]=l.x,P[st+at+1]=l.y,P[st+at+2]=l.z,P[st+at+3]=0),T===!0&&(l.fromBufferAttribute(Y,G),P[st+at+4]=l.x,P[st+at+5]=l.y,P[st+at+6]=l.z,P[st+at+7]=0),y===!0&&(l.fromBufferAttribute(H,G),P[st+at+8]=l.x,P[st+at+9]=l.y,P[st+at+10]=l.z,P[st+at+11]=H.itemSize===4?l.w:1)}}_={count:m,texture:k,size:new Ie(V,F)},s.set(h,_),h.addEventListener("dispose",N)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",d.morphTexture,i);else{let b=0;for(let y=0;y<g.length;y++)b+=g[y];const T=h.morphTargetsRelative?1:1-b;p.getUniforms().setValue(o,"morphTargetBaseInfluence",T),p.getUniforms().setValue(o,"morphTargetInfluences",g)}p.getUniforms().setValue(o,"morphTargetsTexture",_.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",_.size)}return{update:f}}function Xw(o,e,i,s){let l=new WeakMap;function f(p){const g=s.render.frame,v=p.geometry,m=e.get(p,v);if(l.get(m)!==g&&(e.update(m),l.set(m,g)),p.isInstancedMesh&&(p.hasEventListener("dispose",h)===!1&&p.addEventListener("dispose",h),l.get(p)!==g&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),l.set(p,g))),p.isSkinnedMesh){const _=p.skeleton;l.get(_)!==g&&(_.update(),l.set(_,g))}return m}function d(){l=new WeakMap}function h(p){const g=p.target;g.removeEventListener("dispose",h),i.remove(g.instanceMatrix),g.instanceColor!==null&&i.remove(g.instanceColor)}return{update:f,dispose:d}}const U1=new ti,mx=new E1(1,1),L1=new d1,O1=new yT,I1=new S1,gx=[],vx=[],_x=new Float32Array(16),xx=new Float32Array(9),yx=new Float32Array(4);function po(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let f=gx[l];if(f===void 0&&(f=new Float32Array(l),gx[l]=f),e!==0){s.toArray(f,0);for(let d=1,h=0;d!==e;++d)h+=i,o[d].toArray(f,h)}return f}function _n(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function xn(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function ku(o,e){let i=vx[e];i===void 0&&(i=new Int32Array(e),vx[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function qw(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function Ww(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2fv(this.addr,e),xn(i,e)}}function Yw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(_n(i,e))return;o.uniform3fv(this.addr,e),xn(i,e)}}function Zw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4fv(this.addr,e),xn(i,e)}}function Kw(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(_n(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),xn(i,e)}else{if(_n(i,s))return;yx.set(s),o.uniformMatrix2fv(this.addr,!1,yx),xn(i,s)}}function Qw(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(_n(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),xn(i,e)}else{if(_n(i,s))return;xx.set(s),o.uniformMatrix3fv(this.addr,!1,xx),xn(i,s)}}function Jw(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(_n(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),xn(i,e)}else{if(_n(i,s))return;_x.set(s),o.uniformMatrix4fv(this.addr,!1,_x),xn(i,s)}}function $w(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function tR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2iv(this.addr,e),xn(i,e)}}function eR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(_n(i,e))return;o.uniform3iv(this.addr,e),xn(i,e)}}function nR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4iv(this.addr,e),xn(i,e)}}function iR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function aR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2uiv(this.addr,e),xn(i,e)}}function rR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(_n(i,e))return;o.uniform3uiv(this.addr,e),xn(i,e)}}function sR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4uiv(this.addr,e),xn(i,e)}}function oR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let f;this.type===o.SAMPLER_2D_SHADOW?(mx.compareFunction=u1,f=mx):f=U1,i.setTexture2D(e||f,l)}function lR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||O1,l)}function cR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||I1,l)}function uR(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||L1,l)}function fR(o){switch(o){case 5126:return qw;case 35664:return Ww;case 35665:return Yw;case 35666:return Zw;case 35674:return Kw;case 35675:return Qw;case 35676:return Jw;case 5124:case 35670:return $w;case 35667:case 35671:return tR;case 35668:case 35672:return eR;case 35669:case 35673:return nR;case 5125:return iR;case 36294:return aR;case 36295:return rR;case 36296:return sR;case 35678:case 36198:case 36298:case 36306:case 35682:return oR;case 35679:case 36299:case 36307:return lR;case 35680:case 36300:case 36308:case 36293:return cR;case 36289:case 36303:case 36311:case 36292:return uR}}function dR(o,e){o.uniform1fv(this.addr,e)}function hR(o,e){const i=po(e,this.size,2);o.uniform2fv(this.addr,i)}function pR(o,e){const i=po(e,this.size,3);o.uniform3fv(this.addr,i)}function mR(o,e){const i=po(e,this.size,4);o.uniform4fv(this.addr,i)}function gR(o,e){const i=po(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function vR(o,e){const i=po(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function _R(o,e){const i=po(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function xR(o,e){o.uniform1iv(this.addr,e)}function yR(o,e){o.uniform2iv(this.addr,e)}function SR(o,e){o.uniform3iv(this.addr,e)}function MR(o,e){o.uniform4iv(this.addr,e)}function bR(o,e){o.uniform1uiv(this.addr,e)}function ER(o,e){o.uniform2uiv(this.addr,e)}function TR(o,e){o.uniform3uiv(this.addr,e)}function AR(o,e){o.uniform4uiv(this.addr,e)}function wR(o,e,i){const s=this.cache,l=e.length,f=ku(i,l);_n(s,f)||(o.uniform1iv(this.addr,f),xn(s,f));for(let d=0;d!==l;++d)i.setTexture2D(e[d]||U1,f[d])}function RR(o,e,i){const s=this.cache,l=e.length,f=ku(i,l);_n(s,f)||(o.uniform1iv(this.addr,f),xn(s,f));for(let d=0;d!==l;++d)i.setTexture3D(e[d]||O1,f[d])}function CR(o,e,i){const s=this.cache,l=e.length,f=ku(i,l);_n(s,f)||(o.uniform1iv(this.addr,f),xn(s,f));for(let d=0;d!==l;++d)i.setTextureCube(e[d]||I1,f[d])}function NR(o,e,i){const s=this.cache,l=e.length,f=ku(i,l);_n(s,f)||(o.uniform1iv(this.addr,f),xn(s,f));for(let d=0;d!==l;++d)i.setTexture2DArray(e[d]||L1,f[d])}function DR(o){switch(o){case 5126:return dR;case 35664:return hR;case 35665:return pR;case 35666:return mR;case 35674:return gR;case 35675:return vR;case 35676:return _R;case 5124:case 35670:return xR;case 35667:case 35671:return yR;case 35668:case 35672:return SR;case 35669:case 35673:return MR;case 5125:return bR;case 36294:return ER;case 36295:return TR;case 36296:return AR;case 35678:case 36198:case 36298:case 36306:case 35682:return wR;case 35679:case 36299:case 36307:return RR;case 35680:case 36300:case 36308:case 36293:return CR;case 36289:case 36303:case 36311:case 36292:return NR}}class UR{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=fR(i.type)}}class LR{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=DR(i.type)}}class OR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let f=0,d=l.length;f!==d;++f){const h=l[f];h.setValue(e,i[h.id],s)}}}const $h=/(\w+)(\])?(\[|\.)?/g;function Sx(o,e){o.seq.push(e),o.map[e.id]=e}function IR(o,e,i){const s=o.name,l=s.length;for($h.lastIndex=0;;){const f=$h.exec(s),d=$h.lastIndex;let h=f[1];const p=f[2]==="]",g=f[3];if(p&&(h=h|0),g===void 0||g==="["&&d+2===l){Sx(i,g===void 0?new UR(h,o,e):new LR(h,o,e));break}else{let m=i.map[h];m===void 0&&(m=new OR(h),Sx(i,m)),i=m}}}class Ru{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const f=e.getActiveUniform(i,l),d=e.getUniformLocation(i,f.name);IR(f,d,this)}}setValue(e,i,s,l){const f=this.map[i];f!==void 0&&f.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let f=0,d=i.length;f!==d;++f){const h=i[f],p=s[h.id];p.needsUpdate!==!1&&h.setValue(e,p.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,f=e.length;l!==f;++l){const d=e[l];d.id in i&&s.push(d)}return s}}function Mx(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const PR=37297;let zR=0;function BR(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let d=l;d<f;d++){const h=d+1;s.push(`${h===e?">":" "} ${h}: ${i[d]}`)}return s.join(`
`)}const bx=new he;function FR(o){Le._getMatrix(bx,Le.workingColorSpace,o);const e=`mat3( ${bx.elements.map(i=>i.toFixed(4))} )`;switch(Le.getTransfer(o)){case Nu:return[e,"LinearTransferOETF"];case Ge:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function Ex(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),l=o.getShaderInfoLog(e).trim();if(s&&l==="")return"";const f=/ERROR: 0:(\d+)/.exec(l);if(f){const d=parseInt(f[1]);return i.toUpperCase()+`

`+l+`

`+BR(o.getShaderSource(e),d)}else return l}function HR(o,e){const i=FR(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function kR(o,e){let i;switch(e){case q2:i="Linear";break;case W2:i="Reinhard";break;case Y2:i="Cineon";break;case Z2:i="ACESFilmic";break;case Q2:i="AgX";break;case J2:i="Neutral";break;case K2:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Su=new rt;function GR(){Le.getLuminanceCoefficients(Su);const o=Su.x.toFixed(4),e=Su.y.toFixed(4),i=Su.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function VR(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_l).join(`
`)}function jR(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function XR(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const f=o.getActiveAttrib(e,l),d=f.name;let h=1;f.type===o.FLOAT_MAT2&&(h=2),f.type===o.FLOAT_MAT3&&(h=3),f.type===o.FLOAT_MAT4&&(h=4),i[d]={type:f.type,location:o.getAttribLocation(e,d),locationSize:h}}return i}function _l(o){return o!==""}function Tx(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ax(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const qR=/^[ \t]*#include +<([\w\d./]+)>/gm;function jp(o){return o.replace(qR,YR)}const WR=new Map;function YR(o,e){let i=pe[e];if(i===void 0){const s=WR.get(e);if(s!==void 0)i=pe[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return jp(i)}const ZR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wx(o){return o.replace(ZR,KR)}function KR(o,e,i,s){let l="";for(let f=parseInt(e);f<parseInt(i);f++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return l}function Rx(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}function QR(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Jx?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===T2?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===ba&&(e="SHADOWMAP_TYPE_VSM"),e}function JR(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case so:case oo:e="ENVMAP_TYPE_CUBE";break;case Pu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function $R(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case oo:e="ENVMAP_MODE_REFRACTION";break}return e}function tC(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case $x:e="ENVMAP_BLENDING_MULTIPLY";break;case j2:e="ENVMAP_BLENDING_MIX";break;case X2:e="ENVMAP_BLENDING_ADD";break}return e}function eC(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function nC(o,e,i,s){const l=o.getContext(),f=i.defines;let d=i.vertexShader,h=i.fragmentShader;const p=QR(i),g=JR(i),v=$R(i),m=tC(i),_=eC(i),M=VR(i),b=jR(f),T=l.createProgram();let y,S,U=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(_l).join(`
`),y.length>0&&(y+=`
`),S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(_l).join(`
`),S.length>0&&(S+=`
`)):(y=[Rx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_l).join(`
`),S=[Rx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.envMap?"#define "+v:"",i.envMap?"#define "+m:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==fr?"#define TONE_MAPPING":"",i.toneMapping!==fr?pe.tonemapping_pars_fragment:"",i.toneMapping!==fr?kR("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,HR("linearToOutputTexel",i.outputColorSpace),GR(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(_l).join(`
`)),d=jp(d),d=Tx(d,i),d=Ax(d,i),h=jp(h),h=Tx(h,i),h=Ax(h,i),d=wx(d),h=wx(h),i.isRawShaderMaterial!==!0&&(U=`#version 300 es
`,y=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,S=["#define varying in",i.glslVersion===z_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===z_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const O=U+y+d,E=U+S+h,V=Mx(l,l.VERTEX_SHADER,O),F=Mx(l,l.FRAGMENT_SHADER,E);l.attachShader(T,V),l.attachShader(T,F),i.index0AttributeName!==void 0?l.bindAttribLocation(T,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(T,0,"position"),l.linkProgram(T);function P(B){if(o.debug.checkShaderErrors){const et=l.getProgramInfoLog(T).trim(),Y=l.getShaderInfoLog(V).trim(),H=l.getShaderInfoLog(F).trim();let st=!0,G=!0;if(l.getProgramParameter(T,l.LINK_STATUS)===!1)if(st=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,T,V,F);else{const at=Ex(l,V,"vertex"),J=Ex(l,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(T,l.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+et+`
`+at+`
`+J)}else et!==""?console.warn("THREE.WebGLProgram: Program Info Log:",et):(Y===""||H==="")&&(G=!1);G&&(B.diagnostics={runnable:st,programLog:et,vertexShader:{log:Y,prefix:y},fragmentShader:{log:H,prefix:S}})}l.deleteShader(V),l.deleteShader(F),k=new Ru(l,T),w=XR(l,T)}let k;this.getUniforms=function(){return k===void 0&&P(this),k};let w;this.getAttributes=function(){return w===void 0&&P(this),w};let N=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=l.getProgramParameter(T,PR)),N},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(T),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=zR++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=V,this.fragmentShader=F,this}let iC=0;class aC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,l=this._getShaderStage(i),f=this._getShaderStage(s),d=this._getShaderCacheForMaterial(e);return d.has(l)===!1&&(d.add(l),l.usedTimes++),d.has(f)===!1&&(d.add(f),f.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new rC(e),i.set(e,s)),s}}class rC{constructor(e){this.id=iC++,this.code=e,this.usedTimes=0}}function sC(o,e,i,s,l,f,d){const h=new p1,p=new aC,g=new Set,v=[],m=l.logarithmicDepthBuffer,_=l.vertexTextures;let M=l.precision;const b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(w){return g.add(w),w===0?"uv":`uv${w}`}function y(w,N,B,et,Y){const H=et.fog,st=Y.geometry,G=w.isMeshStandardMaterial?et.environment:null,at=(w.isMeshStandardMaterial?i:e).get(w.envMap||G),J=at&&at.mapping===Pu?at.image.height:null,xt=b[w.type];w.precision!==null&&(M=l.getMaxPrecision(w.precision),M!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",M,"instead."));const Mt=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,Ft=Mt!==void 0?Mt.length:0;let te=0;st.morphAttributes.position!==void 0&&(te=1),st.morphAttributes.normal!==void 0&&(te=2),st.morphAttributes.color!==void 0&&(te=3);let ge,L,Q,mt;if(xt){const Ae=Zi[xt];ge=Ae.vertexShader,L=Ae.fragmentShader}else ge=w.vertexShader,L=w.fragmentShader,p.update(w),Q=p.getVertexShaderID(w),mt=p.getFragmentShaderID(w);const ft=o.getRenderTarget(),Tt=o.state.buffers.depth.getReversed(),jt=Y.isInstancedMesh===!0,Ut=Y.isBatchedMesh===!0,Rt=!!w.map,Ht=!!w.matcap,oe=!!at,X=!!w.aoMap,pn=!!w.lightMap,le=!!w.bumpMap,Jt=!!w.normalMap,Nt=!!w.displacementMap,Se=!!w.emissiveMap,Wt=!!w.metalnessMap,I=!!w.roughnessMap,C=w.anisotropy>0,ot=w.clearcoat>0,vt=w.dispersion>0,St=w.iridescence>0,gt=w.sheen>0,qt=w.transmission>0,It=C&&!!w.anisotropyMap,Zt=ot&&!!w.clearcoatMap,ee=ot&&!!w.clearcoatNormalMap,bt=ot&&!!w.clearcoatRoughnessMap,Vt=St&&!!w.iridescenceMap,ne=St&&!!w.iridescenceThicknessMap,ae=gt&&!!w.sheenColorMap,Gt=gt&&!!w.sheenRoughnessMap,ve=!!w.specularMap,ue=!!w.specularColorMap,He=!!w.specularIntensityMap,q=qt&&!!w.transmissionMap,zt=qt&&!!w.thicknessMap,dt=!!w.gradientMap,_t=!!w.alphaMap,Pt=w.alphaTest>0,Bt=!!w.alphaHash,ce=!!w.extensions;let Qe=fr;w.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(Qe=o.toneMapping);const yn={shaderID:xt,shaderType:w.type,shaderName:w.name,vertexShader:ge,fragmentShader:L,defines:w.defines,customVertexShaderID:Q,customFragmentShaderID:mt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:M,batching:Ut,batchingColor:Ut&&Y._colorsTexture!==null,instancing:jt,instancingColor:jt&&Y.instanceColor!==null,instancingMorph:jt&&Y.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:ft===null?o.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:lo,alphaToCoverage:!!w.alphaToCoverage,map:Rt,matcap:Ht,envMap:oe,envMapMode:oe&&at.mapping,envMapCubeUVHeight:J,aoMap:X,lightMap:pn,bumpMap:le,normalMap:Jt,displacementMap:_&&Nt,emissiveMap:Se,normalMapObjectSpace:Jt&&w.normalMapType===nT,normalMapTangentSpace:Jt&&w.normalMapType===c1,metalnessMap:Wt,roughnessMap:I,anisotropy:C,anisotropyMap:It,clearcoat:ot,clearcoatMap:Zt,clearcoatNormalMap:ee,clearcoatRoughnessMap:bt,dispersion:vt,iridescence:St,iridescenceMap:Vt,iridescenceThicknessMap:ne,sheen:gt,sheenColorMap:ae,sheenRoughnessMap:Gt,specularMap:ve,specularColorMap:ue,specularIntensityMap:He,transmission:qt,transmissionMap:q,thicknessMap:zt,gradientMap:dt,opaque:w.transparent===!1&&w.blending===no&&w.alphaToCoverage===!1,alphaMap:_t,alphaTest:Pt,alphaHash:Bt,combine:w.combine,mapUv:Rt&&T(w.map.channel),aoMapUv:X&&T(w.aoMap.channel),lightMapUv:pn&&T(w.lightMap.channel),bumpMapUv:le&&T(w.bumpMap.channel),normalMapUv:Jt&&T(w.normalMap.channel),displacementMapUv:Nt&&T(w.displacementMap.channel),emissiveMapUv:Se&&T(w.emissiveMap.channel),metalnessMapUv:Wt&&T(w.metalnessMap.channel),roughnessMapUv:I&&T(w.roughnessMap.channel),anisotropyMapUv:It&&T(w.anisotropyMap.channel),clearcoatMapUv:Zt&&T(w.clearcoatMap.channel),clearcoatNormalMapUv:ee&&T(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:bt&&T(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Vt&&T(w.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&T(w.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&T(w.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&T(w.sheenRoughnessMap.channel),specularMapUv:ve&&T(w.specularMap.channel),specularColorMapUv:ue&&T(w.specularColorMap.channel),specularIntensityMapUv:He&&T(w.specularIntensityMap.channel),transmissionMapUv:q&&T(w.transmissionMap.channel),thicknessMapUv:zt&&T(w.thicknessMap.channel),alphaMapUv:_t&&T(w.alphaMap.channel),vertexTangents:!!st.attributes.tangent&&(Jt||C),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!st.attributes.uv&&(Rt||_t),fog:!!H,useFog:w.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:Tt,skinning:Y.isSkinnedMesh===!0,morphTargets:st.morphAttributes.position!==void 0,morphNormals:st.morphAttributes.normal!==void 0,morphColors:st.morphAttributes.color!==void 0,morphTargetsCount:Ft,morphTextureStride:te,numDirLights:N.directional.length,numPointLights:N.point.length,numSpotLights:N.spot.length,numSpotLightMaps:N.spotLightMap.length,numRectAreaLights:N.rectArea.length,numHemiLights:N.hemi.length,numDirLightShadows:N.directionalShadowMap.length,numPointLightShadows:N.pointShadowMap.length,numSpotLightShadows:N.spotShadowMap.length,numSpotLightShadowsWithMaps:N.numSpotLightShadowsWithMaps,numLightProbes:N.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:w.dithering,shadowMapEnabled:o.shadowMap.enabled&&B.length>0,shadowMapType:o.shadowMap.type,toneMapping:Qe,decodeVideoTexture:Rt&&w.map.isVideoTexture===!0&&Le.getTransfer(w.map.colorSpace)===Ge,decodeVideoTextureEmissive:Se&&w.emissiveMap.isVideoTexture===!0&&Le.getTransfer(w.emissiveMap.colorSpace)===Ge,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ea,flipSided:w.side===$n,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:ce&&w.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&w.extensions.multiDraw===!0||Ut)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return yn.vertexUv1s=g.has(1),yn.vertexUv2s=g.has(2),yn.vertexUv3s=g.has(3),g.clear(),yn}function S(w){const N=[];if(w.shaderID?N.push(w.shaderID):(N.push(w.customVertexShaderID),N.push(w.customFragmentShaderID)),w.defines!==void 0)for(const B in w.defines)N.push(B),N.push(w.defines[B]);return w.isRawShaderMaterial===!1&&(U(N,w),O(N,w),N.push(o.outputColorSpace)),N.push(w.customProgramCacheKey),N.join()}function U(w,N){w.push(N.precision),w.push(N.outputColorSpace),w.push(N.envMapMode),w.push(N.envMapCubeUVHeight),w.push(N.mapUv),w.push(N.alphaMapUv),w.push(N.lightMapUv),w.push(N.aoMapUv),w.push(N.bumpMapUv),w.push(N.normalMapUv),w.push(N.displacementMapUv),w.push(N.emissiveMapUv),w.push(N.metalnessMapUv),w.push(N.roughnessMapUv),w.push(N.anisotropyMapUv),w.push(N.clearcoatMapUv),w.push(N.clearcoatNormalMapUv),w.push(N.clearcoatRoughnessMapUv),w.push(N.iridescenceMapUv),w.push(N.iridescenceThicknessMapUv),w.push(N.sheenColorMapUv),w.push(N.sheenRoughnessMapUv),w.push(N.specularMapUv),w.push(N.specularColorMapUv),w.push(N.specularIntensityMapUv),w.push(N.transmissionMapUv),w.push(N.thicknessMapUv),w.push(N.combine),w.push(N.fogExp2),w.push(N.sizeAttenuation),w.push(N.morphTargetsCount),w.push(N.morphAttributeCount),w.push(N.numDirLights),w.push(N.numPointLights),w.push(N.numSpotLights),w.push(N.numSpotLightMaps),w.push(N.numHemiLights),w.push(N.numRectAreaLights),w.push(N.numDirLightShadows),w.push(N.numPointLightShadows),w.push(N.numSpotLightShadows),w.push(N.numSpotLightShadowsWithMaps),w.push(N.numLightProbes),w.push(N.shadowMapType),w.push(N.toneMapping),w.push(N.numClippingPlanes),w.push(N.numClipIntersection),w.push(N.depthPacking)}function O(w,N){h.disableAll(),N.supportsVertexTextures&&h.enable(0),N.instancing&&h.enable(1),N.instancingColor&&h.enable(2),N.instancingMorph&&h.enable(3),N.matcap&&h.enable(4),N.envMap&&h.enable(5),N.normalMapObjectSpace&&h.enable(6),N.normalMapTangentSpace&&h.enable(7),N.clearcoat&&h.enable(8),N.iridescence&&h.enable(9),N.alphaTest&&h.enable(10),N.vertexColors&&h.enable(11),N.vertexAlphas&&h.enable(12),N.vertexUv1s&&h.enable(13),N.vertexUv2s&&h.enable(14),N.vertexUv3s&&h.enable(15),N.vertexTangents&&h.enable(16),N.anisotropy&&h.enable(17),N.alphaHash&&h.enable(18),N.batching&&h.enable(19),N.dispersion&&h.enable(20),N.batchingColor&&h.enable(21),w.push(h.mask),h.disableAll(),N.fog&&h.enable(0),N.useFog&&h.enable(1),N.flatShading&&h.enable(2),N.logarithmicDepthBuffer&&h.enable(3),N.reverseDepthBuffer&&h.enable(4),N.skinning&&h.enable(5),N.morphTargets&&h.enable(6),N.morphNormals&&h.enable(7),N.morphColors&&h.enable(8),N.premultipliedAlpha&&h.enable(9),N.shadowMapEnabled&&h.enable(10),N.doubleSided&&h.enable(11),N.flipSided&&h.enable(12),N.useDepthPacking&&h.enable(13),N.dithering&&h.enable(14),N.transmission&&h.enable(15),N.sheen&&h.enable(16),N.opaque&&h.enable(17),N.pointsUvs&&h.enable(18),N.decodeVideoTexture&&h.enable(19),N.decodeVideoTextureEmissive&&h.enable(20),N.alphaToCoverage&&h.enable(21),w.push(h.mask)}function E(w){const N=b[w.type];let B;if(N){const et=Zi[N];B=LT.clone(et.uniforms)}else B=w.uniforms;return B}function V(w,N){let B;for(let et=0,Y=v.length;et<Y;et++){const H=v[et];if(H.cacheKey===N){B=H,++B.usedTimes;break}}return B===void 0&&(B=new nC(o,N,w,f),v.push(B)),B}function F(w){if(--w.usedTimes===0){const N=v.indexOf(w);v[N]=v[v.length-1],v.pop(),w.destroy()}}function P(w){p.remove(w)}function k(){p.dispose()}return{getParameters:y,getProgramCacheKey:S,getUniforms:E,acquireProgram:V,releaseProgram:F,releaseShaderCache:P,programs:v,dispose:k}}function oC(){let o=new WeakMap;function e(d){return o.has(d)}function i(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function s(d){o.delete(d)}function l(d,h,p){o.get(d)[h]=p}function f(){o=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:f}}function lC(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function Cx(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function Nx(){const o=[];let e=0;const i=[],s=[],l=[];function f(){e=0,i.length=0,s.length=0,l.length=0}function d(m,_,M,b,T,y){let S=o[e];return S===void 0?(S={id:m.id,object:m,geometry:_,material:M,groupOrder:b,renderOrder:m.renderOrder,z:T,group:y},o[e]=S):(S.id=m.id,S.object=m,S.geometry=_,S.material=M,S.groupOrder=b,S.renderOrder=m.renderOrder,S.z=T,S.group=y),e++,S}function h(m,_,M,b,T,y){const S=d(m,_,M,b,T,y);M.transmission>0?s.push(S):M.transparent===!0?l.push(S):i.push(S)}function p(m,_,M,b,T,y){const S=d(m,_,M,b,T,y);M.transmission>0?s.unshift(S):M.transparent===!0?l.unshift(S):i.unshift(S)}function g(m,_){i.length>1&&i.sort(m||lC),s.length>1&&s.sort(_||Cx),l.length>1&&l.sort(_||Cx)}function v(){for(let m=e,_=o.length;m<_;m++){const M=o[m];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:s,transparent:l,init:f,push:h,unshift:p,finish:v,sort:g}}function cC(){let o=new WeakMap;function e(s,l){const f=o.get(s);let d;return f===void 0?(d=new Nx,o.set(s,[d])):l>=f.length?(d=new Nx,f.push(d)):d=f[l],d}function i(){o=new WeakMap}return{get:e,dispose:i}}function uC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new rt,color:new Te};break;case"SpotLight":i={position:new rt,direction:new rt,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new rt,color:new Te,distance:0,decay:0};break;case"HemisphereLight":i={direction:new rt,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":i={color:new Te,position:new rt,halfWidth:new rt,halfHeight:new rt};break}return o[e.id]=i,i}}}function fC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let dC=0;function hC(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function pC(o){const e=new uC,i=fC(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)s.probe.push(new rt);const l=new rt,f=new en,d=new en;function h(g){let v=0,m=0,_=0;for(let w=0;w<9;w++)s.probe[w].set(0,0,0);let M=0,b=0,T=0,y=0,S=0,U=0,O=0,E=0,V=0,F=0,P=0;g.sort(hC);for(let w=0,N=g.length;w<N;w++){const B=g[w],et=B.color,Y=B.intensity,H=B.distance,st=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)v+=et.r*Y,m+=et.g*Y,_+=et.b*Y;else if(B.isLightProbe){for(let G=0;G<9;G++)s.probe[G].addScaledVector(B.sh.coefficients[G],Y);P++}else if(B.isDirectionalLight){const G=e.get(B);if(G.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const at=B.shadow,J=i.get(B);J.shadowIntensity=at.intensity,J.shadowBias=at.bias,J.shadowNormalBias=at.normalBias,J.shadowRadius=at.radius,J.shadowMapSize=at.mapSize,s.directionalShadow[M]=J,s.directionalShadowMap[M]=st,s.directionalShadowMatrix[M]=B.shadow.matrix,U++}s.directional[M]=G,M++}else if(B.isSpotLight){const G=e.get(B);G.position.setFromMatrixPosition(B.matrixWorld),G.color.copy(et).multiplyScalar(Y),G.distance=H,G.coneCos=Math.cos(B.angle),G.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),G.decay=B.decay,s.spot[T]=G;const at=B.shadow;if(B.map&&(s.spotLightMap[V]=B.map,V++,at.updateMatrices(B),B.castShadow&&F++),s.spotLightMatrix[T]=at.matrix,B.castShadow){const J=i.get(B);J.shadowIntensity=at.intensity,J.shadowBias=at.bias,J.shadowNormalBias=at.normalBias,J.shadowRadius=at.radius,J.shadowMapSize=at.mapSize,s.spotShadow[T]=J,s.spotShadowMap[T]=st,E++}T++}else if(B.isRectAreaLight){const G=e.get(B);G.color.copy(et).multiplyScalar(Y),G.halfWidth.set(B.width*.5,0,0),G.halfHeight.set(0,B.height*.5,0),s.rectArea[y]=G,y++}else if(B.isPointLight){const G=e.get(B);if(G.color.copy(B.color).multiplyScalar(B.intensity),G.distance=B.distance,G.decay=B.decay,B.castShadow){const at=B.shadow,J=i.get(B);J.shadowIntensity=at.intensity,J.shadowBias=at.bias,J.shadowNormalBias=at.normalBias,J.shadowRadius=at.radius,J.shadowMapSize=at.mapSize,J.shadowCameraNear=at.camera.near,J.shadowCameraFar=at.camera.far,s.pointShadow[b]=J,s.pointShadowMap[b]=st,s.pointShadowMatrix[b]=B.shadow.matrix,O++}s.point[b]=G,b++}else if(B.isHemisphereLight){const G=e.get(B);G.skyColor.copy(B.color).multiplyScalar(Y),G.groundColor.copy(B.groundColor).multiplyScalar(Y),s.hemi[S]=G,S++}}y>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ot.LTC_FLOAT_1,s.rectAreaLTC2=Ot.LTC_FLOAT_2):(s.rectAreaLTC1=Ot.LTC_HALF_1,s.rectAreaLTC2=Ot.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=m,s.ambient[2]=_;const k=s.hash;(k.directionalLength!==M||k.pointLength!==b||k.spotLength!==T||k.rectAreaLength!==y||k.hemiLength!==S||k.numDirectionalShadows!==U||k.numPointShadows!==O||k.numSpotShadows!==E||k.numSpotMaps!==V||k.numLightProbes!==P)&&(s.directional.length=M,s.spot.length=T,s.rectArea.length=y,s.point.length=b,s.hemi.length=S,s.directionalShadow.length=U,s.directionalShadowMap.length=U,s.pointShadow.length=O,s.pointShadowMap.length=O,s.spotShadow.length=E,s.spotShadowMap.length=E,s.directionalShadowMatrix.length=U,s.pointShadowMatrix.length=O,s.spotLightMatrix.length=E+V-F,s.spotLightMap.length=V,s.numSpotLightShadowsWithMaps=F,s.numLightProbes=P,k.directionalLength=M,k.pointLength=b,k.spotLength=T,k.rectAreaLength=y,k.hemiLength=S,k.numDirectionalShadows=U,k.numPointShadows=O,k.numSpotShadows=E,k.numSpotMaps=V,k.numLightProbes=P,s.version=dC++)}function p(g,v){let m=0,_=0,M=0,b=0,T=0;const y=v.matrixWorldInverse;for(let S=0,U=g.length;S<U;S++){const O=g[S];if(O.isDirectionalLight){const E=s.directional[m];E.direction.setFromMatrixPosition(O.matrixWorld),l.setFromMatrixPosition(O.target.matrixWorld),E.direction.sub(l),E.direction.transformDirection(y),m++}else if(O.isSpotLight){const E=s.spot[M];E.position.setFromMatrixPosition(O.matrixWorld),E.position.applyMatrix4(y),E.direction.setFromMatrixPosition(O.matrixWorld),l.setFromMatrixPosition(O.target.matrixWorld),E.direction.sub(l),E.direction.transformDirection(y),M++}else if(O.isRectAreaLight){const E=s.rectArea[b];E.position.setFromMatrixPosition(O.matrixWorld),E.position.applyMatrix4(y),d.identity(),f.copy(O.matrixWorld),f.premultiply(y),d.extractRotation(f),E.halfWidth.set(O.width*.5,0,0),E.halfHeight.set(0,O.height*.5,0),E.halfWidth.applyMatrix4(d),E.halfHeight.applyMatrix4(d),b++}else if(O.isPointLight){const E=s.point[_];E.position.setFromMatrixPosition(O.matrixWorld),E.position.applyMatrix4(y),_++}else if(O.isHemisphereLight){const E=s.hemi[T];E.direction.setFromMatrixPosition(O.matrixWorld),E.direction.transformDirection(y),T++}}}return{setup:h,setupView:p,state:s}}function Dx(o){const e=new pC(o),i=[],s=[];function l(v){g.camera=v,i.length=0,s.length=0}function f(v){i.push(v)}function d(v){s.push(v)}function h(){e.setup(i)}function p(v){e.setupView(i,v)}const g={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:g,setupLights:h,setupLightsView:p,pushLight:f,pushShadow:d}}function mC(o){let e=new WeakMap;function i(l,f=0){const d=e.get(l);let h;return d===void 0?(h=new Dx(o),e.set(l,[h])):f>=d.length?(h=new Dx(o),d.push(h)):h=d[f],h}function s(){e=new WeakMap}return{get:i,dispose:s}}const gC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vC=`uniform sampler2D shadow_pass;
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
}`;function _C(o,e,i){let s=new am;const l=new Ie,f=new Ie,d=new rn,h=new VT({depthPacking:eT}),p=new jT,g={},v=i.maxTextureSize,m={[dr]:$n,[$n]:dr,[Ea]:Ea},_=new hr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:gC,fragmentShader:vC}),M=_.clone();M.defines.HORIZONTAL_PASS=1;const b=new bi;b.setAttribute("position",new Qi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new Ii(b,_),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jx;let S=this.type;this.render=function(F,P,k){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||F.length===0)return;const w=o.getRenderTarget(),N=o.getActiveCubeFace(),B=o.getActiveMipmapLevel(),et=o.state;et.setBlending(ur),et.buffers.color.setClear(1,1,1,1),et.buffers.depth.setTest(!0),et.setScissorTest(!1);const Y=S!==ba&&this.type===ba,H=S===ba&&this.type!==ba;for(let st=0,G=F.length;st<G;st++){const at=F[st],J=at.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",at,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;l.copy(J.mapSize);const xt=J.getFrameExtents();if(l.multiply(xt),f.copy(J.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(f.x=Math.floor(v/xt.x),l.x=f.x*xt.x,J.mapSize.x=f.x),l.y>v&&(f.y=Math.floor(v/xt.y),l.y=f.y*xt.y,J.mapSize.y=f.y)),J.map===null||Y===!0||H===!0){const Ft=this.type!==ba?{minFilter:Pi,magFilter:Pi}:{};J.map!==null&&J.map.dispose(),J.map=new Jr(l.x,l.y,Ft),J.map.texture.name=at.name+".shadowMap",J.camera.updateProjectionMatrix()}o.setRenderTarget(J.map),o.clear();const Mt=J.getViewportCount();for(let Ft=0;Ft<Mt;Ft++){const te=J.getViewport(Ft);d.set(f.x*te.x,f.y*te.y,f.x*te.z,f.y*te.w),et.viewport(d),J.updateMatrices(at,Ft),s=J.getFrustum(),E(P,k,J.camera,at,this.type)}J.isPointLightShadow!==!0&&this.type===ba&&U(J,k),J.needsUpdate=!1}S=this.type,y.needsUpdate=!1,o.setRenderTarget(w,N,B)};function U(F,P){const k=e.update(T);_.defines.VSM_SAMPLES!==F.blurSamples&&(_.defines.VSM_SAMPLES=F.blurSamples,M.defines.VSM_SAMPLES=F.blurSamples,_.needsUpdate=!0,M.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new Jr(l.x,l.y)),_.uniforms.shadow_pass.value=F.map.texture,_.uniforms.resolution.value=F.mapSize,_.uniforms.radius.value=F.radius,o.setRenderTarget(F.mapPass),o.clear(),o.renderBufferDirect(P,null,k,_,T,null),M.uniforms.shadow_pass.value=F.mapPass.texture,M.uniforms.resolution.value=F.mapSize,M.uniforms.radius.value=F.radius,o.setRenderTarget(F.map),o.clear(),o.renderBufferDirect(P,null,k,M,T,null)}function O(F,P,k,w){let N=null;const B=k.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(B!==void 0)N=B;else if(N=k.isPointLight===!0?p:h,o.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const et=N.uuid,Y=P.uuid;let H=g[et];H===void 0&&(H={},g[et]=H);let st=H[Y];st===void 0&&(st=N.clone(),H[Y]=st,P.addEventListener("dispose",V)),N=st}if(N.visible=P.visible,N.wireframe=P.wireframe,w===ba?N.side=P.shadowSide!==null?P.shadowSide:P.side:N.side=P.shadowSide!==null?P.shadowSide:m[P.side],N.alphaMap=P.alphaMap,N.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,N.map=P.map,N.clipShadows=P.clipShadows,N.clippingPlanes=P.clippingPlanes,N.clipIntersection=P.clipIntersection,N.displacementMap=P.displacementMap,N.displacementScale=P.displacementScale,N.displacementBias=P.displacementBias,N.wireframeLinewidth=P.wireframeLinewidth,N.linewidth=P.linewidth,k.isPointLight===!0&&N.isMeshDistanceMaterial===!0){const et=o.properties.get(N);et.light=k}return N}function E(F,P,k,w,N){if(F.visible===!1)return;if(F.layers.test(P.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&N===ba)&&(!F.frustumCulled||s.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,F.matrixWorld);const Y=e.update(F),H=F.material;if(Array.isArray(H)){const st=Y.groups;for(let G=0,at=st.length;G<at;G++){const J=st[G],xt=H[J.materialIndex];if(xt&&xt.visible){const Mt=O(F,xt,w,N);F.onBeforeShadow(o,F,P,k,Y,Mt,J),o.renderBufferDirect(k,null,Y,Mt,F,J),F.onAfterShadow(o,F,P,k,Y,Mt,J)}}}else if(H.visible){const st=O(F,H,w,N);F.onBeforeShadow(o,F,P,k,Y,st,null),o.renderBufferDirect(k,null,Y,st,F,null),F.onAfterShadow(o,F,P,k,Y,st,null)}}const et=F.children;for(let Y=0,H=et.length;Y<H;Y++)E(et[Y],P,k,w,N)}function V(F){F.target.removeEventListener("dispose",V);for(const k in g){const w=g[k],N=F.target.uuid;N in w&&(w[N].dispose(),delete w[N])}}}const xC={[sp]:op,[lp]:fp,[cp]:dp,[ro]:up,[op]:sp,[fp]:lp,[dp]:cp,[up]:ro};function yC(o,e){function i(){let q=!1;const zt=new rn;let dt=null;const _t=new rn(0,0,0,0);return{setMask:function(Pt){dt!==Pt&&!q&&(o.colorMask(Pt,Pt,Pt,Pt),dt=Pt)},setLocked:function(Pt){q=Pt},setClear:function(Pt,Bt,ce,Qe,yn){yn===!0&&(Pt*=Qe,Bt*=Qe,ce*=Qe),zt.set(Pt,Bt,ce,Qe),_t.equals(zt)===!1&&(o.clearColor(Pt,Bt,ce,Qe),_t.copy(zt))},reset:function(){q=!1,dt=null,_t.set(-1,0,0,0)}}}function s(){let q=!1,zt=!1,dt=null,_t=null,Pt=null;return{setReversed:function(Bt){if(zt!==Bt){const ce=e.get("EXT_clip_control");Bt?ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.ZERO_TO_ONE_EXT):ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.NEGATIVE_ONE_TO_ONE_EXT),zt=Bt;const Qe=Pt;Pt=null,this.setClear(Qe)}},getReversed:function(){return zt},setTest:function(Bt){Bt?ft(o.DEPTH_TEST):Tt(o.DEPTH_TEST)},setMask:function(Bt){dt!==Bt&&!q&&(o.depthMask(Bt),dt=Bt)},setFunc:function(Bt){if(zt&&(Bt=xC[Bt]),_t!==Bt){switch(Bt){case sp:o.depthFunc(o.NEVER);break;case op:o.depthFunc(o.ALWAYS);break;case lp:o.depthFunc(o.LESS);break;case ro:o.depthFunc(o.LEQUAL);break;case cp:o.depthFunc(o.EQUAL);break;case up:o.depthFunc(o.GEQUAL);break;case fp:o.depthFunc(o.GREATER);break;case dp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}_t=Bt}},setLocked:function(Bt){q=Bt},setClear:function(Bt){Pt!==Bt&&(zt&&(Bt=1-Bt),o.clearDepth(Bt),Pt=Bt)},reset:function(){q=!1,dt=null,_t=null,Pt=null,zt=!1}}}function l(){let q=!1,zt=null,dt=null,_t=null,Pt=null,Bt=null,ce=null,Qe=null,yn=null;return{setTest:function(Ae){q||(Ae?ft(o.STENCIL_TEST):Tt(o.STENCIL_TEST))},setMask:function(Ae){zt!==Ae&&!q&&(o.stencilMask(Ae),zt=Ae)},setFunc:function(Ae,Ze,Sn){(dt!==Ae||_t!==Ze||Pt!==Sn)&&(o.stencilFunc(Ae,Ze,Sn),dt=Ae,_t=Ze,Pt=Sn)},setOp:function(Ae,Ze,Sn){(Bt!==Ae||ce!==Ze||Qe!==Sn)&&(o.stencilOp(Ae,Ze,Sn),Bt=Ae,ce=Ze,Qe=Sn)},setLocked:function(Ae){q=Ae},setClear:function(Ae){yn!==Ae&&(o.clearStencil(Ae),yn=Ae)},reset:function(){q=!1,zt=null,dt=null,_t=null,Pt=null,Bt=null,ce=null,Qe=null,yn=null}}}const f=new i,d=new s,h=new l,p=new WeakMap,g=new WeakMap;let v={},m={},_=new WeakMap,M=[],b=null,T=!1,y=null,S=null,U=null,O=null,E=null,V=null,F=null,P=new Te(0,0,0),k=0,w=!1,N=null,B=null,et=null,Y=null,H=null;const st=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,at=0;const J=o.getParameter(o.VERSION);J.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(J)[1]),G=at>=1):J.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),G=at>=2);let xt=null,Mt={};const Ft=o.getParameter(o.SCISSOR_BOX),te=o.getParameter(o.VIEWPORT),ge=new rn().fromArray(Ft),L=new rn().fromArray(te);function Q(q,zt,dt,_t){const Pt=new Uint8Array(4),Bt=o.createTexture();o.bindTexture(q,Bt),o.texParameteri(q,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(q,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let ce=0;ce<dt;ce++)q===o.TEXTURE_3D||q===o.TEXTURE_2D_ARRAY?o.texImage3D(zt,0,o.RGBA,1,1,_t,0,o.RGBA,o.UNSIGNED_BYTE,Pt):o.texImage2D(zt+ce,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Pt);return Bt}const mt={};mt[o.TEXTURE_2D]=Q(o.TEXTURE_2D,o.TEXTURE_2D,1),mt[o.TEXTURE_CUBE_MAP]=Q(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[o.TEXTURE_2D_ARRAY]=Q(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),mt[o.TEXTURE_3D]=Q(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),d.setClear(1),h.setClear(0),ft(o.DEPTH_TEST),d.setFunc(ro),le(!1),Jt(D_),ft(o.CULL_FACE),X(ur);function ft(q){v[q]!==!0&&(o.enable(q),v[q]=!0)}function Tt(q){v[q]!==!1&&(o.disable(q),v[q]=!1)}function jt(q,zt){return m[q]!==zt?(o.bindFramebuffer(q,zt),m[q]=zt,q===o.DRAW_FRAMEBUFFER&&(m[o.FRAMEBUFFER]=zt),q===o.FRAMEBUFFER&&(m[o.DRAW_FRAMEBUFFER]=zt),!0):!1}function Ut(q,zt){let dt=M,_t=!1;if(q){dt=_.get(zt),dt===void 0&&(dt=[],_.set(zt,dt));const Pt=q.textures;if(dt.length!==Pt.length||dt[0]!==o.COLOR_ATTACHMENT0){for(let Bt=0,ce=Pt.length;Bt<ce;Bt++)dt[Bt]=o.COLOR_ATTACHMENT0+Bt;dt.length=Pt.length,_t=!0}}else dt[0]!==o.BACK&&(dt[0]=o.BACK,_t=!0);_t&&o.drawBuffers(dt)}function Rt(q){return b!==q?(o.useProgram(q),b=q,!0):!1}const Ht={[qr]:o.FUNC_ADD,[w2]:o.FUNC_SUBTRACT,[R2]:o.FUNC_REVERSE_SUBTRACT};Ht[C2]=o.MIN,Ht[N2]=o.MAX;const oe={[D2]:o.ZERO,[U2]:o.ONE,[L2]:o.SRC_COLOR,[ap]:o.SRC_ALPHA,[F2]:o.SRC_ALPHA_SATURATE,[z2]:o.DST_COLOR,[I2]:o.DST_ALPHA,[O2]:o.ONE_MINUS_SRC_COLOR,[rp]:o.ONE_MINUS_SRC_ALPHA,[B2]:o.ONE_MINUS_DST_COLOR,[P2]:o.ONE_MINUS_DST_ALPHA,[H2]:o.CONSTANT_COLOR,[k2]:o.ONE_MINUS_CONSTANT_COLOR,[G2]:o.CONSTANT_ALPHA,[V2]:o.ONE_MINUS_CONSTANT_ALPHA};function X(q,zt,dt,_t,Pt,Bt,ce,Qe,yn,Ae){if(q===ur){T===!0&&(Tt(o.BLEND),T=!1);return}if(T===!1&&(ft(o.BLEND),T=!0),q!==A2){if(q!==y||Ae!==w){if((S!==qr||E!==qr)&&(o.blendEquation(o.FUNC_ADD),S=qr,E=qr),Ae)switch(q){case no:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case U_:o.blendFunc(o.ONE,o.ONE);break;case L_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case O_:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case no:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case U_:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case L_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case O_:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}U=null,O=null,V=null,F=null,P.set(0,0,0),k=0,y=q,w=Ae}return}Pt=Pt||zt,Bt=Bt||dt,ce=ce||_t,(zt!==S||Pt!==E)&&(o.blendEquationSeparate(Ht[zt],Ht[Pt]),S=zt,E=Pt),(dt!==U||_t!==O||Bt!==V||ce!==F)&&(o.blendFuncSeparate(oe[dt],oe[_t],oe[Bt],oe[ce]),U=dt,O=_t,V=Bt,F=ce),(Qe.equals(P)===!1||yn!==k)&&(o.blendColor(Qe.r,Qe.g,Qe.b,yn),P.copy(Qe),k=yn),y=q,w=!1}function pn(q,zt){q.side===Ea?Tt(o.CULL_FACE):ft(o.CULL_FACE);let dt=q.side===$n;zt&&(dt=!dt),le(dt),q.blending===no&&q.transparent===!1?X(ur):X(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),d.setFunc(q.depthFunc),d.setTest(q.depthTest),d.setMask(q.depthWrite),f.setMask(q.colorWrite);const _t=q.stencilWrite;h.setTest(_t),_t&&(h.setMask(q.stencilWriteMask),h.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),h.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Se(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?ft(o.SAMPLE_ALPHA_TO_COVERAGE):Tt(o.SAMPLE_ALPHA_TO_COVERAGE)}function le(q){N!==q&&(q?o.frontFace(o.CW):o.frontFace(o.CCW),N=q)}function Jt(q){q!==b2?(ft(o.CULL_FACE),q!==B&&(q===D_?o.cullFace(o.BACK):q===E2?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Tt(o.CULL_FACE),B=q}function Nt(q){q!==et&&(G&&o.lineWidth(q),et=q)}function Se(q,zt,dt){q?(ft(o.POLYGON_OFFSET_FILL),(Y!==zt||H!==dt)&&(o.polygonOffset(zt,dt),Y=zt,H=dt)):Tt(o.POLYGON_OFFSET_FILL)}function Wt(q){q?ft(o.SCISSOR_TEST):Tt(o.SCISSOR_TEST)}function I(q){q===void 0&&(q=o.TEXTURE0+st-1),xt!==q&&(o.activeTexture(q),xt=q)}function C(q,zt,dt){dt===void 0&&(xt===null?dt=o.TEXTURE0+st-1:dt=xt);let _t=Mt[dt];_t===void 0&&(_t={type:void 0,texture:void 0},Mt[dt]=_t),(_t.type!==q||_t.texture!==zt)&&(xt!==dt&&(o.activeTexture(dt),xt=dt),o.bindTexture(q,zt||mt[q]),_t.type=q,_t.texture=zt)}function ot(){const q=Mt[xt];q!==void 0&&q.type!==void 0&&(o.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function vt(){try{o.compressedTexImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function St(){try{o.compressedTexImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function gt(){try{o.texSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function qt(){try{o.texSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function It(){try{o.compressedTexSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Zt(){try{o.compressedTexSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ee(){try{o.texStorage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function bt(){try{o.texStorage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Vt(){try{o.texImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ne(){try{o.texImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ae(q){ge.equals(q)===!1&&(o.scissor(q.x,q.y,q.z,q.w),ge.copy(q))}function Gt(q){L.equals(q)===!1&&(o.viewport(q.x,q.y,q.z,q.w),L.copy(q))}function ve(q,zt){let dt=g.get(zt);dt===void 0&&(dt=new WeakMap,g.set(zt,dt));let _t=dt.get(q);_t===void 0&&(_t=o.getUniformBlockIndex(zt,q.name),dt.set(q,_t))}function ue(q,zt){const _t=g.get(zt).get(q);p.get(zt)!==_t&&(o.uniformBlockBinding(zt,_t,q.__bindingPointIndex),p.set(zt,_t))}function He(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},xt=null,Mt={},m={},_=new WeakMap,M=[],b=null,T=!1,y=null,S=null,U=null,O=null,E=null,V=null,F=null,P=new Te(0,0,0),k=0,w=!1,N=null,B=null,et=null,Y=null,H=null,ge.set(0,0,o.canvas.width,o.canvas.height),L.set(0,0,o.canvas.width,o.canvas.height),f.reset(),d.reset(),h.reset()}return{buffers:{color:f,depth:d,stencil:h},enable:ft,disable:Tt,bindFramebuffer:jt,drawBuffers:Ut,useProgram:Rt,setBlending:X,setMaterial:pn,setFlipSided:le,setCullFace:Jt,setLineWidth:Nt,setPolygonOffset:Se,setScissorTest:Wt,activeTexture:I,bindTexture:C,unbindTexture:ot,compressedTexImage2D:vt,compressedTexImage3D:St,texImage2D:Vt,texImage3D:ne,updateUBOMapping:ve,uniformBlockBinding:ue,texStorage2D:ee,texStorage3D:bt,texSubImage2D:gt,texSubImage3D:qt,compressedTexSubImage2D:It,compressedTexSubImage3D:Zt,scissor:ae,viewport:Gt,reset:He}}function SC(o,e,i,s,l,f,d){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new Ie,v=new WeakMap;let m;const _=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(I,C){return M?new OffscreenCanvas(I,C):Uu("canvas")}function T(I,C,ot){let vt=1;const St=Wt(I);if((St.width>ot||St.height>ot)&&(vt=ot/Math.max(St.width,St.height)),vt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const gt=Math.floor(vt*St.width),qt=Math.floor(vt*St.height);m===void 0&&(m=b(gt,qt));const It=C?b(gt,qt):m;return It.width=gt,It.height=qt,It.getContext("2d").drawImage(I,0,0,gt,qt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+gt+"x"+qt+")."),It}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),I;return I}function y(I){return I.generateMipmaps}function S(I){o.generateMipmap(I)}function U(I){return I.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?o.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function O(I,C,ot,vt,St=!1){if(I!==null){if(o[I]!==void 0)return o[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let gt=C;if(C===o.RED&&(ot===o.FLOAT&&(gt=o.R32F),ot===o.HALF_FLOAT&&(gt=o.R16F),ot===o.UNSIGNED_BYTE&&(gt=o.R8)),C===o.RED_INTEGER&&(ot===o.UNSIGNED_BYTE&&(gt=o.R8UI),ot===o.UNSIGNED_SHORT&&(gt=o.R16UI),ot===o.UNSIGNED_INT&&(gt=o.R32UI),ot===o.BYTE&&(gt=o.R8I),ot===o.SHORT&&(gt=o.R16I),ot===o.INT&&(gt=o.R32I)),C===o.RG&&(ot===o.FLOAT&&(gt=o.RG32F),ot===o.HALF_FLOAT&&(gt=o.RG16F),ot===o.UNSIGNED_BYTE&&(gt=o.RG8)),C===o.RG_INTEGER&&(ot===o.UNSIGNED_BYTE&&(gt=o.RG8UI),ot===o.UNSIGNED_SHORT&&(gt=o.RG16UI),ot===o.UNSIGNED_INT&&(gt=o.RG32UI),ot===o.BYTE&&(gt=o.RG8I),ot===o.SHORT&&(gt=o.RG16I),ot===o.INT&&(gt=o.RG32I)),C===o.RGB_INTEGER&&(ot===o.UNSIGNED_BYTE&&(gt=o.RGB8UI),ot===o.UNSIGNED_SHORT&&(gt=o.RGB16UI),ot===o.UNSIGNED_INT&&(gt=o.RGB32UI),ot===o.BYTE&&(gt=o.RGB8I),ot===o.SHORT&&(gt=o.RGB16I),ot===o.INT&&(gt=o.RGB32I)),C===o.RGBA_INTEGER&&(ot===o.UNSIGNED_BYTE&&(gt=o.RGBA8UI),ot===o.UNSIGNED_SHORT&&(gt=o.RGBA16UI),ot===o.UNSIGNED_INT&&(gt=o.RGBA32UI),ot===o.BYTE&&(gt=o.RGBA8I),ot===o.SHORT&&(gt=o.RGBA16I),ot===o.INT&&(gt=o.RGBA32I)),C===o.RGB&&ot===o.UNSIGNED_INT_5_9_9_9_REV&&(gt=o.RGB9_E5),C===o.RGBA){const qt=St?Nu:Le.getTransfer(vt);ot===o.FLOAT&&(gt=o.RGBA32F),ot===o.HALF_FLOAT&&(gt=o.RGBA16F),ot===o.UNSIGNED_BYTE&&(gt=qt===Ge?o.SRGB8_ALPHA8:o.RGBA8),ot===o.UNSIGNED_SHORT_4_4_4_4&&(gt=o.RGBA4),ot===o.UNSIGNED_SHORT_5_5_5_1&&(gt=o.RGB5_A1)}return(gt===o.R16F||gt===o.R32F||gt===o.RG16F||gt===o.RG32F||gt===o.RGBA16F||gt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),gt}function E(I,C){let ot;return I?C===null||C===Qr||C===Ml?ot=o.DEPTH24_STENCIL8:C===Ta?ot=o.DEPTH32F_STENCIL8:C===Sl&&(ot=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Qr||C===Ml?ot=o.DEPTH_COMPONENT24:C===Ta?ot=o.DEPTH_COMPONENT32F:C===Sl&&(ot=o.DEPTH_COMPONENT16),ot}function V(I,C){return y(I)===!0||I.isFramebufferTexture&&I.minFilter!==Pi&&I.minFilter!==Ki?Math.log2(Math.max(C.width,C.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?C.mipmaps.length:1}function F(I){const C=I.target;C.removeEventListener("dispose",F),k(C),C.isVideoTexture&&v.delete(C)}function P(I){const C=I.target;C.removeEventListener("dispose",P),N(C)}function k(I){const C=s.get(I);if(C.__webglInit===void 0)return;const ot=I.source,vt=_.get(ot);if(vt){const St=vt[C.__cacheKey];St.usedTimes--,St.usedTimes===0&&w(I),Object.keys(vt).length===0&&_.delete(ot)}s.remove(I)}function w(I){const C=s.get(I);o.deleteTexture(C.__webglTexture);const ot=I.source,vt=_.get(ot);delete vt[C.__cacheKey],d.memory.textures--}function N(I){const C=s.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),s.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let vt=0;vt<6;vt++){if(Array.isArray(C.__webglFramebuffer[vt]))for(let St=0;St<C.__webglFramebuffer[vt].length;St++)o.deleteFramebuffer(C.__webglFramebuffer[vt][St]);else o.deleteFramebuffer(C.__webglFramebuffer[vt]);C.__webglDepthbuffer&&o.deleteRenderbuffer(C.__webglDepthbuffer[vt])}else{if(Array.isArray(C.__webglFramebuffer))for(let vt=0;vt<C.__webglFramebuffer.length;vt++)o.deleteFramebuffer(C.__webglFramebuffer[vt]);else o.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&o.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&o.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let vt=0;vt<C.__webglColorRenderbuffer.length;vt++)C.__webglColorRenderbuffer[vt]&&o.deleteRenderbuffer(C.__webglColorRenderbuffer[vt]);C.__webglDepthRenderbuffer&&o.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const ot=I.textures;for(let vt=0,St=ot.length;vt<St;vt++){const gt=s.get(ot[vt]);gt.__webglTexture&&(o.deleteTexture(gt.__webglTexture),d.memory.textures--),s.remove(ot[vt])}s.remove(I)}let B=0;function et(){B=0}function Y(){const I=B;return I>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+l.maxTextures),B+=1,I}function H(I){const C=[];return C.push(I.wrapS),C.push(I.wrapT),C.push(I.wrapR||0),C.push(I.magFilter),C.push(I.minFilter),C.push(I.anisotropy),C.push(I.internalFormat),C.push(I.format),C.push(I.type),C.push(I.generateMipmaps),C.push(I.premultiplyAlpha),C.push(I.flipY),C.push(I.unpackAlignment),C.push(I.colorSpace),C.join()}function st(I,C){const ot=s.get(I);if(I.isVideoTexture&&Nt(I),I.isRenderTargetTexture===!1&&I.version>0&&ot.__version!==I.version){const vt=I.image;if(vt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{L(ot,I,C);return}}i.bindTexture(o.TEXTURE_2D,ot.__webglTexture,o.TEXTURE0+C)}function G(I,C){const ot=s.get(I);if(I.version>0&&ot.__version!==I.version){L(ot,I,C);return}i.bindTexture(o.TEXTURE_2D_ARRAY,ot.__webglTexture,o.TEXTURE0+C)}function at(I,C){const ot=s.get(I);if(I.version>0&&ot.__version!==I.version){L(ot,I,C);return}i.bindTexture(o.TEXTURE_3D,ot.__webglTexture,o.TEXTURE0+C)}function J(I,C){const ot=s.get(I);if(I.version>0&&ot.__version!==I.version){Q(ot,I,C);return}i.bindTexture(o.TEXTURE_CUBE_MAP,ot.__webglTexture,o.TEXTURE0+C)}const xt={[mp]:o.REPEAT,[Yr]:o.CLAMP_TO_EDGE,[gp]:o.MIRRORED_REPEAT},Mt={[Pi]:o.NEAREST,[$2]:o.NEAREST_MIPMAP_NEAREST,[$c]:o.NEAREST_MIPMAP_LINEAR,[Ki]:o.LINEAR,[Mh]:o.LINEAR_MIPMAP_NEAREST,[Zr]:o.LINEAR_MIPMAP_LINEAR},Ft={[iT]:o.NEVER,[cT]:o.ALWAYS,[aT]:o.LESS,[u1]:o.LEQUAL,[rT]:o.EQUAL,[lT]:o.GEQUAL,[sT]:o.GREATER,[oT]:o.NOTEQUAL};function te(I,C){if(C.type===Ta&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Ki||C.magFilter===Mh||C.magFilter===$c||C.magFilter===Zr||C.minFilter===Ki||C.minFilter===Mh||C.minFilter===$c||C.minFilter===Zr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(I,o.TEXTURE_WRAP_S,xt[C.wrapS]),o.texParameteri(I,o.TEXTURE_WRAP_T,xt[C.wrapT]),(I===o.TEXTURE_3D||I===o.TEXTURE_2D_ARRAY)&&o.texParameteri(I,o.TEXTURE_WRAP_R,xt[C.wrapR]),o.texParameteri(I,o.TEXTURE_MAG_FILTER,Mt[C.magFilter]),o.texParameteri(I,o.TEXTURE_MIN_FILTER,Mt[C.minFilter]),C.compareFunction&&(o.texParameteri(I,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(I,o.TEXTURE_COMPARE_FUNC,Ft[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Pi||C.minFilter!==$c&&C.minFilter!==Zr||C.type===Ta&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||s.get(C).__currentAnisotropy){const ot=e.get("EXT_texture_filter_anisotropic");o.texParameterf(I,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,l.getMaxAnisotropy())),s.get(C).__currentAnisotropy=C.anisotropy}}}function ge(I,C){let ot=!1;I.__webglInit===void 0&&(I.__webglInit=!0,C.addEventListener("dispose",F));const vt=C.source;let St=_.get(vt);St===void 0&&(St={},_.set(vt,St));const gt=H(C);if(gt!==I.__cacheKey){St[gt]===void 0&&(St[gt]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,ot=!0),St[gt].usedTimes++;const qt=St[I.__cacheKey];qt!==void 0&&(St[I.__cacheKey].usedTimes--,qt.usedTimes===0&&w(C)),I.__cacheKey=gt,I.__webglTexture=St[gt].texture}return ot}function L(I,C,ot){let vt=o.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(vt=o.TEXTURE_2D_ARRAY),C.isData3DTexture&&(vt=o.TEXTURE_3D);const St=ge(I,C),gt=C.source;i.bindTexture(vt,I.__webglTexture,o.TEXTURE0+ot);const qt=s.get(gt);if(gt.version!==qt.__version||St===!0){i.activeTexture(o.TEXTURE0+ot);const It=Le.getPrimaries(Le.workingColorSpace),Zt=C.colorSpace===cr?null:Le.getPrimaries(C.colorSpace),ee=C.colorSpace===cr||It===Zt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,C.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,C.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let bt=T(C.image,!1,l.maxTextureSize);bt=Se(C,bt);const Vt=f.convert(C.format,C.colorSpace),ne=f.convert(C.type);let ae=O(C.internalFormat,Vt,ne,C.colorSpace,C.isVideoTexture);te(vt,C);let Gt;const ve=C.mipmaps,ue=C.isVideoTexture!==!0,He=qt.__version===void 0||St===!0,q=gt.dataReady,zt=V(C,bt);if(C.isDepthTexture)ae=E(C.format===El,C.type),He&&(ue?i.texStorage2D(o.TEXTURE_2D,1,ae,bt.width,bt.height):i.texImage2D(o.TEXTURE_2D,0,ae,bt.width,bt.height,0,Vt,ne,null));else if(C.isDataTexture)if(ve.length>0){ue&&He&&i.texStorage2D(o.TEXTURE_2D,zt,ae,ve[0].width,ve[0].height);for(let dt=0,_t=ve.length;dt<_t;dt++)Gt=ve[dt],ue?q&&i.texSubImage2D(o.TEXTURE_2D,dt,0,0,Gt.width,Gt.height,Vt,ne,Gt.data):i.texImage2D(o.TEXTURE_2D,dt,ae,Gt.width,Gt.height,0,Vt,ne,Gt.data);C.generateMipmaps=!1}else ue?(He&&i.texStorage2D(o.TEXTURE_2D,zt,ae,bt.width,bt.height),q&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,bt.width,bt.height,Vt,ne,bt.data)):i.texImage2D(o.TEXTURE_2D,0,ae,bt.width,bt.height,0,Vt,ne,bt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){ue&&He&&i.texStorage3D(o.TEXTURE_2D_ARRAY,zt,ae,ve[0].width,ve[0].height,bt.depth);for(let dt=0,_t=ve.length;dt<_t;dt++)if(Gt=ve[dt],C.format!==Oi)if(Vt!==null)if(ue){if(q)if(C.layerUpdates.size>0){const Pt=ox(Gt.width,Gt.height,C.format,C.type);for(const Bt of C.layerUpdates){const ce=Gt.data.subarray(Bt*Pt/Gt.data.BYTES_PER_ELEMENT,(Bt+1)*Pt/Gt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,dt,0,0,Bt,Gt.width,Gt.height,1,Vt,ce)}C.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,dt,0,0,0,Gt.width,Gt.height,bt.depth,Vt,Gt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,dt,ae,Gt.width,Gt.height,bt.depth,0,Gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?q&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,dt,0,0,0,Gt.width,Gt.height,bt.depth,Vt,ne,Gt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,dt,ae,Gt.width,Gt.height,bt.depth,0,Vt,ne,Gt.data)}else{ue&&He&&i.texStorage2D(o.TEXTURE_2D,zt,ae,ve[0].width,ve[0].height);for(let dt=0,_t=ve.length;dt<_t;dt++)Gt=ve[dt],C.format!==Oi?Vt!==null?ue?q&&i.compressedTexSubImage2D(o.TEXTURE_2D,dt,0,0,Gt.width,Gt.height,Vt,Gt.data):i.compressedTexImage2D(o.TEXTURE_2D,dt,ae,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?q&&i.texSubImage2D(o.TEXTURE_2D,dt,0,0,Gt.width,Gt.height,Vt,ne,Gt.data):i.texImage2D(o.TEXTURE_2D,dt,ae,Gt.width,Gt.height,0,Vt,ne,Gt.data)}else if(C.isDataArrayTexture)if(ue){if(He&&i.texStorage3D(o.TEXTURE_2D_ARRAY,zt,ae,bt.width,bt.height,bt.depth),q)if(C.layerUpdates.size>0){const dt=ox(bt.width,bt.height,C.format,C.type);for(const _t of C.layerUpdates){const Pt=bt.data.subarray(_t*dt/bt.data.BYTES_PER_ELEMENT,(_t+1)*dt/bt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,_t,bt.width,bt.height,1,Vt,ne,Pt)}C.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,Vt,ne,bt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,ae,bt.width,bt.height,bt.depth,0,Vt,ne,bt.data);else if(C.isData3DTexture)ue?(He&&i.texStorage3D(o.TEXTURE_3D,zt,ae,bt.width,bt.height,bt.depth),q&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,Vt,ne,bt.data)):i.texImage3D(o.TEXTURE_3D,0,ae,bt.width,bt.height,bt.depth,0,Vt,ne,bt.data);else if(C.isFramebufferTexture){if(He)if(ue)i.texStorage2D(o.TEXTURE_2D,zt,ae,bt.width,bt.height);else{let dt=bt.width,_t=bt.height;for(let Pt=0;Pt<zt;Pt++)i.texImage2D(o.TEXTURE_2D,Pt,ae,dt,_t,0,Vt,ne,null),dt>>=1,_t>>=1}}else if(ve.length>0){if(ue&&He){const dt=Wt(ve[0]);i.texStorage2D(o.TEXTURE_2D,zt,ae,dt.width,dt.height)}for(let dt=0,_t=ve.length;dt<_t;dt++)Gt=ve[dt],ue?q&&i.texSubImage2D(o.TEXTURE_2D,dt,0,0,Vt,ne,Gt):i.texImage2D(o.TEXTURE_2D,dt,ae,Vt,ne,Gt);C.generateMipmaps=!1}else if(ue){if(He){const dt=Wt(bt);i.texStorage2D(o.TEXTURE_2D,zt,ae,dt.width,dt.height)}q&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Vt,ne,bt)}else i.texImage2D(o.TEXTURE_2D,0,ae,Vt,ne,bt);y(C)&&S(vt),qt.__version=gt.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function Q(I,C,ot){if(C.image.length!==6)return;const vt=ge(I,C),St=C.source;i.bindTexture(o.TEXTURE_CUBE_MAP,I.__webglTexture,o.TEXTURE0+ot);const gt=s.get(St);if(St.version!==gt.__version||vt===!0){i.activeTexture(o.TEXTURE0+ot);const qt=Le.getPrimaries(Le.workingColorSpace),It=C.colorSpace===cr?null:Le.getPrimaries(C.colorSpace),Zt=C.colorSpace===cr||qt===It?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,C.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,C.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);const ee=C.isCompressedTexture||C.image[0].isCompressedTexture,bt=C.image[0]&&C.image[0].isDataTexture,Vt=[];for(let _t=0;_t<6;_t++)!ee&&!bt?Vt[_t]=T(C.image[_t],!0,l.maxCubemapSize):Vt[_t]=bt?C.image[_t].image:C.image[_t],Vt[_t]=Se(C,Vt[_t]);const ne=Vt[0],ae=f.convert(C.format,C.colorSpace),Gt=f.convert(C.type),ve=O(C.internalFormat,ae,Gt,C.colorSpace),ue=C.isVideoTexture!==!0,He=gt.__version===void 0||vt===!0,q=St.dataReady;let zt=V(C,ne);te(o.TEXTURE_CUBE_MAP,C);let dt;if(ee){ue&&He&&i.texStorage2D(o.TEXTURE_CUBE_MAP,zt,ve,ne.width,ne.height);for(let _t=0;_t<6;_t++){dt=Vt[_t].mipmaps;for(let Pt=0;Pt<dt.length;Pt++){const Bt=dt[Pt];C.format!==Oi?ae!==null?ue?q&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Pt,0,0,Bt.width,Bt.height,ae,Bt.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Pt,ve,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ue?q&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Pt,0,0,Bt.width,Bt.height,ae,Gt,Bt.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Pt,ve,Bt.width,Bt.height,0,ae,Gt,Bt.data)}}}else{if(dt=C.mipmaps,ue&&He){dt.length>0&&zt++;const _t=Wt(Vt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,zt,ve,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(bt){ue?q&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Vt[_t].width,Vt[_t].height,ae,Gt,Vt[_t].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,ve,Vt[_t].width,Vt[_t].height,0,ae,Gt,Vt[_t].data);for(let Pt=0;Pt<dt.length;Pt++){const ce=dt[Pt].image[_t].image;ue?q&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Pt+1,0,0,ce.width,ce.height,ae,Gt,ce.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Pt+1,ve,ce.width,ce.height,0,ae,Gt,ce.data)}}else{ue?q&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,ae,Gt,Vt[_t]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,ve,ae,Gt,Vt[_t]);for(let Pt=0;Pt<dt.length;Pt++){const Bt=dt[Pt];ue?q&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Pt+1,0,0,ae,Gt,Bt.image[_t]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Pt+1,ve,ae,Gt,Bt.image[_t])}}}y(C)&&S(o.TEXTURE_CUBE_MAP),gt.__version=St.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function mt(I,C,ot,vt,St,gt){const qt=f.convert(ot.format,ot.colorSpace),It=f.convert(ot.type),Zt=O(ot.internalFormat,qt,It,ot.colorSpace),ee=s.get(C),bt=s.get(ot);if(bt.__renderTarget=C,!ee.__hasExternalTextures){const Vt=Math.max(1,C.width>>gt),ne=Math.max(1,C.height>>gt);St===o.TEXTURE_3D||St===o.TEXTURE_2D_ARRAY?i.texImage3D(St,gt,Zt,Vt,ne,C.depth,0,qt,It,null):i.texImage2D(St,gt,Zt,Vt,ne,0,qt,It,null)}i.bindFramebuffer(o.FRAMEBUFFER,I),Jt(C)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,vt,St,bt.__webglTexture,0,le(C)):(St===o.TEXTURE_2D||St>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,vt,St,bt.__webglTexture,gt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function ft(I,C,ot){if(o.bindRenderbuffer(o.RENDERBUFFER,I),C.depthBuffer){const vt=C.depthTexture,St=vt&&vt.isDepthTexture?vt.type:null,gt=E(C.stencilBuffer,St),qt=C.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,It=le(C);Jt(C)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,It,gt,C.width,C.height):ot?o.renderbufferStorageMultisample(o.RENDERBUFFER,It,gt,C.width,C.height):o.renderbufferStorage(o.RENDERBUFFER,gt,C.width,C.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,qt,o.RENDERBUFFER,I)}else{const vt=C.textures;for(let St=0;St<vt.length;St++){const gt=vt[St],qt=f.convert(gt.format,gt.colorSpace),It=f.convert(gt.type),Zt=O(gt.internalFormat,qt,It,gt.colorSpace),ee=le(C);ot&&Jt(C)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,ee,Zt,C.width,C.height):Jt(C)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ee,Zt,C.width,C.height):o.renderbufferStorage(o.RENDERBUFFER,Zt,C.width,C.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Tt(I,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,I),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const vt=s.get(C.depthTexture);vt.__renderTarget=C,(!vt.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),st(C.depthTexture,0);const St=vt.__webglTexture,gt=le(C);if(C.depthTexture.format===bl)Jt(C)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,St,0,gt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,St,0);else if(C.depthTexture.format===El)Jt(C)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,St,0,gt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,St,0);else throw new Error("Unknown depthTexture format")}function jt(I){const C=s.get(I),ot=I.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==I.depthTexture){const vt=I.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),vt){const St=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,vt.removeEventListener("dispose",St)};vt.addEventListener("dispose",St),C.__depthDisposeCallback=St}C.__boundDepthTexture=vt}if(I.depthTexture&&!C.__autoAllocateDepthBuffer){if(ot)throw new Error("target.depthTexture not supported in Cube render targets");const vt=I.texture.mipmaps;vt&&vt.length>0?Tt(C.__webglFramebuffer[0],I):Tt(C.__webglFramebuffer,I)}else if(ot){C.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(i.bindFramebuffer(o.FRAMEBUFFER,C.__webglFramebuffer[vt]),C.__webglDepthbuffer[vt]===void 0)C.__webglDepthbuffer[vt]=o.createRenderbuffer(),ft(C.__webglDepthbuffer[vt],I,!1);else{const St=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,gt=C.__webglDepthbuffer[vt];o.bindRenderbuffer(o.RENDERBUFFER,gt),o.framebufferRenderbuffer(o.FRAMEBUFFER,St,o.RENDERBUFFER,gt)}}else{const vt=I.texture.mipmaps;if(vt&&vt.length>0?i.bindFramebuffer(o.FRAMEBUFFER,C.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=o.createRenderbuffer(),ft(C.__webglDepthbuffer,I,!1);else{const St=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,gt=C.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,gt),o.framebufferRenderbuffer(o.FRAMEBUFFER,St,o.RENDERBUFFER,gt)}}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Ut(I,C,ot){const vt=s.get(I);C!==void 0&&mt(vt.__webglFramebuffer,I,I.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),ot!==void 0&&jt(I)}function Rt(I){const C=I.texture,ot=s.get(I),vt=s.get(C);I.addEventListener("dispose",P);const St=I.textures,gt=I.isWebGLCubeRenderTarget===!0,qt=St.length>1;if(qt||(vt.__webglTexture===void 0&&(vt.__webglTexture=o.createTexture()),vt.__version=C.version,d.memory.textures++),gt){ot.__webglFramebuffer=[];for(let It=0;It<6;It++)if(C.mipmaps&&C.mipmaps.length>0){ot.__webglFramebuffer[It]=[];for(let Zt=0;Zt<C.mipmaps.length;Zt++)ot.__webglFramebuffer[It][Zt]=o.createFramebuffer()}else ot.__webglFramebuffer[It]=o.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){ot.__webglFramebuffer=[];for(let It=0;It<C.mipmaps.length;It++)ot.__webglFramebuffer[It]=o.createFramebuffer()}else ot.__webglFramebuffer=o.createFramebuffer();if(qt)for(let It=0,Zt=St.length;It<Zt;It++){const ee=s.get(St[It]);ee.__webglTexture===void 0&&(ee.__webglTexture=o.createTexture(),d.memory.textures++)}if(I.samples>0&&Jt(I)===!1){ot.__webglMultisampledFramebuffer=o.createFramebuffer(),ot.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,ot.__webglMultisampledFramebuffer);for(let It=0;It<St.length;It++){const Zt=St[It];ot.__webglColorRenderbuffer[It]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,ot.__webglColorRenderbuffer[It]);const ee=f.convert(Zt.format,Zt.colorSpace),bt=f.convert(Zt.type),Vt=O(Zt.internalFormat,ee,bt,Zt.colorSpace,I.isXRRenderTarget===!0),ne=le(I);o.renderbufferStorageMultisample(o.RENDERBUFFER,ne,Vt,I.width,I.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+It,o.RENDERBUFFER,ot.__webglColorRenderbuffer[It])}o.bindRenderbuffer(o.RENDERBUFFER,null),I.depthBuffer&&(ot.__webglDepthRenderbuffer=o.createRenderbuffer(),ft(ot.__webglDepthRenderbuffer,I,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(gt){i.bindTexture(o.TEXTURE_CUBE_MAP,vt.__webglTexture),te(o.TEXTURE_CUBE_MAP,C);for(let It=0;It<6;It++)if(C.mipmaps&&C.mipmaps.length>0)for(let Zt=0;Zt<C.mipmaps.length;Zt++)mt(ot.__webglFramebuffer[It][Zt],I,C,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+It,Zt);else mt(ot.__webglFramebuffer[It],I,C,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+It,0);y(C)&&S(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(qt){for(let It=0,Zt=St.length;It<Zt;It++){const ee=St[It],bt=s.get(ee);i.bindTexture(o.TEXTURE_2D,bt.__webglTexture),te(o.TEXTURE_2D,ee),mt(ot.__webglFramebuffer,I,ee,o.COLOR_ATTACHMENT0+It,o.TEXTURE_2D,0),y(ee)&&S(o.TEXTURE_2D)}i.unbindTexture()}else{let It=o.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(It=I.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(It,vt.__webglTexture),te(It,C),C.mipmaps&&C.mipmaps.length>0)for(let Zt=0;Zt<C.mipmaps.length;Zt++)mt(ot.__webglFramebuffer[Zt],I,C,o.COLOR_ATTACHMENT0,It,Zt);else mt(ot.__webglFramebuffer,I,C,o.COLOR_ATTACHMENT0,It,0);y(C)&&S(It),i.unbindTexture()}I.depthBuffer&&jt(I)}function Ht(I){const C=I.textures;for(let ot=0,vt=C.length;ot<vt;ot++){const St=C[ot];if(y(St)){const gt=U(I),qt=s.get(St).__webglTexture;i.bindTexture(gt,qt),S(gt),i.unbindTexture()}}}const oe=[],X=[];function pn(I){if(I.samples>0){if(Jt(I)===!1){const C=I.textures,ot=I.width,vt=I.height;let St=o.COLOR_BUFFER_BIT;const gt=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,qt=s.get(I),It=C.length>1;if(It)for(let ee=0;ee<C.length;ee++)i.bindFramebuffer(o.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+ee,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,qt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+ee,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,qt.__webglMultisampledFramebuffer);const Zt=I.texture.mipmaps;Zt&&Zt.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,qt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let ee=0;ee<C.length;ee++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(St|=o.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(St|=o.STENCIL_BUFFER_BIT)),It){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,qt.__webglColorRenderbuffer[ee]);const bt=s.get(C[ee]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,bt,0)}o.blitFramebuffer(0,0,ot,vt,0,0,ot,vt,St,o.NEAREST),p===!0&&(oe.length=0,X.length=0,oe.push(o.COLOR_ATTACHMENT0+ee),I.depthBuffer&&I.resolveDepthBuffer===!1&&(oe.push(gt),X.push(gt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,X)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,oe))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),It)for(let ee=0;ee<C.length;ee++){i.bindFramebuffer(o.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+ee,o.RENDERBUFFER,qt.__webglColorRenderbuffer[ee]);const bt=s.get(C[ee]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,qt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+ee,o.TEXTURE_2D,bt,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,qt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&p){const C=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[C])}}}function le(I){return Math.min(l.maxSamples,I.samples)}function Jt(I){const C=s.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Nt(I){const C=d.render.frame;v.get(I)!==C&&(v.set(I,C),I.update())}function Se(I,C){const ot=I.colorSpace,vt=I.format,St=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||ot!==lo&&ot!==cr&&(Le.getTransfer(ot)===Ge?(vt!==Oi||St!==Ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ot)),C}function Wt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(g.width=I.naturalWidth||I.width,g.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(g.width=I.displayWidth,g.height=I.displayHeight):(g.width=I.width,g.height=I.height),g}this.allocateTextureUnit=Y,this.resetTextureUnits=et,this.setTexture2D=st,this.setTexture2DArray=G,this.setTexture3D=at,this.setTextureCube=J,this.rebindTextures=Ut,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=Ht,this.updateMultisampleRenderTarget=pn,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Jt}function MC(o,e){function i(s,l=cr){let f;const d=Le.getTransfer(l);if(s===Ji)return o.UNSIGNED_BYTE;if(s===Jp)return o.UNSIGNED_SHORT_4_4_4_4;if(s===$p)return o.UNSIGNED_SHORT_5_5_5_1;if(s===i1)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===e1)return o.BYTE;if(s===n1)return o.SHORT;if(s===Sl)return o.UNSIGNED_SHORT;if(s===Qp)return o.INT;if(s===Qr)return o.UNSIGNED_INT;if(s===Ta)return o.FLOAT;if(s===Al)return o.HALF_FLOAT;if(s===a1)return o.ALPHA;if(s===r1)return o.RGB;if(s===Oi)return o.RGBA;if(s===bl)return o.DEPTH_COMPONENT;if(s===El)return o.DEPTH_STENCIL;if(s===s1)return o.RED;if(s===tm)return o.RED_INTEGER;if(s===o1)return o.RG;if(s===em)return o.RG_INTEGER;if(s===nm)return o.RGBA_INTEGER;if(s===Mu||s===bu||s===Eu||s===Tu)if(d===Ge)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===Mu)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===bu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Eu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Tu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===Mu)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===bu)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Eu)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Tu)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===vp||s===_p||s===xp||s===yp)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===vp)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===_p)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===xp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===yp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Sp||s===Mp||s===bp)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(s===Sp||s===Mp)return d===Ge?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===bp)return d===Ge?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Ep||s===Tp||s===Ap||s===wp||s===Rp||s===Cp||s===Np||s===Dp||s===Up||s===Lp||s===Op||s===Ip||s===Pp||s===zp)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(s===Ep)return d===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Tp)return d===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Ap)return d===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===wp)return d===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Rp)return d===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Cp)return d===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Np)return d===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Dp)return d===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Up)return d===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Lp)return d===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Op)return d===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Ip)return d===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Pp)return d===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===zp)return d===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Au||s===Bp||s===Fp)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(s===Au)return d===Ge?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Bp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Fp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===l1||s===Hp||s===kp||s===Gp)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(s===Au)return f.COMPRESSED_RED_RGTC1_EXT;if(s===Hp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===kp)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Gp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Ml?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const bC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,EC=`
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

}`;class TC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,s){if(this.texture===null){const l=new ti,f=e.properties.get(l);f.__webglTexture=i.texture,(i.depthNear!==s.depthNear||i.depthFar!==s.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new hr({vertexShader:bC,fragmentShader:EC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Ii(new Fu(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class AC extends uo{constructor(e,i){super();const s=this;let l=null,f=1,d=null,h="local-floor",p=1,g=null,v=null,m=null,_=null,M=null,b=null;const T=new TC,y=i.getContextAttributes();let S=null,U=null;const O=[],E=[],V=new Ie;let F=null;const P=new fi;P.viewport=new rn;const k=new fi;k.viewport=new rn;const w=[P,k],N=new WT;let B=null,et=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let Q=O[L];return Q===void 0&&(Q=new jh,O[L]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(L){let Q=O[L];return Q===void 0&&(Q=new jh,O[L]=Q),Q.getGripSpace()},this.getHand=function(L){let Q=O[L];return Q===void 0&&(Q=new jh,O[L]=Q),Q.getHandSpace()};function Y(L){const Q=E.indexOf(L.inputSource);if(Q===-1)return;const mt=O[Q];mt!==void 0&&(mt.update(L.inputSource,L.frame,g||d),mt.dispatchEvent({type:L.type,data:L.inputSource}))}function H(){l.removeEventListener("select",Y),l.removeEventListener("selectstart",Y),l.removeEventListener("selectend",Y),l.removeEventListener("squeeze",Y),l.removeEventListener("squeezestart",Y),l.removeEventListener("squeezeend",Y),l.removeEventListener("end",H),l.removeEventListener("inputsourceschange",st);for(let L=0;L<O.length;L++){const Q=E[L];Q!==null&&(E[L]=null,O[L].disconnect(Q))}B=null,et=null,T.reset(),e.setRenderTarget(S),M=null,_=null,m=null,l=null,U=null,ge.stop(),s.isPresenting=!1,e.setPixelRatio(F),e.setSize(V.width,V.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){f=L,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){h=L,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||d},this.setReferenceSpace=function(L){g=L},this.getBaseLayer=function(){return _!==null?_:M},this.getBinding=function(){return m},this.getFrame=function(){return b},this.getSession=function(){return l},this.setSession=async function(L){if(l=L,l!==null){if(S=e.getRenderTarget(),l.addEventListener("select",Y),l.addEventListener("selectstart",Y),l.addEventListener("selectend",Y),l.addEventListener("squeeze",Y),l.addEventListener("squeezestart",Y),l.addEventListener("squeezeend",Y),l.addEventListener("end",H),l.addEventListener("inputsourceschange",st),y.xrCompatible!==!0&&await i.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(V),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,ft=null,Tt=null;y.depth&&(Tt=y.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,mt=y.stencil?El:bl,ft=y.stencil?Ml:Qr);const jt={colorFormat:i.RGBA8,depthFormat:Tt,scaleFactor:f};m=new XRWebGLBinding(l,i),_=m.createProjectionLayer(jt),l.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),U=new Jr(_.textureWidth,_.textureHeight,{format:Oi,type:Ji,depthTexture:new E1(_.textureWidth,_.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}else{const mt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(l,i,mt),l.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),U=new Jr(M.framebufferWidth,M.framebufferHeight,{format:Oi,type:Ji,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}U.isXRRenderTarget=!0,this.setFoveation(p),g=null,d=await l.requestReferenceSpace(h),ge.setContext(l),ge.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return T.getDepthTexture()};function st(L){for(let Q=0;Q<L.removed.length;Q++){const mt=L.removed[Q],ft=E.indexOf(mt);ft>=0&&(E[ft]=null,O[ft].disconnect(mt))}for(let Q=0;Q<L.added.length;Q++){const mt=L.added[Q];let ft=E.indexOf(mt);if(ft===-1){for(let jt=0;jt<O.length;jt++)if(jt>=E.length){E.push(mt),ft=jt;break}else if(E[jt]===null){E[jt]=mt,ft=jt;break}if(ft===-1)break}const Tt=O[ft];Tt&&Tt.connect(mt)}}const G=new rt,at=new rt;function J(L,Q,mt){G.setFromMatrixPosition(Q.matrixWorld),at.setFromMatrixPosition(mt.matrixWorld);const ft=G.distanceTo(at),Tt=Q.projectionMatrix.elements,jt=mt.projectionMatrix.elements,Ut=Tt[14]/(Tt[10]-1),Rt=Tt[14]/(Tt[10]+1),Ht=(Tt[9]+1)/Tt[5],oe=(Tt[9]-1)/Tt[5],X=(Tt[8]-1)/Tt[0],pn=(jt[8]+1)/jt[0],le=Ut*X,Jt=Ut*pn,Nt=ft/(-X+pn),Se=Nt*-X;if(Q.matrixWorld.decompose(L.position,L.quaternion,L.scale),L.translateX(Se),L.translateZ(Nt),L.matrixWorld.compose(L.position,L.quaternion,L.scale),L.matrixWorldInverse.copy(L.matrixWorld).invert(),Tt[10]===-1)L.projectionMatrix.copy(Q.projectionMatrix),L.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const Wt=Ut+Nt,I=Rt+Nt,C=le-Se,ot=Jt+(ft-Se),vt=Ht*Rt/I*Wt,St=oe*Rt/I*Wt;L.projectionMatrix.makePerspective(C,ot,vt,St,Wt,I),L.projectionMatrixInverse.copy(L.projectionMatrix).invert()}}function xt(L,Q){Q===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(Q.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(l===null)return;let Q=L.near,mt=L.far;T.texture!==null&&(T.depthNear>0&&(Q=T.depthNear),T.depthFar>0&&(mt=T.depthFar)),N.near=k.near=P.near=Q,N.far=k.far=P.far=mt,(B!==N.near||et!==N.far)&&(l.updateRenderState({depthNear:N.near,depthFar:N.far}),B=N.near,et=N.far),P.layers.mask=L.layers.mask|2,k.layers.mask=L.layers.mask|4,N.layers.mask=P.layers.mask|k.layers.mask;const ft=L.parent,Tt=N.cameras;xt(N,ft);for(let jt=0;jt<Tt.length;jt++)xt(Tt[jt],ft);Tt.length===2?J(N,P,k):N.projectionMatrix.copy(P.projectionMatrix),Mt(L,N,ft)};function Mt(L,Q,mt){mt===null?L.matrix.copy(Q.matrixWorld):(L.matrix.copy(mt.matrixWorld),L.matrix.invert(),L.matrix.multiply(Q.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(Q.projectionMatrix),L.projectionMatrixInverse.copy(Q.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=Vp*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(_===null&&M===null))return p},this.setFoveation=function(L){p=L,_!==null&&(_.fixedFoveation=L),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=L)},this.hasDepthSensing=function(){return T.texture!==null},this.getDepthSensingMesh=function(){return T.getMesh(N)};let Ft=null;function te(L,Q){if(v=Q.getViewerPose(g||d),b=Q,v!==null){const mt=v.views;M!==null&&(e.setRenderTargetFramebuffer(U,M.framebuffer),e.setRenderTarget(U));let ft=!1;mt.length!==N.cameras.length&&(N.cameras.length=0,ft=!0);for(let Ut=0;Ut<mt.length;Ut++){const Rt=mt[Ut];let Ht=null;if(M!==null)Ht=M.getViewport(Rt);else{const X=m.getViewSubImage(_,Rt);Ht=X.viewport,Ut===0&&(e.setRenderTargetTextures(U,X.colorTexture,X.depthStencilTexture),e.setRenderTarget(U))}let oe=w[Ut];oe===void 0&&(oe=new fi,oe.layers.enable(Ut),oe.viewport=new rn,w[Ut]=oe),oe.matrix.fromArray(Rt.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(Rt.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),Ut===0&&(N.matrix.copy(oe.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),ft===!0&&N.cameras.push(oe)}const Tt=l.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&m){const Ut=m.getDepthInformation(mt[0]);Ut&&Ut.isValid&&Ut.texture&&T.init(e,Ut,l.renderState)}}for(let mt=0;mt<O.length;mt++){const ft=E[mt],Tt=O[mt];ft!==null&&Tt!==void 0&&Tt.update(ft,Q,g||d)}Ft&&Ft(L,Q),Q.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:Q}),b=null}const ge=new D1;ge.setAnimationLoop(te),this.setAnimationLoop=function(L){Ft=L},this.dispose=function(){}}}const Vr=new $i,wC=new en;function RC(o,e){function i(y,S){y.matrixAutoUpdate===!0&&y.updateMatrix(),S.value.copy(y.matrix)}function s(y,S){S.color.getRGB(y.fogColor.value,x1(o)),S.isFog?(y.fogNear.value=S.near,y.fogFar.value=S.far):S.isFogExp2&&(y.fogDensity.value=S.density)}function l(y,S,U,O,E){S.isMeshBasicMaterial||S.isMeshLambertMaterial?f(y,S):S.isMeshToonMaterial?(f(y,S),m(y,S)):S.isMeshPhongMaterial?(f(y,S),v(y,S)):S.isMeshStandardMaterial?(f(y,S),_(y,S),S.isMeshPhysicalMaterial&&M(y,S,E)):S.isMeshMatcapMaterial?(f(y,S),b(y,S)):S.isMeshDepthMaterial?f(y,S):S.isMeshDistanceMaterial?(f(y,S),T(y,S)):S.isMeshNormalMaterial?f(y,S):S.isLineBasicMaterial?(d(y,S),S.isLineDashedMaterial&&h(y,S)):S.isPointsMaterial?p(y,S,U,O):S.isSpriteMaterial?g(y,S):S.isShadowMaterial?(y.color.value.copy(S.color),y.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function f(y,S){y.opacity.value=S.opacity,S.color&&y.diffuse.value.copy(S.color),S.emissive&&y.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(y.map.value=S.map,i(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,i(S.alphaMap,y.alphaMapTransform)),S.bumpMap&&(y.bumpMap.value=S.bumpMap,i(S.bumpMap,y.bumpMapTransform),y.bumpScale.value=S.bumpScale,S.side===$n&&(y.bumpScale.value*=-1)),S.normalMap&&(y.normalMap.value=S.normalMap,i(S.normalMap,y.normalMapTransform),y.normalScale.value.copy(S.normalScale),S.side===$n&&y.normalScale.value.negate()),S.displacementMap&&(y.displacementMap.value=S.displacementMap,i(S.displacementMap,y.displacementMapTransform),y.displacementScale.value=S.displacementScale,y.displacementBias.value=S.displacementBias),S.emissiveMap&&(y.emissiveMap.value=S.emissiveMap,i(S.emissiveMap,y.emissiveMapTransform)),S.specularMap&&(y.specularMap.value=S.specularMap,i(S.specularMap,y.specularMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest);const U=e.get(S),O=U.envMap,E=U.envMapRotation;O&&(y.envMap.value=O,Vr.copy(E),Vr.x*=-1,Vr.y*=-1,Vr.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(Vr.y*=-1,Vr.z*=-1),y.envMapRotation.value.setFromMatrix4(wC.makeRotationFromEuler(Vr)),y.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=S.reflectivity,y.ior.value=S.ior,y.refractionRatio.value=S.refractionRatio),S.lightMap&&(y.lightMap.value=S.lightMap,y.lightMapIntensity.value=S.lightMapIntensity,i(S.lightMap,y.lightMapTransform)),S.aoMap&&(y.aoMap.value=S.aoMap,y.aoMapIntensity.value=S.aoMapIntensity,i(S.aoMap,y.aoMapTransform))}function d(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,S.map&&(y.map.value=S.map,i(S.map,y.mapTransform))}function h(y,S){y.dashSize.value=S.dashSize,y.totalSize.value=S.dashSize+S.gapSize,y.scale.value=S.scale}function p(y,S,U,O){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.size.value=S.size*U,y.scale.value=O*.5,S.map&&(y.map.value=S.map,i(S.map,y.uvTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,i(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function g(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.rotation.value=S.rotation,S.map&&(y.map.value=S.map,i(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,i(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function v(y,S){y.specular.value.copy(S.specular),y.shininess.value=Math.max(S.shininess,1e-4)}function m(y,S){S.gradientMap&&(y.gradientMap.value=S.gradientMap)}function _(y,S){y.metalness.value=S.metalness,S.metalnessMap&&(y.metalnessMap.value=S.metalnessMap,i(S.metalnessMap,y.metalnessMapTransform)),y.roughness.value=S.roughness,S.roughnessMap&&(y.roughnessMap.value=S.roughnessMap,i(S.roughnessMap,y.roughnessMapTransform)),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)}function M(y,S,U){y.ior.value=S.ior,S.sheen>0&&(y.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),y.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(y.sheenColorMap.value=S.sheenColorMap,i(S.sheenColorMap,y.sheenColorMapTransform)),S.sheenRoughnessMap&&(y.sheenRoughnessMap.value=S.sheenRoughnessMap,i(S.sheenRoughnessMap,y.sheenRoughnessMapTransform))),S.clearcoat>0&&(y.clearcoat.value=S.clearcoat,y.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(y.clearcoatMap.value=S.clearcoatMap,i(S.clearcoatMap,y.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,i(S.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(y.clearcoatNormalMap.value=S.clearcoatNormalMap,i(S.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===$n&&y.clearcoatNormalScale.value.negate())),S.dispersion>0&&(y.dispersion.value=S.dispersion),S.iridescence>0&&(y.iridescence.value=S.iridescence,y.iridescenceIOR.value=S.iridescenceIOR,y.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(y.iridescenceMap.value=S.iridescenceMap,i(S.iridescenceMap,y.iridescenceMapTransform)),S.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=S.iridescenceThicknessMap,i(S.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),S.transmission>0&&(y.transmission.value=S.transmission,y.transmissionSamplerMap.value=U.texture,y.transmissionSamplerSize.value.set(U.width,U.height),S.transmissionMap&&(y.transmissionMap.value=S.transmissionMap,i(S.transmissionMap,y.transmissionMapTransform)),y.thickness.value=S.thickness,S.thicknessMap&&(y.thicknessMap.value=S.thicknessMap,i(S.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=S.attenuationDistance,y.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(y.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(y.anisotropyMap.value=S.anisotropyMap,i(S.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=S.specularIntensity,y.specularColor.value.copy(S.specularColor),S.specularColorMap&&(y.specularColorMap.value=S.specularColorMap,i(S.specularColorMap,y.specularColorMapTransform)),S.specularIntensityMap&&(y.specularIntensityMap.value=S.specularIntensityMap,i(S.specularIntensityMap,y.specularIntensityMapTransform))}function b(y,S){S.matcap&&(y.matcap.value=S.matcap)}function T(y,S){const U=e.get(S).light;y.referencePosition.value.setFromMatrixPosition(U.matrixWorld),y.nearDistance.value=U.shadow.camera.near,y.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function CC(o,e,i,s){let l={},f={},d=[];const h=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(U,O){const E=O.program;s.uniformBlockBinding(U,E)}function g(U,O){let E=l[U.id];E===void 0&&(b(U),E=v(U),l[U.id]=E,U.addEventListener("dispose",y));const V=O.program;s.updateUBOMapping(U,V);const F=e.render.frame;f[U.id]!==F&&(_(U),f[U.id]=F)}function v(U){const O=m();U.__bindingPointIndex=O;const E=o.createBuffer(),V=U.__size,F=U.usage;return o.bindBuffer(o.UNIFORM_BUFFER,E),o.bufferData(o.UNIFORM_BUFFER,V,F),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,O,E),E}function m(){for(let U=0;U<h;U++)if(d.indexOf(U)===-1)return d.push(U),U;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(U){const O=l[U.id],E=U.uniforms,V=U.__cache;o.bindBuffer(o.UNIFORM_BUFFER,O);for(let F=0,P=E.length;F<P;F++){const k=Array.isArray(E[F])?E[F]:[E[F]];for(let w=0,N=k.length;w<N;w++){const B=k[w];if(M(B,F,w,V)===!0){const et=B.__offset,Y=Array.isArray(B.value)?B.value:[B.value];let H=0;for(let st=0;st<Y.length;st++){const G=Y[st],at=T(G);typeof G=="number"||typeof G=="boolean"?(B.__data[0]=G,o.bufferSubData(o.UNIFORM_BUFFER,et+H,B.__data)):G.isMatrix3?(B.__data[0]=G.elements[0],B.__data[1]=G.elements[1],B.__data[2]=G.elements[2],B.__data[3]=0,B.__data[4]=G.elements[3],B.__data[5]=G.elements[4],B.__data[6]=G.elements[5],B.__data[7]=0,B.__data[8]=G.elements[6],B.__data[9]=G.elements[7],B.__data[10]=G.elements[8],B.__data[11]=0):(G.toArray(B.__data,H),H+=at.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,et,B.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(U,O,E,V){const F=U.value,P=O+"_"+E;if(V[P]===void 0)return typeof F=="number"||typeof F=="boolean"?V[P]=F:V[P]=F.clone(),!0;{const k=V[P];if(typeof F=="number"||typeof F=="boolean"){if(k!==F)return V[P]=F,!0}else if(k.equals(F)===!1)return k.copy(F),!0}return!1}function b(U){const O=U.uniforms;let E=0;const V=16;for(let P=0,k=O.length;P<k;P++){const w=Array.isArray(O[P])?O[P]:[O[P]];for(let N=0,B=w.length;N<B;N++){const et=w[N],Y=Array.isArray(et.value)?et.value:[et.value];for(let H=0,st=Y.length;H<st;H++){const G=Y[H],at=T(G),J=E%V,xt=J%at.boundary,Mt=J+xt;E+=xt,Mt!==0&&V-Mt<at.storage&&(E+=V-Mt),et.__data=new Float32Array(at.storage/Float32Array.BYTES_PER_ELEMENT),et.__offset=E,E+=at.storage}}}const F=E%V;return F>0&&(E+=V-F),U.__size=E,U.__cache={},this}function T(U){const O={boundary:0,storage:0};return typeof U=="number"||typeof U=="boolean"?(O.boundary=4,O.storage=4):U.isVector2?(O.boundary=8,O.storage=8):U.isVector3||U.isColor?(O.boundary=16,O.storage=12):U.isVector4?(O.boundary=16,O.storage=16):U.isMatrix3?(O.boundary=48,O.storage=48):U.isMatrix4?(O.boundary=64,O.storage=64):U.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",U),O}function y(U){const O=U.target;O.removeEventListener("dispose",y);const E=d.indexOf(O.__bindingPointIndex);d.splice(E,1),o.deleteBuffer(l[O.id]),delete l[O.id],delete f[O.id]}function S(){for(const U in l)o.deleteBuffer(l[U]);d=[],l={},f={}}return{bind:p,update:g,dispose:S}}class P1{constructor(e={}){const{canvas:i=fT(),context:s=null,depth:l=!0,stencil:f=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:g=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:m=!1,reverseDepthBuffer:_=!1}=e;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=d;const b=new Uint32Array(4),T=new Int32Array(4);let y=null,S=null;const U=[],O=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let V=!1;this._outputColorSpace=Mi;let F=0,P=0,k=null,w=-1,N=null;const B=new rn,et=new rn;let Y=null;const H=new Te(0);let st=0,G=i.width,at=i.height,J=1,xt=null,Mt=null;const Ft=new rn(0,0,G,at),te=new rn(0,0,G,at);let ge=!1;const L=new am;let Q=!1,mt=!1;const ft=new en,Tt=new en,jt=new rt,Ut=new rn,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ht=!1;function oe(){return k===null?J:1}let X=s;function pn(D,$){return i.getContext(D,$)}try{const D={alpha:!0,depth:l,stencil:f,antialias:h,premultipliedAlpha:p,preserveDrawingBuffer:g,powerPreference:v,failIfMajorPerformanceCaveat:m};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Kp}`),i.addEventListener("webglcontextlost",_t,!1),i.addEventListener("webglcontextrestored",Pt,!1),i.addEventListener("webglcontextcreationerror",Bt,!1),X===null){const $="webgl2";if(X=pn($,D),X===null)throw pn($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let le,Jt,Nt,Se,Wt,I,C,ot,vt,St,gt,qt,It,Zt,ee,bt,Vt,ne,ae,Gt,ve,ue,He,q;function zt(){le=new Hw(X),le.init(),ue=new MC(X,le),Jt=new Lw(X,le,e,ue),Nt=new yC(X,le),Jt.reverseDepthBuffer&&_&&Nt.buffers.depth.setReversed(!0),Se=new Vw(X),Wt=new oC,I=new SC(X,le,Nt,Wt,Jt,ue,Se),C=new Iw(E),ot=new Fw(E),vt=new ZT(X),He=new Dw(X,vt),St=new kw(X,vt,Se,He),gt=new Xw(X,St,vt,Se),ae=new jw(X,Jt,I),bt=new Ow(Wt),qt=new sC(E,C,ot,le,Jt,He,bt),It=new RC(E,Wt),Zt=new cC,ee=new mC(le),ne=new Nw(E,C,ot,Nt,gt,M,p),Vt=new _C(E,gt,Jt),q=new CC(X,Se,Jt,Nt),Gt=new Uw(X,le,Se),ve=new Gw(X,le,Se),Se.programs=qt.programs,E.capabilities=Jt,E.extensions=le,E.properties=Wt,E.renderLists=Zt,E.shadowMap=Vt,E.state=Nt,E.info=Se}zt();const dt=new AC(E,X);this.xr=dt,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){const D=le.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=le.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(D){D!==void 0&&(J=D,this.setSize(G,at,!1))},this.getSize=function(D){return D.set(G,at)},this.setSize=function(D,$,ct=!0){if(dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=D,at=$,i.width=Math.floor(D*J),i.height=Math.floor($*J),ct===!0&&(i.style.width=D+"px",i.style.height=$+"px"),this.setViewport(0,0,D,$)},this.getDrawingBufferSize=function(D){return D.set(G*J,at*J).floor()},this.setDrawingBufferSize=function(D,$,ct){G=D,at=$,J=ct,i.width=Math.floor(D*ct),i.height=Math.floor($*ct),this.setViewport(0,0,D,$)},this.getCurrentViewport=function(D){return D.copy(B)},this.getViewport=function(D){return D.copy(Ft)},this.setViewport=function(D,$,ct,ut){D.isVector4?Ft.set(D.x,D.y,D.z,D.w):Ft.set(D,$,ct,ut),Nt.viewport(B.copy(Ft).multiplyScalar(J).round())},this.getScissor=function(D){return D.copy(te)},this.setScissor=function(D,$,ct,ut){D.isVector4?te.set(D.x,D.y,D.z,D.w):te.set(D,$,ct,ut),Nt.scissor(et.copy(te).multiplyScalar(J).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(D){Nt.setScissorTest(ge=D)},this.setOpaqueSort=function(D){xt=D},this.setTransparentSort=function(D){Mt=D},this.getClearColor=function(D){return D.copy(ne.getClearColor())},this.setClearColor=function(){ne.setClearColor(...arguments)},this.getClearAlpha=function(){return ne.getClearAlpha()},this.setClearAlpha=function(){ne.setClearAlpha(...arguments)},this.clear=function(D=!0,$=!0,ct=!0){let ut=0;if(D){let tt=!1;if(k!==null){const Et=k.texture.format;tt=Et===nm||Et===em||Et===tm}if(tt){const Et=k.texture.type,wt=Et===Ji||Et===Qr||Et===Sl||Et===Ml||Et===Jp||Et===$p,At=ne.getClearColor(),Lt=ne.getClearAlpha(),$t=At.r,re=At.g,Qt=At.b;wt?(b[0]=$t,b[1]=re,b[2]=Qt,b[3]=Lt,X.clearBufferuiv(X.COLOR,0,b)):(T[0]=$t,T[1]=re,T[2]=Qt,T[3]=Lt,X.clearBufferiv(X.COLOR,0,T))}else ut|=X.COLOR_BUFFER_BIT}$&&(ut|=X.DEPTH_BUFFER_BIT),ct&&(ut|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X.clear(ut)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",_t,!1),i.removeEventListener("webglcontextrestored",Pt,!1),i.removeEventListener("webglcontextcreationerror",Bt,!1),ne.dispose(),Zt.dispose(),ee.dispose(),Wt.dispose(),C.dispose(),ot.dispose(),gt.dispose(),He.dispose(),q.dispose(),qt.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Pn),dt.removeEventListener("sessionend",Nl),ta.stop()};function _t(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),V=!0}function Pt(){console.log("THREE.WebGLRenderer: Context Restored."),V=!1;const D=Se.autoReset,$=Vt.enabled,ct=Vt.autoUpdate,ut=Vt.needsUpdate,tt=Vt.type;zt(),Se.autoReset=D,Vt.enabled=$,Vt.autoUpdate=ct,Vt.needsUpdate=ut,Vt.type=tt}function Bt(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function ce(D){const $=D.target;$.removeEventListener("dispose",ce),Qe($)}function Qe(D){yn(D),Wt.remove(D)}function yn(D){const $=Wt.get(D).programs;$!==void 0&&($.forEach(function(ct){qt.releaseProgram(ct)}),D.isShaderMaterial&&qt.releaseShaderCache(D))}this.renderBufferDirect=function(D,$,ct,ut,tt,Et){$===null&&($=Rt);const wt=tt.isMesh&&tt.matrixWorld.determinant()<0,At=Vu(D,$,ct,ut,tt);Nt.setMaterial(ut,wt);let Lt=ct.index,$t=1;if(ut.wireframe===!0){if(Lt=St.getWireframeAttribute(ct),Lt===void 0)return;$t=2}const re=ct.drawRange,Qt=ct.attributes.position;let we=re.start*$t,Ne=(re.start+re.count)*$t;Et!==null&&(we=Math.max(we,Et.start*$t),Ne=Math.min(Ne,(Et.start+Et.count)*$t)),Lt!==null?(we=Math.max(we,0),Ne=Math.min(Ne,Lt.count)):Qt!=null&&(we=Math.max(we,0),Ne=Math.min(Ne,Qt.count));const qe=Ne-we;if(qe<0||qe===1/0)return;He.setup(tt,ut,At,ct,Lt);let Ve,_e=Gt;if(Lt!==null&&(Ve=vt.get(Lt),_e=ve,_e.setIndex(Ve)),tt.isMesh)ut.wireframe===!0?(Nt.setLineWidth(ut.wireframeLinewidth*oe()),_e.setMode(X.LINES)):_e.setMode(X.TRIANGLES);else if(tt.isLine){let Yt=ut.linewidth;Yt===void 0&&(Yt=1),Nt.setLineWidth(Yt*oe()),tt.isLineSegments?_e.setMode(X.LINES):tt.isLineLoop?_e.setMode(X.LINE_LOOP):_e.setMode(X.LINE_STRIP)}else tt.isPoints?_e.setMode(X.POINTS):tt.isSprite&&_e.setMode(X.TRIANGLES);if(tt.isBatchedMesh)if(tt._multiDrawInstances!==null)wu("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_e.renderMultiDrawInstances(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount,tt._multiDrawInstances);else if(le.get("WEBGL_multi_draw"))_e.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{const Yt=tt._multiDrawStarts,Je=tt._multiDrawCounts,Me=tt._multiDrawCount,Mn=Lt?vt.get(Lt).bytesPerElement:1,Ke=Wt.get(ut).currentProgram.getUniforms();for(let zn=0;zn<Me;zn++)Ke.setValue(X,"_gl_DrawID",zn),_e.render(Yt[zn]/Mn,Je[zn])}else if(tt.isInstancedMesh)_e.renderInstances(we,qe,tt.count);else if(ct.isInstancedBufferGeometry){const Yt=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,Je=Math.min(ct.instanceCount,Yt);_e.renderInstances(we,qe,Je)}else _e.render(we,qe)};function Ae(D,$,ct){D.transparent===!0&&D.side===Ea&&D.forceSinglePass===!1?(D.side=$n,D.needsUpdate=!0,na(D,$,ct),D.side=dr,D.needsUpdate=!0,na(D,$,ct),D.side=Ea):na(D,$,ct)}this.compile=function(D,$,ct=null){ct===null&&(ct=D),S=ee.get(ct),S.init($),O.push(S),ct.traverseVisible(function(tt){tt.isLight&&tt.layers.test($.layers)&&(S.pushLight(tt),tt.castShadow&&S.pushShadow(tt))}),D!==ct&&D.traverseVisible(function(tt){tt.isLight&&tt.layers.test($.layers)&&(S.pushLight(tt),tt.castShadow&&S.pushShadow(tt))}),S.setupLights();const ut=new Set;return D.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;const Et=tt.material;if(Et)if(Array.isArray(Et))for(let wt=0;wt<Et.length;wt++){const At=Et[wt];Ae(At,ct,tt),ut.add(At)}else Ae(Et,ct,tt),ut.add(Et)}),S=O.pop(),ut},this.compileAsync=function(D,$,ct=null){const ut=this.compile(D,$,ct);return new Promise(tt=>{function Et(){if(ut.forEach(function(wt){Wt.get(wt).currentProgram.isReady()&&ut.delete(wt)}),ut.size===0){tt(D);return}setTimeout(Et,10)}le.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let Ze=null;function Sn(D){Ze&&Ze(D)}function Pn(){ta.stop()}function Nl(){ta.start()}const ta=new D1;ta.setAnimationLoop(Sn),typeof self<"u"&&ta.setContext(self),this.setAnimationLoop=function(D){Ze=D,dt.setAnimationLoop(D),D===null?ta.stop():ta.start()},dt.addEventListener("sessionstart",Pn),dt.addEventListener("sessionend",Nl),this.render=function(D,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera($),$=dt.getCamera()),D.isScene===!0&&D.onBeforeRender(E,D,$,k),S=ee.get(D,O.length),S.init($),O.push(S),Tt.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),L.setFromProjectionMatrix(Tt),mt=this.localClippingEnabled,Q=bt.init(this.clippingPlanes,mt),y=Zt.get(D,U.length),y.init(),U.push(y),dt.enabled===!0&&dt.isPresenting===!0){const Et=E.xr.getDepthSensingMesh();Et!==null&&mo(Et,$,-1/0,E.sortObjects)}mo(D,$,0,E.sortObjects),y.finish(),E.sortObjects===!0&&y.sort(xt,Mt),Ht=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,Ht&&ne.addToRenderList(y,D),this.info.render.frame++,Q===!0&&bt.beginShadows();const ct=S.state.shadowsArray;Vt.render(ct,D,$),Q===!0&&bt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ut=y.opaque,tt=y.transmissive;if(S.setupLights(),$.isArrayCamera){const Et=$.cameras;if(tt.length>0)for(let wt=0,At=Et.length;wt<At;wt++){const Lt=Et[wt];gr(ut,tt,D,Lt)}Ht&&ne.render(D);for(let wt=0,At=Et.length;wt<At;wt++){const Lt=Et[wt];mr(y,D,Lt,Lt.viewport)}}else tt.length>0&&gr(ut,tt,D,$),Ht&&ne.render(D),mr(y,D,$);k!==null&&P===0&&(I.updateMultisampleRenderTarget(k),I.updateRenderTargetMipmap(k)),D.isScene===!0&&D.onAfterRender(E,D,$),He.resetDefaultState(),w=-1,N=null,O.pop(),O.length>0?(S=O[O.length-1],Q===!0&&bt.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,U.pop(),U.length>0?y=U[U.length-1]:y=null};function mo(D,$,ct,ut){if(D.visible===!1)return;if(D.layers.test($.layers)){if(D.isGroup)ct=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update($);else if(D.isLight)S.pushLight(D),D.castShadow&&S.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||L.intersectsSprite(D)){ut&&Ut.setFromMatrixPosition(D.matrixWorld).applyMatrix4(Tt);const wt=gt.update(D),At=D.material;At.visible&&y.push(D,wt,At,ct,Ut.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||L.intersectsObject(D))){const wt=gt.update(D),At=D.material;if(ut&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Ut.copy(D.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Ut.copy(wt.boundingSphere.center)),Ut.applyMatrix4(D.matrixWorld).applyMatrix4(Tt)),Array.isArray(At)){const Lt=wt.groups;for(let $t=0,re=Lt.length;$t<re;$t++){const Qt=Lt[$t],we=At[Qt.materialIndex];we&&we.visible&&y.push(D,wt,we,ct,Ut.z,Qt)}}else At.visible&&y.push(D,wt,At,ct,Ut.z,null)}}const Et=D.children;for(let wt=0,At=Et.length;wt<At;wt++)mo(Et[wt],$,ct,ut)}function mr(D,$,ct,ut){const tt=D.opaque,Et=D.transmissive,wt=D.transparent;S.setupLightsView(ct),Q===!0&&bt.setGlobalState(E.clippingPlanes,ct),ut&&Nt.viewport(B.copy(ut)),tt.length>0&&ea(tt,$,ct),Et.length>0&&ea(Et,$,ct),wt.length>0&&ea(wt,$,ct),Nt.buffers.depth.setTest(!0),Nt.buffers.depth.setMask(!0),Nt.buffers.color.setMask(!0),Nt.setPolygonOffset(!1)}function gr(D,$,ct,ut){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;S.state.transmissionRenderTarget[ut.id]===void 0&&(S.state.transmissionRenderTarget[ut.id]=new Jr(1,1,{generateMipmaps:!0,type:le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float")?Al:Ji,minFilter:Zr,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Le.workingColorSpace}));const Et=S.state.transmissionRenderTarget[ut.id],wt=ut.viewport||B;Et.setSize(wt.z*E.transmissionResolutionScale,wt.w*E.transmissionResolutionScale);const At=E.getRenderTarget();E.setRenderTarget(Et),E.getClearColor(H),st=E.getClearAlpha(),st<1&&E.setClearColor(16777215,.5),E.clear(),Ht&&ne.render(ct);const Lt=E.toneMapping;E.toneMapping=fr;const $t=ut.viewport;if(ut.viewport!==void 0&&(ut.viewport=void 0),S.setupLightsView(ut),Q===!0&&bt.setGlobalState(E.clippingPlanes,ut),ea(D,ct,ut),I.updateMultisampleRenderTarget(Et),I.updateRenderTargetMipmap(Et),le.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let Qt=0,we=$.length;Qt<we;Qt++){const Ne=$[Qt],qe=Ne.object,Ve=Ne.geometry,_e=Ne.material,Yt=Ne.group;if(_e.side===Ea&&qe.layers.test(ut.layers)){const Je=_e.side;_e.side=$n,_e.needsUpdate=!0,zi(qe,ct,ut,Ve,_e,Yt),_e.side=Je,_e.needsUpdate=!0,re=!0}}re===!0&&(I.updateMultisampleRenderTarget(Et),I.updateRenderTargetMipmap(Et))}E.setRenderTarget(At),E.setClearColor(H,st),$t!==void 0&&(ut.viewport=$t),E.toneMapping=Lt}function ea(D,$,ct){const ut=$.isScene===!0?$.overrideMaterial:null;for(let tt=0,Et=D.length;tt<Et;tt++){const wt=D[tt],At=wt.object,Lt=wt.geometry,$t=wt.group;let re=wt.material;re.allowOverride===!0&&ut!==null&&(re=ut),At.layers.test(ct.layers)&&zi(At,$,ct,Lt,re,$t)}}function zi(D,$,ct,ut,tt,Et){D.onBeforeRender(E,$,ct,ut,tt,Et),D.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),tt.onBeforeRender(E,$,ct,ut,D,Et),tt.transparent===!0&&tt.side===Ea&&tt.forceSinglePass===!1?(tt.side=$n,tt.needsUpdate=!0,E.renderBufferDirect(ct,$,ut,tt,D,Et),tt.side=dr,tt.needsUpdate=!0,E.renderBufferDirect(ct,$,ut,tt,D,Et),tt.side=Ea):E.renderBufferDirect(ct,$,ut,tt,D,Et),D.onAfterRender(E,$,ct,ut,tt,Et)}function na(D,$,ct){$.isScene!==!0&&($=Rt);const ut=Wt.get(D),tt=S.state.lights,Et=S.state.shadowsArray,wt=tt.state.version,At=qt.getParameters(D,tt.state,Et,$,ct),Lt=qt.getProgramCacheKey(At);let $t=ut.programs;ut.environment=D.isMeshStandardMaterial?$.environment:null,ut.fog=$.fog,ut.envMap=(D.isMeshStandardMaterial?ot:C).get(D.envMap||ut.environment),ut.envMapRotation=ut.environment!==null&&D.envMap===null?$.environmentRotation:D.envMapRotation,$t===void 0&&(D.addEventListener("dispose",ce),$t=new Map,ut.programs=$t);let re=$t.get(Lt);if(re!==void 0){if(ut.currentProgram===re&&ut.lightsStateVersion===wt)return go(D,At),re}else At.uniforms=qt.getUniforms(D),D.onBeforeCompile(At,E),re=qt.acquireProgram(At,Lt),$t.set(Lt,re),ut.uniforms=At.uniforms;const Qt=ut.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Qt.clippingPlanes=bt.uniform),go(D,At),ut.needsLights=vo(D),ut.lightsStateVersion=wt,ut.needsLights&&(Qt.ambientLightColor.value=tt.state.ambient,Qt.lightProbe.value=tt.state.probe,Qt.directionalLights.value=tt.state.directional,Qt.directionalLightShadows.value=tt.state.directionalShadow,Qt.spotLights.value=tt.state.spot,Qt.spotLightShadows.value=tt.state.spotShadow,Qt.rectAreaLights.value=tt.state.rectArea,Qt.ltc_1.value=tt.state.rectAreaLTC1,Qt.ltc_2.value=tt.state.rectAreaLTC2,Qt.pointLights.value=tt.state.point,Qt.pointLightShadows.value=tt.state.pointShadow,Qt.hemisphereLights.value=tt.state.hemi,Qt.directionalShadowMap.value=tt.state.directionalShadowMap,Qt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Qt.spotShadowMap.value=tt.state.spotShadowMap,Qt.spotLightMatrix.value=tt.state.spotLightMatrix,Qt.spotLightMap.value=tt.state.spotLightMap,Qt.pointShadowMap.value=tt.state.pointShadowMap,Qt.pointShadowMatrix.value=tt.state.pointShadowMatrix),ut.currentProgram=re,ut.uniformsList=null,re}function Ca(D){if(D.uniformsList===null){const $=D.currentProgram.getUniforms();D.uniformsList=Ru.seqWithValue($.seq,D.uniforms)}return D.uniformsList}function go(D,$){const ct=Wt.get(D);ct.outputColorSpace=$.outputColorSpace,ct.batching=$.batching,ct.batchingColor=$.batchingColor,ct.instancing=$.instancing,ct.instancingColor=$.instancingColor,ct.instancingMorph=$.instancingMorph,ct.skinning=$.skinning,ct.morphTargets=$.morphTargets,ct.morphNormals=$.morphNormals,ct.morphColors=$.morphColors,ct.morphTargetsCount=$.morphTargetsCount,ct.numClippingPlanes=$.numClippingPlanes,ct.numIntersection=$.numClipIntersection,ct.vertexAlphas=$.vertexAlphas,ct.vertexTangents=$.vertexTangents,ct.toneMapping=$.toneMapping}function Vu(D,$,ct,ut,tt){$.isScene!==!0&&($=Rt),I.resetTextureUnits();const Et=$.fog,wt=ut.isMeshStandardMaterial?$.environment:null,At=k===null?E.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:lo,Lt=(ut.isMeshStandardMaterial?ot:C).get(ut.envMap||wt),$t=ut.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,re=!!ct.attributes.tangent&&(!!ut.normalMap||ut.anisotropy>0),Qt=!!ct.morphAttributes.position,we=!!ct.morphAttributes.normal,Ne=!!ct.morphAttributes.color;let qe=fr;ut.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(qe=E.toneMapping);const Ve=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,_e=Ve!==void 0?Ve.length:0,Yt=Wt.get(ut),Je=S.state.lights;if(Q===!0&&(mt===!0||D!==N)){const wn=D===N&&ut.id===w;bt.setState(ut,D,wn)}let Me=!1;ut.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==Je.state.version||Yt.outputColorSpace!==At||tt.isBatchedMesh&&Yt.batching===!1||!tt.isBatchedMesh&&Yt.batching===!0||tt.isBatchedMesh&&Yt.batchingColor===!0&&tt.colorTexture===null||tt.isBatchedMesh&&Yt.batchingColor===!1&&tt.colorTexture!==null||tt.isInstancedMesh&&Yt.instancing===!1||!tt.isInstancedMesh&&Yt.instancing===!0||tt.isSkinnedMesh&&Yt.skinning===!1||!tt.isSkinnedMesh&&Yt.skinning===!0||tt.isInstancedMesh&&Yt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Yt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Yt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Yt.instancingMorph===!1&&tt.morphTexture!==null||Yt.envMap!==Lt||ut.fog===!0&&Yt.fog!==Et||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==bt.numPlanes||Yt.numIntersection!==bt.numIntersection)||Yt.vertexAlphas!==$t||Yt.vertexTangents!==re||Yt.morphTargets!==Qt||Yt.morphNormals!==we||Yt.morphColors!==Ne||Yt.toneMapping!==qe||Yt.morphTargetsCount!==_e)&&(Me=!0):(Me=!0,Yt.__version=ut.version);let Mn=Yt.currentProgram;Me===!0&&(Mn=na(ut,$,tt));let Ke=!1,zn=!1,Na=!1;const je=Mn.getUniforms(),on=Yt.uniforms;if(Nt.useProgram(Mn.program)&&(Ke=!0,zn=!0,Na=!0),ut.id!==w&&(w=ut.id,zn=!0),Ke||N!==D){Nt.buffers.depth.getReversed()?(ft.copy(D.projectionMatrix),hT(ft),pT(ft),je.setValue(X,"projectionMatrix",ft)):je.setValue(X,"projectionMatrix",D.projectionMatrix),je.setValue(X,"viewMatrix",D.matrixWorldInverse);const Rn=je.map.cameraPosition;Rn!==void 0&&Rn.setValue(X,jt.setFromMatrixPosition(D.matrixWorld)),Jt.logarithmicDepthBuffer&&je.setValue(X,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ut.isMeshPhongMaterial||ut.isMeshToonMaterial||ut.isMeshLambertMaterial||ut.isMeshBasicMaterial||ut.isMeshStandardMaterial||ut.isShaderMaterial)&&je.setValue(X,"isOrthographic",D.isOrthographicCamera===!0),N!==D&&(N=D,zn=!0,Na=!0)}if(tt.isSkinnedMesh){je.setOptional(X,tt,"bindMatrix"),je.setOptional(X,tt,"bindMatrixInverse");const wn=tt.skeleton;wn&&(wn.boneTexture===null&&wn.computeBoneTexture(),je.setValue(X,"boneTexture",wn.boneTexture,I))}tt.isBatchedMesh&&(je.setOptional(X,tt,"batchingTexture"),je.setValue(X,"batchingTexture",tt._matricesTexture,I),je.setOptional(X,tt,"batchingIdTexture"),je.setValue(X,"batchingIdTexture",tt._indirectTexture,I),je.setOptional(X,tt,"batchingColorTexture"),tt._colorsTexture!==null&&je.setValue(X,"batchingColorTexture",tt._colorsTexture,I));const mn=ct.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&ae.update(tt,ct,Mn),(zn||Yt.receiveShadow!==tt.receiveShadow)&&(Yt.receiveShadow=tt.receiveShadow,je.setValue(X,"receiveShadow",tt.receiveShadow)),ut.isMeshGouraudMaterial&&ut.envMap!==null&&(on.envMap.value=Lt,on.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),ut.isMeshStandardMaterial&&ut.envMap===null&&$.environment!==null&&(on.envMapIntensity.value=$.environmentIntensity),zn&&(je.setValue(X,"toneMappingExposure",E.toneMappingExposure),Yt.needsLights&&Dl(on,Na),Et&&ut.fog===!0&&It.refreshFogUniforms(on,Et),It.refreshMaterialUniforms(on,ut,J,at,S.state.transmissionRenderTarget[D.id]),Ru.upload(X,Ca(Yt),on,I)),ut.isShaderMaterial&&ut.uniformsNeedUpdate===!0&&(Ru.upload(X,Ca(Yt),on,I),ut.uniformsNeedUpdate=!1),ut.isSpriteMaterial&&je.setValue(X,"center",tt.center),je.setValue(X,"modelViewMatrix",tt.modelViewMatrix),je.setValue(X,"normalMatrix",tt.normalMatrix),je.setValue(X,"modelMatrix",tt.matrixWorld),ut.isShaderMaterial||ut.isRawShaderMaterial){const wn=ut.uniformsGroups;for(let Rn=0,ts=wn.length;Rn<ts;Rn++){const ia=wn[Rn];q.update(ia,Mn),q.bind(ia,Mn)}}return Mn}function Dl(D,$){D.ambientLightColor.needsUpdate=$,D.lightProbe.needsUpdate=$,D.directionalLights.needsUpdate=$,D.directionalLightShadows.needsUpdate=$,D.pointLights.needsUpdate=$,D.pointLightShadows.needsUpdate=$,D.spotLights.needsUpdate=$,D.spotLightShadows.needsUpdate=$,D.rectAreaLights.needsUpdate=$,D.hemisphereLights.needsUpdate=$}function vo(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(D,$,ct){const ut=Wt.get(D);ut.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,ut.__autoAllocateDepthBuffer===!1&&(ut.__useRenderToTexture=!1),Wt.get(D.texture).__webglTexture=$,Wt.get(D.depthTexture).__webglTexture=ut.__autoAllocateDepthBuffer?void 0:ct,ut.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,$){const ct=Wt.get(D);ct.__webglFramebuffer=$,ct.__useDefaultFramebuffer=$===void 0};const vr=X.createFramebuffer();this.setRenderTarget=function(D,$=0,ct=0){k=D,F=$,P=ct;let ut=!0,tt=null,Et=!1,wt=!1;if(D){const Lt=Wt.get(D);if(Lt.__useDefaultFramebuffer!==void 0)Nt.bindFramebuffer(X.FRAMEBUFFER,null),ut=!1;else if(Lt.__webglFramebuffer===void 0)I.setupRenderTarget(D);else if(Lt.__hasExternalTextures)I.rebindTextures(D,Wt.get(D.texture).__webglTexture,Wt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const Qt=D.depthTexture;if(Lt.__boundDepthTexture!==Qt){if(Qt!==null&&Wt.has(Qt)&&(D.width!==Qt.image.width||D.height!==Qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(D)}}const $t=D.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(wt=!0);const re=Wt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(re[$])?tt=re[$][ct]:tt=re[$],Et=!0):D.samples>0&&I.useMultisampledRTT(D)===!1?tt=Wt.get(D).__webglMultisampledFramebuffer:Array.isArray(re)?tt=re[ct]:tt=re,B.copy(D.viewport),et.copy(D.scissor),Y=D.scissorTest}else B.copy(Ft).multiplyScalar(J).floor(),et.copy(te).multiplyScalar(J).floor(),Y=ge;if(ct!==0&&(tt=vr),Nt.bindFramebuffer(X.FRAMEBUFFER,tt)&&ut&&Nt.drawBuffers(D,tt),Nt.viewport(B),Nt.scissor(et),Nt.setScissorTest(Y),Et){const Lt=Wt.get(D.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+$,Lt.__webglTexture,ct)}else if(wt){const Lt=Wt.get(D.texture),$t=$;X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,Lt.__webglTexture,ct,$t)}else if(D!==null&&ct!==0){const Lt=Wt.get(D.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Lt.__webglTexture,ct)}w=-1},this.readRenderTargetPixels=function(D,$,ct,ut,tt,Et,wt){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Wt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&wt!==void 0&&(At=At[wt]),At){Nt.bindFramebuffer(X.FRAMEBUFFER,At);try{const Lt=D.texture,$t=Lt.format,re=Lt.type;if(!Jt.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Jt.textureTypeReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=D.width-ut&&ct>=0&&ct<=D.height-tt&&X.readPixels($,ct,ut,tt,ue.convert($t),ue.convert(re),Et)}finally{const Lt=k!==null?Wt.get(k).__webglFramebuffer:null;Nt.bindFramebuffer(X.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(D,$,ct,ut,tt,Et,wt){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Wt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&wt!==void 0&&(At=At[wt]),At)if($>=0&&$<=D.width-ut&&ct>=0&&ct<=D.height-tt){Nt.bindFramebuffer(X.FRAMEBUFFER,At);const Lt=D.texture,$t=Lt.format,re=Lt.type;if(!Jt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Jt.textureTypeReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qt=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,Qt),X.bufferData(X.PIXEL_PACK_BUFFER,Et.byteLength,X.STREAM_READ),X.readPixels($,ct,ut,tt,ue.convert($t),ue.convert(re),0);const we=k!==null?Wt.get(k).__webglFramebuffer:null;Nt.bindFramebuffer(X.FRAMEBUFFER,we);const Ne=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await dT(X,Ne,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,Qt),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Et),X.deleteBuffer(Qt),X.deleteSync(Ne),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,$=null,ct=0){const ut=Math.pow(2,-ct),tt=Math.floor(D.image.width*ut),Et=Math.floor(D.image.height*ut),wt=$!==null?$.x:0,At=$!==null?$.y:0;I.setTexture2D(D,0),X.copyTexSubImage2D(X.TEXTURE_2D,ct,0,0,wt,At,tt,Et),Nt.unbindTexture()};const ju=X.createFramebuffer(),Ul=X.createFramebuffer();this.copyTextureToTexture=function(D,$,ct=null,ut=null,tt=0,Et=null){Et===null&&(tt!==0?(wu("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Et=tt,tt=0):Et=0);let wt,At,Lt,$t,re,Qt,we,Ne,qe;const Ve=D.isCompressedTexture?D.mipmaps[Et]:D.image;if(ct!==null)wt=ct.max.x-ct.min.x,At=ct.max.y-ct.min.y,Lt=ct.isBox3?ct.max.z-ct.min.z:1,$t=ct.min.x,re=ct.min.y,Qt=ct.isBox3?ct.min.z:0;else{const mn=Math.pow(2,-tt);wt=Math.floor(Ve.width*mn),At=Math.floor(Ve.height*mn),D.isDataArrayTexture?Lt=Ve.depth:D.isData3DTexture?Lt=Math.floor(Ve.depth*mn):Lt=1,$t=0,re=0,Qt=0}ut!==null?(we=ut.x,Ne=ut.y,qe=ut.z):(we=0,Ne=0,qe=0);const _e=ue.convert($.format),Yt=ue.convert($.type);let Je;$.isData3DTexture?(I.setTexture3D($,0),Je=X.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(I.setTexture2DArray($,0),Je=X.TEXTURE_2D_ARRAY):(I.setTexture2D($,0),Je=X.TEXTURE_2D),X.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,$.flipY),X.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),X.pixelStorei(X.UNPACK_ALIGNMENT,$.unpackAlignment);const Me=X.getParameter(X.UNPACK_ROW_LENGTH),Mn=X.getParameter(X.UNPACK_IMAGE_HEIGHT),Ke=X.getParameter(X.UNPACK_SKIP_PIXELS),zn=X.getParameter(X.UNPACK_SKIP_ROWS),Na=X.getParameter(X.UNPACK_SKIP_IMAGES);X.pixelStorei(X.UNPACK_ROW_LENGTH,Ve.width),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ve.height),X.pixelStorei(X.UNPACK_SKIP_PIXELS,$t),X.pixelStorei(X.UNPACK_SKIP_ROWS,re),X.pixelStorei(X.UNPACK_SKIP_IMAGES,Qt);const je=D.isDataArrayTexture||D.isData3DTexture,on=$.isDataArrayTexture||$.isData3DTexture;if(D.isDepthTexture){const mn=Wt.get(D),wn=Wt.get($),Rn=Wt.get(mn.__renderTarget),ts=Wt.get(wn.__renderTarget);Nt.bindFramebuffer(X.READ_FRAMEBUFFER,Rn.__webglFramebuffer),Nt.bindFramebuffer(X.DRAW_FRAMEBUFFER,ts.__webglFramebuffer);for(let ia=0;ia<Lt;ia++)je&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Wt.get(D).__webglTexture,tt,Qt+ia),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Wt.get($).__webglTexture,Et,qe+ia)),X.blitFramebuffer($t,re,wt,At,we,Ne,wt,At,X.DEPTH_BUFFER_BIT,X.NEAREST);Nt.bindFramebuffer(X.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(tt!==0||D.isRenderTargetTexture||Wt.has(D)){const mn=Wt.get(D),wn=Wt.get($);Nt.bindFramebuffer(X.READ_FRAMEBUFFER,ju),Nt.bindFramebuffer(X.DRAW_FRAMEBUFFER,Ul);for(let Rn=0;Rn<Lt;Rn++)je?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,mn.__webglTexture,tt,Qt+Rn):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,mn.__webglTexture,tt),on?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,wn.__webglTexture,Et,qe+Rn):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,wn.__webglTexture,Et),tt!==0?X.blitFramebuffer($t,re,wt,At,we,Ne,wt,At,X.COLOR_BUFFER_BIT,X.NEAREST):on?X.copyTexSubImage3D(Je,Et,we,Ne,qe+Rn,$t,re,wt,At):X.copyTexSubImage2D(Je,Et,we,Ne,$t,re,wt,At);Nt.bindFramebuffer(X.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else on?D.isDataTexture||D.isData3DTexture?X.texSubImage3D(Je,Et,we,Ne,qe,wt,At,Lt,_e,Yt,Ve.data):$.isCompressedArrayTexture?X.compressedTexSubImage3D(Je,Et,we,Ne,qe,wt,At,Lt,_e,Ve.data):X.texSubImage3D(Je,Et,we,Ne,qe,wt,At,Lt,_e,Yt,Ve):D.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Et,we,Ne,wt,At,_e,Yt,Ve.data):D.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Et,we,Ne,Ve.width,Ve.height,_e,Ve.data):X.texSubImage2D(X.TEXTURE_2D,Et,we,Ne,wt,At,_e,Yt,Ve);X.pixelStorei(X.UNPACK_ROW_LENGTH,Me),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Mn),X.pixelStorei(X.UNPACK_SKIP_PIXELS,Ke),X.pixelStorei(X.UNPACK_SKIP_ROWS,zn),X.pixelStorei(X.UNPACK_SKIP_IMAGES,Na),Et===0&&$.generateMipmaps&&X.generateMipmap(Je),Nt.unbindTexture()},this.copyTextureToTexture3D=function(D,$,ct=null,ut=null,tt=0){return wu('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,$,ct,ut,tt)},this.initRenderTarget=function(D){Wt.get(D).__webglFramebuffer===void 0&&I.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?I.setTextureCube(D,0):D.isData3DTexture?I.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?I.setTexture2DArray(D,0):I.setTexture2D(D,0),Nt.unbindTexture()},this.resetState=function(){F=0,P=0,k=null,Nt.reset(),He.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Aa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Le._getDrawingBufferColorSpace(e),i.unpackColorSpace=Le._getUnpackColorSpace()}}const NC=()=>{const o=yt.useRef(null),e=yt.useRef([]),i=yt.useRef(null),[s,l]=yt.useState(5),[f,d]=yt.useState("Tiny blobs. Huge problems. Click Bounce or Spawn!"),[h,p]=yt.useState(!1),g=_=>{const M=[58879,3800852,16723603,16765834,11032055],b=new Hu(.45,24,24),T=new T1({color:M[Math.floor(Math.random()*M.length)],roughness:.25,metalness:.15}),y=new Ii(b,T);y.position.set((Math.random()-.5)*4,2+Math.random()*2,(Math.random()-.5)*4),_.add(y),e.current.push({mesh:y,vel:new rt((Math.random()-.5)*.06,.05,(Math.random()-.5)*.06),baseScale:.8+Math.random()*.45}),l(e.current.length)};yt.useEffect(()=>{const _=o.current;if(!_)return;const M=new M1;M.background=new Te(395796),i.current=M;const b=new fi(50,_.clientWidth/230,.1,100);b.position.set(0,4.2,7.5),b.lookAt(0,.8,0);const T=new P1({antialias:!0});T.setSize(_.clientWidth,230),_.innerHTML="",_.appendChild(T.domElement),M.add(new C1(16777215,.65));const y=new R1(58879,1.3);y.position.set(4,8,5),M.add(y);const S=new N1(10,12,58879,1976635);M.add(S),e.current=[];for(let E=0;E<5;E++)g(M);let U=0;const O=()=>{for(const E of e.current)E.vel.y-=.0045,E.mesh.position.add(E.vel),E.mesh.position.y<E.baseScale*.45?(E.mesh.position.y=E.baseScale*.45,E.vel.y=Math.abs(E.vel.y)*.86+.04,E.mesh.scale.set(E.baseScale*1.25,E.baseScale*.72,E.baseScale*1.25)):E.mesh.scale.lerp(new rt(E.baseScale,E.baseScale,E.baseScale),.12),Math.abs(E.mesh.position.x)>4.2&&(E.vel.x*=-1),Math.abs(E.mesh.position.z)>4.2&&(E.vel.z*=-1);b.position.x=Math.sin(Date.now()*4e-4)*6.8,b.position.z=Math.cos(Date.now()*4e-4)*6.8,b.lookAt(0,.9,0),T.render(M,b),U=requestAnimationFrame(O)};return U=requestAnimationFrame(O),()=>{cancelAnimationFrame(U),T.dispose()}},[]);const v=()=>{for(const _ of e.current)_.vel.y+=.14+Math.random()*.08,_.vel.x+=(Math.random()-.5)*.08,_.vel.z+=(Math.random()-.5)*.08},m=async()=>{p(!0);try{const _=await Tl("fast",[{role:"system",content:"You are the DWEEBS 3D Blob Arena announcer. Give a funny 1-sentence physics chaos event!"},{role:"user",content:`There are ${s} squishy blobs bouncing in the arena.`}],{max_tokens:80});d(_.content),v()}catch{}finally{p(!1)}};return R.jsxs("div",{className:"flex flex-col gap-3 h-full",children:[R.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 text-xs font-mono",children:[R.jsxs("span",{className:"text-emerald-300",children:["BLOBS LIVE: ",R.jsx("b",{children:s})]}),R.jsxs("div",{className:"flex items-center gap-1.5",children:[R.jsxs("button",{type:"button",onClick:()=>i.current&&g(i.current),className:"px-2.5 py-1 rounded-lg bg-emerald-400 text-black font-bold flex items-center gap-1 cursor-pointer",children:[R.jsx(Vx,{className:"w-3 h-3"})," SPAWN"]}),R.jsxs("button",{type:"button",onClick:v,className:"px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-slate-200 flex items-center gap-1 cursor-pointer",children:[R.jsx(ip,{className:"w-3 h-3"})," BOUNCE"]}),R.jsxs("button",{type:"button",onClick:m,disabled:h,className:"px-2.5 py-1 rounded-lg bg-violet-950/80 border border-violet-500/40 text-violet-200 flex items-center gap-1 cursor-pointer",children:[R.jsx(Ra,{className:"w-3 h-3"})," ",h?"...":"AI CHAOS"]})]})]}),R.jsx("div",{ref:o,className:"w-full h-[230px] rounded-xl overflow-hidden border border-slate-800 bg-[#060a14]"}),R.jsx("p",{className:"text-xs text-slate-300 font-mono bg-slate-900/70 rounded-lg px-3 py-1.5 border border-slate-800",children:f})]})},Ux=[{type:"box",pos:[0,.6,0],scale:[2.2,1.2,1.8],rot:[0,0,0],color:"#b45309",label:"Cabin Base"},{type:"cone",pos:[0,1.65,0],scale:[1.8,1.1,1.8],rot:[0,.78,0],color:"#dc2626",label:"Cabin Roof"},{type:"cylinder",pos:[-3,.8,-2],scale:[.25,1.6,.25],rot:[0,0,0],color:"#78350f",label:"Pine Trunk"},{type:"cone",pos:[-3,2,-2],scale:[1.1,1.6,1.1],rot:[0,0,0],color:"#15803d",label:"Pine Canopy"},{type:"torus",pos:[2.6,.4,1.8],scale:[.7,.7,.7],rot:[1.57,0,0],color:"#00e5ff",label:"Portal Ring"}],DC=()=>{const o=yt.useRef(null),[e,i]=yt.useState(Ux),[s,l]=yt.useState("cyberpunk neon shrine with floating monoliths"),[f,d]=yt.useState(!1),[h,p]=yt.useState("Starter Camp (Forma + Kitbash)");yt.useEffect(()=>{const _=o.current;if(!_)return;const M=new M1;M.background=new Te(461590);const b=new fi(50,_.clientWidth/220,.1,100);b.position.set(5,4.5,6.5),b.lookAt(0,.8,0);const T=new P1({antialias:!0});T.setSize(_.clientWidth,220),_.innerHTML="",_.appendChild(T.domElement),M.add(new C1(16777215,.75));const y=new R1(16777215,1.2);y.position.set(6,10,6),M.add(y),M.add(new N1(16,16,3718648,1976635));const S=new vl;for(const E of e){let V;switch(E.type){case"sphere":V=new Hu(.5,20,20);break;case"cone":V=new rm(.6,1,8);break;case"cylinder":V=new Bu(.5,.5,1,16);break;case"torus":V=new sm(.5,.16,12,24);break;default:V=new ho(1,1,1)}const F=new T1({color:E.color||"#38bdf8",roughness:.35,metalness:.25}),P=new Ii(V,F);P.position.set(...E.pos||[0,.5,0]),P.scale.set(...E.scale||[1,1,1]),P.rotation.set(...E.rot||[0,0,0]),S.add(P)}M.add(S);let U=0;const O=()=>{S.rotation.y+=.004,T.render(M,b),U=requestAnimationFrame(O)};return U=requestAnimationFrame(O),()=>{cancelAnimationFrame(U),T.dispose()}},[e]);const g=async _=>{var M,b;if(_.preventDefault(),!!s.trim()){d(!0);try{const T=await v2(s);(b=(M=T.scene)==null?void 0:M.objects)!=null&&b.length&&(i(T.scene.objects),p(`${T.scene.name} · ${T.routedTier} (${T.model})`))}catch{}finally{d(!1)}}},v=()=>{const _=["box","sphere","cone","cylinder","torus"],M=["#00e5ff","#ff2e93","#39ff14","#ffd38a","#8b5cf6"];i(b=>[...b,{type:_[Math.floor(Math.random()*_.length)],pos:[(Math.random()-.5)*6,.6+Math.random()*2,(Math.random()-.5)*6],scale:[.8,.8,.8],rot:[0,Math.random()*3,0],color:M[Math.floor(Math.random()*M.length)]}])},m=()=>{const _=new Blob([JSON.stringify({objects:e},null,2)],{type:"application/json"}),M=URL.createObjectURL(_),b=document.createElement("a");b.href=M,b.download="forma-kitbash-scene.json",b.click(),URL.revokeObjectURL(M)};return R.jsxs("div",{className:"flex flex-col gap-3 h-full",children:[R.jsxs("form",{onSubmit:g,className:"flex gap-2",children:[R.jsx("input",{value:s,onChange:_=>l(_.target.value),placeholder:"Describe a 3D world for Forma + Kitbash...",className:"flex-1 rounded-lg bg-slate-900 border border-slate-700 px-3 py-1.5 text-xs text-white focus:border-cyan-400 outline-none"}),R.jsxs("button",{type:"submit",disabled:f,className:"px-3 py-1.5 rounded-lg bg-cyan-400 text-black font-mono text-xs font-bold flex items-center gap-1 cursor-pointer shrink-0",children:[R.jsx(Ra,{className:"w-3.5 h-3.5"})," ",f?"BUILDING...":"AI 3D"]})]}),R.jsx("div",{ref:o,className:"w-full h-[220px] rounded-xl overflow-hidden border border-slate-800 bg-[#070b16]"}),R.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono",children:[R.jsxs("span",{className:"text-slate-400 truncate max-w-[240px]",children:[h," (",e.length," objs)"]}),R.jsxs("div",{className:"flex items-center gap-1.5",children:[R.jsxs("button",{type:"button",onClick:v,className:"px-2 py-1 rounded bg-slate-800 text-slate-200 flex items-center gap-1 cursor-pointer",children:[R.jsx(BM,{className:"w-3 h-3"})," +PREFAB"]}),R.jsxs("button",{type:"button",onClick:m,className:"px-2 py-1 rounded bg-slate-800 text-cyan-300 flex items-center gap-1 cursor-pointer",children:[R.jsx(Eb,{className:"w-3 h-3"})," JSON"]}),R.jsxs("button",{type:"button",onClick:()=>i(Ux),className:"px-2 py-1 rounded bg-slate-800 text-rose-300 flex items-center gap-1 cursor-pointer",children:[R.jsx(Wx,{className:"w-3 h-3"})," RESET"]})]})]})]})},UC=()=>{const[o,e]=yt.useState([]),[i,s]=yt.useState(""),[l,f]=yt.useState(""),[d,h]=yt.useState(""),[p,g]=yt.useState(""),[v,m]=yt.useState(!1),_=()=>u2().then(e).catch(()=>{});yt.useEffect(()=>{_()},[]);const M=async y=>{if(y.preventDefault(),!!i.trim()){m(!0);try{const S=await h2(i);g(`Decomposed via ${S.routedTier} (${S.model})`),s(""),await _()}catch{}finally{m(!1)}}},b=async y=>{if(y.preventDefault(),!!l.trim()){m(!0);try{const S=await Tl("swarm",[{role:"system",content:"You are SwarmAgent, an autonomous systems coordinator on SwarmConnect. Be concise and technical."},{role:"user",content:l}]);h(S.content),g(`${S.routedTier} · ${S.model}`),f("")}catch(S){h(String(S))}finally{m(!1)}}},T=async()=>{const y=prompt("Task title?");y&&(await Zx({title:y,status:"open",agent:"coder",priority:"medium"}),await _())};return R.jsxs("div",{className:"flex flex-col gap-3 h-full",children:[R.jsxs("form",{onSubmit:M,className:"flex gap-2",children:[R.jsx("input",{value:i,onChange:y=>s(y.target.value),placeholder:"Goal to decompose into Swarm Board tasks...",className:"flex-1 rounded-lg bg-slate-900 border border-slate-700 px-3 py-1.5 text-xs text-white focus:border-emerald-400 outline-none"}),R.jsxs("button",{type:"submit",disabled:v,className:"px-3 py-1.5 rounded-lg bg-emerald-400 text-black font-mono text-xs font-bold flex items-center gap-1 cursor-pointer shrink-0",children:[R.jsx(Ra,{className:"w-3.5 h-3.5"})," ",v?"...":"SWARM PLAN"]}),R.jsx("button",{type:"button",onClick:T,title:"Add manual task",className:"px-2 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-200 cursor-pointer",children:R.jsx(Vx,{className:"w-3.5 h-3.5"})})]}),p&&R.jsx("div",{className:"font-mono text-[10px] text-emerald-300/90",children:p}),R.jsx("div",{className:"flex-1 overflow-y-auto space-y-2 max-h-[190px] pr-1",children:o.map(y=>R.jsxs("div",{className:"flex items-start justify-between gap-2 rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2 text-xs",children:[R.jsxs("div",{className:"min-w-0",children:[R.jsxs("div",{className:"flex items-center gap-2",children:[R.jsx("span",{className:`px-1.5 py-0.5 rounded font-mono text-[10px] uppercase ${y.status==="done"?"bg-emerald-500/20 text-emerald-300":"bg-amber-500/20 text-amber-300"}`,children:y.status}),R.jsx("span",{className:"font-semibold text-white truncate",children:y.title})]}),y.description&&R.jsx("p",{className:"text-[11px] text-slate-400 mt-0.5 line-clamp-2",children:y.description})]}),R.jsxs("div",{className:"flex items-center gap-1 shrink-0",children:[y.status!=="done"&&R.jsx("button",{type:"button",onClick:()=>f2(y.id,{status:"done"}).then(_),className:"p-1 rounded hover:bg-emerald-500/20 text-emerald-400 cursor-pointer",title:"Mark done",children:R.jsx(sb,{className:"w-3.5 h-3.5"})}),R.jsx("button",{type:"button",onClick:()=>d2(y.id).then(_),className:"p-1 rounded hover:bg-rose-500/20 text-rose-400 cursor-pointer",title:"Delete",children:R.jsx(Wx,{className:"w-3.5 h-3.5"})})]})]},y.id))}),R.jsxs("form",{onSubmit:b,className:"flex gap-2 pt-1 border-t border-slate-800/80",children:[R.jsx("input",{value:l,onChange:y=>f(y.target.value),placeholder:"Ask SwarmAgent directly...",className:"flex-1 rounded-lg bg-slate-900 border border-slate-700 px-3 py-1.5 text-xs text-white focus:border-cyan-400 outline-none"}),R.jsxs("button",{type:"submit",disabled:v,className:"px-3 py-1.5 rounded-lg bg-slate-800 border border-cyan-500/40 text-cyan-300 font-mono text-xs flex items-center gap-1 cursor-pointer",children:[R.jsx(Bx,{className:"w-3.5 h-3.5"})," ASK"]})]}),d&&R.jsx("pre",{className:"text-[11px] font-mono text-slate-200 bg-slate-950/90 border border-slate-800 rounded-lg p-2.5 max-h-28 overflow-auto whitespace-pre-wrap",children:d})]})},LC=()=>{const[o,e]=yt.useState("Write a fast TypeScript debounce utility with cancel() and zero dependencies."),[i,s]=yt.useState(`// OMNEXX AUTONOMOUS CODE CORE READY
// Routed via LiteLLM Smart-Code (Mistral Codestral / NVIDIA Kimi K3.1 / Groq Qwen3.8)
// Enter a coding or architecture task above and hit EXECUTE.`),[l,f]=yt.useState("smart-code"),[d,h]=yt.useState(!1),p=async g=>{if(g.preventDefault(),!!o.trim()){h(!0);try{const v=await Tl("code",[{role:"system",content:"You are OMNEXX, an autonomous neo-cybernetic coding engine. Output clean, production-grade code and brief technical notes."},{role:"user",content:o}],{temperature:.3,max_tokens:1200});s(v.content),f(`${v.routedTier} -> ${v.model}`)}catch(v){s(`ERROR: ${String(v)}`)}finally{h(!1)}}};return R.jsxs("div",{className:"flex flex-col gap-3 h-full",children:[R.jsxs("form",{onSubmit:p,className:"flex gap-2",children:[R.jsx("input",{value:o,onChange:g=>e(g.target.value),placeholder:"Prompt OMNEXX Code Core...",className:"flex-1 rounded-lg bg-[#030712] border border-cyan-500/35 px-3 py-1.5 font-mono text-xs text-cyan-100 focus:border-cyan-400 outline-none"}),R.jsxs("button",{type:"submit",disabled:d,className:"px-3 py-1.5 rounded-lg bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-mono text-xs font-bold flex items-center gap-1 cursor-pointer shrink-0",children:[R.jsx(Wp,{className:"w-3.5 h-3.5"})," ",d?"COMPILING...":"EXECUTE"]})]}),R.jsxs("div",{className:"flex items-center justify-between font-mono text-[10px] text-cyan-300/80 px-1",children:[R.jsxs("span",{className:"flex items-center gap-1.5",children:[R.jsx(np,{className:"w-3 h-3"})," OMNEXX SUBSTRATE"]}),R.jsx("span",{className:"truncate max-w-[260px]",children:l})]}),R.jsx("pre",{className:"flex-1 min-h-[220px] max-h-[300px] overflow-auto rounded-xl border border-cyan-500/25 bg-[#030712] p-3 font-mono text-xs text-emerald-300 whitespace-pre-wrap leading-relaxed",children:i})]})},OC=()=>{const[o,e]=yt.useState([]),[i,s]=yt.useState([]),[l,f]=yt.useState(""),[d,h]=yt.useState(""),[p,g]=yt.useState(!1);yt.useEffect(()=>{p2().then(M=>{e(M.tallies||[]),s(M.notes||[])}).catch(()=>{})},[]);const v=o.reduce((M,b)=>M+b.count,0)||1,m=async M=>{const b=await m2(M,l.trim()||void 0);e(b.tallies||[]),s(b.notes||[]),l.trim()&&f("")},_=async()=>{g(!0);try{const M=await g2();h(M.content)}catch{}finally{g(!1)}};return R.jsxs("div",{className:"flex flex-col gap-3 h-full",children:[R.jsxs("div",{className:"flex items-center justify-between text-xs font-mono",children:[R.jsxs("span",{className:"text-amber-300 flex items-center gap-1.5",children:[R.jsx(tp,{className:"w-3.5 h-3.5"})," MULTIMANGO LIVE PULSE"]}),R.jsxs("button",{type:"button",onClick:_,disabled:p,className:"px-2.5 py-1 rounded-lg bg-amber-400/20 border border-amber-400/40 text-amber-200 flex items-center gap-1 cursor-pointer",children:[R.jsx(Ra,{className:"w-3 h-3"})," ",p?"...":"AI PULSE"]})]}),R.jsx("div",{className:"h-4 w-full rounded-full overflow-hidden flex bg-slate-900 border border-slate-800",children:o.map(M=>R.jsx("div",{style:{width:`${M.count/v*100}%`,backgroundColor:M.color},title:`${M.label}: ${M.count}`,className:"h-full transition-all duration-300"},M.id))}),R.jsx("div",{className:"grid grid-cols-2 gap-2",children:o.map(M=>R.jsxs("button",{type:"button",onClick:()=>m(M.id),className:"flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2.5 text-left hover:border-cyan-400/50 transition cursor-pointer",children:[R.jsxs("div",{className:"flex items-center gap-2",children:[R.jsx("span",{className:"w-2.5 h-2.5 rounded-full",style:{backgroundColor:M.color}}),R.jsx("span",{className:"text-xs font-medium text-white",children:M.label})]}),R.jsx("span",{className:"font-mono text-xs font-bold text-slate-300",children:M.count})]},M.id))}),R.jsxs("div",{className:"flex gap-2",children:[R.jsx("input",{value:l,onChange:M=>f(M.target.value),placeholder:"Optional now-note (click a mood above to log)...",className:"flex-1 rounded-lg bg-slate-900 border border-slate-700 px-3 py-1.5 text-xs text-white outline-none"}),R.jsx("button",{type:"button",onClick:()=>o[0]&&m(o[0].id),className:"px-2.5 py-1.5 rounded-lg bg-slate-800 text-slate-200 cursor-pointer",children:R.jsx(qx,{className:"w-3.5 h-3.5"})})]}),d&&R.jsx("p",{className:"text-xs text-amber-100 bg-amber-950/40 border border-amber-500/30 rounded-lg px-3 py-2",children:d}),i.length>0&&R.jsx("div",{className:"text-[11px] font-mono text-slate-400 space-y-1 max-h-20 overflow-y-auto",children:i.slice(0,3).map(M=>R.jsxs("div",{className:"truncate",children:[R.jsxs("span",{className:"text-cyan-400",children:["[",M.tag,"]"]})," ",M.text]},M.id))})]})},IC=()=>{const o=yt.useRef(null),[e,i]=yt.useState("dune"),[s,l]=yt.useState("and thus it begins... 42 crypt: 42 deadline."),[f,d]=yt.useState(!1);yt.useEffect(()=>{const p=o.current;if(!p)return;const g=p.getContext("2d");if(!g)return;let v=0;const m=Array.from({length:70},()=>({x:Math.random()*p.width,y:Math.random()*p.height,r:1+Math.random()*2,vx:.4+Math.random()*.9,vy:(Math.random()-.5)*.3})),_=Math.floor(p.width/14),M=Array(_).fill(1),b=()=>{if(e==="dune"){const T=g.createLinearGradient(0,0,0,p.height);T.addColorStop(0,"#1b1020"),T.addColorStop(1,"#3b1d2e"),g.fillStyle=T,g.fillRect(0,0,p.width,p.height);for(const y of m)y.x+=y.vx,y.y+=y.vy+Math.sin(y.x*.02)*.25,y.x>p.width&&(y.x=0),g.fillStyle="rgba(255, 211, 138, 0.72)",g.beginPath(),g.arc(y.x,y.y,y.r,0,Math.PI*2),g.fill()}else{g.fillStyle="rgba(5, 7, 14, 0.14)",g.fillRect(0,0,p.width,p.height),g.fillStyle="#39ff14",g.font="12px JetBrains Mono, monospace";for(let T=0;T<M.length;T++){const y="42YAEGER01"[Math.floor(Math.random()*10)];g.fillText(y,T*14,M[T]*14),M[T]*14>p.height&&Math.random()>.975&&(M[T]=0),M[T]++}}v=requestAnimationFrame(b)};return v=requestAnimationFrame(b),()=>cancelAnimationFrame(v)},[e]);const h=async()=>{d(!0);try{const p=await Tl("creative",[{role:"system",content:"You are the Journal Entry I narrator. Write one poetic, philosophical, slightly Jamaican-flavored 2-sentence reflection."},{role:"user",content:`Current act: ${e}. Previous line: ${s}`}],{max_tokens:120});l(p.content)}catch{}finally{d(!1)}};return R.jsxs("div",{className:"flex flex-col gap-3 h-full",children:[R.jsxs("div",{className:"flex items-center justify-between text-xs font-mono",children:[R.jsxs("div",{className:"flex gap-1.5",children:[R.jsx("button",{type:"button",onClick:()=>i("dune"),className:`px-2.5 py-1 rounded-lg cursor-pointer ${e==="dune"?"bg-amber-300 text-black font-bold":"bg-slate-900 text-slate-300 border border-slate-700"}`,children:"ACT I: DUNE"}),R.jsx("button",{type:"button",onClick:()=>i("crypt"),className:`px-2.5 py-1 rounded-lg cursor-pointer ${e==="crypt"?"bg-emerald-400 text-black font-bold":"bg-slate-900 text-slate-300 border border-slate-700"}`,children:"ACT VII: 42 CRYPT"})]}),R.jsxs("button",{type:"button",onClick:h,disabled:f,className:"px-2.5 py-1 rounded-lg bg-amber-950/80 border border-amber-400/40 text-amber-200 flex items-center gap-1 cursor-pointer",children:[R.jsx(Ra,{className:"w-3 h-3"})," ",f?"...":"AI ENTRY"]})]}),R.jsxs("div",{className:"relative rounded-xl overflow-hidden border border-slate-800",children:[R.jsx("canvas",{ref:o,width:500,height:200,className:"w-full h-[190px] block"}),R.jsx("div",{className:"absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-3",children:R.jsxs("p",{className:"text-xs italic text-amber-100 flex items-start gap-2",children:[R.jsx(Cu,{className:"w-3.5 h-3.5 shrink-0 mt-0.5 text-amber-300"}),R.jsx("span",{children:s})]})})]})]})},PC=({slug:o,title:e})=>{const[i,s]=yt.useState(0);return R.jsxs("div",{className:"flex flex-col gap-2 h-full",children:[R.jsxs("div",{className:"flex items-center justify-between text-[11px] font-mono text-slate-400",children:[R.jsxs("span",{children:["SOURCE: /apps/",o,"/"]}),R.jsxs("div",{className:"flex items-center gap-1.5",children:[R.jsx("a",{href:`/apps/${o}/`,target:"_blank",rel:"noopener noreferrer",className:"px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-cyan-300 hover:border-cyan-400",children:"OPEN ↗"}),R.jsxs("button",{type:"button",onClick:()=>s(l=>l+1),className:"px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-300 hover:border-cyan-400 flex items-center gap-1 cursor-pointer",children:[R.jsx(EE,{className:"w-3 h-3"})," RELOAD"]})]})]}),R.jsx("div",{className:"flex-1 min-h-[280px] rounded-xl overflow-hidden border border-slate-800 bg-black",children:R.jsx("iframe",{src:`/apps/${o}/index.html`,title:e,loading:"lazy",className:"w-full h-full min-h-[280px] border-0 bg-white/5",sandbox:"allow-scripts allow-same-origin allow-forms allow-modals allow-popups allow-downloads allow-pointer-lock allow-popups-to-escape-sandbox allow-presentation",allow:"fullscreen; clipboard-write; gamepad; microphone; camera"},i)})]})},to=[{id:"media",slug:null,cat:"arcade",name:"GBC & AI REELS",tagline:"Game Boy Color Boot + Minimax H3 (47s) + Gemini Omni (47s)",icon:lb,colors:["#f34d4d","#a12816"],loc:109,hours:2,isOriginal:!1,stack:["Canvas","Video","Edge"]},{id:"stickshot",slug:null,cat:"arcade",name:"STICKSHOT",tagline:"Fracture Protocol — Procedural Noir Shooter + AI Mission Director",icon:ep,colors:["#f35c4d","#a13516"],loc:330,hours:2,isOriginal:!1,stack:["Canvas 2D","React","LiteLLM"]},{id:"pulsebreaker",slug:null,cat:"arcade",name:"PULSEBREAKER",tagline:"Neon Rhythm Brick-Breaker + Live Combo Leaderboard",icon:ip,colors:["#f36b4d","#a14116"],loc:173,hours:2,isOriginal:!1,stack:["Canvas","WebAudio","VPS"]},{id:"dweebs",slug:null,cat:"3d",name:"DWEEBS 3D",tagline:"Tiny Blobs. Huge Problems. Live Three.js Squishy Physics",icon:R_,colors:["#f37a4d","#a14d16"],loc:156,hours:2,isOriginal:!1,stack:["Three.js","Physics","React"]},{id:"forma-kitbash",slug:null,cat:"3d",name:"FORMA + KITBASH 3D",tagline:"Unified 3D Studio, Modular Camp Kitbasher & AI Scene Generator",icon:E_,colors:["#f3884d","#a15a16"],loc:162,hours:2,isOriginal:!1,stack:["Three.js","Studio","AI Scene"]},{id:"swarm",slug:null,cat:"ai",name:"SWARMCONNECT",tagline:"SwarmAgents Task Board, Goal Decomposer & Agent Coordinator",icon:w_,colors:["#f3974d","#a16616"],loc:163,hours:2,isOriginal:!1,stack:["React","Oracle VPS","LiteLLM"]},{id:"omnexx",slug:null,cat:"ai",name:"OMNEXX CORE",tagline:"Autonomous Neo-Cybernetic Code & Architecture Terminal",icon:np,colors:["#f3a64d","#a17316"],loc:109,hours:2,isOriginal:!1,stack:["React","CLI Bridge","AI"]},{id:"mynow",slug:null,cat:"ai",name:"MYNOW PULSE",tagline:"Multimango Continuous Tally Board & Live AI Synthesis",icon:tp,colors:["#f3b54d","#a17f16"],loc:118,hours:2,isOriginal:!1,stack:["React","Ribbon","Groq"]},{id:"journal",slug:null,cat:"3d",name:"JOURNAL // 42 CRYPT",tagline:"Sand Dune Particle Canvas, Matrix Crypt & AI Reflections",icon:Cu,colors:["#f3c44d","#a18c16"],loc:125,hours:2,isOriginal:!1,stack:["Particles","Three.js","Narrative"]},{id:"orig-raidball",slug:"raidball",cat:"arcade",name:"RAIDBALL",tagline:"Strike Lords: Faction Wars — 3D Trickshot Faction Raid (Mac Original)",icon:Mb,colors:["#f3d24d","#a19816"],loc:256,hours:2,isOriginal:!0,stack:["Three.js","Trickshot","Arcade"]},{id:"orig-puckoff",slug:"puckoff",cat:"arcade",name:"PUCKOFF ARENA",tagline:"3D Physics Puck Battle Arena — React Three Fiber + Cannon (VPS Recovery)",icon:OE,colors:["#f3e14d","#9da116"],loc:27882,hours:207,isOriginal:!0,stack:["R3F","Cannon-es","VPS"]},{id:"orig-stickshot-orig",slug:"stickshot-orig",cat:"arcade",name:"STICKSHOT ORIGINAL",tagline:"Full Custom StickShot Multiplayer & Tactical Shooter (Mac/Monolith)",icon:ep,colors:["#f3f04d","#91a116"],loc:27723,hours:205,isOriginal:!0,stack:["Vite","TypeScript","Multiplayer"]},{id:"orig-gamewithfam",slug:"gamewithfam",cat:"arcade",name:"GAMEWITHFAM",tagline:"Multiplayer Party & Family Game Hub (Monolith History)",icon:Gx,colors:["#e7f34d","#85a116"],loc:35317,hours:262,isOriginal:!0,stack:["Party","Multiplayer","35k LOC"]},{id:"orig-zombie-game",slug:"zombie-game",cat:"arcade",name:"ZOMBIE SURVIVAL",tagline:"3D/Canvas Zombie Survival Experiment (Mac Original)",icon:PE,colors:["#d9f34d","#78a116"],loc:304,hours:2,isOriginal:!0,stack:["Survival","3D","Canvas"]},{id:"orig-pictionary",slug:"pictionary",cat:"arcade",name:"PICTIONARY 100",tagline:"100-Prompt Interactive Drawing & Guessing Game (Mac Original)",icon:pE,colors:["#caf34d","#6ca116"],loc:742,hours:5,isOriginal:!0,stack:["Drawing","100 Prompts","Canvas"]},{id:"orig-pulsebreaker-orig",slug:"pulsebreaker-orig",cat:"arcade",name:"PULSEBREAKER ORIGINAL",tagline:"Original PulseBreaker Endless Neon HTML Build (backup-20261120)",icon:ip,colors:["#bbf34d","#5fa116"],loc:1585,hours:12,isOriginal:!0,stack:["HTML5","Neon UI","Leaderboard"]},{id:"orig-guinea-pig-soundboard",slug:"guinea-pig-soundboard",cat:"arcade",name:"GUINEA PIG SOUNDBOARD",tagline:"Guinea Pig Communicator & Soundboard (Monolith tools/)",icon:Yx,colors:["#acf34d","#53a116"],loc:444,hours:3,isOriginal:!0,stack:["WebAudio","SFX","HTML5"]},{id:"orig-carsim",slug:"carsim",cat:"3d",name:"CARSIM 3D",tagline:"3D Car Physics & Driving Simulator (backup-20261120)",icon:WM,colors:["#9df34d","#46a116"],loc:157,hours:2,isOriginal:!0,stack:["Three.js","Physics","Driving"]},{id:"orig-metropolis",slug:"metropolis",cat:"3d",name:"METROPOLIS.SIM",tagline:"Procedural City & 10,000-Agent Traffic Simulator (backup-20261120)",icon:VM,colors:["#8ff34d","#3aa116"],loc:4453,hours:33,isOriginal:!0,stack:["10k Agents","Sim","WebGL"]},{id:"orig-world",slug:"world",cat:"3d",name:"INFINITE WORLDS",tagline:"Procedural 3D Universe Explorer (backup-20261120)",icon:Ib,colors:["#80f34d","#2da116"],loc:4348,hours:32,isOriginal:!0,stack:["Procedural","3D","Universe"]},{id:"orig-sphere",slug:"sphere",cat:"3d",name:"SPHERE 3D HUB",tagline:"3D Spatial Personal Content Sphere (Monolith History)",icon:Ra,colors:["#71f34d","#21a116"],loc:1061,hours:8,isOriginal:!0,stack:["Spatial","Three.js","VPS"]},{id:"orig-dandd",slug:"dandd",cat:"3d",name:"D&D MINIATURE FORGE",tagline:"3D Printable Miniature Forge & GLB Vault (Monolith info/DandD)",icon:VE,colors:["#62f34d","#16a117"],loc:2486,hours:18,isOriginal:!0,stack:["GLB Vault","Forge","3D"]},{id:"orig-syntropy",slug:"syntropy",cat:"3d",name:"SYNTROPY FLOW",tagline:"Anti-Entropic Procedural Crystallization (Monolith info/flow)",icon:OM,colors:["#53f34d","#16a123"],loc:831,hours:6,isOriginal:!0,stack:["Crystals","Shaders","WebGL"]},{id:"orig-pixelworld",slug:"pixelworld",cat:"3d",name:"PIXELWORLD",tagline:"Generative Media Runtime (Monolith info/fun)",icon:Fb,colors:["#4df356","#16a12f"],loc:207,hours:2,isOriginal:!0,stack:["Generative","Media","Canvas"]},{id:"orig-dweebs-orig",slug:"dweebs-orig",cat:"3d",name:"DWEEBS ORIGINAL",tagline:"Original Rapier3D + Three.js Dweebs Build (Monolith)",icon:R_,colors:["#4df365","#16a13c"],loc:59210,hours:439,isOriginal:!0,stack:["Rapier3D","Three.js","59k LOC"]},{id:"orig-creature",slug:"creature",cat:"3d",name:"CREATURE 3D",tagline:"Interactive 3D Creature Companion (Monolith History)",icon:ZM,colors:["#4df373","#16a148"],loc:1187,hours:9,isOriginal:!0,stack:["3D","Companion","WebGL"]},{id:"orig-forma-orig",slug:"forma-orig",cat:"3d",name:"FORMA STUDIO ORIGINAL",tagline:"Original Forma 3D Prefab Studio Export (Monolith)",icon:E_,colors:["#4df382","#16a155"],loc:881,hours:7,isOriginal:!0,stack:["Three.js","GLTF","Prefabs"]},{id:"orig-kitbash-orig",slug:"kitbash-orig",cat:"3d",name:"KITBASH 3D ORIGINAL",tagline:"Original Kitbash Modular Camp Export (Monolith)",icon:Xb,colors:["#4df391","#16a161"],loc:6462,hours:48,isOriginal:!0,stack:["Three.js","Modular","3D"]},{id:"orig-evergrove",slug:"evergrove",cat:"3d",name:"EVERGROVE",tagline:"Interactive World & Grove Environment (Monolith History)",icon:ZE,colors:["#4df3a0","#16a16e"],loc:1801,hours:13,isOriginal:!0,stack:["World","Three.js","Grove"]},{id:"orig-unified",slug:"unified",cat:"3d",name:"UNIFIED FRONTIER",tagline:"Persistent Frontier & Singularity World (Monolith History)",icon:_b,colors:["#4df3af","#16a17a"],loc:5426,hours:40,isOriginal:!0,stack:["Frontier","Three.js","AI"]},{id:"orig-journal-orig",slug:"journal-orig",cat:"3d",name:"JOURNAL ORIGINAL",tagline:"Original 7-Act Sand Dune & 42 Crypt Experience (Monolith)",icon:Cu,colors:["#4df3be","#16a187"],loc:784,hours:6,isOriginal:!0,stack:["7-Act","Canvas","AI"]},{id:"orig-omnexx-orig",slug:"omnexx-orig",cat:"ai",name:"OMNEXX ORIGINAL",tagline:"Original Neo-Cybernetic Agent Terminal (Monolith)",icon:np,colors:["#4df3cc","#16a193"],loc:1185,hours:9,isOriginal:!0,stack:["CyberUI","Agents","Code"]},{id:"orig-director",slug:"director",cat:"ai",name:"DIRECTOR CONSOLE",tagline:"Multi-Agent Orchestrator, Key Pool & Model Router (Monolith History)",icon:BE,colors:["#4df3db","#16a19f"],loc:12705,hours:94,isOriginal:!0,stack:["Router","Multi-Agent","VPS"]},{id:"orig-smartbot",slug:"smartbot",cat:"ai",name:"SMART BOT // ALEXA",tagline:"Brain Blast & Smart Bot Amazon Alexa AI Voice Skill Console (VPS)",icon:iE,colors:["#4df3ea","#1696a1"],loc:5195,hours:38,isOriginal:!0,stack:["Alexa Skill","Groq/Mistral","VPS"]},{id:"orig-swarmconnect-orig",slug:"swarmconnect-orig",cat:"ai",name:"SWARMCONNECT ORIGINAL",tagline:"Original Next.js Multi-Provider AI Router & Memory Gateway (VPS)",icon:w_,colors:["#4deef3","#168aa1"],loc:6530,hours:48,isOriginal:!0,stack:["Next.js","Router","VPS"]},{id:"orig-swarmagents-orig",slug:"swarmagents-orig",cat:"ai",name:"SWARMAGENTS ORIGINAL",tagline:"Original Next.js SwarmAgents Interface & Library (Monolith)",icon:Bx,colors:["#4ddff3","#167da1"],loc:192843,hours:1428,isOriginal:!0,stack:["Next.js","Docker","192k LOC"]},{id:"orig-hercules",slug:"hercules",cat:"ai",name:"HERCULES",tagline:"Autonomous AI Agent Swarm Game Dev Studio (Monolith History)",icon:Hx,colors:["#4dd0f3","#1671a1"],loc:21487,hours:159,isOriginal:!0,stack:["R3F","Agent Swarm","Studio"]},{id:"orig-adaptivelearn",slug:"adaptivelearn",cat:"ai",name:"ADAPTIVELEARN",tagline:"Adaptive AI Curriculum & Mastery Platform (Monolith History)",icon:zb,colors:["#4dc1f3","#1664a1"],loc:30069,hours:223,isOriginal:!0,stack:["Curriculum","Mastery","VPS"]},{id:"orig-anxiety",slug:"anxiety",cat:"ai",name:"ANXIETY RELIEF",tagline:"Context-Aware Grounding & Micro-Challenge Companion (Monolith History)",icon:kb,colors:["#4db2f3","#1658a1"],loc:5924,hours:44,isOriginal:!0,stack:["Grounding","Companion","VPS"]},{id:"orig-roadmap",slug:"roadmap",cat:"ai",name:"TIMELINE // ROADMAP",tagline:"AI Cognitive Timeline, Mood & Goal Analyzer (Monolith History)",icon:$b,colors:["#4da3f3","#164ba1"],loc:11861,hours:88,isOriginal:!0,stack:["Next.js","Timeline","AI"]},{id:"orig-whatisbest",slug:"whatisbest",cat:"ai",name:"WHATISBEST",tagline:"AI Comparison & Decision Matrix (Monolith History)",icon:AE,colors:["#4d95f3","#163fa1"],loc:4048,hours:30,isOriginal:!0,stack:["Decision","Matrix","AI"]},{id:"orig-aria",slug:"aria",cat:"ai",name:"ARIA",tagline:"AI Assistant & Interactive Interface (Monolith History)",icon:HE,colors:["#4d86f3","#1633a1"],loc:3226,hours:24,isOriginal:!0,stack:["Assistant","Chat","AI"]},{id:"orig-aicoach",slug:"aicoach",cat:"ai",name:"AICOACH",tagline:"Personal & Performance AI Coach (Monolith History)",icon:Ab,colors:["#4d77f3","#1626a1"],loc:2094,hours:16,isOriginal:!0,stack:["Coaching","Tracking","AI"]},{id:"orig-spider-connect",slug:"spider-connect",cat:"ai",name:"SPIDER CONNECT",tagline:"Agent & Device Mesh Interface (Mac Original)",icon:UE,colors:["#4d68f3","#161aa1"],loc:2279,hours:17,isOriginal:!0,stack:["Device Mesh","Agents","Web"]},{id:"orig-clipper",slug:"clipper",cat:"ai",name:"VIDEO CLIPPER",tagline:"AI Highlight Timestamp & Clip Finder (Monolith History)",icon:RE,colors:["#4d59f3","#1e16a1"],loc:3180,hours:24,isOriginal:!0,stack:["Timestamps","Video","VPS"]},{id:"orig-loop",slug:"loop",cat:"ai",name:"THE LOOP",tagline:"Infinite 3D Virality Matrix & Discovery Engine (Monolith History)",icon:Vb,colors:["#504df3","#2a16a1"],loc:4679,hours:35,isOriginal:!0,stack:["Next.js","Virality","3D"]},{id:"orig-notes",slug:"notes",cat:"originals",name:"NOTES VAULT",tagline:"Multi-Workspace Notes & File Vault (Click all 4 corners to unlock)",icon:fE,colors:["#5e4df3","#3716a1"],loc:1580,hours:12,isOriginal:!0,stack:["Vault","Next.js","VPS"]},{id:"orig-allinone",slug:"allinone",cat:"originals",name:"ALLINONE // DRIFT AI",tagline:"Unified Nutrition, Habits, Goals & AI Life Planner (VPS)",icon:Wb,colors:["#6d4df3","#4316a1"],loc:12718,hours:94,isOriginal:!0,stack:["Next.js","Drift AI","VPS"]},{id:"orig-guinea",slug:"guinea",cat:"originals",name:"PIGGY CAM // GUINEA",tagline:"Live Guinea Pig Activity Monitor, Cage Light & Audio Portal (VPS)",icon:jx,colors:["#7c4df3","#5016a1"],loc:1829,hours:14,isOriginal:!0,stack:["Live Cam","Audio","VPS"]},{id:"orig-mynow-orig",slug:"mynow-orig",cat:"originals",name:"MYNOW ORIGINAL",tagline:"Multimango Continuous Tally Board & Ribbon Chart (Monolith)",icon:tp,colors:["#8b4df3","#5c16a1"],loc:2161,hours:16,isOriginal:!0,stack:["Next.js","TallyBoard","VPS"]},{id:"orig-monk",slug:"monk",cat:"originals",name:"MONK STREAM",tagline:"Meditative Thought Stream & Zen AI Sanctuary (Monolith History)",icon:Ub,colors:["#9a4df3","#6916a1"],loc:155,hours:2,isOriginal:!0,stack:["Zen","Stream","VPS"]},{id:"orig-goals",slug:"goals",cat:"originals",name:"JUSTGOALS",tagline:"Goal Trees, Habits & Gamified Planning (Monolith History)",icon:XE,colors:["#a94df3","#7516a1"],loc:52629,hours:390,isOriginal:!0,stack:["Goal Trees","Habits","52k LOC"]},{id:"orig-fade",slug:"fade",cat:"originals",name:"FADE // MYNOW V1",tagline:"Early MyNow Workspace & Ambient UI (Monolith History)",icon:oE,colors:["#b74df3","#8116a1"],loc:7651,hours:57,isOriginal:!0,stack:["Ambient","MyNow V1","React"]},{id:"orig-bucket",slug:"bucket",cat:"originals",name:"BUCKET",tagline:"Bucket List & Idea Capture Board (Monolith History)",icon:Qb,colors:["#c64df3","#8e16a1"],loc:706,hours:5,isOriginal:!0,stack:["Buckets","Capture","React"]},{id:"orig-cal",slug:"cal",cat:"originals",name:"CALENDAR // CAL",tagline:"Time-Blocking & Schedule Workspace (Monolith History)",icon:XM,colors:["#d54df3","#9a16a1"],loc:28195,hours:209,isOriginal:!0,stack:["Timeblock","Chat AI","28k LOC"]},{id:"orig-curaitor",slug:"curaitor",cat:"originals",name:"CURAITOR",tagline:"AI Curation & Discovery Engine (Mac Original)",icon:Xx,colors:["#e44df3","#a1169b"],loc:254,hours:2,isOriginal:!0,stack:["Curation","Discovery","AI"]},{id:"orig-turbotoolbox",slug:"turbotoolbox",cat:"originals",name:"TURBOTOOLBOX",tagline:"Developer & Creator Utility Suite (Mac Original)",icon:r2,colors:["#f34df3","#a1168f"],loc:399,hours:3,isOriginal:!0,stack:["Utilities","Creator","Suite"]},{id:"orig-myainow",slug:"myainow",cat:"originals",name:"MYAINOW",tagline:"AI Workflow & Instant Workspace (Mac Original)",icon:Zp,colors:["#f34de5","#a11682"],loc:2676,hours:20,isOriginal:!0,stack:["Instant AI","Workspace","Web"]},{id:"orig-mynow-extension",slug:"mynow-extension",cat:"originals",name:"RIPE / MYNOW EXT",tagline:"Interactive Browser Extension Popup Demo (Monolith History)",icon:_E,colors:["#f34dd6","#a11676"],loc:2018,hours:15,isOriginal:!0,stack:["Extension","Popup","Browser"]},{id:"orig-ourai",slug:"ourai",cat:"originals",name:"OURAI",tagline:"Collaborative AI Hub (Mac Original)",icon:$E,colors:["#f34dc7","#a1166a"],loc:3015,hours:22,isOriginal:!0,stack:["Collab AI","Hub","Web"]},{id:"orig-smartworkai",slug:"smartworkai",cat:"originals",name:"SMARTWORKAI",tagline:"AI Productivity & Automation (Mac Original)",icon:kM,colors:["#f34db8","#a1165d"],loc:2995,hours:22,isOriginal:!0,stack:["Automation","Productivity","AI"]},{id:"orig-earnwithai",slug:"earnwithai",cat:"originals",name:"EARNWITHAI",tagline:"AI Opportunity & Monetization Lab (Mac Original)",icon:gb,colors:["#f34daa","#a11651"],loc:561,hours:4,isOriginal:!0,stack:["Monetize","Prompts","Web"]},{id:"orig-sugar",slug:"sugar",cat:"originals",name:"SUGAR",tagline:"Lightweight Web Companion App (Monolith History)",icon:pb,colors:["#f34d9b","#a11644"],loc:9442,hours:70,isOriginal:!0,stack:["Companion","Minimal","Web"]},{id:"orig-info",slug:"info",cat:"originals",name:"YAEGER.INFO ARCHIVE",tagline:"Original Portfolio & Systems Hub (Monolith apps/info)",icon:Rb,colors:["#f34d8c","#a11638"],loc:4775,hours:35,isOriginal:!0,stack:["Portfolio","Book CTA","Vite"]},{id:"orig-dashboard",slug:"dashboard",cat:"originals",name:"MANIFEST DASHBOARD",tagline:"Original Manifest & Operations Dashboard (Monolith info/dashboard)",icon:QM,colors:["#f34d7d","#a1162b"],loc:1194,hours:9,isOriginal:!0,stack:["Manifest","Ops","Dashboard"]}],zC=new Intl.NumberFormat("en",{notation:"compact",maximumFractionDigits:1}),ao=new Intl.NumberFormat("en-US"),Gu={loc:{label:"Lines of code",toggle:"Lines of code",unit:"lines of code",format:o=>o>=1e4?zC.format(o):ao.format(o)},clicks:{label:"Live & local clicks",toggle:"Clicks",unit:"launches",format:o=>ao.format(o)},hours:{label:"Est. dev time",toggle:"Dev time",unit:"est. build hours",format:o=>`${ao.format(o)}h`}},BC=o=>ao.format(o),FC=o=>ao.format(o),HC=o=>`${ao.format(o)}h`,kC=300,GC=23;function VC(o,e){const i=Math.max(1,o.length),s=yt.useRef({shares:new Array(i).fill(1/i),hover:new Array(i).fill(0),vel:new Array(i).fill(0),flash:new Array(i).fill(0)}),l=yt.useRef({shares:o,hover:e}),f=yt.useRef(null),d=yt.useRef(0);if(s.current.shares.length!==o.length){const _=o.length;s.current={shares:new Array(_).fill(_>0?1/_:0),hover:new Array(_).fill(0),vel:new Array(_).fill(0),flash:new Array(_).fill(0)}}const[h,p]=yt.useState(()=>({shares:[...s.current.shares],hover:[...s.current.hover],flash:[...s.current.flash]})),g=yt.useCallback(_=>{const M=s.current,b=l.current;let T=(_-d.current)/1e3;d.current=_,T>0||(T=1/60),T=Math.min(T,1/30);let y=!1;const S=1-Math.exp(-T*8),U=2,O=T/U;for(let E=0;E<M.shares.length;E++){const V=b.shares[E]??0,F=V-M.shares[E];Math.abs(F)>2e-5?(M.shares[E]+=F*S,y=!0):M.shares[E]=V;const P=E===b.hover?1:0;for(let k=0;k<U;k++){const w=kC*(P-M.hover[E])-GC*M.vel[E];M.vel[E]+=w*O,M.hover[E]+=M.vel[E]*O}Math.abs(P-M.hover[E])>8e-4||Math.abs(M.vel[E])>.01?y=!0:(M.hover[E]=P,M.vel[E]=0),M.flash[E]>0&&(M.flash[E]=Math.max(0,M.flash[E]-T*2.4),y=!0)}p({shares:[...M.shares],hover:[...M.hover],flash:[...M.flash]}),f.current=y?requestAnimationFrame(g):null},[]),v=yt.useCallback(()=>{f.current==null&&(d.current=performance.now(),f.current=requestAnimationFrame(g))},[g]);yt.useEffect(()=>{l.current={shares:o,hover:e},v()},[o,e,v]),yt.useEffect(()=>()=>{f.current!=null&&cancelAnimationFrame(f.current),f.current=null},[]);const m=yt.useCallback(_=>{_>=0&&_<s.current.flash.length&&(s.current.flash[_]=1,v())},[v]);return{anim:h,pulse:m}}const Xp=720,Ue=Xp/2,pl=132,ml=252,xl=46,jC=8,Lx=Math.PI*2,yl=o=>o.reduce((e,i)=>e+i,0),gl=o=>Math.min(1,Math.max(0,o)),Kr=(o,e)=>[Ue+o*Math.cos(e),Ue+o*Math.sin(e)];function Ox(o,e,i,s,l,f){const h=Math.max(.004,e-o)*.44,p=i+f,g=Math.max(p+6,s-f),v=Math.min(h,(l/2+f)/p),m=Math.min(h,(l/2+f)/g),_=o+m;let M=e-m;const b=o+v;let T=e-v;M-_<.002&&(M=_+.002),T-b<.002&&(T=b+.002);const[y,S]=Kr(g,_),[U,O]=Kr(g,M),[E,V]=Kr(p,T),[F,P]=Kr(p,b),k=M-_>Math.PI?1:0,w=T-b>Math.PI?1:0;return`M${y} ${S}A${g} ${g} 0 ${k} 1 ${U} ${O}L${E} ${V}A${p} ${p} 0 ${w} 0 ${F} ${P}Z`}function XC(o,e,i){const[s,l]=Kr(i,o),[f,d]=Kr(i,e);return`M${s} ${l}A${i} ${i} 0 ${e-o>Math.PI?1:0} 1 ${f} ${d}`}function qC(o,e,i,s){const l=o.length;if(l===0)return[];const f=-Math.PI/2,d=e.map(T=>Math.max(0,T)),h=Math.max(1e-6,yl(o)),p=[];let g=f;o.forEach(T=>{const y=T/h*Lx;p.push(g+y/2),g+=y});const v=o.map((T,y)=>{const S=l>16?Math.max(.6,Math.min(2.6,.042/Math.max(.003,T))):.55;return T*(1+S*d[y])}),m=Math.max(1e-6,yl(v)),_=[];g=f,v.forEach(T=>{const y=T/m*Lx;_.push({a0:g,a1:g+y}),g+=y});const M=yl(d),b=d.reduce((T,y,S)=>T+y*(p[S]-(_[S].a0+_[S].a1)/2),0)/Math.max(1,M);return _.map((T,y)=>{const S=T.a0+b,U=T.a1+b;return{a0:S,a1:U,mid:(S+U)/2,span:U-S,r0:i-jC*d[y],r1:s+xl*e[y],h:e[y]}})}function WC({apps:o,values:e,metric:i,hoveredId:s,onHover:l,onSelect:f,pulse:d}){const h=o.length,p=Gu[i],g=yt.useMemo(()=>yl(e),[e]),v=yt.useRef(null),m=h>18,_=m?Math.max(1.8,5.5-(h-18)*.08):6,M=m?Math.max(2.6,9.5-(h-18)*.14):10,b=Math.min(.035,.36/Math.max(1,h)),T=yt.useMemo(()=>{if(h===0)return[];if(g<=0)return new Array(h).fill(1/h);const B=e.map(Y=>Math.max(Y/g,b)),et=yl(B);return B.map(Y=>Y/et)},[e,g,h,b]),y=s?o.findIndex(B=>B.id===s):-1,{anim:S,pulse:U}=VC(T,y);yt.useEffect(()=>{if(!d)return;const B=o.findIndex(et=>et.id===d.id);B>=0&&U(B)},[d,o,U]);const O=qC(S.shares,S.hover,pl,ml),E=S.hover.length>0?gl(Math.max(...S.hover)):0,V=O.map((B,et)=>et).sort((B,et)=>O[B].h-O[et].h),F=y>=0?o[y]:null,P=F==null?void 0:F.icon,k=F?F.colors[0]:"#22d3ee",w=F&&y>=0&&g>0?(e[y]/g*100).toFixed(1):"0.0",N=F?F.name.length>18?16:F.name.length>13?20:25:25;return R.jsxs("div",{className:"relative aspect-square w-full",children:[R.jsx("div",{className:"pointer-events-none absolute inset-[10%] rounded-full blur-3xl transition-[background-color,opacity] duration-500",style:{backgroundColor:k,opacity:F?.36:.14}}),R.jsxs("svg",{viewBox:`0 0 ${Xp} ${Xp}`,className:"relative h-full w-full select-none overflow-visible",role:"group","aria-label":`Interactive circular wheel selector for ${h} apps. Slice size reflects ${p.label}.`,onPointerLeave:()=>{l(null),v.current=null},children:[R.jsxs("defs",{children:[o.map(B=>R.jsxs("radialGradient",{id:`wheel-grad-${B.id}`,gradientUnits:"userSpaceOnUse",cx:Ue,cy:Ue,r:ml+xl,children:[R.jsx("stop",{offset:pl/(ml+xl)-.04,stopColor:B.colors[1]}),R.jsx("stop",{offset:1,stopColor:B.colors[0]})]},B.id)),R.jsxs("radialGradient",{id:"wheel-hole-grad",cx:"50%",cy:"40%",r:"70%",children:[R.jsx("stop",{offset:"0%",stopColor:"#121b33"}),R.jsx("stop",{offset:"100%",stopColor:"#070a16"})]})]}),R.jsx("circle",{cx:Ue,cy:Ue,r:ml+xl+28,fill:"none",stroke:"rgba(255,255,255,0.08)",strokeWidth:1}),R.jsx("circle",{cx:Ue,cy:Ue,r:ml+xl+42,fill:"none",stroke:"rgba(255,255,255,0.14)",strokeWidth:2,strokeDasharray:"1 14",strokeLinecap:"round",className:"animate-spin-slow motion-reduce:animate-none",style:{transformOrigin:"50% 50%",transformBox:"fill-box"}}),R.jsx("circle",{cx:Ue,cy:Ue,r:pl-12,fill:"url(#wheel-hole-grad)"}),R.jsx("circle",{cx:Ue,cy:Ue,r:pl-12,fill:"none",stroke:"rgba(255,255,255,0.12)",strokeWidth:1.5}),R.jsx("circle",{cx:Ue,cy:Ue,r:pl-26,fill:"none",stroke:"rgba(255,255,255,0.05)",strokeWidth:1,strokeDasharray:"2 6"}),V.map(B=>{const et=o[B],Y=O[B];if(!et||!Y)return null;const H=Math.max(0,Y.h),st=et.icon,G=Ox(Y.a0,Y.a1,Y.r0,Y.r1,_,M/2),at=`url(#wheel-grad-${et.id})`,J=1-.56*E*(1-gl(H)),xt=(Y.r0+Y.r1)/2,[Mt,Ft]=Kr(xt,Y.mid),te=Y.span*xt,ge=te>88,L=te>12||H>.16,mt=(m?Math.min(22,Math.max(9,te*.48)):24)+11*H,ft=S.flash[B]??0;return R.jsxs("g",{pointerEvents:"none",style:{opacity:J,filter:H>.02?`drop-shadow(0 6px ${22*gl(H)}px ${et.colors[0]}bb)`:void 0},children:[R.jsx("path",{d:G,fill:at,stroke:at,strokeWidth:M,strokeLinejoin:"round"}),R.jsx("path",{d:G,fill:"none",stroke:"rgba(255,255,255,0.22)",strokeWidth:1,opacity:.55}),ft>.01&&R.jsx("path",{d:G,fill:"#fff",stroke:"#fff",strokeWidth:M,strokeLinejoin:"round",opacity:ft*.65}),H>.02&&R.jsx("path",{d:XC(Y.a0+.005,Y.a1-.005,Y.r1+14+2*gl(H)),fill:"none",stroke:et.colors[0],strokeWidth:3.5,strokeLinecap:"round",opacity:gl(H)}),L&&R.jsxs("g",{transform:`translate(${Mt} ${Ft})`,children:[R.jsx(st,{x:-mt/2,y:ge?-mt/2-9:-mt/2,width:mt,height:mt,color:"#fff",strokeWidth:2}),ge&&R.jsx("text",{y:mt/2+9+4*H,textAnchor:"middle",fill:"#fff",stroke:"rgba(0,0,0,0.34)",strokeWidth:3,paintOrder:"stroke",fontSize:12.5+3*H,fontWeight:700,letterSpacing:"0.01em",children:et.name.length>14?`${et.name.slice(0,12)}…`:et.name})]})]},et.id)}),R.jsx("g",{className:"animate-fade-up",pointerEvents:"none",children:F&&P?R.jsxs(R.Fragment,{children:[R.jsx(P,{x:Ue-15,y:Ue-78,width:30,height:30,color:F.colors[0],strokeWidth:2}),R.jsx("text",{x:Ue,y:Ue-24,textAnchor:"middle",fill:"#fff",fontSize:N,fontWeight:800,letterSpacing:"-0.01em",children:F.name}),R.jsx("text",{x:Ue,y:Ue+20,textAnchor:"middle",fill:F.colors[0],fontSize:38,fontWeight:800,style:{fontVariantNumeric:"tabular-nums"},children:p.format(e[y]??0)}),R.jsx("text",{x:Ue,y:Ue+43,textAnchor:"middle",fill:"#94a3b8",fontSize:10.5,fontWeight:600,letterSpacing:"0.14em",children:p.unit.toUpperCase()}),R.jsxs("text",{x:Ue,y:Ue+68,textAnchor:"middle",fill:"#cbd5e1",fontSize:12.5,fontWeight:500,children:[w,"% · Click to launch"]})]}):R.jsxs(R.Fragment,{children:[R.jsxs("text",{x:Ue,y:Ue-50,textAnchor:"middle",fill:"#22d3ee",fontSize:11,fontWeight:700,letterSpacing:"0.22em",children:[h," LIVE APPS"]}),R.jsx("text",{x:Ue,y:Ue+10,textAnchor:"middle",fill:"#fff",fontSize:46,fontWeight:800,letterSpacing:"-0.02em",style:{fontVariantNumeric:"tabular-nums"},children:p.format(g)}),R.jsxs("text",{x:Ue,y:Ue+35,textAnchor:"middle",fill:"#94a3b8",fontSize:10.5,fontWeight:600,letterSpacing:"0.14em",children:["TOTAL ",p.unit.toUpperCase()]}),R.jsx("text",{x:Ue,y:Ue+68,textAnchor:"middle",fill:"#64748b",fontSize:12,fontWeight:500,children:"Hover a slice to expand"})]})},F?F.id:`idle-${i}-${h}`),O.map((B,et)=>{const Y=o[et];return Y?R.jsx("path",{d:Ox(B.a0,B.a1,B.r0-6,B.r1+14,0,0),fill:"transparent",tabIndex:0,role:"button","aria-label":`${Y.name}, ${p.format(e[et]??0)} ${p.unit}. Press Enter to launch.`,className:"cursor-pointer outline-none",onPointerEnter:H=>{H.pointerType!=="touch"&&l(Y.id)},onFocus:()=>l(Y.id),onBlur:()=>l(null),onClick:H=>{if(H.nativeEvent instanceof PointerEvent&&H.nativeEvent.pointerType==="touch"&&v.current!==Y.id){v.current=Y.id,l(Y.id);return}v.current=Y.id,f(Y.id)},onKeyDown:H=>{(H.key==="Enter"||H.key===" ")&&(H.preventDefault(),f(Y.id))}},`hit-${Y.id}`):null})]})]})}function YC({app:o,onDone:e}){const[i,s]=yt.useState(!1),l=yt.useRef(e);return yt.useEffect(()=>{l.current=e},[e]),yt.useEffect(()=>{s(!1);const f=window.setTimeout(()=>s(!0),850),d=window.setTimeout(()=>l.current(),2500);return()=>{window.clearTimeout(f),window.clearTimeout(d)}},[o.id]),R.jsx("div",{role:"status","aria-live":"polite",className:"animate-toast-in fixed inset-x-0 bottom-6 z-50 mx-auto w-[min(92vw,23rem)] pointer-events-none",children:R.jsxs("div",{className:"relative overflow-hidden rounded-2xl border border-white/15 bg-slate-900/90 p-3.5 shadow-2xl shadow-black/60 backdrop-blur-xl",children:[R.jsxs("div",{className:"flex items-center gap-3",children:[R.jsx("div",{className:"flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",style:{backgroundImage:`linear-gradient(135deg, ${o.colors[0]}, ${o.colors[1]})`},children:i?R.jsx(Fx,{className:"h-5 w-5 text-white",strokeWidth:3}):R.jsx(o.icon,{className:"h-5 w-5 text-white"})}),R.jsxs("div",{className:"min-w-0 flex-1",children:[R.jsx("p",{className:"truncate text-sm font-semibold text-white",children:i?`${o.name} expanded`:`Launching ${o.name}…`}),R.jsx("p",{className:"truncate text-xs text-slate-400",children:i?"Click logged to history + VPS funnel":o.tagline})]})]}),R.jsx("div",{className:"absolute inset-x-0 bottom-0 h-0.5 bg-white/5",children:R.jsx("div",{className:"animate-progress h-full",style:{backgroundImage:`linear-gradient(90deg, ${o.colors[1]}, ${o.colors[0]})`}})})]})})}const Ix=["loc","clicks","hours"];function ZC({value:o,onChange:e}){const i=Ix.indexOf(o);return R.jsxs("div",{role:"radiogroup","aria-label":"Size slices by",className:"relative grid w-full max-w-md grid-cols-3 rounded-2xl border border-white/10 bg-white/5 p-1 backdrop-blur-xl sm:w-auto sm:min-w-[20rem]",children:[R.jsx("div",{className:"pointer-events-none absolute inset-y-1 left-1 w-[calc((100%-0.5rem)/3)] rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-600 shadow-lg shadow-cyan-950/50 transition-transform duration-300 ease-[cubic-bezier(0.3,1.2,0.4,1)]",style:{transform:`translateX(${i*100}%)`}}),Ix.map(s=>R.jsx("button",{type:"button",role:"radio","aria-checked":o===s,onClick:()=>e(s),className:`relative z-10 cursor-pointer rounded-xl px-2.5 py-1.5 text-xs sm:text-sm font-semibold transition-colors outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${o===s?"text-white":"text-slate-400 hover:text-slate-200"}`,children:Gu[s].toggle},s))]})}function KC({apps:o,values:e,clicks:i,metric:s,hoveredId:l,activeId:f,onHover:d,onSelect:h,onReset:p,hasExtraClicks:g}){const v=Gu[s],m=e.reduce((y,S)=>y+S,0),_=Math.max(1,...e),M=o.find(y=>y.id===f)??o[0]??null,b=o.map((y,S)=>({app:y,value:e[S]??0})).sort((y,S)=>S.value-y.value),T=M?[{key:"loc",label:"Lines",icon:db,value:BC(M.loc)},{key:"clicks",label:"Clicks",icon:A_,value:FC(i[M.id]??0)},{key:"hours",label:"Est. dev",icon:ub,value:HC(M.hours)}]:[];return R.jsxs("aside",{className:"flex flex-col gap-4",children:[R.jsx("div",{className:"relative min-h-[268px] overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-4 sm:p-5 shadow-2xl shadow-black/30 backdrop-blur-xl",children:M?R.jsxs("div",{className:"animate-fade-up flex h-full flex-col",children:[R.jsx("div",{className:"pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full opacity-30 blur-3xl",style:{backgroundColor:M.colors[0]}}),R.jsxs("div",{className:"relative flex items-center gap-3.5",children:[R.jsx("div",{className:"flex h-12 w-12 shrink-0 items-center justify-center rounded-xl shadow-lg",style:{backgroundImage:`linear-gradient(135deg, ${M.colors[0]}, ${M.colors[1]})`,boxShadow:`0 10px 26px -8px ${M.colors[0]}88`},children:R.jsx(M.icon,{className:"h-6 w-6 text-white",strokeWidth:2})}),R.jsxs("div",{className:"min-w-0 flex-1",children:[R.jsx("h2",{className:"truncate text-lg font-bold tracking-tight text-white",children:M.name}),R.jsx("p",{className:"line-clamp-2 text-xs text-slate-400",children:M.tagline})]})]}),R.jsx("div",{className:"relative mt-4 grid grid-cols-3 gap-2",children:T.map(y=>{const S=y.key===s;return R.jsxs("div",{className:`rounded-xl border px-2.5 py-2 transition-colors ${S?"border-white/25 bg-white/10":"border-white/5 bg-black/20"}`,children:[R.jsxs("div",{className:"flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400",children:[R.jsx(y.icon,{className:"h-3 w-3"}),y.label]}),R.jsx("div",{className:"mt-0.5 text-sm sm:text-base font-bold tabular-nums text-white",children:y.value})]},y.key)})}),R.jsxs("div",{className:"relative mt-3 flex flex-wrap items-center gap-1.5",children:[M.stack.map(y=>R.jsx("span",{className:"rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] font-medium text-slate-300",children:y},y)),R.jsx("span",{className:"ml-auto rounded-full bg-slate-900/90 px-2 py-0.5 font-mono text-[10px] uppercase text-cyan-300",children:M.cat})]}),R.jsxs("div",{className:"relative mt-4 flex items-center gap-2",children:[R.jsxs("button",{type:"button",onClick:()=>h(M.id),className:"flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98]",style:{backgroundImage:`linear-gradient(135deg, ${M.colors[0]}, ${M.colors[1]})`,boxShadow:`0 10px 26px -10px ${M.colors[0]}`},children:[R.jsx(SE,{className:"h-4 w-4"}),"Launch ",M.name]}),M.slug&&R.jsxs("a",{href:`/apps/${M.slug}/`,target:"_blank",rel:"noopener noreferrer",onClick:()=>h(M.id),className:"inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-xs font-mono text-slate-200 hover:bg-white/15 transition shrink-0",title:"Open full standalone app in new tab",children:["TAB ",R.jsx(kx,{className:"h-3.5 w-3.5"})]})]})]},M.id):R.jsxs("div",{className:"flex h-full min-h-[220px] flex-col items-center justify-center gap-3 text-center",children:[R.jsx("div",{className:"flex h-12 w-12 items-center justify-center rounded-2xl border border-dashed border-white/20 text-slate-500",children:R.jsx(A_,{className:"h-6 w-6"})}),R.jsxs("div",{children:[R.jsx("p",{className:"font-semibold text-slate-200",children:"Pick an app"}),R.jsx("p",{className:"mt-1 max-w-[16rem] text-xs text-slate-500",children:"Hover any slice of the wheel to expand and preview. Click to launch."})]})]})}),R.jsxs("div",{className:"rounded-2xl border border-white/10 bg-white/[0.04] p-3 backdrop-blur-xl",children:[R.jsxs("div",{className:"flex items-center justify-between px-2.5 pb-2 pt-0.5",children:[R.jsxs("h3",{className:"text-[11px] font-semibold uppercase tracking-wider text-slate-400",children:[o.length," Apps Ranked by ",v.label.toLowerCase()]}),s==="clicks"&&g&&R.jsxs("button",{type:"button",onClick:p,className:"flex cursor-pointer items-center gap-1 text-[11px] text-slate-500 transition-colors hover:text-slate-200",title:"Reset local session clicks",children:[R.jsx(Yp,{className:"h-3 w-3"})," Reset"]})]}),R.jsx("ul",{className:"flex max-h-[340px] flex-col overflow-y-auto pr-1",children:b.map(({app:y,value:S})=>{const U=l===y.id,O=m>0?(S/m*100).toFixed(1):"0.0";return R.jsx("li",{children:R.jsxs("button",{type:"button",onPointerEnter:()=>d(y.id),onPointerLeave:()=>d(null),onFocus:()=>d(y.id),onBlur:()=>d(null),onClick:()=>h(y.id),className:`group flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-2.5 py-2 text-left outline-none transition-colors ${U?"bg-white/10":"hover:bg-white/5"}`,children:[R.jsx("span",{className:"flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-transform group-hover:scale-110",style:{backgroundImage:`linear-gradient(135deg, ${y.colors[0]}, ${y.colors[1]})`},children:R.jsx(y.icon,{className:"h-3.5 w-3.5 text-white",strokeWidth:2.2})}),R.jsxs("span",{className:"min-w-0 flex-1",children:[R.jsxs("span",{className:"flex items-baseline justify-between gap-2",children:[R.jsx("span",{className:"truncate text-xs sm:text-sm font-semibold text-slate-100",children:y.name}),R.jsxs("span",{className:"shrink-0 text-[11px] tabular-nums text-slate-400",children:[v.format(S),R.jsxs("span",{className:"ml-1.5 text-slate-500",children:[O,"%"]})]})]}),R.jsx("span",{className:"mt-1 block h-1 overflow-hidden rounded-full bg-white/5",children:R.jsx("span",{className:"block h-full rounded-full transition-[width] duration-500 ease-out",style:{width:`${m>0?Math.max(2,S/_*100):100}%`,backgroundImage:`linear-gradient(90deg, ${y.colors[1]}, ${y.colors[0]})`}})})]})]})},y.id)})})]})]})}const Px="yaeger:wheel-clicks:v1";function QC(){const[o,e]=yt.useState(()=>{try{const l=localStorage.getItem(Px);return l?JSON.parse(l):{}}catch{return{}}});yt.useEffect(()=>{try{localStorage.setItem(Px,JSON.stringify(o))}catch{}},[o]);const i=yt.useCallback(l=>{e(f=>({...f,[l]:(f[l]??0)+1}))},[]),s=yt.useCallback(()=>e({}),[]);return{extra:o,record:i,reset:s}}function JC({visibleIds:o,onLaunchApp:e}){var Y;const[i,s]=yt.useState(!0),[l,f]=yt.useState("loc"),[d,h]=yt.useState(null),[p,g]=yt.useState(((Y=to[0])==null?void 0:Y.id)??null),[v,m]=yt.useState(null),[_,M]=yt.useState(null),[b,T]=yt.useState({}),{extra:y,record:S,reset:U}=QC();yt.useEffect(()=>{x2().then(H=>{H!=null&&H.byApp&&T(H.byApp)})},[]);const O=o.join(","),E=yt.useMemo(()=>{const H=new Set(O?O.split(","):[]),st=to.filter(G=>H.has(G.id));return st.length>0?st:to},[O]),V=yt.useMemo(()=>{const H={};for(const st of to){const G=(b[st.id]??0)+(st.slug?b[st.slug]??0:0);H[st.id]=G+(y[st.id]??0)}return H},[b,y]),F=yt.useMemo(()=>E.map(H=>l==="loc"?H.loc:l==="hours"?H.hours:V[H.id]??0),[E,l,V]),P=yt.useCallback(H=>{h(H),H&&g(H)},[]),k=yt.useCallback(H=>{const st=to.find(G=>G.id===H);if(S(H),st){const G=st.slug||st.id;y2(G,"wheel"),T(at=>({...at,[H]:(at[H]??0)+1}))}g(H),m(G=>({id:H,n:((G==null?void 0:G.n)??0)+1})),M(G=>({id:H,n:((G==null?void 0:G.n)??0)+1})),e(H)},[S,e]),w=yt.useCallback(()=>m(null),[]),N=d??p,B=v?to.find(H=>H.id===v.id):null,et=Object.values(y).some(H=>H>0);return R.jsxs("section",{className:"relative mb-6 overflow-hidden rounded-3xl border border-slate-800/90 bg-slate-950/75 p-4 sm:p-6 shadow-[0_0_50px_rgba(0,229,255,0.06)] backdrop-blur-xl",children:[R.jsx("div",{className:"pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-cyan-500/10 blur-[100px]"}),R.jsx("div",{className:"pointer-events-none absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-fuchsia-500/10 blur-[100px]"}),R.jsxs("div",{className:"relative flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",children:[R.jsxs("div",{className:"flex items-center gap-3",children:[R.jsx("div",{className:"flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-indigo-600 shadow-lg shadow-cyan-950/60",children:R.jsx($M,{className:"h-5 w-5 text-white",strokeWidth:2.2})}),R.jsxs("div",{children:[R.jsxs("h2",{className:"font-display text-sm sm:text-base font-bold tracking-wider text-white",children:["WHEEL APP SELECTOR (",E.length,")"]}),R.jsxs("p",{className:"text-xs text-slate-400",children:["Slices sized by"," ",R.jsx("span",{className:"font-semibold text-slate-200",children:Gu[l].label.toLowerCase()})," ","· Hover to expand, click to launch"]})]})]}),R.jsxs("div",{className:"flex flex-wrap items-center gap-2.5",children:[i&&R.jsx(ZC,{value:l,onChange:f}),R.jsx("button",{type:"button",onClick:()=>s(H=>!H),className:"inline-flex items-center gap-1 rounded-xl border border-slate-700/80 bg-slate-900/90 px-3 py-2 font-mono text-[11px] text-slate-300 hover:border-cyan-400/60 hover:text-white cursor-pointer transition",children:i?R.jsxs(R.Fragment,{children:[R.jsx(ab,{className:"w-3.5 h-3.5"})," HIDE WHEEL"]}):R.jsxs(R.Fragment,{children:[R.jsx(nb,{className:"w-3.5 h-3.5"})," SHOW WHEEL (",E.length,")"]})})]})]}),i&&R.jsxs("div",{className:"relative mt-5 grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_380px] xl:gap-10",children:[R.jsxs("div",{className:"flex flex-col items-center",children:[R.jsx("div",{className:"w-[min(100%,640px,max(300px,calc(100vh-14rem)))]",children:R.jsx(WC,{apps:E,values:F,metric:l,hoveredId:d,onHover:P,onSelect:k,pulse:_})}),R.jsx("p",{className:"mt-2 text-center text-[11px] font-mono text-slate-500",children:"Hover slice to expand · Tap once on touch to inspect, twice to launch · Switch metric above"})]}),R.jsx(KC,{apps:E,values:F,clicks:V,metric:l,hoveredId:d,activeId:N,onHover:P,onSelect:k,onReset:U,hasExtraClicks:et})]}),B&&v&&R.jsx(YC,{app:B,onDone:w},`${B.id}-${v.n}`)]})}function $C(){const[o,e]=yt.useState(null),[i,s]=yt.useState("all"),[l,f]=yt.useState(""),[d,h]=yt.useState(null),[p,g]=yt.useState(""),[v,m]=yt.useState(null),[_,M]=yt.useState(!1);yt.useEffect(()=>{c2().then(e).catch(()=>{});const U=new URLSearchParams(window.location.search),O=U.get("app"),E=U.get("utm_source")||(document.referrer?"referral":"direct"),V=U.get("utm_campaign")||"";if(fetch(`${vn}/track-visit`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({utm_source:E,utm_campaign:V,app:O||"arena"})}).catch(()=>{}),O){const F=O.trim().toLowerCase(),P=["media","stickshot","pulsebreaker","dweebs","forma-kitbash","swarm","omnexx","mynow","journal"].includes(F)?F:`orig-${F}`;h(P),setTimeout(()=>{var k;(k=document.getElementById(`pod-${P}`))==null||k.scrollIntoView({behavior:"smooth"})},250)}},[]);const b=U=>{h(O=>O===U?null:U)},T=async U=>{if(U.preventDefault(),!!p.trim()){M(!0);try{const O=await Tl("auto",[{role:"system",content:"You are the Yaeger Showcase Arena Master Router. Answer crisply with helpful energy."},{role:"user",content:p}]);m({text:O.content,route:`${O.routedTier} · ${O.model}`})}catch(O){m({text:String(O),route:"error"})}finally{M(!1)}}},y=[{id:"media",cat:"arcade",title:"GBC & AI REELS",subtitle:"Game Boy Color Boot + Minimax H3 (47s) + Gemini Omni (47s)",badge:"SHOWCASE MEDIA",tierBadge:"Direct Edge",render:()=>R.jsx(l2,{onStartArcade:()=>{var U;(U=document.getElementById("pod-stickshot"))==null||U.scrollIntoView({behavior:"smooth"})}})},{id:"stickshot",cat:"arcade",title:"STICKSHOT",subtitle:"Fracture Protocol — Procedural Noir Shooter + AI Mission Director",badge:"CANVAS 2D",tierBadge:"smart-fast",render:()=>R.jsx(S2,{})},{id:"pulsebreaker",cat:"arcade",title:"PULSEBREAKER",subtitle:"Neon Rhythm Brick-Breaker + Live Combo Leaderboard",badge:"ARCADE",tierBadge:"smart-fast",render:()=>R.jsx(M2,{})},{id:"dweebs",cat:"3d",title:"DWEEBS 3D",subtitle:"Tiny Blobs. Huge Problems. Live Three.js Squishy Physics",badge:"3D PHYSICS",tierBadge:"smart-fast",render:()=>R.jsx(NC,{})},{id:"forma-kitbash",cat:"3d",title:"FORMA + KITBASH 3D",subtitle:"Unified 3D Studio, Modular Camp Kitbasher & AI Scene Generator",badge:"THREE.JS",tierBadge:"smart-code",render:()=>R.jsx(DC,{})},{id:"swarm",cat:"ai",title:"SWARMCONNECT",subtitle:"SwarmAgents Task Board, Goal Decomposer & Agent Coordinator",badge:"ORACLE API",tierBadge:"smart-reasoning",render:()=>R.jsx(UC,{})},{id:"omnexx",cat:"ai",title:"OMNEXX CORE",subtitle:"Autonomous Neo-Cybernetic Code & Architecture Terminal",badge:"CODE AGENT",tierBadge:"smart-code",render:()=>R.jsx(LC,{})},{id:"mynow",cat:"ai",title:"MYNOW PULSE",subtitle:"Multimango Continuous Tally Board & Live AI Synthesis",badge:"LIVE TALLY",tierBadge:"smart-fast",render:()=>R.jsx(OC,{})},{id:"journal",cat:"3d",title:"JOURNAL // 42 CRYPT",subtitle:"Sand Dune Particle Canvas, Matrix Crypt & AI Reflections",badge:"NARRATIVE",tierBadge:"smart-creative",render:()=>R.jsx(IC,{})},...[["raidball","arcade","RAIDBALL","Strike Lords: Faction Wars — 3D Trickshot Faction Raid (Mac Original)"],["puckoff","arcade","PUCKOFF ARENA","3D Physics Puck Battle Arena — React Three Fiber + Cannon (VPS Recovery)"],["stickshot-orig","arcade","STICKSHOT ORIGINAL","Full Custom StickShot Multiplayer & Tactical Shooter (Mac/Monolith)"],["gamewithfam","arcade","GAMEWITHFAM","Multiplayer Party & Family Game Hub (Monolith History)"],["zombie-game","arcade","ZOMBIE SURVIVAL","3D/Canvas Zombie Survival Experiment (Mac Original)"],["pictionary","arcade","PICTIONARY 100","100-Prompt Interactive Drawing & Guessing Game (Mac Original)"],["pulsebreaker-orig","arcade","PULSEBREAKER ORIGINAL","Original PulseBreaker Endless Neon HTML Build (backup-20261120)"],["guinea-pig-soundboard","arcade","GUINEA PIG SOUNDBOARD","Guinea Pig Communicator & Soundboard (Monolith tools/)"],["carsim","3d","CARSIM 3D","3D Car Physics & Driving Simulator (backup-20261120)"],["metropolis","3d","METROPOLIS.SIM","Procedural City & 10,000-Agent Traffic Simulator (backup-20261120)"],["world","3d","INFINITE WORLDS","Procedural 3D Universe Explorer (backup-20261120)"],["sphere","3d","SPHERE 3D HUB","3D Spatial Personal Content Sphere (Monolith History)"],["dandd","3d","D&D MINIATURE FORGE","3D Printable Miniature Forge & GLB Vault (Monolith info/DandD)"],["syntropy","3d","SYNTROPY FLOW","Anti-Entropic Procedural Crystallization (Monolith info/flow)"],["pixelworld","3d","PIXELWORLD","Generative Media Runtime (Monolith info/fun)"],["dweebs-orig","3d","DWEEBS ORIGINAL","Original Rapier3D + Three.js Dweebs Build (Monolith)"],["creature","3d","CREATURE 3D","Interactive 3D Creature Companion (Monolith History)"],["forma-orig","3d","FORMA STUDIO ORIGINAL","Original Forma 3D Prefab Studio Export (Monolith)"],["kitbash-orig","3d","KITBASH 3D ORIGINAL","Original Kitbash Modular Camp Export (Monolith)"],["evergrove","3d","EVERGROVE","Interactive World & Grove Environment (Monolith History)"],["unified","3d","UNIFIED FRONTIER","Persistent Frontier & Singularity World (Monolith History)"],["journal-orig","3d","JOURNAL ORIGINAL","Original 7-Act Sand Dune & 42 Crypt Experience (Monolith)"],["omnexx-orig","ai","OMNEXX ORIGINAL","Original Neo-Cybernetic Agent Terminal (Monolith)"],["director","ai","DIRECTOR CONSOLE","Multi-Agent Orchestrator, Key Pool & Model Router (Monolith History)"],["smartbot","ai","SMART BOT // ALEXA","Brain Blast & Smart Bot Amazon Alexa AI Voice Skill Console (VPS)"],["swarmconnect-orig","ai","SWARMCONNECT ORIGINAL","Original Next.js Multi-Provider AI Router & Memory Gateway (VPS)"],["swarmagents-orig","ai","SWARMAGENTS ORIGINAL","Original Next.js SwarmAgents Interface & Library (Monolith)"],["hercules","ai","HERCULES","Autonomous AI Agent Swarm Game Dev Studio (Monolith History)"],["adaptivelearn","ai","ADAPTIVELEARN","Adaptive AI Curriculum & Mastery Platform (Monolith History)"],["anxiety","ai","ANXIETY RELIEF","Context-Aware Grounding & Micro-Challenge Companion (Monolith History)"],["roadmap","ai","TIMELINE // ROADMAP","AI Cognitive Timeline, Mood & Goal Analyzer (Monolith History)"],["whatisbest","ai","WHATISBEST","AI Comparison & Decision Matrix (Monolith History)"],["aria","ai","ARIA","AI Assistant & Interactive Interface (Monolith History)"],["aicoach","ai","AICOACH","Personal & Performance AI Coach (Monolith History)"],["spider-connect","ai","SPIDER CONNECT","Agent & Device Mesh Interface (Mac Original)"],["clipper","ai","VIDEO CLIPPER","AI Highlight Timestamp & Clip Finder (Monolith History)"],["loop","ai","THE LOOP","Infinite 3D Virality Matrix & Discovery Engine (Monolith History)"],["notes","originals","NOTES VAULT","Multi-Workspace Notes & File Vault (Click all 4 corners to unlock)"],["allinone","originals","ALLINONE // DRIFT AI","Unified Nutrition, Habits, Goals & AI Life Planner (VPS)"],["guinea","originals","PIGGY CAM // GUINEA","Live Guinea Pig Activity Monitor, Cage Light & Audio Portal (VPS)"],["mynow-orig","originals","MYNOW ORIGINAL","Multimango Continuous Tally Board & Ribbon Chart (Monolith)"],["monk","originals","MONK STREAM","Meditative Thought Stream & Zen AI Sanctuary (Monolith History)"],["goals","originals","JUSTGOALS","Goal Trees, Habits & Gamified Planning (Monolith History)"],["fade","originals","FADE // MYNOW V1","Early MyNow Workspace & Ambient UI (Monolith History)"],["bucket","originals","BUCKET","Bucket List & Idea Capture Board (Monolith History)"],["cal","originals","CALENDAR // CAL","Time-Blocking & Schedule Workspace (Monolith History)"],["curaitor","originals","CURAITOR","AI Curation & Discovery Engine (Mac Original)"],["turbotoolbox","originals","TURBOTOOLBOX","Developer & Creator Utility Suite (Mac Original)"],["myainow","originals","MYAINOW","AI Workflow & Instant Workspace (Mac Original)"],["mynow-extension","originals","RIPE / MYNOW EXT","Interactive Browser Extension Popup Demo (Monolith History)"],["ourai","originals","OURAI","Collaborative AI Hub (Mac Original)"],["smartworkai","originals","SMARTWORKAI","AI Productivity & Automation (Mac Original)"],["earnwithai","originals","EARNWITHAI","AI Opportunity & Monetization Lab (Mac Original)"],["sugar","originals","SUGAR","Lightweight Web Companion App (Monolith History)"],["info","originals","YAEGER.INFO ARCHIVE","Original Portfolio & Systems Hub (Monolith apps/info)"],["dashboard","originals","MANIFEST DASHBOARD","Original Manifest & Operations Dashboard (Monolith info/dashboard)"]].map(([U,O,E,V])=>({id:`orig-${U}`,cat:O,title:E,subtitle:V,badge:"ORIGINAL CODE",tierBadge:"LiteLLM Bridged",render:()=>R.jsx(PC,{slug:U,title:E})}))],S=y.filter(U=>{if(!(i==="all"||U.cat===i))return!1;const E=l.trim().toLowerCase();return E?U.title.toLowerCase().includes(E)||U.subtitle.toLowerCase().includes(E)||U.id.toLowerCase().includes(E):!0});return R.jsxs("div",{className:"min-h-screen bg-[#05070e] text-slate-100 relative overflow-x-hidden",children:[R.jsx("div",{className:"pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(0,229,255,0.10),transparent_40%),radial-gradient(circle_at_80%_20%,rgba(255,46,147,0.08),transparent_40%)]"}),R.jsxs("header",{className:"sticky top-0 z-40 border-b border-slate-800/80 bg-[#05070e]/85 backdrop-blur-xl",children:[R.jsxs("div",{className:"mx-auto max-w-[1600px] px-4 py-3 flex flex-wrap items-center justify-between gap-3",children:[R.jsxs("div",{className:"flex items-center gap-3",children:[R.jsx("div",{className:"h-9 w-9 rounded-xl bg-gradient-to-br from-cyan-400 via-emerald-400 to-amber-300 flex items-center justify-center text-black font-display font-black text-sm shadow-[0_0_20px_rgba(0,229,255,0.35)]",children:"Y42"}),R.jsxs("div",{children:[R.jsx("h1",{className:"font-display text-base sm:text-lg font-black tracking-wider text-white",children:"YAEGER // SHOWCASE ARENA"}),R.jsxs("p",{className:"text-[11px] font-mono text-slate-400",children:["Wah gwaan! ",y.length," live app pods from Monolith + Mac running from yaegerbomb42.github.io."]})]})]}),R.jsxs("div",{className:"flex flex-wrap items-center gap-2 font-mono text-[11px]",children:[R.jsxs("a",{href:"https://www.amazon.com/dp/B0HJB59YCX",target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center gap-1.5 rounded-full px-3 py-1 border border-amber-400/50 bg-amber-950/60 text-amber-200 hover:bg-amber-400 hover:text-black transition",children:[R.jsx(Cu,{className:"w-3 h-3"}),"BOOK: DO YOU MIND? (AMAZON)",R.jsx(kx,{className:"w-2.5 h-2.5"})]}),R.jsx("a",{href:"/media/do_you_mind_book.pdf",target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center gap-1 rounded-full px-2.5 py-1 border border-slate-700 bg-slate-900/90 text-slate-300 hover:border-amber-300 hover:text-amber-200 transition",children:"PDF PREVIEW"}),R.jsxs("span",{className:`inline-flex items-center gap-1.5 rounded-full px-3 py-1 border ${o!=null&&o.litellm?"bg-emerald-950/60 border-emerald-500/40 text-emerald-300":"bg-amber-950/60 border-amber-500/40 text-amber-300"}`,children:[R.jsx(jx,{className:"w-3 h-3 animate-pulse"}),o!=null&&o.litellm?`VPS LITELLM ONLINE · GROQ(${o.providers.groq}) · MISTRAL(${o.providers.mistral}) · NVIDIA(${o.providers.nvidia})`:"CONNECTING ORACLE VPS..."]})]})]}),R.jsxs("div",{className:"mx-auto max-w-[1600px] px-4 pb-3 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-2.5",children:[R.jsx("div",{className:"flex items-center gap-1.5 overflow-x-auto",children:[["all",`ALL ARENA PODS (${y.length})`],["arcade","ARCADE & MEDIA"],["3d","3D & WORLDS"],["ai","AI & AGENTS"],["originals","MAC & TOOLS"]].map(([U,O])=>R.jsx("button",{type:"button",onClick:()=>s(U),className:`px-3 py-1.5 rounded-lg font-mono text-xs shrink-0 cursor-pointer transition ${i===U?"bg-cyan-400 text-black font-bold":"bg-slate-900/90 text-slate-300 border border-slate-800 hover:border-cyan-400/40"}`,children:O},U))}),R.jsx("div",{className:"flex items-center gap-2 flex-1 max-w-md",children:R.jsxs("div",{className:"relative flex-1",children:[R.jsx(Xx,{className:"w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"}),R.jsx("input",{value:l,onChange:U=>f(U.target.value),placeholder:`Filter ${y.length} apps (e.g. carsim, notes, stickshot)...`,className:"w-full rounded-lg bg-slate-900/90 border border-slate-700/80 pl-8 pr-3 py-1.5 text-xs text-white focus:border-cyan-400 outline-none"})]})}),R.jsxs("form",{onSubmit:T,className:"flex items-center gap-2 flex-1 max-w-xl",children:[R.jsxs("div",{className:"relative flex-1",children:[R.jsx(Hx,{className:"w-3.5 h-3.5 text-cyan-400 absolute left-3 top-1/2 -translate-y-1/2"}),R.jsx("input",{value:p,onChange:U=>g(U.target.value),placeholder:"Ask the Smart Router anything (auto-routes Groq / Mistral / NVIDIA)...",className:"w-full rounded-lg bg-slate-900/90 border border-slate-700/80 pl-8 pr-3 py-1.5 text-xs text-white focus:border-cyan-400 outline-none"})]}),R.jsxs("button",{type:"submit",disabled:_,className:"px-3 py-1.5 rounded-lg bg-gradient-to-r from-cyan-400 to-emerald-400 text-black font-mono text-xs font-bold flex items-center gap-1 cursor-pointer shrink-0",children:[R.jsx(Ra,{className:"w-3.5 h-3.5"})," ",_?"ROUTING...":"SMART ASK",R.jsx(qx,{className:"w-3 h-3"})]})]})]}),v&&R.jsx("div",{className:"mx-auto max-w-[1600px] px-4 pb-3",children:R.jsxs("div",{className:"rounded-xl border border-cyan-500/30 bg-slate-950/90 p-3 text-xs flex items-start justify-between gap-3",children:[R.jsxs("div",{className:"space-y-1",children:[R.jsxs("div",{className:"font-mono text-[10px] text-cyan-300 flex items-center gap-1",children:[R.jsx(Zp,{className:"w-3 h-3"})," ROUTED: ",v.route]}),R.jsx("p",{className:"text-slate-200 whitespace-pre-wrap",children:v.text})]}),R.jsx("button",{type:"button",onClick:()=>m(null),className:"text-slate-400 hover:text-white font-mono text-xs cursor-pointer",children:"[X]"})]})})]}),R.jsxs("main",{className:"mx-auto max-w-[1600px] p-4 sm:p-6",children:[R.jsx(JC,{visibleIds:S.map(U=>U.id),onLaunchApp:U=>{h(U),setTimeout(()=>{var O;(O=document.getElementById(`pod-${U}`))==null||O.scrollIntoView({behavior:"smooth",block:"start"})},160)}}),R.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5",children:S.map(U=>R.jsx(o2,{id:U.id,title:U.title,subtitle:U.subtitle,badge:U.badge,tierBadge:U.tierBadge,expanded:d===U.id,onToggleExpand:b,children:U.render()},U.id))})]})]})}AM.createRoot(document.getElementById("root")).render(R.jsx(yt.StrictMode,{children:R.jsx($C,{})}));
