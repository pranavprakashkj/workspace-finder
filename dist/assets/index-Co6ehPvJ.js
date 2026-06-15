function Bb(e,t){for(var n=0;n<t.length;n++){const r=t[n];if(typeof r!="string"&&!Array.isArray(r)){for(const o in r)if(o!=="default"&&!(o in e)){const i=Object.getOwnPropertyDescriptor(r,o);i&&Object.defineProperty(e,o,i.get?i:{enumerable:!0,get:()=>r[o]})}}}return Object.freeze(Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}))}(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const i of o)if(i.type==="childList")for(const s of i.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&r(s)}).observe(document,{childList:!0,subtree:!0});function n(o){const i={};return o.integrity&&(i.integrity=o.integrity),o.referrerPolicy&&(i.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?i.credentials="include":o.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(o){if(o.ep)return;o.ep=!0;const i=n(o);fetch(o.href,i)}})();function iv(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var sv={exports:{}},Hl={},av={exports:{}},J={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Rs=Symbol.for("react.element"),Fb=Symbol.for("react.portal"),Vb=Symbol.for("react.fragment"),Wb=Symbol.for("react.strict_mode"),Hb=Symbol.for("react.profiler"),Ub=Symbol.for("react.provider"),Gb=Symbol.for("react.context"),Xb=Symbol.for("react.forward_ref"),Qb=Symbol.for("react.suspense"),Yb=Symbol.for("react.memo"),Kb=Symbol.for("react.lazy"),tm=Symbol.iterator;function qb(e){return e===null||typeof e!="object"?null:(e=tm&&e[tm]||e["@@iterator"],typeof e=="function"?e:null)}var lv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},cv=Object.assign,uv={};function ei(e,t,n){this.props=e,this.context=t,this.refs=uv,this.updater=n||lv}ei.prototype.isReactComponent={};ei.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};ei.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function dv(){}dv.prototype=ei.prototype;function Hf(e,t,n){this.props=e,this.context=t,this.refs=uv,this.updater=n||lv}var Uf=Hf.prototype=new dv;Uf.constructor=Hf;cv(Uf,ei.prototype);Uf.isPureReactComponent=!0;var nm=Array.isArray,fv=Object.prototype.hasOwnProperty,Gf={current:null},pv={key:!0,ref:!0,__self:!0,__source:!0};function hv(e,t,n){var r,o={},i=null,s=null;if(t!=null)for(r in t.ref!==void 0&&(s=t.ref),t.key!==void 0&&(i=""+t.key),t)fv.call(t,r)&&!pv.hasOwnProperty(r)&&(o[r]=t[r]);var a=arguments.length-2;if(a===1)o.children=n;else if(1<a){for(var l=Array(a),u=0;u<a;u++)l[u]=arguments[u+2];o.children=l}if(e&&e.defaultProps)for(r in a=e.defaultProps,a)o[r]===void 0&&(o[r]=a[r]);return{$$typeof:Rs,type:e,key:i,ref:s,props:o,_owner:Gf.current}}function Zb(e,t){return{$$typeof:Rs,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function Xf(e){return typeof e=="object"&&e!==null&&e.$$typeof===Rs}function Jb(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var rm=/\/+/g;function tu(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Jb(""+e.key):t.toString(36)}function Ea(e,t,n,r,o){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var s=!1;if(e===null)s=!0;else switch(i){case"string":case"number":s=!0;break;case"object":switch(e.$$typeof){case Rs:case Fb:s=!0}}if(s)return s=e,o=o(s),e=r===""?"."+tu(s,0):r,nm(o)?(n="",e!=null&&(n=e.replace(rm,"$&/")+"/"),Ea(o,t,n,"",function(u){return u})):o!=null&&(Xf(o)&&(o=Zb(o,n+(!o.key||s&&s.key===o.key?"":(""+o.key).replace(rm,"$&/")+"/")+e)),t.push(o)),1;if(s=0,r=r===""?".":r+":",nm(e))for(var a=0;a<e.length;a++){i=e[a];var l=r+tu(i,a);s+=Ea(i,t,n,l,o)}else if(l=qb(e),typeof l=="function")for(e=l.call(e),a=0;!(i=e.next()).done;)i=i.value,l=r+tu(i,a++),s+=Ea(i,t,n,l,o);else if(i==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return s}function Ks(e,t,n){if(e==null)return e;var r=[],o=0;return Ea(e,r,"","",function(i){return t.call(n,i,o++)}),r}function eS(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var tt={current:null},Pa={transition:null},tS={ReactCurrentDispatcher:tt,ReactCurrentBatchConfig:Pa,ReactCurrentOwner:Gf};function mv(){throw Error("act(...) is not supported in production builds of React.")}J.Children={map:Ks,forEach:function(e,t,n){Ks(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Ks(e,function(){t++}),t},toArray:function(e){return Ks(e,function(t){return t})||[]},only:function(e){if(!Xf(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};J.Component=ei;J.Fragment=Vb;J.Profiler=Hb;J.PureComponent=Hf;J.StrictMode=Wb;J.Suspense=Qb;J.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=tS;J.act=mv;J.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=cv({},e.props),o=e.key,i=e.ref,s=e._owner;if(t!=null){if(t.ref!==void 0&&(i=t.ref,s=Gf.current),t.key!==void 0&&(o=""+t.key),e.type&&e.type.defaultProps)var a=e.type.defaultProps;for(l in t)fv.call(t,l)&&!pv.hasOwnProperty(l)&&(r[l]=t[l]===void 0&&a!==void 0?a[l]:t[l])}var l=arguments.length-2;if(l===1)r.children=n;else if(1<l){a=Array(l);for(var u=0;u<l;u++)a[u]=arguments[u+2];r.children=a}return{$$typeof:Rs,type:e.type,key:o,ref:i,props:r,_owner:s}};J.createContext=function(e){return e={$$typeof:Gb,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:Ub,_context:e},e.Consumer=e};J.createElement=hv;J.createFactory=function(e){var t=hv.bind(null,e);return t.type=e,t};J.createRef=function(){return{current:null}};J.forwardRef=function(e){return{$$typeof:Xb,render:e}};J.isValidElement=Xf;J.lazy=function(e){return{$$typeof:Kb,_payload:{_status:-1,_result:e},_init:eS}};J.memo=function(e,t){return{$$typeof:Yb,type:e,compare:t===void 0?null:t}};J.startTransition=function(e){var t=Pa.transition;Pa.transition={};try{e()}finally{Pa.transition=t}};J.unstable_act=mv;J.useCallback=function(e,t){return tt.current.useCallback(e,t)};J.useContext=function(e){return tt.current.useContext(e)};J.useDebugValue=function(){};J.useDeferredValue=function(e){return tt.current.useDeferredValue(e)};J.useEffect=function(e,t){return tt.current.useEffect(e,t)};J.useId=function(){return tt.current.useId()};J.useImperativeHandle=function(e,t,n){return tt.current.useImperativeHandle(e,t,n)};J.useInsertionEffect=function(e,t){return tt.current.useInsertionEffect(e,t)};J.useLayoutEffect=function(e,t){return tt.current.useLayoutEffect(e,t)};J.useMemo=function(e,t){return tt.current.useMemo(e,t)};J.useReducer=function(e,t,n){return tt.current.useReducer(e,t,n)};J.useRef=function(e){return tt.current.useRef(e)};J.useState=function(e){return tt.current.useState(e)};J.useSyncExternalStore=function(e,t,n){return tt.current.useSyncExternalStore(e,t,n)};J.useTransition=function(){return tt.current.useTransition()};J.version="18.3.1";av.exports=J;var y=av.exports;const oe=iv(y),gv=Bb({__proto__:null,default:oe},[y]);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var nS=y,rS=Symbol.for("react.element"),oS=Symbol.for("react.fragment"),iS=Object.prototype.hasOwnProperty,sS=nS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,aS={key:!0,ref:!0,__self:!0,__source:!0};function yv(e,t,n){var r,o={},i=null,s=null;n!==void 0&&(i=""+n),t.key!==void 0&&(i=""+t.key),t.ref!==void 0&&(s=t.ref);for(r in t)iS.call(t,r)&&!aS.hasOwnProperty(r)&&(o[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)o[r]===void 0&&(o[r]=t[r]);return{$$typeof:rS,type:e,key:i,ref:s,props:o,_owner:sS.current}}Hl.Fragment=oS;Hl.jsx=yv;Hl.jsxs=yv;sv.exports=Hl;var c=sv.exports,gd={},vv={exports:{}},bt={},xv={exports:{}},wv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(P,O){var L=P.length;P.push(O);e:for(;0<L;){var K=L-1>>>1,Q=P[K];if(0<o(Q,O))P[K]=O,P[L]=Q,L=K;else break e}}function n(P){return P.length===0?null:P[0]}function r(P){if(P.length===0)return null;var O=P[0],L=P.pop();if(L!==O){P[0]=L;e:for(var K=0,Q=P.length,q=Q>>>1;K<q;){var te=2*(K+1)-1,N=P[te],B=te+1,G=P[B];if(0>o(N,L))B<Q&&0>o(G,N)?(P[K]=G,P[B]=L,K=B):(P[K]=N,P[te]=L,K=te);else if(B<Q&&0>o(G,L))P[K]=G,P[B]=L,K=B;else break e}}return O}function o(P,O){var L=P.sortIndex-O.sortIndex;return L!==0?L:P.id-O.id}if(typeof performance=="object"&&typeof performance.now=="function"){var i=performance;e.unstable_now=function(){return i.now()}}else{var s=Date,a=s.now();e.unstable_now=function(){return s.now()-a}}var l=[],u=[],d=1,f=null,p=3,h=!1,x=!1,w=!1,S=typeof setTimeout=="function"?setTimeout:null,g=typeof clearTimeout=="function"?clearTimeout:null,m=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function v(P){for(var O=n(u);O!==null;){if(O.callback===null)r(u);else if(O.startTime<=P)r(u),O.sortIndex=O.expirationTime,t(l,O);else break;O=n(u)}}function b(P){if(w=!1,v(P),!x)if(n(l)!==null)x=!0,M(C);else{var O=n(u);O!==null&&V(b,O.startTime-P)}}function C(P,O){x=!1,w&&(w=!1,g(E),E=-1),h=!0;var L=p;try{for(v(O),f=n(l);f!==null&&(!(f.expirationTime>O)||P&&!D());){var K=f.callback;if(typeof K=="function"){f.callback=null,p=f.priorityLevel;var Q=K(f.expirationTime<=O);O=e.unstable_now(),typeof Q=="function"?f.callback=Q:f===n(l)&&r(l),v(O)}else r(l);f=n(l)}if(f!==null)var q=!0;else{var te=n(u);te!==null&&V(b,te.startTime-O),q=!1}return q}finally{f=null,p=L,h=!1}}var j=!1,$=null,E=-1,R=5,_=-1;function D(){return!(e.unstable_now()-_<R)}function I(){if($!==null){var P=e.unstable_now();_=P;var O=!0;try{O=$(!0,P)}finally{O?z():(j=!1,$=null)}}else j=!1}var z;if(typeof m=="function")z=function(){m(I)};else if(typeof MessageChannel<"u"){var F=new MessageChannel,U=F.port2;F.port1.onmessage=I,z=function(){U.postMessage(null)}}else z=function(){S(I,0)};function M(P){$=P,j||(j=!0,z())}function V(P,O){E=S(function(){P(e.unstable_now())},O)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(P){P.callback=null},e.unstable_continueExecution=function(){x||h||(x=!0,M(C))},e.unstable_forceFrameRate=function(P){0>P||125<P?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):R=0<P?Math.floor(1e3/P):5},e.unstable_getCurrentPriorityLevel=function(){return p},e.unstable_getFirstCallbackNode=function(){return n(l)},e.unstable_next=function(P){switch(p){case 1:case 2:case 3:var O=3;break;default:O=p}var L=p;p=O;try{return P()}finally{p=L}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(P,O){switch(P){case 1:case 2:case 3:case 4:case 5:break;default:P=3}var L=p;p=P;try{return O()}finally{p=L}},e.unstable_scheduleCallback=function(P,O,L){var K=e.unstable_now();switch(typeof L=="object"&&L!==null?(L=L.delay,L=typeof L=="number"&&0<L?K+L:K):L=K,P){case 1:var Q=-1;break;case 2:Q=250;break;case 5:Q=1073741823;break;case 4:Q=1e4;break;default:Q=5e3}return Q=L+Q,P={id:d++,callback:O,priorityLevel:P,startTime:L,expirationTime:Q,sortIndex:-1},L>K?(P.sortIndex=L,t(u,P),n(l)===null&&P===n(u)&&(w?(g(E),E=-1):w=!0,V(b,L-K))):(P.sortIndex=Q,t(l,P),x||h||(x=!0,M(C))),P},e.unstable_shouldYield=D,e.unstable_wrapCallback=function(P){var O=p;return function(){var L=p;p=O;try{return P.apply(this,arguments)}finally{p=L}}}})(wv);xv.exports=wv;var lS=xv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var cS=y,wt=lS;function A(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var bv=new Set,ts={};function Qr(e,t){Mo(e,t),Mo(e+"Capture",t)}function Mo(e,t){for(ts[e]=t,e=0;e<t.length;e++)bv.add(t[e])}var Rn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),yd=Object.prototype.hasOwnProperty,uS=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,om={},im={};function dS(e){return yd.call(im,e)?!0:yd.call(om,e)?!1:uS.test(e)?im[e]=!0:(om[e]=!0,!1)}function fS(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function pS(e,t,n,r){if(t===null||typeof t>"u"||fS(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function nt(e,t,n,r,o,i,s){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=o,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=i,this.removeEmptyString=s}var Be={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){Be[e]=new nt(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];Be[t]=new nt(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){Be[e]=new nt(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){Be[e]=new nt(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){Be[e]=new nt(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){Be[e]=new nt(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){Be[e]=new nt(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){Be[e]=new nt(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){Be[e]=new nt(e,5,!1,e.toLowerCase(),null,!1,!1)});var Qf=/[\-:]([a-z])/g;function Yf(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(Qf,Yf);Be[t]=new nt(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(Qf,Yf);Be[t]=new nt(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(Qf,Yf);Be[t]=new nt(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){Be[e]=new nt(e,1,!1,e.toLowerCase(),null,!1,!1)});Be.xlinkHref=new nt("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){Be[e]=new nt(e,1,!1,e.toLowerCase(),null,!0,!0)});function Kf(e,t,n,r){var o=Be.hasOwnProperty(t)?Be[t]:null;(o!==null?o.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(pS(t,n,o,r)&&(n=null),r||o===null?dS(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):o.mustUseProperty?e[o.propertyName]=n===null?o.type===3?!1:"":n:(t=o.attributeName,r=o.attributeNamespace,n===null?e.removeAttribute(t):(o=o.type,n=o===3||o===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var zn=cS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,qs=Symbol.for("react.element"),mo=Symbol.for("react.portal"),go=Symbol.for("react.fragment"),qf=Symbol.for("react.strict_mode"),vd=Symbol.for("react.profiler"),Sv=Symbol.for("react.provider"),Cv=Symbol.for("react.context"),Zf=Symbol.for("react.forward_ref"),xd=Symbol.for("react.suspense"),wd=Symbol.for("react.suspense_list"),Jf=Symbol.for("react.memo"),Qn=Symbol.for("react.lazy"),kv=Symbol.for("react.offscreen"),sm=Symbol.iterator;function wi(e){return e===null||typeof e!="object"?null:(e=sm&&e[sm]||e["@@iterator"],typeof e=="function"?e:null)}var ve=Object.assign,nu;function Oi(e){if(nu===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);nu=t&&t[1]||""}return`
`+nu+e}var ru=!1;function ou(e,t){if(!e||ru)return"";ru=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(u){var r=u}Reflect.construct(e,[],t)}else{try{t.call()}catch(u){r=u}e.call(t.prototype)}else{try{throw Error()}catch(u){r=u}e()}}catch(u){if(u&&r&&typeof u.stack=="string"){for(var o=u.stack.split(`
`),i=r.stack.split(`
`),s=o.length-1,a=i.length-1;1<=s&&0<=a&&o[s]!==i[a];)a--;for(;1<=s&&0<=a;s--,a--)if(o[s]!==i[a]){if(s!==1||a!==1)do if(s--,a--,0>a||o[s]!==i[a]){var l=`
`+o[s].replace(" at new "," at ");return e.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",e.displayName)),l}while(1<=s&&0<=a);break}}}finally{ru=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?Oi(e):""}function hS(e){switch(e.tag){case 5:return Oi(e.type);case 16:return Oi("Lazy");case 13:return Oi("Suspense");case 19:return Oi("SuspenseList");case 0:case 2:case 15:return e=ou(e.type,!1),e;case 11:return e=ou(e.type.render,!1),e;case 1:return e=ou(e.type,!0),e;default:return""}}function bd(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case go:return"Fragment";case mo:return"Portal";case vd:return"Profiler";case qf:return"StrictMode";case xd:return"Suspense";case wd:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case Cv:return(e.displayName||"Context")+".Consumer";case Sv:return(e._context.displayName||"Context")+".Provider";case Zf:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Jf:return t=e.displayName||null,t!==null?t:bd(e.type)||"Memo";case Qn:t=e._payload,e=e._init;try{return bd(e(t))}catch{}}return null}function mS(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return bd(t);case 8:return t===qf?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function dr(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function jv(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function gS(e){var t=jv(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var o=n.get,i=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return o.call(this)},set:function(s){r=""+s,i.call(this,s)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(s){r=""+s},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Zs(e){e._valueTracker||(e._valueTracker=gS(e))}function $v(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=jv(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function Ya(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Sd(e,t){var n=t.checked;return ve({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function am(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=dr(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function Ev(e,t){t=t.checked,t!=null&&Kf(e,"checked",t,!1)}function Cd(e,t){Ev(e,t);var n=dr(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?kd(e,t.type,n):t.hasOwnProperty("defaultValue")&&kd(e,t.type,dr(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function lm(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function kd(e,t,n){(t!=="number"||Ya(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var Ai=Array.isArray;function Eo(e,t,n,r){if(e=e.options,t){t={};for(var o=0;o<n.length;o++)t["$"+n[o]]=!0;for(n=0;n<e.length;n++)o=t.hasOwnProperty("$"+e[n].value),e[n].selected!==o&&(e[n].selected=o),o&&r&&(e[n].defaultSelected=!0)}else{for(n=""+dr(n),t=null,o=0;o<e.length;o++){if(e[o].value===n){e[o].selected=!0,r&&(e[o].defaultSelected=!0);return}t!==null||e[o].disabled||(t=e[o])}t!==null&&(t.selected=!0)}}function jd(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(A(91));return ve({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function cm(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(A(92));if(Ai(n)){if(1<n.length)throw Error(A(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:dr(n)}}function Pv(e,t){var n=dr(t.value),r=dr(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function um(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Rv(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function $d(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Rv(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Js,_v=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,o){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,o)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Js=Js||document.createElement("div"),Js.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Js.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function ns(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Wi={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},yS=["Webkit","ms","Moz","O"];Object.keys(Wi).forEach(function(e){yS.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Wi[t]=Wi[e]})});function Nv(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||Wi.hasOwnProperty(e)&&Wi[e]?(""+t).trim():t+"px"}function Tv(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,o=Nv(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,o):e[n]=o}}var vS=ve({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Ed(e,t){if(t){if(vS[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(A(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(A(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(A(61))}if(t.style!=null&&typeof t.style!="object")throw Error(A(62))}}function Pd(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Rd=null;function ep(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var _d=null,Po=null,Ro=null;function dm(e){if(e=Ts(e)){if(typeof _d!="function")throw Error(A(280));var t=e.stateNode;t&&(t=Yl(t),_d(e.stateNode,e.type,t))}}function Ov(e){Po?Ro?Ro.push(e):Ro=[e]:Po=e}function Av(){if(Po){var e=Po,t=Ro;if(Ro=Po=null,dm(e),t)for(e=0;e<t.length;e++)dm(t[e])}}function zv(e,t){return e(t)}function Mv(){}var iu=!1;function Lv(e,t,n){if(iu)return e(t,n);iu=!0;try{return zv(e,t,n)}finally{iu=!1,(Po!==null||Ro!==null)&&(Mv(),Av())}}function rs(e,t){var n=e.stateNode;if(n===null)return null;var r=Yl(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(A(231,t,typeof n));return n}var Nd=!1;if(Rn)try{var bi={};Object.defineProperty(bi,"passive",{get:function(){Nd=!0}}),window.addEventListener("test",bi,bi),window.removeEventListener("test",bi,bi)}catch{Nd=!1}function xS(e,t,n,r,o,i,s,a,l){var u=Array.prototype.slice.call(arguments,3);try{t.apply(n,u)}catch(d){this.onError(d)}}var Hi=!1,Ka=null,qa=!1,Td=null,wS={onError:function(e){Hi=!0,Ka=e}};function bS(e,t,n,r,o,i,s,a,l){Hi=!1,Ka=null,xS.apply(wS,arguments)}function SS(e,t,n,r,o,i,s,a,l){if(bS.apply(this,arguments),Hi){if(Hi){var u=Ka;Hi=!1,Ka=null}else throw Error(A(198));qa||(qa=!0,Td=u)}}function Yr(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Iv(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function fm(e){if(Yr(e)!==e)throw Error(A(188))}function CS(e){var t=e.alternate;if(!t){if(t=Yr(e),t===null)throw Error(A(188));return t!==e?null:e}for(var n=e,r=t;;){var o=n.return;if(o===null)break;var i=o.alternate;if(i===null){if(r=o.return,r!==null){n=r;continue}break}if(o.child===i.child){for(i=o.child;i;){if(i===n)return fm(o),e;if(i===r)return fm(o),t;i=i.sibling}throw Error(A(188))}if(n.return!==r.return)n=o,r=i;else{for(var s=!1,a=o.child;a;){if(a===n){s=!0,n=o,r=i;break}if(a===r){s=!0,r=o,n=i;break}a=a.sibling}if(!s){for(a=i.child;a;){if(a===n){s=!0,n=i,r=o;break}if(a===r){s=!0,r=i,n=o;break}a=a.sibling}if(!s)throw Error(A(189))}}if(n.alternate!==r)throw Error(A(190))}if(n.tag!==3)throw Error(A(188));return n.stateNode.current===n?e:t}function Dv(e){return e=CS(e),e!==null?Bv(e):null}function Bv(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Bv(e);if(t!==null)return t;e=e.sibling}return null}var Fv=wt.unstable_scheduleCallback,pm=wt.unstable_cancelCallback,kS=wt.unstable_shouldYield,jS=wt.unstable_requestPaint,Se=wt.unstable_now,$S=wt.unstable_getCurrentPriorityLevel,tp=wt.unstable_ImmediatePriority,Vv=wt.unstable_UserBlockingPriority,Za=wt.unstable_NormalPriority,ES=wt.unstable_LowPriority,Wv=wt.unstable_IdlePriority,Ul=null,cn=null;function PS(e){if(cn&&typeof cn.onCommitFiberRoot=="function")try{cn.onCommitFiberRoot(Ul,e,void 0,(e.current.flags&128)===128)}catch{}}var Ht=Math.clz32?Math.clz32:NS,RS=Math.log,_S=Math.LN2;function NS(e){return e>>>=0,e===0?32:31-(RS(e)/_S|0)|0}var ea=64,ta=4194304;function zi(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Ja(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,o=e.suspendedLanes,i=e.pingedLanes,s=n&268435455;if(s!==0){var a=s&~o;a!==0?r=zi(a):(i&=s,i!==0&&(r=zi(i)))}else s=n&~o,s!==0?r=zi(s):i!==0&&(r=zi(i));if(r===0)return 0;if(t!==0&&t!==r&&!(t&o)&&(o=r&-r,i=t&-t,o>=i||o===16&&(i&4194240)!==0))return t;if(r&4&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-Ht(t),o=1<<n,r|=e[n],t&=~o;return r}function TS(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function OS(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,o=e.expirationTimes,i=e.pendingLanes;0<i;){var s=31-Ht(i),a=1<<s,l=o[s];l===-1?(!(a&n)||a&r)&&(o[s]=TS(a,t)):l<=t&&(e.expiredLanes|=a),i&=~a}}function Od(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Hv(){var e=ea;return ea<<=1,!(ea&4194240)&&(ea=64),e}function su(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function _s(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Ht(t),e[t]=n}function AS(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var o=31-Ht(n),i=1<<o;t[o]=0,r[o]=-1,e[o]=-1,n&=~i}}function np(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Ht(n),o=1<<r;o&t|e[r]&t&&(e[r]|=t),n&=~o}}var se=0;function Uv(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Gv,rp,Xv,Qv,Yv,Ad=!1,na=[],rr=null,or=null,ir=null,os=new Map,is=new Map,qn=[],zS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function hm(e,t){switch(e){case"focusin":case"focusout":rr=null;break;case"dragenter":case"dragleave":or=null;break;case"mouseover":case"mouseout":ir=null;break;case"pointerover":case"pointerout":os.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":is.delete(t.pointerId)}}function Si(e,t,n,r,o,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:i,targetContainers:[o]},t!==null&&(t=Ts(t),t!==null&&rp(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,o!==null&&t.indexOf(o)===-1&&t.push(o),e)}function MS(e,t,n,r,o){switch(t){case"focusin":return rr=Si(rr,e,t,n,r,o),!0;case"dragenter":return or=Si(or,e,t,n,r,o),!0;case"mouseover":return ir=Si(ir,e,t,n,r,o),!0;case"pointerover":var i=o.pointerId;return os.set(i,Si(os.get(i)||null,e,t,n,r,o)),!0;case"gotpointercapture":return i=o.pointerId,is.set(i,Si(is.get(i)||null,e,t,n,r,o)),!0}return!1}function Kv(e){var t=Pr(e.target);if(t!==null){var n=Yr(t);if(n!==null){if(t=n.tag,t===13){if(t=Iv(n),t!==null){e.blockedOn=t,Yv(e.priority,function(){Xv(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ra(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=zd(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Rd=r,n.target.dispatchEvent(r),Rd=null}else return t=Ts(n),t!==null&&rp(t),e.blockedOn=n,!1;t.shift()}return!0}function mm(e,t,n){Ra(e)&&n.delete(t)}function LS(){Ad=!1,rr!==null&&Ra(rr)&&(rr=null),or!==null&&Ra(or)&&(or=null),ir!==null&&Ra(ir)&&(ir=null),os.forEach(mm),is.forEach(mm)}function Ci(e,t){e.blockedOn===t&&(e.blockedOn=null,Ad||(Ad=!0,wt.unstable_scheduleCallback(wt.unstable_NormalPriority,LS)))}function ss(e){function t(o){return Ci(o,e)}if(0<na.length){Ci(na[0],e);for(var n=1;n<na.length;n++){var r=na[n];r.blockedOn===e&&(r.blockedOn=null)}}for(rr!==null&&Ci(rr,e),or!==null&&Ci(or,e),ir!==null&&Ci(ir,e),os.forEach(t),is.forEach(t),n=0;n<qn.length;n++)r=qn[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<qn.length&&(n=qn[0],n.blockedOn===null);)Kv(n),n.blockedOn===null&&qn.shift()}var _o=zn.ReactCurrentBatchConfig,el=!0;function IS(e,t,n,r){var o=se,i=_o.transition;_o.transition=null;try{se=1,op(e,t,n,r)}finally{se=o,_o.transition=i}}function DS(e,t,n,r){var o=se,i=_o.transition;_o.transition=null;try{se=4,op(e,t,n,r)}finally{se=o,_o.transition=i}}function op(e,t,n,r){if(el){var o=zd(e,t,n,r);if(o===null)gu(e,t,r,tl,n),hm(e,r);else if(MS(o,e,t,n,r))r.stopPropagation();else if(hm(e,r),t&4&&-1<zS.indexOf(e)){for(;o!==null;){var i=Ts(o);if(i!==null&&Gv(i),i=zd(e,t,n,r),i===null&&gu(e,t,r,tl,n),i===o)break;o=i}o!==null&&r.stopPropagation()}else gu(e,t,r,null,n)}}var tl=null;function zd(e,t,n,r){if(tl=null,e=ep(r),e=Pr(e),e!==null)if(t=Yr(e),t===null)e=null;else if(n=t.tag,n===13){if(e=Iv(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return tl=e,null}function qv(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch($S()){case tp:return 1;case Vv:return 4;case Za:case ES:return 16;case Wv:return 536870912;default:return 16}default:return 16}}var Jn=null,ip=null,_a=null;function Zv(){if(_a)return _a;var e,t=ip,n=t.length,r,o="value"in Jn?Jn.value:Jn.textContent,i=o.length;for(e=0;e<n&&t[e]===o[e];e++);var s=n-e;for(r=1;r<=s&&t[n-r]===o[i-r];r++);return _a=o.slice(e,1<r?1-r:void 0)}function Na(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function ra(){return!0}function gm(){return!1}function St(e){function t(n,r,o,i,s){this._reactName=n,this._targetInst=o,this.type=r,this.nativeEvent=i,this.target=s,this.currentTarget=null;for(var a in e)e.hasOwnProperty(a)&&(n=e[a],this[a]=n?n(i):i[a]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?ra:gm,this.isPropagationStopped=gm,this}return ve(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=ra)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=ra)},persist:function(){},isPersistent:ra}),t}var ti={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},sp=St(ti),Ns=ve({},ti,{view:0,detail:0}),BS=St(Ns),au,lu,ki,Gl=ve({},Ns,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ap,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==ki&&(ki&&e.type==="mousemove"?(au=e.screenX-ki.screenX,lu=e.screenY-ki.screenY):lu=au=0,ki=e),au)},movementY:function(e){return"movementY"in e?e.movementY:lu}}),ym=St(Gl),FS=ve({},Gl,{dataTransfer:0}),VS=St(FS),WS=ve({},Ns,{relatedTarget:0}),cu=St(WS),HS=ve({},ti,{animationName:0,elapsedTime:0,pseudoElement:0}),US=St(HS),GS=ve({},ti,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),XS=St(GS),QS=ve({},ti,{data:0}),vm=St(QS),YS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},KS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},qS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ZS(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=qS[e])?!!t[e]:!1}function ap(){return ZS}var JS=ve({},Ns,{key:function(e){if(e.key){var t=YS[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Na(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?KS[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ap,charCode:function(e){return e.type==="keypress"?Na(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Na(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),e2=St(JS),t2=ve({},Gl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),xm=St(t2),n2=ve({},Ns,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ap}),r2=St(n2),o2=ve({},ti,{propertyName:0,elapsedTime:0,pseudoElement:0}),i2=St(o2),s2=ve({},Gl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),a2=St(s2),l2=[9,13,27,32],lp=Rn&&"CompositionEvent"in window,Ui=null;Rn&&"documentMode"in document&&(Ui=document.documentMode);var c2=Rn&&"TextEvent"in window&&!Ui,Jv=Rn&&(!lp||Ui&&8<Ui&&11>=Ui),wm=" ",bm=!1;function e0(e,t){switch(e){case"keyup":return l2.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function t0(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var yo=!1;function u2(e,t){switch(e){case"compositionend":return t0(t);case"keypress":return t.which!==32?null:(bm=!0,wm);case"textInput":return e=t.data,e===wm&&bm?null:e;default:return null}}function d2(e,t){if(yo)return e==="compositionend"||!lp&&e0(e,t)?(e=Zv(),_a=ip=Jn=null,yo=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Jv&&t.locale!=="ko"?null:t.data;default:return null}}var f2={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Sm(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!f2[e.type]:t==="textarea"}function n0(e,t,n,r){Ov(r),t=nl(t,"onChange"),0<t.length&&(n=new sp("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var Gi=null,as=null;function p2(e){p0(e,0)}function Xl(e){var t=wo(e);if($v(t))return e}function h2(e,t){if(e==="change")return t}var r0=!1;if(Rn){var uu;if(Rn){var du="oninput"in document;if(!du){var Cm=document.createElement("div");Cm.setAttribute("oninput","return;"),du=typeof Cm.oninput=="function"}uu=du}else uu=!1;r0=uu&&(!document.documentMode||9<document.documentMode)}function km(){Gi&&(Gi.detachEvent("onpropertychange",o0),as=Gi=null)}function o0(e){if(e.propertyName==="value"&&Xl(as)){var t=[];n0(t,as,e,ep(e)),Lv(p2,t)}}function m2(e,t,n){e==="focusin"?(km(),Gi=t,as=n,Gi.attachEvent("onpropertychange",o0)):e==="focusout"&&km()}function g2(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Xl(as)}function y2(e,t){if(e==="click")return Xl(t)}function v2(e,t){if(e==="input"||e==="change")return Xl(t)}function x2(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Xt=typeof Object.is=="function"?Object.is:x2;function ls(e,t){if(Xt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var o=n[r];if(!yd.call(t,o)||!Xt(e[o],t[o]))return!1}return!0}function jm(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function $m(e,t){var n=jm(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=jm(n)}}function i0(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?i0(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function s0(){for(var e=window,t=Ya();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Ya(e.document)}return t}function cp(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function w2(e){var t=s0(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&i0(n.ownerDocument.documentElement,n)){if(r!==null&&cp(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var o=n.textContent.length,i=Math.min(r.start,o);r=r.end===void 0?i:Math.min(r.end,o),!e.extend&&i>r&&(o=r,r=i,i=o),o=$m(n,i);var s=$m(n,r);o&&s&&(e.rangeCount!==1||e.anchorNode!==o.node||e.anchorOffset!==o.offset||e.focusNode!==s.node||e.focusOffset!==s.offset)&&(t=t.createRange(),t.setStart(o.node,o.offset),e.removeAllRanges(),i>r?(e.addRange(t),e.extend(s.node,s.offset)):(t.setEnd(s.node,s.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var b2=Rn&&"documentMode"in document&&11>=document.documentMode,vo=null,Md=null,Xi=null,Ld=!1;function Em(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Ld||vo==null||vo!==Ya(r)||(r=vo,"selectionStart"in r&&cp(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Xi&&ls(Xi,r)||(Xi=r,r=nl(Md,"onSelect"),0<r.length&&(t=new sp("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=vo)))}function oa(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var xo={animationend:oa("Animation","AnimationEnd"),animationiteration:oa("Animation","AnimationIteration"),animationstart:oa("Animation","AnimationStart"),transitionend:oa("Transition","TransitionEnd")},fu={},a0={};Rn&&(a0=document.createElement("div").style,"AnimationEvent"in window||(delete xo.animationend.animation,delete xo.animationiteration.animation,delete xo.animationstart.animation),"TransitionEvent"in window||delete xo.transitionend.transition);function Ql(e){if(fu[e])return fu[e];if(!xo[e])return e;var t=xo[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in a0)return fu[e]=t[n];return e}var l0=Ql("animationend"),c0=Ql("animationiteration"),u0=Ql("animationstart"),d0=Ql("transitionend"),f0=new Map,Pm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function mr(e,t){f0.set(e,t),Qr(t,[e])}for(var pu=0;pu<Pm.length;pu++){var hu=Pm[pu],S2=hu.toLowerCase(),C2=hu[0].toUpperCase()+hu.slice(1);mr(S2,"on"+C2)}mr(l0,"onAnimationEnd");mr(c0,"onAnimationIteration");mr(u0,"onAnimationStart");mr("dblclick","onDoubleClick");mr("focusin","onFocus");mr("focusout","onBlur");mr(d0,"onTransitionEnd");Mo("onMouseEnter",["mouseout","mouseover"]);Mo("onMouseLeave",["mouseout","mouseover"]);Mo("onPointerEnter",["pointerout","pointerover"]);Mo("onPointerLeave",["pointerout","pointerover"]);Qr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Qr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Qr("onBeforeInput",["compositionend","keypress","textInput","paste"]);Qr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Qr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Qr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Mi="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),k2=new Set("cancel close invalid load scroll toggle".split(" ").concat(Mi));function Rm(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,SS(r,t,void 0,e),e.currentTarget=null}function p0(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],o=r.event;r=r.listeners;e:{var i=void 0;if(t)for(var s=r.length-1;0<=s;s--){var a=r[s],l=a.instance,u=a.currentTarget;if(a=a.listener,l!==i&&o.isPropagationStopped())break e;Rm(o,a,u),i=l}else for(s=0;s<r.length;s++){if(a=r[s],l=a.instance,u=a.currentTarget,a=a.listener,l!==i&&o.isPropagationStopped())break e;Rm(o,a,u),i=l}}}if(qa)throw e=Td,qa=!1,Td=null,e}function fe(e,t){var n=t[Vd];n===void 0&&(n=t[Vd]=new Set);var r=e+"__bubble";n.has(r)||(h0(t,e,2,!1),n.add(r))}function mu(e,t,n){var r=0;t&&(r|=4),h0(n,e,r,t)}var ia="_reactListening"+Math.random().toString(36).slice(2);function cs(e){if(!e[ia]){e[ia]=!0,bv.forEach(function(n){n!=="selectionchange"&&(k2.has(n)||mu(n,!1,e),mu(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[ia]||(t[ia]=!0,mu("selectionchange",!1,t))}}function h0(e,t,n,r){switch(qv(t)){case 1:var o=IS;break;case 4:o=DS;break;default:o=op}n=o.bind(null,t,n,e),o=void 0,!Nd||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(o=!0),r?o!==void 0?e.addEventListener(t,n,{capture:!0,passive:o}):e.addEventListener(t,n,!0):o!==void 0?e.addEventListener(t,n,{passive:o}):e.addEventListener(t,n,!1)}function gu(e,t,n,r,o){var i=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var a=r.stateNode.containerInfo;if(a===o||a.nodeType===8&&a.parentNode===o)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&(l=s.stateNode.containerInfo,l===o||l.nodeType===8&&l.parentNode===o))return;s=s.return}for(;a!==null;){if(s=Pr(a),s===null)return;if(l=s.tag,l===5||l===6){r=i=s;continue e}a=a.parentNode}}r=r.return}Lv(function(){var u=i,d=ep(n),f=[];e:{var p=f0.get(e);if(p!==void 0){var h=sp,x=e;switch(e){case"keypress":if(Na(n)===0)break e;case"keydown":case"keyup":h=e2;break;case"focusin":x="focus",h=cu;break;case"focusout":x="blur",h=cu;break;case"beforeblur":case"afterblur":h=cu;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=ym;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=VS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=r2;break;case l0:case c0:case u0:h=US;break;case d0:h=i2;break;case"scroll":h=BS;break;case"wheel":h=a2;break;case"copy":case"cut":case"paste":h=XS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=xm}var w=(t&4)!==0,S=!w&&e==="scroll",g=w?p!==null?p+"Capture":null:p;w=[];for(var m=u,v;m!==null;){v=m;var b=v.stateNode;if(v.tag===5&&b!==null&&(v=b,g!==null&&(b=rs(m,g),b!=null&&w.push(us(m,b,v)))),S)break;m=m.return}0<w.length&&(p=new h(p,x,null,n,d),f.push({event:p,listeners:w}))}}if(!(t&7)){e:{if(p=e==="mouseover"||e==="pointerover",h=e==="mouseout"||e==="pointerout",p&&n!==Rd&&(x=n.relatedTarget||n.fromElement)&&(Pr(x)||x[_n]))break e;if((h||p)&&(p=d.window===d?d:(p=d.ownerDocument)?p.defaultView||p.parentWindow:window,h?(x=n.relatedTarget||n.toElement,h=u,x=x?Pr(x):null,x!==null&&(S=Yr(x),x!==S||x.tag!==5&&x.tag!==6)&&(x=null)):(h=null,x=u),h!==x)){if(w=ym,b="onMouseLeave",g="onMouseEnter",m="mouse",(e==="pointerout"||e==="pointerover")&&(w=xm,b="onPointerLeave",g="onPointerEnter",m="pointer"),S=h==null?p:wo(h),v=x==null?p:wo(x),p=new w(b,m+"leave",h,n,d),p.target=S,p.relatedTarget=v,b=null,Pr(d)===u&&(w=new w(g,m+"enter",x,n,d),w.target=v,w.relatedTarget=S,b=w),S=b,h&&x)t:{for(w=h,g=x,m=0,v=w;v;v=oo(v))m++;for(v=0,b=g;b;b=oo(b))v++;for(;0<m-v;)w=oo(w),m--;for(;0<v-m;)g=oo(g),v--;for(;m--;){if(w===g||g!==null&&w===g.alternate)break t;w=oo(w),g=oo(g)}w=null}else w=null;h!==null&&_m(f,p,h,w,!1),x!==null&&S!==null&&_m(f,S,x,w,!0)}}e:{if(p=u?wo(u):window,h=p.nodeName&&p.nodeName.toLowerCase(),h==="select"||h==="input"&&p.type==="file")var C=h2;else if(Sm(p))if(r0)C=v2;else{C=g2;var j=m2}else(h=p.nodeName)&&h.toLowerCase()==="input"&&(p.type==="checkbox"||p.type==="radio")&&(C=y2);if(C&&(C=C(e,u))){n0(f,C,n,d);break e}j&&j(e,p,u),e==="focusout"&&(j=p._wrapperState)&&j.controlled&&p.type==="number"&&kd(p,"number",p.value)}switch(j=u?wo(u):window,e){case"focusin":(Sm(j)||j.contentEditable==="true")&&(vo=j,Md=u,Xi=null);break;case"focusout":Xi=Md=vo=null;break;case"mousedown":Ld=!0;break;case"contextmenu":case"mouseup":case"dragend":Ld=!1,Em(f,n,d);break;case"selectionchange":if(b2)break;case"keydown":case"keyup":Em(f,n,d)}var $;if(lp)e:{switch(e){case"compositionstart":var E="onCompositionStart";break e;case"compositionend":E="onCompositionEnd";break e;case"compositionupdate":E="onCompositionUpdate";break e}E=void 0}else yo?e0(e,n)&&(E="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(E="onCompositionStart");E&&(Jv&&n.locale!=="ko"&&(yo||E!=="onCompositionStart"?E==="onCompositionEnd"&&yo&&($=Zv()):(Jn=d,ip="value"in Jn?Jn.value:Jn.textContent,yo=!0)),j=nl(u,E),0<j.length&&(E=new vm(E,e,null,n,d),f.push({event:E,listeners:j}),$?E.data=$:($=t0(n),$!==null&&(E.data=$)))),($=c2?u2(e,n):d2(e,n))&&(u=nl(u,"onBeforeInput"),0<u.length&&(d=new vm("onBeforeInput","beforeinput",null,n,d),f.push({event:d,listeners:u}),d.data=$))}p0(f,t)})}function us(e,t,n){return{instance:e,listener:t,currentTarget:n}}function nl(e,t){for(var n=t+"Capture",r=[];e!==null;){var o=e,i=o.stateNode;o.tag===5&&i!==null&&(o=i,i=rs(e,n),i!=null&&r.unshift(us(e,i,o)),i=rs(e,t),i!=null&&r.push(us(e,i,o))),e=e.return}return r}function oo(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function _m(e,t,n,r,o){for(var i=t._reactName,s=[];n!==null&&n!==r;){var a=n,l=a.alternate,u=a.stateNode;if(l!==null&&l===r)break;a.tag===5&&u!==null&&(a=u,o?(l=rs(n,i),l!=null&&s.unshift(us(n,l,a))):o||(l=rs(n,i),l!=null&&s.push(us(n,l,a)))),n=n.return}s.length!==0&&e.push({event:t,listeners:s})}var j2=/\r\n?/g,$2=/\u0000|\uFFFD/g;function Nm(e){return(typeof e=="string"?e:""+e).replace(j2,`
`).replace($2,"")}function sa(e,t,n){if(t=Nm(t),Nm(e)!==t&&n)throw Error(A(425))}function rl(){}var Id=null,Dd=null;function Bd(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Fd=typeof setTimeout=="function"?setTimeout:void 0,E2=typeof clearTimeout=="function"?clearTimeout:void 0,Tm=typeof Promise=="function"?Promise:void 0,P2=typeof queueMicrotask=="function"?queueMicrotask:typeof Tm<"u"?function(e){return Tm.resolve(null).then(e).catch(R2)}:Fd;function R2(e){setTimeout(function(){throw e})}function yu(e,t){var n=t,r=0;do{var o=n.nextSibling;if(e.removeChild(n),o&&o.nodeType===8)if(n=o.data,n==="/$"){if(r===0){e.removeChild(o),ss(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=o}while(n);ss(t)}function sr(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Om(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var ni=Math.random().toString(36).slice(2),an="__reactFiber$"+ni,ds="__reactProps$"+ni,_n="__reactContainer$"+ni,Vd="__reactEvents$"+ni,_2="__reactListeners$"+ni,N2="__reactHandles$"+ni;function Pr(e){var t=e[an];if(t)return t;for(var n=e.parentNode;n;){if(t=n[_n]||n[an]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Om(e);e!==null;){if(n=e[an])return n;e=Om(e)}return t}e=n,n=e.parentNode}return null}function Ts(e){return e=e[an]||e[_n],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function wo(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(A(33))}function Yl(e){return e[ds]||null}var Wd=[],bo=-1;function gr(e){return{current:e}}function he(e){0>bo||(e.current=Wd[bo],Wd[bo]=null,bo--)}function ue(e,t){bo++,Wd[bo]=e.current,e.current=t}var fr={},Ge=gr(fr),st=gr(!1),Ir=fr;function Lo(e,t){var n=e.type.contextTypes;if(!n)return fr;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var o={},i;for(i in n)o[i]=t[i];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=o),o}function at(e){return e=e.childContextTypes,e!=null}function ol(){he(st),he(Ge)}function Am(e,t,n){if(Ge.current!==fr)throw Error(A(168));ue(Ge,t),ue(st,n)}function m0(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var o in r)if(!(o in t))throw Error(A(108,mS(e)||"Unknown",o));return ve({},n,r)}function il(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||fr,Ir=Ge.current,ue(Ge,e),ue(st,st.current),!0}function zm(e,t,n){var r=e.stateNode;if(!r)throw Error(A(169));n?(e=m0(e,t,Ir),r.__reactInternalMemoizedMergedChildContext=e,he(st),he(Ge),ue(Ge,e)):he(st),ue(st,n)}var bn=null,Kl=!1,vu=!1;function g0(e){bn===null?bn=[e]:bn.push(e)}function T2(e){Kl=!0,g0(e)}function yr(){if(!vu&&bn!==null){vu=!0;var e=0,t=se;try{var n=bn;for(se=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}bn=null,Kl=!1}catch(o){throw bn!==null&&(bn=bn.slice(e+1)),Fv(tp,yr),o}finally{se=t,vu=!1}}return null}var So=[],Co=0,sl=null,al=0,jt=[],$t=0,Dr=null,kn=1,jn="";function Sr(e,t){So[Co++]=al,So[Co++]=sl,sl=e,al=t}function y0(e,t,n){jt[$t++]=kn,jt[$t++]=jn,jt[$t++]=Dr,Dr=e;var r=kn;e=jn;var o=32-Ht(r)-1;r&=~(1<<o),n+=1;var i=32-Ht(t)+o;if(30<i){var s=o-o%5;i=(r&(1<<s)-1).toString(32),r>>=s,o-=s,kn=1<<32-Ht(t)+o|n<<o|r,jn=i+e}else kn=1<<i|n<<o|r,jn=e}function up(e){e.return!==null&&(Sr(e,1),y0(e,1,0))}function dp(e){for(;e===sl;)sl=So[--Co],So[Co]=null,al=So[--Co],So[Co]=null;for(;e===Dr;)Dr=jt[--$t],jt[$t]=null,jn=jt[--$t],jt[$t]=null,kn=jt[--$t],jt[$t]=null}var yt=null,mt=null,me=!1,Bt=null;function v0(e,t){var n=Et(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function Mm(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,yt=e,mt=sr(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,yt=e,mt=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=Dr!==null?{id:kn,overflow:jn}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=Et(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,yt=e,mt=null,!0):!1;default:return!1}}function Hd(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Ud(e){if(me){var t=mt;if(t){var n=t;if(!Mm(e,t)){if(Hd(e))throw Error(A(418));t=sr(n.nextSibling);var r=yt;t&&Mm(e,t)?v0(r,n):(e.flags=e.flags&-4097|2,me=!1,yt=e)}}else{if(Hd(e))throw Error(A(418));e.flags=e.flags&-4097|2,me=!1,yt=e}}}function Lm(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;yt=e}function aa(e){if(e!==yt)return!1;if(!me)return Lm(e),me=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Bd(e.type,e.memoizedProps)),t&&(t=mt)){if(Hd(e))throw x0(),Error(A(418));for(;t;)v0(e,t),t=sr(t.nextSibling)}if(Lm(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(A(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){mt=sr(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}mt=null}}else mt=yt?sr(e.stateNode.nextSibling):null;return!0}function x0(){for(var e=mt;e;)e=sr(e.nextSibling)}function Io(){mt=yt=null,me=!1}function fp(e){Bt===null?Bt=[e]:Bt.push(e)}var O2=zn.ReactCurrentBatchConfig;function ji(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(A(309));var r=n.stateNode}if(!r)throw Error(A(147,e));var o=r,i=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===i?t.ref:(t=function(s){var a=o.refs;s===null?delete a[i]:a[i]=s},t._stringRef=i,t)}if(typeof e!="string")throw Error(A(284));if(!n._owner)throw Error(A(290,e))}return e}function la(e,t){throw e=Object.prototype.toString.call(t),Error(A(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Im(e){var t=e._init;return t(e._payload)}function w0(e){function t(g,m){if(e){var v=g.deletions;v===null?(g.deletions=[m],g.flags|=16):v.push(m)}}function n(g,m){if(!e)return null;for(;m!==null;)t(g,m),m=m.sibling;return null}function r(g,m){for(g=new Map;m!==null;)m.key!==null?g.set(m.key,m):g.set(m.index,m),m=m.sibling;return g}function o(g,m){return g=ur(g,m),g.index=0,g.sibling=null,g}function i(g,m,v){return g.index=v,e?(v=g.alternate,v!==null?(v=v.index,v<m?(g.flags|=2,m):v):(g.flags|=2,m)):(g.flags|=1048576,m)}function s(g){return e&&g.alternate===null&&(g.flags|=2),g}function a(g,m,v,b){return m===null||m.tag!==6?(m=ju(v,g.mode,b),m.return=g,m):(m=o(m,v),m.return=g,m)}function l(g,m,v,b){var C=v.type;return C===go?d(g,m,v.props.children,b,v.key):m!==null&&(m.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===Qn&&Im(C)===m.type)?(b=o(m,v.props),b.ref=ji(g,m,v),b.return=g,b):(b=Ia(v.type,v.key,v.props,null,g.mode,b),b.ref=ji(g,m,v),b.return=g,b)}function u(g,m,v,b){return m===null||m.tag!==4||m.stateNode.containerInfo!==v.containerInfo||m.stateNode.implementation!==v.implementation?(m=$u(v,g.mode,b),m.return=g,m):(m=o(m,v.children||[]),m.return=g,m)}function d(g,m,v,b,C){return m===null||m.tag!==7?(m=Or(v,g.mode,b,C),m.return=g,m):(m=o(m,v),m.return=g,m)}function f(g,m,v){if(typeof m=="string"&&m!==""||typeof m=="number")return m=ju(""+m,g.mode,v),m.return=g,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case qs:return v=Ia(m.type,m.key,m.props,null,g.mode,v),v.ref=ji(g,null,m),v.return=g,v;case mo:return m=$u(m,g.mode,v),m.return=g,m;case Qn:var b=m._init;return f(g,b(m._payload),v)}if(Ai(m)||wi(m))return m=Or(m,g.mode,v,null),m.return=g,m;la(g,m)}return null}function p(g,m,v,b){var C=m!==null?m.key:null;if(typeof v=="string"&&v!==""||typeof v=="number")return C!==null?null:a(g,m,""+v,b);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case qs:return v.key===C?l(g,m,v,b):null;case mo:return v.key===C?u(g,m,v,b):null;case Qn:return C=v._init,p(g,m,C(v._payload),b)}if(Ai(v)||wi(v))return C!==null?null:d(g,m,v,b,null);la(g,v)}return null}function h(g,m,v,b,C){if(typeof b=="string"&&b!==""||typeof b=="number")return g=g.get(v)||null,a(m,g,""+b,C);if(typeof b=="object"&&b!==null){switch(b.$$typeof){case qs:return g=g.get(b.key===null?v:b.key)||null,l(m,g,b,C);case mo:return g=g.get(b.key===null?v:b.key)||null,u(m,g,b,C);case Qn:var j=b._init;return h(g,m,v,j(b._payload),C)}if(Ai(b)||wi(b))return g=g.get(v)||null,d(m,g,b,C,null);la(m,b)}return null}function x(g,m,v,b){for(var C=null,j=null,$=m,E=m=0,R=null;$!==null&&E<v.length;E++){$.index>E?(R=$,$=null):R=$.sibling;var _=p(g,$,v[E],b);if(_===null){$===null&&($=R);break}e&&$&&_.alternate===null&&t(g,$),m=i(_,m,E),j===null?C=_:j.sibling=_,j=_,$=R}if(E===v.length)return n(g,$),me&&Sr(g,E),C;if($===null){for(;E<v.length;E++)$=f(g,v[E],b),$!==null&&(m=i($,m,E),j===null?C=$:j.sibling=$,j=$);return me&&Sr(g,E),C}for($=r(g,$);E<v.length;E++)R=h($,g,E,v[E],b),R!==null&&(e&&R.alternate!==null&&$.delete(R.key===null?E:R.key),m=i(R,m,E),j===null?C=R:j.sibling=R,j=R);return e&&$.forEach(function(D){return t(g,D)}),me&&Sr(g,E),C}function w(g,m,v,b){var C=wi(v);if(typeof C!="function")throw Error(A(150));if(v=C.call(v),v==null)throw Error(A(151));for(var j=C=null,$=m,E=m=0,R=null,_=v.next();$!==null&&!_.done;E++,_=v.next()){$.index>E?(R=$,$=null):R=$.sibling;var D=p(g,$,_.value,b);if(D===null){$===null&&($=R);break}e&&$&&D.alternate===null&&t(g,$),m=i(D,m,E),j===null?C=D:j.sibling=D,j=D,$=R}if(_.done)return n(g,$),me&&Sr(g,E),C;if($===null){for(;!_.done;E++,_=v.next())_=f(g,_.value,b),_!==null&&(m=i(_,m,E),j===null?C=_:j.sibling=_,j=_);return me&&Sr(g,E),C}for($=r(g,$);!_.done;E++,_=v.next())_=h($,g,E,_.value,b),_!==null&&(e&&_.alternate!==null&&$.delete(_.key===null?E:_.key),m=i(_,m,E),j===null?C=_:j.sibling=_,j=_);return e&&$.forEach(function(I){return t(g,I)}),me&&Sr(g,E),C}function S(g,m,v,b){if(typeof v=="object"&&v!==null&&v.type===go&&v.key===null&&(v=v.props.children),typeof v=="object"&&v!==null){switch(v.$$typeof){case qs:e:{for(var C=v.key,j=m;j!==null;){if(j.key===C){if(C=v.type,C===go){if(j.tag===7){n(g,j.sibling),m=o(j,v.props.children),m.return=g,g=m;break e}}else if(j.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===Qn&&Im(C)===j.type){n(g,j.sibling),m=o(j,v.props),m.ref=ji(g,j,v),m.return=g,g=m;break e}n(g,j);break}else t(g,j);j=j.sibling}v.type===go?(m=Or(v.props.children,g.mode,b,v.key),m.return=g,g=m):(b=Ia(v.type,v.key,v.props,null,g.mode,b),b.ref=ji(g,m,v),b.return=g,g=b)}return s(g);case mo:e:{for(j=v.key;m!==null;){if(m.key===j)if(m.tag===4&&m.stateNode.containerInfo===v.containerInfo&&m.stateNode.implementation===v.implementation){n(g,m.sibling),m=o(m,v.children||[]),m.return=g,g=m;break e}else{n(g,m);break}else t(g,m);m=m.sibling}m=$u(v,g.mode,b),m.return=g,g=m}return s(g);case Qn:return j=v._init,S(g,m,j(v._payload),b)}if(Ai(v))return x(g,m,v,b);if(wi(v))return w(g,m,v,b);la(g,v)}return typeof v=="string"&&v!==""||typeof v=="number"?(v=""+v,m!==null&&m.tag===6?(n(g,m.sibling),m=o(m,v),m.return=g,g=m):(n(g,m),m=ju(v,g.mode,b),m.return=g,g=m),s(g)):n(g,m)}return S}var Do=w0(!0),b0=w0(!1),ll=gr(null),cl=null,ko=null,pp=null;function hp(){pp=ko=cl=null}function mp(e){var t=ll.current;he(ll),e._currentValue=t}function Gd(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function No(e,t){cl=e,pp=ko=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(it=!0),e.firstContext=null)}function Rt(e){var t=e._currentValue;if(pp!==e)if(e={context:e,memoizedValue:t,next:null},ko===null){if(cl===null)throw Error(A(308));ko=e,cl.dependencies={lanes:0,firstContext:e}}else ko=ko.next=e;return t}var Rr=null;function gp(e){Rr===null?Rr=[e]:Rr.push(e)}function S0(e,t,n,r){var o=t.interleaved;return o===null?(n.next=n,gp(t)):(n.next=o.next,o.next=n),t.interleaved=n,Nn(e,r)}function Nn(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var Yn=!1;function yp(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function C0(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function En(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function ar(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,re&2){var o=r.pending;return o===null?t.next=t:(t.next=o.next,o.next=t),r.pending=t,Nn(e,n)}return o=r.interleaved,o===null?(t.next=t,gp(r)):(t.next=o.next,o.next=t),r.interleaved=t,Nn(e,n)}function Ta(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,np(e,n)}}function Dm(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var o=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var s={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};i===null?o=i=s:i=i.next=s,n=n.next}while(n!==null);i===null?o=i=t:i=i.next=t}else o=i=t;n={baseState:r.baseState,firstBaseUpdate:o,lastBaseUpdate:i,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function ul(e,t,n,r){var o=e.updateQueue;Yn=!1;var i=o.firstBaseUpdate,s=o.lastBaseUpdate,a=o.shared.pending;if(a!==null){o.shared.pending=null;var l=a,u=l.next;l.next=null,s===null?i=u:s.next=u,s=l;var d=e.alternate;d!==null&&(d=d.updateQueue,a=d.lastBaseUpdate,a!==s&&(a===null?d.firstBaseUpdate=u:a.next=u,d.lastBaseUpdate=l))}if(i!==null){var f=o.baseState;s=0,d=u=l=null,a=i;do{var p=a.lane,h=a.eventTime;if((r&p)===p){d!==null&&(d=d.next={eventTime:h,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var x=e,w=a;switch(p=t,h=n,w.tag){case 1:if(x=w.payload,typeof x=="function"){f=x.call(h,f,p);break e}f=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=w.payload,p=typeof x=="function"?x.call(h,f,p):x,p==null)break e;f=ve({},f,p);break e;case 2:Yn=!0}}a.callback!==null&&a.lane!==0&&(e.flags|=64,p=o.effects,p===null?o.effects=[a]:p.push(a))}else h={eventTime:h,lane:p,tag:a.tag,payload:a.payload,callback:a.callback,next:null},d===null?(u=d=h,l=f):d=d.next=h,s|=p;if(a=a.next,a===null){if(a=o.shared.pending,a===null)break;p=a,a=p.next,p.next=null,o.lastBaseUpdate=p,o.shared.pending=null}}while(!0);if(d===null&&(l=f),o.baseState=l,o.firstBaseUpdate=u,o.lastBaseUpdate=d,t=o.shared.interleaved,t!==null){o=t;do s|=o.lane,o=o.next;while(o!==t)}else i===null&&(o.shared.lanes=0);Fr|=s,e.lanes=s,e.memoizedState=f}}function Bm(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],o=r.callback;if(o!==null){if(r.callback=null,r=n,typeof o!="function")throw Error(A(191,o));o.call(r)}}}var Os={},un=gr(Os),fs=gr(Os),ps=gr(Os);function _r(e){if(e===Os)throw Error(A(174));return e}function vp(e,t){switch(ue(ps,t),ue(fs,e),ue(un,Os),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:$d(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=$d(t,e)}he(un),ue(un,t)}function Bo(){he(un),he(fs),he(ps)}function k0(e){_r(ps.current);var t=_r(un.current),n=$d(t,e.type);t!==n&&(ue(fs,e),ue(un,n))}function xp(e){fs.current===e&&(he(un),he(fs))}var ge=gr(0);function dl(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var xu=[];function wp(){for(var e=0;e<xu.length;e++)xu[e]._workInProgressVersionPrimary=null;xu.length=0}var Oa=zn.ReactCurrentDispatcher,wu=zn.ReactCurrentBatchConfig,Br=0,ye=null,Pe=null,Te=null,fl=!1,Qi=!1,hs=0,A2=0;function Ve(){throw Error(A(321))}function bp(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Xt(e[n],t[n]))return!1;return!0}function Sp(e,t,n,r,o,i){if(Br=i,ye=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Oa.current=e===null||e.memoizedState===null?I2:D2,e=n(r,o),Qi){i=0;do{if(Qi=!1,hs=0,25<=i)throw Error(A(301));i+=1,Te=Pe=null,t.updateQueue=null,Oa.current=B2,e=n(r,o)}while(Qi)}if(Oa.current=pl,t=Pe!==null&&Pe.next!==null,Br=0,Te=Pe=ye=null,fl=!1,t)throw Error(A(300));return e}function Cp(){var e=hs!==0;return hs=0,e}function on(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Te===null?ye.memoizedState=Te=e:Te=Te.next=e,Te}function _t(){if(Pe===null){var e=ye.alternate;e=e!==null?e.memoizedState:null}else e=Pe.next;var t=Te===null?ye.memoizedState:Te.next;if(t!==null)Te=t,Pe=e;else{if(e===null)throw Error(A(310));Pe=e,e={memoizedState:Pe.memoizedState,baseState:Pe.baseState,baseQueue:Pe.baseQueue,queue:Pe.queue,next:null},Te===null?ye.memoizedState=Te=e:Te=Te.next=e}return Te}function ms(e,t){return typeof t=="function"?t(e):t}function bu(e){var t=_t(),n=t.queue;if(n===null)throw Error(A(311));n.lastRenderedReducer=e;var r=Pe,o=r.baseQueue,i=n.pending;if(i!==null){if(o!==null){var s=o.next;o.next=i.next,i.next=s}r.baseQueue=o=i,n.pending=null}if(o!==null){i=o.next,r=r.baseState;var a=s=null,l=null,u=i;do{var d=u.lane;if((Br&d)===d)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),r=u.hasEagerState?u.eagerState:e(r,u.action);else{var f={lane:d,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(a=l=f,s=r):l=l.next=f,ye.lanes|=d,Fr|=d}u=u.next}while(u!==null&&u!==i);l===null?s=r:l.next=a,Xt(r,t.memoizedState)||(it=!0),t.memoizedState=r,t.baseState=s,t.baseQueue=l,n.lastRenderedState=r}if(e=n.interleaved,e!==null){o=e;do i=o.lane,ye.lanes|=i,Fr|=i,o=o.next;while(o!==e)}else o===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function Su(e){var t=_t(),n=t.queue;if(n===null)throw Error(A(311));n.lastRenderedReducer=e;var r=n.dispatch,o=n.pending,i=t.memoizedState;if(o!==null){n.pending=null;var s=o=o.next;do i=e(i,s.action),s=s.next;while(s!==o);Xt(i,t.memoizedState)||(it=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),n.lastRenderedState=i}return[i,r]}function j0(){}function $0(e,t){var n=ye,r=_t(),o=t(),i=!Xt(r.memoizedState,o);if(i&&(r.memoizedState=o,it=!0),r=r.queue,kp(R0.bind(null,n,r,e),[e]),r.getSnapshot!==t||i||Te!==null&&Te.memoizedState.tag&1){if(n.flags|=2048,gs(9,P0.bind(null,n,r,o,t),void 0,null),Oe===null)throw Error(A(349));Br&30||E0(n,t,o)}return o}function E0(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=ye.updateQueue,t===null?(t={lastEffect:null,stores:null},ye.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function P0(e,t,n,r){t.value=n,t.getSnapshot=r,_0(t)&&N0(e)}function R0(e,t,n){return n(function(){_0(t)&&N0(e)})}function _0(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Xt(e,n)}catch{return!0}}function N0(e){var t=Nn(e,1);t!==null&&Ut(t,e,1,-1)}function Fm(e){var t=on();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ms,lastRenderedState:e},t.queue=e,e=e.dispatch=L2.bind(null,ye,e),[t.memoizedState,e]}function gs(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=ye.updateQueue,t===null?(t={lastEffect:null,stores:null},ye.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function T0(){return _t().memoizedState}function Aa(e,t,n,r){var o=on();ye.flags|=e,o.memoizedState=gs(1|t,n,void 0,r===void 0?null:r)}function ql(e,t,n,r){var o=_t();r=r===void 0?null:r;var i=void 0;if(Pe!==null){var s=Pe.memoizedState;if(i=s.destroy,r!==null&&bp(r,s.deps)){o.memoizedState=gs(t,n,i,r);return}}ye.flags|=e,o.memoizedState=gs(1|t,n,i,r)}function Vm(e,t){return Aa(8390656,8,e,t)}function kp(e,t){return ql(2048,8,e,t)}function O0(e,t){return ql(4,2,e,t)}function A0(e,t){return ql(4,4,e,t)}function z0(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function M0(e,t,n){return n=n!=null?n.concat([e]):null,ql(4,4,z0.bind(null,t,e),n)}function jp(){}function L0(e,t){var n=_t();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&bp(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function I0(e,t){var n=_t();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&bp(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function D0(e,t,n){return Br&21?(Xt(n,t)||(n=Hv(),ye.lanes|=n,Fr|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,it=!0),e.memoizedState=n)}function z2(e,t){var n=se;se=n!==0&&4>n?n:4,e(!0);var r=wu.transition;wu.transition={};try{e(!1),t()}finally{se=n,wu.transition=r}}function B0(){return _t().memoizedState}function M2(e,t,n){var r=cr(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},F0(e))V0(t,n);else if(n=S0(e,t,n,r),n!==null){var o=Ze();Ut(n,e,r,o),W0(n,t,r)}}function L2(e,t,n){var r=cr(e),o={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(F0(e))V0(t,o);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var s=t.lastRenderedState,a=i(s,n);if(o.hasEagerState=!0,o.eagerState=a,Xt(a,s)){var l=t.interleaved;l===null?(o.next=o,gp(t)):(o.next=l.next,l.next=o),t.interleaved=o;return}}catch{}finally{}n=S0(e,t,o,r),n!==null&&(o=Ze(),Ut(n,e,r,o),W0(n,t,r))}}function F0(e){var t=e.alternate;return e===ye||t!==null&&t===ye}function V0(e,t){Qi=fl=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function W0(e,t,n){if(n&4194240){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,np(e,n)}}var pl={readContext:Rt,useCallback:Ve,useContext:Ve,useEffect:Ve,useImperativeHandle:Ve,useInsertionEffect:Ve,useLayoutEffect:Ve,useMemo:Ve,useReducer:Ve,useRef:Ve,useState:Ve,useDebugValue:Ve,useDeferredValue:Ve,useTransition:Ve,useMutableSource:Ve,useSyncExternalStore:Ve,useId:Ve,unstable_isNewReconciler:!1},I2={readContext:Rt,useCallback:function(e,t){return on().memoizedState=[e,t===void 0?null:t],e},useContext:Rt,useEffect:Vm,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Aa(4194308,4,z0.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Aa(4194308,4,e,t)},useInsertionEffect:function(e,t){return Aa(4,2,e,t)},useMemo:function(e,t){var n=on();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=on();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=M2.bind(null,ye,e),[r.memoizedState,e]},useRef:function(e){var t=on();return e={current:e},t.memoizedState=e},useState:Fm,useDebugValue:jp,useDeferredValue:function(e){return on().memoizedState=e},useTransition:function(){var e=Fm(!1),t=e[0];return e=z2.bind(null,e[1]),on().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=ye,o=on();if(me){if(n===void 0)throw Error(A(407));n=n()}else{if(n=t(),Oe===null)throw Error(A(349));Br&30||E0(r,t,n)}o.memoizedState=n;var i={value:n,getSnapshot:t};return o.queue=i,Vm(R0.bind(null,r,i,e),[e]),r.flags|=2048,gs(9,P0.bind(null,r,i,n,t),void 0,null),n},useId:function(){var e=on(),t=Oe.identifierPrefix;if(me){var n=jn,r=kn;n=(r&~(1<<32-Ht(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=hs++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=A2++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},D2={readContext:Rt,useCallback:L0,useContext:Rt,useEffect:kp,useImperativeHandle:M0,useInsertionEffect:O0,useLayoutEffect:A0,useMemo:I0,useReducer:bu,useRef:T0,useState:function(){return bu(ms)},useDebugValue:jp,useDeferredValue:function(e){var t=_t();return D0(t,Pe.memoizedState,e)},useTransition:function(){var e=bu(ms)[0],t=_t().memoizedState;return[e,t]},useMutableSource:j0,useSyncExternalStore:$0,useId:B0,unstable_isNewReconciler:!1},B2={readContext:Rt,useCallback:L0,useContext:Rt,useEffect:kp,useImperativeHandle:M0,useInsertionEffect:O0,useLayoutEffect:A0,useMemo:I0,useReducer:Su,useRef:T0,useState:function(){return Su(ms)},useDebugValue:jp,useDeferredValue:function(e){var t=_t();return Pe===null?t.memoizedState=e:D0(t,Pe.memoizedState,e)},useTransition:function(){var e=Su(ms)[0],t=_t().memoizedState;return[e,t]},useMutableSource:j0,useSyncExternalStore:$0,useId:B0,unstable_isNewReconciler:!1};function Lt(e,t){if(e&&e.defaultProps){t=ve({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function Xd(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:ve({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Zl={isMounted:function(e){return(e=e._reactInternals)?Yr(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=Ze(),o=cr(e),i=En(r,o);i.payload=t,n!=null&&(i.callback=n),t=ar(e,i,o),t!==null&&(Ut(t,e,o,r),Ta(t,e,o))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=Ze(),o=cr(e),i=En(r,o);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=ar(e,i,o),t!==null&&(Ut(t,e,o,r),Ta(t,e,o))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Ze(),r=cr(e),o=En(n,r);o.tag=2,t!=null&&(o.callback=t),t=ar(e,o,r),t!==null&&(Ut(t,e,r,n),Ta(t,e,r))}};function Wm(e,t,n,r,o,i,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,i,s):t.prototype&&t.prototype.isPureReactComponent?!ls(n,r)||!ls(o,i):!0}function H0(e,t,n){var r=!1,o=fr,i=t.contextType;return typeof i=="object"&&i!==null?i=Rt(i):(o=at(t)?Ir:Ge.current,r=t.contextTypes,i=(r=r!=null)?Lo(e,o):fr),t=new t(n,i),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=Zl,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=o,e.__reactInternalMemoizedMaskedChildContext=i),t}function Hm(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Zl.enqueueReplaceState(t,t.state,null)}function Qd(e,t,n,r){var o=e.stateNode;o.props=n,o.state=e.memoizedState,o.refs={},yp(e);var i=t.contextType;typeof i=="object"&&i!==null?o.context=Rt(i):(i=at(t)?Ir:Ge.current,o.context=Lo(e,i)),o.state=e.memoizedState,i=t.getDerivedStateFromProps,typeof i=="function"&&(Xd(e,t,i,n),o.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(t=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),t!==o.state&&Zl.enqueueReplaceState(o,o.state,null),ul(e,n,o,r),o.state=e.memoizedState),typeof o.componentDidMount=="function"&&(e.flags|=4194308)}function Fo(e,t){try{var n="",r=t;do n+=hS(r),r=r.return;while(r);var o=n}catch(i){o=`
Error generating stack: `+i.message+`
`+i.stack}return{value:e,source:t,stack:o,digest:null}}function Cu(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function Yd(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var F2=typeof WeakMap=="function"?WeakMap:Map;function U0(e,t,n){n=En(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){ml||(ml=!0,sf=r),Yd(e,t)},n}function G0(e,t,n){n=En(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var o=t.value;n.payload=function(){return r(o)},n.callback=function(){Yd(e,t)}}var i=e.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(n.callback=function(){Yd(e,t),typeof r!="function"&&(lr===null?lr=new Set([this]):lr.add(this));var s=t.stack;this.componentDidCatch(t.value,{componentStack:s!==null?s:""})}),n}function Um(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new F2;var o=new Set;r.set(t,o)}else o=r.get(t),o===void 0&&(o=new Set,r.set(t,o));o.has(n)||(o.add(n),e=tC.bind(null,e,t,n),t.then(e,e))}function Gm(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Xm(e,t,n,r,o){return e.mode&1?(e.flags|=65536,e.lanes=o,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=En(-1,1),t.tag=2,ar(n,t,1))),n.lanes|=1),e)}var V2=zn.ReactCurrentOwner,it=!1;function Ke(e,t,n,r){t.child=e===null?b0(t,null,n,r):Do(t,e.child,n,r)}function Qm(e,t,n,r,o){n=n.render;var i=t.ref;return No(t,o),r=Sp(e,t,n,r,i,o),n=Cp(),e!==null&&!it?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,Tn(e,t,o)):(me&&n&&up(t),t.flags|=1,Ke(e,t,r,o),t.child)}function Ym(e,t,n,r,o){if(e===null){var i=n.type;return typeof i=="function"&&!Op(i)&&i.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=i,X0(e,t,i,r,o)):(e=Ia(n.type,null,r,t,t.mode,o),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!(e.lanes&o)){var s=i.memoizedProps;if(n=n.compare,n=n!==null?n:ls,n(s,r)&&e.ref===t.ref)return Tn(e,t,o)}return t.flags|=1,e=ur(i,r),e.ref=t.ref,e.return=t,t.child=e}function X0(e,t,n,r,o){if(e!==null){var i=e.memoizedProps;if(ls(i,r)&&e.ref===t.ref)if(it=!1,t.pendingProps=r=i,(e.lanes&o)!==0)e.flags&131072&&(it=!0);else return t.lanes=e.lanes,Tn(e,t,o)}return Kd(e,t,n,r,o)}function Q0(e,t,n){var r=t.pendingProps,o=r.children,i=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},ue($o,ht),ht|=n;else{if(!(n&1073741824))return e=i!==null?i.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,ue($o,ht),ht|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=i!==null?i.baseLanes:n,ue($o,ht),ht|=r}else i!==null?(r=i.baseLanes|n,t.memoizedState=null):r=n,ue($o,ht),ht|=r;return Ke(e,t,o,n),t.child}function Y0(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Kd(e,t,n,r,o){var i=at(n)?Ir:Ge.current;return i=Lo(t,i),No(t,o),n=Sp(e,t,n,r,i,o),r=Cp(),e!==null&&!it?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,Tn(e,t,o)):(me&&r&&up(t),t.flags|=1,Ke(e,t,n,o),t.child)}function Km(e,t,n,r,o){if(at(n)){var i=!0;il(t)}else i=!1;if(No(t,o),t.stateNode===null)za(e,t),H0(t,n,r),Qd(t,n,r,o),r=!0;else if(e===null){var s=t.stateNode,a=t.memoizedProps;s.props=a;var l=s.context,u=n.contextType;typeof u=="object"&&u!==null?u=Rt(u):(u=at(n)?Ir:Ge.current,u=Lo(t,u));var d=n.getDerivedStateFromProps,f=typeof d=="function"||typeof s.getSnapshotBeforeUpdate=="function";f||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(a!==r||l!==u)&&Hm(t,s,r,u),Yn=!1;var p=t.memoizedState;s.state=p,ul(t,r,s,o),l=t.memoizedState,a!==r||p!==l||st.current||Yn?(typeof d=="function"&&(Xd(t,n,d,r),l=t.memoizedState),(a=Yn||Wm(t,n,a,r,p,l,u))?(f||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(t.flags|=4194308)):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),s.props=r,s.state=l,s.context=u,r=a):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{s=t.stateNode,C0(e,t),a=t.memoizedProps,u=t.type===t.elementType?a:Lt(t.type,a),s.props=u,f=t.pendingProps,p=s.context,l=n.contextType,typeof l=="object"&&l!==null?l=Rt(l):(l=at(n)?Ir:Ge.current,l=Lo(t,l));var h=n.getDerivedStateFromProps;(d=typeof h=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(a!==f||p!==l)&&Hm(t,s,r,l),Yn=!1,p=t.memoizedState,s.state=p,ul(t,r,s,o);var x=t.memoizedState;a!==f||p!==x||st.current||Yn?(typeof h=="function"&&(Xd(t,n,h,r),x=t.memoizedState),(u=Yn||Wm(t,n,u,r,p,x,l)||!1)?(d||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(r,x,l),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(r,x,l)),typeof s.componentDidUpdate=="function"&&(t.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof s.componentDidUpdate!="function"||a===e.memoizedProps&&p===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||a===e.memoizedProps&&p===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=x),s.props=r,s.state=x,s.context=l,r=u):(typeof s.componentDidUpdate!="function"||a===e.memoizedProps&&p===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||a===e.memoizedProps&&p===e.memoizedState||(t.flags|=1024),r=!1)}return qd(e,t,n,r,i,o)}function qd(e,t,n,r,o,i){Y0(e,t);var s=(t.flags&128)!==0;if(!r&&!s)return o&&zm(t,n,!1),Tn(e,t,i);r=t.stateNode,V2.current=t;var a=s&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&s?(t.child=Do(t,e.child,null,i),t.child=Do(t,null,a,i)):Ke(e,t,a,i),t.memoizedState=r.state,o&&zm(t,n,!0),t.child}function K0(e){var t=e.stateNode;t.pendingContext?Am(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Am(e,t.context,!1),vp(e,t.containerInfo)}function qm(e,t,n,r,o){return Io(),fp(o),t.flags|=256,Ke(e,t,n,r),t.child}var Zd={dehydrated:null,treeContext:null,retryLane:0};function Jd(e){return{baseLanes:e,cachePool:null,transitions:null}}function q0(e,t,n){var r=t.pendingProps,o=ge.current,i=!1,s=(t.flags&128)!==0,a;if((a=s)||(a=e!==null&&e.memoizedState===null?!1:(o&2)!==0),a?(i=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(o|=1),ue(ge,o&1),e===null)return Ud(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(s=r.children,e=r.fallback,i?(r=t.mode,i=t.child,s={mode:"hidden",children:s},!(r&1)&&i!==null?(i.childLanes=0,i.pendingProps=s):i=tc(s,r,0,null),e=Or(e,r,n,null),i.return=t,e.return=t,i.sibling=e,t.child=i,t.child.memoizedState=Jd(n),t.memoizedState=Zd,e):$p(t,s));if(o=e.memoizedState,o!==null&&(a=o.dehydrated,a!==null))return W2(e,t,s,r,a,o,n);if(i){i=r.fallback,s=t.mode,o=e.child,a=o.sibling;var l={mode:"hidden",children:r.children};return!(s&1)&&t.child!==o?(r=t.child,r.childLanes=0,r.pendingProps=l,t.deletions=null):(r=ur(o,l),r.subtreeFlags=o.subtreeFlags&14680064),a!==null?i=ur(a,i):(i=Or(i,s,n,null),i.flags|=2),i.return=t,r.return=t,r.sibling=i,t.child=r,r=i,i=t.child,s=e.child.memoizedState,s=s===null?Jd(n):{baseLanes:s.baseLanes|n,cachePool:null,transitions:s.transitions},i.memoizedState=s,i.childLanes=e.childLanes&~n,t.memoizedState=Zd,r}return i=e.child,e=i.sibling,r=ur(i,{mode:"visible",children:r.children}),!(t.mode&1)&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function $p(e,t){return t=tc({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function ca(e,t,n,r){return r!==null&&fp(r),Do(t,e.child,null,n),e=$p(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function W2(e,t,n,r,o,i,s){if(n)return t.flags&256?(t.flags&=-257,r=Cu(Error(A(422))),ca(e,t,s,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(i=r.fallback,o=t.mode,r=tc({mode:"visible",children:r.children},o,0,null),i=Or(i,o,s,null),i.flags|=2,r.return=t,i.return=t,r.sibling=i,t.child=r,t.mode&1&&Do(t,e.child,null,s),t.child.memoizedState=Jd(s),t.memoizedState=Zd,i);if(!(t.mode&1))return ca(e,t,s,null);if(o.data==="$!"){if(r=o.nextSibling&&o.nextSibling.dataset,r)var a=r.dgst;return r=a,i=Error(A(419)),r=Cu(i,r,void 0),ca(e,t,s,r)}if(a=(s&e.childLanes)!==0,it||a){if(r=Oe,r!==null){switch(s&-s){case 4:o=2;break;case 16:o=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:o=32;break;case 536870912:o=268435456;break;default:o=0}o=o&(r.suspendedLanes|s)?0:o,o!==0&&o!==i.retryLane&&(i.retryLane=o,Nn(e,o),Ut(r,e,o,-1))}return Tp(),r=Cu(Error(A(421))),ca(e,t,s,r)}return o.data==="$?"?(t.flags|=128,t.child=e.child,t=nC.bind(null,e),o._reactRetry=t,null):(e=i.treeContext,mt=sr(o.nextSibling),yt=t,me=!0,Bt=null,e!==null&&(jt[$t++]=kn,jt[$t++]=jn,jt[$t++]=Dr,kn=e.id,jn=e.overflow,Dr=t),t=$p(t,r.children),t.flags|=4096,t)}function Zm(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Gd(e.return,t,n)}function ku(e,t,n,r,o){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:o}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=n,i.tailMode=o)}function Z0(e,t,n){var r=t.pendingProps,o=r.revealOrder,i=r.tail;if(Ke(e,t,r.children,n),r=ge.current,r&2)r=r&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Zm(e,n,t);else if(e.tag===19)Zm(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(ue(ge,r),!(t.mode&1))t.memoizedState=null;else switch(o){case"forwards":for(n=t.child,o=null;n!==null;)e=n.alternate,e!==null&&dl(e)===null&&(o=n),n=n.sibling;n=o,n===null?(o=t.child,t.child=null):(o=n.sibling,n.sibling=null),ku(t,!1,o,n,i);break;case"backwards":for(n=null,o=t.child,t.child=null;o!==null;){if(e=o.alternate,e!==null&&dl(e)===null){t.child=o;break}e=o.sibling,o.sibling=n,n=o,o=e}ku(t,!0,n,null,i);break;case"together":ku(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function za(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Tn(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Fr|=t.lanes,!(n&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(A(153));if(t.child!==null){for(e=t.child,n=ur(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=ur(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function H2(e,t,n){switch(t.tag){case 3:K0(t),Io();break;case 5:k0(t);break;case 1:at(t.type)&&il(t);break;case 4:vp(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,o=t.memoizedProps.value;ue(ll,r._currentValue),r._currentValue=o;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(ue(ge,ge.current&1),t.flags|=128,null):n&t.child.childLanes?q0(e,t,n):(ue(ge,ge.current&1),e=Tn(e,t,n),e!==null?e.sibling:null);ue(ge,ge.current&1);break;case 19:if(r=(n&t.childLanes)!==0,e.flags&128){if(r)return Z0(e,t,n);t.flags|=128}if(o=t.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),ue(ge,ge.current),r)break;return null;case 22:case 23:return t.lanes=0,Q0(e,t,n)}return Tn(e,t,n)}var J0,ef,ex,tx;J0=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};ef=function(){};ex=function(e,t,n,r){var o=e.memoizedProps;if(o!==r){e=t.stateNode,_r(un.current);var i=null;switch(n){case"input":o=Sd(e,o),r=Sd(e,r),i=[];break;case"select":o=ve({},o,{value:void 0}),r=ve({},r,{value:void 0}),i=[];break;case"textarea":o=jd(e,o),r=jd(e,r),i=[];break;default:typeof o.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=rl)}Ed(n,r);var s;n=null;for(u in o)if(!r.hasOwnProperty(u)&&o.hasOwnProperty(u)&&o[u]!=null)if(u==="style"){var a=o[u];for(s in a)a.hasOwnProperty(s)&&(n||(n={}),n[s]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(ts.hasOwnProperty(u)?i||(i=[]):(i=i||[]).push(u,null));for(u in r){var l=r[u];if(a=o!=null?o[u]:void 0,r.hasOwnProperty(u)&&l!==a&&(l!=null||a!=null))if(u==="style")if(a){for(s in a)!a.hasOwnProperty(s)||l&&l.hasOwnProperty(s)||(n||(n={}),n[s]="");for(s in l)l.hasOwnProperty(s)&&a[s]!==l[s]&&(n||(n={}),n[s]=l[s])}else n||(i||(i=[]),i.push(u,n)),n=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(i=i||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(i=i||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(ts.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&fe("scroll",e),i||a===l||(i=[])):(i=i||[]).push(u,l))}n&&(i=i||[]).push("style",n);var u=i;(t.updateQueue=u)&&(t.flags|=4)}};tx=function(e,t,n,r){n!==r&&(t.flags|=4)};function $i(e,t){if(!me)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function We(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags&14680064,r|=o.flags&14680064,o.return=e,o=o.sibling;else for(o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags,r|=o.flags,o.return=e,o=o.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function U2(e,t,n){var r=t.pendingProps;switch(dp(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return We(t),null;case 1:return at(t.type)&&ol(),We(t),null;case 3:return r=t.stateNode,Bo(),he(st),he(Ge),wp(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(aa(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Bt!==null&&(cf(Bt),Bt=null))),ef(e,t),We(t),null;case 5:xp(t);var o=_r(ps.current);if(n=t.type,e!==null&&t.stateNode!=null)ex(e,t,n,r,o),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(A(166));return We(t),null}if(e=_r(un.current),aa(t)){r=t.stateNode,n=t.type;var i=t.memoizedProps;switch(r[an]=t,r[ds]=i,e=(t.mode&1)!==0,n){case"dialog":fe("cancel",r),fe("close",r);break;case"iframe":case"object":case"embed":fe("load",r);break;case"video":case"audio":for(o=0;o<Mi.length;o++)fe(Mi[o],r);break;case"source":fe("error",r);break;case"img":case"image":case"link":fe("error",r),fe("load",r);break;case"details":fe("toggle",r);break;case"input":am(r,i),fe("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!i.multiple},fe("invalid",r);break;case"textarea":cm(r,i),fe("invalid",r)}Ed(n,i),o=null;for(var s in i)if(i.hasOwnProperty(s)){var a=i[s];s==="children"?typeof a=="string"?r.textContent!==a&&(i.suppressHydrationWarning!==!0&&sa(r.textContent,a,e),o=["children",a]):typeof a=="number"&&r.textContent!==""+a&&(i.suppressHydrationWarning!==!0&&sa(r.textContent,a,e),o=["children",""+a]):ts.hasOwnProperty(s)&&a!=null&&s==="onScroll"&&fe("scroll",r)}switch(n){case"input":Zs(r),lm(r,i,!0);break;case"textarea":Zs(r),um(r);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(r.onclick=rl)}r=o,t.updateQueue=r,r!==null&&(t.flags|=4)}else{s=o.nodeType===9?o:o.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Rv(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=s.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=s.createElement(n,{is:r.is}):(e=s.createElement(n),n==="select"&&(s=e,r.multiple?s.multiple=!0:r.size&&(s.size=r.size))):e=s.createElementNS(e,n),e[an]=t,e[ds]=r,J0(e,t,!1,!1),t.stateNode=e;e:{switch(s=Pd(n,r),n){case"dialog":fe("cancel",e),fe("close",e),o=r;break;case"iframe":case"object":case"embed":fe("load",e),o=r;break;case"video":case"audio":for(o=0;o<Mi.length;o++)fe(Mi[o],e);o=r;break;case"source":fe("error",e),o=r;break;case"img":case"image":case"link":fe("error",e),fe("load",e),o=r;break;case"details":fe("toggle",e),o=r;break;case"input":am(e,r),o=Sd(e,r),fe("invalid",e);break;case"option":o=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},o=ve({},r,{value:void 0}),fe("invalid",e);break;case"textarea":cm(e,r),o=jd(e,r),fe("invalid",e);break;default:o=r}Ed(n,o),a=o;for(i in a)if(a.hasOwnProperty(i)){var l=a[i];i==="style"?Tv(e,l):i==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&_v(e,l)):i==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&ns(e,l):typeof l=="number"&&ns(e,""+l):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(ts.hasOwnProperty(i)?l!=null&&i==="onScroll"&&fe("scroll",e):l!=null&&Kf(e,i,l,s))}switch(n){case"input":Zs(e),lm(e,r,!1);break;case"textarea":Zs(e),um(e);break;case"option":r.value!=null&&e.setAttribute("value",""+dr(r.value));break;case"select":e.multiple=!!r.multiple,i=r.value,i!=null?Eo(e,!!r.multiple,i,!1):r.defaultValue!=null&&Eo(e,!!r.multiple,r.defaultValue,!0);break;default:typeof o.onClick=="function"&&(e.onclick=rl)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return We(t),null;case 6:if(e&&t.stateNode!=null)tx(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(A(166));if(n=_r(ps.current),_r(un.current),aa(t)){if(r=t.stateNode,n=t.memoizedProps,r[an]=t,(i=r.nodeValue!==n)&&(e=yt,e!==null))switch(e.tag){case 3:sa(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&sa(r.nodeValue,n,(e.mode&1)!==0)}i&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[an]=t,t.stateNode=r}return We(t),null;case 13:if(he(ge),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(me&&mt!==null&&t.mode&1&&!(t.flags&128))x0(),Io(),t.flags|=98560,i=!1;else if(i=aa(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(A(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(A(317));i[an]=t}else Io(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;We(t),i=!1}else Bt!==null&&(cf(Bt),Bt=null),i=!0;if(!i)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,t.mode&1&&(e===null||ge.current&1?_e===0&&(_e=3):Tp())),t.updateQueue!==null&&(t.flags|=4),We(t),null);case 4:return Bo(),ef(e,t),e===null&&cs(t.stateNode.containerInfo),We(t),null;case 10:return mp(t.type._context),We(t),null;case 17:return at(t.type)&&ol(),We(t),null;case 19:if(he(ge),i=t.memoizedState,i===null)return We(t),null;if(r=(t.flags&128)!==0,s=i.rendering,s===null)if(r)$i(i,!1);else{if(_e!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(s=dl(e),s!==null){for(t.flags|=128,$i(i,!1),r=s.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)i=n,e=r,i.flags&=14680066,s=i.alternate,s===null?(i.childLanes=0,i.lanes=e,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=s.childLanes,i.lanes=s.lanes,i.child=s.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=s.memoizedProps,i.memoizedState=s.memoizedState,i.updateQueue=s.updateQueue,i.type=s.type,e=s.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return ue(ge,ge.current&1|2),t.child}e=e.sibling}i.tail!==null&&Se()>Vo&&(t.flags|=128,r=!0,$i(i,!1),t.lanes=4194304)}else{if(!r)if(e=dl(s),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),$i(i,!0),i.tail===null&&i.tailMode==="hidden"&&!s.alternate&&!me)return We(t),null}else 2*Se()-i.renderingStartTime>Vo&&n!==1073741824&&(t.flags|=128,r=!0,$i(i,!1),t.lanes=4194304);i.isBackwards?(s.sibling=t.child,t.child=s):(n=i.last,n!==null?n.sibling=s:t.child=s,i.last=s)}return i.tail!==null?(t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=Se(),t.sibling=null,n=ge.current,ue(ge,r?n&1|2:n&1),t):(We(t),null);case 22:case 23:return Np(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&t.mode&1?ht&1073741824&&(We(t),t.subtreeFlags&6&&(t.flags|=8192)):We(t),null;case 24:return null;case 25:return null}throw Error(A(156,t.tag))}function G2(e,t){switch(dp(t),t.tag){case 1:return at(t.type)&&ol(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Bo(),he(st),he(Ge),wp(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return xp(t),null;case 13:if(he(ge),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(A(340));Io()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return he(ge),null;case 4:return Bo(),null;case 10:return mp(t.type._context),null;case 22:case 23:return Np(),null;case 24:return null;default:return null}}var ua=!1,He=!1,X2=typeof WeakSet=="function"?WeakSet:Set,W=null;function jo(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){xe(e,t,r)}else n.current=null}function tf(e,t,n){try{n()}catch(r){xe(e,t,r)}}var Jm=!1;function Q2(e,t){if(Id=el,e=s0(),cp(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var o=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{n.nodeType,i.nodeType}catch{n=null;break e}var s=0,a=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var h;f!==n||o!==0&&f.nodeType!==3||(a=s+o),f!==i||r!==0&&f.nodeType!==3||(l=s+r),f.nodeType===3&&(s+=f.nodeValue.length),(h=f.firstChild)!==null;)p=f,f=h;for(;;){if(f===e)break t;if(p===n&&++u===o&&(a=s),p===i&&++d===r&&(l=s),(h=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=h}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Dd={focusedElem:e,selectionRange:n},el=!1,W=t;W!==null;)if(t=W,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,W=e;else for(;W!==null;){t=W;try{var x=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(x!==null){var w=x.memoizedProps,S=x.memoizedState,g=t.stateNode,m=g.getSnapshotBeforeUpdate(t.elementType===t.type?w:Lt(t.type,w),S);g.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var v=t.stateNode.containerInfo;v.nodeType===1?v.textContent="":v.nodeType===9&&v.documentElement&&v.removeChild(v.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(A(163))}}catch(b){xe(t,t.return,b)}if(e=t.sibling,e!==null){e.return=t.return,W=e;break}W=t.return}return x=Jm,Jm=!1,x}function Yi(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var o=r=r.next;do{if((o.tag&e)===e){var i=o.destroy;o.destroy=void 0,i!==void 0&&tf(t,n,i)}o=o.next}while(o!==r)}}function Jl(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function nf(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function nx(e){var t=e.alternate;t!==null&&(e.alternate=null,nx(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[an],delete t[ds],delete t[Vd],delete t[_2],delete t[N2])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function rx(e){return e.tag===5||e.tag===3||e.tag===4}function eg(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||rx(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function rf(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=rl));else if(r!==4&&(e=e.child,e!==null))for(rf(e,t,n),e=e.sibling;e!==null;)rf(e,t,n),e=e.sibling}function of(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(of(e,t,n),e=e.sibling;e!==null;)of(e,t,n),e=e.sibling}var Ie=null,It=!1;function Gn(e,t,n){for(n=n.child;n!==null;)ox(e,t,n),n=n.sibling}function ox(e,t,n){if(cn&&typeof cn.onCommitFiberUnmount=="function")try{cn.onCommitFiberUnmount(Ul,n)}catch{}switch(n.tag){case 5:He||jo(n,t);case 6:var r=Ie,o=It;Ie=null,Gn(e,t,n),Ie=r,It=o,Ie!==null&&(It?(e=Ie,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):Ie.removeChild(n.stateNode));break;case 18:Ie!==null&&(It?(e=Ie,n=n.stateNode,e.nodeType===8?yu(e.parentNode,n):e.nodeType===1&&yu(e,n),ss(e)):yu(Ie,n.stateNode));break;case 4:r=Ie,o=It,Ie=n.stateNode.containerInfo,It=!0,Gn(e,t,n),Ie=r,It=o;break;case 0:case 11:case 14:case 15:if(!He&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){o=r=r.next;do{var i=o,s=i.destroy;i=i.tag,s!==void 0&&(i&2||i&4)&&tf(n,t,s),o=o.next}while(o!==r)}Gn(e,t,n);break;case 1:if(!He&&(jo(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(a){xe(n,t,a)}Gn(e,t,n);break;case 21:Gn(e,t,n);break;case 22:n.mode&1?(He=(r=He)||n.memoizedState!==null,Gn(e,t,n),He=r):Gn(e,t,n);break;default:Gn(e,t,n)}}function tg(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new X2),t.forEach(function(r){var o=rC.bind(null,e,r);n.has(r)||(n.add(r),r.then(o,o))})}}function Mt(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var o=n[r];try{var i=e,s=t,a=s;e:for(;a!==null;){switch(a.tag){case 5:Ie=a.stateNode,It=!1;break e;case 3:Ie=a.stateNode.containerInfo,It=!0;break e;case 4:Ie=a.stateNode.containerInfo,It=!0;break e}a=a.return}if(Ie===null)throw Error(A(160));ox(i,s,o),Ie=null,It=!1;var l=o.alternate;l!==null&&(l.return=null),o.return=null}catch(u){xe(o,t,u)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)ix(t,e),t=t.sibling}function ix(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Mt(t,e),nn(e),r&4){try{Yi(3,e,e.return),Jl(3,e)}catch(w){xe(e,e.return,w)}try{Yi(5,e,e.return)}catch(w){xe(e,e.return,w)}}break;case 1:Mt(t,e),nn(e),r&512&&n!==null&&jo(n,n.return);break;case 5:if(Mt(t,e),nn(e),r&512&&n!==null&&jo(n,n.return),e.flags&32){var o=e.stateNode;try{ns(o,"")}catch(w){xe(e,e.return,w)}}if(r&4&&(o=e.stateNode,o!=null)){var i=e.memoizedProps,s=n!==null?n.memoizedProps:i,a=e.type,l=e.updateQueue;if(e.updateQueue=null,l!==null)try{a==="input"&&i.type==="radio"&&i.name!=null&&Ev(o,i),Pd(a,s);var u=Pd(a,i);for(s=0;s<l.length;s+=2){var d=l[s],f=l[s+1];d==="style"?Tv(o,f):d==="dangerouslySetInnerHTML"?_v(o,f):d==="children"?ns(o,f):Kf(o,d,f,u)}switch(a){case"input":Cd(o,i);break;case"textarea":Pv(o,i);break;case"select":var p=o._wrapperState.wasMultiple;o._wrapperState.wasMultiple=!!i.multiple;var h=i.value;h!=null?Eo(o,!!i.multiple,h,!1):p!==!!i.multiple&&(i.defaultValue!=null?Eo(o,!!i.multiple,i.defaultValue,!0):Eo(o,!!i.multiple,i.multiple?[]:"",!1))}o[ds]=i}catch(w){xe(e,e.return,w)}}break;case 6:if(Mt(t,e),nn(e),r&4){if(e.stateNode===null)throw Error(A(162));o=e.stateNode,i=e.memoizedProps;try{o.nodeValue=i}catch(w){xe(e,e.return,w)}}break;case 3:if(Mt(t,e),nn(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{ss(t.containerInfo)}catch(w){xe(e,e.return,w)}break;case 4:Mt(t,e),nn(e);break;case 13:Mt(t,e),nn(e),o=e.child,o.flags&8192&&(i=o.memoizedState!==null,o.stateNode.isHidden=i,!i||o.alternate!==null&&o.alternate.memoizedState!==null||(Rp=Se())),r&4&&tg(e);break;case 22:if(d=n!==null&&n.memoizedState!==null,e.mode&1?(He=(u=He)||d,Mt(t,e),He=u):Mt(t,e),nn(e),r&8192){if(u=e.memoizedState!==null,(e.stateNode.isHidden=u)&&!d&&e.mode&1)for(W=e,d=e.child;d!==null;){for(f=W=d;W!==null;){switch(p=W,h=p.child,p.tag){case 0:case 11:case 14:case 15:Yi(4,p,p.return);break;case 1:jo(p,p.return);var x=p.stateNode;if(typeof x.componentWillUnmount=="function"){r=p,n=p.return;try{t=r,x.props=t.memoizedProps,x.state=t.memoizedState,x.componentWillUnmount()}catch(w){xe(r,n,w)}}break;case 5:jo(p,p.return);break;case 22:if(p.memoizedState!==null){rg(f);continue}}h!==null?(h.return=p,W=h):rg(f)}d=d.sibling}e:for(d=null,f=e;;){if(f.tag===5){if(d===null){d=f;try{o=f.stateNode,u?(i=o.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(a=f.stateNode,l=f.memoizedProps.style,s=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=Nv("display",s))}catch(w){xe(e,e.return,w)}}}else if(f.tag===6){if(d===null)try{f.stateNode.nodeValue=u?"":f.memoizedProps}catch(w){xe(e,e.return,w)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===e)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===e)break e;for(;f.sibling===null;){if(f.return===null||f.return===e)break e;d===f&&(d=null),f=f.return}d===f&&(d=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:Mt(t,e),nn(e),r&4&&tg(e);break;case 21:break;default:Mt(t,e),nn(e)}}function nn(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(rx(n)){var r=n;break e}n=n.return}throw Error(A(160))}switch(r.tag){case 5:var o=r.stateNode;r.flags&32&&(ns(o,""),r.flags&=-33);var i=eg(e);of(e,i,o);break;case 3:case 4:var s=r.stateNode.containerInfo,a=eg(e);rf(e,a,s);break;default:throw Error(A(161))}}catch(l){xe(e,e.return,l)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Y2(e,t,n){W=e,sx(e)}function sx(e,t,n){for(var r=(e.mode&1)!==0;W!==null;){var o=W,i=o.child;if(o.tag===22&&r){var s=o.memoizedState!==null||ua;if(!s){var a=o.alternate,l=a!==null&&a.memoizedState!==null||He;a=ua;var u=He;if(ua=s,(He=l)&&!u)for(W=o;W!==null;)s=W,l=s.child,s.tag===22&&s.memoizedState!==null?og(o):l!==null?(l.return=s,W=l):og(o);for(;i!==null;)W=i,sx(i),i=i.sibling;W=o,ua=a,He=u}ng(e)}else o.subtreeFlags&8772&&i!==null?(i.return=o,W=i):ng(e)}}function ng(e){for(;W!==null;){var t=W;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:He||Jl(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!He)if(n===null)r.componentDidMount();else{var o=t.elementType===t.type?n.memoizedProps:Lt(t.type,n.memoizedProps);r.componentDidUpdate(o,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var i=t.updateQueue;i!==null&&Bm(t,i,r);break;case 3:var s=t.updateQueue;if(s!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}Bm(t,s,n)}break;case 5:var a=t.stateNode;if(n===null&&t.flags&4){n=a;var l=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var u=t.alternate;if(u!==null){var d=u.memoizedState;if(d!==null){var f=d.dehydrated;f!==null&&ss(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(A(163))}He||t.flags&512&&nf(t)}catch(p){xe(t,t.return,p)}}if(t===e){W=null;break}if(n=t.sibling,n!==null){n.return=t.return,W=n;break}W=t.return}}function rg(e){for(;W!==null;){var t=W;if(t===e){W=null;break}var n=t.sibling;if(n!==null){n.return=t.return,W=n;break}W=t.return}}function og(e){for(;W!==null;){var t=W;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{Jl(4,t)}catch(l){xe(t,n,l)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var o=t.return;try{r.componentDidMount()}catch(l){xe(t,o,l)}}var i=t.return;try{nf(t)}catch(l){xe(t,i,l)}break;case 5:var s=t.return;try{nf(t)}catch(l){xe(t,s,l)}}}catch(l){xe(t,t.return,l)}if(t===e){W=null;break}var a=t.sibling;if(a!==null){a.return=t.return,W=a;break}W=t.return}}var K2=Math.ceil,hl=zn.ReactCurrentDispatcher,Ep=zn.ReactCurrentOwner,Pt=zn.ReactCurrentBatchConfig,re=0,Oe=null,je=null,De=0,ht=0,$o=gr(0),_e=0,ys=null,Fr=0,ec=0,Pp=0,Ki=null,ot=null,Rp=0,Vo=1/0,xn=null,ml=!1,sf=null,lr=null,da=!1,er=null,gl=0,qi=0,af=null,Ma=-1,La=0;function Ze(){return re&6?Se():Ma!==-1?Ma:Ma=Se()}function cr(e){return e.mode&1?re&2&&De!==0?De&-De:O2.transition!==null?(La===0&&(La=Hv()),La):(e=se,e!==0||(e=window.event,e=e===void 0?16:qv(e.type)),e):1}function Ut(e,t,n,r){if(50<qi)throw qi=0,af=null,Error(A(185));_s(e,n,r),(!(re&2)||e!==Oe)&&(e===Oe&&(!(re&2)&&(ec|=n),_e===4&&Zn(e,De)),lt(e,r),n===1&&re===0&&!(t.mode&1)&&(Vo=Se()+500,Kl&&yr()))}function lt(e,t){var n=e.callbackNode;OS(e,t);var r=Ja(e,e===Oe?De:0);if(r===0)n!==null&&pm(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&pm(n),t===1)e.tag===0?T2(ig.bind(null,e)):g0(ig.bind(null,e)),P2(function(){!(re&6)&&yr()}),n=null;else{switch(Uv(r)){case 1:n=tp;break;case 4:n=Vv;break;case 16:n=Za;break;case 536870912:n=Wv;break;default:n=Za}n=hx(n,ax.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function ax(e,t){if(Ma=-1,La=0,re&6)throw Error(A(327));var n=e.callbackNode;if(To()&&e.callbackNode!==n)return null;var r=Ja(e,e===Oe?De:0);if(r===0)return null;if(r&30||r&e.expiredLanes||t)t=yl(e,r);else{t=r;var o=re;re|=2;var i=cx();(Oe!==e||De!==t)&&(xn=null,Vo=Se()+500,Tr(e,t));do try{J2();break}catch(a){lx(e,a)}while(!0);hp(),hl.current=i,re=o,je!==null?t=0:(Oe=null,De=0,t=_e)}if(t!==0){if(t===2&&(o=Od(e),o!==0&&(r=o,t=lf(e,o))),t===1)throw n=ys,Tr(e,0),Zn(e,r),lt(e,Se()),n;if(t===6)Zn(e,r);else{if(o=e.current.alternate,!(r&30)&&!q2(o)&&(t=yl(e,r),t===2&&(i=Od(e),i!==0&&(r=i,t=lf(e,i))),t===1))throw n=ys,Tr(e,0),Zn(e,r),lt(e,Se()),n;switch(e.finishedWork=o,e.finishedLanes=r,t){case 0:case 1:throw Error(A(345));case 2:Cr(e,ot,xn);break;case 3:if(Zn(e,r),(r&130023424)===r&&(t=Rp+500-Se(),10<t)){if(Ja(e,0)!==0)break;if(o=e.suspendedLanes,(o&r)!==r){Ze(),e.pingedLanes|=e.suspendedLanes&o;break}e.timeoutHandle=Fd(Cr.bind(null,e,ot,xn),t);break}Cr(e,ot,xn);break;case 4:if(Zn(e,r),(r&4194240)===r)break;for(t=e.eventTimes,o=-1;0<r;){var s=31-Ht(r);i=1<<s,s=t[s],s>o&&(o=s),r&=~i}if(r=o,r=Se()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*K2(r/1960))-r,10<r){e.timeoutHandle=Fd(Cr.bind(null,e,ot,xn),r);break}Cr(e,ot,xn);break;case 5:Cr(e,ot,xn);break;default:throw Error(A(329))}}}return lt(e,Se()),e.callbackNode===n?ax.bind(null,e):null}function lf(e,t){var n=Ki;return e.current.memoizedState.isDehydrated&&(Tr(e,t).flags|=256),e=yl(e,t),e!==2&&(t=ot,ot=n,t!==null&&cf(t)),e}function cf(e){ot===null?ot=e:ot.push.apply(ot,e)}function q2(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var o=n[r],i=o.getSnapshot;o=o.value;try{if(!Xt(i(),o))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Zn(e,t){for(t&=~Pp,t&=~ec,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-Ht(t),r=1<<n;e[n]=-1,t&=~r}}function ig(e){if(re&6)throw Error(A(327));To();var t=Ja(e,0);if(!(t&1))return lt(e,Se()),null;var n=yl(e,t);if(e.tag!==0&&n===2){var r=Od(e);r!==0&&(t=r,n=lf(e,r))}if(n===1)throw n=ys,Tr(e,0),Zn(e,t),lt(e,Se()),n;if(n===6)throw Error(A(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Cr(e,ot,xn),lt(e,Se()),null}function _p(e,t){var n=re;re|=1;try{return e(t)}finally{re=n,re===0&&(Vo=Se()+500,Kl&&yr())}}function Vr(e){er!==null&&er.tag===0&&!(re&6)&&To();var t=re;re|=1;var n=Pt.transition,r=se;try{if(Pt.transition=null,se=1,e)return e()}finally{se=r,Pt.transition=n,re=t,!(re&6)&&yr()}}function Np(){ht=$o.current,he($o)}function Tr(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,E2(n)),je!==null)for(n=je.return;n!==null;){var r=n;switch(dp(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&ol();break;case 3:Bo(),he(st),he(Ge),wp();break;case 5:xp(r);break;case 4:Bo();break;case 13:he(ge);break;case 19:he(ge);break;case 10:mp(r.type._context);break;case 22:case 23:Np()}n=n.return}if(Oe=e,je=e=ur(e.current,null),De=ht=t,_e=0,ys=null,Pp=ec=Fr=0,ot=Ki=null,Rr!==null){for(t=0;t<Rr.length;t++)if(n=Rr[t],r=n.interleaved,r!==null){n.interleaved=null;var o=r.next,i=n.pending;if(i!==null){var s=i.next;i.next=o,r.next=s}n.pending=r}Rr=null}return e}function lx(e,t){do{var n=je;try{if(hp(),Oa.current=pl,fl){for(var r=ye.memoizedState;r!==null;){var o=r.queue;o!==null&&(o.pending=null),r=r.next}fl=!1}if(Br=0,Te=Pe=ye=null,Qi=!1,hs=0,Ep.current=null,n===null||n.return===null){_e=1,ys=t,je=null;break}e:{var i=e,s=n.return,a=n,l=t;if(t=De,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,d=a,f=d.tag;if(!(d.mode&1)&&(f===0||f===11||f===15)){var p=d.alternate;p?(d.updateQueue=p.updateQueue,d.memoizedState=p.memoizedState,d.lanes=p.lanes):(d.updateQueue=null,d.memoizedState=null)}var h=Gm(s);if(h!==null){h.flags&=-257,Xm(h,s,a,i,t),h.mode&1&&Um(i,u,t),t=h,l=u;var x=t.updateQueue;if(x===null){var w=new Set;w.add(l),t.updateQueue=w}else x.add(l);break e}else{if(!(t&1)){Um(i,u,t),Tp();break e}l=Error(A(426))}}else if(me&&a.mode&1){var S=Gm(s);if(S!==null){!(S.flags&65536)&&(S.flags|=256),Xm(S,s,a,i,t),fp(Fo(l,a));break e}}i=l=Fo(l,a),_e!==4&&(_e=2),Ki===null?Ki=[i]:Ki.push(i),i=s;do{switch(i.tag){case 3:i.flags|=65536,t&=-t,i.lanes|=t;var g=U0(i,l,t);Dm(i,g);break e;case 1:a=l;var m=i.type,v=i.stateNode;if(!(i.flags&128)&&(typeof m.getDerivedStateFromError=="function"||v!==null&&typeof v.componentDidCatch=="function"&&(lr===null||!lr.has(v)))){i.flags|=65536,t&=-t,i.lanes|=t;var b=G0(i,a,t);Dm(i,b);break e}}i=i.return}while(i!==null)}dx(n)}catch(C){t=C,je===n&&n!==null&&(je=n=n.return);continue}break}while(!0)}function cx(){var e=hl.current;return hl.current=pl,e===null?pl:e}function Tp(){(_e===0||_e===3||_e===2)&&(_e=4),Oe===null||!(Fr&268435455)&&!(ec&268435455)||Zn(Oe,De)}function yl(e,t){var n=re;re|=2;var r=cx();(Oe!==e||De!==t)&&(xn=null,Tr(e,t));do try{Z2();break}catch(o){lx(e,o)}while(!0);if(hp(),re=n,hl.current=r,je!==null)throw Error(A(261));return Oe=null,De=0,_e}function Z2(){for(;je!==null;)ux(je)}function J2(){for(;je!==null&&!kS();)ux(je)}function ux(e){var t=px(e.alternate,e,ht);e.memoizedProps=e.pendingProps,t===null?dx(e):je=t,Ep.current=null}function dx(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=G2(n,t),n!==null){n.flags&=32767,je=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{_e=6,je=null;return}}else if(n=U2(n,t,ht),n!==null){je=n;return}if(t=t.sibling,t!==null){je=t;return}je=t=e}while(t!==null);_e===0&&(_e=5)}function Cr(e,t,n){var r=se,o=Pt.transition;try{Pt.transition=null,se=1,eC(e,t,n,r)}finally{Pt.transition=o,se=r}return null}function eC(e,t,n,r){do To();while(er!==null);if(re&6)throw Error(A(327));n=e.finishedWork;var o=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(A(177));e.callbackNode=null,e.callbackPriority=0;var i=n.lanes|n.childLanes;if(AS(e,i),e===Oe&&(je=Oe=null,De=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||da||(da=!0,hx(Za,function(){return To(),null})),i=(n.flags&15990)!==0,n.subtreeFlags&15990||i){i=Pt.transition,Pt.transition=null;var s=se;se=1;var a=re;re|=4,Ep.current=null,Q2(e,n),ix(n,e),w2(Dd),el=!!Id,Dd=Id=null,e.current=n,Y2(n),jS(),re=a,se=s,Pt.transition=i}else e.current=n;if(da&&(da=!1,er=e,gl=o),i=e.pendingLanes,i===0&&(lr=null),PS(n.stateNode),lt(e,Se()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)o=t[n],r(o.value,{componentStack:o.stack,digest:o.digest});if(ml)throw ml=!1,e=sf,sf=null,e;return gl&1&&e.tag!==0&&To(),i=e.pendingLanes,i&1?e===af?qi++:(qi=0,af=e):qi=0,yr(),null}function To(){if(er!==null){var e=Uv(gl),t=Pt.transition,n=se;try{if(Pt.transition=null,se=16>e?16:e,er===null)var r=!1;else{if(e=er,er=null,gl=0,re&6)throw Error(A(331));var o=re;for(re|=4,W=e.current;W!==null;){var i=W,s=i.child;if(W.flags&16){var a=i.deletions;if(a!==null){for(var l=0;l<a.length;l++){var u=a[l];for(W=u;W!==null;){var d=W;switch(d.tag){case 0:case 11:case 15:Yi(8,d,i)}var f=d.child;if(f!==null)f.return=d,W=f;else for(;W!==null;){d=W;var p=d.sibling,h=d.return;if(nx(d),d===u){W=null;break}if(p!==null){p.return=h,W=p;break}W=h}}}var x=i.alternate;if(x!==null){var w=x.child;if(w!==null){x.child=null;do{var S=w.sibling;w.sibling=null,w=S}while(w!==null)}}W=i}}if(i.subtreeFlags&2064&&s!==null)s.return=i,W=s;else e:for(;W!==null;){if(i=W,i.flags&2048)switch(i.tag){case 0:case 11:case 15:Yi(9,i,i.return)}var g=i.sibling;if(g!==null){g.return=i.return,W=g;break e}W=i.return}}var m=e.current;for(W=m;W!==null;){s=W;var v=s.child;if(s.subtreeFlags&2064&&v!==null)v.return=s,W=v;else e:for(s=m;W!==null;){if(a=W,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Jl(9,a)}}catch(C){xe(a,a.return,C)}if(a===s){W=null;break e}var b=a.sibling;if(b!==null){b.return=a.return,W=b;break e}W=a.return}}if(re=o,yr(),cn&&typeof cn.onPostCommitFiberRoot=="function")try{cn.onPostCommitFiberRoot(Ul,e)}catch{}r=!0}return r}finally{se=n,Pt.transition=t}}return!1}function sg(e,t,n){t=Fo(n,t),t=U0(e,t,1),e=ar(e,t,1),t=Ze(),e!==null&&(_s(e,1,t),lt(e,t))}function xe(e,t,n){if(e.tag===3)sg(e,e,n);else for(;t!==null;){if(t.tag===3){sg(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(lr===null||!lr.has(r))){e=Fo(n,e),e=G0(t,e,1),t=ar(t,e,1),e=Ze(),t!==null&&(_s(t,1,e),lt(t,e));break}}t=t.return}}function tC(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=Ze(),e.pingedLanes|=e.suspendedLanes&n,Oe===e&&(De&n)===n&&(_e===4||_e===3&&(De&130023424)===De&&500>Se()-Rp?Tr(e,0):Pp|=n),lt(e,t)}function fx(e,t){t===0&&(e.mode&1?(t=ta,ta<<=1,!(ta&130023424)&&(ta=4194304)):t=1);var n=Ze();e=Nn(e,t),e!==null&&(_s(e,t,n),lt(e,n))}function nC(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),fx(e,n)}function rC(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,o=e.memoizedState;o!==null&&(n=o.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(A(314))}r!==null&&r.delete(t),fx(e,n)}var px;px=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||st.current)it=!0;else{if(!(e.lanes&n)&&!(t.flags&128))return it=!1,H2(e,t,n);it=!!(e.flags&131072)}else it=!1,me&&t.flags&1048576&&y0(t,al,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;za(e,t),e=t.pendingProps;var o=Lo(t,Ge.current);No(t,n),o=Sp(null,t,r,e,o,n);var i=Cp();return t.flags|=1,typeof o=="object"&&o!==null&&typeof o.render=="function"&&o.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,at(r)?(i=!0,il(t)):i=!1,t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,yp(t),o.updater=Zl,t.stateNode=o,o._reactInternals=t,Qd(t,r,e,n),t=qd(null,t,r,!0,i,n)):(t.tag=0,me&&i&&up(t),Ke(null,t,o,n),t=t.child),t;case 16:r=t.elementType;e:{switch(za(e,t),e=t.pendingProps,o=r._init,r=o(r._payload),t.type=r,o=t.tag=iC(r),e=Lt(r,e),o){case 0:t=Kd(null,t,r,e,n);break e;case 1:t=Km(null,t,r,e,n);break e;case 11:t=Qm(null,t,r,e,n);break e;case 14:t=Ym(null,t,r,Lt(r.type,e),n);break e}throw Error(A(306,r,""))}return t;case 0:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:Lt(r,o),Kd(e,t,r,o,n);case 1:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:Lt(r,o),Km(e,t,r,o,n);case 3:e:{if(K0(t),e===null)throw Error(A(387));r=t.pendingProps,i=t.memoizedState,o=i.element,C0(e,t),ul(t,r,null,n);var s=t.memoizedState;if(r=s.element,i.isDehydrated)if(i={element:r,isDehydrated:!1,cache:s.cache,pendingSuspenseBoundaries:s.pendingSuspenseBoundaries,transitions:s.transitions},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){o=Fo(Error(A(423)),t),t=qm(e,t,r,n,o);break e}else if(r!==o){o=Fo(Error(A(424)),t),t=qm(e,t,r,n,o);break e}else for(mt=sr(t.stateNode.containerInfo.firstChild),yt=t,me=!0,Bt=null,n=b0(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Io(),r===o){t=Tn(e,t,n);break e}Ke(e,t,r,n)}t=t.child}return t;case 5:return k0(t),e===null&&Ud(t),r=t.type,o=t.pendingProps,i=e!==null?e.memoizedProps:null,s=o.children,Bd(r,o)?s=null:i!==null&&Bd(r,i)&&(t.flags|=32),Y0(e,t),Ke(e,t,s,n),t.child;case 6:return e===null&&Ud(t),null;case 13:return q0(e,t,n);case 4:return vp(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Do(t,null,r,n):Ke(e,t,r,n),t.child;case 11:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:Lt(r,o),Qm(e,t,r,o,n);case 7:return Ke(e,t,t.pendingProps,n),t.child;case 8:return Ke(e,t,t.pendingProps.children,n),t.child;case 12:return Ke(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,o=t.pendingProps,i=t.memoizedProps,s=o.value,ue(ll,r._currentValue),r._currentValue=s,i!==null)if(Xt(i.value,s)){if(i.children===o.children&&!st.current){t=Tn(e,t,n);break e}}else for(i=t.child,i!==null&&(i.return=t);i!==null;){var a=i.dependencies;if(a!==null){s=i.child;for(var l=a.firstContext;l!==null;){if(l.context===r){if(i.tag===1){l=En(-1,n&-n),l.tag=2;var u=i.updateQueue;if(u!==null){u=u.shared;var d=u.pending;d===null?l.next=l:(l.next=d.next,d.next=l),u.pending=l}}i.lanes|=n,l=i.alternate,l!==null&&(l.lanes|=n),Gd(i.return,n,t),a.lanes|=n;break}l=l.next}}else if(i.tag===10)s=i.type===t.type?null:i.child;else if(i.tag===18){if(s=i.return,s===null)throw Error(A(341));s.lanes|=n,a=s.alternate,a!==null&&(a.lanes|=n),Gd(s,n,t),s=i.sibling}else s=i.child;if(s!==null)s.return=i;else for(s=i;s!==null;){if(s===t){s=null;break}if(i=s.sibling,i!==null){i.return=s.return,s=i;break}s=s.return}i=s}Ke(e,t,o.children,n),t=t.child}return t;case 9:return o=t.type,r=t.pendingProps.children,No(t,n),o=Rt(o),r=r(o),t.flags|=1,Ke(e,t,r,n),t.child;case 14:return r=t.type,o=Lt(r,t.pendingProps),o=Lt(r.type,o),Ym(e,t,r,o,n);case 15:return X0(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:Lt(r,o),za(e,t),t.tag=1,at(r)?(e=!0,il(t)):e=!1,No(t,n),H0(t,r,o),Qd(t,r,o,n),qd(null,t,r,!0,e,n);case 19:return Z0(e,t,n);case 22:return Q0(e,t,n)}throw Error(A(156,t.tag))};function hx(e,t){return Fv(e,t)}function oC(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Et(e,t,n,r){return new oC(e,t,n,r)}function Op(e){return e=e.prototype,!(!e||!e.isReactComponent)}function iC(e){if(typeof e=="function")return Op(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Zf)return 11;if(e===Jf)return 14}return 2}function ur(e,t){var n=e.alternate;return n===null?(n=Et(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Ia(e,t,n,r,o,i){var s=2;if(r=e,typeof e=="function")Op(e)&&(s=1);else if(typeof e=="string")s=5;else e:switch(e){case go:return Or(n.children,o,i,t);case qf:s=8,o|=8;break;case vd:return e=Et(12,n,t,o|2),e.elementType=vd,e.lanes=i,e;case xd:return e=Et(13,n,t,o),e.elementType=xd,e.lanes=i,e;case wd:return e=Et(19,n,t,o),e.elementType=wd,e.lanes=i,e;case kv:return tc(n,o,i,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Sv:s=10;break e;case Cv:s=9;break e;case Zf:s=11;break e;case Jf:s=14;break e;case Qn:s=16,r=null;break e}throw Error(A(130,e==null?e:typeof e,""))}return t=Et(s,n,t,o),t.elementType=e,t.type=r,t.lanes=i,t}function Or(e,t,n,r){return e=Et(7,e,r,t),e.lanes=n,e}function tc(e,t,n,r){return e=Et(22,e,r,t),e.elementType=kv,e.lanes=n,e.stateNode={isHidden:!1},e}function ju(e,t,n){return e=Et(6,e,null,t),e.lanes=n,e}function $u(e,t,n){return t=Et(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function sC(e,t,n,r,o){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=su(0),this.expirationTimes=su(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=su(0),this.identifierPrefix=r,this.onRecoverableError=o,this.mutableSourceEagerHydrationData=null}function Ap(e,t,n,r,o,i,s,a,l){return e=new sC(e,t,n,a,l),t===1?(t=1,i===!0&&(t|=8)):t=0,i=Et(3,null,null,t),e.current=i,i.stateNode=e,i.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},yp(i),e}function aC(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:mo,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function mx(e){if(!e)return fr;e=e._reactInternals;e:{if(Yr(e)!==e||e.tag!==1)throw Error(A(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(at(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(A(171))}if(e.tag===1){var n=e.type;if(at(n))return m0(e,n,t)}return t}function gx(e,t,n,r,o,i,s,a,l){return e=Ap(n,r,!0,e,o,i,s,a,l),e.context=mx(null),n=e.current,r=Ze(),o=cr(n),i=En(r,o),i.callback=t??null,ar(n,i,o),e.current.lanes=o,_s(e,o,r),lt(e,r),e}function nc(e,t,n,r){var o=t.current,i=Ze(),s=cr(o);return n=mx(n),t.context===null?t.context=n:t.pendingContext=n,t=En(i,s),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=ar(o,t,s),e!==null&&(Ut(e,o,s,i),Ta(e,o,s)),s}function vl(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function ag(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function zp(e,t){ag(e,t),(e=e.alternate)&&ag(e,t)}function lC(){return null}var yx=typeof reportError=="function"?reportError:function(e){console.error(e)};function Mp(e){this._internalRoot=e}rc.prototype.render=Mp.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(A(409));nc(e,t,null,null)};rc.prototype.unmount=Mp.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Vr(function(){nc(null,e,null,null)}),t[_n]=null}};function rc(e){this._internalRoot=e}rc.prototype.unstable_scheduleHydration=function(e){if(e){var t=Qv();e={blockedOn:null,target:e,priority:t};for(var n=0;n<qn.length&&t!==0&&t<qn[n].priority;n++);qn.splice(n,0,e),n===0&&Kv(e)}};function Lp(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function oc(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function lg(){}function cC(e,t,n,r,o){if(o){if(typeof r=="function"){var i=r;r=function(){var u=vl(s);i.call(u)}}var s=gx(t,r,e,0,null,!1,!1,"",lg);return e._reactRootContainer=s,e[_n]=s.current,cs(e.nodeType===8?e.parentNode:e),Vr(),s}for(;o=e.lastChild;)e.removeChild(o);if(typeof r=="function"){var a=r;r=function(){var u=vl(l);a.call(u)}}var l=Ap(e,0,!1,null,null,!1,!1,"",lg);return e._reactRootContainer=l,e[_n]=l.current,cs(e.nodeType===8?e.parentNode:e),Vr(function(){nc(t,l,n,r)}),l}function ic(e,t,n,r,o){var i=n._reactRootContainer;if(i){var s=i;if(typeof o=="function"){var a=o;o=function(){var l=vl(s);a.call(l)}}nc(t,s,e,o)}else s=cC(n,t,e,o,r);return vl(s)}Gv=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=zi(t.pendingLanes);n!==0&&(np(t,n|1),lt(t,Se()),!(re&6)&&(Vo=Se()+500,yr()))}break;case 13:Vr(function(){var r=Nn(e,1);if(r!==null){var o=Ze();Ut(r,e,1,o)}}),zp(e,1)}};rp=function(e){if(e.tag===13){var t=Nn(e,134217728);if(t!==null){var n=Ze();Ut(t,e,134217728,n)}zp(e,134217728)}};Xv=function(e){if(e.tag===13){var t=cr(e),n=Nn(e,t);if(n!==null){var r=Ze();Ut(n,e,t,r)}zp(e,t)}};Qv=function(){return se};Yv=function(e,t){var n=se;try{return se=e,t()}finally{se=n}};_d=function(e,t,n){switch(t){case"input":if(Cd(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var o=Yl(r);if(!o)throw Error(A(90));$v(r),Cd(r,o)}}}break;case"textarea":Pv(e,n);break;case"select":t=n.value,t!=null&&Eo(e,!!n.multiple,t,!1)}};zv=_p;Mv=Vr;var uC={usingClientEntryPoint:!1,Events:[Ts,wo,Yl,Ov,Av,_p]},Ei={findFiberByHostInstance:Pr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},dC={bundleType:Ei.bundleType,version:Ei.version,rendererPackageName:Ei.rendererPackageName,rendererConfig:Ei.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:zn.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Dv(e),e===null?null:e.stateNode},findFiberByHostInstance:Ei.findFiberByHostInstance||lC,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var fa=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!fa.isDisabled&&fa.supportsFiber)try{Ul=fa.inject(dC),cn=fa}catch{}}bt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=uC;bt.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Lp(t))throw Error(A(200));return aC(e,t,null,n)};bt.createRoot=function(e,t){if(!Lp(e))throw Error(A(299));var n=!1,r="",o=yx;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=Ap(e,1,!1,null,null,n,!1,r,o),e[_n]=t.current,cs(e.nodeType===8?e.parentNode:e),new Mp(t)};bt.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(A(188)):(e=Object.keys(e).join(","),Error(A(268,e)));return e=Dv(t),e=e===null?null:e.stateNode,e};bt.flushSync=function(e){return Vr(e)};bt.hydrate=function(e,t,n){if(!oc(t))throw Error(A(200));return ic(null,e,t,!0,n)};bt.hydrateRoot=function(e,t,n){if(!Lp(e))throw Error(A(405));var r=n!=null&&n.hydratedSources||null,o=!1,i="",s=yx;if(n!=null&&(n.unstable_strictMode===!0&&(o=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onRecoverableError!==void 0&&(s=n.onRecoverableError)),t=gx(t,null,e,1,n??null,o,!1,i,s),e[_n]=t.current,cs(e),r)for(e=0;e<r.length;e++)n=r[e],o=n._getVersion,o=o(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,o]:t.mutableSourceEagerHydrationData.push(n,o);return new rc(t)};bt.render=function(e,t,n){if(!oc(t))throw Error(A(200));return ic(null,e,t,!1,n)};bt.unmountComponentAtNode=function(e){if(!oc(e))throw Error(A(40));return e._reactRootContainer?(Vr(function(){ic(null,null,e,!1,function(){e._reactRootContainer=null,e[_n]=null})}),!0):!1};bt.unstable_batchedUpdates=_p;bt.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!oc(n))throw Error(A(200));if(e==null||e._reactInternals===void 0)throw Error(A(38));return ic(e,t,n,!1,r)};bt.version="18.3.1-next-f1338f8080-20240426";function vx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(vx)}catch(e){console.error(e)}}vx(),vv.exports=bt;var sc=vv.exports;const Li=iv(sc);var cg=sc;gd.createRoot=cg.createRoot,gd.hydrateRoot=cg.hydrateRoot;var xx={exports:{}},wx={};/**
 * @license React
 * use-sync-external-store-with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var As=y;function fC(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var pC=typeof Object.is=="function"?Object.is:fC,hC=As.useSyncExternalStore,mC=As.useRef,gC=As.useEffect,yC=As.useMemo,vC=As.useDebugValue;wx.useSyncExternalStoreWithSelector=function(e,t,n,r,o){var i=mC(null);if(i.current===null){var s={hasValue:!1,value:null};i.current=s}else s=i.current;i=yC(function(){function l(h){if(!u){if(u=!0,d=h,h=r(h),o!==void 0&&s.hasValue){var x=s.value;if(o(x,h))return f=x}return f=h}if(x=f,pC(d,h))return x;var w=r(h);return o!==void 0&&o(x,w)?(d=h,x):(d=h,f=w)}var u=!1,d,f,p=n===void 0?null:n;return[function(){return l(t())},p===null?void 0:function(){return l(p())}]},[t,n,r,o]);var a=hC(e,i[0],i[1]);return gC(function(){s.hasValue=!0,s.value=a},[a]),vC(a),a};xx.exports=wx;var xC=xx.exports;function wC(e){e()}function bC(){let e=null,t=null;return{clear(){e=null,t=null},notify(){wC(()=>{let n=e;for(;n;)n.callback(),n=n.next})},get(){const n=[];let r=e;for(;r;)n.push(r),r=r.next;return n},subscribe(n){let r=!0;const o=t={callback:n,next:null,prev:t};return o.prev?o.prev.next=o:e=o,function(){!r||e===null||(r=!1,o.next?o.next.prev=o.prev:t=o.prev,o.prev?o.prev.next=o.next:e=o.next)}}}}var ug={notify(){},get:()=>[]};function SC(e,t){let n,r=ug,o=0,i=!1;function s(w){d();const S=r.subscribe(w);let g=!1;return()=>{g||(g=!0,S(),f())}}function a(){r.notify()}function l(){x.onStateChange&&x.onStateChange()}function u(){return i}function d(){o++,n||(n=e.subscribe(l),r=bC())}function f(){o--,n&&o===0&&(n(),n=void 0,r.clear(),r=ug)}function p(){i||(i=!0,d())}function h(){i&&(i=!1,f())}const x={addNestedSub:s,notifyNestedSubs:a,handleChangeWrapper:l,isSubscribed:u,trySubscribe:p,tryUnsubscribe:h,getListeners:()=>r};return x}var CC=()=>typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",kC=CC(),jC=()=>typeof navigator<"u"&&navigator.product==="ReactNative",$C=jC(),EC=()=>kC||$C?y.useLayoutEffect:y.useEffect,PC=EC(),Eu=Symbol.for("react-redux-context"),Pu=typeof globalThis<"u"?globalThis:{};function RC(){if(!y.createContext)return{};const e=Pu[Eu]??(Pu[Eu]=new Map);let t=e.get(y.createContext);return t||(t=y.createContext(null),e.set(y.createContext,t)),t}var pr=RC();function _C(e){const{children:t,context:n,serverState:r,store:o}=e,i=y.useMemo(()=>{const l=SC(o);return{store:o,subscription:l,getServerState:r?()=>r:void 0}},[o,r]),s=y.useMemo(()=>o.getState(),[o]);PC(()=>{const{subscription:l}=i;return l.onStateChange=l.notifyNestedSubs,l.trySubscribe(),s!==o.getState()&&l.notifyNestedSubs(),()=>{l.tryUnsubscribe(),l.onStateChange=void 0}},[i,s]);const a=n||pr;return y.createElement(a.Provider,{value:i},t)}var NC=_C;function Ip(e=pr){return function(){return y.useContext(e)}}var bx=Ip();function Sx(e=pr){const t=e===pr?bx:Ip(e),n=()=>{const{store:r}=t();return r};return Object.assign(n,{withTypes:()=>n}),n}var TC=Sx();function OC(e=pr){const t=e===pr?TC:Sx(e),n=()=>t().dispatch;return Object.assign(n,{withTypes:()=>n}),n}var ri=OC(),AC=(e,t)=>e===t;function zC(e=pr){const t=e===pr?bx:Ip(e),n=(r,o={})=>{const{equalityFn:i=AC}=typeof o=="function"?{equalityFn:o}:o,s=t(),{store:a,subscription:l,getServerState:u}=s;y.useRef(!0);const d=y.useCallback({[r.name](p){return r(p)}}[r.name],[r]),f=xC.useSyncExternalStoreWithSelector(l.addNestedSub,a.getState,u||a.getState,d,i);return y.useDebugValue(f),f};return Object.assign(n,{withTypes:()=>n}),n}var dn=zC(),ln=function(){return ln=Object.assign||function(t){for(var n,r=1,o=arguments.length;r<o;r++){n=arguments[r];for(var i in n)Object.prototype.hasOwnProperty.call(n,i)&&(t[i]=n[i])}return t},ln.apply(this,arguments)};function Cx(e,t){var n={};for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&t.indexOf(r)<0&&(n[r]=e[r]);if(e!=null&&typeof Object.getOwnPropertySymbols=="function")for(var o=0,r=Object.getOwnPropertySymbols(e);o<r.length;o++)t.indexOf(r[o])<0&&Object.prototype.propertyIsEnumerable.call(e,r[o])&&(n[r[o]]=e[r[o]]);return n}function MC(e,t,n){if(n||arguments.length===2)for(var r=0,o=t.length,i;r<o;r++)(i||!(r in t))&&(i||(i=Array.prototype.slice.call(t,0,r)),i[r]=t[r]);return e.concat(i||Array.prototype.slice.call(t))}var Da="right-scroll-bar-position",Ba="width-before-scroll-bar",LC="with-scroll-bars-hidden",IC="--removed-body-scroll-bar-size";function Ru(e,t){return typeof e=="function"?e(t):e&&(e.current=t),e}function DC(e,t){var n=y.useState(function(){return{value:e,callback:t,facade:{get current(){return n.value},set current(r){var o=n.value;o!==r&&(n.value=r,n.callback(r,o))}}}})[0];return n.callback=t,n.facade}var BC=typeof window<"u"?y.useLayoutEffect:y.useEffect,dg=new WeakMap;function FC(e,t){var n=DC(null,function(r){return e.forEach(function(o){return Ru(o,r)})});return BC(function(){var r=dg.get(n);if(r){var o=new Set(r),i=new Set(e),s=n.current;o.forEach(function(a){i.has(a)||Ru(a,null)}),i.forEach(function(a){o.has(a)||Ru(a,s)})}dg.set(n,e)},[e]),n}function VC(e){return e}function WC(e,t){t===void 0&&(t=VC);var n=[],r=!1,o={read:function(){if(r)throw new Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");return n.length?n[n.length-1]:e},useMedium:function(i){var s=t(i,r);return n.push(s),function(){n=n.filter(function(a){return a!==s})}},assignSyncMedium:function(i){for(r=!0;n.length;){var s=n;n=[],s.forEach(i)}n={push:function(a){return i(a)},filter:function(){return n}}},assignMedium:function(i){r=!0;var s=[];if(n.length){var a=n;n=[],a.forEach(i),s=n}var l=function(){var d=s;s=[],d.forEach(i)},u=function(){return Promise.resolve().then(l)};u(),n={push:function(d){s.push(d),u()},filter:function(d){return s=s.filter(d),n}}}};return o}function HC(e){e===void 0&&(e={});var t=WC(null);return t.options=ln({async:!0,ssr:!1},e),t}var kx=function(e){var t=e.sideCar,n=Cx(e,["sideCar"]);if(!t)throw new Error("Sidecar: please provide `sideCar` property to import the right car");var r=t.read();if(!r)throw new Error("Sidecar medium not found");return y.createElement(r,ln({},n))};kx.isSideCarExport=!0;function UC(e,t){return e.useMedium(t),kx}var jx=HC(),_u=function(){},ac=y.forwardRef(function(e,t){var n=y.useRef(null),r=y.useState({onScrollCapture:_u,onWheelCapture:_u,onTouchMoveCapture:_u}),o=r[0],i=r[1],s=e.forwardProps,a=e.children,l=e.className,u=e.removeScrollBar,d=e.enabled,f=e.shards,p=e.sideCar,h=e.noRelative,x=e.noIsolation,w=e.inert,S=e.allowPinchZoom,g=e.as,m=g===void 0?"div":g,v=e.gapMode,b=Cx(e,["forwardProps","children","className","removeScrollBar","enabled","shards","sideCar","noRelative","noIsolation","inert","allowPinchZoom","as","gapMode"]),C=p,j=FC([n,t]),$=ln(ln({},b),o);return y.createElement(y.Fragment,null,d&&y.createElement(C,{sideCar:jx,removeScrollBar:u,shards:f,noRelative:h,noIsolation:x,inert:w,setCallbacks:i,allowPinchZoom:!!S,lockRef:n,gapMode:v}),s?y.cloneElement(y.Children.only(a),ln(ln({},$),{ref:j})):y.createElement(m,ln({},$,{className:l,ref:j}),a))});ac.defaultProps={enabled:!0,removeScrollBar:!0,inert:!1};ac.classNames={fullWidth:Ba,zeroRight:Da};var GC=function(){if(typeof __webpack_nonce__<"u")return __webpack_nonce__};function XC(){if(!document)return null;var e=document.createElement("style");e.type="text/css";var t=GC();return t&&e.setAttribute("nonce",t),e}function QC(e,t){e.styleSheet?e.styleSheet.cssText=t:e.appendChild(document.createTextNode(t))}function YC(e){var t=document.head||document.getElementsByTagName("head")[0];t.appendChild(e)}var KC=function(){var e=0,t=null;return{add:function(n){e==0&&(t=XC())&&(QC(t,n),YC(t)),e++},remove:function(){e--,!e&&t&&(t.parentNode&&t.parentNode.removeChild(t),t=null)}}},qC=function(){var e=KC();return function(t,n){y.useEffect(function(){return e.add(t),function(){e.remove()}},[t&&n])}},$x=function(){var e=qC(),t=function(n){var r=n.styles,o=n.dynamic;return e(r,o),null};return t},ZC={left:0,top:0,right:0,gap:0},Nu=function(e){return parseInt(e||"",10)||0},JC=function(e){var t=window.getComputedStyle(document.body),n=t[e==="padding"?"paddingLeft":"marginLeft"],r=t[e==="padding"?"paddingTop":"marginTop"],o=t[e==="padding"?"paddingRight":"marginRight"];return[Nu(n),Nu(r),Nu(o)]},ek=function(e){if(e===void 0&&(e="margin"),typeof window>"u")return ZC;var t=JC(e),n=document.documentElement.clientWidth,r=window.innerWidth;return{left:t[0],top:t[1],right:t[2],gap:Math.max(0,r-n+t[2]-t[0])}},tk=$x(),Oo="data-scroll-locked",nk=function(e,t,n,r){var o=e.left,i=e.top,s=e.right,a=e.gap;return n===void 0&&(n="margin"),`
  .`.concat(LC,` {
   overflow: hidden `).concat(r,`;
   padding-right: `).concat(a,"px ").concat(r,`;
  }
  body[`).concat(Oo,`] {
    overflow: hidden `).concat(r,`;
    overscroll-behavior: contain;
    `).concat([t&&"position: relative ".concat(r,";"),n==="margin"&&`
    padding-left: `.concat(o,`px;
    padding-top: `).concat(i,`px;
    padding-right: `).concat(s,`px;
    margin-left:0;
    margin-top:0;
    margin-right: `).concat(a,"px ").concat(r,`;
    `),n==="padding"&&"padding-right: ".concat(a,"px ").concat(r,";")].filter(Boolean).join(""),`
  }
  
  .`).concat(Da,` {
    right: `).concat(a,"px ").concat(r,`;
  }
  
  .`).concat(Ba,` {
    margin-right: `).concat(a,"px ").concat(r,`;
  }
  
  .`).concat(Da," .").concat(Da,` {
    right: 0 `).concat(r,`;
  }
  
  .`).concat(Ba," .").concat(Ba,` {
    margin-right: 0 `).concat(r,`;
  }
  
  body[`).concat(Oo,`] {
    `).concat(IC,": ").concat(a,`px;
  }
`)},fg=function(){var e=parseInt(document.body.getAttribute(Oo)||"0",10);return isFinite(e)?e:0},rk=function(){y.useEffect(function(){return document.body.setAttribute(Oo,(fg()+1).toString()),function(){var e=fg()-1;e<=0?document.body.removeAttribute(Oo):document.body.setAttribute(Oo,e.toString())}},[])},ok=function(e){var t=e.noRelative,n=e.noImportant,r=e.gapMode,o=r===void 0?"margin":r;rk();var i=y.useMemo(function(){return ek(o)},[o]);return y.createElement(tk,{styles:nk(i,!t,o,n?"":"!important")})},uf=!1;if(typeof window<"u")try{var pa=Object.defineProperty({},"passive",{get:function(){return uf=!0,!0}});window.addEventListener("test",pa,pa),window.removeEventListener("test",pa,pa)}catch{uf=!1}var io=uf?{passive:!1}:!1,ik=function(e){return e.tagName==="TEXTAREA"},Ex=function(e,t){if(!(e instanceof Element))return!1;var n=window.getComputedStyle(e);return n[t]!=="hidden"&&!(n.overflowY===n.overflowX&&!ik(e)&&n[t]==="visible")},sk=function(e){return Ex(e,"overflowY")},ak=function(e){return Ex(e,"overflowX")},pg=function(e,t){var n=t.ownerDocument,r=t;do{typeof ShadowRoot<"u"&&r instanceof ShadowRoot&&(r=r.host);var o=Px(e,r);if(o){var i=Rx(e,r),s=i[1],a=i[2];if(s>a)return!0}r=r.parentNode}while(r&&r!==n.body);return!1},lk=function(e){var t=e.scrollTop,n=e.scrollHeight,r=e.clientHeight;return[t,n,r]},ck=function(e){var t=e.scrollLeft,n=e.scrollWidth,r=e.clientWidth;return[t,n,r]},Px=function(e,t){return e==="v"?sk(t):ak(t)},Rx=function(e,t){return e==="v"?lk(t):ck(t)},uk=function(e,t){return e==="h"&&t==="rtl"?-1:1},dk=function(e,t,n,r,o){var i=uk(e,window.getComputedStyle(t).direction),s=i*r,a=n.target,l=t.contains(a),u=!1,d=s>0,f=0,p=0;do{if(!a)break;var h=Rx(e,a),x=h[0],w=h[1],S=h[2],g=w-S-i*x;(x||g)&&Px(e,a)&&(f+=g,p+=x);var m=a.parentNode;a=m&&m.nodeType===Node.DOCUMENT_FRAGMENT_NODE?m.host:m}while(!l&&a!==document.body||l&&(t.contains(a)||t===a));return(d&&Math.abs(f)<1||!d&&Math.abs(p)<1)&&(u=!0),u},ha=function(e){return"changedTouches"in e?[e.changedTouches[0].clientX,e.changedTouches[0].clientY]:[0,0]},hg=function(e){return[e.deltaX,e.deltaY]},mg=function(e){return e&&"current"in e?e.current:e},fk=function(e,t){return e[0]===t[0]&&e[1]===t[1]},pk=function(e){return`
  .block-interactivity-`.concat(e,` {pointer-events: none;}
  .allow-interactivity-`).concat(e,` {pointer-events: all;}
`)},hk=0,so=[];function mk(e){var t=y.useRef([]),n=y.useRef([0,0]),r=y.useRef(),o=y.useState(hk++)[0],i=y.useState($x)[0],s=y.useRef(e);y.useEffect(function(){s.current=e},[e]),y.useEffect(function(){if(e.inert){document.body.classList.add("block-interactivity-".concat(o));var w=MC([e.lockRef.current],(e.shards||[]).map(mg),!0).filter(Boolean);return w.forEach(function(S){return S.classList.add("allow-interactivity-".concat(o))}),function(){document.body.classList.remove("block-interactivity-".concat(o)),w.forEach(function(S){return S.classList.remove("allow-interactivity-".concat(o))})}}},[e.inert,e.lockRef.current,e.shards]);var a=y.useCallback(function(w,S){if("touches"in w&&w.touches.length===2||w.type==="wheel"&&w.ctrlKey)return!s.current.allowPinchZoom;var g=ha(w),m=n.current,v="deltaX"in w?w.deltaX:m[0]-g[0],b="deltaY"in w?w.deltaY:m[1]-g[1],C,j=w.target,$=Math.abs(v)>Math.abs(b)?"h":"v";if("touches"in w&&$==="h"&&j.type==="range")return!1;var E=window.getSelection(),R=E&&E.anchorNode,_=R?R===j||R.contains(j):!1;if(_)return!1;var D=pg($,j);if(!D)return!0;if(D?C=$:(C=$==="v"?"h":"v",D=pg($,j)),!D)return!1;if(!r.current&&"changedTouches"in w&&(v||b)&&(r.current=C),!C)return!0;var I=r.current||C;return dk(I,S,w,I==="h"?v:b)},[]),l=y.useCallback(function(w){var S=w;if(!(!so.length||so[so.length-1]!==i)){var g="deltaY"in S?hg(S):ha(S),m=t.current.filter(function(C){return C.name===S.type&&(C.target===S.target||S.target===C.shadowParent)&&fk(C.delta,g)})[0];if(m&&m.should){S.cancelable&&S.preventDefault();return}if(!m){var v=(s.current.shards||[]).map(mg).filter(Boolean).filter(function(C){return C.contains(S.target)}),b=v.length>0?a(S,v[0]):!s.current.noIsolation;b&&S.cancelable&&S.preventDefault()}}},[]),u=y.useCallback(function(w,S,g,m){var v={name:w,delta:S,target:g,should:m,shadowParent:gk(g)};t.current.push(v),setTimeout(function(){t.current=t.current.filter(function(b){return b!==v})},1)},[]),d=y.useCallback(function(w){n.current=ha(w),r.current=void 0},[]),f=y.useCallback(function(w){u(w.type,hg(w),w.target,a(w,e.lockRef.current))},[]),p=y.useCallback(function(w){u(w.type,ha(w),w.target,a(w,e.lockRef.current))},[]);y.useEffect(function(){return so.push(i),e.setCallbacks({onScrollCapture:f,onWheelCapture:f,onTouchMoveCapture:p}),document.addEventListener("wheel",l,io),document.addEventListener("touchmove",l,io),document.addEventListener("touchstart",d,io),function(){so=so.filter(function(w){return w!==i}),document.removeEventListener("wheel",l,io),document.removeEventListener("touchmove",l,io),document.removeEventListener("touchstart",d,io)}},[]);var h=e.removeScrollBar,x=e.inert;return y.createElement(y.Fragment,null,x?y.createElement(i,{styles:pk(o)}):null,h?y.createElement(ok,{noRelative:e.noRelative,gapMode:e.gapMode}):null)}function gk(e){for(var t=null;e!==null;)e instanceof ShadowRoot&&(t=e.host,e=e.host),e=e.parentNode;return t}const yk=UC(jx,mk);var xl=y.forwardRef(function(e,t){return y.createElement(ac,ln({},e,{ref:t,sideCar:yk}))});xl.classNames=ac.classNames;function fn(e){return Object.keys(e)}function Tu(e){return e&&typeof e=="object"&&!Array.isArray(e)}function Dp(e,t){const n={...e},r=t;return Tu(e)&&Tu(t)&&Object.keys(t).forEach(o=>{Tu(r[o])&&o in e?n[o]=Dp(n[o],r[o]):n[o]=r[o]}),n}function vk(e){return e.replace(/[A-Z]/g,t=>`-${t.toLowerCase()}`)}function xk(e){var t;return typeof e!="string"||!e.includes("var(--mantine-scale)")?e:(t=e.match(/^calc\((.*?)\)$/))==null?void 0:t[1].split("*")[0].trim()}function wk(e){const t=xk(e);return typeof t=="number"?t:typeof t=="string"?t.includes("calc")||t.includes("var")?t:t.includes("px")?Number(t.replace("px","")):t.includes("rem")?Number(t.replace("rem",""))*16:t.includes("em")?Number(t.replace("em",""))*16:Number(t):NaN}function Ou(e){return e==="0rem"?"0rem":`calc(${e} * var(--mantine-scale))`}function _x(e,{shouldScale:t=!1}={}){function n(r){if(r===0||r==="0")return`0${e}`;if(typeof r=="number"){const o=`${r/16}${e}`;return t?Ou(o):o}if(typeof r=="string"){if(r===""||r.startsWith("calc(")||r.startsWith("clamp(")||r.includes("rgba("))return r;if(r.includes(","))return r.split(",").map(i=>n(i)).join(",");if(r.includes(" "))return r.split(" ").map(i=>n(i)).join(" ");if(r.includes(e))return t?Ou(r):r;const o=r.replace("px","");if(!Number.isNaN(Number(o))){const i=`${Number(o)/16}${e}`;return t?Ou(i):i}}return r}return n}const T=_x("rem",{shouldScale:!0}),gg=_x("em");function Bp(e){return Object.keys(e).reduce((t,n)=>(e[n]!==void 0&&(t[n]=e[n]),t),{})}function Nx(e){if(typeof e=="number")return!0;if(typeof e=="string"){if(e.startsWith("calc(")||e.startsWith("var(")||e.includes(" ")&&e.trim()!=="")return!0;const t=/^[+-]?[0-9]+(\.[0-9]+)?(px|em|rem|ex|ch|lh|rlh|vw|vh|vmin|vmax|vb|vi|svw|svh|lvw|lvh|dvw|dvh|cm|mm|in|pt|pc|q|cqw|cqh|cqi|cqb|cqmin|cqmax|%)?$/;return e.trim().split(/\s+/).every(r=>t.test(r))}return!1}function zs(e){return Array.isArray(e)||e===null?!1:typeof e=="object"?e.type!==y.Fragment:!1}function oi(e){const t=y.createContext(null);return[({children:o,value:i})=>c.jsx(t.Provider,{value:i,children:o}),()=>{const o=y.useContext(t);if(o===null)throw new Error(e);return o}]}function Ms(e=null){const t=y.createContext(e);return[({children:o,value:i})=>c.jsx(t.Provider,{value:i,children:o}),()=>y.useContext(t)]}const bk={app:100,modal:200,popover:300,overlay:400,max:9999};function Mn(e){return bk[e]}const Sk=()=>{};function Ck(e,t={active:!0}){return typeof e!="function"||!t.active?t.onKeyDown||Sk:n=>{var r;n.key==="Escape"&&(e(n),(r=t.onTrigger)==null||r.call(t))}}function Ee(e,t="size",n=!0){if(e!==void 0)return Nx(e)?n?T(e):e:`var(--${t}-${e})`}function Fp(e){return Ee(e,"mantine-spacing")}function mn(e){return e===void 0?"var(--mantine-radius-default)":Ee(e,"mantine-radius")}function vt(e){return Ee(e,"mantine-font-size")}function Vp(e){if(e)return Ee(e,"mantine-shadow",!1)}function Zi(e="mantine-"){return`${e}${Math.random().toString(36).slice(2,11)}`}function $r(e){const t=y.useRef(e);return y.useEffect(()=>{t.current=e}),y.useMemo(()=>(...n)=>{var r;return(r=t.current)==null?void 0:r.call(t,...n)},[])}function lc(e,t){const n=typeof t=="number"?t:t.delay,r=typeof t=="number"?!1:t.flushOnUnmount,o=$r(e),i=y.useRef(0),s=y.useRef(()=>{}),a=Object.assign(y.useCallback((...l)=>{window.clearTimeout(i.current);const u=()=>{i.current!==0&&(i.current=0,o(...l))};s.current=u,a.flush=u,i.current=window.setTimeout(u,n)},[o,n]),{flush:s.current});return y.useEffect(()=>()=>{window.clearTimeout(i.current),r&&a.flush()},[a,r]),a}const yg=["mousedown","touchstart"];function kk(e,t,n){const r=y.useRef(null);return y.useEffect(()=>{const o=i=>{const{target:s}=i??{};if(Array.isArray(n)){const a=(s==null?void 0:s.hasAttribute("data-ignore-outside-clicks"))||!document.body.contains(s)&&s.tagName!=="HTML";n.every(u=>!!u&&!i.composedPath().includes(u))&&!a&&e()}else r.current&&!r.current.contains(s)&&e()};return(t||yg).forEach(i=>document.addEventListener(i,o)),()=>{(t||yg).forEach(i=>document.removeEventListener(i,o))}},[r,e,n]),r}function jk(e,t){try{return e.addEventListener("change",t),()=>e.removeEventListener("change",t)}catch{return e.addListener(t),()=>e.removeListener(t)}}function $k(e,t){return typeof window<"u"&&"matchMedia"in window?window.matchMedia(e).matches:!1}function Ek(e,t,{getInitialValueInEffect:n}={getInitialValueInEffect:!0}){const[r,o]=y.useState(n?t:$k(e)),i=y.useRef(null);return y.useEffect(()=>{if("matchMedia"in window)return i.current=window.matchMedia(e),o(i.current.matches),jk(i.current,s=>o(s.matches))},[e]),r}const ii=typeof document<"u"?y.useLayoutEffect:y.useEffect;function Wr(e,t){const n=y.useRef(!1);y.useEffect(()=>()=>{n.current=!1},[]),y.useEffect(()=>{if(n.current)return e();n.current=!0},t)}function Tx({opened:e,shouldReturnFocus:t=!0}){const n=y.useRef(null),r=()=>{var o;n.current&&"focus"in n.current&&typeof n.current.focus=="function"&&((o=n.current)==null||o.focus({preventScroll:!0}))};return Wr(()=>{let o=-1;const i=s=>{s.key==="Tab"&&window.clearTimeout(o)};return document.addEventListener("keydown",i),e?n.current=document.activeElement:t&&(o=window.setTimeout(r,10)),()=>{window.clearTimeout(o),document.removeEventListener("keydown",i)}},[e,t]),r}const Pk=/input|select|textarea|button|object/,Ox="a, input, select, textarea, button, object, [tabindex]";function Rk(e){return e.style.display==="none"}function _k(e){if(e.getAttribute("aria-hidden")||e.getAttribute("hidden")||e.getAttribute("type")==="hidden")return!1;let n=e;for(;n&&!(n===document.body||n.nodeType===11);){if(Rk(n))return!1;n=n.parentNode}return!0}function Ax(e){let t=e.getAttribute("tabindex");return t===null&&(t=void 0),parseInt(t,10)}function df(e){const t=e.nodeName.toLowerCase(),n=!Number.isNaN(Ax(e));return(Pk.test(t)&&!e.disabled||e instanceof HTMLAnchorElement&&e.href||n)&&_k(e)}function zx(e){const t=Ax(e);return(Number.isNaN(t)||t>=0)&&df(e)}function Nk(e){return Array.from(e.querySelectorAll(Ox)).filter(zx)}function Tk(e,t){const n=Nk(e);if(!n.length){t.preventDefault();return}const r=n[t.shiftKey?0:n.length-1],o=e.getRootNode();let i=r===o.activeElement||e===o.activeElement;const s=o.activeElement;if(s.tagName==="INPUT"&&s.getAttribute("type")==="radio"&&(i=n.filter(d=>d.getAttribute("type")==="radio"&&d.getAttribute("name")===s.getAttribute("name")).includes(r)),!i)return;t.preventDefault();const l=n[t.shiftKey?n.length-1:0];l&&l.focus()}function Ok(e=!0){const t=y.useRef(null),n=o=>{let i=o.querySelector("[data-autofocus]");if(!i){const s=Array.from(o.querySelectorAll(Ox));i=s.find(zx)||s.find(df)||null,!i&&df(o)&&(i=o)}i&&i.focus({preventScroll:!0})},r=y.useCallback(o=>{e&&o!==null&&t.current!==o&&(o?(setTimeout(()=>{o.getRootNode()&&n(o)}),t.current=o):t.current=null)},[e]);return y.useEffect(()=>{if(!e)return;t.current&&setTimeout(()=>n(t.current));const o=i=>{i.key==="Tab"&&t.current&&Tk(t.current,i)};return document.addEventListener("keydown",o),()=>document.removeEventListener("keydown",o)},[e]),r}const Ak=e=>(e+1)%1e6;function zk(){const[,e]=y.useReducer(Ak,0);return e}const Mk=oe.useId||(()=>{});function Lk(){const e=Mk();return e?`mantine-${e.replace(/:/g,"")}`:""}function si(e){const t=Lk(),[n,r]=y.useState(t);return ii(()=>{r(Zi())},[]),typeof e=="string"?e:typeof window>"u"?t:n}function Ik(e,t,n){y.useEffect(()=>(window.addEventListener(e,t,n),()=>window.removeEventListener(e,t,n)),[e,t])}function ff(e,t){if(typeof e=="function")return e(t);typeof e=="object"&&e!==null&&"current"in e&&(e.current=t)}function Dk(...e){const t=new Map;return n=>{if(e.forEach(r=>{const o=ff(r,n);o&&t.set(r,o)}),t.size>0)return()=>{e.forEach(r=>{const o=t.get(r);o?o():ff(r,null)}),t.clear()}}}function Ct(...e){return y.useCallback(Dk(...e),e)}function Wo({value:e,defaultValue:t,finalValue:n,onChange:r=()=>{}}){const[o,i]=y.useState(t!==void 0?t:n),s=(a,...l)=>{i(a),r==null||r(a,...l)};return e!==void 0?[e,r,!0]:[o,s,!1]}function Wp(e,t){return Ek("(prefers-reduced-motion: reduce)",e,t)}function Bk(e){const t=y.useRef(void 0);return y.useEffect(()=>{t.current=e},[e]),t.current}function Fk(e,t){window.dispatchEvent(new CustomEvent(e,{detail:t}))}function Vk(e){function t(r){const o=Object.keys(r).reduce((i,s)=>(i[`${e}:${s}`]=a=>r[s](a.detail),i),{});ii(()=>(Object.keys(o).forEach(i=>{window.removeEventListener(i,o[i]),window.addEventListener(i,o[i])}),()=>Object.keys(o).forEach(i=>{window.removeEventListener(i,o[i])})),[o])}function n(r){return(...o)=>Fk(`${e}:${String(r)}`,o[0])}return[t,n]}var Wk={};function Hk(){return typeof process<"u"&&Wk?"production":"development"}function Mx(e){var n;const t=oe.version;return typeof oe.version!="string"||t.startsWith("18.")?e==null?void 0:e.ref:(n=e==null?void 0:e.props)==null?void 0:n.ref}function Lx(e){var t,n,r="";if(typeof e=="string"||typeof e=="number")r+=e;else if(typeof e=="object")if(Array.isArray(e)){var o=e.length;for(t=0;t<o;t++)e[t]&&(n=Lx(e[t]))&&(r&&(r+=" "),r+=n)}else for(n in e)e[n]&&(r&&(r+=" "),r+=n);return r}function Je(){for(var e,t,n=0,r="",o=arguments.length;n<o;n++)(e=arguments[n])&&(t=Lx(e))&&(r&&(r+=" "),r+=t);return r}const Uk={};function Gk(e){const t={};return e.forEach(n=>{Object.entries(n).forEach(([r,o])=>{t[r]?t[r]=Je(t[r],o):t[r]=o})}),t}function cc({theme:e,classNames:t,props:n,stylesCtx:r}){const i=(Array.isArray(t)?t:[t]).map(s=>typeof s=="function"?s(e,n,r):s||Uk);return Gk(i)}function wl({theme:e,styles:t,props:n,stylesCtx:r}){return(Array.isArray(t)?t:[t]).reduce((i,s)=>typeof s=="function"?{...i,...s(e,n,r)}:{...i,...s},{})}const Ix=y.createContext(null);function vr(){const e=y.useContext(Ix);if(!e)throw new Error("[@mantine/core] MantineProvider was not found in tree");return e}function Xk(){return vr().cssVariablesResolver}function Qk(){return vr().classNamesPrefix}function Hp(){return vr().getStyleNonce}function Yk(){return vr().withStaticClasses}function Kk(){return vr().headless}function qk(){var e;return(e=vr().stylesTransform)==null?void 0:e.sx}function Zk(){var e;return(e=vr().stylesTransform)==null?void 0:e.styles}function Dx(){return vr().env||"default"}function Jk(e){return/^#?([0-9A-F]{3}){1,2}([0-9A-F]{2})?$/i.test(e)}function ej(e){let t=e.replace("#","");if(t.length===3){const s=t.split("");t=[s[0],s[0],s[1],s[1],s[2],s[2]].join("")}if(t.length===8){const s=parseInt(t.slice(6,8),16)/255;return{r:parseInt(t.slice(0,2),16),g:parseInt(t.slice(2,4),16),b:parseInt(t.slice(4,6),16),a:s}}const n=parseInt(t,16),r=n>>16&255,o=n>>8&255,i=n&255;return{r,g:o,b:i,a:1}}function tj(e){const[t,n,r,o]=e.replace(/[^0-9,./]/g,"").split(/[/,]/).map(Number);return{r:t,g:n,b:r,a:o===void 0?1:o}}function nj(e){const t=/^hsla?\(\s*(\d+)\s*,\s*(\d+%)\s*,\s*(\d+%)\s*(,\s*(0?\.\d+|\d+(\.\d+)?))?\s*\)$/i,n=e.match(t);if(!n)return{r:0,g:0,b:0,a:1};const r=parseInt(n[1],10),o=parseInt(n[2],10)/100,i=parseInt(n[3],10)/100,s=n[5]?parseFloat(n[5]):void 0,a=(1-Math.abs(2*i-1))*o,l=r/60,u=a*(1-Math.abs(l%2-1)),d=i-a/2;let f,p,h;return l>=0&&l<1?(f=a,p=u,h=0):l>=1&&l<2?(f=u,p=a,h=0):l>=2&&l<3?(f=0,p=a,h=u):l>=3&&l<4?(f=0,p=u,h=a):l>=4&&l<5?(f=u,p=0,h=a):(f=a,p=0,h=u),{r:Math.round((f+d)*255),g:Math.round((p+d)*255),b:Math.round((h+d)*255),a:s||1}}function Up(e){return Jk(e)?ej(e):e.startsWith("rgb")?tj(e):e.startsWith("hsl")?nj(e):{r:0,g:0,b:0,a:1}}function ma(e,t){if(e.startsWith("var("))return`color-mix(in srgb, ${e}, black ${t*100}%)`;const{r:n,g:r,b:o,a:i}=Up(e),s=1-t,a=l=>Math.round(l*s);return`rgba(${a(n)}, ${a(r)}, ${a(o)}, ${i})`}function vs(e,t){return typeof e.primaryShade=="number"?e.primaryShade:t==="dark"?e.primaryShade.dark:e.primaryShade.light}function Au(e){return e<=.03928?e/12.92:((e+.055)/1.055)**2.4}function rj(e){const t=e.match(/oklch\((.*?)%\s/);return t?parseFloat(t[1]):null}function oj(e){if(e.startsWith("oklch("))return(rj(e)||0)/100;const{r:t,g:n,b:r}=Up(e),o=t/255,i=n/255,s=r/255,a=Au(o),l=Au(i),u=Au(s);return .2126*a+.7152*l+.0722*u}function Pi(e,t=.179){return e.startsWith("var(")?!1:oj(e)>t}function Ls({color:e,theme:t,colorScheme:n}){if(typeof e!="string")throw new Error(`[@mantine/core] Failed to parse color. Expected color to be a string, instead got ${typeof e}`);if(e==="bright")return{color:e,value:n==="dark"?t.white:t.black,shade:void 0,isThemeColor:!1,isLight:Pi(n==="dark"?t.white:t.black,t.luminanceThreshold),variable:"--mantine-color-bright"};if(e==="dimmed")return{color:e,value:n==="dark"?t.colors.dark[2]:t.colors.gray[7],shade:void 0,isThemeColor:!1,isLight:Pi(n==="dark"?t.colors.dark[2]:t.colors.gray[6],t.luminanceThreshold),variable:"--mantine-color-dimmed"};if(e==="white"||e==="black")return{color:e,value:e==="white"?t.white:t.black,shade:void 0,isThemeColor:!1,isLight:Pi(e==="white"?t.white:t.black,t.luminanceThreshold),variable:`--mantine-color-${e}`};const[r,o]=e.split("."),i=o?Number(o):void 0,s=r in t.colors;if(s){const a=i!==void 0?t.colors[r][i]:t.colors[r][vs(t,n||"light")];return{color:r,value:a,shade:i,isThemeColor:s,isLight:Pi(a,t.luminanceThreshold),variable:o?`--mantine-color-${r}-${i}`:`--mantine-color-${r}-filled`}}return{color:e,value:e,isThemeColor:s,isLight:Pi(e,t.luminanceThreshold),shade:i,variable:void 0}}function xs(e,t){const n=Ls({color:e||t.primaryColor,theme:t});return n.variable?`var(${n.variable})`:e}function vg(e,t){const n={from:(e==null?void 0:e.from)||t.defaultGradient.from,to:(e==null?void 0:e.to)||t.defaultGradient.to,deg:(e==null?void 0:e.deg)??t.defaultGradient.deg??0},r=xs(n.from,t),o=xs(n.to,t);return`linear-gradient(${n.deg}deg, ${r} 0%, ${o} 100%)`}function sn(e,t){if(typeof e!="string"||t>1||t<0)return"rgba(0, 0, 0, 1)";if(e.startsWith("var(")){const i=(1-t)*100;return`color-mix(in srgb, ${e}, transparent ${i}%)`}if(e.startsWith("oklch"))return e.includes("/")?e.replace(/\/\s*[\d.]+\s*\)/,`/ ${t})`):e.replace(")",` / ${t})`);const{r:n,g:r,b:o}=Up(e);return`rgba(${n}, ${r}, ${o}, ${t})`}const ao=sn,ij=({color:e,theme:t,variant:n,gradient:r,autoContrast:o})=>{const i=Ls({color:e,theme:t}),s=typeof o=="boolean"?o:t.autoContrast;if(n==="filled"){const a=s&&i.isLight?"var(--mantine-color-black)":"var(--mantine-color-white)";return i.isThemeColor?i.shade===void 0?{background:`var(--mantine-color-${e}-filled)`,hover:`var(--mantine-color-${e}-filled-hover)`,color:a,border:`${T(1)} solid transparent`}:{background:`var(--mantine-color-${i.color}-${i.shade})`,hover:`var(--mantine-color-${i.color}-${i.shade===9?8:i.shade+1})`,color:a,border:`${T(1)} solid transparent`}:{background:e,hover:ma(e,.1),color:a,border:`${T(1)} solid transparent`}}if(n==="light"){if(i.isThemeColor){if(i.shade===void 0)return{background:`var(--mantine-color-${e}-light)`,hover:`var(--mantine-color-${e}-light-hover)`,color:`var(--mantine-color-${e}-light-color)`,border:`${T(1)} solid transparent`};const a=t.colors[i.color][i.shade];return{background:sn(a,.1),hover:sn(a,.12),color:`var(--mantine-color-${i.color}-${Math.min(i.shade,6)})`,border:`${T(1)} solid transparent`}}return{background:sn(e,.1),hover:sn(e,.12),color:e,border:`${T(1)} solid transparent`}}if(n==="outline")return i.isThemeColor?i.shade===void 0?{background:"transparent",hover:`var(--mantine-color-${e}-outline-hover)`,color:`var(--mantine-color-${e}-outline)`,border:`${T(1)} solid var(--mantine-color-${e}-outline)`}:{background:"transparent",hover:sn(t.colors[i.color][i.shade],.05),color:`var(--mantine-color-${i.color}-${i.shade})`,border:`${T(1)} solid var(--mantine-color-${i.color}-${i.shade})`}:{background:"transparent",hover:sn(e,.05),color:e,border:`${T(1)} solid ${e}`};if(n==="subtle"){if(i.isThemeColor){if(i.shade===void 0)return{background:"transparent",hover:`var(--mantine-color-${e}-light-hover)`,color:`var(--mantine-color-${e}-light-color)`,border:`${T(1)} solid transparent`};const a=t.colors[i.color][i.shade];return{background:"transparent",hover:sn(a,.12),color:`var(--mantine-color-${i.color}-${Math.min(i.shade,6)})`,border:`${T(1)} solid transparent`}}return{background:"transparent",hover:sn(e,.12),color:e,border:`${T(1)} solid transparent`}}return n==="transparent"?i.isThemeColor?i.shade===void 0?{background:"transparent",hover:"transparent",color:`var(--mantine-color-${e}-light-color)`,border:`${T(1)} solid transparent`}:{background:"transparent",hover:"transparent",color:`var(--mantine-color-${i.color}-${Math.min(i.shade,6)})`,border:`${T(1)} solid transparent`}:{background:"transparent",hover:"transparent",color:e,border:`${T(1)} solid transparent`}:n==="white"?i.isThemeColor?i.shade===void 0?{background:"var(--mantine-color-white)",hover:ma(t.white,.01),color:`var(--mantine-color-${e}-filled)`,border:`${T(1)} solid transparent`}:{background:"var(--mantine-color-white)",hover:ma(t.white,.01),color:`var(--mantine-color-${i.color}-${i.shade})`,border:`${T(1)} solid transparent`}:{background:"var(--mantine-color-white)",hover:ma(t.white,.01),color:e,border:`${T(1)} solid transparent`}:n==="gradient"?{background:vg(r,t),hover:vg(r,t),color:"var(--mantine-color-white)",border:"none"}:n==="default"?{background:"var(--mantine-color-default)",hover:"var(--mantine-color-default-hover)",color:"var(--mantine-color-default-color)",border:`${T(1)} solid var(--mantine-color-default-border)`}:{}},sj={dark:["#C9C9C9","#b8b8b8","#828282","#696969","#424242","#3b3b3b","#2e2e2e","#242424","#1f1f1f","#141414"],gray:["#f8f9fa","#f1f3f5","#e9ecef","#dee2e6","#ced4da","#adb5bd","#868e96","#495057","#343a40","#212529"],red:["#fff5f5","#ffe3e3","#ffc9c9","#ffa8a8","#ff8787","#ff6b6b","#fa5252","#f03e3e","#e03131","#c92a2a"],pink:["#fff0f6","#ffdeeb","#fcc2d7","#faa2c1","#f783ac","#f06595","#e64980","#d6336c","#c2255c","#a61e4d"],grape:["#f8f0fc","#f3d9fa","#eebefa","#e599f7","#da77f2","#cc5de8","#be4bdb","#ae3ec9","#9c36b5","#862e9c"],violet:["#f3f0ff","#e5dbff","#d0bfff","#b197fc","#9775fa","#845ef7","#7950f2","#7048e8","#6741d9","#5f3dc4"],indigo:["#edf2ff","#dbe4ff","#bac8ff","#91a7ff","#748ffc","#5c7cfa","#4c6ef5","#4263eb","#3b5bdb","#364fc7"],blue:["#e7f5ff","#d0ebff","#a5d8ff","#74c0fc","#4dabf7","#339af0","#228be6","#1c7ed6","#1971c2","#1864ab"],cyan:["#e3fafc","#c5f6fa","#99e9f2","#66d9e8","#3bc9db","#22b8cf","#15aabf","#1098ad","#0c8599","#0b7285"],teal:["#e6fcf5","#c3fae8","#96f2d7","#63e6be","#38d9a9","#20c997","#12b886","#0ca678","#099268","#087f5b"],green:["#ebfbee","#d3f9d8","#b2f2bb","#8ce99a","#69db7c","#51cf66","#40c057","#37b24d","#2f9e44","#2b8a3e"],lime:["#f4fce3","#e9fac8","#d8f5a2","#c0eb75","#a9e34b","#94d82d","#82c91e","#74b816","#66a80f","#5c940d"],yellow:["#fff9db","#fff3bf","#ffec99","#ffe066","#ffd43b","#fcc419","#fab005","#f59f00","#f08c00","#e67700"],orange:["#fff4e6","#ffe8cc","#ffd8a8","#ffc078","#ffa94d","#ff922b","#fd7e14","#f76707","#e8590c","#d9480f"]},xg="-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica, Arial, sans-serif, Apple Color Emoji, Segoe UI Emoji",Gp={scale:1,fontSmoothing:!0,focusRing:"auto",white:"#fff",black:"#000",colors:sj,primaryShade:{light:6,dark:8},primaryColor:"blue",variantColorResolver:ij,autoContrast:!1,luminanceThreshold:.3,fontFamily:xg,fontFamilyMonospace:"ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, Liberation Mono, Courier New, monospace",respectReducedMotion:!1,cursorType:"default",defaultGradient:{from:"blue",to:"cyan",deg:45},defaultRadius:"sm",activeClassName:"mantine-active",focusClassName:"",headings:{fontFamily:xg,fontWeight:"700",textWrap:"wrap",sizes:{h1:{fontSize:T(34),lineHeight:"1.3"},h2:{fontSize:T(26),lineHeight:"1.35"},h3:{fontSize:T(22),lineHeight:"1.4"},h4:{fontSize:T(18),lineHeight:"1.45"},h5:{fontSize:T(16),lineHeight:"1.5"},h6:{fontSize:T(14),lineHeight:"1.5"}}},fontSizes:{xs:T(12),sm:T(14),md:T(16),lg:T(18),xl:T(20)},lineHeights:{xs:"1.4",sm:"1.45",md:"1.55",lg:"1.6",xl:"1.65"},radius:{xs:T(2),sm:T(4),md:T(8),lg:T(16),xl:T(32)},spacing:{xs:T(10),sm:T(12),md:T(16),lg:T(20),xl:T(32)},breakpoints:{xs:"36em",sm:"48em",md:"62em",lg:"75em",xl:"88em"},shadows:{xs:`0 ${T(1)} ${T(3)} rgba(0, 0, 0, 0.05), 0 ${T(1)} ${T(2)} rgba(0, 0, 0, 0.1)`,sm:`0 ${T(1)} ${T(3)} rgba(0, 0, 0, 0.05), rgba(0, 0, 0, 0.05) 0 ${T(10)} ${T(15)} ${T(-5)}, rgba(0, 0, 0, 0.04) 0 ${T(7)} ${T(7)} ${T(-5)}`,md:`0 ${T(1)} ${T(3)} rgba(0, 0, 0, 0.05), rgba(0, 0, 0, 0.05) 0 ${T(20)} ${T(25)} ${T(-5)}, rgba(0, 0, 0, 0.04) 0 ${T(10)} ${T(10)} ${T(-5)}`,lg:`0 ${T(1)} ${T(3)} rgba(0, 0, 0, 0.05), rgba(0, 0, 0, 0.05) 0 ${T(28)} ${T(23)} ${T(-7)}, rgba(0, 0, 0, 0.04) 0 ${T(12)} ${T(12)} ${T(-7)}`,xl:`0 ${T(1)} ${T(3)} rgba(0, 0, 0, 0.05), rgba(0, 0, 0, 0.05) 0 ${T(36)} ${T(28)} ${T(-7)}, rgba(0, 0, 0, 0.04) 0 ${T(17)} ${T(17)} ${T(-7)}`},other:{},components:{}};function wg(e){return e==="auto"||e==="dark"||e==="light"}function aj({key:e="mantine-color-scheme-value"}={}){let t;return{get:n=>{if(typeof window>"u")return n;try{const r=window.localStorage.getItem(e);return wg(r)?r:n}catch{return n}},set:n=>{try{window.localStorage.setItem(e,n)}catch(r){console.warn("[@mantine/core] Local storage color scheme manager was unable to save color scheme.",r)}},subscribe:n=>{t=r=>{r.storageArea===window.localStorage&&r.key===e&&wg(r.newValue)&&n(r.newValue)},window.addEventListener("storage",t)},unsubscribe:()=>{window.removeEventListener("storage",t)},clear:()=>{window.localStorage.removeItem(e)}}}const lj="[@mantine/core] MantineProvider: Invalid theme.primaryColor, it accepts only key of theme.colors, learn more – https://mantine.dev/theming/colors/#primary-color",bg="[@mantine/core] MantineProvider: Invalid theme.primaryShade, it accepts only 0-9 integers or an object { light: 0-9, dark: 0-9 }";function zu(e){return e<0||e>9?!1:parseInt(e.toString(),10)===e}function Sg(e){if(!(e.primaryColor in e.colors))throw new Error(lj);if(typeof e.primaryShade=="object"&&(!zu(e.primaryShade.dark)||!zu(e.primaryShade.light)))throw new Error(bg);if(typeof e.primaryShade=="number"&&!zu(e.primaryShade))throw new Error(bg)}function cj(e,t){var r;if(!t)return Sg(e),e;const n=Dp(e,t);return t.fontFamily&&!((r=t.headings)!=null&&r.fontFamily)&&(n.headings.fontFamily=t.fontFamily),Sg(n),n}const Xp=y.createContext(null),uj=()=>y.useContext(Xp)||Gp;function Ln(){const e=y.useContext(Xp);if(!e)throw new Error("@mantine/core: MantineProvider was not found in component tree, make sure you have it in your app");return e}function Bx({theme:e,children:t,inherit:n=!0}){const r=uj(),o=y.useMemo(()=>cj(n?r:Gp,e),[e,r,n]);return c.jsx(Xp.Provider,{value:o,children:t})}Bx.displayName="@mantine/core/MantineThemeProvider";function dj(){const e=Ln(),t=Hp(),n=fn(e.breakpoints).reduce((r,o)=>{const i=e.breakpoints[o].includes("px"),s=wk(e.breakpoints[o]),a=i?`${s-.1}px`:gg(s-.1),l=i?`${s}px`:gg(s);return`${r}@media (max-width: ${a}) {.mantine-visible-from-${o} {display: none !important;}}@media (min-width: ${l}) {.mantine-hidden-from-${o} {display: none !important;}}`},"");return c.jsx("style",{"data-mantine-styles":"classes",nonce:t==null?void 0:t(),dangerouslySetInnerHTML:{__html:n}})}function Mu(e){return Object.entries(e).map(([t,n])=>`${t}: ${n};`).join("")}function Ri(e,t){return(Array.isArray(e)?e:[e]).reduce((r,o)=>`${o}{${r}}`,t)}function fj(e,t){const n=Mu(e.variables),r=n?Ri(t,n):"",o=Mu(e.dark),i=Mu(e.light),s=o?Ri(t===":host"?`${t}([data-mantine-color-scheme="dark"])`:`${t}[data-mantine-color-scheme="dark"]`,o):"",a=i?Ri(t===":host"?`${t}([data-mantine-color-scheme="light"])`:`${t}[data-mantine-color-scheme="light"]`,i):"";return`${r}${s}${a}`}function pj({color:e,theme:t,autoContrast:n}){return t.autoContrast&&Ls({color:e||t.primaryColor,theme:t}).isLight?"var(--mantine-color-black)":"var(--mantine-color-white)"}function Cg(e,t){return pj({color:e.colors[e.primaryColor][vs(e,t)],theme:e,autoContrast:null})}function ga({theme:e,color:t,colorScheme:n,name:r=t,withColorValues:o=!0}){if(!e.colors[t])return{};if(n==="light"){const a=vs(e,"light"),l={[`--mantine-color-${r}-text`]:`var(--mantine-color-${r}-filled)`,[`--mantine-color-${r}-filled`]:`var(--mantine-color-${r}-${a})`,[`--mantine-color-${r}-filled-hover`]:`var(--mantine-color-${r}-${a===9?8:a+1})`,[`--mantine-color-${r}-light`]:ao(e.colors[t][a],.1),[`--mantine-color-${r}-light-hover`]:ao(e.colors[t][a],.12),[`--mantine-color-${r}-light-color`]:`var(--mantine-color-${r}-${a})`,[`--mantine-color-${r}-outline`]:`var(--mantine-color-${r}-${a})`,[`--mantine-color-${r}-outline-hover`]:ao(e.colors[t][a],.05)};return o?{[`--mantine-color-${r}-0`]:e.colors[t][0],[`--mantine-color-${r}-1`]:e.colors[t][1],[`--mantine-color-${r}-2`]:e.colors[t][2],[`--mantine-color-${r}-3`]:e.colors[t][3],[`--mantine-color-${r}-4`]:e.colors[t][4],[`--mantine-color-${r}-5`]:e.colors[t][5],[`--mantine-color-${r}-6`]:e.colors[t][6],[`--mantine-color-${r}-7`]:e.colors[t][7],[`--mantine-color-${r}-8`]:e.colors[t][8],[`--mantine-color-${r}-9`]:e.colors[t][9],...l}:l}const i=vs(e,"dark"),s={[`--mantine-color-${r}-text`]:`var(--mantine-color-${r}-4)`,[`--mantine-color-${r}-filled`]:`var(--mantine-color-${r}-${i})`,[`--mantine-color-${r}-filled-hover`]:`var(--mantine-color-${r}-${i===9?8:i+1})`,[`--mantine-color-${r}-light`]:ao(e.colors[t][Math.max(0,i-2)],.15),[`--mantine-color-${r}-light-hover`]:ao(e.colors[t][Math.max(0,i-2)],.2),[`--mantine-color-${r}-light-color`]:`var(--mantine-color-${r}-${Math.max(i-5,0)})`,[`--mantine-color-${r}-outline`]:`var(--mantine-color-${r}-${Math.max(i-4,0)})`,[`--mantine-color-${r}-outline-hover`]:ao(e.colors[t][Math.max(i-4,0)],.05)};return o?{[`--mantine-color-${r}-0`]:e.colors[t][0],[`--mantine-color-${r}-1`]:e.colors[t][1],[`--mantine-color-${r}-2`]:e.colors[t][2],[`--mantine-color-${r}-3`]:e.colors[t][3],[`--mantine-color-${r}-4`]:e.colors[t][4],[`--mantine-color-${r}-5`]:e.colors[t][5],[`--mantine-color-${r}-6`]:e.colors[t][6],[`--mantine-color-${r}-7`]:e.colors[t][7],[`--mantine-color-${r}-8`]:e.colors[t][8],[`--mantine-color-${r}-9`]:e.colors[t][9],...s}:s}function hj(e){return!!e&&typeof e=="object"&&"mantine-virtual-color"in e}function lo(e,t,n){fn(t).forEach(r=>Object.assign(e,{[`--mantine-${n}-${r}`]:t[r]}))}const Fx=e=>{const t=vs(e,"light"),n=e.defaultRadius in e.radius?e.radius[e.defaultRadius]:T(e.defaultRadius),r={variables:{"--mantine-scale":e.scale.toString(),"--mantine-cursor-type":e.cursorType,"--mantine-color-scheme":"light dark","--mantine-webkit-font-smoothing":e.fontSmoothing?"antialiased":"unset","--mantine-moz-font-smoothing":e.fontSmoothing?"grayscale":"unset","--mantine-color-white":e.white,"--mantine-color-black":e.black,"--mantine-line-height":e.lineHeights.md,"--mantine-font-family":e.fontFamily,"--mantine-font-family-monospace":e.fontFamilyMonospace,"--mantine-font-family-headings":e.headings.fontFamily,"--mantine-heading-font-weight":e.headings.fontWeight,"--mantine-heading-text-wrap":e.headings.textWrap,"--mantine-radius-default":n,"--mantine-primary-color-filled":`var(--mantine-color-${e.primaryColor}-filled)`,"--mantine-primary-color-filled-hover":`var(--mantine-color-${e.primaryColor}-filled-hover)`,"--mantine-primary-color-light":`var(--mantine-color-${e.primaryColor}-light)`,"--mantine-primary-color-light-hover":`var(--mantine-color-${e.primaryColor}-light-hover)`,"--mantine-primary-color-light-color":`var(--mantine-color-${e.primaryColor}-light-color)`},light:{"--mantine-primary-color-contrast":Cg(e,"light"),"--mantine-color-bright":"var(--mantine-color-black)","--mantine-color-text":e.black,"--mantine-color-body":e.white,"--mantine-color-error":"var(--mantine-color-red-6)","--mantine-color-placeholder":"var(--mantine-color-gray-5)","--mantine-color-anchor":`var(--mantine-color-${e.primaryColor}-${t})`,"--mantine-color-default":"var(--mantine-color-white)","--mantine-color-default-hover":"var(--mantine-color-gray-0)","--mantine-color-default-color":"var(--mantine-color-black)","--mantine-color-default-border":"var(--mantine-color-gray-4)","--mantine-color-dimmed":"var(--mantine-color-gray-6)"},dark:{"--mantine-primary-color-contrast":Cg(e,"dark"),"--mantine-color-bright":"var(--mantine-color-white)","--mantine-color-text":"var(--mantine-color-dark-0)","--mantine-color-body":"var(--mantine-color-dark-7)","--mantine-color-error":"var(--mantine-color-red-8)","--mantine-color-placeholder":"var(--mantine-color-dark-3)","--mantine-color-anchor":`var(--mantine-color-${e.primaryColor}-4)`,"--mantine-color-default":"var(--mantine-color-dark-6)","--mantine-color-default-hover":"var(--mantine-color-dark-5)","--mantine-color-default-color":"var(--mantine-color-white)","--mantine-color-default-border":"var(--mantine-color-dark-4)","--mantine-color-dimmed":"var(--mantine-color-dark-2)"}};lo(r.variables,e.breakpoints,"breakpoint"),lo(r.variables,e.spacing,"spacing"),lo(r.variables,e.fontSizes,"font-size"),lo(r.variables,e.lineHeights,"line-height"),lo(r.variables,e.shadows,"shadow"),lo(r.variables,e.radius,"radius"),e.colors[e.primaryColor].forEach((i,s)=>{r.variables[`--mantine-primary-color-${s}`]=`var(--mantine-color-${e.primaryColor}-${s})`}),fn(e.colors).forEach(i=>{const s=e.colors[i];if(hj(s)){Object.assign(r.light,ga({theme:e,name:s.name,color:s.light,colorScheme:"light",withColorValues:!0})),Object.assign(r.dark,ga({theme:e,name:s.name,color:s.dark,colorScheme:"dark",withColorValues:!0}));return}s.forEach((a,l)=>{r.variables[`--mantine-color-${i}-${l}`]=a}),Object.assign(r.light,ga({theme:e,color:i,colorScheme:"light",withColorValues:!1})),Object.assign(r.dark,ga({theme:e,color:i,colorScheme:"dark",withColorValues:!1}))});const o=e.headings.sizes;return fn(o).forEach(i=>{r.variables[`--mantine-${i}-font-size`]=o[i].fontSize,r.variables[`--mantine-${i}-line-height`]=o[i].lineHeight,r.variables[`--mantine-${i}-font-weight`]=o[i].fontWeight||e.headings.fontWeight}),r};function mj({theme:e,generator:t}){const n=Fx(e),r=t==null?void 0:t(e);return r?Dp(n,r):n}const Lu=Fx(Gp);function gj(e){const t={variables:{},light:{},dark:{}};return fn(e.variables).forEach(n=>{Lu.variables[n]!==e.variables[n]&&(t.variables[n]=e.variables[n])}),fn(e.light).forEach(n=>{Lu.light[n]!==e.light[n]&&(t.light[n]=e.light[n])}),fn(e.dark).forEach(n=>{Lu.dark[n]!==e.dark[n]&&(t.dark[n]=e.dark[n])}),t}function yj(e){return`
  ${e}[data-mantine-color-scheme="dark"] { --mantine-color-scheme: dark; }
  ${e}[data-mantine-color-scheme="light"] { --mantine-color-scheme: light; }
`}function Vx({cssVariablesSelector:e,deduplicateCssVariables:t}){const n=Ln(),r=Hp(),o=Xk(),i=mj({theme:n,generator:o}),s=e===":root"&&t,a=s?gj(i):i,l=fj(a,e);return l?c.jsx("style",{"data-mantine-styles":!0,nonce:r==null?void 0:r(),dangerouslySetInnerHTML:{__html:`${l}${s?"":yj(e)}`}}):null}Vx.displayName="@mantine/CssVariables";function vj(){const e=console.error;console.error=(...t)=>{t.length>1&&typeof t[0]=="string"&&t[0].toLowerCase().includes("extra attributes from the server")&&typeof t[1]=="string"&&t[1].toLowerCase().includes("data-mantine-color-scheme")||e(...t)}}function co(e,t){var o,i;const n=typeof window<"u"&&"matchMedia"in window&&((o=window.matchMedia("(prefers-color-scheme: dark)"))==null?void 0:o.matches),r=e!=="auto"?e:n?"dark":"light";(i=t())==null||i.setAttribute("data-mantine-color-scheme",r)}function xj({manager:e,defaultColorScheme:t,getRootElement:n,forceColorScheme:r}){const o=y.useRef(null),[i,s]=y.useState(()=>e.get(t)),a=r||i,l=y.useCallback(d=>{r||(co(d,n),s(d),e.set(d))},[e.set,a,r]),u=y.useCallback(()=>{s(t),co(t,n),e.clear()},[e.clear,t]);return y.useEffect(()=>(e.subscribe(l),e.unsubscribe),[e.subscribe,e.unsubscribe]),ii(()=>{co(e.get(t),n)},[]),y.useEffect(()=>{var f;if(r)return co(r,n),()=>{};r===void 0&&co(i,n),typeof window<"u"&&"matchMedia"in window&&(o.current=window.matchMedia("(prefers-color-scheme: dark)"));const d=p=>{i==="auto"&&co(p.matches?"dark":"light",n)};return(f=o.current)==null||f.addEventListener("change",d),()=>{var p;return(p=o.current)==null?void 0:p.removeEventListener("change",d)}},[i,r]),{colorScheme:a,setColorScheme:l,clearColorScheme:u}}function wj({respectReducedMotion:e,getRootElement:t}){ii(()=>{var n;e&&((n=t())==null||n.setAttribute("data-respect-reduced-motion","true"))},[e])}vj();function Wx({theme:e,children:t,getStyleNonce:n,withStaticClasses:r=!0,withGlobalClasses:o=!0,deduplicateCssVariables:i=!0,withCssVariables:s=!0,cssVariablesSelector:a=":root",classNamesPrefix:l="mantine",colorSchemeManager:u=aj(),defaultColorScheme:d="light",getRootElement:f=()=>document.documentElement,cssVariablesResolver:p,forceColorScheme:h,stylesTransform:x,env:w}){const{colorScheme:S,setColorScheme:g,clearColorScheme:m}=xj({defaultColorScheme:d,forceColorScheme:h,manager:u,getRootElement:f});return wj({respectReducedMotion:(e==null?void 0:e.respectReducedMotion)||!1,getRootElement:f}),c.jsx(Ix.Provider,{value:{colorScheme:S,setColorScheme:g,clearColorScheme:m,getRootElement:f,classNamesPrefix:l,getStyleNonce:n,cssVariablesResolver:p,cssVariablesSelector:a,withStaticClasses:r,stylesTransform:x,env:w},children:c.jsxs(Bx,{theme:e,children:[s&&c.jsx(Vx,{cssVariablesSelector:a,deduplicateCssVariables:i}),o&&c.jsx(dj,{}),t]})})}Wx.displayName="@mantine/core/MantineProvider";function uc({classNames:e,styles:t,props:n,stylesCtx:r}){const o=Ln();return{resolvedClassNames:cc({theme:o,classNames:e,props:n,stylesCtx:r||void 0}),resolvedStyles:wl({theme:o,styles:t,props:n,stylesCtx:r||void 0})}}const bj={always:"mantine-focus-always",auto:"mantine-focus-auto",never:"mantine-focus-never"};function Sj({theme:e,options:t,unstyled:n}){return Je((t==null?void 0:t.focusable)&&!n&&(e.focusClassName||bj[e.focusRing]),(t==null?void 0:t.active)&&!n&&e.activeClassName)}function Cj({selector:e,stylesCtx:t,options:n,props:r,theme:o}){return cc({theme:o,classNames:n==null?void 0:n.classNames,props:(n==null?void 0:n.props)||r,stylesCtx:t})[e]}function kg({selector:e,stylesCtx:t,theme:n,classNames:r,props:o}){return cc({theme:n,classNames:r,props:o,stylesCtx:t})[e]}function kj({rootSelector:e,selector:t,className:n}){return e===t?n:void 0}function jj({selector:e,classes:t,unstyled:n}){return n?void 0:t[e]}function $j({themeName:e,classNamesPrefix:t,selector:n,withStaticClass:r}){return r===!1?[]:e.map(o=>`${t}-${o}-${n}`)}function Ej({themeName:e,theme:t,selector:n,props:r,stylesCtx:o}){return e.map(i=>{var s,a;return(a=cc({theme:t,classNames:(s=t.components[i])==null?void 0:s.classNames,props:r,stylesCtx:o}))==null?void 0:a[n]})}function Pj({options:e,classes:t,selector:n,unstyled:r}){return e!=null&&e.variant&&!r?t[`${n}--${e.variant}`]:void 0}function Rj({theme:e,options:t,themeName:n,selector:r,classNamesPrefix:o,classNames:i,classes:s,unstyled:a,className:l,rootSelector:u,props:d,stylesCtx:f,withStaticClasses:p,headless:h,transformedStyles:x}){return Je(Sj({theme:e,options:t,unstyled:a||h}),Ej({theme:e,themeName:n,selector:r,props:d,stylesCtx:f}),Pj({options:t,classes:s,selector:r,unstyled:a}),kg({selector:r,stylesCtx:f,theme:e,classNames:i,props:d}),kg({selector:r,stylesCtx:f,theme:e,classNames:x,props:d}),Cj({selector:r,stylesCtx:f,options:t,props:d,theme:e}),kj({rootSelector:u,selector:r,className:l}),jj({selector:r,classes:s,unstyled:a||h}),p&&!h&&$j({themeName:n,classNamesPrefix:o,selector:r,withStaticClass:t==null?void 0:t.withStaticClass}),t==null?void 0:t.className)}function _j({theme:e,themeName:t,props:n,stylesCtx:r,selector:o}){return t.map(i=>{var s;return wl({theme:e,styles:(s=e.components[i])==null?void 0:s.styles,props:n,stylesCtx:r})[o]}).reduce((i,s)=>({...i,...s}),{})}function pf({style:e,theme:t}){return Array.isArray(e)?[...e].reduce((n,r)=>({...n,...pf({style:r,theme:t})}),{}):typeof e=="function"?e(t):e??{}}function Nj(e){return e.reduce((t,n)=>(n&&Object.keys(n).forEach(r=>{t[r]={...t[r],...Bp(n[r])}}),t),{})}function Tj({vars:e,varsResolver:t,theme:n,props:r,stylesCtx:o,selector:i,themeName:s,headless:a}){var l;return(l=Nj([a?{}:t==null?void 0:t(n,r,o),...s.map(u=>{var d,f,p;return(p=(f=(d=n.components)==null?void 0:d[u])==null?void 0:f.vars)==null?void 0:p.call(f,n,r,o)}),e==null?void 0:e(n,r,o)]))==null?void 0:l[i]}function Oj({theme:e,themeName:t,selector:n,options:r,props:o,stylesCtx:i,rootSelector:s,styles:a,style:l,vars:u,varsResolver:d,headless:f,withStylesTransform:p}){return{...!p&&_j({theme:e,themeName:t,props:o,stylesCtx:i,selector:n}),...!p&&wl({theme:e,styles:a,props:o,stylesCtx:i})[n],...!p&&wl({theme:e,styles:r==null?void 0:r.styles,props:(r==null?void 0:r.props)||o,stylesCtx:i})[n],...Tj({theme:e,props:o,stylesCtx:i,vars:u,varsResolver:d,selector:n,themeName:t,headless:f}),...s===n?pf({style:l,theme:e}):null,...pf({style:r==null?void 0:r.style,theme:e})}}function Aj({props:e,stylesCtx:t,themeName:n}){var s;const r=Ln(),o=(s=Zk())==null?void 0:s();return{getTransformedStyles:a=>o?[...a.map(u=>o(u,{props:e,theme:r,ctx:t})),...n.map(u=>{var d;return o((d=r.components[u])==null?void 0:d.styles,{props:e,theme:r,ctx:t})})].filter(Boolean):[],withStylesTransform:!!o}}function ce({name:e,classes:t,props:n,stylesCtx:r,className:o,style:i,rootSelector:s="root",unstyled:a,classNames:l,styles:u,vars:d,varsResolver:f}){const p=Ln(),h=Qk(),x=Yk(),w=Kk(),S=(Array.isArray(e)?e:[e]).filter(v=>v),{withStylesTransform:g,getTransformedStyles:m}=Aj({props:n,stylesCtx:r,themeName:S});return(v,b)=>({className:Rj({theme:p,options:b,themeName:S,selector:v,classNamesPrefix:h,classNames:l,classes:t,unstyled:a,className:o,rootSelector:s,props:n,stylesCtx:r,withStaticClasses:x,headless:w,transformedStyles:m([b==null?void 0:b.styles,u])}),style:Oj({theme:p,themeName:S,selector:v,options:b,props:n,stylesCtx:r,rootSelector:s,styles:u,style:i,vars:d,varsResolver:f,headless:w,withStylesTransform:g})})}function H(e,t,n){var s;const r=Ln(),o=(s=r.components[e])==null?void 0:s.defaultProps,i=typeof o=="function"?o(r):o;return{...t,...i,...Bp(n)}}function Iu(e){return fn(e).reduce((t,n)=>e[n]!==void 0?`${t}${vk(n)}:${e[n]};`:t,"").trim()}function zj({selector:e,styles:t,media:n,container:r}){const o=t?Iu(t):"",i=Array.isArray(n)?n.map(a=>`@media${a.query}{${e}{${Iu(a.styles)}}}`):[],s=Array.isArray(r)?r.map(a=>`@container ${a.query}{${e}{${Iu(a.styles)}}}`):[];return`${o?`${e}{${o}}`:""}${i.join("")}${s.join("")}`.trim()}function Mj(e){const t=Hp();return c.jsx("style",{"data-mantine-styles":"inline",nonce:t==null?void 0:t(),dangerouslySetInnerHTML:{__html:zj(e)}})}function dc(e){const{m:t,mx:n,my:r,mt:o,mb:i,ml:s,mr:a,me:l,ms:u,p:d,px:f,py:p,pt:h,pb:x,pl:w,pr:S,pe:g,ps:m,bd:v,bg:b,c:C,opacity:j,ff:$,fz:E,fw:R,lts:_,ta:D,lh:I,fs:z,tt:F,td:U,w:M,miw:V,maw:P,h:O,mih:L,mah:K,bgsz:Q,bgp:q,bgr:te,bga:N,pos:B,top:G,left:Ae,bottom:ae,right:Ce,inset:Jt,display:en,flex:wr,hiddenFrom:Zr,visibleFrom:Hn,lightHidden:Un,darkHidden:tn,sx:ze,...rt}=e;return{styleProps:Bp({m:t,mx:n,my:r,mt:o,mb:i,ml:s,mr:a,me:l,ms:u,p:d,px:f,py:p,pt:h,pb:x,pl:w,pr:S,pe:g,ps:m,bd:v,bg:b,c:C,opacity:j,ff:$,fz:E,fw:R,lts:_,ta:D,lh:I,fs:z,tt:F,td:U,w:M,miw:V,maw:P,h:O,mih:L,mah:K,bgsz:Q,bgp:q,bgr:te,bga:N,pos:B,top:G,left:Ae,bottom:ae,right:Ce,inset:Jt,display:en,flex:wr,hiddenFrom:Zr,visibleFrom:Hn,lightHidden:Un,darkHidden:tn,sx:ze}),rest:rt}}const Lj={m:{type:"spacing",property:"margin"},mt:{type:"spacing",property:"marginTop"},mb:{type:"spacing",property:"marginBottom"},ml:{type:"spacing",property:"marginLeft"},mr:{type:"spacing",property:"marginRight"},ms:{type:"spacing",property:"marginInlineStart"},me:{type:"spacing",property:"marginInlineEnd"},mx:{type:"spacing",property:"marginInline"},my:{type:"spacing",property:"marginBlock"},p:{type:"spacing",property:"padding"},pt:{type:"spacing",property:"paddingTop"},pb:{type:"spacing",property:"paddingBottom"},pl:{type:"spacing",property:"paddingLeft"},pr:{type:"spacing",property:"paddingRight"},ps:{type:"spacing",property:"paddingInlineStart"},pe:{type:"spacing",property:"paddingInlineEnd"},px:{type:"spacing",property:"paddingInline"},py:{type:"spacing",property:"paddingBlock"},bd:{type:"border",property:"border"},bg:{type:"color",property:"background"},c:{type:"textColor",property:"color"},opacity:{type:"identity",property:"opacity"},ff:{type:"fontFamily",property:"fontFamily"},fz:{type:"fontSize",property:"fontSize"},fw:{type:"identity",property:"fontWeight"},lts:{type:"size",property:"letterSpacing"},ta:{type:"identity",property:"textAlign"},lh:{type:"lineHeight",property:"lineHeight"},fs:{type:"identity",property:"fontStyle"},tt:{type:"identity",property:"textTransform"},td:{type:"identity",property:"textDecoration"},w:{type:"spacing",property:"width"},miw:{type:"spacing",property:"minWidth"},maw:{type:"spacing",property:"maxWidth"},h:{type:"spacing",property:"height"},mih:{type:"spacing",property:"minHeight"},mah:{type:"spacing",property:"maxHeight"},bgsz:{type:"size",property:"backgroundSize"},bgp:{type:"identity",property:"backgroundPosition"},bgr:{type:"identity",property:"backgroundRepeat"},bga:{type:"identity",property:"backgroundAttachment"},pos:{type:"identity",property:"position"},top:{type:"size",property:"top"},left:{type:"size",property:"left"},bottom:{type:"size",property:"bottom"},right:{type:"size",property:"right"},inset:{type:"size",property:"inset"},display:{type:"identity",property:"display"},flex:{type:"identity",property:"flex"}};function Qp(e,t){const n=Ls({color:e,theme:t});return n.color==="dimmed"?"var(--mantine-color-dimmed)":n.color==="bright"?"var(--mantine-color-bright)":n.variable?`var(${n.variable})`:n.color}function Ij(e,t){const n=Ls({color:e,theme:t});return n.isThemeColor&&n.shade===void 0?`var(--mantine-color-${n.color}-text)`:Qp(e,t)}function Dj(e,t){if(typeof e=="number")return T(e);if(typeof e=="string"){const[n,r,...o]=e.split(" ").filter(s=>s.trim()!=="");let i=`${T(n)}`;return r&&(i+=` ${r}`),o.length>0&&(i+=` ${Qp(o.join(" "),t)}`),i.trim()}return e}const jg={text:"var(--mantine-font-family)",mono:"var(--mantine-font-family-monospace)",monospace:"var(--mantine-font-family-monospace)",heading:"var(--mantine-font-family-headings)",headings:"var(--mantine-font-family-headings)"};function Bj(e){return typeof e=="string"&&e in jg?jg[e]:e}const Fj=["h1","h2","h3","h4","h5","h6"];function Vj(e,t){return typeof e=="string"&&e in t.fontSizes?`var(--mantine-font-size-${e})`:typeof e=="string"&&Fj.includes(e)?`var(--mantine-${e}-font-size)`:typeof e=="number"||typeof e=="string"?T(e):e}function Wj(e){return e}const Hj=["h1","h2","h3","h4","h5","h6"];function Uj(e,t){return typeof e=="string"&&e in t.lineHeights?`var(--mantine-line-height-${e})`:typeof e=="string"&&Hj.includes(e)?`var(--mantine-${e}-line-height)`:e}function Gj(e){return typeof e=="number"?T(e):e}function Xj(e,t){if(typeof e=="number")return T(e);if(typeof e=="string"){const n=e.replace("-","");if(!(n in t.spacing))return T(e);const r=`--mantine-spacing-${n}`;return e.startsWith("-")?`calc(var(${r}) * -1)`:`var(${r})`}return e}const Du={color:Qp,textColor:Ij,fontSize:Vj,spacing:Xj,identity:Wj,size:Gj,lineHeight:Uj,fontFamily:Bj,border:Dj};function $g(e){return e.replace("(min-width: ","").replace("em)","")}function Qj({media:e,...t}){const r=Object.keys(e).sort((o,i)=>Number($g(o))-Number($g(i))).map(o=>({query:o,styles:e[o]}));return{...t,media:r}}function Yj(e){if(typeof e!="object"||e===null)return!1;const t=Object.keys(e);return!(t.length===1&&t[0]==="base")}function Kj(e){return typeof e=="object"&&e!==null?"base"in e?e.base:void 0:e}function qj(e){return typeof e=="object"&&e!==null?fn(e).filter(t=>t!=="base"):[]}function Zj(e,t){return typeof e=="object"&&e!==null&&t in e?e[t]:e}function Jj({styleProps:e,data:t,theme:n}){return Qj(fn(e).reduce((r,o)=>{if(o==="hiddenFrom"||o==="visibleFrom"||o==="sx")return r;const i=t[o],s=Array.isArray(i.property)?i.property:[i.property],a=Kj(e[o]);if(!Yj(e[o]))return s.forEach(u=>{r.inlineStyles[u]=Du[i.type](a,n)}),r;r.hasResponsiveStyles=!0;const l=qj(e[o]);return s.forEach(u=>{a&&(r.styles[u]=Du[i.type](a,n)),l.forEach(d=>{const f=`(min-width: ${n.breakpoints[d]})`;r.media[f]={...r.media[f],[u]:Du[i.type](Zj(e[o],d),n)}})}),r},{hasResponsiveStyles:!1,styles:{},inlineStyles:{},media:{}}))}function e$(){return`__m__-${y.useId().replace(/:/g,"")}`}function Hx(e){return e.startsWith("data-")?e:`data-${e}`}function t$(e){return Object.keys(e).reduce((t,n)=>{const r=e[n];return r===void 0||r===""||r===!1||r===null||(t[Hx(n)]=e[n]),t},{})}function Ux(e){return e?typeof e=="string"?{[Hx(e)]:!0}:Array.isArray(e)?[...e].reduce((t,n)=>({...t,...Ux(n)}),{}):t$(e):null}function hf(e,t){return Array.isArray(e)?[...e].reduce((n,r)=>({...n,...hf(r,t)}),{}):typeof e=="function"?e(t):e??{}}function n$({theme:e,style:t,vars:n,styleProps:r}){const o=hf(t,e),i=hf(n,e);return{...o,...i,...r}}const Gx=y.forwardRef(({component:e,style:t,__vars:n,className:r,variant:o,mod:i,size:s,hiddenFrom:a,visibleFrom:l,lightHidden:u,darkHidden:d,renderRoot:f,__size:p,...h},x)=>{var E;const w=Ln(),S=e||"div",{styleProps:g,rest:m}=dc(h),v=qk(),b=(E=v==null?void 0:v())==null?void 0:E(g.sx),C=e$(),j=Jj({styleProps:g,theme:w,data:Lj}),$={ref:x,style:n$({theme:w,style:t,vars:n,styleProps:j.inlineStyles}),className:Je(r,b,{[C]:j.hasResponsiveStyles,"mantine-light-hidden":u,"mantine-dark-hidden":d,[`mantine-hidden-from-${a}`]:a,[`mantine-visible-from-${l}`]:l}),"data-variant":o,"data-size":Nx(s)?void 0:s||void 0,size:p,...Ux(i),...m};return c.jsxs(c.Fragment,{children:[j.hasResponsiveStyles&&c.jsx(Mj,{selector:`.${C}`,styles:j.styles,media:j.media}),typeof f=="function"?f($):c.jsx(S,{...$})]})});Gx.displayName="@mantine/core/Box";const X=Gx;function Xx(e){return e}function Y(e){const t=y.forwardRef(e);return t.extend=Xx,t.withProps=n=>{const r=y.forwardRef((o,i)=>c.jsx(t,{...n,...o,ref:i}));return r.extend=t.extend,r.displayName=`WithProps(${t.displayName})`,r},t}function Kr(e){const t=y.forwardRef(e);return t.withProps=n=>{const r=y.forwardRef((o,i)=>c.jsx(t,{...n,...o,ref:i}));return r.extend=t.extend,r.displayName=`WithProps(${t.displayName})`,r},t.extend=Xx,t}const r$=y.createContext({dir:"ltr",toggleDirection:()=>{},setDirection:()=>{}});function Yp(){return y.useContext(r$)}function fc(){return typeof window<"u"}function ai(e){return Qx(e)?(e.nodeName||"").toLowerCase():"#document"}function xt(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function gn(e){var t;return(t=(Qx(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function Qx(e){return fc()?e instanceof Node||e instanceof xt(e).Node:!1}function qe(e){return fc()?e instanceof Element||e instanceof xt(e).Element:!1}function In(e){return fc()?e instanceof HTMLElement||e instanceof xt(e).HTMLElement:!1}function Eg(e){return!fc()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof xt(e).ShadowRoot}function Is(e){const{overflow:t,overflowX:n,overflowY:r,display:o}=Qt(e);return/auto|scroll|overlay|hidden|clip/.test(t+r+n)&&o!=="inline"&&o!=="contents"}function o$(e){return/^(table|td|th)$/.test(ai(e))}function pc(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}const i$=/transform|translate|scale|rotate|perspective|filter/,s$=/paint|layout|strict|content/,br=e=>!!e&&e!=="none";let Bu;function Kp(e){const t=qe(e)?Qt(e):e;return br(t.transform)||br(t.translate)||br(t.scale)||br(t.rotate)||br(t.perspective)||!qp()&&(br(t.backdropFilter)||br(t.filter))||i$.test(t.willChange||"")||s$.test(t.contain||"")}function a$(e){let t=hr(e);for(;In(t)&&!Ho(t);){if(Kp(t))return t;if(pc(t))return null;t=hr(t)}return null}function qp(){return Bu==null&&(Bu=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),Bu}function Ho(e){return/^(html|body|#document)$/.test(ai(e))}function Qt(e){return xt(e).getComputedStyle(e)}function hc(e){return qe(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function hr(e){if(ai(e)==="html")return e;const t=e.assignedSlot||e.parentNode||Eg(e)&&e.host||gn(e);return Eg(t)?t.host:t}function Yx(e){const t=hr(e);return Ho(t)?e.ownerDocument?e.ownerDocument.body:e.body:In(t)&&Is(t)?t:Yx(t)}function ws(e,t,n){var r;t===void 0&&(t=[]),n===void 0&&(n=!0);const o=Yx(e),i=o===((r=e.ownerDocument)==null?void 0:r.body),s=xt(o);if(i){const a=mf(s);return t.concat(s,s.visualViewport||[],Is(o)?o:[],a&&n?ws(a):[])}else return t.concat(o,ws(o,[],n))}function mf(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}const Yt=Math.min,Ue=Math.max,bl=Math.round,ya=Math.floor,pn=e=>({x:e,y:e}),l$={left:"right",right:"left",bottom:"top",top:"bottom"};function gf(e,t,n){return Ue(e,Yt(t,n))}function On(e,t){return typeof e=="function"?e(t):e}function Kt(e){return e.split("-")[0]}function li(e){return e.split("-")[1]}function Zp(e){return e==="x"?"y":"x"}function Jp(e){return e==="y"?"height":"width"}function Vt(e){const t=e[0];return t==="t"||t==="b"?"y":"x"}function eh(e){return Zp(Vt(e))}function c$(e,t,n){n===void 0&&(n=!1);const r=li(e),o=eh(e),i=Jp(o);let s=o==="x"?r===(n?"end":"start")?"right":"left":r==="start"?"bottom":"top";return t.reference[i]>t.floating[i]&&(s=Sl(s)),[s,Sl(s)]}function u$(e){const t=Sl(e);return[yf(e),t,yf(t)]}function yf(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}const Pg=["left","right"],Rg=["right","left"],d$=["top","bottom"],f$=["bottom","top"];function p$(e,t,n){switch(e){case"top":case"bottom":return n?t?Rg:Pg:t?Pg:Rg;case"left":case"right":return t?d$:f$;default:return[]}}function h$(e,t,n,r){const o=li(e);let i=p$(Kt(e),n==="start",r);return o&&(i=i.map(s=>s+"-"+o),t&&(i=i.concat(i.map(yf)))),i}function Sl(e){const t=Kt(e);return l$[t]+e.slice(t.length)}function m$(e){return{top:0,right:0,bottom:0,left:0,...e}}function th(e){return typeof e!="number"?m$(e):{top:e,right:e,bottom:e,left:e}}function Uo(e){const{x:t,y:n,width:r,height:o}=e;return{width:r,height:o,top:n,left:t,right:t+r,bottom:n+o,x:t,y:n}}function _g(e,t,n){let{reference:r,floating:o}=e;const i=Vt(t),s=eh(t),a=Jp(s),l=Kt(t),u=i==="y",d=r.x+r.width/2-o.width/2,f=r.y+r.height/2-o.height/2,p=r[a]/2-o[a]/2;let h;switch(l){case"top":h={x:d,y:r.y-o.height};break;case"bottom":h={x:d,y:r.y+r.height};break;case"right":h={x:r.x+r.width,y:f};break;case"left":h={x:r.x-o.width,y:f};break;default:h={x:r.x,y:r.y}}switch(li(t)){case"start":h[s]-=p*(n&&u?-1:1);break;case"end":h[s]+=p*(n&&u?-1:1);break}return h}async function g$(e,t){var n;t===void 0&&(t={});const{x:r,y:o,platform:i,rects:s,elements:a,strategy:l}=e,{boundary:u="clippingAncestors",rootBoundary:d="viewport",elementContext:f="floating",altBoundary:p=!1,padding:h=0}=On(t,e),x=th(h),S=a[p?f==="floating"?"reference":"floating":f],g=Uo(await i.getClippingRect({element:(n=await(i.isElement==null?void 0:i.isElement(S)))==null||n?S:S.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(a.floating)),boundary:u,rootBoundary:d,strategy:l})),m=f==="floating"?{x:r,y:o,width:s.floating.width,height:s.floating.height}:s.reference,v=await(i.getOffsetParent==null?void 0:i.getOffsetParent(a.floating)),b=await(i.isElement==null?void 0:i.isElement(v))?await(i.getScale==null?void 0:i.getScale(v))||{x:1,y:1}:{x:1,y:1},C=Uo(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:m,offsetParent:v,strategy:l}):m);return{top:(g.top-C.top+x.top)/b.y,bottom:(C.bottom-g.bottom+x.bottom)/b.y,left:(g.left-C.left+x.left)/b.x,right:(C.right-g.right+x.right)/b.x}}const y$=50,v$=async(e,t,n)=>{const{placement:r="bottom",strategy:o="absolute",middleware:i=[],platform:s}=n,a=s.detectOverflow?s:{...s,detectOverflow:g$},l=await(s.isRTL==null?void 0:s.isRTL(t));let u=await s.getElementRects({reference:e,floating:t,strategy:o}),{x:d,y:f}=_g(u,r,l),p=r,h=0;const x={};for(let w=0;w<i.length;w++){const S=i[w];if(!S)continue;const{name:g,fn:m}=S,{x:v,y:b,data:C,reset:j}=await m({x:d,y:f,initialPlacement:r,placement:p,strategy:o,middlewareData:x,rects:u,platform:a,elements:{reference:e,floating:t}});d=v??d,f=b??f,x[g]={...x[g],...C},j&&h<y$&&(h++,typeof j=="object"&&(j.placement&&(p=j.placement),j.rects&&(u=j.rects===!0?await s.getElementRects({reference:e,floating:t,strategy:o}):j.rects),{x:d,y:f}=_g(u,p,l)),w=-1)}return{x:d,y:f,placement:p,strategy:o,middlewareData:x}},x$=e=>({name:"arrow",options:e,async fn(t){const{x:n,y:r,placement:o,rects:i,platform:s,elements:a,middlewareData:l}=t,{element:u,padding:d=0}=On(e,t)||{};if(u==null)return{};const f=th(d),p={x:n,y:r},h=eh(o),x=Jp(h),w=await s.getDimensions(u),S=h==="y",g=S?"top":"left",m=S?"bottom":"right",v=S?"clientHeight":"clientWidth",b=i.reference[x]+i.reference[h]-p[h]-i.floating[x],C=p[h]-i.reference[h],j=await(s.getOffsetParent==null?void 0:s.getOffsetParent(u));let $=j?j[v]:0;(!$||!await(s.isElement==null?void 0:s.isElement(j)))&&($=a.floating[v]||i.floating[x]);const E=b/2-C/2,R=$/2-w[x]/2-1,_=Yt(f[g],R),D=Yt(f[m],R),I=_,z=$-w[x]-D,F=$/2-w[x]/2+E,U=gf(I,F,z),M=!l.arrow&&li(o)!=null&&F!==U&&i.reference[x]/2-(F<I?_:D)-w[x]/2<0,V=M?F<I?F-I:F-z:0;return{[h]:p[h]+V,data:{[h]:U,centerOffset:F-U-V,...M&&{alignmentOffset:V}},reset:M}}}),w$=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var n,r;const{placement:o,middlewareData:i,rects:s,initialPlacement:a,platform:l,elements:u}=t,{mainAxis:d=!0,crossAxis:f=!0,fallbackPlacements:p,fallbackStrategy:h="bestFit",fallbackAxisSideDirection:x="none",flipAlignment:w=!0,...S}=On(e,t);if((n=i.arrow)!=null&&n.alignmentOffset)return{};const g=Kt(o),m=Vt(a),v=Kt(a)===a,b=await(l.isRTL==null?void 0:l.isRTL(u.floating)),C=p||(v||!w?[Sl(a)]:u$(a)),j=x!=="none";!p&&j&&C.push(...h$(a,w,x,b));const $=[a,...C],E=await l.detectOverflow(t,S),R=[];let _=((r=i.flip)==null?void 0:r.overflows)||[];if(d&&R.push(E[g]),f){const F=c$(o,s,b);R.push(E[F[0]],E[F[1]])}if(_=[..._,{placement:o,overflows:R}],!R.every(F=>F<=0)){var D,I;const F=(((D=i.flip)==null?void 0:D.index)||0)+1,U=$[F];if(U&&(!(f==="alignment"?m!==Vt(U):!1)||_.every(P=>Vt(P.placement)===m?P.overflows[0]>0:!0)))return{data:{index:F,overflows:_},reset:{placement:U}};let M=(I=_.filter(V=>V.overflows[0]<=0).sort((V,P)=>V.overflows[1]-P.overflows[1])[0])==null?void 0:I.placement;if(!M)switch(h){case"bestFit":{var z;const V=(z=_.filter(P=>{if(j){const O=Vt(P.placement);return O===m||O==="y"}return!0}).map(P=>[P.placement,P.overflows.filter(O=>O>0).reduce((O,L)=>O+L,0)]).sort((P,O)=>P[1]-O[1])[0])==null?void 0:z[0];V&&(M=V);break}case"initialPlacement":M=a;break}if(o!==M)return{reset:{placement:M}}}return{}}}};function Kx(e){const t=Yt(...e.map(i=>i.left)),n=Yt(...e.map(i=>i.top)),r=Ue(...e.map(i=>i.right)),o=Ue(...e.map(i=>i.bottom));return{x:t,y:n,width:r-t,height:o-n}}function b$(e){const t=e.slice().sort((o,i)=>o.y-i.y),n=[];let r=null;for(let o=0;o<t.length;o++){const i=t[o];!r||i.y-r.y>r.height/2?n.push([i]):n[n.length-1].push(i),r=i}return n.map(o=>Uo(Kx(o)))}const S$=function(e){return e===void 0&&(e={}),{name:"inline",options:e,async fn(t){const{placement:n,elements:r,rects:o,platform:i,strategy:s}=t,{padding:a=2,x:l,y:u}=On(e,t),d=Array.from(await(i.getClientRects==null?void 0:i.getClientRects(r.reference))||[]),f=b$(d),p=Uo(Kx(d)),h=th(a);function x(){if(f.length===2&&f[0].left>f[1].right&&l!=null&&u!=null)return f.find(S=>l>S.left-h.left&&l<S.right+h.right&&u>S.top-h.top&&u<S.bottom+h.bottom)||p;if(f.length>=2){if(Vt(n)==="y"){const _=f[0],D=f[f.length-1],I=Kt(n)==="top",z=_.top,F=D.bottom,U=I?_.left:D.left,M=I?_.right:D.right,V=M-U,P=F-z;return{top:z,bottom:F,left:U,right:M,width:V,height:P,x:U,y:z}}const S=Kt(n)==="left",g=Ue(...f.map(_=>_.right)),m=Yt(...f.map(_=>_.left)),v=f.filter(_=>S?_.left===m:_.right===g),b=v[0].top,C=v[v.length-1].bottom,j=m,$=g,E=$-j,R=C-b;return{top:b,bottom:C,left:j,right:$,width:E,height:R,x:j,y:b}}return p}const w=await i.getElementRects({reference:{getBoundingClientRect:x},floating:r.floating,strategy:s});return o.reference.x!==w.reference.x||o.reference.y!==w.reference.y||o.reference.width!==w.reference.width||o.reference.height!==w.reference.height?{reset:{rects:w}}:{}}}},qx=new Set(["left","top"]);async function C$(e,t){const{placement:n,platform:r,elements:o}=e,i=await(r.isRTL==null?void 0:r.isRTL(o.floating)),s=Kt(n),a=li(n),l=Vt(n)==="y",u=qx.has(s)?-1:1,d=i&&l?-1:1,f=On(t,e);let{mainAxis:p,crossAxis:h,alignmentAxis:x}=typeof f=="number"?{mainAxis:f,crossAxis:0,alignmentAxis:null}:{mainAxis:f.mainAxis||0,crossAxis:f.crossAxis||0,alignmentAxis:f.alignmentAxis};return a&&typeof x=="number"&&(h=a==="end"?x*-1:x),l?{x:h*d,y:p*u}:{x:p*u,y:h*d}}const k$=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var n,r;const{x:o,y:i,placement:s,middlewareData:a}=t,l=await C$(t,e);return s===((n=a.offset)==null?void 0:n.placement)&&(r=a.arrow)!=null&&r.alignmentOffset?{}:{x:o+l.x,y:i+l.y,data:{...l,placement:s}}}}},j$=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){const{x:n,y:r,placement:o,platform:i}=t,{mainAxis:s=!0,crossAxis:a=!1,limiter:l={fn:g=>{let{x:m,y:v}=g;return{x:m,y:v}}},...u}=On(e,t),d={x:n,y:r},f=await i.detectOverflow(t,u),p=Vt(Kt(o)),h=Zp(p);let x=d[h],w=d[p];if(s){const g=h==="y"?"top":"left",m=h==="y"?"bottom":"right",v=x+f[g],b=x-f[m];x=gf(v,x,b)}if(a){const g=p==="y"?"top":"left",m=p==="y"?"bottom":"right",v=w+f[g],b=w-f[m];w=gf(v,w,b)}const S=l.fn({...t,[h]:x,[p]:w});return{...S,data:{x:S.x-n,y:S.y-r,enabled:{[h]:s,[p]:a}}}}}},$$=function(e){return e===void 0&&(e={}),{options:e,fn(t){const{x:n,y:r,placement:o,rects:i,middlewareData:s}=t,{offset:a=0,mainAxis:l=!0,crossAxis:u=!0}=On(e,t),d={x:n,y:r},f=Vt(o),p=Zp(f);let h=d[p],x=d[f];const w=On(a,t),S=typeof w=="number"?{mainAxis:w,crossAxis:0}:{mainAxis:0,crossAxis:0,...w};if(l){const v=p==="y"?"height":"width",b=i.reference[p]-i.floating[v]+S.mainAxis,C=i.reference[p]+i.reference[v]-S.mainAxis;h<b?h=b:h>C&&(h=C)}if(u){var g,m;const v=p==="y"?"width":"height",b=qx.has(Kt(o)),C=i.reference[f]-i.floating[v]+(b&&((g=s.offset)==null?void 0:g[f])||0)+(b?0:S.crossAxis),j=i.reference[f]+i.reference[v]+(b?0:((m=s.offset)==null?void 0:m[f])||0)-(b?S.crossAxis:0);x<C?x=C:x>j&&(x=j)}return{[p]:h,[f]:x}}}},E$=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){var n,r;const{placement:o,rects:i,platform:s,elements:a}=t,{apply:l=()=>{},...u}=On(e,t),d=await s.detectOverflow(t,u),f=Kt(o),p=li(o),h=Vt(o)==="y",{width:x,height:w}=i.floating;let S,g;f==="top"||f==="bottom"?(S=f,g=p===(await(s.isRTL==null?void 0:s.isRTL(a.floating))?"start":"end")?"left":"right"):(g=f,S=p==="end"?"top":"bottom");const m=w-d.top-d.bottom,v=x-d.left-d.right,b=Yt(w-d[S],m),C=Yt(x-d[g],v),j=!t.middlewareData.shift;let $=b,E=C;if((n=t.middlewareData.shift)!=null&&n.enabled.x&&(E=v),(r=t.middlewareData.shift)!=null&&r.enabled.y&&($=m),j&&!p){const _=Ue(d.left,0),D=Ue(d.right,0),I=Ue(d.top,0),z=Ue(d.bottom,0);h?E=x-2*(_!==0||D!==0?_+D:Ue(d.left,d.right)):$=w-2*(I!==0||z!==0?I+z:Ue(d.top,d.bottom))}await l({...t,availableWidth:E,availableHeight:$});const R=await s.getDimensions(a.floating);return x!==R.width||w!==R.height?{reset:{rects:!0}}:{}}}};function Zx(e){const t=Qt(e);let n=parseFloat(t.width)||0,r=parseFloat(t.height)||0;const o=In(e),i=o?e.offsetWidth:n,s=o?e.offsetHeight:r,a=bl(n)!==i||bl(r)!==s;return a&&(n=i,r=s),{width:n,height:r,$:a}}function nh(e){return qe(e)?e:e.contextElement}function Ao(e){const t=nh(e);if(!In(t))return pn(1);const n=t.getBoundingClientRect(),{width:r,height:o,$:i}=Zx(t);let s=(i?bl(n.width):n.width)/r,a=(i?bl(n.height):n.height)/o;return(!s||!Number.isFinite(s))&&(s=1),(!a||!Number.isFinite(a))&&(a=1),{x:s,y:a}}const P$=pn(0);function Jx(e){const t=xt(e);return!qp()||!t.visualViewport?P$:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function R$(e,t,n){return t===void 0&&(t=!1),!n||t&&n!==xt(e)?!1:t}function Hr(e,t,n,r){t===void 0&&(t=!1),n===void 0&&(n=!1);const o=e.getBoundingClientRect(),i=nh(e);let s=pn(1);t&&(r?qe(r)&&(s=Ao(r)):s=Ao(e));const a=R$(i,n,r)?Jx(i):pn(0);let l=(o.left+a.x)/s.x,u=(o.top+a.y)/s.y,d=o.width/s.x,f=o.height/s.y;if(i){const p=xt(i),h=r&&qe(r)?xt(r):r;let x=p,w=mf(x);for(;w&&r&&h!==x;){const S=Ao(w),g=w.getBoundingClientRect(),m=Qt(w),v=g.left+(w.clientLeft+parseFloat(m.paddingLeft))*S.x,b=g.top+(w.clientTop+parseFloat(m.paddingTop))*S.y;l*=S.x,u*=S.y,d*=S.x,f*=S.y,l+=v,u+=b,x=xt(w),w=mf(x)}}return Uo({width:d,height:f,x:l,y:u})}function mc(e,t){const n=hc(e).scrollLeft;return t?t.left+n:Hr(gn(e)).left+n}function e1(e,t){const n=e.getBoundingClientRect(),r=n.left+t.scrollLeft-mc(e,n),o=n.top+t.scrollTop;return{x:r,y:o}}function _$(e){let{elements:t,rect:n,offsetParent:r,strategy:o}=e;const i=o==="fixed",s=gn(r),a=t?pc(t.floating):!1;if(r===s||a&&i)return n;let l={scrollLeft:0,scrollTop:0},u=pn(1);const d=pn(0),f=In(r);if((f||!f&&!i)&&((ai(r)!=="body"||Is(s))&&(l=hc(r)),f)){const h=Hr(r);u=Ao(r),d.x=h.x+r.clientLeft,d.y=h.y+r.clientTop}const p=s&&!f&&!i?e1(s,l):pn(0);return{width:n.width*u.x,height:n.height*u.y,x:n.x*u.x-l.scrollLeft*u.x+d.x+p.x,y:n.y*u.y-l.scrollTop*u.y+d.y+p.y}}function N$(e){return Array.from(e.getClientRects())}function T$(e){const t=gn(e),n=hc(e),r=e.ownerDocument.body,o=Ue(t.scrollWidth,t.clientWidth,r.scrollWidth,r.clientWidth),i=Ue(t.scrollHeight,t.clientHeight,r.scrollHeight,r.clientHeight);let s=-n.scrollLeft+mc(e);const a=-n.scrollTop;return Qt(r).direction==="rtl"&&(s+=Ue(t.clientWidth,r.clientWidth)-o),{width:o,height:i,x:s,y:a}}const Ng=25;function O$(e,t){const n=xt(e),r=gn(e),o=n.visualViewport;let i=r.clientWidth,s=r.clientHeight,a=0,l=0;if(o){i=o.width,s=o.height;const d=qp();(!d||d&&t==="fixed")&&(a=o.offsetLeft,l=o.offsetTop)}const u=mc(r);if(u<=0){const d=r.ownerDocument,f=d.body,p=getComputedStyle(f),h=d.compatMode==="CSS1Compat"&&parseFloat(p.marginLeft)+parseFloat(p.marginRight)||0,x=Math.abs(r.clientWidth-f.clientWidth-h);x<=Ng&&(i-=x)}else u<=Ng&&(i+=u);return{width:i,height:s,x:a,y:l}}function A$(e,t){const n=Hr(e,!0,t==="fixed"),r=n.top+e.clientTop,o=n.left+e.clientLeft,i=In(e)?Ao(e):pn(1),s=e.clientWidth*i.x,a=e.clientHeight*i.y,l=o*i.x,u=r*i.y;return{width:s,height:a,x:l,y:u}}function Tg(e,t,n){let r;if(t==="viewport")r=O$(e,n);else if(t==="document")r=T$(gn(e));else if(qe(t))r=A$(t,n);else{const o=Jx(e);r={x:t.x-o.x,y:t.y-o.y,width:t.width,height:t.height}}return Uo(r)}function t1(e,t){const n=hr(e);return n===t||!qe(n)||Ho(n)?!1:Qt(n).position==="fixed"||t1(n,t)}function z$(e,t){const n=t.get(e);if(n)return n;let r=ws(e,[],!1).filter(a=>qe(a)&&ai(a)!=="body"),o=null;const i=Qt(e).position==="fixed";let s=i?hr(e):e;for(;qe(s)&&!Ho(s);){const a=Qt(s),l=Kp(s);!l&&a.position==="fixed"&&(o=null),(i?!l&&!o:!l&&a.position==="static"&&!!o&&(o.position==="absolute"||o.position==="fixed")||Is(s)&&!l&&t1(e,s))?r=r.filter(d=>d!==s):o=a,s=hr(s)}return t.set(e,r),r}function M$(e){let{element:t,boundary:n,rootBoundary:r,strategy:o}=e;const s=[...n==="clippingAncestors"?pc(t)?[]:z$(t,this._c):[].concat(n),r],a=Tg(t,s[0],o);let l=a.top,u=a.right,d=a.bottom,f=a.left;for(let p=1;p<s.length;p++){const h=Tg(t,s[p],o);l=Ue(h.top,l),u=Yt(h.right,u),d=Yt(h.bottom,d),f=Ue(h.left,f)}return{width:u-f,height:d-l,x:f,y:l}}function L$(e){const{width:t,height:n}=Zx(e);return{width:t,height:n}}function I$(e,t,n){const r=In(t),o=gn(t),i=n==="fixed",s=Hr(e,!0,i,t);let a={scrollLeft:0,scrollTop:0};const l=pn(0);function u(){l.x=mc(o)}if(r||!r&&!i)if((ai(t)!=="body"||Is(o))&&(a=hc(t)),r){const h=Hr(t,!0,i,t);l.x=h.x+t.clientLeft,l.y=h.y+t.clientTop}else o&&u();i&&!r&&o&&u();const d=o&&!r&&!i?e1(o,a):pn(0),f=s.left+a.scrollLeft-l.x-d.x,p=s.top+a.scrollTop-l.y-d.y;return{x:f,y:p,width:s.width,height:s.height}}function Fu(e){return Qt(e).position==="static"}function Og(e,t){if(!In(e)||Qt(e).position==="fixed")return null;if(t)return t(e);let n=e.offsetParent;return gn(e)===n&&(n=n.ownerDocument.body),n}function n1(e,t){const n=xt(e);if(pc(e))return n;if(!In(e)){let o=hr(e);for(;o&&!Ho(o);){if(qe(o)&&!Fu(o))return o;o=hr(o)}return n}let r=Og(e,t);for(;r&&o$(r)&&Fu(r);)r=Og(r,t);return r&&Ho(r)&&Fu(r)&&!Kp(r)?n:r||a$(e)||n}const D$=async function(e){const t=this.getOffsetParent||n1,n=this.getDimensions,r=await n(e.floating);return{reference:I$(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:r.width,height:r.height}}};function B$(e){return Qt(e).direction==="rtl"}const F$={convertOffsetParentRelativeRectToViewportRelativeRect:_$,getDocumentElement:gn,getClippingRect:M$,getOffsetParent:n1,getElementRects:D$,getClientRects:N$,getDimensions:L$,getScale:Ao,isElement:qe,isRTL:B$};function r1(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function V$(e,t){let n=null,r;const o=gn(e);function i(){var a;clearTimeout(r),(a=n)==null||a.disconnect(),n=null}function s(a,l){a===void 0&&(a=!1),l===void 0&&(l=1),i();const u=e.getBoundingClientRect(),{left:d,top:f,width:p,height:h}=u;if(a||t(),!p||!h)return;const x=ya(f),w=ya(o.clientWidth-(d+p)),S=ya(o.clientHeight-(f+h)),g=ya(d),v={rootMargin:-x+"px "+-w+"px "+-S+"px "+-g+"px",threshold:Ue(0,Yt(1,l))||1};let b=!0;function C(j){const $=j[0].intersectionRatio;if($!==l){if(!b)return s();$?s(!1,$):r=setTimeout(()=>{s(!1,1e-7)},1e3)}$===1&&!r1(u,e.getBoundingClientRect())&&s(),b=!1}try{n=new IntersectionObserver(C,{...v,root:o.ownerDocument})}catch{n=new IntersectionObserver(C,v)}n.observe(e)}return s(!0),i}function W$(e,t,n,r){r===void 0&&(r={});const{ancestorScroll:o=!0,ancestorResize:i=!0,elementResize:s=typeof ResizeObserver=="function",layoutShift:a=typeof IntersectionObserver=="function",animationFrame:l=!1}=r,u=nh(e),d=o||i?[...u?ws(u):[],...t?ws(t):[]]:[];d.forEach(g=>{o&&g.addEventListener("scroll",n,{passive:!0}),i&&g.addEventListener("resize",n)});const f=u&&a?V$(u,n):null;let p=-1,h=null;s&&(h=new ResizeObserver(g=>{let[m]=g;m&&m.target===u&&h&&t&&(h.unobserve(t),cancelAnimationFrame(p),p=requestAnimationFrame(()=>{var v;(v=h)==null||v.observe(t)})),n()}),u&&!l&&h.observe(u),t&&h.observe(t));let x,w=l?Hr(e):null;l&&S();function S(){const g=Hr(e);w&&!r1(w,g)&&n(),w=g,x=requestAnimationFrame(S)}return n(),()=>{var g;d.forEach(m=>{o&&m.removeEventListener("scroll",n),i&&m.removeEventListener("resize",n)}),f==null||f(),(g=h)==null||g.disconnect(),h=null,l&&cancelAnimationFrame(x)}}const H$=k$,U$=j$,G$=w$,X$=E$,Ag=x$,Q$=S$,Y$=$$,K$=(e,t,n)=>{const r=new Map,o={platform:F$,...n},i={...o.platform,_c:r};return v$(e,t,{...o,platform:i})};var q$=typeof document<"u",Z$=function(){},Fa=q$?y.useLayoutEffect:Z$;function Cl(e,t){if(e===t)return!0;if(typeof e!=typeof t)return!1;if(typeof e=="function"&&e.toString()===t.toString())return!0;let n,r,o;if(e&&t&&typeof e=="object"){if(Array.isArray(e)){if(n=e.length,n!==t.length)return!1;for(r=n;r--!==0;)if(!Cl(e[r],t[r]))return!1;return!0}if(o=Object.keys(e),n=o.length,n!==Object.keys(t).length)return!1;for(r=n;r--!==0;)if(!{}.hasOwnProperty.call(t,o[r]))return!1;for(r=n;r--!==0;){const i=o[r];if(!(i==="_owner"&&e.$$typeof)&&!Cl(e[i],t[i]))return!1}return!0}return e!==e&&t!==t}function o1(e){return typeof window>"u"?1:(e.ownerDocument.defaultView||window).devicePixelRatio||1}function zg(e,t){const n=o1(e);return Math.round(t*n)/n}function Vu(e){const t=y.useRef(e);return Fa(()=>{t.current=e}),t}function J$(e){e===void 0&&(e={});const{placement:t="bottom",strategy:n="absolute",middleware:r=[],platform:o,elements:{reference:i,floating:s}={},transform:a=!0,whileElementsMounted:l,open:u}=e,[d,f]=y.useState({x:0,y:0,strategy:n,placement:t,middlewareData:{},isPositioned:!1}),[p,h]=y.useState(r);Cl(p,r)||h(r);const[x,w]=y.useState(null),[S,g]=y.useState(null),m=y.useCallback(P=>{P!==j.current&&(j.current=P,w(P))},[]),v=y.useCallback(P=>{P!==$.current&&($.current=P,g(P))},[]),b=i||x,C=s||S,j=y.useRef(null),$=y.useRef(null),E=y.useRef(d),R=l!=null,_=Vu(l),D=Vu(o),I=Vu(u),z=y.useCallback(()=>{if(!j.current||!$.current)return;const P={placement:t,strategy:n,middleware:p};D.current&&(P.platform=D.current),K$(j.current,$.current,P).then(O=>{const L={...O,isPositioned:I.current!==!1};F.current&&!Cl(E.current,L)&&(E.current=L,sc.flushSync(()=>{f(L)}))})},[p,t,n,D,I]);Fa(()=>{u===!1&&E.current.isPositioned&&(E.current.isPositioned=!1,f(P=>({...P,isPositioned:!1})))},[u]);const F=y.useRef(!1);Fa(()=>(F.current=!0,()=>{F.current=!1}),[]),Fa(()=>{if(b&&(j.current=b),C&&($.current=C),b&&C){if(_.current)return _.current(b,C,z);z()}},[b,C,z,_,R]);const U=y.useMemo(()=>({reference:j,floating:$,setReference:m,setFloating:v}),[m,v]),M=y.useMemo(()=>({reference:b,floating:C}),[b,C]),V=y.useMemo(()=>{const P={position:n,left:0,top:0};if(!M.floating)return P;const O=zg(M.floating,d.x),L=zg(M.floating,d.y);return a?{...P,transform:"translate("+O+"px, "+L+"px)",...o1(M.floating)>=1.5&&{willChange:"transform"}}:{position:n,left:O,top:L}},[n,a,M.floating,d.x,d.y]);return y.useMemo(()=>({...d,update:z,refs:U,elements:M,floatingStyles:V}),[d,z,U,M,V])}const eE=e=>{function t(n){return{}.hasOwnProperty.call(n,"current")}return{name:"arrow",options:e,fn(n){const{element:r,padding:o}=typeof e=="function"?e(n):e;return r&&t(r)?r.current!=null?Ag({element:r.current,padding:o}).fn(n):{}:r?Ag({element:r,padding:o}).fn(n):{}}}},tE=(e,t)=>{const n=H$(e);return{name:n.name,fn:n.fn,options:[e,t]}},nE=(e,t)=>{const n=U$(e);return{name:n.name,fn:n.fn,options:[e,t]}},Mg=(e,t)=>({fn:Y$(e).fn,options:[e,t]}),Lg=(e,t)=>{const n=G$(e);return{name:n.name,fn:n.fn,options:[e,t]}},rE=(e,t)=>{const n=X$(e);return{name:n.name,fn:n.fn,options:[e,t]}},Ig=(e,t)=>{const n=Q$(e);return{name:n.name,fn:n.fn,options:[e,t]}},oE=(e,t)=>{const n=eE(e);return{name:n.name,fn:n.fn,options:[e,t]}};function iE(e){return y.useMemo(()=>e.every(t=>t==null)?null:t=>{e.forEach(n=>{typeof n=="function"?n(t):n!=null&&(n.current=t)})},e)}const i1={...gv},sE=i1.useInsertionEffect,aE=sE||(e=>e());function lE(e){const t=y.useRef(()=>{});return aE(()=>{t.current=e}),y.useCallback(function(){for(var n=arguments.length,r=new Array(n),o=0;o<n;o++)r[o]=arguments[o];return t.current==null?void 0:t.current(...r)},[])}var vf=typeof document<"u"?y.useLayoutEffect:y.useEffect;let Dg=!1,cE=0;const Bg=()=>"floating-ui-"+Math.random().toString(36).slice(2,6)+cE++;function uE(){const[e,t]=y.useState(()=>Dg?Bg():void 0);return vf(()=>{e==null&&t(Bg())},[]),y.useEffect(()=>{Dg=!0},[]),e}const dE=i1.useId,fE=dE||uE;function pE(){const e=new Map;return{emit(t,n){var r;(r=e.get(t))==null||r.forEach(o=>o(n))},on(t,n){e.set(t,[...e.get(t)||[],n])},off(t,n){var r;e.set(t,((r=e.get(t))==null?void 0:r.filter(o=>o!==n))||[])}}}const hE=y.createContext(null),mE=y.createContext(null),gE=()=>{var e;return((e=y.useContext(hE))==null?void 0:e.id)||null},yE=()=>y.useContext(mE);function vE(e){const{open:t=!1,onOpenChange:n,elements:r}=e,o=fE(),i=y.useRef({}),[s]=y.useState(()=>pE()),a=gE()!=null,[l,u]=y.useState(r.reference),d=lE((h,x,w)=>{i.current.openEvent=h?x:void 0,s.emit("openchange",{open:h,event:x,reason:w,nested:a}),n==null||n(h,x,w)}),f=y.useMemo(()=>({setPositionReference:u}),[]),p=y.useMemo(()=>({reference:l||r.reference||null,floating:r.floating||null,domReference:r.reference}),[l,r.reference,r.floating]);return y.useMemo(()=>({dataRef:i,open:t,onOpenChange:d,elements:p,events:s,floatingId:o,refs:f}),[t,d,p,s,o,f])}function xE(e){e===void 0&&(e={});const{nodeId:t}=e,n=vE({...e,elements:{reference:null,floating:null,...e.elements}}),r=e.rootContext||n,o=r.elements,[i,s]=y.useState(null),[a,l]=y.useState(null),d=(o==null?void 0:o.domReference)||i,f=y.useRef(null),p=yE();vf(()=>{d&&(f.current=d)},[d]);const h=J$({...e,elements:{...o,...a&&{reference:a}}}),x=y.useCallback(v=>{const b=qe(v)?{getBoundingClientRect:()=>v.getBoundingClientRect(),contextElement:v}:v;l(b),h.refs.setReference(b)},[h.refs]),w=y.useCallback(v=>{(qe(v)||v===null)&&(f.current=v,s(v)),(qe(h.refs.reference.current)||h.refs.reference.current===null||v!==null&&!qe(v))&&h.refs.setReference(v)},[h.refs]),S=y.useMemo(()=>({...h.refs,setReference:w,setPositionReference:x,domReference:f}),[h.refs,w,x]),g=y.useMemo(()=>({...h.elements,domReference:d}),[h.elements,d]),m=y.useMemo(()=>({...h,...r,refs:S,elements:g,nodeId:t}),[h,S,g,t,r]);return vf(()=>{r.dataRef.current.floatingContext=m;const v=p==null?void 0:p.nodesRef.current.find(b=>b.id===t);v&&(v.context=m)}),y.useMemo(()=>({...h,context:m,refs:S,elements:g}),[h,S,g,m])}const[wE,Tt]=oi("ScrollArea.Root component was not found in tree");function Go(e,t){const n=$r(t);ii(()=>{let r=0;if(e){const o=new ResizeObserver(()=>{cancelAnimationFrame(r),r=window.requestAnimationFrame(n)});return o.observe(e),()=>{window.cancelAnimationFrame(r),o.unobserve(e)}}},[e,n])}const bE=y.forwardRef((e,t)=>{const{style:n,...r}=e,o=Tt(),[i,s]=y.useState(0),[a,l]=y.useState(0),u=!!(i&&a);return Go(o.scrollbarX,()=>{var f;const d=((f=o.scrollbarX)==null?void 0:f.offsetHeight)||0;o.onCornerHeightChange(d),l(d)}),Go(o.scrollbarY,()=>{var f;const d=((f=o.scrollbarY)==null?void 0:f.offsetWidth)||0;o.onCornerWidthChange(d),s(d)}),u?c.jsx("div",{...r,ref:t,style:{...n,width:i,height:a}}):null}),SE=y.forwardRef((e,t)=>{const n=Tt(),r=!!(n.scrollbarX&&n.scrollbarY);return n.type!=="scroll"&&r?c.jsx(bE,{...e,ref:t}):null}),CE={scrollHideDelay:1e3,type:"hover"},s1=y.forwardRef((e,t)=>{const n=H("ScrollAreaRoot",CE,e),{type:r,scrollHideDelay:o,scrollbars:i,...s}=n,[a,l]=y.useState(null),[u,d]=y.useState(null),[f,p]=y.useState(null),[h,x]=y.useState(null),[w,S]=y.useState(null),[g,m]=y.useState(0),[v,b]=y.useState(0),[C,j]=y.useState(!1),[$,E]=y.useState(!1),R=Ct(t,_=>l(_));return c.jsx(wE,{value:{type:r,scrollHideDelay:o,scrollArea:a,viewport:u,onViewportChange:d,content:f,onContentChange:p,scrollbarX:h,onScrollbarXChange:x,scrollbarXEnabled:C,onScrollbarXEnabledChange:j,scrollbarY:w,onScrollbarYChange:S,scrollbarYEnabled:$,onScrollbarYEnabledChange:E,onCornerWidthChange:m,onCornerHeightChange:b},children:c.jsx(X,{...s,ref:R,__vars:{"--sa-corner-width":i!=="xy"?"0px":`${g}px`,"--sa-corner-height":i!=="xy"?"0px":`${v}px`}})})});s1.displayName="@mantine/core/ScrollAreaRoot";function a1(e,t){const n=e/t;return Number.isNaN(n)?0:n}function gc(e){const t=a1(e.viewport,e.content),n=e.scrollbar.paddingStart+e.scrollbar.paddingEnd,r=(e.scrollbar.size-n)*t;return Math.max(r,18)}function l1(e,t){return n=>{if(e[0]===e[1]||t[0]===t[1])return t[0];const r=(t[1]-t[0])/(e[1]-e[0]);return t[0]+r*(n-e[0])}}function kE(e,[t,n]){return Math.min(n,Math.max(t,e))}function Fg(e,t,n="ltr"){const r=gc(t),o=t.scrollbar.paddingStart+t.scrollbar.paddingEnd,i=t.scrollbar.size-o,s=t.content-t.viewport,a=i-r,l=n==="ltr"?[0,s]:[s*-1,0],u=kE(e,l);return l1([0,s],[0,a])(u)}function jE(e,t,n,r="ltr"){const o=gc(n),i=o/2,s=t||i,a=o-s,l=n.scrollbar.paddingStart+s,u=n.scrollbar.size-n.scrollbar.paddingEnd-a,d=n.content-n.viewport,f=r==="ltr"?[0,d]:[d*-1,0];return l1([l,u],f)(e)}function c1(e,t){return e>0&&e<t}function kl(e){return e?parseInt(e,10):0}function Ar(e,t,{checkForDefaultPrevented:n=!0}={}){return r=>{e==null||e(r),(n===!1||!r.defaultPrevented)&&(t==null||t(r))}}const[$E,u1]=oi("ScrollAreaScrollbar was not found in tree"),d1=y.forwardRef((e,t)=>{const{sizes:n,hasThumb:r,onThumbChange:o,onThumbPointerUp:i,onThumbPointerDown:s,onThumbPositionChange:a,onDragScroll:l,onWheelScroll:u,onResize:d,...f}=e,p=Tt(),[h,x]=y.useState(null),w=Ct(t,E=>x(E)),S=y.useRef(null),g=y.useRef(""),{viewport:m}=p,v=n.content-n.viewport,b=$r(u),C=$r(a),j=lc(d,10),$=E=>{if(S.current){const R=E.clientX-S.current.left,_=E.clientY-S.current.top;l({x:R,y:_})}};return y.useEffect(()=>{const E=R=>{const _=R.target;(h==null?void 0:h.contains(_))&&b(R,v)};return document.addEventListener("wheel",E,{passive:!1}),()=>document.removeEventListener("wheel",E,{passive:!1})},[m,h,v,b]),y.useEffect(C,[n,C]),Go(h,j),Go(p.content,j),c.jsx($E,{value:{scrollbar:h,hasThumb:r,onThumbChange:$r(o),onThumbPointerUp:$r(i),onThumbPositionChange:C,onThumbPointerDown:$r(s)},children:c.jsx("div",{...f,ref:w,"data-mantine-scrollbar":!0,style:{position:"absolute",...f.style},onPointerDown:Ar(e.onPointerDown,E=>{E.preventDefault(),E.button===0&&(E.target.setPointerCapture(E.pointerId),S.current=h.getBoundingClientRect(),g.current=document.body.style.webkitUserSelect,document.body.style.webkitUserSelect="none",$(E))}),onPointerMove:Ar(e.onPointerMove,$),onPointerUp:Ar(e.onPointerUp,E=>{const R=E.target;R.hasPointerCapture(E.pointerId)&&(E.preventDefault(),R.releasePointerCapture(E.pointerId))}),onLostPointerCapture:()=>{document.body.style.webkitUserSelect=g.current,S.current=null}})})}),f1=y.forwardRef((e,t)=>{const{sizes:n,onSizesChange:r,style:o,...i}=e,s=Tt(),[a,l]=y.useState(),u=y.useRef(null),d=Ct(t,u,s.onScrollbarXChange);return y.useEffect(()=>{u.current&&l(getComputedStyle(u.current))},[u]),c.jsx(d1,{"data-orientation":"horizontal",...i,ref:d,sizes:n,style:{...o,"--sa-thumb-width":`${gc(n)}px`},onThumbPointerDown:f=>e.onThumbPointerDown(f.x),onDragScroll:f=>e.onDragScroll(f.x),onWheelScroll:(f,p)=>{if(s.viewport){const h=s.viewport.scrollLeft+f.deltaX;e.onWheelScroll(h),c1(h,p)&&f.preventDefault()}},onResize:()=>{u.current&&s.viewport&&a&&r({content:s.viewport.scrollWidth,viewport:s.viewport.offsetWidth,scrollbar:{size:u.current.clientWidth,paddingStart:kl(a.paddingLeft),paddingEnd:kl(a.paddingRight)}})}})});f1.displayName="@mantine/core/ScrollAreaScrollbarX";const p1=y.forwardRef((e,t)=>{const{sizes:n,onSizesChange:r,style:o,...i}=e,s=Tt(),[a,l]=y.useState(),u=y.useRef(null),d=Ct(t,u,s.onScrollbarYChange);return y.useEffect(()=>{u.current&&l(window.getComputedStyle(u.current))},[]),c.jsx(d1,{...i,"data-orientation":"vertical",ref:d,sizes:n,style:{"--sa-thumb-height":`${gc(n)}px`,...o},onThumbPointerDown:f=>e.onThumbPointerDown(f.y),onDragScroll:f=>e.onDragScroll(f.y),onWheelScroll:(f,p)=>{if(s.viewport){const h=s.viewport.scrollTop+f.deltaY;e.onWheelScroll(h),c1(h,p)&&f.preventDefault()}},onResize:()=>{u.current&&s.viewport&&a&&r({content:s.viewport.scrollHeight,viewport:s.viewport.offsetHeight,scrollbar:{size:u.current.clientHeight,paddingStart:kl(a.paddingTop),paddingEnd:kl(a.paddingBottom)}})}})});p1.displayName="@mantine/core/ScrollAreaScrollbarY";const yc=y.forwardRef((e,t)=>{const{orientation:n="vertical",...r}=e,{dir:o}=Yp(),i=Tt(),s=y.useRef(null),a=y.useRef(0),[l,u]=y.useState({content:0,viewport:0,scrollbar:{size:0,paddingStart:0,paddingEnd:0}}),d=a1(l.viewport,l.content),f={...r,sizes:l,onSizesChange:u,hasThumb:d>0&&d<1,onThumbChange:h=>{s.current=h},onThumbPointerUp:()=>{a.current=0},onThumbPointerDown:h=>{a.current=h}},p=(h,x)=>jE(h,a.current,l,x);return n==="horizontal"?c.jsx(f1,{...f,ref:t,onThumbPositionChange:()=>{if(i.viewport&&s.current){const h=i.viewport.scrollLeft,x=Fg(h,l,o);s.current.style.transform=`translate3d(${x}px, 0, 0)`}},onWheelScroll:h=>{i.viewport&&(i.viewport.scrollLeft=h)},onDragScroll:h=>{i.viewport&&(i.viewport.scrollLeft=p(h,o))}}):n==="vertical"?c.jsx(p1,{...f,ref:t,onThumbPositionChange:()=>{if(i.viewport&&s.current){const h=i.viewport.scrollTop,x=Fg(h,l);l.scrollbar.size===0?s.current.style.setProperty("--thumb-opacity","0"):s.current.style.setProperty("--thumb-opacity","1"),s.current.style.transform=`translate3d(0, ${x}px, 0)`}},onWheelScroll:h=>{i.viewport&&(i.viewport.scrollTop=h)},onDragScroll:h=>{i.viewport&&(i.viewport.scrollTop=p(h))}}):null});yc.displayName="@mantine/core/ScrollAreaScrollbarVisible";const rh=y.forwardRef((e,t)=>{const n=Tt(),{forceMount:r,...o}=e,[i,s]=y.useState(!1),a=e.orientation==="horizontal",l=lc(()=>{if(n.viewport){const u=n.viewport.offsetWidth<n.viewport.scrollWidth,d=n.viewport.offsetHeight<n.viewport.scrollHeight;s(a?u:d)}},10);return Go(n.viewport,l),Go(n.content,l),r||i?c.jsx(yc,{"data-state":i?"visible":"hidden",...o,ref:t}):null});rh.displayName="@mantine/core/ScrollAreaScrollbarAuto";const h1=y.forwardRef((e,t)=>{const{forceMount:n,...r}=e,o=Tt(),[i,s]=y.useState(!1);return y.useEffect(()=>{const{scrollArea:a}=o;let l=0;if(a){const u=()=>{window.clearTimeout(l),s(!0)},d=()=>{l=window.setTimeout(()=>s(!1),o.scrollHideDelay)};return a.addEventListener("pointerenter",u),a.addEventListener("pointerleave",d),()=>{window.clearTimeout(l),a.removeEventListener("pointerenter",u),a.removeEventListener("pointerleave",d)}}},[o.scrollArea,o.scrollHideDelay]),n||i?c.jsx(rh,{"data-state":i?"visible":"hidden",...r,ref:t}):null});h1.displayName="@mantine/core/ScrollAreaScrollbarHover";const EE=y.forwardRef((e,t)=>{const{forceMount:n,...r}=e,o=Tt(),i=e.orientation==="horizontal",[s,a]=y.useState("hidden"),l=lc(()=>a("idle"),100);return y.useEffect(()=>{if(s==="idle"){const u=window.setTimeout(()=>a("hidden"),o.scrollHideDelay);return()=>window.clearTimeout(u)}},[s,o.scrollHideDelay]),y.useEffect(()=>{const{viewport:u}=o,d=i?"scrollLeft":"scrollTop";if(u){let f=u[d];const p=()=>{const h=u[d];f!==h&&(a("scrolling"),l()),f=h};return u.addEventListener("scroll",p),()=>u.removeEventListener("scroll",p)}},[o.viewport,i,l]),n||s!=="hidden"?c.jsx(yc,{"data-state":s==="hidden"?"hidden":"visible",...r,ref:t,onPointerEnter:Ar(e.onPointerEnter,()=>a("interacting")),onPointerLeave:Ar(e.onPointerLeave,()=>a("idle"))}):null}),xf=y.forwardRef((e,t)=>{const{forceMount:n,...r}=e,o=Tt(),{onScrollbarXEnabledChange:i,onScrollbarYEnabledChange:s}=o,a=e.orientation==="horizontal";return y.useEffect(()=>(a?i(!0):s(!0),()=>{a?i(!1):s(!1)}),[a,i,s]),o.type==="hover"?c.jsx(h1,{...r,ref:t,forceMount:n}):o.type==="scroll"?c.jsx(EE,{...r,ref:t,forceMount:n}):o.type==="auto"?c.jsx(rh,{...r,ref:t,forceMount:n}):o.type==="always"?c.jsx(yc,{...r,ref:t}):null});xf.displayName="@mantine/core/ScrollAreaScrollbar";function PE(e,t=()=>{}){let n={left:e.scrollLeft,top:e.scrollTop},r=0;return function o(){const i={left:e.scrollLeft,top:e.scrollTop},s=n.left!==i.left,a=n.top!==i.top;(s||a)&&t(),n=i,r=window.requestAnimationFrame(o)}(),()=>window.cancelAnimationFrame(r)}const m1=y.forwardRef((e,t)=>{const{style:n,...r}=e,o=Tt(),i=u1(),{onThumbPositionChange:s}=i,a=Ct(t,d=>i.onThumbChange(d)),l=y.useRef(void 0),u=lc(()=>{l.current&&(l.current(),l.current=void 0)},100);return y.useEffect(()=>{const{viewport:d}=o;if(d){const f=()=>{if(u(),!l.current){const p=PE(d,s);l.current=p,s()}};return s(),d.addEventListener("scroll",f),()=>d.removeEventListener("scroll",f)}},[o.viewport,u,s]),c.jsx("div",{"data-state":i.hasThumb?"visible":"hidden",...r,ref:a,style:{width:"var(--sa-thumb-width)",height:"var(--sa-thumb-height)",...n},onPointerDownCapture:Ar(e.onPointerDownCapture,d=>{const p=d.target.getBoundingClientRect(),h=d.clientX-p.left,x=d.clientY-p.top;i.onThumbPointerDown({x:h,y:x})}),onPointerUp:Ar(e.onPointerUp,i.onThumbPointerUp)})});m1.displayName="@mantine/core/ScrollAreaThumb";const wf=y.forwardRef((e,t)=>{const{forceMount:n,...r}=e,o=u1();return n||o.hasThumb?c.jsx(m1,{ref:t,...r}):null});wf.displayName="@mantine/core/ScrollAreaThumb";const g1=y.forwardRef(({children:e,style:t,...n},r)=>{const o=Tt(),i=Ct(r,o.onViewportChange);return c.jsx(X,{...n,ref:i,style:{overflowX:o.scrollbarXEnabled?"scroll":"hidden",overflowY:o.scrollbarYEnabled?"scroll":"hidden",...t},children:c.jsx("div",{style:{minWidth:"100%"},ref:o.onContentChange,children:e})})});g1.displayName="@mantine/core/ScrollAreaViewport";var oh={root:"m_d57069b5",viewport:"m_c0783ff9",viewportInner:"m_f8f631dd",scrollbar:"m_c44ba933",thumb:"m_d8b5e363",corner:"m_21657268"};const y1={scrollHideDelay:1e3,type:"hover",scrollbars:"xy"},RE=(e,{scrollbarSize:t,overscrollBehavior:n})=>({root:{"--scrollarea-scrollbar-size":T(t),"--scrollarea-over-scroll-behavior":n}}),ci=Y((e,t)=>{const n=H("ScrollArea",y1,e),{classNames:r,className:o,style:i,styles:s,unstyled:a,scrollbarSize:l,vars:u,type:d,scrollHideDelay:f,viewportProps:p,viewportRef:h,onScrollPositionChange:x,children:w,offsetScrollbars:S,scrollbars:g,onBottomReached:m,onTopReached:v,overscrollBehavior:b,...C}=n,[j,$]=y.useState(!1),[E,R]=y.useState(!1),[_,D]=y.useState(!1),I=ce({name:"ScrollArea",props:n,classes:oh,className:o,style:i,classNames:r,styles:s,unstyled:a,vars:u,varsResolver:RE}),z=y.useRef(null),F=iE([h,z]);return y.useEffect(()=>{if(!z.current||S!=="present")return;const U=z.current,M=new ResizeObserver(()=>{const{scrollHeight:V,clientHeight:P,scrollWidth:O,clientWidth:L}=U;R(V>P),D(O>L)});return M.observe(U),()=>M.disconnect()},[z,S]),c.jsxs(s1,{type:d==="never"?"always":d,scrollHideDelay:f,ref:t,scrollbars:g,...I("root"),...C,children:[c.jsx(g1,{...p,...I("viewport",{style:p==null?void 0:p.style}),ref:F,"data-offset-scrollbars":S===!0?"xy":S||void 0,"data-scrollbars":g||void 0,"data-horizontal-hidden":S==="present"&&!_?"true":void 0,"data-vertical-hidden":S==="present"&&!E?"true":void 0,onScroll:U=>{var O;(O=p==null?void 0:p.onScroll)==null||O.call(p,U),x==null||x({x:U.currentTarget.scrollLeft,y:U.currentTarget.scrollTop});const{scrollTop:M,scrollHeight:V,clientHeight:P}=U.currentTarget;M-(V-P)>=-.6&&(m==null||m()),M===0&&(v==null||v())},children:w}),(g==="xy"||g==="x")&&c.jsx(xf,{...I("scrollbar"),orientation:"horizontal","data-hidden":d==="never"||S==="present"&&!_?!0:void 0,forceMount:!0,onMouseEnter:()=>$(!0),onMouseLeave:()=>$(!1),children:c.jsx(wf,{...I("thumb")})}),(g==="xy"||g==="y")&&c.jsx(xf,{...I("scrollbar"),orientation:"vertical","data-hidden":d==="never"||S==="present"&&!E?!0:void 0,forceMount:!0,onMouseEnter:()=>$(!0),onMouseLeave:()=>$(!1),children:c.jsx(wf,{...I("thumb")})}),c.jsx(SE,{...I("corner"),"data-hovered":j||void 0,"data-hidden":d==="never"||void 0})]})});ci.displayName="@mantine/core/ScrollArea";const ih=Y((e,t)=>{const{children:n,classNames:r,styles:o,scrollbarSize:i,scrollHideDelay:s,type:a,dir:l,offsetScrollbars:u,viewportRef:d,onScrollPositionChange:f,unstyled:p,variant:h,viewportProps:x,scrollbars:w,style:S,vars:g,onBottomReached:m,onTopReached:v,...b}=H("ScrollAreaAutosize",y1,e);return c.jsx(X,{...b,ref:t,style:[{display:"flex",overflow:"auto"},S],children:c.jsx(X,{style:{display:"flex",flexDirection:"column",flex:1},children:c.jsx(ci,{classNames:r,styles:o,scrollHideDelay:s,scrollbarSize:i,type:a,dir:l,offsetScrollbars:u,viewportRef:d,onScrollPositionChange:f,unstyled:p,variant:h,viewportProps:x,vars:g,scrollbars:w,onBottomReached:m,onTopReached:v,children:n})})})});ci.classes=oh;ih.displayName="@mantine/core/ScrollAreaAutosize";ih.classes=oh;ci.Autosize=ih;var v1={root:"m_87cf2631"};const _E={__staticSelector:"UnstyledButton"},vc=Kr((e,t)=>{const n=H("UnstyledButton",_E,e),{className:r,component:o="button",__staticSelector:i,unstyled:s,classNames:a,styles:l,style:u,...d}=n,f=ce({name:i,props:n,classes:v1,className:r,style:u,classNames:a,styles:l,unstyled:s});return c.jsx(X,{...f("root",{focusable:!0}),component:o,ref:t,type:o==="button"?"button":void 0,...d})});vc.classes=v1;vc.displayName="@mantine/core/UnstyledButton";var x1={root:"m_515a97f8"};const NE={},sh=Y((e,t)=>{const n=H("VisuallyHidden",NE,e),{classNames:r,className:o,style:i,styles:s,unstyled:a,vars:l,...u}=n,d=ce({name:"VisuallyHidden",classes:x1,props:n,className:o,style:i,classNames:r,styles:s,unstyled:a});return c.jsx(X,{component:"span",ref:t,...d("root"),...u})});sh.classes=x1;sh.displayName="@mantine/core/VisuallyHidden";var w1={root:"m_1b7284a3"};const TE={},OE=(e,{radius:t,shadow:n})=>({root:{"--paper-radius":t===void 0?void 0:mn(t),"--paper-shadow":Vp(n)}}),ah=Kr((e,t)=>{const n=H("Paper",TE,e),{classNames:r,className:o,style:i,styles:s,unstyled:a,withBorder:l,vars:u,radius:d,shadow:f,variant:p,mod:h,...x}=n,w=ce({name:"Paper",props:n,classes:w1,className:o,style:i,classNames:r,styles:s,unstyled:a,vars:u,varsResolver:OE});return c.jsx(X,{ref:t,mod:[{"data-with-border":l},h],...w("root"),variant:p,...x})});ah.classes=w1;ah.displayName="@mantine/core/Paper";function AE(e,t){if(e==="rtl"&&(t.includes("right")||t.includes("left"))){const[n,r]=t.split("-"),o=n==="right"?"left":"right";return r===void 0?o:`${o}-${r}`}return t}function Vg(e,t,n,r){return e==="center"||r==="center"?{top:t}:e==="end"?{bottom:n}:e==="start"?{top:n}:{}}function Wg(e,t,n,r,o){return e==="center"||r==="center"?{left:t}:e==="end"?{[o==="ltr"?"right":"left"]:n}:e==="start"?{[o==="ltr"?"left":"right"]:n}:{}}const zE={bottom:"borderTopLeftRadius",left:"borderTopRightRadius",right:"borderBottomLeftRadius",top:"borderBottomRightRadius"};function ME({position:e,arrowSize:t,arrowOffset:n,arrowRadius:r,arrowPosition:o,arrowX:i,arrowY:s,dir:a}){const[l,u="center"]=e.split("-"),d={width:t,height:t,transform:"rotate(45deg)",position:"absolute",[zE[l]]:r},f=-t/2;return l==="left"?{...d,...Vg(u,s,n,o),right:f,borderLeftColor:"transparent",borderBottomColor:"transparent",clipPath:"polygon(100% 0, 0 0, 100% 100%)"}:l==="right"?{...d,...Vg(u,s,n,o),left:f,borderRightColor:"transparent",borderTopColor:"transparent",clipPath:"polygon(0 100%, 0 0, 100% 100%)"}:l==="top"?{...d,...Wg(u,i,n,o,a),bottom:f,borderTopColor:"transparent",borderLeftColor:"transparent",clipPath:"polygon(0 100%, 100% 100%, 100% 0)"}:l==="bottom"?{...d,...Wg(u,i,n,o,a),top:f,borderBottomColor:"transparent",borderRightColor:"transparent",clipPath:"polygon(0 100%, 0 0, 100% 0)"}:{}}const b1=y.forwardRef(({position:e,arrowSize:t,arrowOffset:n,arrowRadius:r,arrowPosition:o,visible:i,arrowX:s,arrowY:a,style:l,...u},d)=>{const{dir:f}=Yp();return i?c.jsx("div",{...u,ref:d,style:{...l,...ME({position:e,arrowSize:t,arrowOffset:n,arrowRadius:r,arrowPosition:o,dir:f,arrowX:s,arrowY:a})}}):null});b1.displayName="@mantine/core/FloatingArrow";var S1={root:"m_9814e45f"};const LE={zIndex:Mn("modal")},IE=(e,{gradient:t,color:n,backgroundOpacity:r,blur:o,radius:i,zIndex:s})=>({root:{"--overlay-bg":t||(n!==void 0||r!==void 0)&&sn(n||"#000",r??.6)||void 0,"--overlay-filter":o?`blur(${T(o)})`:void 0,"--overlay-radius":i===void 0?void 0:mn(i),"--overlay-z-index":s==null?void 0:s.toString()}}),xc=Kr((e,t)=>{const n=H("Overlay",LE,e),{classNames:r,className:o,style:i,styles:s,unstyled:a,vars:l,fixed:u,center:d,children:f,radius:p,zIndex:h,gradient:x,blur:w,color:S,backgroundOpacity:g,mod:m,...v}=n,b=ce({name:"Overlay",props:n,classes:S1,className:o,style:i,classNames:r,styles:s,unstyled:a,vars:l,varsResolver:IE});return c.jsx(X,{ref:t,...b("root"),mod:[{center:d,fixed:u},m],...v,children:f})});xc.classes=S1;xc.displayName="@mantine/core/Overlay";function Wu(e){const t=document.createElement("div");return t.setAttribute("data-portal","true"),typeof e.className=="string"&&t.classList.add(...e.className.split(" ").filter(Boolean)),typeof e.style=="object"&&Object.assign(t.style,e.style),typeof e.id=="string"&&t.setAttribute("id",e.id),t}function DE({target:e,reuseTargetNode:t,...n}){if(e)return typeof e=="string"?document.querySelector(e)||Wu(n):e;if(t){const r=document.querySelector("[data-mantine-shared-portal-node]");if(r)return r;const o=Wu(n);return o.setAttribute("data-mantine-shared-portal-node","true"),document.body.appendChild(o),o}return Wu(n)}const BE={},C1=Y((e,t)=>{const{children:n,target:r,reuseTargetNode:o,...i}=H("Portal",BE,e),[s,a]=y.useState(!1),l=y.useRef(null);return ii(()=>(a(!0),l.current=DE({target:r,reuseTargetNode:o,...i}),ff(t,l.current),!r&&!o&&l.current&&document.body.appendChild(l.current),()=>{!r&&!o&&l.current&&document.body.removeChild(l.current)}),[r]),!s||!l.current?null:sc.createPortal(c.jsx(c.Fragment,{children:n}),l.current)});C1.displayName="@mantine/core/Portal";const Ds=Y(({withinPortal:e=!0,children:t,...n},r)=>Dx()==="test"||!e?c.jsx(c.Fragment,{children:t}):c.jsx(C1,{ref:r,...n,children:t}));Ds.displayName="@mantine/core/OptionalPortal";const _i=e=>({in:{opacity:1,transform:"scale(1)"},out:{opacity:0,transform:`scale(.9) translateY(${e==="bottom"?10:-10}px)`},transitionProperty:"transform, opacity"}),va={fade:{in:{opacity:1},out:{opacity:0},transitionProperty:"opacity"},"fade-up":{in:{opacity:1,transform:"translateY(0)"},out:{opacity:0,transform:"translateY(30px)"},transitionProperty:"opacity, transform"},"fade-down":{in:{opacity:1,transform:"translateY(0)"},out:{opacity:0,transform:"translateY(-30px)"},transitionProperty:"opacity, transform"},"fade-left":{in:{opacity:1,transform:"translateX(0)"},out:{opacity:0,transform:"translateX(30px)"},transitionProperty:"opacity, transform"},"fade-right":{in:{opacity:1,transform:"translateX(0)"},out:{opacity:0,transform:"translateX(-30px)"},transitionProperty:"opacity, transform"},scale:{in:{opacity:1,transform:"scale(1)"},out:{opacity:0,transform:"scale(0)"},common:{transformOrigin:"top"},transitionProperty:"transform, opacity"},"scale-y":{in:{opacity:1,transform:"scaleY(1)"},out:{opacity:0,transform:"scaleY(0)"},common:{transformOrigin:"top"},transitionProperty:"transform, opacity"},"scale-x":{in:{opacity:1,transform:"scaleX(1)"},out:{opacity:0,transform:"scaleX(0)"},common:{transformOrigin:"left"},transitionProperty:"transform, opacity"},"skew-up":{in:{opacity:1,transform:"translateY(0) skew(0deg, 0deg)"},out:{opacity:0,transform:"translateY(-20px) skew(-10deg, -5deg)"},common:{transformOrigin:"top"},transitionProperty:"transform, opacity"},"skew-down":{in:{opacity:1,transform:"translateY(0) skew(0deg, 0deg)"},out:{opacity:0,transform:"translateY(20px) skew(-10deg, -5deg)"},common:{transformOrigin:"bottom"},transitionProperty:"transform, opacity"},"rotate-left":{in:{opacity:1,transform:"translateY(0) rotate(0deg)"},out:{opacity:0,transform:"translateY(20px) rotate(-5deg)"},common:{transformOrigin:"bottom"},transitionProperty:"transform, opacity"},"rotate-right":{in:{opacity:1,transform:"translateY(0) rotate(0deg)"},out:{opacity:0,transform:"translateY(20px) rotate(5deg)"},common:{transformOrigin:"top"},transitionProperty:"transform, opacity"},"slide-down":{in:{opacity:1,transform:"translateY(0)"},out:{opacity:0,transform:"translateY(-100%)"},common:{transformOrigin:"top"},transitionProperty:"transform, opacity"},"slide-up":{in:{opacity:1,transform:"translateY(0)"},out:{opacity:0,transform:"translateY(100%)"},common:{transformOrigin:"bottom"},transitionProperty:"transform, opacity"},"slide-left":{in:{opacity:1,transform:"translateX(0)"},out:{opacity:0,transform:"translateX(100%)"},common:{transformOrigin:"left"},transitionProperty:"transform, opacity"},"slide-right":{in:{opacity:1,transform:"translateX(0)"},out:{opacity:0,transform:"translateX(-100%)"},common:{transformOrigin:"right"},transitionProperty:"transform, opacity"},pop:{..._i("bottom"),common:{transformOrigin:"center center"}},"pop-bottom-left":{..._i("bottom"),common:{transformOrigin:"bottom left"}},"pop-bottom-right":{..._i("bottom"),common:{transformOrigin:"bottom right"}},"pop-top-left":{..._i("top"),common:{transformOrigin:"top left"}},"pop-top-right":{..._i("top"),common:{transformOrigin:"top right"}}},Hg={entering:"in",entered:"in",exiting:"out",exited:"out","pre-exiting":"out","pre-entering":"out"};function FE({transition:e,state:t,duration:n,timingFunction:r}){const o={WebkitBackfaceVisibility:"hidden",willChange:"transform, opacity",transitionDuration:`${n}ms`,transitionTimingFunction:r};return typeof e=="string"?e in va?{transitionProperty:va[e].transitionProperty,...o,...va[e].common,...va[e][Hg[t]]}:{}:{transitionProperty:e.transitionProperty,...o,...e.common,...e[Hg[t]]}}function VE({duration:e,exitDuration:t,timingFunction:n,mounted:r,onEnter:o,onExit:i,onEntered:s,onExited:a,enterDelay:l,exitDelay:u}){const d=Ln(),f=Wp(),p=d.respectReducedMotion?f:!1,[h,x]=y.useState(p?0:e),[w,S]=y.useState(r?"entered":"exited"),g=y.useRef(-1),m=y.useRef(-1),v=y.useRef(-1);function b(){window.clearTimeout(g.current),window.clearTimeout(m.current),cancelAnimationFrame(v.current)}const C=$=>{b();const E=$?o:i,R=$?s:a,_=p?0:$?e:t;x(_),_===0?(typeof E=="function"&&E(),typeof R=="function"&&R(),S($?"entered":"exited")):v.current=requestAnimationFrame(()=>{Li.flushSync(()=>{S($?"pre-entering":"pre-exiting")}),v.current=requestAnimationFrame(()=>{typeof E=="function"&&E(),S($?"entering":"exiting"),g.current=window.setTimeout(()=>{typeof R=="function"&&R(),S($?"entered":"exited")},_)})})},j=$=>{if(b(),typeof($?l:u)!="number"){C($);return}m.current=window.setTimeout(()=>{C($)},$?l:u)};return Wr(()=>{j(r)},[r]),y.useEffect(()=>()=>{b()},[]),{transitionDuration:h,transitionStatus:w,transitionTimingFunction:n||"ease"}}function ui({keepMounted:e,transition:t="fade",duration:n=250,exitDuration:r=n,mounted:o,children:i,timingFunction:s="ease",onExit:a,onEntered:l,onEnter:u,onExited:d,enterDelay:f,exitDelay:p}){const h=Dx(),{transitionDuration:x,transitionStatus:w,transitionTimingFunction:S}=VE({mounted:o,exitDuration:r,duration:n,timingFunction:s,onExit:a,onEntered:l,onEnter:u,onExited:d,enterDelay:f,exitDelay:p});return x===0||h==="test"?o?c.jsx(c.Fragment,{children:i({})}):e?i({display:"none"}):null:w==="exited"?e?i({display:"none"}):null:c.jsx(c.Fragment,{children:i(FE({transition:t,duration:x,state:w,timingFunction:S}))})}ui.displayName="@mantine/core/Transition";const[WE,k1]=oi("Popover component was not found in the tree");function wc({children:e,active:t=!0,refProp:n="ref",innerRef:r}){const o=Ok(t),i=Ct(o,r);return zs(e)?y.cloneElement(e,{[n]:i}):e}function j1(e){return c.jsx(sh,{tabIndex:-1,"data-autofocus":!0,...e})}wc.displayName="@mantine/core/FocusTrap";j1.displayName="@mantine/core/FocusTrapInitialFocus";wc.InitialFocus=j1;var $1={dropdown:"m_38a85659",arrow:"m_a31dc6c1",overlay:"m_3d7bc908"};const HE={},lh=Y((e,t)=>{var S,g,m,v;const n=H("PopoverDropdown",HE,e),{className:r,style:o,vars:i,children:s,onKeyDownCapture:a,variant:l,classNames:u,styles:d,...f}=n,p=k1(),h=Tx({opened:p.opened,shouldReturnFocus:p.returnFocus}),x=p.withRoles?{"aria-labelledby":p.getTargetId(),id:p.getDropdownId(),role:"dialog",tabIndex:-1}:{},w=Ct(t,p.floating);return p.disabled?null:c.jsx(Ds,{...p.portalProps,withinPortal:p.withinPortal,children:c.jsx(ui,{mounted:p.opened,...p.transitionProps,transition:((S=p.transitionProps)==null?void 0:S.transition)||"fade",duration:((g=p.transitionProps)==null?void 0:g.duration)??150,keepMounted:p.keepMounted,exitDuration:typeof((m=p.transitionProps)==null?void 0:m.exitDuration)=="number"?p.transitionProps.exitDuration:(v=p.transitionProps)==null?void 0:v.duration,children:b=>c.jsx(wc,{active:p.trapFocus&&p.opened,innerRef:w,children:c.jsxs(X,{...x,...f,variant:l,onKeyDownCapture:Ck(()=>{var C,j;(C=p.onClose)==null||C.call(p),(j=p.onDismiss)==null||j.call(p)},{active:p.closeOnEscape,onTrigger:h,onKeyDown:a}),"data-position":p.placement,"data-fixed":p.floatingStrategy==="fixed"||void 0,...p.getStyles("dropdown",{className:r,props:n,classNames:u,styles:d,style:[{...b,zIndex:p.zIndex,top:p.y??0,left:p.x??0,width:p.width==="target"?void 0:T(p.width)},p.resolvedStyles.dropdown,d==null?void 0:d.dropdown,o]}),children:[s,c.jsx(b1,{ref:p.arrowRef,arrowX:p.arrowX,arrowY:p.arrowY,visible:p.withArrow,position:p.placement,arrowSize:p.arrowSize,arrowRadius:p.arrowRadius,arrowOffset:p.arrowOffset,arrowPosition:p.arrowPosition,...p.getStyles("arrow",{props:n,classNames:u,styles:d})})]})})})})});lh.classes=$1;lh.displayName="@mantine/core/PopoverDropdown";const UE={refProp:"ref",popupType:"dialog"},E1=Y((e,t)=>{const{children:n,refProp:r,popupType:o,...i}=H("PopoverTarget",UE,e);if(!zs(n))throw new Error("Popover.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");const s=i,a=k1(),l=Ct(a.reference,Mx(n),t),u=a.withRoles?{"aria-haspopup":o,"aria-expanded":a.opened,"aria-controls":a.getDropdownId(),id:a.getTargetId()}:{};return y.cloneElement(n,{...s,...u,...a.targetProps,className:Je(a.targetProps.className,s.className,n.props.className),[r]:l,...a.controlled?null:{onClick:a.onToggle}})});E1.displayName="@mantine/core/PopoverTarget";function GE({opened:e,floating:t,position:n,positionDependencies:r}){const[o,i]=y.useState(0);y.useEffect(()=>{if(t.refs.reference.current&&t.refs.floating.current&&e)return W$(t.refs.reference.current,t.refs.floating.current,t.update)},[t.refs.reference.current,t.refs.floating.current,e,o,n]),Wr(()=>{t.update()},r),Wr(()=>{i(s=>s+1)},[e])}function XE(e){if(e===void 0)return{shift:!0,flip:!0};const t={...e};return e.shift===void 0&&(t.shift=!0),e.flip===void 0&&(t.flip=!0),t}function QE(e,t){const n=XE(e.middlewares),r=[tE(e.offset)];return n.shift&&r.push(nE(typeof n.shift=="boolean"?{limiter:Mg(),padding:5}:{limiter:Mg(),padding:5,...n.shift})),n.flip&&r.push(typeof n.flip=="boolean"?Lg():Lg(n.flip)),n.inline&&r.push(typeof n.inline=="boolean"?Ig():Ig(n.inline)),r.push(oE({element:e.arrowRef,padding:e.arrowOffset})),(n.size||e.width==="target")&&r.push(rE({...typeof n.size=="boolean"?{}:n.size,apply({rects:o,availableWidth:i,availableHeight:s,...a}){var d;const u=((d=t().refs.floating.current)==null?void 0:d.style)??{};n.size&&(typeof n.size=="object"&&n.size.apply?n.size.apply({rects:o,availableWidth:i,availableHeight:s,...a}):Object.assign(u,{maxWidth:`${i}px`,maxHeight:`${s}px`})),e.width==="target"&&Object.assign(u,{width:`${o.reference.width}px`})}})),r}function YE(e){const[t,n]=Wo({value:e.opened,defaultValue:e.defaultOpened,finalValue:!1,onChange:e.onChange}),r=y.useRef(t),o=()=>{t&&!e.disabled&&n(!1)},i=()=>!e.disabled&&n(!t),s=xE({strategy:e.strategy,placement:e.position,middleware:QE(e,()=>s)});return GE({opened:t,position:e.position,positionDependencies:e.positionDependencies||[],floating:s}),Wr(()=>{var a;(a=e.onPositionChange)==null||a.call(e,s.placement)},[s.placement]),Wr(()=>{var a,l;t!==r.current&&(t?(l=e.onOpen)==null||l.call(e):(a=e.onClose)==null||a.call(e)),r.current=t},[t,e.onClose,e.onOpen]),{floating:s,controlled:typeof e.opened=="boolean",opened:t,onClose:o,onToggle:i}}const KE={position:"bottom",offset:8,positionDependencies:[],transitionProps:{transition:"fade",duration:150},middlewares:{flip:!0,shift:!0,inline:!1},arrowSize:7,arrowOffset:5,arrowRadius:0,arrowPosition:"side",closeOnClickOutside:!0,withinPortal:!0,closeOnEscape:!0,trapFocus:!1,withRoles:!0,returnFocus:!1,withOverlay:!1,clickOutsideEvents:["mousedown","touchstart"],zIndex:Mn("popover"),__staticSelector:"Popover",width:"max-content"},qE=(e,{radius:t,shadow:n})=>({dropdown:{"--popover-radius":t===void 0?void 0:mn(t),"--popover-shadow":Vp(n)}});function xr(e){var zt,vn,to,no,Me,dt;const t=H("Popover",KE,e),{children:n,position:r,offset:o,onPositionChange:i,positionDependencies:s,opened:a,transitionProps:l,onExitTransitionEnd:u,onEnterTransitionEnd:d,width:f,middlewares:p,withArrow:h,arrowSize:x,arrowOffset:w,arrowRadius:S,arrowPosition:g,unstyled:m,classNames:v,styles:b,closeOnClickOutside:C,withinPortal:j,portalProps:$,closeOnEscape:E,clickOutsideEvents:R,trapFocus:_,onClose:D,onDismiss:I,onOpen:z,onChange:F,zIndex:U,radius:M,shadow:V,id:P,defaultOpened:O,__staticSelector:L,withRoles:K,disabled:Q,returnFocus:q,variant:te,keepMounted:N,vars:B,floatingStrategy:G,withOverlay:Ae,overlayProps:ae,...Ce}=t,Jt=ce({name:L,props:t,classes:$1,classNames:v,styles:b,unstyled:m,rootSelector:"dropdown",vars:B,varsResolver:qE}),{resolvedStyles:en}=uc({classNames:v,styles:b,props:t}),wr=y.useRef(null),[Zr,Hn]=y.useState(null),[Un,tn]=y.useState(null),{dir:ze}=Yp(),rt=si(P),be=YE({middlewares:p,width:f,position:AE(ze,r),offset:typeof o=="number"?o+(h?x/2:0):o,arrowRef:wr,arrowOffset:w,onPositionChange:i,positionDependencies:s,opened:a,defaultOpened:O,onChange:F,onOpen:z,onClose:D,onDismiss:I,strategy:G,disabled:Q});kk(()=>{C&&(be.onClose(),I==null||I())},R,[Zr,Un]);const Fe=y.useCallback(Ne=>{Hn(Ne),be.floating.refs.setReference(Ne)},[be.floating.refs.setReference]),Jr=y.useCallback(Ne=>{tn(Ne),be.floating.refs.setFloating(Ne)},[be.floating.refs.setFloating]),eo=y.useCallback(()=>{var Ne;(Ne=l==null?void 0:l.onExited)==null||Ne.call(l),u==null||u()},[l==null?void 0:l.onExited,u]),Xe=y.useCallback(()=>{var Ne;(Ne=l==null?void 0:l.onEntered)==null||Ne.call(l),d==null||d()},[l==null?void 0:l.onEntered,d]);return c.jsxs(WE,{value:{returnFocus:q,disabled:Q,controlled:be.controlled,reference:Fe,floating:Jr,x:be.floating.x,y:be.floating.y,arrowX:(to=(vn=(zt=be.floating)==null?void 0:zt.middlewareData)==null?void 0:vn.arrow)==null?void 0:to.x,arrowY:(dt=(Me=(no=be.floating)==null?void 0:no.middlewareData)==null?void 0:Me.arrow)==null?void 0:dt.y,opened:be.opened,arrowRef:wr,transitionProps:{...l,onExited:eo,onEntered:Xe},width:f,withArrow:h,arrowSize:x,arrowOffset:w,arrowRadius:S,arrowPosition:g,placement:be.floating.placement,trapFocus:_,withinPortal:j,portalProps:$,zIndex:U,radius:M,shadow:V,closeOnEscape:E,onDismiss:I,onClose:be.onClose,onToggle:be.onToggle,getTargetId:()=>`${rt}-target`,getDropdownId:()=>`${rt}-dropdown`,withRoles:K,targetProps:Ce,__staticSelector:L,classNames:v,styles:b,unstyled:m,variant:te,keepMounted:N,getStyles:Jt,resolvedStyles:en,floatingStrategy:G},children:[n,Ae&&c.jsx(ui,{transition:"fade",mounted:be.opened,duration:(l==null?void 0:l.duration)||250,exitDuration:(l==null?void 0:l.exitDuration)||250,children:Ne=>c.jsx(Ds,{withinPortal:j,children:c.jsx(xc,{...ae,...Jt("overlay",{className:ae==null?void 0:ae.className,style:[Ne,ae==null?void 0:ae.style]})})})})]})}xr.Target=E1;xr.Dropdown=lh;xr.displayName="@mantine/core/Popover";xr.extend=e=>e;var Wt={root:"m_5ae2e3c",barsLoader:"m_7a2bd4cd",bar:"m_870bb79","bars-loader-animation":"m_5d2b3b9d",dotsLoader:"m_4e3f22d7",dot:"m_870c4af","loader-dots-animation":"m_aac34a1",ovalLoader:"m_b34414df","oval-loader-animation":"m_f8e89c4b"};const P1=y.forwardRef(({className:e,...t},n)=>c.jsxs(X,{component:"span",className:Je(Wt.barsLoader,e),...t,ref:n,children:[c.jsx("span",{className:Wt.bar}),c.jsx("span",{className:Wt.bar}),c.jsx("span",{className:Wt.bar})]}));P1.displayName="@mantine/core/Bars";const R1=y.forwardRef(({className:e,...t},n)=>c.jsxs(X,{component:"span",className:Je(Wt.dotsLoader,e),...t,ref:n,children:[c.jsx("span",{className:Wt.dot}),c.jsx("span",{className:Wt.dot}),c.jsx("span",{className:Wt.dot})]}));R1.displayName="@mantine/core/Dots";const _1=y.forwardRef(({className:e,...t},n)=>c.jsx(X,{component:"span",className:Je(Wt.ovalLoader,e),...t,ref:n}));_1.displayName="@mantine/core/Oval";const N1={bars:P1,oval:_1,dots:R1},ZE={loaders:N1,type:"oval"},JE=(e,{size:t,color:n})=>({root:{"--loader-size":Ee(t,"loader-size"),"--loader-color":n?xs(n,e):void 0}}),Bs=Y((e,t)=>{const n=H("Loader",ZE,e),{size:r,color:o,type:i,vars:s,className:a,style:l,classNames:u,styles:d,unstyled:f,loaders:p,variant:h,children:x,...w}=n,S=ce({name:"Loader",props:n,classes:Wt,className:a,style:l,classNames:u,styles:d,unstyled:f,vars:s,varsResolver:JE});return x?c.jsx(X,{...S("root"),ref:t,...w,children:x}):c.jsx(X,{...S("root"),ref:t,component:p[i],variant:h,size:r,...w})});Bs.defaultLoaders=N1;Bs.classes=Wt;Bs.displayName="@mantine/core/Loader";const T1=y.forwardRef(({size:e="var(--cb-icon-size, 70%)",style:t,...n},r)=>c.jsx("svg",{viewBox:"0 0 15 15",fill:"none",xmlns:"http://www.w3.org/2000/svg",style:{...t,width:e,height:e},ref:r,...n,children:c.jsx("path",{d:"M11.7816 4.03157C12.0062 3.80702 12.0062 3.44295 11.7816 3.2184C11.5571 2.99385 11.193 2.99385 10.9685 3.2184L7.50005 6.68682L4.03164 3.2184C3.80708 2.99385 3.44301 2.99385 3.21846 3.2184C2.99391 3.44295 2.99391 3.80702 3.21846 4.03157L6.68688 7.49999L3.21846 10.9684C2.99391 11.193 2.99391 11.557 3.21846 11.7816C3.44301 12.0061 3.80708 12.0061 4.03164 11.7816L7.50005 8.31316L10.9685 11.7816C11.193 12.0061 11.5571 12.0061 11.7816 11.7816C12.0062 11.557 12.0062 11.193 11.7816 10.9684L8.31322 7.49999L11.7816 4.03157Z",fill:"currentColor",fillRule:"evenodd",clipRule:"evenodd"})}));T1.displayName="@mantine/core/CloseIcon";var O1={root:"m_86a44da5","root--subtle":"m_220c80f2"};const e4={variant:"subtle"},t4=(e,{size:t,radius:n,iconSize:r})=>({root:{"--cb-size":Ee(t,"cb-size"),"--cb-radius":n===void 0?void 0:mn(n),"--cb-icon-size":T(r)}}),di=Kr((e,t)=>{const n=H("CloseButton",e4,e),{iconSize:r,children:o,vars:i,radius:s,className:a,classNames:l,style:u,styles:d,unstyled:f,"data-disabled":p,disabled:h,variant:x,icon:w,mod:S,__staticSelector:g,...m}=n,v=ce({name:g||"CloseButton",props:n,className:a,style:u,classes:O1,classNames:l,styles:d,unstyled:f,vars:i,varsResolver:t4});return c.jsxs(vc,{ref:t,...m,unstyled:f,variant:x,disabled:h,mod:[{disabled:h||p},S],...v("root",{variant:x,active:!h&&!p}),children:[w||c.jsx(T1,{}),o]})});di.classes=O1;di.displayName="@mantine/core/CloseButton";function n4(e){return y.Children.toArray(e).filter(Boolean)}var A1={root:"m_4081bf90"};const r4={preventGrowOverflow:!0,gap:"md",align:"center",justify:"flex-start",wrap:"wrap"},o4=(e,{grow:t,preventGrowOverflow:n,gap:r,align:o,justify:i,wrap:s},{childWidth:a})=>({root:{"--group-child-width":t&&n?a:void 0,"--group-gap":Fp(r),"--group-align":o,"--group-justify":i,"--group-wrap":s}}),Xo=Y((e,t)=>{const n=H("Group",r4,e),{classNames:r,className:o,style:i,styles:s,unstyled:a,children:l,gap:u,align:d,justify:f,wrap:p,grow:h,preventGrowOverflow:x,vars:w,variant:S,__size:g,mod:m,...v}=n,b=n4(l),C=b.length,j=Fp(u??"md"),E={childWidth:`calc(${100/C}% - (${j} - ${j} / ${C}))`},R=ce({name:"Group",props:n,stylesCtx:E,className:o,style:i,classes:A1,classNames:r,styles:s,unstyled:a,vars:w,varsResolver:o4});return c.jsx(X,{...R("root"),ref:t,variant:S,mod:[{grow:h},m],size:g,...v,children:b})});Xo.classes=A1;Xo.displayName="@mantine/core/Group";const[i4,Dn]=oi("ModalBase component was not found in tree");function s4({opened:e,transitionDuration:t}){const[n,r]=y.useState(e),o=y.useRef(-1),s=Wp()?0:t;return y.useEffect(()=>(e?(r(!0),window.clearTimeout(o.current)):s===0?r(!1):o.current=window.setTimeout(()=>r(!1),s),()=>window.clearTimeout(o.current)),[e,s]),n}function a4({id:e,transitionProps:t,opened:n,trapFocus:r,closeOnEscape:o,onClose:i,returnFocus:s}){const a=si(e),[l,u]=y.useState(!1),[d,f]=y.useState(!1),p=typeof(t==null?void 0:t.duration)=="number"?t==null?void 0:t.duration:200,h=s4({opened:n,transitionDuration:p});return Ik("keydown",x=>{var w;x.key==="Escape"&&o&&!x.isComposing&&n&&((w=x.target)==null?void 0:w.getAttribute("data-mantine-stop-propagation"))!=="true"&&i()},{capture:!0}),Tx({opened:n,shouldReturnFocus:r&&s}),{_id:a,titleMounted:l,bodyMounted:d,shouldLockScroll:h,setTitleMounted:u,setBodyMounted:f}}const z1=y.forwardRef(({keepMounted:e,opened:t,onClose:n,id:r,transitionProps:o,onExitTransitionEnd:i,onEnterTransitionEnd:s,trapFocus:a,closeOnEscape:l,returnFocus:u,closeOnClickOutside:d,withinPortal:f,portalProps:p,lockScroll:h,children:x,zIndex:w,shadow:S,padding:g,__vars:m,unstyled:v,removeScrollProps:b,...C},j)=>{const{_id:$,titleMounted:E,bodyMounted:R,shouldLockScroll:_,setTitleMounted:D,setBodyMounted:I}=a4({id:r,transitionProps:o,opened:t,trapFocus:a,closeOnEscape:l,onClose:n,returnFocus:u}),{key:z,...F}=b||{};return c.jsx(Ds,{...p,withinPortal:f,children:c.jsx(i4,{value:{opened:t,onClose:n,closeOnClickOutside:d,onExitTransitionEnd:i,onEnterTransitionEnd:s,transitionProps:{...o,keepMounted:e},getTitleId:()=>`${$}-title`,getBodyId:()=>`${$}-body`,titleMounted:E,bodyMounted:R,setTitleMounted:D,setBodyMounted:I,trapFocus:a,closeOnEscape:l,zIndex:w,unstyled:v},children:c.jsx(xl,{enabled:_&&h,...F,children:c.jsx(X,{ref:j,...C,__vars:{...m,"--mb-z-index":(w||Mn("modal")).toString(),"--mb-shadow":Vp(S),"--mb-padding":Fp(g)},children:x})},z)})})});z1.displayName="@mantine/core/ModalBase";function l4(){const e=Dn();return y.useEffect(()=>(e.setBodyMounted(!0),()=>e.setBodyMounted(!1)),[]),e.getBodyId()}var Qo={title:"m_615af6c9",header:"m_b5489c3c",inner:"m_60c222c7",content:"m_fd1ab0aa",close:"m_606cb269",body:"m_5df29311"};const M1=y.forwardRef(({className:e,...t},n)=>{const r=l4(),o=Dn();return c.jsx(X,{ref:n,...t,id:r,className:Je({[Qo.body]:!o.unstyled},e)})});M1.displayName="@mantine/core/ModalBaseBody";const L1=y.forwardRef(({className:e,onClick:t,...n},r)=>{const o=Dn();return c.jsx(di,{ref:r,...n,onClick:i=>{o.onClose(),t==null||t(i)},className:Je({[Qo.close]:!o.unstyled},e),unstyled:o.unstyled})});L1.displayName="@mantine/core/ModalBaseCloseButton";const I1=y.forwardRef(({transitionProps:e,className:t,innerProps:n,onKeyDown:r,style:o,...i},s)=>{const a=Dn();return c.jsx(ui,{mounted:a.opened,transition:"pop",...a.transitionProps,onExited:()=>{var l,u,d;(l=a.onExitTransitionEnd)==null||l.call(a),(d=(u=a.transitionProps)==null?void 0:u.onExited)==null||d.call(u)},onEntered:()=>{var l,u,d;(l=a.onEnterTransitionEnd)==null||l.call(a),(d=(u=a.transitionProps)==null?void 0:u.onEntered)==null||d.call(u)},...e,children:l=>c.jsx("div",{...n,className:Je({[Qo.inner]:!a.unstyled},n.className),children:c.jsx(wc,{active:a.opened&&a.trapFocus,innerRef:s,children:c.jsx(ah,{...i,component:"section",role:"dialog",tabIndex:-1,"aria-modal":!0,"aria-describedby":a.bodyMounted?a.getBodyId():void 0,"aria-labelledby":a.titleMounted?a.getTitleId():void 0,style:[o,l],className:Je({[Qo.content]:!a.unstyled},t),unstyled:a.unstyled,children:i.children})})})})});I1.displayName="@mantine/core/ModalBaseContent";const D1=y.forwardRef(({className:e,...t},n)=>{const r=Dn();return c.jsx(X,{component:"header",ref:n,className:Je({[Qo.header]:!r.unstyled},e),...t})});D1.displayName="@mantine/core/ModalBaseHeader";const c4={duration:200,timingFunction:"ease",transition:"fade"};function u4(e){const t=Dn();return{...c4,...t.transitionProps,...e}}const B1=y.forwardRef(({onClick:e,transitionProps:t,style:n,visible:r,...o},i)=>{const s=Dn(),a=u4(t);return c.jsx(ui,{mounted:r!==void 0?r:s.opened,...a,transition:"fade",children:l=>c.jsx(xc,{ref:i,fixed:!0,style:[n,l],zIndex:s.zIndex,unstyled:s.unstyled,onClick:u=>{e==null||e(u),s.closeOnClickOutside&&s.onClose()},...o})})});B1.displayName="@mantine/core/ModalBaseOverlay";function d4(){const e=Dn();return y.useEffect(()=>(e.setTitleMounted(!0),()=>e.setTitleMounted(!1)),[]),e.getTitleId()}const F1=y.forwardRef(({className:e,...t},n)=>{const r=d4(),o=Dn();return c.jsx(X,{component:"h2",ref:n,className:Je({[Qo.title]:!o.unstyled},e),...t,id:r})});F1.displayName="@mantine/core/ModalBaseTitle";function f4({children:e}){return c.jsx(c.Fragment,{children:e})}const[p4,h4]=Ms({size:"sm"}),m4={},V1=Y((e,t)=>{const n=H("InputClearButton",m4,e),{size:r,variant:o,vars:i,classNames:s,styles:a,...l}=n,u=h4(),{resolvedClassNames:d,resolvedStyles:f}=uc({classNames:s,styles:a,props:n});return c.jsx(di,{variant:o||"transparent",ref:t,size:r||(u==null?void 0:u.size)||"sm",classNames:d,styles:f,__staticSelector:"InputClearButton",...l})});V1.displayName="@mantine/core/InputClearButton";const[g4,Fs]=Ms({offsetBottom:!1,offsetTop:!1,describedBy:void 0,getStyles:null,inputId:void 0,labelId:void 0});var Ot={wrapper:"m_6c018570",input:"m_8fb7ebe7",section:"m_82577fc2",placeholder:"m_88bacfd0",root:"m_46b77525",label:"m_8fdc1311",required:"m_78a94662",error:"m_8f816625",description:"m_fe47ce59"};const Ug={},y4=(e,{size:t})=>({description:{"--input-description-size":t===void 0?void 0:`calc(${vt(t)} - ${T(2)})`}}),bc=Y((e,t)=>{const n=H("InputDescription",Ug,e),{classNames:r,className:o,style:i,styles:s,unstyled:a,vars:l,size:u,__staticSelector:d,__inheritStyles:f=!0,variant:p,...h}=H("InputDescription",Ug,n),x=Fs(),w=ce({name:["InputWrapper",d],props:n,classes:Ot,className:o,style:i,classNames:r,styles:s,unstyled:a,rootSelector:"description",vars:l,varsResolver:y4}),S=f&&(x==null?void 0:x.getStyles)||w;return c.jsx(X,{component:"p",ref:t,variant:p,size:u,...S("description",x!=null&&x.getStyles?{className:o,style:i}:void 0),...h})});bc.classes=Ot;bc.displayName="@mantine/core/InputDescription";const v4={},x4=(e,{size:t})=>({error:{"--input-error-size":t===void 0?void 0:`calc(${vt(t)} - ${T(2)})`}}),Sc=Y((e,t)=>{const n=H("InputError",v4,e),{classNames:r,className:o,style:i,styles:s,unstyled:a,vars:l,size:u,__staticSelector:d,__inheritStyles:f=!0,variant:p,...h}=n,x=ce({name:["InputWrapper",d],props:n,classes:Ot,className:o,style:i,classNames:r,styles:s,unstyled:a,rootSelector:"error",vars:l,varsResolver:x4}),w=Fs(),S=f&&(w==null?void 0:w.getStyles)||x;return c.jsx(X,{component:"p",ref:t,variant:p,size:u,...S("error",w!=null&&w.getStyles?{className:o,style:i}:void 0),...h})});Sc.classes=Ot;Sc.displayName="@mantine/core/InputError";const Gg={labelElement:"label"},w4=(e,{size:t})=>({label:{"--input-label-size":vt(t),"--input-asterisk-color":void 0}}),Cc=Y((e,t)=>{const n=H("InputLabel",Gg,e),{classNames:r,className:o,style:i,styles:s,unstyled:a,vars:l,labelElement:u,size:d,required:f,htmlFor:p,onMouseDown:h,children:x,__staticSelector:w,variant:S,mod:g,...m}=H("InputLabel",Gg,n),v=ce({name:["InputWrapper",w],props:n,classes:Ot,className:o,style:i,classNames:r,styles:s,unstyled:a,rootSelector:"label",vars:l,varsResolver:w4}),b=Fs(),C=(b==null?void 0:b.getStyles)||v;return c.jsxs(X,{...C("label",b!=null&&b.getStyles?{className:o,style:i}:void 0),component:u,variant:S,size:d,ref:t,htmlFor:u==="label"?p:void 0,mod:[{required:f},g],onMouseDown:j=>{h==null||h(j),!j.defaultPrevented&&j.detail>1&&j.preventDefault()},...m,children:[x,f&&c.jsx("span",{...C("required"),"aria-hidden":!0,children:" *"})]})});Cc.classes=Ot;Cc.displayName="@mantine/core/InputLabel";const Xg={},ch=Y((e,t)=>{const n=H("InputPlaceholder",Xg,e),{classNames:r,className:o,style:i,styles:s,unstyled:a,vars:l,__staticSelector:u,variant:d,error:f,mod:p,...h}=H("InputPlaceholder",Xg,n),x=ce({name:["InputPlaceholder",u],props:n,classes:Ot,className:o,style:i,classNames:r,styles:s,unstyled:a,rootSelector:"placeholder"});return c.jsx(X,{...x("placeholder"),mod:[{error:!!f},p],component:"span",variant:d,ref:t,...h})});ch.classes=Ot;ch.displayName="@mantine/core/InputPlaceholder";function b4(e,{hasDescription:t,hasError:n}){const r=e.findIndex(l=>l==="input"),o=e.slice(0,r),i=e.slice(r+1),s=t&&o.includes("description")||n&&o.includes("error");return{offsetBottom:t&&i.includes("description")||n&&i.includes("error"),offsetTop:s}}const S4={labelElement:"label",inputContainer:e=>e,inputWrapperOrder:["label","description","input","error"]},C4=(e,{size:t})=>({label:{"--input-label-size":vt(t),"--input-asterisk-color":void 0},error:{"--input-error-size":t===void 0?void 0:`calc(${vt(t)} - ${T(2)})`},description:{"--input-description-size":t===void 0?void 0:`calc(${vt(t)} - ${T(2)})`}}),uh=Y((e,t)=>{const n=H("InputWrapper",S4,e),{classNames:r,className:o,style:i,styles:s,unstyled:a,vars:l,size:u,variant:d,__staticSelector:f,inputContainer:p,inputWrapperOrder:h,label:x,error:w,description:S,labelProps:g,descriptionProps:m,errorProps:v,labelElement:b,children:C,withAsterisk:j,id:$,required:E,__stylesApiProps:R,mod:_,...D}=n,I=ce({name:["InputWrapper",f],props:R||n,classes:Ot,className:o,style:i,classNames:r,styles:s,unstyled:a,vars:l,varsResolver:C4}),z={size:u,variant:d,__staticSelector:f},F=si($),U=typeof j=="boolean"?j:E,M=(v==null?void 0:v.id)||`${F}-error`,V=(m==null?void 0:m.id)||`${F}-description`,P=F,O=!!w&&typeof w!="boolean",L=!!S,K=`${O?M:""} ${L?V:""}`,Q=K.trim().length>0?K.trim():void 0,q=(g==null?void 0:g.id)||`${F}-label`,te=x&&c.jsx(Cc,{labelElement:b,id:q,htmlFor:P,required:U,...z,...g,children:x},"label"),N=L&&c.jsx(bc,{...m,...z,size:(m==null?void 0:m.size)||z.size,id:(m==null?void 0:m.id)||V,children:S},"description"),B=c.jsx(y.Fragment,{children:p(C)},"input"),G=O&&y.createElement(Sc,{...v,...z,size:(v==null?void 0:v.size)||z.size,key:"error",id:(v==null?void 0:v.id)||M},w),Ae=h.map(ae=>{switch(ae){case"label":return te;case"input":return B;case"description":return N;case"error":return G;default:return null}});return c.jsx(g4,{value:{getStyles:I,describedBy:Q,inputId:P,labelId:q,...b4(h,{hasDescription:L,hasError:O})},children:c.jsx(X,{ref:t,variant:d,size:u,mod:[{error:!!w},_],...I("root"),...D,children:Ae})})});uh.classes=Ot;uh.displayName="@mantine/core/InputWrapper";const k4={variant:"default",leftSectionPointerEvents:"none",rightSectionPointerEvents:"none",withAria:!0,withErrorStyles:!0},j4=(e,t,n)=>({wrapper:{"--input-margin-top":n.offsetTop?"calc(var(--mantine-spacing-xs) / 2)":void 0,"--input-margin-bottom":n.offsetBottom?"calc(var(--mantine-spacing-xs) / 2)":void 0,"--input-height":Ee(t.size,"input-height"),"--input-fz":vt(t.size),"--input-radius":t.radius===void 0?void 0:mn(t.radius),"--input-left-section-width":t.leftSectionWidth!==void 0?T(t.leftSectionWidth):void 0,"--input-right-section-width":t.rightSectionWidth!==void 0?T(t.rightSectionWidth):void 0,"--input-padding-y":t.multiline?Ee(t.size,"input-padding-y"):void 0,"--input-left-section-pointer-events":t.leftSectionPointerEvents,"--input-right-section-pointer-events":t.rightSectionPointerEvents}}),ct=Kr((e,t)=>{const n=H("Input",k4,e),{classNames:r,className:o,style:i,styles:s,unstyled:a,required:l,__staticSelector:u,__stylesApiProps:d,size:f,wrapperProps:p,error:h,disabled:x,leftSection:w,leftSectionProps:S,leftSectionWidth:g,rightSection:m,rightSectionProps:v,rightSectionWidth:b,rightSectionPointerEvents:C,leftSectionPointerEvents:j,variant:$,vars:E,pointer:R,multiline:_,radius:D,id:I,withAria:z,withErrorStyles:F,mod:U,inputSize:M,__clearSection:V,__clearable:P,__defaultRightSection:O,...L}=n,{styleProps:K,rest:Q}=dc(L),q=Fs(),te={offsetBottom:q==null?void 0:q.offsetBottom,offsetTop:q==null?void 0:q.offsetTop},N=ce({name:["Input",u],props:d||n,classes:Ot,className:o,style:i,classNames:r,styles:s,unstyled:a,stylesCtx:te,rootSelector:"wrapper",vars:E,varsResolver:j4}),B=z?{required:l,disabled:x,"aria-invalid":!!h,"aria-describedby":q==null?void 0:q.describedBy,id:(q==null?void 0:q.inputId)||I}:{},G=m||P&&V||O;return c.jsx(p4,{value:{size:f||"sm"},children:c.jsxs(X,{...N("wrapper"),...K,...p,mod:[{error:!!h&&F,pointer:R,disabled:x,multiline:_,"data-with-right-section":!!G,"data-with-left-section":!!w},U],variant:$,size:f,children:[w&&c.jsx("div",{...S,"data-position":"left",...N("section",{className:S==null?void 0:S.className,style:S==null?void 0:S.style}),children:w}),c.jsx(X,{component:"input",...Q,...B,ref:t,required:l,mod:{disabled:x,error:!!h&&F},variant:$,__size:M,...N("input")}),G&&c.jsx("div",{...v,"data-position":"right",...N("section",{className:v==null?void 0:v.className,style:v==null?void 0:v.style}),children:G})]})})});ct.classes=Ot;ct.Wrapper=uh;ct.Label=Cc;ct.Error=Sc;ct.Description=bc;ct.Placeholder=ch;ct.ClearButton=V1;ct.displayName="@mantine/core/Input";function $4(e,t,n){const r=H(e,t,n),{label:o,description:i,error:s,required:a,classNames:l,styles:u,className:d,unstyled:f,__staticSelector:p,__stylesApiProps:h,errorProps:x,labelProps:w,descriptionProps:S,wrapperProps:g,id:m,size:v,style:b,inputContainer:C,inputWrapperOrder:j,withAsterisk:$,variant:E,vars:R,mod:_,...D}=r,{styleProps:I,rest:z}=dc(D),F={label:o,description:i,error:s,required:a,classNames:l,className:d,__staticSelector:p,__stylesApiProps:h||r,errorProps:x,labelProps:w,descriptionProps:S,unstyled:f,styles:u,size:v,style:b,inputContainer:C,inputWrapperOrder:j,withAsterisk:$,variant:E,id:m,mod:_,...g};return{...z,classNames:l,styles:u,unstyled:f,wrapperProps:{...F,...I},inputProps:{required:a,classNames:l,styles:u,unstyled:f,size:v,__staticSelector:p,__stylesApiProps:h||r,error:s,variant:E,id:m}}}const E4={__staticSelector:"InputBase",withAria:!0},yn=Kr((e,t)=>{const{inputProps:n,wrapperProps:r,...o}=$4("InputBase",E4,e);return c.jsx(ct.Wrapper,{...r,children:c.jsx(ct,{...n,...o,ref:t})})});yn.classes={...ct.classes,...ct.Wrapper.classes};yn.displayName="@mantine/core/InputBase";function W1(e){return typeof e=="string"?{value:e,label:e}:"value"in e&&!("label"in e)?{value:e.value,label:e.value,disabled:e.disabled}:typeof e=="number"?{value:e.toString(),label:e.toString()}:"group"in e?{group:e.group,items:e.items.map(t=>W1(t))}:e}function H1(e){return e?e.map(t=>W1(t)):[]}function dh(e){return e.reduce((t,n)=>"group"in n?{...t,...dh(n.items)}:(t[n.value]=n,t),{})}var ut={dropdown:"m_88b62a41",search:"m_985517d8",options:"m_b2821a6e",option:"m_92253aa5",empty:"m_2530cd1d",header:"m_858f94bd",footer:"m_82b967cb",group:"m_254f3e4f",groupLabel:"m_2bb2e9e5",chevron:"m_2943220b",optionsDropdownOption:"m_390b5f4",optionsDropdownCheckIcon:"m_8ee53fc2"};const P4={error:null},R4=(e,{size:t,color:n})=>({chevron:{"--combobox-chevron-size":Ee(t,"combobox-chevron-size"),"--combobox-chevron-color":n?xs(n,e):void 0}}),fh=Y((e,t)=>{const n=H("ComboboxChevron",P4,e),{size:r,error:o,style:i,className:s,classNames:a,styles:l,unstyled:u,vars:d,mod:f,...p}=n,h=ce({name:"ComboboxChevron",classes:ut,props:n,style:i,className:s,classNames:a,styles:l,unstyled:u,vars:d,varsResolver:R4,rootSelector:"chevron"});return c.jsx(X,{component:"svg",...p,...h("chevron"),size:r,viewBox:"0 0 15 15",fill:"none",xmlns:"http://www.w3.org/2000/svg",mod:["combobox-chevron",{error:o},f],ref:t,children:c.jsx("path",{d:"M4.93179 5.43179C4.75605 5.60753 4.75605 5.89245 4.93179 6.06819C5.10753 6.24392 5.39245 6.24392 5.56819 6.06819L7.49999 4.13638L9.43179 6.06819C9.60753 6.24392 9.89245 6.24392 10.0682 6.06819C10.2439 5.89245 10.2439 5.60753 10.0682 5.43179L7.81819 3.18179C7.73379 3.0974 7.61933 3.04999 7.49999 3.04999C7.38064 3.04999 7.26618 3.0974 7.18179 3.18179L4.93179 5.43179ZM10.0682 9.56819C10.2439 9.39245 10.2439 9.10753 10.0682 8.93179C9.89245 8.75606 9.60753 8.75606 9.43179 8.93179L7.49999 10.8636L5.56819 8.93179C5.39245 8.75606 5.10753 8.75606 4.93179 8.93179C4.75605 9.10753 4.75605 9.39245 4.93179 9.56819L7.18179 11.8182C7.35753 11.9939 7.64245 11.9939 7.81819 11.8182L10.0682 9.56819Z",fill:"currentColor",fillRule:"evenodd",clipRule:"evenodd"})})});fh.classes=ut;fh.displayName="@mantine/core/ComboboxChevron";const[_4,At]=oi("Combobox component was not found in tree"),U1=y.forwardRef(({size:e,onMouseDown:t,onClick:n,onClear:r,...o},i)=>c.jsx(ct.ClearButton,{ref:i,tabIndex:-1,"aria-hidden":!0,...o,onMouseDown:s=>{s.preventDefault(),t==null||t(s)},onClick:s=>{r(),n==null||n(s)}}));U1.displayName="@mantine/core/ComboboxClearButton";const N4={},ph=Y((e,t)=>{const{classNames:n,styles:r,className:o,style:i,hidden:s,...a}=H("ComboboxDropdown",N4,e),l=At();return c.jsx(xr.Dropdown,{...a,ref:t,role:"presentation","data-hidden":s||void 0,...l.getStyles("dropdown",{className:o,style:i,classNames:n,styles:r})})});ph.classes=ut;ph.displayName="@mantine/core/ComboboxDropdown";const T4={refProp:"ref"},G1=Y((e,t)=>{const{children:n,refProp:r}=H("ComboboxDropdownTarget",T4,e);if(At(),!zs(n))throw new Error("Combobox.DropdownTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");return c.jsx(xr.Target,{ref:t,refProp:r,children:n})});G1.displayName="@mantine/core/ComboboxDropdownTarget";const O4={},hh=Y((e,t)=>{const{classNames:n,className:r,style:o,styles:i,vars:s,...a}=H("ComboboxEmpty",O4,e),l=At();return c.jsx(X,{ref:t,...l.getStyles("empty",{className:r,classNames:n,styles:i,style:o}),...a})});hh.classes=ut;hh.displayName="@mantine/core/ComboboxEmpty";function mh({onKeyDown:e,withKeyboardNavigation:t,withAriaAttributes:n,withExpandedAttribute:r,targetType:o,autoComplete:i}){const s=At(),[a,l]=y.useState(null),u=f=>{if(e==null||e(f),!s.readOnly&&t){if(f.nativeEvent.isComposing)return;if(f.nativeEvent.code==="ArrowDown"&&(f.preventDefault(),s.store.dropdownOpened?l(s.store.selectNextOption()):(s.store.openDropdown("keyboard"),l(s.store.selectActiveOption()),s.store.updateSelectedOptionIndex("selected",{scrollIntoView:!0}))),f.nativeEvent.code==="ArrowUp"&&(f.preventDefault(),s.store.dropdownOpened?l(s.store.selectPreviousOption()):(s.store.openDropdown("keyboard"),l(s.store.selectActiveOption()),s.store.updateSelectedOptionIndex("selected",{scrollIntoView:!0}))),f.nativeEvent.code==="Enter"||f.nativeEvent.code==="NumpadEnter"){if(f.nativeEvent.keyCode===229)return;const p=s.store.getSelectedOptionIndex();s.store.dropdownOpened&&p!==-1?(f.preventDefault(),s.store.clickSelectedOption()):o==="button"&&(f.preventDefault(),s.store.openDropdown("keyboard"))}f.key==="Escape"&&s.store.closeDropdown("keyboard"),f.nativeEvent.code==="Space"&&o==="button"&&(f.preventDefault(),s.store.toggleDropdown("keyboard"))}};return{...n?{"aria-haspopup":"listbox","aria-expanded":r&&!!(s.store.listId&&s.store.dropdownOpened)||void 0,"aria-controls":s.store.dropdownOpened?s.store.listId:void 0,"aria-activedescendant":s.store.dropdownOpened&&a||void 0,autoComplete:i,"data-expanded":s.store.dropdownOpened||void 0,"data-mantine-stop-propagation":s.store.dropdownOpened||void 0}:{},onKeyDown:u}}const A4={refProp:"ref",targetType:"input",withKeyboardNavigation:!0,withAriaAttributes:!0,withExpandedAttribute:!1,autoComplete:"off"},X1=Y((e,t)=>{const{children:n,refProp:r,withKeyboardNavigation:o,withAriaAttributes:i,withExpandedAttribute:s,targetType:a,autoComplete:l,...u}=H("ComboboxEventsTarget",A4,e);if(!zs(n))throw new Error("Combobox.EventsTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");const d=At(),f=mh({targetType:a,withAriaAttributes:i,withKeyboardNavigation:o,withExpandedAttribute:s,onKeyDown:n.props.onKeyDown,autoComplete:l});return y.cloneElement(n,{...f,...u,[r]:Ct(t,d.store.targetRef,Mx(n))})});X1.displayName="@mantine/core/ComboboxEventsTarget";const z4={},gh=Y((e,t)=>{const{classNames:n,className:r,style:o,styles:i,vars:s,...a}=H("ComboboxFooter",z4,e),l=At();return c.jsx(X,{ref:t,...l.getStyles("footer",{className:r,classNames:n,style:o,styles:i}),...a,onMouseDown:u=>{u.preventDefault()}})});gh.classes=ut;gh.displayName="@mantine/core/ComboboxFooter";const M4={},yh=Y((e,t)=>{const{classNames:n,className:r,style:o,styles:i,vars:s,children:a,label:l,...u}=H("ComboboxGroup",M4,e),d=At();return c.jsxs(X,{ref:t,...d.getStyles("group",{className:r,classNames:n,style:o,styles:i}),...u,children:[l&&c.jsx("div",{...d.getStyles("groupLabel",{classNames:n,styles:i}),children:l}),a]})});yh.classes=ut;yh.displayName="@mantine/core/ComboboxGroup";const L4={},vh=Y((e,t)=>{const{classNames:n,className:r,style:o,styles:i,vars:s,...a}=H("ComboboxHeader",L4,e),l=At();return c.jsx(X,{ref:t,...l.getStyles("header",{className:r,classNames:n,style:o,styles:i}),...a,onMouseDown:u=>{u.preventDefault()}})});vh.classes=ut;vh.displayName="@mantine/core/ComboboxHeader";function Q1({value:e,valuesDivider:t=",",...n}){return c.jsx("input",{type:"hidden",value:Array.isArray(e)?e.join(t):e||"",...n})}Q1.displayName="@mantine/core/ComboboxHiddenInput";const I4={},xh=Y((e,t)=>{const n=H("ComboboxOption",I4,e),{classNames:r,className:o,style:i,styles:s,vars:a,onClick:l,id:u,active:d,onMouseDown:f,onMouseOver:p,disabled:h,selected:x,mod:w,...S}=n,g=At(),m=y.useId(),v=u||m;return c.jsx(X,{...g.getStyles("option",{className:o,classNames:r,styles:s,style:i}),...S,ref:t,id:v,mod:["combobox-option",{"combobox-active":d,"combobox-disabled":h,"combobox-selected":x},w],role:"option",onClick:b=>{var C;h?b.preventDefault():((C=g.onOptionSubmit)==null||C.call(g,n.value,n),l==null||l(b))},onMouseDown:b=>{b.preventDefault(),f==null||f(b)},onMouseOver:b=>{g.resetSelectionOnOptionHover&&g.store.resetSelectedOption(),p==null||p(b)}})});xh.classes=ut;xh.displayName="@mantine/core/ComboboxOption";const D4={},wh=Y((e,t)=>{const n=H("ComboboxOptions",D4,e),{classNames:r,className:o,style:i,styles:s,id:a,onMouseDown:l,labelledBy:u,...d}=n,f=At(),p=si(a);return y.useEffect(()=>{f.store.setListId(p)},[p]),c.jsx(X,{ref:t,...f.getStyles("options",{className:o,style:i,classNames:r,styles:s}),...d,id:p,role:"listbox","aria-labelledby":u,onMouseDown:h=>{h.preventDefault(),l==null||l(h)}})});wh.classes=ut;wh.displayName="@mantine/core/ComboboxOptions";const B4={withAriaAttributes:!0,withKeyboardNavigation:!0},bh=Y((e,t)=>{const n=H("ComboboxSearch",B4,e),{classNames:r,styles:o,unstyled:i,vars:s,withAriaAttributes:a,onKeyDown:l,withKeyboardNavigation:u,size:d,...f}=n,p=At(),h=p.getStyles("search"),x=mh({targetType:"input",withAriaAttributes:a,withKeyboardNavigation:u,withExpandedAttribute:!1,onKeyDown:l,autoComplete:"off"});return c.jsx(ct,{ref:Ct(t,p.store.searchRef),classNames:[{input:h.className},r],styles:[{input:h.style},o],size:d||p.size,...x,...f,__staticSelector:"Combobox"})});bh.classes=ut;bh.displayName="@mantine/core/ComboboxSearch";const F4={refProp:"ref",targetType:"input",withKeyboardNavigation:!0,withAriaAttributes:!0,withExpandedAttribute:!1,autoComplete:"off"},Y1=Y((e,t)=>{const{children:n,refProp:r,withKeyboardNavigation:o,withAriaAttributes:i,withExpandedAttribute:s,targetType:a,autoComplete:l,...u}=H("ComboboxTarget",F4,e);if(!zs(n))throw new Error("Combobox.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");const d=At(),f=mh({targetType:a,withAriaAttributes:i,withKeyboardNavigation:o,withExpandedAttribute:s,onKeyDown:n.props.onKeyDown,autoComplete:l}),p=y.cloneElement(n,{...f,...u});return c.jsx(xr.Target,{ref:Ct(t,d.store.targetRef),children:p})});Y1.displayName="@mantine/core/ComboboxTarget";function V4(e,t,n){for(let r=e-1;r>=0;r-=1)if(!t[r].hasAttribute("data-combobox-disabled"))return r;if(n){for(let r=t.length-1;r>-1;r-=1)if(!t[r].hasAttribute("data-combobox-disabled"))return r}return e}function W4(e,t,n){for(let r=e+1;r<t.length;r+=1)if(!t[r].hasAttribute("data-combobox-disabled"))return r;if(n){for(let r=0;r<t.length;r+=1)if(!t[r].hasAttribute("data-combobox-disabled"))return r}return e}function H4(e){for(let t=0;t<e.length;t+=1)if(!e[t].hasAttribute("data-combobox-disabled"))return t;return-1}function Sh({defaultOpened:e,opened:t,onOpenedChange:n,onDropdownClose:r,onDropdownOpen:o,loop:i=!0,scrollBehavior:s="instant"}={}){const[a,l]=Wo({value:t,defaultValue:e,finalValue:!1,onChange:n}),u=y.useRef(null),d=y.useRef(-1),f=y.useRef(null),p=y.useRef(null),h=y.useRef(-1),x=y.useRef(-1),w=y.useRef(-1),S=y.useCallback((M="unknown")=>{a||(l(!0),o==null||o(M))},[l,o,a]),g=y.useCallback((M="unknown")=>{a&&(l(!1),r==null||r(M))},[l,r,a]),m=y.useCallback((M="unknown")=>{a?g(M):S(M)},[g,S,a]),v=y.useCallback(()=>{const M=document.querySelector(`#${u.current} [data-combobox-selected]`);M==null||M.removeAttribute("data-combobox-selected"),M==null||M.removeAttribute("aria-selected")},[]),b=y.useCallback(M=>{const V=document.getElementById(u.current),P=V==null?void 0:V.querySelectorAll("[data-combobox-option]");if(!P)return null;const O=M>=P.length?0:M<0?P.length-1:M;return d.current=O,P!=null&&P[O]&&!P[O].hasAttribute("data-combobox-disabled")?(v(),P[O].setAttribute("data-combobox-selected","true"),P[O].setAttribute("aria-selected","true"),P[O].scrollIntoView({block:"nearest",behavior:s}),P[O].id):null},[s,v]),C=y.useCallback(()=>{const M=document.querySelector(`#${u.current} [data-combobox-active]`);if(M){const V=document.querySelectorAll(`#${u.current} [data-combobox-option]`),P=Array.from(V).findIndex(O=>O===M);return b(P)}return b(0)},[b]),j=y.useCallback(()=>b(W4(d.current,document.querySelectorAll(`#${u.current} [data-combobox-option]`),i)),[b,i]),$=y.useCallback(()=>b(V4(d.current,document.querySelectorAll(`#${u.current} [data-combobox-option]`),i)),[b,i]),E=y.useCallback(()=>b(H4(document.querySelectorAll(`#${u.current} [data-combobox-option]`))),[b]),R=y.useCallback((M="selected",V)=>{w.current=window.setTimeout(()=>{var L;const P=document.querySelectorAll(`#${u.current} [data-combobox-option]`),O=Array.from(P).findIndex(K=>K.hasAttribute(`data-combobox-${M}`));d.current=O,V!=null&&V.scrollIntoView&&((L=P[O])==null||L.scrollIntoView({block:"nearest",behavior:s}))},0)},[]),_=y.useCallback(()=>{d.current=-1,v()},[v]),D=y.useCallback(()=>{const M=document.querySelectorAll(`#${u.current} [data-combobox-option]`),V=M==null?void 0:M[d.current];V==null||V.click()},[]),I=y.useCallback(M=>{u.current=M},[]),z=y.useCallback(()=>{h.current=window.setTimeout(()=>f.current.focus(),0)},[]),F=y.useCallback(()=>{x.current=window.setTimeout(()=>p.current.focus(),0)},[]),U=y.useCallback(()=>d.current,[]);return y.useEffect(()=>()=>{window.clearTimeout(h.current),window.clearTimeout(x.current),window.clearTimeout(w.current)},[]),{dropdownOpened:a,openDropdown:S,closeDropdown:g,toggleDropdown:m,selectedOptionIndex:d.current,getSelectedOptionIndex:U,selectOption:b,selectFirstOption:E,selectActiveOption:C,selectNextOption:j,selectPreviousOption:$,resetSelectedOption:_,updateSelectedOptionIndex:R,listId:u.current,setListId:I,clickSelectedOption:D,searchRef:f,focusSearchInput:z,targetRef:p,focusTarget:F}}const U4={keepMounted:!0,withinPortal:!0,resetSelectionOnOptionHover:!1,width:"target",transitionProps:{transition:"fade",duration:0}},G4=(e,{size:t,dropdownPadding:n})=>({options:{"--combobox-option-fz":vt(t),"--combobox-option-padding":Ee(t,"combobox-option-padding")},dropdown:{"--combobox-padding":n===void 0?void 0:T(n),"--combobox-option-fz":vt(t),"--combobox-option-padding":Ee(t,"combobox-option-padding")}});function ne(e){const t=H("Combobox",U4,e),{classNames:n,styles:r,unstyled:o,children:i,store:s,vars:a,onOptionSubmit:l,onClose:u,size:d,dropdownPadding:f,resetSelectionOnOptionHover:p,__staticSelector:h,readOnly:x,...w}=t,S=Sh(),g=s||S,m=ce({name:h||"Combobox",classes:ut,props:t,classNames:n,styles:r,unstyled:o,vars:a,varsResolver:G4}),v=()=>{u==null||u(),g.closeDropdown()};return c.jsx(_4,{value:{getStyles:m,store:g,onOptionSubmit:l,size:d,resetSelectionOnOptionHover:p,readOnly:x},children:c.jsx(xr,{opened:g.dropdownOpened,...w,onChange:b=>!b&&v(),withRoles:!1,unstyled:o,children:i})})}const X4=e=>e;ne.extend=X4;ne.classes=ut;ne.displayName="@mantine/core/Combobox";ne.Target=Y1;ne.Dropdown=ph;ne.Options=wh;ne.Option=xh;ne.Search=bh;ne.Empty=hh;ne.Chevron=fh;ne.Footer=gh;ne.Header=vh;ne.EventsTarget=X1;ne.DropdownTarget=G1;ne.Group=yh;ne.ClearButton=U1;ne.HiddenInput=Q1;function Q4({size:e,style:t,...n}){const r=e!==void 0?{width:T(e),height:T(e),...t}:t;return c.jsx("svg",{viewBox:"0 0 10 7",fill:"none",xmlns:"http://www.w3.org/2000/svg",style:r,"aria-hidden":!0,...n,children:c.jsx("path",{d:"M4 4.586L1.707 2.293A1 1 0 1 0 .293 3.707l3 3a.997.997 0 0 0 1.414 0l5-5A1 1 0 1 0 8.293.293L4 4.586z",fill:"currentColor",fillRule:"evenodd",clipRule:"evenodd"})})}function Yo(e){return"group"in e}function K1({options:e,search:t,limit:n}){const r=t.trim().toLowerCase(),o=[];for(let i=0;i<e.length;i+=1){const s=e[i];if(o.length===n)return o;Yo(s)&&o.push({group:s.group,items:K1({options:s.items,search:t,limit:n-o.length})}),Yo(s)||s.label.toLowerCase().includes(r)&&o.push(s)}return o}function Y4(e){if(e.length===0)return!0;for(const t of e)if(!("group"in t)||t.items.length>0)return!1;return!0}function q1(e,t=new Set){if(Array.isArray(e))for(const n of e)if(Yo(n))q1(n.items,t);else{if(typeof n.value>"u")throw new Error("[@mantine/core] Each option must have value property");if(typeof n.value!="string")throw new Error(`[@mantine/core] Option value must be a string, other data formats are not supported, got ${typeof n.value}`);if(t.has(n.value))throw new Error(`[@mantine/core] Duplicate options are not supported. Option with value "${n.value}" was provided more than once`);t.add(n.value)}}function K4(e,t){return Array.isArray(e)?e.includes(t):e===t}function Z1({data:e,withCheckIcon:t,value:n,checkIconPosition:r,unstyled:o,renderOption:i}){if(!Yo(e)){const a=K4(n,e.value),l=t&&a&&c.jsx(Q4,{className:ut.optionsDropdownCheckIcon}),u=c.jsxs(c.Fragment,{children:[r==="left"&&l,c.jsx("span",{children:e.label}),r==="right"&&l]});return c.jsx(ne.Option,{value:e.value,disabled:e.disabled,className:Je({[ut.optionsDropdownOption]:!o}),"data-reverse":r==="right"||void 0,"data-checked":a||void 0,"aria-selected":a,active:a,children:typeof i=="function"?i({option:e,checked:a}):u})}const s=e.items.map(a=>c.jsx(Z1,{data:a,value:n,unstyled:o,withCheckIcon:t,checkIconPosition:r,renderOption:i},a.value));return c.jsx(ne.Group,{label:e.group,children:s})}function J1({data:e,hidden:t,hiddenWhenEmpty:n,filter:r,search:o,limit:i,maxDropdownHeight:s,withScrollArea:a=!0,filterOptions:l=!0,withCheckIcon:u=!1,value:d,checkIconPosition:f,nothingFoundMessage:p,unstyled:h,labelId:x,renderOption:w,scrollAreaProps:S,"aria-label":g}){q1(e);const v=typeof o=="string"?(r||K1)({options:e,search:l?o:"",limit:i??1/0}):e,b=Y4(v),C=v.map(j=>c.jsx(Z1,{data:j,withCheckIcon:u,value:d,checkIconPosition:f,unstyled:h,renderOption:w},Yo(j)?j.group:j.value));return c.jsx(ne.Dropdown,{hidden:t||n&&b,"data-composed":!0,children:c.jsxs(ne.Options,{labelledBy:x,"aria-label":g,children:[a?c.jsx(ci.Autosize,{mah:s??220,type:"scroll",scrollbarSize:"var(--combobox-padding)",offsetScrollbars:"y",...S,children:C}):C,b&&p&&c.jsx(ne.Empty,{children:p})]})})}var fi={root:"m_77c9d27d",inner:"m_80f1301b",label:"m_811560b9",section:"m_a74036a",loader:"m_a25b86ee",group:"m_80d6d844",groupSection:"m_70be2a01"};const Qg={orientation:"horizontal"},q4=(e,{borderWidth:t})=>({group:{"--button-border-width":T(t)}}),Ch=Y((e,t)=>{const n=H("ButtonGroup",Qg,e),{className:r,style:o,classNames:i,styles:s,unstyled:a,orientation:l,vars:u,borderWidth:d,variant:f,mod:p,...h}=H("ButtonGroup",Qg,e),x=ce({name:"ButtonGroup",props:n,classes:fi,className:r,style:o,classNames:i,styles:s,unstyled:a,vars:u,varsResolver:q4,rootSelector:"group"});return c.jsx(X,{...x("group"),ref:t,variant:f,mod:[{"data-orientation":l},p],role:"group",...h})});Ch.classes=fi;Ch.displayName="@mantine/core/ButtonGroup";const Yg={},Z4=(e,{radius:t,color:n,gradient:r,variant:o,autoContrast:i,size:s})=>{const a=e.variantColorResolver({color:n||e.primaryColor,theme:e,gradient:r,variant:o||"filled",autoContrast:i});return{groupSection:{"--section-height":Ee(s,"section-height"),"--section-padding-x":Ee(s,"section-padding-x"),"--section-fz":s!=null&&s.includes("compact")?vt(s.replace("compact-","")):vt(s),"--section-radius":t===void 0?void 0:mn(t),"--section-bg":n||o?a.background:void 0,"--section-color":a.color,"--section-bd":n||o?a.border:void 0}}},kh=Y((e,t)=>{const n=H("ButtonGroupSection",Yg,e),{className:r,style:o,classNames:i,styles:s,unstyled:a,vars:l,variant:u,gradient:d,radius:f,autoContrast:p,...h}=H("ButtonGroupSection",Yg,e),x=ce({name:"ButtonGroupSection",props:n,classes:fi,className:r,style:o,classNames:i,styles:s,unstyled:a,vars:l,varsResolver:Z4,rootSelector:"groupSection"});return c.jsx(X,{...x("groupSection"),ref:t,variant:u,...h})});kh.classes=fi;kh.displayName="@mantine/core/ButtonGroupSection";const J4={in:{opacity:1,transform:`translate(-50%, calc(-50% + ${T(1)}))`},out:{opacity:0,transform:"translate(-50%, -200%)"},common:{transformOrigin:"center"},transitionProperty:"transform, opacity"},eP={},tP=(e,{radius:t,color:n,gradient:r,variant:o,size:i,justify:s,autoContrast:a})=>{const l=e.variantColorResolver({color:n||e.primaryColor,theme:e,gradient:r,variant:o||"filled",autoContrast:a});return{root:{"--button-justify":s,"--button-height":Ee(i,"button-height"),"--button-padding-x":Ee(i,"button-padding-x"),"--button-fz":i!=null&&i.includes("compact")?vt(i.replace("compact-","")):vt(i),"--button-radius":t===void 0?void 0:mn(t),"--button-bg":n||o?l.background:void 0,"--button-hover":n||o?l.hover:void 0,"--button-color":l.color,"--button-bd":n||o?l.border:void 0,"--button-hover-color":n||o?l.hoverColor:void 0}}},hn=Kr((e,t)=>{const n=H("Button",eP,e),{style:r,vars:o,className:i,color:s,disabled:a,children:l,leftSection:u,rightSection:d,fullWidth:f,variant:p,radius:h,loading:x,loaderProps:w,gradient:S,classNames:g,styles:m,unstyled:v,"data-disabled":b,autoContrast:C,mod:j,...$}=n,E=ce({name:"Button",props:n,classes:fi,className:i,style:r,classNames:g,styles:m,unstyled:v,vars:o,varsResolver:tP}),R=!!u,_=!!d;return c.jsxs(vc,{ref:t,...E("root",{active:!a&&!x&&!b}),unstyled:v,variant:p,disabled:a||x,mod:[{disabled:a||b,loading:x,block:f,"with-left-section":R,"with-right-section":_},j],...$,children:[c.jsx(ui,{mounted:!!x,transition:J4,duration:150,children:D=>c.jsx(X,{component:"span",...E("loader",{style:D}),"aria-hidden":!0,children:c.jsx(Bs,{color:"var(--button-color)",size:"calc(var(--button-height) / 1.8)",...w})})}),c.jsxs("span",{...E("inner"),children:[u&&c.jsx(X,{component:"span",...E("section"),mod:{position:"left"},children:u}),c.jsx(X,{component:"span",mod:{loading:x},...E("label"),children:l}),d&&c.jsx(X,{component:"span",...E("section"),mod:{position:"right"},children:d})]})]})});hn.classes=fi;hn.displayName="@mantine/core/Button";hn.Group=Ch;hn.GroupSection=kh;function jl(){return jl=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},jl.apply(null,arguments)}function jh(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}var nP=y.useLayoutEffect,rP=function(t){var n=oe.useRef(t);return nP(function(){n.current=t}),n},Kg=function(t,n){if(typeof t=="function"){t(n);return}t.current=n},oP=function(t,n){var r=oe.useRef();return oe.useCallback(function(o){t.current=o,r.current&&Kg(r.current,null),r.current=n,n&&Kg(n,o)},[n])},qg={"min-height":"0","max-height":"none",height:"0",visibility:"hidden",overflow:"hidden",position:"absolute","z-index":"-1000",top:"0",right:"0",display:"block"},iP=function(t){Object.keys(qg).forEach(function(n){t.style.setProperty(n,qg[n],"important")})},Zg=iP,Ye=null,Jg=function(t,n){var r=t.scrollHeight;return n.sizingStyle.boxSizing==="border-box"?r+n.borderSize:r-n.paddingSize};function sP(e,t,n,r){n===void 0&&(n=1),r===void 0&&(r=1/0),Ye||(Ye=document.createElement("textarea"),Ye.setAttribute("tabindex","-1"),Ye.setAttribute("aria-hidden","true"),Zg(Ye)),Ye.parentNode===null&&document.body.appendChild(Ye);var o=e.paddingSize,i=e.borderSize,s=e.sizingStyle,a=s.boxSizing;Object.keys(s).forEach(function(p){var h=p;Ye.style[h]=s[h]}),Zg(Ye),Ye.value=t;var l=Jg(Ye,e);Ye.value=t,l=Jg(Ye,e),Ye.value="x";var u=Ye.scrollHeight-o,d=u*n;a==="border-box"&&(d=d+o+i),l=Math.max(d,l);var f=u*r;return a==="border-box"&&(f=f+o+i),l=Math.min(f,l),[l,u]}var ey=function(){},aP=function(t,n){return t.reduce(function(r,o){return r[o]=n[o],r},{})},lP=["borderBottomWidth","borderLeftWidth","borderRightWidth","borderTopWidth","boxSizing","fontFamily","fontSize","fontStyle","fontWeight","letterSpacing","lineHeight","paddingBottom","paddingLeft","paddingRight","paddingTop","tabSize","textIndent","textRendering","textTransform","width","wordBreak","wordSpacing","scrollbarGutter"],cP=!!document.documentElement.currentStyle,uP=function(t){var n=window.getComputedStyle(t);if(n===null)return null;var r=aP(lP,n),o=r.boxSizing;if(o==="")return null;cP&&o==="border-box"&&(r.width=parseFloat(r.width)+parseFloat(r.borderRightWidth)+parseFloat(r.borderLeftWidth)+parseFloat(r.paddingRight)+parseFloat(r.paddingLeft)+"px");var i=parseFloat(r.paddingBottom)+parseFloat(r.paddingTop),s=parseFloat(r.borderBottomWidth)+parseFloat(r.borderTopWidth);return{sizingStyle:r,paddingSize:i,borderSize:s}},dP=uP;function $h(e,t,n){var r=rP(n);y.useLayoutEffect(function(){var o=function(s){return r.current(s)};if(e)return e.addEventListener(t,o),function(){return e.removeEventListener(t,o)}},[])}var fP=function(t,n){$h(document.body,"reset",function(r){t.current.form===r.target&&n(r)})},pP=function(t){$h(window,"resize",t)},hP=function(t){$h(document.fonts,"loadingdone",t)},mP=["cacheMeasurements","maxRows","minRows","onChange","onHeightChange"],gP=function(t,n){var r=t.cacheMeasurements,o=t.maxRows,i=t.minRows,s=t.onChange,a=s===void 0?ey:s,l=t.onHeightChange,u=l===void 0?ey:l,d=jh(t,mP),f=d.value!==void 0,p=y.useRef(null),h=oP(p,n),x=y.useRef(0),w=y.useRef(),S=function(){var v=p.current,b=r&&w.current?w.current:dP(v);if(b){w.current=b;var C=sP(b,v.value||v.placeholder||"x",i,o),j=C[0],$=C[1];x.current!==j&&(x.current=j,v.style.setProperty("height",j+"px","important"),u(j,{rowHeight:$}))}},g=function(v){f||S(),a(v)};return y.useLayoutEffect(S),fP(p,function(){if(!f){var m=p.current.value;requestAnimationFrame(function(){var v=p.current;v&&m!==v.value&&S()})}}),pP(S),hP(S),y.createElement("textarea",jl({},d,{onChange:g,ref:h}))},yP=y.forwardRef(gP);const vP={},kc=Y((e,t)=>{const{autosize:n,maxRows:r,minRows:o,__staticSelector:i,resize:s,...a}=H("Textarea",vP,e),l=n&&Hk()!=="test",u=l?{maxRows:r,minRows:o}:{};return c.jsx(yn,{component:l?yP:"textarea",ref:t,...a,__staticSelector:i||"Textarea",multiline:!0,"data-no-overflow":n&&r===void 0||void 0,__vars:{"--input-resize":s},...u})});kc.classes=yn.classes;kc.displayName="@mantine/core/Textarea";const[xP,pi]=oi("Modal component was not found in tree");var Bn={root:"m_9df02822",content:"m_54c44539",inner:"m_1f958f16",header:"m_d0e2b9cd"};const wP={},jc=Y((e,t)=>{const n=H("ModalBody",wP,e),{classNames:r,className:o,style:i,styles:s,vars:a,...l}=n,u=pi();return c.jsx(M1,{ref:t,...u.getStyles("body",{classNames:r,style:i,styles:s,className:o}),...l})});jc.classes=Bn;jc.displayName="@mantine/core/ModalBody";const bP={},$c=Y((e,t)=>{const n=H("ModalCloseButton",bP,e),{classNames:r,className:o,style:i,styles:s,vars:a,...l}=n,u=pi();return c.jsx(L1,{ref:t,...u.getStyles("close",{classNames:r,style:i,styles:s,className:o}),...l})});$c.classes=Bn;$c.displayName="@mantine/core/ModalCloseButton";const SP={},Ec=Y((e,t)=>{const n=H("ModalContent",SP,e),{classNames:r,className:o,style:i,styles:s,vars:a,children:l,__hidden:u,...d}=n,f=pi(),p=f.scrollAreaComponent||f4;return c.jsx(I1,{...f.getStyles("content",{className:o,style:i,styles:s,classNames:r}),innerProps:f.getStyles("inner",{className:o,style:i,styles:s,classNames:r}),"data-full-screen":f.fullScreen||void 0,"data-modal-content":!0,"data-hidden":u||void 0,ref:t,...d,children:c.jsx(p,{style:{maxHeight:f.fullScreen?"100dvh":`calc(100dvh - (${T(f.yOffset)} * 2))`},children:l})})});Ec.classes=Bn;Ec.displayName="@mantine/core/ModalContent";const CP={},Pc=Y((e,t)=>{const n=H("ModalHeader",CP,e),{classNames:r,className:o,style:i,styles:s,vars:a,...l}=n,u=pi();return c.jsx(D1,{ref:t,...u.getStyles("header",{classNames:r,style:i,styles:s,className:o}),...l})});Pc.classes=Bn;Pc.displayName="@mantine/core/ModalHeader";const kP={},Rc=Y((e,t)=>{const n=H("ModalOverlay",kP,e),{classNames:r,className:o,style:i,styles:s,vars:a,...l}=n,u=pi();return c.jsx(B1,{ref:t,...u.getStyles("overlay",{classNames:r,style:i,styles:s,className:o}),...l})});Rc.classes=Bn;Rc.displayName="@mantine/core/ModalOverlay";const jP={__staticSelector:"Modal",closeOnClickOutside:!0,withinPortal:!0,lockScroll:!0,trapFocus:!0,returnFocus:!0,closeOnEscape:!0,keepMounted:!1,zIndex:Mn("modal"),transitionProps:{duration:200,transition:"fade-down"},yOffset:"5dvh"},$P=(e,{radius:t,size:n,yOffset:r,xOffset:o})=>({root:{"--modal-radius":t===void 0?void 0:mn(t),"--modal-size":Ee(n,"modal-size"),"--modal-y-offset":T(r),"--modal-x-offset":T(o)}}),_c=Y((e,t)=>{const n=H("ModalRoot",jP,e),{classNames:r,className:o,style:i,styles:s,unstyled:a,vars:l,yOffset:u,scrollAreaComponent:d,radius:f,fullScreen:p,centered:h,xOffset:x,__staticSelector:w,...S}=n,g=ce({name:w,classes:Bn,props:n,className:o,style:i,classNames:r,styles:s,unstyled:a,vars:l,varsResolver:$P});return c.jsx(xP,{value:{yOffset:u,scrollAreaComponent:d,getStyles:g,fullScreen:p},children:c.jsx(z1,{ref:t,...g("root"),"data-full-screen":p||void 0,"data-centered":h||void 0,"data-offset-scrollbars":d===ci.Autosize||void 0,unstyled:a,...S})})});_c.classes=Bn;_c.displayName="@mantine/core/ModalRoot";const[EP,PP]=Ms();function ew({children:e}){const[t,n]=y.useState([]),[r,o]=y.useState(Mn("modal"));return c.jsx(EP,{value:{stack:t,addModal:(i,s)=>{n(a=>[...new Set([...a,i])]),o(a=>typeof s=="number"&&typeof a=="number"?Math.max(a,s):a)},removeModal:i=>n(s=>s.filter(a=>a!==i)),getZIndex:i=>`calc(${r} + ${t.indexOf(i)} + 1)`,currentId:t[t.length-1],maxZIndex:r},children:e})}ew.displayName="@mantine/core/ModalStack";const RP={},Nc=Y((e,t)=>{const n=H("ModalTitle",RP,e),{classNames:r,className:o,style:i,styles:s,vars:a,...l}=n,u=pi();return c.jsx(F1,{ref:t,...u.getStyles("title",{classNames:r,style:i,styles:s,className:o}),...l})});Nc.classes=Bn;Nc.displayName="@mantine/core/ModalTitle";const _P={closeOnClickOutside:!0,withinPortal:!0,lockScroll:!0,trapFocus:!0,returnFocus:!0,closeOnEscape:!0,keepMounted:!1,zIndex:Mn("modal"),transitionProps:{duration:200,transition:"fade-down"},withOverlay:!0,withCloseButton:!0},kt=Y((e,t)=>{const{title:n,withOverlay:r,overlayProps:o,withCloseButton:i,closeButtonProps:s,children:a,radius:l,opened:u,stackId:d,zIndex:f,...p}=H("Modal",_P,e),h=PP(),x=!!n||i,w=h&&d?{closeOnEscape:h.currentId===d,trapFocus:h.currentId===d,zIndex:h.getZIndex(d)}:{},S=r===!1?!1:d&&h?h.currentId===d:u;return y.useEffect(()=>{h&&d&&(u?h.addModal(d,f||Mn("modal")):h.removeModal(d))},[u,d,f]),c.jsxs(_c,{ref:t,radius:l,opened:u,zIndex:h&&d?h.getZIndex(d):f,...p,...w,children:[r&&c.jsx(Rc,{visible:S,transitionProps:h&&d?{duration:0}:void 0,...o}),c.jsxs(Ec,{radius:l,__hidden:h&&d&&u?d!==h.currentId:!1,children:[x&&c.jsxs(Pc,{children:[n&&c.jsx(Nc,{children:n}),i&&c.jsx($c,{...s})]}),c.jsx(jc,{children:a})]})]})});kt.classes=Bn;kt.displayName="@mantine/core/Modal";kt.Root=_c;kt.Overlay=Rc;kt.Content=Ec;kt.Body=jc;kt.Header=Pc;kt.Title=Nc;kt.CloseButton=$c;kt.Stack=ew;const[NP,Eh]=Ms(),[TP,OP]=Ms();var Tc={root:"m_7cda1cd6","root--default":"m_44da308b","root--contrast":"m_e3a01f8",label:"m_1e0e6180",remove:"m_ae386778",group:"m_1dcfd90b"};const AP={},zP=(e,{gap:t},{size:n})=>({group:{"--pg-gap":t!==void 0?Ee(t):Ee(n,"pg-gap")}}),Ph=Y((e,t)=>{const n=H("PillGroup",AP,e),{classNames:r,className:o,style:i,styles:s,unstyled:a,vars:l,size:u,disabled:d,...f}=n,p=Eh(),h=(p==null?void 0:p.size)||u||void 0,x=ce({name:"PillGroup",classes:Tc,props:n,className:o,style:i,classNames:r,styles:s,unstyled:a,vars:l,varsResolver:zP,stylesCtx:{size:h},rootSelector:"group"});return c.jsx(TP,{value:{size:h,disabled:d},children:c.jsx(X,{ref:t,size:h,...x("group"),...f})})});Ph.classes=Tc;Ph.displayName="@mantine/core/PillGroup";const MP={variant:"default"},LP=(e,{radius:t},{size:n})=>({root:{"--pill-fz":Ee(n,"pill-fz"),"--pill-height":Ee(n,"pill-height"),"--pill-radius":t===void 0?void 0:mn(t)}}),bs=Y((e,t)=>{const n=H("Pill",MP,e),{classNames:r,className:o,style:i,styles:s,unstyled:a,vars:l,variant:u,children:d,withRemoveButton:f,onRemove:p,removeButtonProps:h,radius:x,size:w,disabled:S,mod:g,...m}=n,v=OP(),b=Eh(),C=w||(v==null?void 0:v.size)||void 0,j=(b==null?void 0:b.variant)==="filled"?"contrast":u||"default",$=ce({name:"Pill",classes:Tc,props:n,className:o,style:i,classNames:r,styles:s,unstyled:a,vars:l,varsResolver:LP,stylesCtx:{size:C}});return c.jsxs(X,{component:"span",ref:t,variant:j,size:C,...$("root",{variant:j}),mod:[{"with-remove":f&&!S,disabled:S||(v==null?void 0:v.disabled)},g],...m,children:[c.jsx("span",{...$("label"),children:d}),f&&c.jsx(di,{variant:"transparent",radius:x,tabIndex:-1,"aria-hidden":!0,unstyled:a,...h,...$("remove",{className:h==null?void 0:h.className,style:h==null?void 0:h.style}),onMouseDown:E=>{var R;E.preventDefault(),E.stopPropagation(),(R=h==null?void 0:h.onMouseDown)==null||R.call(h,E)},onClick:E=>{var R;E.stopPropagation(),p==null||p(),(R=h==null?void 0:h.onClick)==null||R.call(h,E)}})]})});bs.classes=Tc;bs.displayName="@mantine/core/Pill";bs.Group=Ph;var tw={field:"m_45c4369d"};const IP={type:"visible"},Rh=Y((e,t)=>{const n=H("PillsInputField",IP,e),{classNames:r,className:o,style:i,styles:s,unstyled:a,vars:l,type:u,disabled:d,id:f,pointer:p,mod:h,...x}=n,w=Eh(),S=Fs(),g=ce({name:"PillsInputField",classes:tw,props:n,className:o,style:i,classNames:r,styles:s,unstyled:a,rootSelector:"field"}),m=d||(w==null?void 0:w.disabled);return c.jsx(X,{component:"input",ref:Ct(t,w==null?void 0:w.fieldRef),"data-type":u,disabled:m,mod:[{disabled:m,pointer:p},h],...g("field"),...x,id:(S==null?void 0:S.inputId)||f,"aria-invalid":w==null?void 0:w.hasError,"aria-describedby":S==null?void 0:S.describedBy,type:"text",onMouseDown:v=>!p&&v.stopPropagation()})});Rh.classes=tw;Rh.displayName="@mantine/core/PillsInputField";const DP={},$l=Y((e,t)=>{const n=H("PillsInput",DP,e),{children:r,onMouseDown:o,onClick:i,size:s,disabled:a,__staticSelector:l,error:u,variant:d,...f}=n,p=y.useRef(null);return c.jsx(NP,{value:{fieldRef:p,size:s,disabled:a,hasError:!!u,variant:d},children:c.jsx(yn,{size:s,error:u,variant:d,component:"div",ref:t,onMouseDown:h=>{var x;h.preventDefault(),o==null||o(h),(x=p.current)==null||x.focus()},onClick:h=>{var w;h.preventDefault();const x=h.currentTarget.closest("fieldset");x!=null&&x.disabled||((w=p.current)==null||w.focus(),i==null||i(h))},...f,multiline:!0,disabled:a,__staticSelector:l||"PillsInput",withAria:!1,children:r})})});$l.displayName="@mantine/core/PillsInput";$l.Field=Rh;function BP({data:e,value:t}){const n=t.map(o=>o.trim().toLowerCase());return e.reduce((o,i)=>(Yo(i)?o.push({group:i.group,items:i.items.filter(s=>n.indexOf(s.value.toLowerCase().trim())===-1)}):n.indexOf(i.value.toLowerCase().trim())===-1&&o.push(i),o),[])}const FP={maxValues:1/0,withCheckIcon:!0,checkIconPosition:"left",hiddenInputValuesDivider:","},_h=Y((e,t)=>{const n=H("MultiSelect",FP,e),{classNames:r,className:o,style:i,styles:s,unstyled:a,vars:l,size:u,value:d,defaultValue:f,onChange:p,onKeyDown:h,variant:x,data:w,dropdownOpened:S,defaultDropdownOpened:g,onDropdownOpen:m,onDropdownClose:v,selectFirstOptionOnChange:b,onOptionSubmit:C,comboboxProps:j,filter:$,limit:E,withScrollArea:R,maxDropdownHeight:_,searchValue:D,defaultSearchValue:I,onSearchChange:z,readOnly:F,disabled:U,onFocus:M,onBlur:V,radius:P,rightSection:O,rightSectionWidth:L,rightSectionPointerEvents:K,rightSectionProps:Q,leftSection:q,leftSectionWidth:te,leftSectionPointerEvents:N,leftSectionProps:B,inputContainer:G,inputWrapperOrder:Ae,withAsterisk:ae,labelProps:Ce,descriptionProps:Jt,errorProps:en,wrapperProps:wr,description:Zr,label:Hn,error:Un,maxValues:tn,searchable:ze,nothingFoundMessage:rt,withCheckIcon:be,checkIconPosition:Fe,hidePickedOptions:Jr,withErrorStyles:eo,name:Xe,form:zt,id:vn,clearable:to,clearButtonProps:no,hiddenInputProps:Me,placeholder:dt,hiddenInputValuesDivider:Ne,required:Gs,mod:Kc,renderOption:Xs,onRemove:le,onClear:ft,scrollAreaProps:vi,chevronColor:Nb,...Qh}=n,qc=si(vn),Zc=H1(w),ro=dh(Zc),pt=Sh({opened:S,defaultOpened:g,onDropdownOpen:m,onDropdownClose:()=>{v==null||v(),pt.resetSelectedOption()}}),{styleProps:Tb,rest:{type:_O,autoComplete:Ob,...Ab}}=dc(Qh),[Qe,xi]=Wo({value:d,defaultValue:f,finalValue:[],onChange:p}),[Qs,zb]=Wo({value:D,defaultValue:I,finalValue:"",onChange:z}),Ys=de=>{zb(de),pt.resetSelectedOption()},Jc=ce({name:"MultiSelect",classes:{},props:n,classNames:r,styles:s,unstyled:a}),{resolvedClassNames:Yh,resolvedStyles:Kh}=uc({props:n,styles:s,classNames:r}),Mb=de=>{h==null||h(de),de.key===" "&&!ze&&(de.preventDefault(),pt.toggleDropdown()),de.key==="Backspace"&&Qs.length===0&&Qe.length>0&&(le==null||le(Qe[Qe.length-1]),xi(Qe.slice(0,Qe.length-1)))},Lb=Qe.map((de,eu)=>{var Jh,em;return c.jsx(bs,{withRemoveButton:!F&&!((Jh=ro[de])!=null&&Jh.disabled),onRemove:()=>{xi(Qe.filter(Db=>de!==Db)),le==null||le(de)},unstyled:a,disabled:U,...Jc("pill"),children:((em=ro[de])==null?void 0:em.label)||de},`${de}-${eu}`)});y.useEffect(()=>{b&&pt.selectFirstOption()},[b,Qs]);const qh=c.jsx(ne.ClearButton,{...no,onClear:()=>{ft==null||ft(),xi([]),Ys("")}}),Ib=BP({data:Zc,value:Qe}),Zh=to&&Qe.length>0&&!U&&!F;return c.jsxs(c.Fragment,{children:[c.jsxs(ne,{store:pt,classNames:Yh,styles:Kh,unstyled:a,size:u,readOnly:F,__staticSelector:"MultiSelect",onOptionSubmit:de=>{C==null||C(de),Ys(""),pt.updateSelectedOptionIndex("selected"),Qe.includes(ro[de].value)?(xi(Qe.filter(eu=>eu!==ro[de].value)),le==null||le(ro[de].value)):Qe.length<tn&&xi([...Qe,ro[de].value])},...j,children:[c.jsx(ne.DropdownTarget,{children:c.jsx($l,{...Tb,__staticSelector:"MultiSelect",classNames:Yh,styles:Kh,unstyled:a,size:u,className:o,style:i,variant:x,disabled:U,radius:P,__defaultRightSection:c.jsx(ne.Chevron,{size:u,error:Un,unstyled:a,color:Nb}),__clearSection:qh,__clearable:Zh,rightSection:O,rightSectionPointerEvents:K||(qh?"all":"none"),rightSectionWidth:L,rightSectionProps:Q,leftSection:q,leftSectionWidth:te,leftSectionPointerEvents:N,leftSectionProps:B,inputContainer:G,inputWrapperOrder:Ae,withAsterisk:ae,labelProps:Ce,descriptionProps:Jt,errorProps:en,wrapperProps:wr,description:Zr,label:Hn,error:Un,withErrorStyles:eo,__stylesApiProps:{...n,rightSectionPointerEvents:K||(Zh?"all":"none"),multiline:!0},pointer:!ze,onClick:()=>ze?pt.openDropdown():pt.toggleDropdown(),"data-expanded":pt.dropdownOpened||void 0,id:qc,required:Gs,mod:Kc,children:c.jsxs(bs.Group,{disabled:U,unstyled:a,...Jc("pillsList"),children:[Lb,c.jsx(ne.EventsTarget,{autoComplete:Ob,children:c.jsx($l.Field,{...Ab,ref:t,id:qc,placeholder:dt,type:!ze&&!dt?"hidden":"visible",...Jc("inputField"),unstyled:a,onFocus:de=>{M==null||M(de),ze&&pt.openDropdown()},onBlur:de=>{V==null||V(de),pt.closeDropdown(),Ys("")},onKeyDown:Mb,value:Qs,onChange:de=>{Ys(de.currentTarget.value),ze&&pt.openDropdown(),b&&pt.selectFirstOption()},disabled:U,readOnly:F||!ze,pointer:!ze})})]})})}),c.jsx(J1,{data:Jr?Ib:Zc,hidden:F||U,filter:$,search:Qs,limit:E,hiddenWhenEmpty:!rt,withScrollArea:R,maxDropdownHeight:_,filterOptions:ze,value:Qe,checkIconPosition:Fe,withCheckIcon:be,nothingFoundMessage:rt,unstyled:a,labelId:Hn?`${qc}-label`:void 0,"aria-label":Hn?void 0:Qh["aria-label"],renderOption:Xs,scrollAreaProps:vi})]}),c.jsx(ne.HiddenInput,{name:Xe,valuesDivider:Ne,value:Qe,form:zt,disabled:U,...Me})]})});_h.classes={...yn.classes,...ne.classes};_h.displayName="@mantine/core/MultiSelect";var nw={root:"m_a513464",icon:"m_a4ceffb",loader:"m_b0920b15",body:"m_a49ed24",title:"m_3feedf16",description:"m_3d733a3a",closeButton:"m_919a4d88"};const VP={withCloseButton:!0},WP=(e,{radius:t,color:n})=>({root:{"--notification-radius":t===void 0?void 0:mn(t),"--notification-color":n?xs(n,e):void 0}}),Nh=Y((e,t)=>{const n=H("Notification",VP,e),{className:r,color:o,radius:i,loading:s,withCloseButton:a,withBorder:l,title:u,icon:d,children:f,onClose:p,closeButtonProps:h,classNames:x,style:w,styles:S,unstyled:g,variant:m,vars:v,mod:b,loaderProps:C,role:j,...$}=n,E=ce({name:"Notification",classes:nw,props:n,className:r,style:w,classNames:x,styles:S,unstyled:g,vars:v,varsResolver:WP});return c.jsxs(X,{...E("root"),mod:[{"data-with-icon":!!d||s,"data-with-border":l},b],ref:t,variant:m,role:j||"alert",...$,children:[d&&!s&&c.jsx("div",{...E("icon"),children:d}),s&&c.jsx(Bs,{size:28,color:o,...C,...E("loader")}),c.jsxs("div",{...E("body"),children:[u&&c.jsx("div",{...E("title"),children:u}),c.jsx(X,{...E("description"),mod:{"data-with-title":!!u},children:f})]}),a&&c.jsx(di,{iconSize:16,color:"gray",...h,unstyled:g,onClick:p,...E("closeButton")})]})});Nh.classes=nw;Nh.displayName="@mantine/core/Notification";const HP={searchable:!1,withCheckIcon:!0,allowDeselect:!0,checkIconPosition:"left"},El=Y((e,t)=>{const n=H("Select",HP,e),{classNames:r,styles:o,unstyled:i,vars:s,dropdownOpened:a,defaultDropdownOpened:l,onDropdownClose:u,onDropdownOpen:d,onFocus:f,onBlur:p,onClick:h,onChange:x,data:w,value:S,defaultValue:g,selectFirstOptionOnChange:m,onOptionSubmit:v,comboboxProps:b,readOnly:C,disabled:j,filter:$,limit:E,withScrollArea:R,maxDropdownHeight:_,size:D,searchable:I,rightSection:z,checkIconPosition:F,withCheckIcon:U,nothingFoundMessage:M,name:V,form:P,searchValue:O,defaultSearchValue:L,onSearchChange:K,allowDeselect:Q,error:q,rightSectionPointerEvents:te,id:N,clearable:B,clearButtonProps:G,hiddenInputProps:Ae,renderOption:ae,onClear:Ce,autoComplete:Jt,scrollAreaProps:en,__defaultRightSection:wr,__clearSection:Zr,__clearable:Hn,chevronColor:Un,...tn}=n,ze=y.useMemo(()=>H1(w),[w]),rt=y.useMemo(()=>dh(ze),[ze]),be=si(N),[Fe,Jr,eo]=Wo({value:S,defaultValue:g,finalValue:null,onChange:x}),Xe=typeof Fe=="string"?rt[Fe]:void 0,zt=Bk(Xe),[vn,to,no]=Wo({value:O,defaultValue:L,finalValue:Xe?Xe.label:"",onChange:K}),Me=Sh({opened:a,defaultOpened:l,onDropdownOpen:()=>{d==null||d(),Me.updateSelectedOptionIndex("active",{scrollIntoView:!0})},onDropdownClose:()=>{u==null||u(),Me.resetSelectedOption()}}),dt=le=>{to(le),Me.resetSelectedOption()},{resolvedClassNames:Ne,resolvedStyles:Gs}=uc({props:n,styles:o,classNames:r});y.useEffect(()=>{m&&Me.selectFirstOption()},[m,vn]),y.useEffect(()=>{S===null&&dt(""),typeof S=="string"&&Xe&&((zt==null?void 0:zt.value)!==Xe.value||(zt==null?void 0:zt.label)!==Xe.label)&&dt(Xe.label)},[S,Xe]),y.useEffect(()=>{var le;!eo&&!no&&dt(typeof Fe=="string"&&((le=rt[Fe])==null?void 0:le.label)||"")},[w,Fe]);const Kc=c.jsx(ne.ClearButton,{...G,onClear:()=>{Jr(null,null),dt(""),Ce==null||Ce()}}),Xs=B&&!!Fe&&!j&&!C;return c.jsxs(c.Fragment,{children:[c.jsxs(ne,{store:Me,__staticSelector:"Select",classNames:Ne,styles:Gs,unstyled:i,readOnly:C,onOptionSubmit:le=>{v==null||v(le);const ft=Q&&rt[le].value===Fe?null:rt[le],vi=ft?ft.value:null;vi!==Fe&&Jr(vi,ft),!eo&&dt(typeof vi=="string"&&(ft==null?void 0:ft.label)||""),Me.closeDropdown()},size:D,...b,children:[c.jsx(ne.Target,{targetType:I?"input":"button",autoComplete:Jt,children:c.jsx(yn,{id:be,ref:t,__defaultRightSection:c.jsx(ne.Chevron,{size:D,error:q,unstyled:i,color:Un}),__clearSection:Kc,__clearable:Xs,rightSection:z,rightSectionPointerEvents:te||(Xs?"all":"none"),...tn,size:D,__staticSelector:"Select",disabled:j,readOnly:C||!I,value:vn,onChange:le=>{dt(le.currentTarget.value),Me.openDropdown(),m&&Me.selectFirstOption()},onFocus:le=>{I&&Me.openDropdown(),f==null||f(le)},onBlur:le=>{var ft;I&&Me.closeDropdown(),dt(Fe!=null&&((ft=rt[Fe])==null?void 0:ft.label)||""),p==null||p(le)},onClick:le=>{I?Me.openDropdown():Me.toggleDropdown(),h==null||h(le)},classNames:Ne,styles:Gs,unstyled:i,pointer:!I,error:q})}),c.jsx(J1,{data:ze,hidden:C||j,filter:$,search:vn,limit:E,hiddenWhenEmpty:!M,withScrollArea:R,maxDropdownHeight:_,filterOptions:I&&(Xe==null?void 0:Xe.label)!==vn,value:Fe,checkIconPosition:F,withCheckIcon:U,nothingFoundMessage:M,unstyled:i,labelId:tn.label?`${be}-label`:void 0,"aria-label":tn.label?void 0:tn["aria-label"],renderOption:ae,scrollAreaProps:en})]}),c.jsx(ne.HiddenInput,{value:Fe,name:V,form:P,disabled:j,...Ae})]})});El.classes={...yn.classes,...ne.classes};El.displayName="@mantine/core/Select";const UP={},Cn=Y((e,t)=>{const n=H("TextInput",UP,e);return c.jsx(yn,{component:"input",ref:t,...n,__staticSelector:"TextInput"})});Cn.classes=yn.classes;Cn.displayName="@mantine/core/TextInput";const Th=y.createContext(null);Th.displayName="@mantine/modals/ModalsContext";function GP(){const e=y.useContext(Th);if(!e)throw new Error("[@mantine/modals] useModals hook was called outside of context, wrap your app with ModalsProvider component");return e}function XP({id:e,cancelProps:t,confirmProps:n,labels:r={cancel:"",confirm:""},closeOnConfirm:o=!0,closeOnCancel:i=!0,groupProps:s,onCancel:a,onConfirm:l,children:u}){const{cancel:d,confirm:f}=r,p=GP(),h=w=>{typeof(t==null?void 0:t.onClick)=="function"&&(t==null||t.onClick(w)),typeof a=="function"&&a(),i&&p.closeModal(e)},x=w=>{typeof(n==null?void 0:n.onClick)=="function"&&(n==null||n.onClick(w)),typeof l=="function"&&l(),o&&p.closeModal(e)};return c.jsxs(c.Fragment,{children:[u&&c.jsx(X,{mb:"md",children:u}),c.jsxs(Xo,{mt:u?0:"md",justify:"flex-end",...s,children:[c.jsx(hn,{variant:"default",...t,onClick:h,children:(t==null?void 0:t.children)||d}),c.jsx(hn,{...n,onClick:x,children:(n==null?void 0:n.children)||f})]})]})}const[QP,rw]=Vk("mantine-modals");rw("closeModal");rw("closeAllModals");function ty(e,t){var n,r,o,i;t&&e.type==="confirm"&&((r=(n=e.props).onCancel)==null||r.call(n)),(i=(o=e.props).onClose)==null||i.call(o)}function YP(e,t){var n;switch(t.type){case"OPEN":return{current:t.modal,modals:[...e.modals,t.modal]};case"CLOSE":{const r=e.modals.find(i=>i.id===t.modalId);if(!r)return e;ty(r,t.canceled);const o=e.modals.filter(i=>i.id!==t.modalId);return{current:o[o.length-1]||e.current,modals:o}}case"CLOSE_ALL":return e.modals.length?(e.modals.concat().reverse().forEach(r=>{ty(r,t.canceled)}),{current:e.current,modals:[]}):e;case"UPDATE":{const{modalId:r,newProps:o}=t,i=e.modals.map(a=>a.id!==r?a:a.type==="content"||a.type==="confirm"?{...a,props:{...a.props,...o}}:a.type==="context"?{...a,props:{...a.props,...o,innerProps:{...a.props.innerProps,...o.innerProps}}}:a),s=((n=e.current)==null?void 0:n.id)===r&&i.find(a=>a.id===r)||e.current;return{...e,modals:i,current:s}}default:return e}}function KP(e){if(!e)return{confirmProps:{},modalProps:{}};const{id:t,children:n,onCancel:r,onConfirm:o,closeOnConfirm:i,closeOnCancel:s,cancelProps:a,confirmProps:l,groupProps:u,labels:d,...f}=e;return{confirmProps:{id:t,children:n,onCancel:r,onConfirm:o,closeOnConfirm:i,closeOnCancel:s,cancelProps:a,confirmProps:l,groupProps:u,labels:d},modalProps:{id:t,...f}}}function qP({children:e,modalProps:t,labels:n,modals:r}){const[o,i]=y.useReducer(YP,{modals:[],current:null}),s=y.useRef(o);s.current=o;const a=y.useCallback(m=>{i({type:"CLOSE_ALL",canceled:m})},[s,i]),l=y.useCallback(({modalId:m,...v})=>{const b=m||Zi();return i({type:"OPEN",modal:{id:b,type:"content",props:v}}),b},[i]),u=y.useCallback(({modalId:m,...v})=>{const b=m||Zi();return i({type:"OPEN",modal:{id:b,type:"confirm",props:v}}),b},[i]),d=y.useCallback((m,{modalId:v,...b})=>{const C=v||Zi();return i({type:"OPEN",modal:{id:C,type:"context",props:b,ctx:m}}),C},[i]),f=y.useCallback((m,v)=>{i({type:"CLOSE",modalId:m,canceled:v})},[s,i]),p=y.useCallback(({modalId:m,...v})=>{i({type:"UPDATE",modalId:m,newProps:v})},[i]),h=y.useCallback(({modalId:m,...v})=>{i({type:"UPDATE",modalId:m,newProps:v})},[i]);QP({openModal:l,openConfirmModal:u,openContextModal:({modal:m,...v})=>d(m,v),closeModal:f,closeContextModal:f,closeAllModals:a,updateModal:p,updateContextModal:h});const x={modalProps:t||{},modals:o.modals,openModal:l,openConfirmModal:u,openContextModal:d,closeModal:f,closeContextModal:f,closeAll:a,updateModal:p,updateContextModal:h},w=()=>{const m=s.current.current;switch(m==null?void 0:m.type){case"context":{const{innerProps:v,...b}=m.props,C=r[m.ctx];return{modalProps:b,content:c.jsx(C,{innerProps:v,context:x,id:m.id})}}case"confirm":{const{modalProps:v,confirmProps:b}=KP(m.props);return{modalProps:v,content:c.jsx(XP,{...b,id:m.id,labels:m.props.labels||n})}}case"content":{const{children:v,...b}=m.props;return{modalProps:b,content:v}}default:return{modalProps:{},content:null}}},{modalProps:S,content:g}=w();return c.jsxs(Th.Provider,{value:x,children:[c.jsx(kt,{zIndex:Mn("modal")+1,...t,...S,opened:o.modals.length>0,onClose:()=>{var m;return f((m=o.current)==null?void 0:m.id)},children:g}),e]})}function ZP(e){let t=e,n=!1;const r=new Set;return{getState(){return t},updateState(o){t=typeof o=="function"?o(t):o},setState(o){this.updateState(o),r.forEach(i=>i(t))},initialize(o){n||(t=o,n=!0)},subscribe(o){return r.add(o),()=>r.delete(o)}}}function JP(e){return y.useSyncExternalStore(e.subscribe,()=>e.getState(),()=>e.getState())}function e3(e,t,n){const r=[],o=[],i={};for(const s of e){const a=s.position||t;i[a]=i[a]||0,i[a]+=1,i[a]<=n?o.push(s):r.push(s)}return{notifications:o,queue:r}}const t3=()=>ZP({notifications:[],queue:[],defaultPosition:"bottom-right",limit:5}),qr=t3(),n3=(e=qr)=>JP(e);function hi(e,t){const n=e.getState(),r=t([...n.notifications,...n.queue]),o=e3(r,n.defaultPosition,n.limit);e.setState({notifications:o.notifications,queue:o.queue,limit:n.limit,defaultPosition:n.defaultPosition})}function r3(e,t=qr){const n=e.id||Zi();return hi(t,r=>e.id&&r.some(o=>o.id===e.id)?r:[...r,{...e,id:n}]),n}function ow(e,t=qr){return hi(t,n=>n.filter(r=>{var o;return r.id===e?((o=r.onClose)==null||o.call(r,r),!1):!0})),e}function o3(e,t=qr){return hi(t,n=>n.map(r=>r.id===e.id?{...r,...e}:r)),e.id}function i3(e=qr){hi(e,()=>[])}function s3(e=qr){hi(e,t=>t.slice(0,e.getState().limit))}const we={show:r3,hide:ow,update:o3,clean:i3,cleanQueue:s3,updateState:hi};function bf(e,t){return bf=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(n,r){return n.__proto__=r,n},bf(e,t)}function iw(e,t){e.prototype=Object.create(t.prototype),e.prototype.constructor=e,bf(e,t)}const ny={disabled:!1},Pl=oe.createContext(null);var a3=function(t){return t.scrollTop},Ii="unmounted",kr="exited",jr="entering",po="entered",Sf="exiting",Fn=function(e){iw(t,e);function t(r,o){var i;i=e.call(this,r,o)||this;var s=o,a=s&&!s.isMounting?r.enter:r.appear,l;return i.appearStatus=null,r.in?a?(l=kr,i.appearStatus=jr):l=po:r.unmountOnExit||r.mountOnEnter?l=Ii:l=kr,i.state={status:l},i.nextCallback=null,i}t.getDerivedStateFromProps=function(o,i){var s=o.in;return s&&i.status===Ii?{status:kr}:null};var n=t.prototype;return n.componentDidMount=function(){this.updateStatus(!0,this.appearStatus)},n.componentDidUpdate=function(o){var i=null;if(o!==this.props){var s=this.state.status;this.props.in?s!==jr&&s!==po&&(i=jr):(s===jr||s===po)&&(i=Sf)}this.updateStatus(!1,i)},n.componentWillUnmount=function(){this.cancelNextCallback()},n.getTimeouts=function(){var o=this.props.timeout,i,s,a;return i=s=a=o,o!=null&&typeof o!="number"&&(i=o.exit,s=o.enter,a=o.appear!==void 0?o.appear:s),{exit:i,enter:s,appear:a}},n.updateStatus=function(o,i){if(o===void 0&&(o=!1),i!==null)if(this.cancelNextCallback(),i===jr){if(this.props.unmountOnExit||this.props.mountOnEnter){var s=this.props.nodeRef?this.props.nodeRef.current:Li.findDOMNode(this);s&&a3(s)}this.performEnter(o)}else this.performExit();else this.props.unmountOnExit&&this.state.status===kr&&this.setState({status:Ii})},n.performEnter=function(o){var i=this,s=this.props.enter,a=this.context?this.context.isMounting:o,l=this.props.nodeRef?[a]:[Li.findDOMNode(this),a],u=l[0],d=l[1],f=this.getTimeouts(),p=a?f.appear:f.enter;if(!o&&!s||ny.disabled){this.safeSetState({status:po},function(){i.props.onEntered(u)});return}this.props.onEnter(u,d),this.safeSetState({status:jr},function(){i.props.onEntering(u,d),i.onTransitionEnd(p,function(){i.safeSetState({status:po},function(){i.props.onEntered(u,d)})})})},n.performExit=function(){var o=this,i=this.props.exit,s=this.getTimeouts(),a=this.props.nodeRef?void 0:Li.findDOMNode(this);if(!i||ny.disabled){this.safeSetState({status:kr},function(){o.props.onExited(a)});return}this.props.onExit(a),this.safeSetState({status:Sf},function(){o.props.onExiting(a),o.onTransitionEnd(s.exit,function(){o.safeSetState({status:kr},function(){o.props.onExited(a)})})})},n.cancelNextCallback=function(){this.nextCallback!==null&&(this.nextCallback.cancel(),this.nextCallback=null)},n.safeSetState=function(o,i){i=this.setNextCallback(i),this.setState(o,i)},n.setNextCallback=function(o){var i=this,s=!0;return this.nextCallback=function(a){s&&(s=!1,i.nextCallback=null,o(a))},this.nextCallback.cancel=function(){s=!1},this.nextCallback},n.onTransitionEnd=function(o,i){this.setNextCallback(i);var s=this.props.nodeRef?this.props.nodeRef.current:Li.findDOMNode(this),a=o==null&&!this.props.addEndListener;if(!s||a){setTimeout(this.nextCallback,0);return}if(this.props.addEndListener){var l=this.props.nodeRef?[this.nextCallback]:[s,this.nextCallback],u=l[0],d=l[1];this.props.addEndListener(u,d)}o!=null&&setTimeout(this.nextCallback,o)},n.render=function(){var o=this.state.status;if(o===Ii)return null;var i=this.props,s=i.children;i.in,i.mountOnEnter,i.unmountOnExit,i.appear,i.enter,i.exit,i.timeout,i.addEndListener,i.onEnter,i.onEntering,i.onEntered,i.onExit,i.onExiting,i.onExited,i.nodeRef;var a=jh(i,["children","in","mountOnEnter","unmountOnExit","appear","enter","exit","timeout","addEndListener","onEnter","onEntering","onEntered","onExit","onExiting","onExited","nodeRef"]);return oe.createElement(Pl.Provider,{value:null},typeof s=="function"?s(o,a):oe.cloneElement(oe.Children.only(s),a))},t}(oe.Component);Fn.contextType=Pl;Fn.propTypes={};function uo(){}Fn.defaultProps={in:!1,mountOnEnter:!1,unmountOnExit:!1,appear:!1,enter:!0,exit:!0,onEnter:uo,onEntering:uo,onEntered:uo,onExit:uo,onExiting:uo,onExited:uo};Fn.UNMOUNTED=Ii;Fn.EXITED=kr;Fn.ENTERING=jr;Fn.ENTERED=po;Fn.EXITING=Sf;function l3(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function Oh(e,t){var n=function(i){return t&&y.isValidElement(i)?t(i):i},r=Object.create(null);return e&&y.Children.map(e,function(o){return o}).forEach(function(o){r[o.key]=n(o)}),r}function c3(e,t){e=e||{},t=t||{};function n(d){return d in t?t[d]:e[d]}var r=Object.create(null),o=[];for(var i in e)i in t?o.length&&(r[i]=o,o=[]):o.push(i);var s,a={};for(var l in t){if(r[l])for(s=0;s<r[l].length;s++){var u=r[l][s];a[r[l][s]]=n(u)}a[l]=n(l)}for(s=0;s<o.length;s++)a[o[s]]=n(o[s]);return a}function Nr(e,t,n){return n[t]!=null?n[t]:e.props[t]}function u3(e,t){return Oh(e.children,function(n){return y.cloneElement(n,{onExited:t.bind(null,n),in:!0,appear:Nr(n,"appear",e),enter:Nr(n,"enter",e),exit:Nr(n,"exit",e)})})}function d3(e,t,n){var r=Oh(e.children),o=c3(t,r);return Object.keys(o).forEach(function(i){var s=o[i];if(y.isValidElement(s)){var a=i in t,l=i in r,u=t[i],d=y.isValidElement(u)&&!u.props.in;l&&(!a||d)?o[i]=y.cloneElement(s,{onExited:n.bind(null,s),in:!0,exit:Nr(s,"exit",e),enter:Nr(s,"enter",e)}):!l&&a&&!d?o[i]=y.cloneElement(s,{in:!1}):l&&a&&y.isValidElement(u)&&(o[i]=y.cloneElement(s,{onExited:n.bind(null,s),in:u.props.in,exit:Nr(s,"exit",e),enter:Nr(s,"enter",e)}))}}),o}var f3=Object.values||function(e){return Object.keys(e).map(function(t){return e[t]})},p3={component:"div",childFactory:function(t){return t}},Kn=function(e){iw(t,e);function t(r,o){var i;i=e.call(this,r,o)||this;var s=i.handleExited.bind(l3(i));return i.state={contextValue:{isMounting:!0},handleExited:s,firstRender:!0},i}var n=t.prototype;return n.componentDidMount=function(){this.mounted=!0,this.setState({contextValue:{isMounting:!1}})},n.componentWillUnmount=function(){this.mounted=!1},t.getDerivedStateFromProps=function(o,i){var s=i.children,a=i.handleExited,l=i.firstRender;return{children:l?u3(o,a):d3(o,s,a),firstRender:!1}},n.handleExited=function(o,i){var s=Oh(this.props.children);o.key in s||(o.props.onExited&&o.props.onExited(i),this.mounted&&this.setState(function(a){var l=jl({},a.children);return delete l[o.key],{children:l}}))},n.render=function(){var o=this.props,i=o.component,s=o.childFactory,a=jh(o,["component","childFactory"]),l=this.state.contextValue,u=f3(this.state.children).map(s);return delete a.appear,delete a.enter,delete a.exit,i===null?oe.createElement(Pl.Provider,{value:l},u):oe.createElement(Pl.Provider,{value:l},oe.createElement(i,a,u))},t}(oe.Component);Kn.propTypes={};Kn.defaultProps=p3;const sw=["bottom-center","bottom-left","bottom-right","top-center","top-left","top-right"];function h3(e,t){return e.reduce((n,r)=>(n[r.position||t].push(r),n),sw.reduce((n,r)=>(n[r]=[],n),{}))}const ry={left:"translateX(-100%)",right:"translateX(100%)","top-center":"translateY(-100%)","bottom-center":"translateY(100%)"},m3={left:"translateX(0)",right:"translateX(0)","top-center":"translateY(0)","bottom-center":"translateY(0)"};function g3({state:e,maxHeight:t,position:n,transitionDuration:r}){const[o,i]=n.split("-"),s=i==="center"?`${o}-center`:i,a={opacity:0,maxHeight:t,transform:ry[s],transitionDuration:`${r}ms, ${r}ms, ${r}ms`,transitionTimingFunction:"cubic-bezier(.51,.3,0,1.21), cubic-bezier(.51,.3,0,1.21), linear",transitionProperty:"opacity, transform, max-height"},l={opacity:1,transform:m3[s]},u={opacity:0,maxHeight:0,transform:ry[s]};return{...a,...{entering:l,entered:l,exiting:u,exited:u}[e]}}function y3(e,t){return typeof t=="number"?t:t===!1||e===!1?!1:e}const aw=y.forwardRef(({data:e,onHide:t,autoClose:n,...r},o)=>{const{autoClose:i,message:s,...a}=e,l=y3(n,e.autoClose),u=y.useRef(-1),d=()=>window.clearTimeout(u.current),f=()=>{t(e.id),d()},p=()=>{typeof l=="number"&&(u.current=window.setTimeout(f,l))};return y.useEffect(()=>{var h;(h=e.onOpen)==null||h.call(e,e)},[]),y.useEffect(()=>(p(),d),[l]),c.jsx(Nh,{...r,...a,onClose:f,ref:o,onMouseEnter:d,onMouseLeave:p,children:s})});aw.displayName="@mantine/notifications/NotificationContainer";var lw={root:"m_b37d9ac7",notification:"m_5ed0edd0"};const v3=Fn,x3={position:"bottom-right",autoClose:4e3,transitionDuration:250,containerWidth:440,notificationMaxHeight:200,limit:5,zIndex:Mn("overlay"),store:qr,withinPortal:!0},w3=(e,{zIndex:t,containerWidth:n})=>({root:{"--notifications-z-index":t==null?void 0:t.toString(),"--notifications-container-width":T(n)}}),Vn=Y((e,t)=>{const n=H("Notifications",x3,e),{classNames:r,className:o,style:i,styles:s,unstyled:a,vars:l,position:u,autoClose:d,transitionDuration:f,containerWidth:p,notificationMaxHeight:h,limit:x,zIndex:w,store:S,portalProps:g,withinPortal:m,...v}=n,b=Ln(),C=n3(S),j=zk(),$=Wp(),E=y.useRef({}),R=y.useRef(0),D=(b.respectReducedMotion?$:!1)?1:f,I=ce({name:"Notifications",classes:lw,props:n,className:o,style:i,classNames:r,styles:s,unstyled:a,vars:l,varsResolver:w3});y.useEffect(()=>{S==null||S.updateState(U=>({...U,limit:x||5,defaultPosition:u}))},[x,u]),Wr(()=>{C.notifications.length>R.current&&setTimeout(()=>j(),0),R.current=C.notifications.length},[C.notifications]);const z=h3(C.notifications,u),F=sw.reduce((U,M)=>(U[M]=z[M].map(({style:V,...P})=>c.jsx(v3,{timeout:D,onEnter:()=>E.current[P.id].offsetHeight,nodeRef:{current:E.current[P.id]},children:O=>c.jsx(aw,{ref:L=>{E.current[P.id]=L},data:P,onHide:L=>ow(L,S),autoClose:d,...I("notification",{style:{...g3({state:O,position:M,transitionDuration:D,maxHeight:h}),...V}})})},P.id)),U),{});return c.jsxs(Ds,{withinPortal:m,...g,children:[c.jsx(X,{...I("root"),"data-position":"top-center",ref:t,...v,children:c.jsx(Kn,{children:F["top-center"]})}),c.jsx(X,{...I("root"),"data-position":"top-left",...v,children:c.jsx(Kn,{children:F["top-left"]})}),c.jsx(X,{...I("root",{className:xl.classNames.fullWidth}),"data-position":"top-right",...v,children:c.jsx(Kn,{children:F["top-right"]})}),c.jsx(X,{...I("root",{className:xl.classNames.fullWidth}),"data-position":"bottom-right",...v,children:c.jsx(Kn,{children:F["bottom-right"]})}),c.jsx(X,{...I("root"),"data-position":"bottom-left",...v,children:c.jsx(Kn,{children:F["bottom-left"]})}),c.jsx(X,{...I("root"),"data-position":"bottom-center",...v,children:c.jsx(Kn,{children:F["bottom-center"]})})]})});Vn.classes=lw;Vn.displayName="@mantine/notifications/Notifications";Vn.show=we.show;Vn.hide=we.hide;Vn.update=we.update;Vn.clean=we.clean;Vn.cleanQueue=we.cleanQueue;Vn.updateState=we.updateState;var pe="-ms-",Ji="-moz-",ie="-webkit-",cw="comm",Oc="rule",Ah="decl",b3="@import",S3="@namespace",uw="@keyframes",C3="@layer",dw=Math.abs,zh=String.fromCharCode,Cf=Object.assign;function k3(e,t){return Re(e,0)^45?(((t<<2^Re(e,0))<<2^Re(e,1))<<2^Re(e,2))<<2^Re(e,3):0}function fw(e){return e.trim()}function wn(e,t){return(e=t.exec(e))?e[0]:e}function Z(e,t,n){return e.replace(t,n)}function Va(e,t,n){return e.indexOf(t,n)}function Re(e,t){return e.charCodeAt(t)|0}function Ur(e,t,n){return e.slice(t,n)}function Dt(e){return e.length}function pw(e){return e.length}function Di(e,t){return t.push(e),e}function j3(e,t){return e.map(t).join("")}function oy(e,t){return e.filter(function(n){return!wn(n,t)})}var Ac=1,Ko=1,hw=0,Nt=0,ke=0,mi="";function zc(e,t,n,r,o,i,s,a){return{value:e,root:t,parent:n,type:r,props:o,children:i,line:Ac,column:Ko,length:s,return:"",siblings:a}}function Xn(e,t){return Cf(zc("",null,null,"",null,null,0,e.siblings),e,{length:-e.length},t)}function fo(e){for(;e.root;)e=Xn(e.root,{children:[e]});Di(e,e.siblings)}function $3(){return ke}function E3(){return ke=Nt>0?Re(mi,--Nt):0,Ko--,ke===10&&(Ko=1,Ac--),ke}function Gt(){return ke=Nt<hw?Re(mi,Nt++):0,Ko++,ke===10&&(Ko=1,Ac++),ke}function tr(){return Re(mi,Nt)}function Wa(){return Nt}function Mc(e,t){return Ur(mi,e,t)}function Ss(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function P3(e){return Ac=Ko=1,hw=Dt(mi=e),Nt=0,[]}function R3(e){return mi="",e}function Hu(e){return fw(Mc(Nt-1,kf(e===91?e+2:e===40?e+1:e)))}function _3(e){for(;(ke=tr())&&ke<33;)Gt();return Ss(e)>2||Ss(ke)>3?"":" "}function N3(e,t){for(;--t&&Gt()&&!(ke<48||ke>102||ke>57&&ke<65||ke>70&&ke<97););return Mc(e,Wa()+(t<6&&tr()==32&&Gt()==32))}function kf(e){for(;Gt();)switch(ke){case e:return Nt;case 34:case 39:e!==34&&e!==39&&kf(ke);break;case 40:e===41&&kf(e);break;case 92:Gt();break}return Nt}function T3(e,t){for(;Gt()&&e+ke!==57;)if(e+ke===84&&tr()===47)break;return"/*"+Mc(t,Nt-1)+"*"+zh(e===47?e:Gt())}function O3(e){for(;!Ss(tr());)Gt();return Mc(e,Nt)}function A3(e){return R3(Ha("",null,null,null,[""],e=P3(e),0,[0],e))}function Ha(e,t,n,r,o,i,s,a,l){for(var u=0,d=0,f=s,p=0,h=0,x=0,w=1,S=1,g=1,m=0,v="",b=o,C=i,j=r,$=v;S;)switch(x=m,m=Gt()){case 40:if(x!=108&&Re($,f-1)==58){Va($+=Z(Hu(m),"&","&\f"),"&\f",dw(u?a[u-1]:0))!=-1&&(g=-1);break}case 34:case 39:case 91:$+=Hu(m);break;case 9:case 10:case 13:case 32:$+=_3(x);break;case 92:$+=N3(Wa()-1,7);continue;case 47:switch(tr()){case 42:case 47:Di(z3(T3(Gt(),Wa()),t,n,l),l),(Ss(x||1)==5||Ss(tr()||1)==5)&&Dt($)&&Ur($,-1,void 0)!==" "&&($+=" ");break;default:$+="/"}break;case 123*w:a[u++]=Dt($)*g;case 125*w:case 59:case 0:switch(m){case 0:case 125:S=0;case 59+d:g==-1&&($=Z($,/\f/g,"")),h>0&&(Dt($)-f||w===0&&x===47)&&Di(h>32?sy($+";",r,n,f-1,l):sy(Z($," ","")+";",r,n,f-2,l),l);break;case 59:$+=";";default:if(Di(j=iy($,t,n,u,d,o,a,v,b=[],C=[],f,i),i),m===123)if(d===0)Ha($,t,j,j,b,i,f,a,C);else{switch(p){case 99:if(Re($,3)===110)break;case 108:if(Re($,2)===97)break;default:d=0;case 100:case 109:case 115:}d?Ha(e,j,j,r&&Di(iy(e,j,j,0,0,o,a,v,o,b=[],f,C),C),o,C,f,a,r?b:C):Ha($,j,j,j,[""],C,0,a,C)}}u=d=h=0,w=g=1,v=$="",f=s;break;case 58:f=1+Dt($),h=x;default:if(w<1){if(m==123)--w;else if(m==125&&w++==0&&E3()==125)continue}switch($+=zh(m),m*w){case 38:g=d>0?1:($+="\f",-1);break;case 44:a[u++]=(Dt($)-1)*g,g=1;break;case 64:tr()===45&&($+=Hu(Gt())),p=tr(),d=f=Dt(v=$+=O3(Wa())),m++;break;case 45:x===45&&Dt($)==2&&(w=0)}}return i}function iy(e,t,n,r,o,i,s,a,l,u,d,f){for(var p=o-1,h=o===0?i:[""],x=pw(h),w=0,S=0,g=0;w<r;++w)for(var m=0,v=Ur(e,p+1,p=dw(S=s[w])),b=e;m<x;++m)(b=fw(S>0?h[m]+" "+v:Z(v,/&\f/g,h[m])))&&(l[g++]=b);return zc(e,t,n,o===0?Oc:a,l,u,d,f)}function z3(e,t,n,r){return zc(e,t,n,cw,zh($3()),Ur(e,2,-2),0,r)}function sy(e,t,n,r,o){return zc(e,t,n,Ah,Ur(e,0,r),Ur(e,r+1,-1),r,o)}function mw(e,t,n){switch(k3(e,t)){case 5103:return ie+"print-"+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return ie+e+e;case 4855:return ie+e.replace("add","source-over").replace("substract","source-out").replace("intersect","source-in").replace("exclude","xor")+e;case 4789:return Ji+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return ie+e+Ji+e+pe+e+e;case 5936:switch(Re(e,t+11)){case 114:return ie+e+pe+Z(e,/[svh]\w+-[tblr]{2}/,"tb")+e;case 108:return ie+e+pe+Z(e,/[svh]\w+-[tblr]{2}/,"tb-rl")+e;case 45:return ie+e+pe+Z(e,/[svh]\w+-[tblr]{2}/,"lr")+e}case 6828:case 4268:case 2903:return ie+e+pe+e+e;case 6165:return ie+e+pe+"flex-"+e+e;case 5187:return ie+e+Z(e,/(\w+).+(:[^]+)/,ie+"box-$1$2"+pe+"flex-$1$2")+e;case 5443:return ie+e+pe+"flex-item-"+Z(e,/flex-|-self/g,"")+(wn(e,/flex-|baseline/)?"":pe+"grid-row-"+Z(e,/flex-|-self/g,""))+e;case 4675:return ie+e+pe+"flex-line-pack"+Z(e,/align-content|flex-|-self/g,"")+e;case 5548:return ie+e+pe+Z(e,"shrink","negative")+e;case 5292:return ie+e+pe+Z(e,"basis","preferred-size")+e;case 6060:return ie+"box-"+Z(e,"-grow","")+ie+e+pe+Z(e,"grow","positive")+e;case 4554:return ie+Z(e,/([^-])(transform)/g,"$1"+ie+"$2")+e;case 6187:return Z(Z(Z(e,/(zoom-|grab)/,ie+"$1"),/(image-set)/,ie+"$1"),e,"")+e;case 5495:case 3959:return Z(e,/(image-set\([^]*)/,ie+"$1$`$1");case 4968:return Z(Z(e,/(.+:)(flex-)?(.*)/,ie+"box-pack:$3"+pe+"flex-pack:$3"),/space-between/,"justify")+ie+e+e;case 4200:if(!wn(e,/flex-|baseline/))return pe+"grid-column-align"+Ur(e,t)+e;break;case 2592:case 3360:return pe+Z(e,"template-","")+e;case 4384:case 3616:return n&&n.some(function(r,o){return t=o,wn(r.props,/grid-\w+-end/)})?~Va(e+(n=n[t].value),"span",0)?e:pe+Z(e,"-start","")+e+pe+"grid-row-span:"+(~Va(n,"span",0)?wn(n,/\d+/):+wn(n,/\d+/)-+wn(e,/\d+/))+";":pe+Z(e,"-start","")+e;case 4896:case 4128:return n&&n.some(function(r){return wn(r.props,/grid-\w+-start/)})?e:pe+Z(Z(e,"-end","-span"),"span ","")+e;case 4095:case 3583:case 4068:case 2532:return Z(e,/(.+)-inline(.+)/,ie+"$1$2")+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(Dt(e)-1-t>6)switch(Re(e,t+1)){case 109:if(Re(e,t+4)!==45)break;case 102:return Z(e,/(.+:)(.+)-([^]+)/,"$1"+ie+"$2-$3$1"+Ji+(Re(e,t+3)==108?"$3":"$2-$3"))+e;case 115:return~Va(e,"stretch",0)?mw(Z(e,"stretch","fill-available"),t,n)+e:e}break;case 5152:case 5920:return Z(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(r,o,i,s,a,l,u){return pe+o+":"+i+u+(s?pe+o+"-span:"+(a?l:+l-+i)+u:"")+e});case 4949:if(Re(e,t+6)===121)return Z(e,":",":"+ie)+e;break;case 6444:switch(Re(e,Re(e,14)===45?18:11)){case 120:return Z(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+ie+(Re(e,14)===45?"inline-":"")+"box$3$1"+ie+"$2$3$1"+pe+"$2box$3")+e;case 100:return Z(e,":",":"+pe)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return Z(e,"scroll-","scroll-snap-")+e}return e}function Rl(e,t){for(var n="",r=0;r<e.length;r++)n+=t(e[r],r,e,t)||"";return n}function M3(e,t,n,r){switch(e.type){case C3:if(e.children.length)break;case b3:case S3:case Ah:return e.return=e.return||e.value;case cw:return"";case uw:return e.return=e.value+"{"+Rl(e.children,r)+"}";case Oc:if(!Dt(e.value=e.props.join(",")))return""}return Dt(n=Rl(e.children,r))?e.return=e.value+"{"+n+"}":""}function L3(e){var t=pw(e);return function(n,r,o,i){for(var s="",a=0;a<t;a++)s+=e[a](n,r,o,i)||"";return s}}function I3(e){return function(t){t.root||(t=t.return)&&e(t)}}function D3(e,t,n,r){if(e.length>-1&&!e.return)switch(e.type){case Ah:e.return=mw(e.value,e.length,n);return;case uw:return Rl([Xn(e,{value:Z(e.value,"@","@"+ie)})],r);case Oc:if(e.length)return j3(n=e.props,function(o){switch(wn(o,r=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":fo(Xn(e,{props:[Z(o,/:(read-\w+)/,":"+Ji+"$1")]})),fo(Xn(e,{props:[o]})),Cf(e,{props:oy(n,r)});break;case"::placeholder":fo(Xn(e,{props:[Z(o,/:(plac\w+)/,":"+ie+"input-$1")]})),fo(Xn(e,{props:[Z(o,/:(plac\w+)/,":"+Ji+"$1")]})),fo(Xn(e,{props:[Z(o,/:(plac\w+)/,pe+"input-$1")]})),fo(Xn(e,{props:[o]})),Cf(e,{props:oy(n,r)});break}return""})}}var zo={},Uu,Gu;const qo=typeof process<"u"&&zo!==void 0&&(zo.REACT_APP_SC_ATTR||zo.SC_ATTR)||"data-styled",gw="active",yw="data-styled-version",Lc="6.4.2",Mh=`/*!sc*/
`,es=typeof window<"u"&&typeof document<"u";function ay(e){if(typeof process<"u"&&zo!==void 0){const t=zo[e];if(t!==void 0&&t!=="")return t!=="false"}}const B3=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:(Gu=(Uu=ay("REACT_APP_SC_DISABLE_SPEEDY"))!==null&&Uu!==void 0?Uu:ay("SC_DISABLE_SPEEDY"))!==null&&Gu!==void 0?Gu:typeof process<"u"&&zo!==void 0&&!1),vw="sc-keyframes-";function Gr(e,...t){return new Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${t.length>0?` Args: ${t.join(", ")}`:""}`)}let Ua=new Map,_l=new Map,Ga=1;const Bi=e=>{if(Ua.has(e))return Ua.get(e);for(;_l.has(Ga);)Ga++;const t=Ga++;return Ua.set(e,t),_l.set(t,e),t},F3=e=>_l.get(e),V3=(e,t)=>{Ga=t+1,Ua.set(e,t),_l.set(t,e)},Lh=Object.freeze([]),Zo=Object.freeze({});function W3(e,t,n=Zo){return e.theme!==n.theme&&e.theme||t||n.theme}const H3=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,U3=/(^-|-$)/g;function xw(e){return e.replace(H3,"-").replace(U3,"")}const G3=/(a)(d)/gi,ly=e=>String.fromCharCode(e+(e>25?39:97));function Ih(e){let t,n="";for(t=Math.abs(e);t>52;t=t/52|0)n=ly(t%52)+n;return(ly(t%52)+n).replace(G3,"$1-$2")}const jf=5381,zr=(e,t)=>{let n=t.length;for(;n;)e=33*e^t.charCodeAt(--n);return e},ww=e=>zr(jf,e);function bw(e){return Ih(ww(e)>>>0)}function X3(e){return e.displayName||e.name||"Component"}function $f(e){return typeof e=="string"&&!0}function Q3(e){return $f(e)?`styled.${e}`:`Styled(${X3(e)})`}const Sw=Symbol.for("react.memo"),Y3=Symbol.for("react.forward_ref"),K3={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},q3={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},Cw={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},Z3={[Y3]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[Sw]:Cw};function cy(e){return("type"in(t=e)&&t.type.$$typeof)===Sw?Cw:"$$typeof"in e?Z3[e.$$typeof]:K3;var t}const J3=Object.defineProperty,e5=Object.getOwnPropertyNames,t5=Object.getOwnPropertySymbols,n5=Object.getOwnPropertyDescriptor,r5=Object.getPrototypeOf,o5=Object.prototype;function kw(e,t,n){if(typeof t!="string"){const r=r5(t);r&&r!==o5&&kw(e,r,n);const o=e5(t).concat(t5(t)),i=cy(e),s=cy(t);for(let a=0;a<o.length;++a){const l=o[a];if(!(l in q3||n&&n[l]||s&&l in s||i&&l in i)){const u=n5(t,l);try{J3(e,l,u)}catch{}}}}return e}function Vs(e){return typeof e=="function"}const i5=Symbol.for("react.forward_ref");function jw(e){return e!=null&&(typeof e=="object"||typeof e=="function")&&e.$$typeof===i5&&"styledComponentId"in e}function Fi(e,t){return e&&t?e+" "+t:e||t||""}function Ef(e,t){return e.join("")}function Cs(e){return e!==null&&typeof e=="object"&&e.constructor.name===Object.name&&!("props"in e&&e.$$typeof)}function Pf(e,t,n=!1){if(!n&&!Cs(e)&&!Array.isArray(e))return t;if(Array.isArray(t))for(let r=0;r<t.length;r++)e[r]=Pf(e[r],t[r]);else if(Cs(t))for(const r in t)e[r]=Pf(e[r],t[r]);return e}function Dh(e,t){Object.defineProperty(e,"toString",{value:t})}const s5=class{constructor(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e,this._cGroup=0,this._cIndex=0}indexOfGroup(e){if(e===this._cGroup)return this._cIndex;let t=this._cIndex;if(e>this._cGroup)for(let n=this._cGroup;n<e;n++)t+=this.groupSizes[n];else for(let n=this._cGroup-1;n>=e;n--)t-=this.groupSizes[n];return this._cGroup=e,this._cIndex=t,t}insertRules(e,t){if(e>=this.groupSizes.length){const o=this.groupSizes,i=o.length;let s=i;for(;e>=s;)if(s<<=1,s<0)throw Gr(16,`${e}`);this.groupSizes=new Uint32Array(s),this.groupSizes.set(o),this.length=s;for(let a=i;a<s;a++)this.groupSizes[a]=0}let n=this.indexOfGroup(e+1),r=0;for(let o=0,i=t.length;o<i;o++)this.tag.insertRule(n,t[o])&&(this.groupSizes[e]++,n++,r++);r>0&&this._cGroup>e&&(this._cIndex+=r)}clearGroup(e){if(e<this.length){const t=this.groupSizes[e],n=this.indexOfGroup(e),r=n+t;this.groupSizes[e]=0;for(let o=n;o<r;o++)this.tag.deleteRule(n);t>0&&this._cGroup>e&&(this._cIndex-=t)}}getGroup(e){let t="";if(e>=this.length||this.groupSizes[e]===0)return t;const n=this.groupSizes[e],r=this.indexOfGroup(e),o=r+n;for(let i=r;i<o;i++)t+=this.tag.getRule(i)+Mh;return t}},a5=`style[${qo}][${yw}="${Lc}"]`,l5=new RegExp(`^${qo}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),uy=e=>typeof ShadowRoot<"u"&&e instanceof ShadowRoot||"host"in e&&e.nodeType===11,Rf=e=>{if(!e)return document;if(uy(e))return e;if("getRootNode"in e){const t=e.getRootNode();if(uy(t))return t}return document},c5=(e,t,n)=>{const r=n.split(",");let o;for(let i=0,s=r.length;i<s;i++)(o=r[i])&&e.registerName(t,o)},u5=(e,t)=>{var n;const r=((n=t.textContent)!==null&&n!==void 0?n:"").split(Mh),o=[];for(let i=0,s=r.length;i<s;i++){const a=r[i].trim();if(!a)continue;const l=a.match(l5);if(l){const u=0|parseInt(l[1],10),d=l[2];u!==0&&(V3(d,u),c5(e,d,l[3]),e.getTag().insertRules(u,o)),o.length=0}else o.push(a)}},Xu=e=>{const t=Rf(e.options.target).querySelectorAll(a5);for(let n=0,r=t.length;n<r;n++){const o=t[n];o&&o.getAttribute(qo)!==gw&&(u5(e,o),o.parentNode&&o.parentNode.removeChild(o))}};let Ni=!1;function d5(){if(Ni!==!1)return Ni;if(typeof document<"u"){const e=document.head.querySelector('meta[property="csp-nonce"]');if(e)return Ni=e.nonce||e.getAttribute("content")||void 0;const t=document.head.querySelector('meta[name="sc-nonce"]');if(t)return Ni=t.getAttribute("content")||void 0}return Ni=typeof __webpack_nonce__<"u"?__webpack_nonce__:void 0}const $w=(e,t)=>{const n=document.head,r=e||n,o=document.createElement("style"),i=(l=>{const u=Array.from(l.querySelectorAll(`style[${qo}]`));return u[u.length-1]})(r),s=i!==void 0?i.nextSibling:null;o.setAttribute(qo,gw),o.setAttribute(yw,Lc);const a=t||d5();return a&&o.setAttribute("nonce",a),r.insertBefore(o,s),o},f5=class{constructor(e,t){this.element=$w(e,t),this.element.appendChild(document.createTextNode("")),this.sheet=(n=>{var r;if(n.sheet)return n.sheet;const o=(r=n.getRootNode().styleSheets)!==null&&r!==void 0?r:document.styleSheets;for(let i=0,s=o.length;i<s;i++){const a=o[i];if(a.ownerNode===n)return a}throw Gr(17)})(this.element),this.length=0}insertRule(e,t){try{return this.sheet.insertRule(t,e),this.length++,!0}catch{return!1}}deleteRule(e){this.sheet.deleteRule(e),this.length--}getRule(e){const t=this.sheet.cssRules[e];return t&&t.cssText?t.cssText:""}},p5=class{constructor(e,t){this.element=$w(e,t),this.nodes=this.element.childNodes,this.length=0}insertRule(e,t){if(e<=this.length&&e>=0){const n=document.createTextNode(t);return this.element.insertBefore(n,this.nodes[e]||null),this.length++,!0}return!1}deleteRule(e){this.element.removeChild(this.nodes[e]),this.length--}getRule(e){return e<this.length?this.nodes[e].textContent:""}};let dy=es;const h5={isServer:!es,useCSSOMInjection:!B3};class Ic{static registerId(t){return Bi(t)}constructor(t=Zo,n={},r){this.options=Object.assign(Object.assign({},h5),t),this.gs=n,this.keyframeIds=new Set,this.names=new Map(r),this.server=!!t.isServer,!this.server&&es&&dy&&(dy=!1,Xu(this)),Dh(this,()=>(o=>{const i=o.getTag(),{length:s}=i;let a="";for(let l=0;l<s;l++){const u=F3(l);if(u===void 0)continue;const d=o.names.get(u);if(d===void 0||!d.size)continue;const f=i.getGroup(l);if(f.length===0)continue;const p=qo+".g"+l+'[id="'+u+'"]';let h="";for(const x of d)x.length>0&&(h+=x+",");a+=f+p+'{content:"'+h+'"}'+Mh}return a})(this))}rehydrate(){!this.server&&es&&Xu(this)}reconstructWithOptions(t,n=!0){const r=new Ic(Object.assign(Object.assign({},this.options),t),this.gs,n&&this.names||void 0);return r.keyframeIds=new Set(this.keyframeIds),!this.server&&es&&t.target!==this.options.target&&Rf(this.options.target)!==Rf(t.target)&&Xu(r),r}allocateGSInstance(t){return this.gs[t]=(this.gs[t]||0)+1}getTag(){return this.tag||(this.tag=(t=(({useCSSOMInjection:n,target:r,nonce:o})=>n?new f5(r,o):new p5(r,o))(this.options),new s5(t)));var t}hasNameForId(t,n){var r,o;return(o=(r=this.names.get(t))===null||r===void 0?void 0:r.has(n))!==null&&o!==void 0&&o}registerName(t,n){Bi(t),t.startsWith(vw)&&this.keyframeIds.add(t);const r=this.names.get(t);r?r.add(n):this.names.set(t,new Set([n]))}insertRules(t,n,r){this.registerName(t,n),this.getTag().insertRules(Bi(t),r)}clearNames(t){this.names.has(t)&&this.names.get(t).clear()}clearRules(t){this.getTag().clearGroup(Bi(t)),this.clearNames(t)}clearTag(){this.tag=void 0}}const Ew=new WeakSet,m5={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexShrink:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1};function g5(e,t){return t==null||typeof t=="boolean"||t===""?"":typeof t!="number"||t===0||e in m5||e.startsWith("--")?String(t).trim():t+"px"}const Er=47;function fy(e){if(e.charCodeAt(0)===45&&e.charCodeAt(1)===45)return e;let t="";for(let n=0;n<e.length;n++){const r=e.charCodeAt(n);t+=r>=65&&r<=90?"-"+String.fromCharCode(r+32):e[n]}return t.startsWith("ms-")?"-"+t:t}const Pw=Symbol.for("sc-keyframes");function y5(e){return typeof e=="object"&&e!==null&&Pw in e}function Rw(e){return Vs(e)&&!(e.prototype&&e.prototype.isReactComponent)}const _w=e=>e==null||e===!1||e==="",v5=Symbol.for("react.client.reference");function py(e){return e.$$typeof===v5}function Nw(e,t){for(const n in e){const r=e[n];e.hasOwnProperty(n)&&!_w(r)&&(Array.isArray(r)&&Ew.has(r)||Vs(r)?t.push(fy(n)+":",r,";"):Cs(r)?(t.push(n+" {"),Nw(r,t),t.push("}")):t.push(fy(n)+": "+g5(n,r)+";"))}}function Mr(e,t,n,r,o=[]){if(_w(e))return o;const i=typeof e;if(i==="string")return o.push(e),o;if(i==="function"){if(py(e))return o;if(Rw(e)&&t){const s=e(t);return Mr(s,t,n,r,o)}return o.push(e),o}if(Array.isArray(e)){for(let s=0;s<e.length;s++)Mr(e[s],t,n,r,o);return o}return jw(e)?(o.push(`.${e.styledComponentId}`),o):y5(e)?(n?(e.inject(n,r),o.push(e.getName(r))):o.push(e),o):py(e)?o:Cs(e)?e.toString!==Object.prototype.toString?(o.push(e.toString()),o):(Nw(e,o),o):(o.push(e.toString()),o)}const x5=ww(Lc);class w5{constructor(t,n,r){this.rules=t,this.componentId=n,this.baseHash=zr(x5,n),this.baseStyle=r,Ic.registerId(n)}generateAndInjectStyles(t,n,r){let o=this.baseStyle?this.baseStyle.generateAndInjectStyles(t,n,r):"";{let i="";for(let s=0;s<this.rules.length;s++){const a=this.rules[s];if(typeof a=="string")i+=a;else if(a)if(Rw(a)){const l=a(t);typeof l=="string"?i+=l:l!=null&&l!==!1&&(i+=Ef(Mr(l,t,n,r)))}else i+=Ef(Mr(a,t,n,r))}if(i){this.dynamicNameCache||(this.dynamicNameCache=new Map);const s=r.hash?r.hash+i:i;let a=this.dynamicNameCache.get(s);if(!a){if(a=Ih(zr(zr(this.baseHash,r.hash),i)>>>0),this.dynamicNameCache.size>=200){const l=this.dynamicNameCache.keys().next().value;l!==void 0&&this.dynamicNameCache.delete(l)}this.dynamicNameCache.set(s,a)}if(!n.hasNameForId(this.componentId,a)){const l=r(i,"."+a,void 0,this.componentId);n.insertRules(this.componentId,a,l)}o=Fi(o,a)}}return o}}const b5=/&/g;function Tw(e,t){let n=0;for(;--t>=0&&e.charCodeAt(t)===92;)n++;return!(1&~n)}function Qu(e){const t=e.length;let n="",r=0,o=0,i=0,s=!1,a=!1;for(let l=0;l<t;l++){const u=e.charCodeAt(l);if(i!==0||s||u!==Er||e.charCodeAt(l+1)!==42)if(s)u===42&&e.charCodeAt(l+1)===Er&&(s=!1,l++);else if(u!==34&&u!==39||Tw(e,l)){if(i===0)if(u===123)o++;else if(u===125){if(o--,o<0){a=!0;let d=l+1;for(;d<t;){const f=e.charCodeAt(d);if(f===59||f===10)break;d++}d<t&&e.charCodeAt(d)===59&&d++,o=0,l=d-1,r=d;continue}o===0&&(n+=e.substring(r,l+1),r=l+1)}else u===59&&o===0&&(n+=e.substring(r,l+1),r=l+1)}else i===0?i=u:i===u&&(i=0);else s=!0,l++}return a||o!==0||i!==0?(r<t&&o===0&&i===0&&(n+=e.substring(r)),n):e}function Ow(e,t){const n=t+" ",r=","+n;for(let o=0;o<e.length;o++){const i=e[o];if(i.type==="rule"){i.value=(n+i.value).replaceAll(",",r);const s=i.props,a=[];for(let l=0;l<s.length;l++)a[l]=n+s[l];i.props=a}Array.isArray(i.children)&&i.type!=="@keyframes"&&Ow(i.children,t)}return e}function S5({options:e=Zo,plugins:t=Lh}=Zo){let n,r,o;const i=(p,h,x)=>x.startsWith(r)&&x.endsWith(r)&&x.replaceAll(r,"").length>0?`.${n}`:p,s=t.slice();s.push(p=>{p.type===Oc&&p.value.includes("&")&&(o||(o=new RegExp(`\\${r}\\b`,"g")),p.props[0]=p.props[0].replace(b5,r).replace(o,i))}),e.prefix&&s.push(D3),s.push(M3);let a=[];const l=L3(s.concat(I3(p=>a.push(p)))),u=(p,h="",x="",w="&")=>{n=w,r=h,o=void 0;const S=function(m){const v=m.indexOf("//")!==-1,b=m.indexOf("}")!==-1;if(!v&&!b)return m;if(!v)return Qu(m);const C=m.length;let j="",$=0,E=0,R=0,_=0,D=0,I=!1;for(;E<C;){const z=m.charCodeAt(E);if(z!==34&&z!==39||Tw(m,E))if(R===0)if(z===Er&&E+1<C&&m.charCodeAt(E+1)===42){for(E+=2;E+1<C&&(m.charCodeAt(E)!==42||m.charCodeAt(E+1)!==Er);)E++;E+=2}else if(z!==40)if(z!==41)if(_>0)E++;else if(z===42&&E+1<C&&m.charCodeAt(E+1)===Er)j+=m.substring($,E),E+=2,$=E,I=!0;else if(z===Er&&E+1<C&&m.charCodeAt(E+1)===Er){for(j+=m.substring($,E);E<C&&m.charCodeAt(E)!==10;)E++;$=E,I=!0}else z===123?D++:z===125&&D--,E++;else _>0&&_--,E++;else _++,E++;else E++;else R===0?R=z:R===z&&(R=0),E++}return I?($<C&&(j+=m.substring($)),D===0?j:Qu(j)):D===0?m:Qu(m)}(p);let g=A3(x||h?x+" "+h+" { "+S+" }":S);return e.namespace&&(g=Ow(g,e.namespace)),a=[],Rl(g,l),a},d=e;let f=jf;for(let p=0;p<t.length;p++)t[p].name||Gr(15),f=zr(f,t[p].name);return d!=null&&d.namespace&&(f=zr(f,d.namespace)),d!=null&&d.prefix&&(f=zr(f,"p")),u.hash=f!==jf?f.toString():"",u}const C5=new Ic,_f=S5(),Aw=oe.createContext({shouldForwardProp:void 0,styleSheet:C5,stylis:_f,stylisPlugins:void 0});Aw.Consumer;function k5(){return oe.useContext(Aw)}const Nl=oe.createContext(void 0);Nl.Consumer;function j5(e){const t=oe.useContext(Nl),n=oe.useMemo(()=>function(r,o){if(!r)throw Gr(14);if(Vs(r))return r(o);if(Array.isArray(r)||typeof r!="object")throw Gr(8);return o?Object.assign(Object.assign({},o),r):r}(e.theme,t),[e.theme,t]);return e.children?oe.createElement(Nl.Provider,{value:n},e.children):null}const hy=Object.prototype.hasOwnProperty,Yu={};function $5(e,t){const n=typeof e!="string"?"sc":xw(e);Yu[n]=(Yu[n]||0)+1;const r=n+"-"+bw(Lc+n+Yu[n]);return t?t+"-"+r:r}function E5(e,t,n){const r=jw(e),o=e,i=!$f(e),{attrs:s=Lh,componentId:a=$5(t.displayName,t.parentComponentId),displayName:l=Q3(e)}=t,u=t.displayName&&t.componentId?xw(t.displayName)+"-"+t.componentId:t.componentId||a,d=r&&o.attrs?o.attrs.concat(s).filter(Boolean):s;let{shouldForwardProp:f}=t;if(r&&o.shouldForwardProp){const w=o.shouldForwardProp;if(t.shouldForwardProp){const S=t.shouldForwardProp;f=(g,m)=>w(g,m)&&S(g,m)}else f=w}const p=new w5(n,u,r?o.componentStyle:void 0);function h(w,S){return function(g,m,v){const{attrs:b,componentStyle:C,defaultProps:j,foldedComponentIds:$,styledComponentId:E,target:R}=g,_=oe.useContext(Nl),D=k5(),I=g.shouldForwardProp||D.shouldForwardProp,z=W3(m,_,j)||Zo;let F,U;{const O=oe.useRef(null),L=O.current;if(L!==null&&L[1]===z&&L[2]===D.styleSheet&&L[3]===D.stylis&&L[7]===C&&function(K,Q,q){const te=K,N=Q;let B=0;for(const G in N)if(hy.call(N,G)&&(B++,te[G]!==N[G]))return!1;return B===q}(L[0],m,L[4]))F=L[5],U=L[6];else{F=function(Q,q,te){const N=Object.assign(Object.assign({},q),{className:void 0,theme:te}),B=Q.length>1;for(let G=0;G<Q.length;G++){const Ae=Q[G],ae=Vs(Ae)?Ae(B?Object.assign({},N):N):Ae;for(const Ce in ae)Ce==="className"?N.className=Fi(N.className,ae[Ce]):Ce==="style"?N.style=Object.assign(Object.assign({},N.style),ae[Ce]):Ce in q&&q[Ce]===void 0||(N[Ce]=ae[Ce])}return"className"in q&&typeof q.className=="string"&&(N.className=Fi(N.className,q.className)),N}(b,m,z),U=function(Q,q,te,N){return Q.generateAndInjectStyles(q,te,N)}(C,F,D.styleSheet,D.stylis);let K=0;for(const Q in m)hy.call(m,Q)&&K++;O.current=[m,z,D.styleSheet,D.stylis,K,F,U,C]}}const M=F.as||R,V=function(O,L,K,Q){const q={};for(const te in O)O[te]===void 0||te[0]==="$"||te==="as"||te==="theme"&&O.theme===K||(te==="forwardedAs"?q.as=O.forwardedAs:Q&&!Q(te,L)||(q[te]=O[te]));return q}(F,M,z,I);let P=Fi($,E);return U&&(P+=" "+U),F.className&&(P+=" "+F.className),V[$f(M)&&M.includes("-")?"class":"className"]=P,v&&(V.ref=v),y.createElement(M,V)}(x,w,S)}h.displayName=l;let x=oe.forwardRef(h);return x.attrs=d,x.componentStyle=p,x.displayName=l,x.shouldForwardProp=f,x.foldedComponentIds=r?Fi(o.foldedComponentIds,o.styledComponentId):"",x.styledComponentId=u,x.target=r?o.target:e,Object.defineProperty(x,"defaultProps",{get(){return this._foldedDefaultProps},set(w){this._foldedDefaultProps=r?function(S,...g){for(const m of g)Pf(S,m,!0);return S}({},o.defaultProps,w):w}}),Dh(x,()=>`.${x.styledComponentId}`),i&&kw(x,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),x}var P5=new Set(["a","abbr","address","area","article","aside","audio","b","bdi","bdo","blockquote","body","button","br","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","label","legend","li","main","map","mark","menu","meter","nav","object","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","slot","small","span","strong","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence","filter","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","switch","symbol","text","textPath","tspan","use"]);function my(e,t){const n=[e[0]];for(let r=0,o=t.length;r<o;r+=1)n.push(t[r],e[r+1]);return n}const gy=e=>(Ew.add(e),e);function zw(e,...t){if(Vs(e)||Cs(e))return gy(Mr(my(Lh,[e,...t])));const n=e;return t.length===0&&n.length===1&&typeof n[0]=="string"?Mr(n):gy(Mr(my(n,t)))}function Nf(e,t,n=Zo){if(!t)throw Gr(1,t);const r=(o,...i)=>e(t,n,zw(o,...i));return r.attrs=o=>Nf(e,t,Object.assign(Object.assign({},n),{attrs:Array.prototype.concat(n.attrs,o).filter(Boolean)})),r.withConfig=o=>Nf(e,t,Object.assign(Object.assign({},n),o)),r}const Mw=e=>Nf(E5,e),k=Mw;P5.forEach(e=>{k[e]=Mw(e)});var Lw;class R5{constructor(t,n){this[Lw]=!0,this.inject=(r,o=_f)=>{const i=this.getName(o);if(!r.hasNameForId(this.id,i)){const s=o(this.rules,i,"@keyframes");r.insertRules(this.id,i,s)}},this.name=t,this.id=vw+t,this.rules=n,Bi(this.id),Dh(this,()=>{throw Gr(12,String(this.name))})}getName(t=_f){return t.hash?this.name+Ih(+t.hash>>>0):this.name}}function Zt(e,...t){const n=Ef(zw(e,...t)),r=bw(n);return new R5(r,n)}Lw=Pw;/**
 * @remix-run/router v1.23.3
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function ks(){return ks=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},ks.apply(null,arguments)}var nr;(function(e){e.Pop="POP",e.Push="PUSH",e.Replace="REPLACE"})(nr||(nr={}));const yy="popstate";function _5(e){e===void 0&&(e={});function t(r,o){let{pathname:i,search:s,hash:a}=r.location;return Tf("",{pathname:i,search:s,hash:a},o.state&&o.state.usr||null,o.state&&o.state.key||"default")}function n(r,o){return typeof o=="string"?o:Iw(o)}return T5(t,n,null,e)}function $e(e,t){if(e===!1||e===null||typeof e>"u")throw new Error(t)}function Bh(e,t){if(!e){typeof console<"u"&&console.warn(t);try{throw new Error(t)}catch{}}}function N5(){return Math.random().toString(36).substr(2,8)}function vy(e,t){return{usr:e.state,key:e.key,idx:t}}function Tf(e,t,n,r){return n===void 0&&(n=null),ks({pathname:typeof e=="string"?e:e.pathname,search:"",hash:""},typeof t=="string"?gi(t):t,{state:n,key:t&&t.key||r||N5()})}function Iw(e){let{pathname:t="/",search:n="",hash:r=""}=e;return n&&n!=="?"&&(t+=n.charAt(0)==="?"?n:"?"+n),r&&r!=="#"&&(t+=r.charAt(0)==="#"?r:"#"+r),t}function gi(e){let t={};if(e){let n=e.indexOf("#");n>=0&&(t.hash=e.substr(n),e=e.substr(0,n));let r=e.indexOf("?");r>=0&&(t.search=e.substr(r),e=e.substr(0,r)),e&&(t.pathname=e)}return t}function T5(e,t,n,r){r===void 0&&(r={});let{window:o=document.defaultView,v5Compat:i=!1}=r,s=o.history,a=nr.Pop,l=null,u=d();u==null&&(u=0,s.replaceState(ks({},s.state,{idx:u}),""));function d(){return(s.state||{idx:null}).idx}function f(){a=nr.Pop;let S=d(),g=S==null?null:S-u;u=S,l&&l({action:a,location:w.location,delta:g})}function p(S,g){a=nr.Push;let m=Tf(w.location,S,g);u=d()+1;let v=vy(m,u),b=w.createHref(m);try{s.pushState(v,"",b)}catch(C){if(C instanceof DOMException&&C.name==="DataCloneError")throw C;o.location.assign(b)}i&&l&&l({action:a,location:w.location,delta:1})}function h(S,g){a=nr.Replace;let m=Tf(w.location,S,g);u=d();let v=vy(m,u),b=w.createHref(m);s.replaceState(v,"",b),i&&l&&l({action:a,location:w.location,delta:0})}function x(S){let g=o.location.origin!=="null"?o.location.origin:o.location.href,m=typeof S=="string"?S:Iw(S);return m=m.replace(/ $/,"%20"),$e(g,"No window.location.(origin|href) available to create URL for href: "+m),new URL(m,g)}let w={get action(){return a},get location(){return e(o,s)},listen(S){if(l)throw new Error("A history only accepts one active listener");return o.addEventListener(yy,f),l=S,()=>{o.removeEventListener(yy,f),l=null}},createHref(S){return t(o,S)},createURL:x,encodeLocation(S){let g=x(S);return{pathname:g.pathname,search:g.search,hash:g.hash}},push:p,replace:h,go(S){return s.go(S)}};return w}var xy;(function(e){e.data="data",e.deferred="deferred",e.redirect="redirect",e.error="error"})(xy||(xy={}));function O5(e,t,n){return n===void 0&&(n="/"),A5(e,t,n)}function A5(e,t,n,r){let o=typeof t=="string"?gi(t):t,i=Fw(o.pathname||"/",n);if(i==null)return null;let s=Dw(e);z5(s);let a=null,l=X5(i);for(let u=0;a==null&&u<s.length;++u)a=H5(s[u],l);return a}function Dw(e,t,n,r){t===void 0&&(t=[]),n===void 0&&(n=[]),r===void 0&&(r="");let o=(i,s,a)=>{let l={relativePath:a===void 0?i.path||"":a,caseSensitive:i.caseSensitive===!0,childrenIndex:s,route:i};l.relativePath.startsWith("/")&&($e(l.relativePath.startsWith(r),'Absolute route path "'+l.relativePath+'" nested under path '+('"'+r+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),l.relativePath=l.relativePath.slice(r.length));let u=Lr([r,l.relativePath]),d=n.concat(l);i.children&&i.children.length>0&&($e(i.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+u+'".')),Dw(i.children,t,d,u)),!(i.path==null&&!i.index)&&t.push({path:u,score:V5(u,i.index),routesMeta:d})};return e.forEach((i,s)=>{var a;if(i.path===""||!((a=i.path)!=null&&a.includes("?")))o(i,s);else for(let l of Bw(i.path))o(i,s,l)}),t}function Bw(e){let t=e.split("/");if(t.length===0)return[];let[n,...r]=t,o=n.endsWith("?"),i=n.replace(/\?$/,"");if(r.length===0)return o?[i,""]:[i];let s=Bw(r.join("/")),a=[];return a.push(...s.map(l=>l===""?i:[i,l].join("/"))),o&&a.push(...s),a.map(l=>e.startsWith("/")&&l===""?"/":l)}function z5(e){e.sort((t,n)=>t.score!==n.score?n.score-t.score:W5(t.routesMeta.map(r=>r.childrenIndex),n.routesMeta.map(r=>r.childrenIndex)))}const M5=/^:[\w-]+$/,L5=3,I5=2,D5=1,B5=10,F5=-2,wy=e=>e==="*";function V5(e,t){let n=e.split("/"),r=n.length;return n.some(wy)&&(r+=F5),t&&(r+=I5),n.filter(o=>!wy(o)).reduce((o,i)=>o+(M5.test(i)?L5:i===""?D5:B5),r)}function W5(e,t){return e.length===t.length&&e.slice(0,-1).every((r,o)=>r===t[o])?e[e.length-1]-t[t.length-1]:0}function H5(e,t,n){let{routesMeta:r}=e,o={},i="/",s=[];for(let a=0;a<r.length;++a){let l=r[a],u=a===r.length-1,d=i==="/"?t:t.slice(i.length)||"/",f=U5({path:l.relativePath,caseSensitive:l.caseSensitive,end:u},d),p=l.route;if(!f)return null;Object.assign(o,f.params),s.push({params:o,pathname:Lr([i,f.pathname]),pathnameBase:Z5(Lr([i,f.pathnameBase])),route:p}),f.pathnameBase!=="/"&&(i=Lr([i,f.pathnameBase]))}return s}function U5(e,t){typeof e=="string"&&(e={path:e,caseSensitive:!1,end:!0});let[n,r]=G5(e.path,e.caseSensitive,e.end),o=t.match(n);if(!o)return null;let i=o[0],s=i.replace(/(.)\/+$/,"$1"),a=o.slice(1);return{params:r.reduce((u,d,f)=>{let{paramName:p,isOptional:h}=d;if(p==="*"){let w=a[f]||"";s=i.slice(0,i.length-w.length).replace(/(.)\/+$/,"$1")}const x=a[f];return h&&!x?u[p]=void 0:u[p]=(x||"").replace(/%2F/g,"/"),u},{}),pathname:i,pathnameBase:s,pattern:e}}function G5(e,t,n){t===void 0&&(t=!1),n===void 0&&(n=!0),Bh(e==="*"||!e.endsWith("*")||e.endsWith("/*"),'Route path "'+e+'" will be treated as if it were '+('"'+e.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+e.replace(/\*$/,"/*")+'".'));let r=[],o="^"+e.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(s,a,l)=>(r.push({paramName:a,isOptional:l!=null}),l?"/?([^\\/]+)?":"/([^\\/]+)"));return e.endsWith("*")?(r.push({paramName:"*"}),o+=e==="*"||e==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):n?o+="\\/*$":e!==""&&e!=="/"&&(o+="(?:(?=\\/|$))"),[new RegExp(o,t?void 0:"i"),r]}function X5(e){try{return e.split("/").map(t=>decodeURIComponent(t).replace(/\//g,"%2F")).join("/")}catch(t){return Bh(!1,'The URL path "'+e+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+t+").")),e}}function Fw(e,t){if(t==="/")return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith("/")?t.length-1:t.length,r=e.charAt(n);return r&&r!=="/"?null:e.slice(n)||"/"}const Q5=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,Y5=e=>Q5.test(e);function K5(e,t){t===void 0&&(t="/");let{pathname:n,search:r="",hash:o=""}=typeof e=="string"?gi(e):e,i;if(n)if(Y5(n))i=n;else{if(n.includes("//")){let s=n;n=Hw(n),Bh(!1,"Pathnames cannot have embedded double slashes - normalizing "+(s+" -> "+n))}n.startsWith("/")?i=by(n.substring(1),"/"):i=by(n,t)}else i=t;return{pathname:i,search:J5(r),hash:eR(o)}}function by(e,t){let n=t.replace(/\/+$/,"").split("/");return e.split("/").forEach(o=>{o===".."?n.length>1&&n.pop():o!=="."&&n.push(o)}),n.length>1?n.join("/"):"/"}function Ku(e,t,n,r){return"Cannot include a '"+e+"' character in a manually specified "+("`to."+t+"` field ["+JSON.stringify(r)+"].  Please separate it out to the ")+("`to."+n+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function q5(e){return e.filter((t,n)=>n===0||t.route.path&&t.route.path.length>0)}function Vw(e,t){let n=q5(e);return t?n.map((r,o)=>o===n.length-1?r.pathname:r.pathnameBase):n.map(r=>r.pathnameBase)}function Ww(e,t,n,r){r===void 0&&(r=!1);let o;typeof e=="string"?o=gi(e):(o=ks({},e),$e(!o.pathname||!o.pathname.includes("?"),Ku("?","pathname","search",o)),$e(!o.pathname||!o.pathname.includes("#"),Ku("#","pathname","hash",o)),$e(!o.search||!o.search.includes("#"),Ku("#","search","hash",o)));let i=e===""||o.pathname==="",s=i?"/":o.pathname,a;if(s==null)a=n;else{let f=t.length-1;if(!r&&s.startsWith("..")){let p=s.split("/");for(;p[0]==="..";)p.shift(),f-=1;o.pathname=p.join("/")}a=f>=0?t[f]:"/"}let l=K5(o,a),u=s&&s!=="/"&&s.endsWith("/"),d=(i||s===".")&&n.endsWith("/");return!l.pathname.endsWith("/")&&(u||d)&&(l.pathname+="/"),l}const Hw=e=>e.replace(/\/\/+/g,"/"),Lr=e=>Hw(e.join("/")),Z5=e=>e.replace(/\/+$/,"").replace(/^\/*/,"/"),J5=e=>!e||e==="?"?"":e.startsWith("?")?e:"?"+e,eR=e=>!e||e==="#"?"":e.startsWith("#")?e:"#"+e;function tR(e){return e!=null&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.internal=="boolean"&&"data"in e}const Uw=["post","put","patch","delete"];new Set(Uw);const nR=["get",...Uw];new Set(nR);/**
 * React Router v6.30.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function js(){return js=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},js.apply(null,arguments)}const Fh=y.createContext(null),rR=y.createContext(null),Ws=y.createContext(null),Dc=y.createContext(null),Wn=y.createContext({outlet:null,matches:[],isDataRoute:!1}),Gw=y.createContext(null);function Hs(){return y.useContext(Dc)!=null}function Bc(){return Hs()||$e(!1),y.useContext(Dc).location}function Xw(e){y.useContext(Ws).static||y.useLayoutEffect(e)}function yi(){let{isDataRoute:e}=y.useContext(Wn);return e?xR():oR()}function oR(){Hs()||$e(!1);let e=y.useContext(Fh),{basename:t,future:n,navigator:r}=y.useContext(Ws),{matches:o}=y.useContext(Wn),{pathname:i}=Bc(),s=JSON.stringify(Vw(o,n.v7_relativeSplatPath)),a=y.useRef(!1);return Xw(()=>{a.current=!0}),y.useCallback(function(u,d){if(d===void 0&&(d={}),!a.current)return;if(typeof u=="number"){r.go(u);return}let f=Ww(u,JSON.parse(s),i,d.relative==="path");e==null&&t!=="/"&&(f.pathname=f.pathname==="/"?t:Lr([t,f.pathname])),(d.replace?r.replace:r.push)(f,d.state,d)},[t,r,s,i,e])}const iR=y.createContext(null);function sR(e){let t=y.useContext(Wn).outlet;return t&&y.createElement(iR.Provider,{value:e},t)}function aR(){let{matches:e}=y.useContext(Wn),t=e[e.length-1];return t?t.params:{}}function lR(e,t){return cR(e,t)}function cR(e,t,n,r){Hs()||$e(!1);let{navigator:o}=y.useContext(Ws),{matches:i}=y.useContext(Wn),s=i[i.length-1],a=s?s.params:{};s&&s.pathname;let l=s?s.pathnameBase:"/";s&&s.route;let u=Bc(),d;if(t){var f;let S=typeof t=="string"?gi(t):t;l==="/"||(f=S.pathname)!=null&&f.startsWith(l)||$e(!1),d=S}else d=u;let p=d.pathname||"/",h=p;if(l!=="/"){let S=l.replace(/^\//,"").split("/");h="/"+p.replace(/^\//,"").split("/").slice(S.length).join("/")}let x=O5(e,{pathname:h}),w=hR(x&&x.map(S=>Object.assign({},S,{params:Object.assign({},a,S.params),pathname:Lr([l,o.encodeLocation?o.encodeLocation(S.pathname).pathname:S.pathname]),pathnameBase:S.pathnameBase==="/"?l:Lr([l,o.encodeLocation?o.encodeLocation(S.pathnameBase).pathname:S.pathnameBase])})),i,n,r);return t&&w?y.createElement(Dc.Provider,{value:{location:js({pathname:"/",search:"",hash:"",state:null,key:"default"},d),navigationType:nr.Pop}},w):w}function uR(){let e=vR(),t=tR(e)?e.status+" "+e.statusText:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,o={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return y.createElement(y.Fragment,null,y.createElement("h2",null,"Unexpected Application Error!"),y.createElement("h3",{style:{fontStyle:"italic"}},t),n?y.createElement("pre",{style:o},n):null,null)}const dR=y.createElement(uR,null);class fR extends y.Component{constructor(t){super(t),this.state={location:t.location,revalidation:t.revalidation,error:t.error}}static getDerivedStateFromError(t){return{error:t}}static getDerivedStateFromProps(t,n){return n.location!==t.location||n.revalidation!=="idle"&&t.revalidation==="idle"?{error:t.error,location:t.location,revalidation:t.revalidation}:{error:t.error!==void 0?t.error:n.error,location:n.location,revalidation:t.revalidation||n.revalidation}}componentDidCatch(t,n){console.error("React Router caught the following error during render",t,n)}render(){return this.state.error!==void 0?y.createElement(Wn.Provider,{value:this.props.routeContext},y.createElement(Gw.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function pR(e){let{routeContext:t,match:n,children:r}=e,o=y.useContext(Fh);return o&&o.static&&o.staticContext&&(n.route.errorElement||n.route.ErrorBoundary)&&(o.staticContext._deepestRenderedBoundaryId=n.route.id),y.createElement(Wn.Provider,{value:t},r)}function hR(e,t,n,r){var o;if(t===void 0&&(t=[]),n===void 0&&(n=null),r===void 0&&(r=null),e==null){var i;if(!n)return null;if(n.errors)e=n.matches;else if((i=r)!=null&&i.v7_partialHydration&&t.length===0&&!n.initialized&&n.matches.length>0)e=n.matches;else return null}let s=e,a=(o=n)==null?void 0:o.errors;if(a!=null){let d=s.findIndex(f=>f.route.id&&(a==null?void 0:a[f.route.id])!==void 0);d>=0||$e(!1),s=s.slice(0,Math.min(s.length,d+1))}let l=!1,u=-1;if(n&&r&&r.v7_partialHydration)for(let d=0;d<s.length;d++){let f=s[d];if((f.route.HydrateFallback||f.route.hydrateFallbackElement)&&(u=d),f.route.id){let{loaderData:p,errors:h}=n,x=f.route.loader&&p[f.route.id]===void 0&&(!h||h[f.route.id]===void 0);if(f.route.lazy||x){l=!0,u>=0?s=s.slice(0,u+1):s=[s[0]];break}}}return s.reduceRight((d,f,p)=>{let h,x=!1,w=null,S=null;n&&(h=a&&f.route.id?a[f.route.id]:void 0,w=f.route.errorElement||dR,l&&(u<0&&p===0?(wR("route-fallback"),x=!0,S=null):u===p&&(x=!0,S=f.route.hydrateFallbackElement||null)));let g=t.concat(s.slice(0,p+1)),m=()=>{let v;return h?v=w:x?v=S:f.route.Component?v=y.createElement(f.route.Component,null):f.route.element?v=f.route.element:v=d,y.createElement(pR,{match:f,routeContext:{outlet:d,matches:g,isDataRoute:n!=null},children:v})};return n&&(f.route.ErrorBoundary||f.route.errorElement||p===0)?y.createElement(fR,{location:n.location,revalidation:n.revalidation,component:w,error:h,children:m(),routeContext:{outlet:null,matches:g,isDataRoute:!0}}):m()},null)}var Qw=function(e){return e.UseBlocker="useBlocker",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e}(Qw||{}),Yw=function(e){return e.UseBlocker="useBlocker",e.UseLoaderData="useLoaderData",e.UseActionData="useActionData",e.UseRouteError="useRouteError",e.UseNavigation="useNavigation",e.UseRouteLoaderData="useRouteLoaderData",e.UseMatches="useMatches",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e.UseRouteId="useRouteId",e}(Yw||{});function mR(e){let t=y.useContext(Fh);return t||$e(!1),t}function gR(e){let t=y.useContext(rR);return t||$e(!1),t}function yR(e){let t=y.useContext(Wn);return t||$e(!1),t}function Kw(e){let t=yR(),n=t.matches[t.matches.length-1];return n.route.id||$e(!1),n.route.id}function vR(){var e;let t=y.useContext(Gw),n=gR(),r=Kw();return t!==void 0?t:(e=n.errors)==null?void 0:e[r]}function xR(){let{router:e}=mR(Qw.UseNavigateStable),t=Kw(Yw.UseNavigateStable),n=y.useRef(!1);return Xw(()=>{n.current=!0}),y.useCallback(function(o,i){i===void 0&&(i={}),n.current&&(typeof o=="number"?e.navigate(o):e.navigate(o,js({fromRouteId:t},i)))},[e,t])}const Sy={};function wR(e,t,n){Sy[e]||(Sy[e]=!0)}function bR(e,t){e==null||e.v7_startTransition,e==null||e.v7_relativeSplatPath}function Cy(e){let{to:t,replace:n,state:r,relative:o}=e;Hs()||$e(!1);let{future:i,static:s}=y.useContext(Ws),{matches:a}=y.useContext(Wn),{pathname:l}=Bc(),u=yi(),d=Ww(t,Vw(a,i.v7_relativeSplatPath),l,o==="path"),f=JSON.stringify(d);return y.useEffect(()=>u(JSON.parse(f),{replace:n,state:r,relative:o}),[u,f,o,n,r]),null}function SR(e){return sR(e.context)}function rn(e){$e(!1)}function CR(e){let{basename:t="/",children:n=null,location:r,navigationType:o=nr.Pop,navigator:i,static:s=!1,future:a}=e;Hs()&&$e(!1);let l=t.replace(/^\/*/,"/"),u=y.useMemo(()=>({basename:l,navigator:i,static:s,future:js({v7_relativeSplatPath:!1},a)}),[l,a,i,s]);typeof r=="string"&&(r=gi(r));let{pathname:d="/",search:f="",hash:p="",state:h=null,key:x="default"}=r,w=y.useMemo(()=>{let S=Fw(d,l);return S==null?null:{location:{pathname:S,search:f,hash:p,state:h,key:x},navigationType:o}},[l,d,f,p,h,x,o]);return w==null?null:y.createElement(Ws.Provider,{value:u},y.createElement(Dc.Provider,{children:n,value:w}))}function kR(e){let{children:t,location:n}=e;return lR(Of(t),n)}new Promise(()=>{});function Of(e,t){t===void 0&&(t=[]);let n=[];return y.Children.forEach(e,(r,o)=>{if(!y.isValidElement(r))return;let i=[...t,o];if(r.type===y.Fragment){n.push.apply(n,Of(r.props.children,i));return}r.type!==rn&&$e(!1),!r.props.index||!r.props.children||$e(!1);let s={id:r.props.id||i.join("-"),caseSensitive:r.props.caseSensitive,element:r.props.element,Component:r.props.Component,index:r.props.index,path:r.props.path,loader:r.props.loader,action:r.props.action,errorElement:r.props.errorElement,ErrorBoundary:r.props.ErrorBoundary,hasErrorBoundary:r.props.ErrorBoundary!=null||r.props.errorElement!=null,shouldRevalidate:r.props.shouldRevalidate,handle:r.props.handle,lazy:r.props.lazy};r.props.children&&(s.children=Of(r.props.children,i)),n.push(s)}),n}/**
 * React Router DOM v6.30.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */const jR="6";try{window.__reactRouterVersion=jR}catch{}const $R="startTransition",ky=gv[$R];function ER(e){let{basename:t,children:n,future:r,window:o}=e,i=y.useRef();i.current==null&&(i.current=_5({window:o,v5Compat:!0}));let s=i.current,[a,l]=y.useState({action:s.action,location:s.location}),{v7_startTransition:u}=r||{},d=y.useCallback(f=>{u&&ky?ky(()=>l(f)):l(f)},[l,u]);return y.useLayoutEffect(()=>s.listen(d),[s,d]),y.useEffect(()=>bR(r),[r]),y.createElement(CR,{basename:t,children:n,location:a.location,navigationType:a.action,navigator:s,future:r})}var jy;(function(e){e.UseScrollRestoration="useScrollRestoration",e.UseSubmit="useSubmit",e.UseSubmitFetcher="useSubmitFetcher",e.UseFetcher="useFetcher",e.useViewTransitionState="useViewTransitionState"})(jy||(jy={}));var $y;(function(e){e.UseFetcher="useFetcher",e.UseFetchers="useFetchers",e.UseScrollRestoration="useScrollRestoration"})($y||($y={}));function Le(e){return`Minified Redux error #${e}; visit https://redux.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `}var PR=typeof Symbol=="function"&&Symbol.observable||"@@observable",Ey=PR,qu=()=>Math.random().toString(36).substring(7).split("").join("."),RR={INIT:`@@redux/INIT${qu()}`,REPLACE:`@@redux/REPLACE${qu()}`,PROBE_UNKNOWN_ACTION:()=>`@@redux/PROBE_UNKNOWN_ACTION${qu()}`},Tl=RR;function Vh(e){if(typeof e!="object"||e===null)return!1;let t=e;for(;Object.getPrototypeOf(t)!==null;)t=Object.getPrototypeOf(t);return Object.getPrototypeOf(e)===t||Object.getPrototypeOf(e)===null}function qw(e,t,n){if(typeof e!="function")throw new Error(Le(2));if(typeof t=="function"&&typeof n=="function"||typeof n=="function"&&typeof arguments[3]=="function")throw new Error(Le(0));if(typeof t=="function"&&typeof n>"u"&&(n=t,t=void 0),typeof n<"u"){if(typeof n!="function")throw new Error(Le(1));return n(qw)(e,t)}let r=e,o=t,i=new Map,s=i,a=0,l=!1;function u(){s===i&&(s=new Map,i.forEach((S,g)=>{s.set(g,S)}))}function d(){if(l)throw new Error(Le(3));return o}function f(S){if(typeof S!="function")throw new Error(Le(4));if(l)throw new Error(Le(5));let g=!0;u();const m=a++;return s.set(m,S),function(){if(g){if(l)throw new Error(Le(6));g=!1,u(),s.delete(m),i=null}}}function p(S){if(!Vh(S))throw new Error(Le(7));if(typeof S.type>"u")throw new Error(Le(8));if(typeof S.type!="string")throw new Error(Le(17));if(l)throw new Error(Le(9));try{l=!0,o=r(o,S)}finally{l=!1}return(i=s).forEach(m=>{m()}),S}function h(S){if(typeof S!="function")throw new Error(Le(10));r=S,p({type:Tl.REPLACE})}function x(){const S=f;return{subscribe(g){if(typeof g!="object"||g===null)throw new Error(Le(11));function m(){const b=g;b.next&&b.next(d())}return m(),{unsubscribe:S(m)}},[Ey](){return this}}}return p({type:Tl.INIT}),{dispatch:p,subscribe:f,getState:d,replaceReducer:h,[Ey]:x}}function _R(e){Object.keys(e).forEach(t=>{const n=e[t];if(typeof n(void 0,{type:Tl.INIT})>"u")throw new Error(Le(12));if(typeof n(void 0,{type:Tl.PROBE_UNKNOWN_ACTION()})>"u")throw new Error(Le(13))})}function NR(e){const t=Object.keys(e),n={};for(let i=0;i<t.length;i++){const s=t[i];typeof e[s]=="function"&&(n[s]=e[s])}const r=Object.keys(n);let o;try{_R(n)}catch(i){o=i}return function(s={},a){if(o)throw o;let l=!1;const u={};for(let d=0;d<r.length;d++){const f=r[d],p=n[f],h=s[f],x=p(h,a);if(typeof x>"u")throw a&&a.type,new Error(Le(14));u[f]=x,l=l||x!==h}return l=l||r.length!==Object.keys(s).length,l?u:s}}function Ol(...e){return e.length===0?t=>t:e.length===1?e[0]:e.reduce((t,n)=>(...r)=>t(n(...r)))}function TR(...e){return t=>(n,r)=>{const o=t(n,r);let i=()=>{throw new Error(Le(15))};const s={getState:o.getState,dispatch:(l,...u)=>i(l,...u)},a=e.map(l=>l(s));return i=Ol(...a)(o.dispatch),{...o,dispatch:i}}}function OR(e){return Vh(e)&&"type"in e&&typeof e.type=="string"}var Zw=Symbol.for("immer-nothing"),Py=Symbol.for("immer-draftable"),et=Symbol.for("immer-state");function Ft(e,...t){throw new Error(`[Immer] minified error nr: ${e}. Full error at: https://bit.ly/3cXEKWf`)}var gt=Object,Jo=gt.getPrototypeOf,Al="constructor",Fc="prototype",Af="configurable",zl="enumerable",Xa="writable",$s="value",An=e=>!!e&&!!e[et];function qt(e){var t;return e?Jw(e)||Wc(e)||!!e[Py]||!!((t=e[Al])!=null&&t[Py])||Hc(e)||Uc(e):!1}var AR=gt[Fc][Al].toString(),Ry=new WeakMap;function Jw(e){if(!e||!Wh(e))return!1;const t=Jo(e);if(t===null||t===gt[Fc])return!0;const n=gt.hasOwnProperty.call(t,Al)&&t[Al];if(n===Object)return!0;if(!ho(n))return!1;let r=Ry.get(n);return r===void 0&&(r=Function.toString.call(n),Ry.set(n,r)),r===AR}function Vc(e,t,n=!0){Us(e)===0?(n?Reflect.ownKeys(e):gt.keys(e)).forEach(o=>{t(o,e[o],e)}):e.forEach((r,o)=>t(o,r,e))}function Us(e){const t=e[et];return t?t.type_:Wc(e)?1:Hc(e)?2:Uc(e)?3:0}var _y=(e,t,n=Us(e))=>n===2?e.has(t):gt[Fc].hasOwnProperty.call(e,t),zf=(e,t,n=Us(e))=>n===2?e.get(t):e[t],Ml=(e,t,n,r=Us(e))=>{r===2?e.set(t,n):r===3?e.add(n):e[t]=n};function zR(e,t){return e===t?e!==0||1/e===1/t:e!==e&&t!==t}var Wc=Array.isArray,Hc=e=>e instanceof Map,Uc=e=>e instanceof Set,Wh=e=>typeof e=="object",ho=e=>typeof e=="function",Zu=e=>typeof e=="boolean";function MR(e){const t=+e;return Number.isInteger(t)&&String(t)===e}var Sn=e=>e.copy_||e.base_,Hh=e=>e.modified_?e.copy_:e.base_;function Mf(e,t){if(Hc(e))return new Map(e);if(Uc(e))return new Set(e);if(Wc(e))return Array[Fc].slice.call(e);const n=Jw(e);if(t===!0||t==="class_only"&&!n){const r=gt.getOwnPropertyDescriptors(e);delete r[et];let o=Reflect.ownKeys(r);for(let i=0;i<o.length;i++){const s=o[i],a=r[s];a[Xa]===!1&&(a[Xa]=!0,a[Af]=!0),(a.get||a.set)&&(r[s]={[Af]:!0,[Xa]:!0,[zl]:a[zl],[$s]:e[s]})}return gt.create(Jo(e),r)}else{const r=Jo(e);if(r!==null&&n)return{...e};const o=gt.create(r);return gt.assign(o,e)}}function Uh(e,t=!1){return Gc(e)||An(e)||!qt(e)||(Us(e)>1&&gt.defineProperties(e,{set:xa,add:xa,clear:xa,delete:xa}),gt.freeze(e),t&&Vc(e,(n,r)=>{Uh(r,!0)},!1)),e}function LR(){Ft(2)}var xa={[$s]:LR};function Gc(e){return e===null||!Wh(e)?!0:gt.isFrozen(e)}var Ll="MapSet",Lf="Patches",Ny="ArrayMethods",eb={};function Xr(e){const t=eb[e];return t||Ft(0,e),t}var Ty=e=>!!eb[e],Es,tb=()=>Es,IR=(e,t)=>({drafts_:[],parent_:e,immer_:t,canAutoFreeze_:!0,unfinalizedDrafts_:0,handledSet_:new Set,processedForPatches_:new Set,mapSetPlugin_:Ty(Ll)?Xr(Ll):void 0,arrayMethodsPlugin_:Ty(Ny)?Xr(Ny):void 0});function Oy(e,t){t&&(e.patchPlugin_=Xr(Lf),e.patches_=[],e.inversePatches_=[],e.patchListener_=t)}function If(e){Df(e),e.drafts_.forEach(DR),e.drafts_=null}function Df(e){e===Es&&(Es=e.parent_)}var Ay=e=>Es=IR(Es,e);function DR(e){const t=e[et];t.type_===0||t.type_===1?t.revoke_():t.revoked_=!0}function zy(e,t){t.unfinalizedDrafts_=t.drafts_.length;const n=t.drafts_[0];if(e!==void 0&&e!==n){n[et].modified_&&(If(t),Ft(4)),qt(e)&&(e=My(t,e));const{patchPlugin_:o}=t;o&&o.generateReplacementPatches_(n[et].base_,e,t)}else e=My(t,n);return BR(t,e,!0),If(t),t.patches_&&t.patchListener_(t.patches_,t.inversePatches_),e!==Zw?e:void 0}function My(e,t){if(Gc(t))return t;const n=t[et];if(!n)return Il(t,e.handledSet_,e);if(!Xc(n,e))return t;if(!n.modified_)return n.base_;if(!n.finalized_){const{callbacks_:r}=n;if(r)for(;r.length>0;)r.pop()(e);ob(n,e)}return n.copy_}function BR(e,t,n=!1){!e.parent_&&e.immer_.autoFreeze_&&e.canAutoFreeze_&&Uh(t,n)}function nb(e){e.finalized_=!0,e.scope_.unfinalizedDrafts_--}var Xc=(e,t)=>e.scope_===t,FR=[];function rb(e,t,n,r){const o=Sn(e),i=e.type_;if(r!==void 0&&zf(o,r,i)===t){Ml(o,r,n,i);return}if(!e.draftLocations_){const a=e.draftLocations_=new Map;Vc(o,(l,u)=>{if(An(u)){const d=a.get(u)||[];d.push(l),a.set(u,d)}})}const s=e.draftLocations_.get(t)??FR;for(const a of s)Ml(o,a,n,i)}function VR(e,t,n){e.callbacks_.push(function(o){var a;const i=t;if(!i||!Xc(i,o))return;(a=o.mapSetPlugin_)==null||a.fixSetContents(i);const s=Hh(i);rb(e,i.draft_??i,s,n),ob(i,o)})}function ob(e,t){var r;if(e.modified_&&!e.finalized_&&(e.type_===3||e.type_===1&&e.allIndicesReassigned_||(((r=e.assigned_)==null?void 0:r.size)??0)>0)){const{patchPlugin_:o}=t;if(o){const i=o.getPath(e);i&&o.generatePatches_(e,i,t)}nb(e)}}function WR(e,t,n){const{scope_:r}=e;if(An(n)){const o=n[et];Xc(o,r)&&o.callbacks_.push(function(){Qa(e);const s=Hh(o);rb(e,n,s,t)})}else qt(n)&&e.callbacks_.push(function(){const i=Sn(e);e.type_===3?i.has(n)&&Il(n,r.handledSet_,r):zf(i,t,e.type_)===n&&r.drafts_.length>1&&(e.assigned_.get(t)??!1)===!0&&e.copy_&&Il(zf(e.copy_,t,e.type_),r.handledSet_,r)})}function Il(e,t,n){return!n.immer_.autoFreeze_&&n.unfinalizedDrafts_<1||An(e)||t.has(e)||!qt(e)||Gc(e)||(t.add(e),Vc(e,(r,o)=>{if(An(o)){const i=o[et];if(Xc(i,n)){const s=Hh(i);Ml(e,r,s,e.type_),nb(i)}}else qt(o)&&Il(o,t,n)})),e}function HR(e,t){const n=Wc(e),r={type_:n?1:0,scope_:t?t.scope_:tb(),modified_:!1,finalized_:!1,assigned_:void 0,parent_:t,base_:e,draft_:null,copy_:null,revoke_:null,isManual_:!1,callbacks_:void 0};let o=r,i=Dl;n&&(o=[r],i=Ps);const{revoke:s,proxy:a}=Proxy.revocable(o,i);return r.draft_=a,r.revoke_=s,[a,r]}var Dl={get(e,t){if(t===et)return e;let n=e.scope_.arrayMethodsPlugin_;const r=e.type_===1&&typeof t=="string";if(r&&n!=null&&n.isArrayOperationMethod(t))return n.createMethodInterceptor(e,t);const o=Sn(e);if(!_y(o,t,e.type_))return UR(e,o,t);const i=o[t];if(e.finalized_||!qt(i)||r&&e.operationMethod&&(n!=null&&n.isMutatingArrayMethod(e.operationMethod))&&MR(t))return i;if(i===Ju(e.base_,t)){Qa(e);const s=e.type_===1?+t:t,a=Ff(e.scope_,i,e,s);return e.copy_[s]=a}return i},has(e,t){return t in Sn(e)},ownKeys(e){return Reflect.ownKeys(Sn(e))},set(e,t,n){const r=ib(Sn(e),t);if(r!=null&&r.set)return r.set.call(e.draft_,n),!0;if(!e.modified_){const o=Ju(Sn(e),t),i=o==null?void 0:o[et];if(i&&i.base_===n)return e.copy_[t]=n,e.assigned_.set(t,!1),!0;if(zR(n,o)&&(n!==void 0||_y(e.base_,t,e.type_)))return!0;Qa(e),Bf(e)}return e.copy_[t]===n&&(n!==void 0||t in e.copy_)||Number.isNaN(n)&&Number.isNaN(e.copy_[t])||(e.copy_[t]=n,e.assigned_.set(t,!0),WR(e,t,n)),!0},deleteProperty(e,t){return Qa(e),Ju(e.base_,t)!==void 0||t in e.base_?(e.assigned_.set(t,!1),Bf(e)):e.assigned_.delete(t),e.copy_&&delete e.copy_[t],!0},getOwnPropertyDescriptor(e,t){const n=Sn(e),r=Reflect.getOwnPropertyDescriptor(n,t);return r&&{[Xa]:!0,[Af]:e.type_!==1||t!=="length",[zl]:r[zl],[$s]:n[t]}},defineProperty(){Ft(11)},getPrototypeOf(e){return Jo(e.base_)},setPrototypeOf(){Ft(12)}},Ps={};for(let e in Dl){let t=Dl[e];Ps[e]=function(){const n=arguments;return n[0]=n[0][0],t.apply(this,n)}}Ps.deleteProperty=function(e,t){return Ps.set.call(this,e,t,void 0)};Ps.set=function(e,t,n){return Dl.set.call(this,e[0],t,n,e[0])};function Ju(e,t){const n=e[et];return(n?Sn(n):e)[t]}function UR(e,t,n){var o;const r=ib(t,n);return r?$s in r?r[$s]:(o=r.get)==null?void 0:o.call(e.draft_):void 0}function ib(e,t){if(!(t in e))return;let n=Jo(e);for(;n;){const r=Object.getOwnPropertyDescriptor(n,t);if(r)return r;n=Jo(n)}}function Bf(e){e.modified_||(e.modified_=!0,e.parent_&&Bf(e.parent_))}function Qa(e){e.copy_||(e.assigned_=new Map,e.copy_=Mf(e.base_,e.scope_.immer_.useStrictShallowCopy_))}var GR=class{constructor(e){this.autoFreeze_=!0,this.useStrictShallowCopy_=!1,this.useStrictIteration_=!1,this.produce=(t,n,r)=>{if(ho(t)&&!ho(n)){const i=n;n=t;const s=this;return function(l=i,...u){return s.produce(l,d=>n.call(this,d,...u))}}ho(n)||Ft(6),r!==void 0&&!ho(r)&&Ft(7);let o;if(qt(t)){const i=Ay(this),s=Ff(i,t,void 0);let a=!0;try{o=n(s),a=!1}finally{a?If(i):Df(i)}return Oy(i,r),zy(o,i)}else if(!t||!Wh(t)){if(o=n(t),o===void 0&&(o=t),o===Zw&&(o=void 0),this.autoFreeze_&&Uh(o,!0),r){const i=[],s=[];Xr(Lf).generateReplacementPatches_(t,o,{patches_:i,inversePatches_:s}),r(i,s)}return o}else Ft(1,t)},this.produceWithPatches=(t,n)=>{if(ho(t))return(s,...a)=>this.produceWithPatches(s,l=>t(l,...a));let r,o;return[this.produce(t,n,(s,a)=>{r=s,o=a}),r,o]},Zu(e==null?void 0:e.autoFreeze)&&this.setAutoFreeze(e.autoFreeze),Zu(e==null?void 0:e.useStrictShallowCopy)&&this.setUseStrictShallowCopy(e.useStrictShallowCopy),Zu(e==null?void 0:e.useStrictIteration)&&this.setUseStrictIteration(e.useStrictIteration)}createDraft(e){qt(e)||Ft(8),An(e)&&(e=XR(e));const t=Ay(this),n=Ff(t,e,void 0);return n[et].isManual_=!0,Df(t),n}finishDraft(e,t){const n=e&&e[et];(!n||!n.isManual_)&&Ft(9);const{scope_:r}=n;return Oy(r,t),zy(void 0,r)}setAutoFreeze(e){this.autoFreeze_=e}setUseStrictShallowCopy(e){this.useStrictShallowCopy_=e}setUseStrictIteration(e){this.useStrictIteration_=e}shouldUseStrictIteration(){return this.useStrictIteration_}applyPatches(e,t){let n;for(n=t.length-1;n>=0;n--){const o=t[n];if(o.path.length===0&&o.op==="replace"){e=o.value;break}}n>-1&&(t=t.slice(n+1));const r=Xr(Lf).applyPatches_;return An(e)?r(e,t):this.produce(e,o=>r(o,t))}};function Ff(e,t,n,r){const[o,i]=Hc(t)?Xr(Ll).proxyMap_(t,n):Uc(t)?Xr(Ll).proxySet_(t,n):HR(t,n);return((n==null?void 0:n.scope_)??tb()).drafts_.push(o),i.callbacks_=(n==null?void 0:n.callbacks_)??[],i.key_=r,n&&r!==void 0?VR(n,i,r):i.callbacks_.push(function(l){var d;(d=l.mapSetPlugin_)==null||d.fixSetContents(i);const{patchPlugin_:u}=l;i.modified_&&u&&u.generatePatches_(i,[],l)}),o}function XR(e){return An(e)||Ft(10,e),sb(e)}function sb(e){if(!qt(e)||Gc(e))return e;const t=e[et];let n,r=!0;if(t){if(!t.modified_)return t.base_;t.finalized_=!0,n=Mf(e,t.scope_.immer_.useStrictShallowCopy_),r=t.scope_.immer_.shouldUseStrictIteration()}else n=Mf(e,!0);return Vc(n,(o,i)=>{Ml(n,o,sb(i))},r),t&&(t.finalized_=!1),n}var QR=new GR,ab=QR.produce;function lb(e){return({dispatch:n,getState:r})=>o=>i=>typeof i=="function"?i(n,r,e):o(i)}var YR=lb(),KR=lb,qR=typeof window<"u"&&window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__?window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__:function(){if(arguments.length!==0)return typeof arguments[0]=="object"?Ol:Ol.apply(null,arguments)};function Ly(e,t){function n(...r){if(t){let o=t(...r);if(!o)throw new Error(Pn(0));return{type:e,payload:o.payload,..."meta"in o&&{meta:o.meta},..."error"in o&&{error:o.error}}}return{type:e,payload:r[0]}}return n.toString=()=>`${e}`,n.type=e,n.match=r=>OR(r)&&r.type===e,n}var cb=class Vi extends Array{constructor(...t){super(...t),Object.setPrototypeOf(this,Vi.prototype)}static get[Symbol.species](){return Vi}concat(...t){return super.concat.apply(this,t)}prepend(...t){return t.length===1&&Array.isArray(t[0])?new Vi(...t[0].concat(this)):new Vi(...t.concat(this))}};function Iy(e){return qt(e)?ab(e,()=>{}):e}function wa(e,t,n){return e.has(t)?e.get(t):e.set(t,n(t)).get(t)}function ZR(e){return typeof e=="boolean"}var JR=()=>function(t){const{thunk:n=!0,immutableCheck:r=!0,serializableCheck:o=!0,actionCreatorCheck:i=!0}=t??{};let s=new cb;return n&&(ZR(n)?s.push(YR):s.push(KR(n.extraArgument))),s},e_="RTK_autoBatch",Dy=e=>t=>{setTimeout(t,e)},t_=(e,t)=>n=>{let r=!1;const o=()=>{r||(r=!0,cancelAnimationFrame(i),clearTimeout(s),n())},i=e(o),s=setTimeout(o,t)},n_=(e={type:"raf"})=>t=>(...n)=>{const r=t(...n);let o=!0,i=!1,s=!1;const a=new Set,l=e.type==="tick"?queueMicrotask:e.type==="raf"?typeof window<"u"&&window.requestAnimationFrame?t_(window.requestAnimationFrame,100):Dy(10):e.type==="callback"?e.queueNotification:Dy(e.timeout),u=()=>{s=!1,i&&(i=!1,a.forEach(d=>d()))};return Object.assign({},r,{subscribe(d){const f=()=>o&&d(),p=r.subscribe(f);return a.add(d),()=>{p(),a.delete(d)}},dispatch(d){var f;try{return o=!((f=d==null?void 0:d.meta)!=null&&f[e_]),i=!o,i&&(s||(s=!0,l(u))),r.dispatch(d)}finally{o=!0}}})},r_=e=>function(n){const{autoBatch:r=!0}=n??{};let o=new cb(e);return r&&o.push(n_(typeof r=="object"?r:void 0)),o};function o_(e){const t=JR(),{reducer:n=void 0,middleware:r,devTools:o=!0,preloadedState:i=void 0,enhancers:s=void 0}=e||{};let a;if(typeof n=="function")a=n;else if(Vh(n))a=NR(n);else throw new Error(Pn(1));let l;typeof r=="function"?l=r(t):l=t();let u=Ol;o&&(u=qR({trace:!1,...typeof o=="object"&&o}));const d=TR(...l),f=r_(d);let p=typeof s=="function"?s(f):f();const h=u(...p);return qw(a,i,h)}function ub(e){const t={},n=[];let r;const o={addCase(i,s){const a=typeof i=="string"?i:i.type;if(!a)throw new Error(Pn(28));if(a in t)throw new Error(Pn(29));return t[a]=s,o},addAsyncThunk(i,s){return s.pending&&(t[i.pending.type]=s.pending),s.rejected&&(t[i.rejected.type]=s.rejected),s.fulfilled&&(t[i.fulfilled.type]=s.fulfilled),s.settled&&n.push({matcher:i.settled,reducer:s.settled}),o},addMatcher(i,s){return n.push({matcher:i,reducer:s}),o},addDefaultCase(i){return r=i,o}};return e(o),[t,n,r]}function i_(e){return typeof e=="function"}function s_(e,t){let[n,r,o]=ub(t),i;if(i_(e))i=()=>Iy(e());else{const a=Iy(e);i=()=>a}function s(a=i(),l){let u=[n[l.type],...r.filter(({matcher:d})=>d(l)).map(({reducer:d})=>d)];return u.filter(d=>!!d).length===0&&(u=[o]),u.reduce((d,f)=>{if(f)if(An(d)){const h=f(d,l);return h===void 0?d:h}else{if(qt(d))return ab(d,p=>f(p,l));{const p=f(d,l);if(p===void 0){if(d===null)return d;throw Error("A case reducer on a non-draftable value must not return undefined")}return p}}return d},a)}return s.getInitialState=i,s}var a_=Symbol.for("rtk-slice-createasyncthunk");function l_(e,t){return`${e}/${t}`}function c_({creators:e}={}){var n;const t=(n=e==null?void 0:e.asyncThunk)==null?void 0:n[a_];return function(o){const{name:i,reducerPath:s=i}=o;if(!i)throw new Error(Pn(11));const a=(typeof o.reducers=="function"?o.reducers(d_()):o.reducers)||{},l=Object.keys(a),u={sliceCaseReducersByName:{},sliceCaseReducersByType:{},actionCreators:{},sliceMatchers:[]},d={addCase(b,C){const j=typeof b=="string"?b:b.type;if(!j)throw new Error(Pn(12));if(j in u.sliceCaseReducersByType)throw new Error(Pn(13));return u.sliceCaseReducersByType[j]=C,d},addMatcher(b,C){return u.sliceMatchers.push({matcher:b,reducer:C}),d},exposeAction(b,C){return u.actionCreators[b]=C,d},exposeCaseReducer(b,C){return u.sliceCaseReducersByName[b]=C,d}};l.forEach(b=>{const C=a[b],j={reducerName:b,type:l_(i,b),createNotation:typeof o.reducers=="function"};p_(C)?m_(j,C,d,t):f_(j,C,d)});function f(){const[b={},C=[],j=void 0]=typeof o.extraReducers=="function"?ub(o.extraReducers):[o.extraReducers],$={...b,...u.sliceCaseReducersByType};return s_(o.initialState,E=>{for(let R in $)E.addCase(R,$[R]);for(let R of u.sliceMatchers)E.addMatcher(R.matcher,R.reducer);for(let R of C)E.addMatcher(R.matcher,R.reducer);j&&E.addDefaultCase(j)})}const p=b=>b,h=new Map,x=new WeakMap;let w;function S(b,C){return w||(w=f()),w(b,C)}function g(){return w||(w=f()),w.getInitialState()}function m(b,C=!1){function j(E){let R=E[b];return typeof R>"u"&&C&&(R=wa(x,j,g)),R}function $(E=p){const R=wa(h,C,()=>new WeakMap);return wa(R,E,()=>{const _={};for(const[D,I]of Object.entries(o.selectors??{}))_[D]=u_(I,E,()=>wa(x,E,g),C);return _})}return{reducerPath:b,getSelectors:$,get selectors(){return $(j)},selectSlice:j}}const v={name:i,reducer:S,actions:u.actionCreators,caseReducers:u.sliceCaseReducersByName,getInitialState:g,...m(s),injectInto(b,{reducerPath:C,...j}={}){const $=C??s;return b.inject({reducerPath:$,reducer:S},j),{...v,...m($,!0)}}};return v}}function u_(e,t,n,r){function o(i,...s){let a=t(i);return typeof a>"u"&&r&&(a=n()),e(a,...s)}return o.unwrapped=e,o}var Qc=c_();function d_(){function e(t,n){return{_reducerDefinitionType:"asyncThunk",payloadCreator:t,...n}}return e.withTypes=()=>e,{reducer(t){return Object.assign({[t.name](...n){return t(...n)}}[t.name],{_reducerDefinitionType:"reducer"})},preparedReducer(t,n){return{_reducerDefinitionType:"reducerWithPrepare",prepare:t,reducer:n}},asyncThunk:e}}function f_({type:e,reducerName:t,createNotation:n},r,o){let i,s;if("reducer"in r){if(n&&!h_(r))throw new Error(Pn(17));i=r.reducer,s=r.prepare}else i=r;o.addCase(e,i).exposeCaseReducer(t,i).exposeAction(t,s?Ly(e,s):Ly(e))}function p_(e){return e._reducerDefinitionType==="asyncThunk"}function h_(e){return e._reducerDefinitionType==="reducerWithPrepare"}function m_({type:e,reducerName:t},n,r,o){if(!o)throw new Error(Pn(18));const{payloadCreator:i,fulfilled:s,pending:a,rejected:l,settled:u,options:d}=n,f=o(e,i,d);r.exposeAction(t,f),s&&r.addCase(f.fulfilled,s),a&&r.addCase(f.pending,a),l&&r.addCase(f.rejected,l),u&&r.addMatcher(f.settled,u),r.exposeCaseReducer(t,{fulfilled:s||ba,pending:a||ba,rejected:l||ba,settled:u||ba})}function ba(){}function Pn(e){return`Minified Redux Toolkit error #${e}; visit https://redux-toolkit.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `}const g_={sidebarOpen:!0,themeMode:"light",activeView:"dashboard"},db=Qc({name:"ui",initialState:g_,reducers:{toggleSidebar(e){e.sidebarOpen=!e.sidebarOpen},setSidebarOpen(e,t){e.sidebarOpen=t.payload},toggleTheme(e){e.themeMode=e.themeMode==="light"?"dark":"light"},setThemeMode(e,t){e.themeMode=t.payload},setActiveView(e,t){e.activeView=t.payload}}}),{toggleSidebar:By,setSidebarOpen:NO,toggleTheme:y_,setThemeMode:TO,setActiveView:$n}=db.actions,v_=db.reducer,x_=[{id:"desk-1",name:"Hot Desk A1",type:"hot-desk",status:"available",pricePerHour:15},{id:"desk-2",name:"Hot Desk A2",type:"hot-desk",status:"occupied",pricePerHour:15,currentMemberId:"m-1"},{id:"desk-3",name:"Hot Desk A3",type:"hot-desk",status:"available",pricePerHour:15},{id:"desk-4",name:"Dedicated Desk B1",type:"dedicated-desk",status:"occupied",pricePerHour:25,currentMemberId:"m-2"},{id:"desk-5",name:"Dedicated Desk B2",type:"dedicated-desk",status:"maintenance",pricePerHour:25},{id:"desk-6",name:"Dedicated Desk B3",type:"dedicated-desk",status:"available",pricePerHour:25},{id:"room-1",name:"Boardroom Echo",type:"meeting-room",status:"available",pricePerHour:60},{id:"room-2",name:"Focus Room Alpha",type:"meeting-room",status:"occupied",pricePerHour:40,currentMemberId:"m-3"}],w_=[{id:"room-1-rect",type:"rect",left:60,top:40,width:180,height:120,scaleX:1,scaleY:1,angle:0,fill:"rgba(234, 88, 12, 0.15)",name:"Boardroom Echo"},{id:"room-2-rect",type:"rect",left:450,top:40,width:150,height:100,scaleX:1,scaleY:1,angle:0,fill:"rgba(59, 130, 246, 0.15)",name:"Focus Room Alpha"},{id:"desk-1-circ",type:"circle",left:100,top:220,width:60,height:60,scaleX:1,scaleY:1,angle:0,fill:"rgba(16, 185, 129, 0.2)",name:"Hot Desk A1"},{id:"desk-2-circ",type:"circle",left:220,top:220,width:60,height:60,scaleX:1,scaleY:1,angle:0,fill:"rgba(239, 68, 68, 0.2)",name:"Hot Desk A2"},{id:"desk-3-circ",type:"circle",left:340,top:220,width:60,height:60,scaleX:1,scaleY:1,angle:0,fill:"rgba(16, 185, 129, 0.2)",name:"Hot Desk A3"}],b_={desks:x_,canvasObjects:w_},fb=Qc({name:"workspace",initialState:b_,reducers:{addDesk(e,t){e.desks.push(t.payload)},updateDesk(e,t){const n=e.desks.findIndex(r=>r.id===t.payload.id);n!==-1&&(e.desks[n]={...e.desks[n],...t.payload})},removeDesk(e,t){e.desks=e.desks.filter(n=>n.id!==t.payload)},setCanvasObjects(e,t){e.canvasObjects=t.payload},clearCanvas(e){e.canvasObjects=[]}}}),{addDesk:OO,updateDesk:AO,removeDesk:zO,setCanvasObjects:MO,clearCanvas:LO}=fb.actions,S_=fb.reducer,C_=[{id:"b-1",deskId:"desk-2",deskName:"Hot Desk A2",memberName:"Alex Rivera",memberEmail:"alex@example.com",startTime:"2026-06-15T09:00:00Z",endTime:"2026-06-15T17:00:00Z",purpose:"Daily workspace use",amount:120},{id:"b-2",deskId:"desk-4",deskName:"Dedicated Desk B1",memberName:"Sarah Jenkins",memberEmail:"sarah.j@example.com",startTime:"2026-06-15T10:00:00Z",endTime:"2026-06-15T18:00:00Z",purpose:"Dedicated software engineering",amount:200},{id:"b-3",deskId:"room-2",deskName:"Focus Room Alpha",memberName:"David Chen",memberEmail:"d.chen@example.com",startTime:"2026-06-15T13:00:00Z",endTime:"2026-06-15T15:00:00Z",purpose:"Client presentation call",amount:80},{id:"b-4",deskId:"room-1",deskName:"Boardroom Echo",memberName:"Quantum Corp",memberEmail:"meetings@quantum.co",startTime:"2026-06-16T10:00:00Z",endTime:"2026-06-16T12:00:00Z",purpose:"Quarterly board review",amount:120}],k_={bookings:C_},pb=Qc({name:"booking",initialState:k_,reducers:{addBooking(e,t){e.bookings.push(t.payload)},updateBooking(e,t){const n=e.bookings.findIndex(r=>r.id===t.payload.id);n!==-1&&(e.bookings[n]={...e.bookings[n],...t.payload})},removeBooking(e,t){e.bookings=e.bookings.filter(n=>n.id!==t.payload)},reallocateDesk(e,t){const n=e.bookings.findIndex(r=>r.id===t.payload.bookingId);n!==-1&&(e.bookings[n].deskId=t.payload.deskId,e.bookings[n].deskName=t.payload.deskName)}}}),{addBooking:hb,updateBooking:IO,removeBooking:j_,reallocateDesk:DO}=pb.actions,$_=pb.reducer,E_=[{id:"kinetic-hub",name:"The Kinetic Hub",type:"Coworking",rating:4.9,reviewsCount:124,distance:"0.4 mi",area:"Midtown Innovation District",address:"Midtown Innovation District, London, Floor 14",wifiSpeed:"450 Mbps",occupancyStatus:"Plenty of Seats",occupancyColor:"success",about:"Designed specifically for the flow state. Located in the heart of the Shoreditch business district, our floor-14 sanctuary combines high-performance technology with organic design elements. Whether you need a focused sprint in our soundproofed booths or a collaborative afternoon in the atrium, our spaces adapt to your professional rhythm.",image:"https://lh3.googleusercontent.com/aida-public/AB6AXuB3InIJBQ6hBJm8I3ni8WsxVsUkWAUuNglsqfi0Vyo3bzc2khPnEYzmvR_C9_GitdbMMwKJOGCw-x9KdmnoX4x8Uy3CX4uE1DIXMr0zDJy29TeSpvFS_g6jvMQRWg6ZN5Rl15OfUqVFA8hGGSAsxQHDiLLuIqCRzfhKIqnmvlZDpVreT_U2DIoEf3fDz-dSKk2mK66WmYmMLVb1YR_ccfAyPgcKhdencpg4HgbucGUSTI2BoRDffbiV1j_mx0JtgPyHoT-m2Pkh",gallery:["https://lh3.googleusercontent.com/aida-public/AB6AXuCK6hmX4jej9Otc6RSDTTJdqnUQr7hnNyBaL4PVYR15XTyE5EczQ3gY9CIqRvd6jiUGG8Zw3L1dM4ohIMbbDXNozG-DyC746GG6OEcEBe6gDHdOCp3Q07vOfHN6Hp3N_hQpSvKITb7y8hNNfL-ZVPDNUkbarrFsckMvhM368U-CYVeJZ4txdrfoyQ2bOEk1TLzQrvGpI1JJiYt5Rv8bINUJ0JOJCdkworILCDH8yzNazJLwfk14_wfTnutPPPNo8RR23DwPjfWi","https://lh3.googleusercontent.com/aida-public/AB6AXuCcO6CkYW2I8MNphpnV7lpuPxULO0T0bGe85JPO5OkJpRkVUJJ4DFNR-SMa9UQCrt9P-m4s6i-mLJWaWU2y3xvraNKRXAVgFkyGTl84zCB8fj8TjoExzj-ilCOnUyJOEzEnSYbvq8eAna20x9-cewdjFI98pJ1IvR9h7zJDlPk2nk_RW2Ejz1UCNwcAOEOAV3BPgVrJVQTqru9jSHhNughjzvigtO27OSvBtLc3kShRVEZXK3Bj1n4wpK-_8It0zZmaQS3ORIwz","https://lh3.googleusercontent.com/aida-public/AB6AXuDIJj25zqOqrfCZFUWemFjRu4azRQjOEis8o9K5Jf-gCwT7odcYjZjgJhRcwU1L-C67DxPaTim1a9ExopV93ptKRyB34-8jTF-UKmIpcCbX4fp8HYMXdnzn7L6B1gXGSS2IlHZ5qVYUDbpDGfjKO60VaT5isbykX_iwxnNAQTdLonNuFnaYbOmdAC0MJ4lnzOVVu9Lowpfc1JUCNu6bAX_ggUI9QaGS0JbWMoAvQqjH6SV8-My2o0q_eWD6rOy_efzRhUMXcj6r","https://lh3.googleusercontent.com/aida-public/AB6AXuAfc1rngHI0z5mWTWlnWuhaVDZSEcsvP9UNQYuuzN5i2cW6g-Q4Uk6lEybwmraHYMrUEKK4jAWBnaOa6EPgnhz_p6-w996kXcA8At5lRL3D3_qcGN_sNkH7xx61_KyOOQN35jb-UXpa8R2uozj6ckRwXicWToIwID-HB8ZrAEqyeRnHLjV3G2XWCC1IS1g-pXGzYxaHd1eLsRURIeoEEf9VIoLUEpfL8hPuX-uahwxfTuwDPItViw1ceKi7mHE696NIUZ5LICEt"],amenities:[{name:"Giga-WiFi",icon:"wifi_tethering",detail:"1.2 Gbps Dedicated"},{name:"Ergonomic",icon:"chair_alt",detail:"Herman Miller Chairs"},{name:"Private Booths",icon:"meeting_room",detail:"Soundproofed"},{name:"Barista Bar",icon:"coffee",detail:"Unlimited Brews"}],reviews:[{reviewerName:"Marcus Sterling",role:"Software Engineer",rating:5,timeAgo:"2 days ago",comment:"The internet speed here is genuinely insane. I was able to push several Docker images in seconds. The coffee is top-tier too.",avatarText:"MS",images:["https://lh3.googleusercontent.com/aida-public/AB6AXuCzqHla_2IksoCNmpFYSL2y9dDsJxbQkgkHR9zhPDbr10B46hSSHZVfh9JEkg46z5a_OEwOVTMKdUevSfGbd_x02EkCiFqKapimcmJUzgpGx2z9CRkJwh_2-DcPweoN5MUizVeDAKrB5sC80tq07mJ_auP1-qdmpaLe0il7OJseTP0OiB9vBmKl4sxzu-pQURPvUqkdiOcyy8TqBE6jpTJKOIcufbp5iVH_kidgQ_69imQZWzsqRN0wxJ_7VtAjq8N9nZkM23GB","https://lh3.googleusercontent.com/aida-public/AB6AXuDVGTfWG6aDQou7AlwKE0wbbQpahXt3-_ALiQWdxs8wmbt2RS3Xqar77ExYrjJ5Gno41wfkOmWHc7x2zcoRIwjQpxEOhLStC9xGAC0tvlRxogjBpk2eM6VUJ7BMlAUxzTboGHAbLXfja9UQ3_QpsraiZckOaqlA_96NApeCNb6-gaWyguMmluYxMNdxc37_mepUKDUfoi6-mf_TRl7XlAm3VrFH0Vn4wj0OPma21WuDjvHrRGmKitAIVVqFvG7BN3roj8_EfGi0"]},{reviewerName:"Angela Liu",role:"Product Designer",rating:4,timeAgo:"1 week ago",comment:"Found the focus booths perfect for deep work sessions. The air quality and lighting are surprisingly comfortable for 6+ hour stays.",avatarText:"AL"}],latitude:40,longitude:50,markerIcon:"rocket_launch",saved:!0,busynessData:[20,35,60,85,95,80,70,55,40,30,20,10]},{id:"brew-byte",name:"Brew & Byte",type:"Cafe",rating:4.7,reviewsCount:89,distance:"0.8 mi",area:"Downtown District",address:"102 Broadway St, New York, NY",wifiSpeed:"85 Mbps",occupancyStatus:"Moderately Busy",occupancyColor:"warning",about:"A cozy, high-end boutique cafe with warm amber lighting and exposed brick walls. Industrial-style hanging pendant lights illuminate dark wood tables where people are working on laptops. The scene is intimate and welcoming, featuring a premium espresso machine and minimalist decor.",image:"https://lh3.googleusercontent.com/aida-public/AB6AXuCbfr_I1RVGuZscs8VxptilXfZTmVMfc54_9e0Sk9BzptQ17-urDR6eqlau9Fzori7pPslR5vRFgHmrGSk79HawQ-bPOAYJLzBP6VnbejnlrR8hz3LXvzwjT2x0ruNKt0mPFwYDI60BHoFp_pTT9JyeQCXVt61pdb-4YorD9NDO46CFy3LSYdHpW5rrJlETyUv-31C0q3yuNLb_Nwwcjg8kLsMZNhH-q_GC0epnhQlsSbZsKr6-AiwxUF-GBulymeQGGlGJI4Gb",gallery:["https://lh3.googleusercontent.com/aida-public/AB6AXuCbfr_I1RVGuZscs8VxptilXfZTmVMfc54_9e0Sk9BzptQ17-urDR6eqlau9Fzori7pPslR5vRFgHmrGSk79HawQ-bPOAYJLzBP6VnbejnlrR8hz3LXvzwjT2x0ruNKt0mPFwYDI60BHoFp_pTT9JyeQCXVt61pdb-4YorD9NDO46CFy3LSYdHpW5rrJlETyUv-31C0q3yuNLb_Nwwcjg8kLsMZNhH-q_GC0epnhQlsSbZsKr6-AiwxUF-GBulymeQGGlGJI4Gb"],amenities:[{name:"Stable WiFi",icon:"wifi",detail:"85 Mbps Verified"},{name:"Power Outlets",icon:"power",detail:"At window seats"},{name:"Fine Pastries",icon:"bakery_dining",detail:"Baked daily"},{name:"Specialty Coffee",icon:"local_cafe",detail:"Single origin"}],reviews:[{reviewerName:"John Doe",role:"Freelance Writer",rating:5,timeAgo:"3 days ago",comment:"Great espresso, fast internet. The music is a bit loud but headphones solve that. Definitely coming back.",avatarText:"JD"}],latitude:55,longitude:35,markerIcon:"local_cafe",saved:!0,busynessData:[15,30,45,65,75,85,90,70,50,40,25,10]},{id:"nexus-hub",name:"The Nexus Hub",type:"Coworking",rating:4.8,reviewsCount:76,distance:"1.2 mi",area:"Tech Plaza",address:"Shibuya City, Tokyo, Japan",wifiSpeed:"210 Mbps",occupancyStatus:"Open Now",occupancyColor:"success",about:"An expansive industrial-style coworking loft with high ceilings and white-painted brick. The space is filled with ergonomic workstations, communal lounges, and glass-walled meeting rooms. A bright, airy atmosphere created by large skylights and minimalist furniture.",image:"https://lh3.googleusercontent.com/aida-public/AB6AXuD1wwDMtsJSkv6JMKOOXrXtGOBgUBHYgfy8o8yz0quIhhwlw3--rik6fNmP6ek4rd6JHLCMqoIMhvKLuEn7ETo21X-bdnFAQv9ZQv1ocoRwbQ0T_9zRygU2bzfX6daEl1ZOzg3LUMzJgqVPRRh91jwWUBC3f4Gv-0kG3Am5TL6NWa4QafaiI8j8nbberqX20cvU2LuhJew9VtRpwSzhiIJMzN9zAuCkO-9ZNYYJR2rtBTFU212_Zp__vDFFDLsWZ6qTvtKkrXnq",gallery:["https://lh3.googleusercontent.com/aida-public/AB6AXuD1wwDMtsJSkv6JMKOOXrXtGOBgUBHYgfy8o8yz0quIhhwlw3--rik6fNmP6ek4rd6JHLCMqoIMhvKLuEn7ETo21X-bdnFAQv9ZQv1ocoRwbQ0T_9zRygU2bzfX6daEl1ZOzg3LUMzJgqVPRRh91jwWUBC3f4Gv-0kG3Am5TL6NWa4QafaiI8j8nbberqX20cvU2LuhJew9VtRpwSzhiIJMzN9zAuCkO-9ZNYYJR2rtBTFU212_Zp__vDFFDLsWZ6qTvtKkrXnq"],amenities:[{name:"Fiber WiFi",icon:"wifi",detail:"210 Mbps stable"},{name:"Printing",icon:"print",detail:"Free b/w prints"},{name:"Coffee",icon:"coffee",detail:"Unlimited drip coffee"},{name:"Ergonomic Chair",icon:"chair_alt",detail:"Comfortable seating"}],reviews:[{reviewerName:"Hiroshi Sato",role:"Data Scientist",rating:4,timeAgo:"4 days ago",comment:"Spacious place with lots of natural light. Power sockets are everywhere. Fast WiFi.",avatarText:"HS"}],latitude:20,longitude:60,markerIcon:"business_center",saved:!1,busynessData:[10,25,40,50,60,70,75,80,60,45,30,15]},{id:"solitude-station",name:"Solitude Station",type:"Quiet Zone",rating:4.7,reviewsCount:43,distance:"2.1 mi",area:"Uptown Arts",address:"Uptown Arts, Chicago, IL",wifiSpeed:"120 Mbps",occupancyStatus:"Moderately Busy",occupancyColor:"warning",about:"An ultra-modern private study lounge designed as a quiet zone. It features sound-dampening acoustic panels in geometric patterns on the walls, individual work pods with warm task lighting, and premium leather seating. The environment is calm and serene, perfect for heads-down focused tasks.",image:"https://lh3.googleusercontent.com/aida-public/AB6AXuBJAaSabepFwYfs-yp5yDdnwH04X5rpdSUesrn3vEZ-tS8e54x5U077flgwhikmy447uRLD2TO4iExacKZHiOow3ufBZxgMTZTyp-ir1VRdmMhH3Jqghqte8VBhgiJn7fJjhFpwAigs5-4vRcVwP2SmMdUs08077TZqyBMdusb2DXK3Wsg5bcz7L8_VkdgrJ7mmtEWwGPMOwC_DlnMcSvDRSp_WCifk21mOXFuSGprQEu7cQjk0wHctOqF1i1ac2dhwSjGu3cLr",gallery:["https://lh3.googleusercontent.com/aida-public/AB6AXuBJAaSabepFwYfs-yp5yDdnwH04X5rpdSUesrn3vEZ-tS8e54x5U077flgwhikmy447uRLD2TO4iExacKZHiOow3ufBZxgMTZTyp-ir1VRdmMhH3Jqghqte8VBhgiJn7fJjhFpwAigs5-4vRcVwP2SmMdUs08077TZqyBMdusb2DXK3Wsg5bcz7L8_VkdgrJ7mmtEWwGPMOwC_DlnMcSvDRSp_WCifk21mOXFuSGprQEu7cQjk0wHctOqF1i1ac2dhwSjGu3cLr"],amenities:[{name:"Quiet Zone",icon:"volume_off",detail:"Silent environment"},{name:"Climate Control",icon:"ac_unit",detail:"Individually regulated"},{name:"Ergonomic Pod",icon:"chair_alt",detail:"Privacy partitions"},{name:"Secure Wi-Fi",icon:"vpn_lock",detail:"Encrypted network"}],reviews:[{reviewerName:"Clara Oswald",role:"Research Analyst",rating:5,timeAgo:"2 weeks ago",comment:"Absolutely perfect for writing reports. No distractions, silent neighbors. Speed is decent.",avatarText:"CO"}],latitude:70,longitude:25,markerIcon:"volume_off",saved:!0,busynessData:[5,10,20,45,60,50,40,55,65,30,15,5]}],P_={venues:E_},mb=Qc({name:"venues",initialState:P_,reducers:{addVenue(e,t){e.venues.push(t.payload)},toggleSaveVenue(e,t){const n=e.venues.find(r=>r.id===t.payload);n&&(n.saved=!n.saved)},updateOccupancy(e,t){const n=e.venues.find(r=>r.id===t.payload.id);n&&(n.occupancyStatus=t.payload.status,n.occupancyColor=t.payload.color)}}}),{addVenue:R_,toggleSaveVenue:gb,updateOccupancy:BO}=mb.actions,__=mb.reducer,N_=o_({reducer:{ui:v_,workspace:S_,booking:$_,venues:__}}),T_=["#fff7ed","#ffedd5","#fed7aa","#fdbb74","#fb923c","#f97316","#ea580c","#ca8a04","#a16207","#78350f"],O_={colors:{brand:T_},primaryColor:"brand",primaryShade:6,fontFamily:"var(--font-family-sans)",headings:{fontFamily:"var(--font-family-heading)",fontWeight:"700"},defaultRadius:"md",components:{Button:{defaultProps:{radius:"md"}},Card:{defaultProps:{radius:"lg",withBorder:!0}}}},yb={colors:{primary:"#3525cd",primaryContainer:"#4f46e5",onPrimary:"#ffffff",secondary:"#006c4a",secondaryContainer:"#82f5c1",onSecondary:"#ffffff",tertiary:"#684000",tertiaryContainer:"#885500",onTertiary:"#ffffff",background:"#faf8ff",onBackground:"#131b2e",surface:"#faf8ff",surfaceBright:"#faf8ff",surfaceDim:"#d2d9f4",surfaceContainerLowest:"#ffffff",surfaceContainerLow:"#f2f3ff",surfaceContainer:"#eaedff",surfaceContainerHigh:"#e2e7ff",surfaceContainerHighest:"#dae2fd",onSurface:"#131b2e",onSurfaceVariant:"#464555",inverseSurface:"#283044",inverseOnSurface:"#eef0ff",outline:"#777587",outlineVariant:"#c7c4d8",error:"#ba1a1a",errorContainer:"#ffdad6",onError:"#ffffff",text:"#131b2e",textMuted:"#464555",border:"#c7c4d8",sidebarBg:"#eaedff",sidebarText:"#464555",sidebarActive:"#3525cd",sidebarActiveBg:"#dae2fd",accent:"#3525cd",success:"#006c4a",warning:"#684000",danger:"#ba1a1a"},transitions:{default:"all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",slow:"all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"},shadows:{sm:"0 1px 3px rgba(0,0,0,0.05), 0 1px 2px rgba(0,0,0,0.1)",md:"0 4px 6px -1px rgba(0,0,0,0.05), 0 2px 4px -1px rgba(0,0,0,0.03)",lg:"0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -2px rgba(0,0,0,0.05)",glass:"0 8px 32px 0 rgba(31, 38, 135, 0.04)"}},A_={...yb,colors:{primary:"#8f85ff",primaryContainer:"#3525cd",onPrimary:"#ffffff",secondary:"#34d399",secondaryContainer:"#006c4a",onSecondary:"#ffffff",tertiary:"#fbbf24",tertiaryContainer:"#684000",onTertiary:"#ffffff",background:"#090d16",onBackground:"#f3f4f6",surface:"#0d1321",surfaceBright:"#182235",surfaceDim:"#090c15",surfaceContainerLowest:"#0d1321",surfaceContainerLow:"#151c2c",surfaceContainer:"#1c2538",surfaceContainerHigh:"#242f47",surfaceContainerHighest:"#2c3a56",onSurface:"#f3f4f6",onSurfaceVariant:"#9ca3af",inverseSurface:"#faf8ff",inverseOnSurface:"#131b2e",outline:"#9ca3af",outlineVariant:"#374151",error:"#f87171",errorContainer:"#7f1d1d",onError:"#ffffff",text:"#f3f4f6",textMuted:"#9ca3af",border:"#1f2937",sidebarBg:"#0d1321",sidebarText:"#9ca3af",sidebarActive:"#8f85ff",sidebarActiveBg:"#1c2538",accent:"#8f85ff",success:"#34d399",warning:"#fbbf24",danger:"#f87171"}};var vb={color:void 0,size:void 0,className:void 0,style:void 0,attr:void 0},Fy=oe.createContext&&oe.createContext(vb),z_=["attr","size","title"];function M_(e,t){if(e==null)return{};var n,r,o=L_(e,t);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);for(r=0;r<i.length;r++)n=i[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function L_(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}function Bl(){return Bl=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Bl.apply(null,arguments)}function Vy(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable})),n.push.apply(n,r)}return n}function Fl(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Vy(Object(n),!0).forEach(function(r){I_(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Vy(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function I_(e,t,n){return(t=D_(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function D_(e){var t=B_(e,"string");return typeof t=="symbol"?t:t+""}function B_(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function xb(e){return e&&e.map((t,n)=>oe.createElement(t.tag,Fl({key:n},t.attr),xb(t.child)))}function ee(e){return t=>oe.createElement(F_,Bl({attr:Fl({},e.attr)},t),xb(e.child))}function F_(e){var t=n=>{var{attr:r,size:o,title:i}=e,s=M_(e,z_),a=o||n.size||"1em",l;return n.className&&(l=n.className),e.className&&(l=(l?l+" ":"")+e.className),oe.createElement("svg",Bl({stroke:"currentColor",fill:"currentColor",strokeWidth:"0"},n.attr,r,s,{className:l,style:Fl(Fl({color:e.color||n.color},n.style),e.style),height:a,width:a,xmlns:"http://www.w3.org/2000/svg"}),i&&oe.createElement("title",null,i),e.children)};return Fy!==void 0?oe.createElement(Fy.Consumer,null,n=>t(n)):t(vb)}function wb(e){return ee({attr:{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},child:[{tag:"polygon",attr:{points:"13 2 3 14 12 14 11 22 21 10 12 10 13 2"},child:[]}]})(e)}function V_(e){return ee({attr:{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},child:[{tag:"circle",attr:{cx:"12",cy:"12",r:"10"},child:[]},{tag:"line",attr:{x1:"15",y1:"9",x2:"9",y2:"15"},child:[]},{tag:"line",attr:{x1:"9",y1:"9",x2:"15",y2:"15"},child:[]}]})(e)}function W_(e){return ee({attr:{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},child:[{tag:"path",attr:{d:"M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"},child:[]}]})(e)}function Vl(e){return ee({attr:{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},child:[{tag:"path",attr:{d:"M5 12.55a11 11 0 0 1 14.08 0"},child:[]},{tag:"path",attr:{d:"M1.42 9a16 16 0 0 1 21.16 0"},child:[]},{tag:"path",attr:{d:"M8.53 16.11a6 6 0 0 1 6.95 0"},child:[]},{tag:"line",attr:{x1:"12",y1:"20",x2:"12.01",y2:"20"},child:[]}]})(e)}function Vf(e){return ee({attr:{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},child:[{tag:"polygon",attr:{points:"11 5 6 9 2 9 2 15 6 15 11 19 11 5"},child:[]},{tag:"line",attr:{x1:"23",y1:"9",x2:"17",y2:"15"},child:[]},{tag:"line",attr:{x1:"17",y1:"9",x2:"23",y2:"15"},child:[]}]})(e)}function H_(e){return ee({attr:{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},child:[{tag:"path",attr:{d:"M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"},child:[]},{tag:"circle",attr:{cx:"9",cy:"7",r:"4"},child:[]},{tag:"path",attr:{d:"M23 21v-2a4 4 0 0 0-3-3.87"},child:[]},{tag:"path",attr:{d:"M16 3.13a4 4 0 0 1 0 7.75"},child:[]}]})(e)}function U_(e){return ee({attr:{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},child:[{tag:"path",attr:{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"},child:[]},{tag:"polyline",attr:{points:"17 8 12 3 7 8"},child:[]},{tag:"line",attr:{x1:"12",y1:"3",x2:"12",y2:"15"},child:[]}]})(e)}function ed(e){return ee({attr:{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},child:[{tag:"polyline",attr:{points:"23 6 13.5 15.5 8.5 10.5 1 18"},child:[]},{tag:"polyline",attr:{points:"17 6 23 6 23 12"},child:[]}]})(e)}function G_(e){return ee({attr:{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},child:[{tag:"path",attr:{d:"M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"},child:[]}]})(e)}function X_(e){return ee({attr:{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},child:[{tag:"circle",attr:{cx:"12",cy:"12",r:"5"},child:[]},{tag:"line",attr:{x1:"12",y1:"1",x2:"12",y2:"3"},child:[]},{tag:"line",attr:{x1:"12",y1:"21",x2:"12",y2:"23"},child:[]},{tag:"line",attr:{x1:"4.22",y1:"4.22",x2:"5.64",y2:"5.64"},child:[]},{tag:"line",attr:{x1:"18.36",y1:"18.36",x2:"19.78",y2:"19.78"},child:[]},{tag:"line",attr:{x1:"1",y1:"12",x2:"3",y2:"12"},child:[]},{tag:"line",attr:{x1:"21",y1:"12",x2:"23",y2:"12"},child:[]},{tag:"line",attr:{x1:"4.22",y1:"19.78",x2:"5.64",y2:"18.36"},child:[]},{tag:"line",attr:{x1:"18.36",y1:"5.64",x2:"19.78",y2:"4.22"},child:[]}]})(e)}function Wl(e){return ee({attr:{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},child:[{tag:"polygon",attr:{points:"12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"},child:[]}]})(e)}function bb(e){return ee({attr:{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},child:[{tag:"line",attr:{x1:"4",y1:"21",x2:"4",y2:"14"},child:[]},{tag:"line",attr:{x1:"4",y1:"10",x2:"4",y2:"3"},child:[]},{tag:"line",attr:{x1:"12",y1:"21",x2:"12",y2:"12"},child:[]},{tag:"line",attr:{x1:"12",y1:"8",x2:"12",y2:"3"},child:[]},{tag:"line",attr:{x1:"20",y1:"21",x2:"20",y2:"16"},child:[]},{tag:"line",attr:{x1:"20",y1:"12",x2:"20",y2:"3"},child:[]},{tag:"line",attr:{x1:"1",y1:"14",x2:"7",y2:"14"},child:[]},{tag:"line",attr:{x1:"9",y1:"8",x2:"15",y2:"8"},child:[]},{tag:"line",attr:{x1:"17",y1:"16",x2:"23",y2:"16"},child:[]}]})(e)}function Sb(e){return ee({attr:{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},child:[{tag:"circle",attr:{cx:"18",cy:"5",r:"3"},child:[]},{tag:"circle",attr:{cx:"6",cy:"12",r:"3"},child:[]},{tag:"circle",attr:{cx:"18",cy:"19",r:"3"},child:[]},{tag:"line",attr:{x1:"8.59",y1:"13.51",x2:"15.42",y2:"17.49"},child:[]},{tag:"line",attr:{x1:"15.41",y1:"6.51",x2:"8.59",y2:"10.49"},child:[]}]})(e)}function Q_(e){return ee({attr:{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},child:[{tag:"circle",attr:{cx:"11",cy:"11",r:"8"},child:[]},{tag:"line",attr:{x1:"21",y1:"21",x2:"16.65",y2:"16.65"},child:[]}]})(e)}function Y_(e){return ee({attr:{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},child:[{tag:"polyline",attr:{points:"6 9 6 2 18 2 18 9"},child:[]},{tag:"path",attr:{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"},child:[]},{tag:"rect",attr:{x:"6",y:"14",width:"12",height:"8"},child:[]}]})(e)}function K_(e){return ee({attr:{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},child:[{tag:"line",attr:{x1:"12",y1:"5",x2:"12",y2:"19"},child:[]},{tag:"line",attr:{x1:"5",y1:"12",x2:"19",y2:"12"},child:[]}]})(e)}function q_(e){return ee({attr:{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},child:[{tag:"circle",attr:{cx:"12",cy:"12",r:"10"},child:[]},{tag:"line",attr:{x1:"12",y1:"8",x2:"12",y2:"16"},child:[]},{tag:"line",attr:{x1:"8",y1:"12",x2:"16",y2:"12"},child:[]}]})(e)}function Cb(e){return ee({attr:{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},child:[{tag:"polygon",attr:{points:"3 11 22 2 13 21 11 13 3 11"},child:[]}]})(e)}function kb(e){return ee({attr:{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},child:[{tag:"circle",attr:{cx:"12",cy:"12",r:"1"},child:[]},{tag:"circle",attr:{cx:"19",cy:"12",r:"1"},child:[]},{tag:"circle",attr:{cx:"5",cy:"12",r:"1"},child:[]}]})(e)}function Z_(e){return ee({attr:{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},child:[{tag:"path",attr:{d:"M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"},child:[]}]})(e)}function J_(e){return ee({attr:{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},child:[{tag:"line",attr:{x1:"5",y1:"12",x2:"19",y2:"12"},child:[]}]})(e)}function eN(e){return ee({attr:{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},child:[{tag:"path",attr:{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"},child:[]}]})(e)}function Wy(e){return ee({attr:{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},child:[{tag:"line",attr:{x1:"3",y1:"12",x2:"21",y2:"12"},child:[]},{tag:"line",attr:{x1:"3",y1:"6",x2:"21",y2:"6"},child:[]},{tag:"line",attr:{x1:"3",y1:"18",x2:"21",y2:"18"},child:[]}]})(e)}function tN(e){return ee({attr:{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},child:[{tag:"polygon",attr:{points:"1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"},child:[]},{tag:"line",attr:{x1:"8",y1:"2",x2:"8",y2:"18"},child:[]},{tag:"line",attr:{x1:"16",y1:"6",x2:"16",y2:"22"},child:[]}]})(e)}function Yc(e){return ee({attr:{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},child:[{tag:"path",attr:{d:"M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"},child:[]},{tag:"circle",attr:{cx:"12",cy:"10",r:"3"},child:[]}]})(e)}function nN(e){return ee({attr:{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},child:[{tag:"rect",attr:{x:"3",y:"3",width:"18",height:"18",rx:"2",ry:"2"},child:[]},{tag:"circle",attr:{cx:"8.5",cy:"8.5",r:"1.5"},child:[]},{tag:"polyline",attr:{points:"21 15 16 10 5 21"},child:[]}]})(e)}function Gh(e){return ee({attr:{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},child:[{tag:"path",attr:{d:"M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"},child:[]}]})(e)}function rN(e){return ee({attr:{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},child:[{tag:"path",attr:{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"},child:[]},{tag:"polyline",attr:{points:"7 10 12 15 17 10"},child:[]},{tag:"line",attr:{x1:"12",y1:"15",x2:"12",y2:"3"},child:[]}]})(e)}function Hy(e){return ee({attr:{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},child:[{tag:"rect",attr:{x:"4",y:"4",width:"16",height:"16",rx:"2",ry:"2"},child:[]},{tag:"rect",attr:{x:"9",y:"9",width:"6",height:"6"},child:[]},{tag:"line",attr:{x1:"9",y1:"1",x2:"9",y2:"4"},child:[]},{tag:"line",attr:{x1:"15",y1:"1",x2:"15",y2:"4"},child:[]},{tag:"line",attr:{x1:"9",y1:"20",x2:"9",y2:"23"},child:[]},{tag:"line",attr:{x1:"15",y1:"20",x2:"15",y2:"23"},child:[]},{tag:"line",attr:{x1:"20",y1:"9",x2:"23",y2:"9"},child:[]},{tag:"line",attr:{x1:"20",y1:"14",x2:"23",y2:"14"},child:[]},{tag:"line",attr:{x1:"1",y1:"9",x2:"4",y2:"9"},child:[]},{tag:"line",attr:{x1:"1",y1:"14",x2:"4",y2:"14"},child:[]}]})(e)}function oN(e){return ee({attr:{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},child:[{tag:"circle",attr:{cx:"12",cy:"12",r:"10"},child:[]},{tag:"polygon",attr:{points:"16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"},child:[]}]})(e)}function Wf(e){return ee({attr:{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},child:[{tag:"path",attr:{d:"M18 8h1a4 4 0 0 1 0 8h-1"},child:[]},{tag:"path",attr:{d:"M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"},child:[]},{tag:"line",attr:{x1:"6",y1:"1",x2:"6",y2:"4"},child:[]},{tag:"line",attr:{x1:"10",y1:"1",x2:"10",y2:"4"},child:[]},{tag:"line",attr:{x1:"14",y1:"1",x2:"14",y2:"4"},child:[]}]})(e)}function Xh(e){return ee({attr:{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},child:[{tag:"circle",attr:{cx:"12",cy:"12",r:"10"},child:[]},{tag:"polyline",attr:{points:"12 6 12 12 16 14"},child:[]}]})(e)}function Uy(e){return ee({attr:{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},child:[{tag:"polyline",attr:{points:"9 18 15 12 9 6"},child:[]}]})(e)}function jb(e){return ee({attr:{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},child:[{tag:"path",attr:{d:"M22 11.08V12a10 10 0 1 1-5.93-9.14"},child:[]},{tag:"polyline",attr:{points:"22 4 12 14.01 9 11.01"},child:[]}]})(e)}function $b(e){return ee({attr:{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},child:[{tag:"rect",attr:{x:"3",y:"4",width:"18",height:"18",rx:"2",ry:"2"},child:[]},{tag:"line",attr:{x1:"16",y1:"2",x2:"16",y2:"6"},child:[]},{tag:"line",attr:{x1:"8",y1:"2",x2:"8",y2:"6"},child:[]},{tag:"line",attr:{x1:"3",y1:"10",x2:"21",y2:"10"},child:[]}]})(e)}function Eb(e){return ee({attr:{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},child:[{tag:"path",attr:{d:"M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"},child:[]}]})(e)}function Pb(e){return ee({attr:{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},child:[{tag:"path",attr:{d:"M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"},child:[]},{tag:"path",attr:{d:"M13.73 21a2 2 0 0 1-3.46 0"},child:[]}]})(e)}const iN=k.div`
  display: flex;
  height: 100vh;
  width: 100vw;
  background-color: ${e=>e.theme.colors.background};
  color: ${e=>e.theme.colors.onBackground};
  transition: ${e=>e.theme.transitions.default};
  overflow: hidden;
`,sN=k.aside`
  width: ${e=>e.$isOpen?"260px":"76px"};
  background-color: ${e=>e.theme.colors.sidebarBg};
  height: 100%;
  display: flex;
  flex-direction: column;
  transition: ${e=>e.theme.transitions.default};
  border-right: 1px solid ${e=>e.theme.colors.border};
  z-index: 100;
  position: relative;
  
  @media (max-width: 768px) {
    display: none;
  }
`,aN=k.div`
  height: 70px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  border-bottom: 1px solid ${e=>e.theme.colors.border};
`,lN=k.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`,cN=k.h1`
  font-family: 'Inter', sans-serif;
  font-size: 22px;
  font-weight: 800;
  color: ${e=>e.theme.colors.primary};
  display: ${e=>e.$isOpen?"block":"none"};
  margin: 0;
  letter-spacing: -0.5px;
`,uN=k.span`
  font-size: 10px;
  font-weight: 500;
  color: ${e=>e.theme.colors.onSurfaceVariant};
  display: ${e=>e.$isOpen?"block":"none"};
  opacity: 0.7;
`,dN=k.div`
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background-color: ${e=>e.theme.colors.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 900;
  color: white;
  font-size: 20px;
  box-shadow: 0 4px 6px -1px rgba(53, 37, 205, 0.2);
`,Gy=k.button`
  background: none;
  border: none;
  color: ${e=>e.theme.colors.onSurfaceVariant};
  font-size: 20px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px;
  border-radius: 8px;
  transition: ${e=>e.theme.transitions.default};

  &:hover {
    background-color: ${e=>e.theme.colors.sidebarActiveBg};
  }
`,fN=k.nav`
  flex: 1;
  padding: 20px 10px;
  display: flex;
  flex-direction: column;
  gap: 8px;
`,pN=k.button`
  width: 100%;
  display: flex;
  align-items: center;
  padding: 12px ${e=>e.$isOpen?"16px":"0"};
  justify-content: ${e=>e.$isOpen?"flex-start":"center"};
  gap: 12px;
  background-color: ${e=>e.$active?e.theme.colors.sidebarActiveBg:"transparent"};
  border: none;
  border-radius: 12px;
  color: ${e=>e.$active?e.theme.colors.primary:e.theme.colors.onSurfaceVariant};
  font-weight: ${e=>e.$active?"700":"500"};
  cursor: pointer;
  transition: ${e=>e.theme.transitions.default};
  font-family: 'Inter', sans-serif;
  font-size: 14px;

  &:hover {
    background-color: ${e=>e.theme.colors.sidebarActiveBg};
    color: ${e=>e.theme.colors.primary};
  }
`,hN=k.span`
  display: ${e=>e.$isOpen?"block":"none"};
`,mN=k.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
`,gN=k.header`
  height: 70px;
  background-color: ${e=>e.theme.colors.surfaceContainerLow};
  border-bottom: 1px solid ${e=>e.theme.colors.border};
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 30px;
  transition: ${e=>e.theme.transitions.default};
  z-index: 50;

  @media (max-width: 768px) {
    padding: 0 16px;
  }
`,yN=k.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,vN=k.span`
  font-family: 'Inter', sans-serif;
  font-size: 20px;
  font-weight: 800;
  color: ${e=>e.theme.colors.primary};
  display: none;

  @media (max-width: 768px) {
    display: inline-block;
  }
`,xN=k.h2`
  font-family: 'Inter', sans-serif;
  font-size: 20px;
  font-weight: 700;
  text-transform: capitalize;

  @media (max-width: 768px) {
    display: none;
  }
`,wN=k.div`
  position: relative;
  display: flex;
  align-items: center;
  background-color: ${e=>e.theme.colors.surfaceContainerHigh};
  border-radius: 9999px;
  padding: 8px 16px 8px 40px;
  width: 320px;

  @media (max-width: 1024px) {
    display: none;
  }
`,bN=k(Q_)`
  position: absolute;
  left: 14px;
  color: ${e=>e.theme.colors.onSurfaceVariant};
  font-size: 18px;
`,SN=k.input`
  background: transparent;
  border: none;
  outline: none;
  width: 100%;
  font-size: 14px;
  color: ${e=>e.theme.colors.onSurface};

  &::placeholder {
    color: ${e=>e.theme.colors.onSurfaceVariant};
    opacity: 0.6;
  }
`,CN=k.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,td=k.button`
  background: none;
  border: none;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${e=>e.theme.colors.onSurfaceVariant};
  font-size: 18px;
  transition: ${e=>e.theme.transitions.default};

  &:hover {
    background-color: ${e=>e.theme.colors.sidebarActiveBg};
    color: ${e=>e.theme.colors.primary};
  }

  &:active {
    transform: scale(0.95);
  }
`,kN=k.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-left: 8px;
`,jN=k.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: ${e=>e.theme.colors.sidebarActiveBg};
  color: ${e=>e.theme.colors.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 14px;
  border: 2px solid ${e=>e.theme.colors.primary}22;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`,$N=k.div`
  display: flex;
  flex-direction: column;
  @media (max-width: 1024px) {
    display: none;
  }
`,EN=k.span`
  font-size: 14px;
  font-weight: 600;
  color: ${e=>e.theme.colors.onSurface};
`,PN=k.span`
  font-size: 11px;
  color: ${e=>e.theme.colors.onSurfaceVariant};
  opacity: 0.8;
`,RN=k.main`
  flex: 1;
  overflow: hidden;
  position: relative;
  display: flex;
  flex-direction: column;
`,_N=k.nav`
  display: none;
  height: 64px;
  background-color: ${e=>e.theme.colors.surface};
  border-top: 1px solid ${e=>e.theme.colors.border};
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 100;
  justify-content: space-around;
  align-items: center;

  @media (max-width: 768px) {
    display: flex;
  }
`,NN=k.button`
  background: none;
  border: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  color: ${e=>e.$active?e.theme.colors.primary:e.theme.colors.onSurfaceVariant};
  font-weight: ${e=>e.$active?"700":"500"};
  cursor: pointer;
  font-size: 10px;
  font-family: 'Inter', sans-serif;
  transition: ${e=>e.theme.transitions.default};

  svg {
    font-size: 20px;
  }
`,TN=()=>{const e=ri(),t=yi(),n=Bc(),r=dn(u=>u.ui.sidebarOpen),o=dn(u=>u.ui.themeMode),i=dn(u=>u.ui.activeView);y.useEffect(()=>{const u=n.pathname.substring(1);u.startsWith("venue/")?e($n("venue")):["dashboard","saved","community","bookings","profile"].includes(u)?e($n(u)):n.pathname==="/"&&e($n("dashboard"))},[n,e]);const s=[{id:"dashboard",label:"Map Explorer",icon:c.jsx(tN,{}),path:"/dashboard"},{id:"saved",label:"Saved Places",icon:c.jsx(Eb,{}),path:"/saved"},{id:"community",label:"Community Feed",icon:c.jsx(H_,{}),path:"/community"},{id:"bookings",label:"Bookings",icon:c.jsx($b,{}),path:"/bookings"}],a=(u,d)=>{e($n(u)),t(d)},l=()=>{switch(i){case"dashboard":return"Map Explorer";case"saved":return"Saved Places";case"community":return"Community Feed";case"bookings":return"My Bookings";case"venue":return"Venue Details";case"profile":return"My Profile";default:return"WorkSpot"}};return c.jsxs(iN,{children:[c.jsxs(sN,{$isOpen:r,children:[c.jsxs(aN,{children:[c.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"10px"},children:[c.jsx(dN,{children:"W"}),c.jsxs(lN,{children:[c.jsx(cN,{$isOpen:r,children:"WorkSpot"}),c.jsx(uN,{$isOpen:r,children:"Workspace Finder"})]})]}),r&&c.jsx(Gy,{onClick:()=>e(By()),children:c.jsx(Wy,{})})]}),!r&&c.jsx("div",{style:{display:"flex",justifyContent:"center",padding:"15px 0"},children:c.jsx(Gy,{onClick:()=>e(By()),children:c.jsx(Wy,{})})}),c.jsx(fN,{children:s.map(u=>c.jsxs(pN,{$active:i===u.id,$isOpen:r,onClick:()=>a(u.id,u.path),title:r?void 0:u.label,children:[u.icon,c.jsx(hN,{$isOpen:r,children:u.label})]},u.id))})]}),c.jsxs(mN,{children:[c.jsxs(gN,{children:[c.jsxs(yN,{children:[c.jsx(vN,{children:"WorkSpot"}),c.jsx(xN,{children:l()})]}),c.jsxs(wN,{children:[c.jsx(bN,{}),c.jsx(SN,{placeholder:"Search spaces or cities...",type:"text"})]}),c.jsxs(CN,{children:[c.jsx(td,{onClick:()=>e(y_()),title:"Toggle Theme",children:o==="light"?c.jsx(Z_,{}):c.jsx(X_,{})}),c.jsx(td,{title:"Notifications",children:c.jsx(Pb,{})}),c.jsx(td,{title:"History",children:c.jsx(Xh,{})}),c.jsxs(kN,{style:{cursor:"pointer"},onClick:()=>a("profile","/profile"),children:[c.jsx(jN,{children:c.jsx("img",{alt:"User profile",src:"https://lh3.googleusercontent.com/aida-public/AB6AXuCh9zaBzd0dAR2AQEuVcjxuf3Um5cq9mQ4YGRUtl1tsog-15P_UBfNmG--n26IcExkDrSrd0s563TMuMUgRsgwaVro9kzlcvZlq7hmpc5tPHRq6ly63duz6Ftqbd86K_VOHuHSyQuzaPGgTJ-n9rFXnqRsLS2xPdKKnzuv9maIJJHId_tMMz5RSExAfc_B9T5j4b8aOcZyLlIaO173-lOvDx9ZOnkQpiZHpwjXM7hc8ULixmZuhbjyciC6azByxB0219adgT01u"})}),c.jsxs($N,{children:[c.jsx(EN,{children:"Pranav Prakash"}),c.jsx(PN,{children:"Nomad Pro"})]})]})]})]}),c.jsx(RN,{style:{paddingBottom:"70px"},children:c.jsx(SR,{})})]}),c.jsx(_N,{children:s.map(u=>c.jsxs(NN,{$active:i===u.id,onClick:()=>a(u.id,u.path),children:[u.icon,c.jsx("span",{children:u.label.split(" ")[0]})]},u.id))})]})},Rb=Zt`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`,ON=Zt`
  0% { transform: scale(0.95); opacity: 0.5; }
  50% { transform: scale(1.15); opacity: 1; }
  100% { transform: scale(0.95); opacity: 0.5; }
`,AN=k.div`
  display: flex;
  height: calc(100vh - 70px);
  width: 100%;
  animation: ${Rb} 0.4s ease-out;
  overflow: hidden;
  position: relative;
  
  @media (max-width: 768px) {
    flex-direction: column-reverse;
    height: calc(100vh - 134px); /* header + bottom nav height offset */
  }
`,zN=k.aside`
  width: 420px;
  background-color: ${e=>e.theme.colors.surfaceContainerLowest};
  border-right: 1px solid ${e=>e.theme.colors.border};
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  z-index: 20;

  @media (max-width: 768px) {
    width: 100%;
    height: 60%;
  }
`,MN=k.div`
  padding: 16px;
  border-bottom: 1px solid ${e=>e.theme.colors.border};
  background-color: ${e=>e.theme.colors.surface};
`,LN=k.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
`,IN=k.h2`
  font-size: 20px;
  font-weight: 700;
  color: ${e=>e.theme.colors.onSurface};
`,Xy=k.button`
  background: none;
  border: none;
  font-size: 13px;
  font-weight: 600;
  color: ${e=>e.theme.colors.primary};
  cursor: pointer;
  
  &:hover {
    text-decoration: underline;
  }
`,DN=k.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`,Sa=k.button`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  border-radius: 9999px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: ${e=>e.theme.transitions.default};
  border: 1px solid ${e=>e.$active?e.theme.colors.primary:e.theme.colors.outlineVariant};
  background-color: ${e=>e.$active?e.theme.colors.primary:"transparent"};
  color: ${e=>e.$active?"#ffffff":e.theme.colors.onSurfaceVariant};

  &:hover {
    border-color: ${e=>e.theme.colors.primary};
    background-color: ${e=>e.$active?e.theme.colors.primary:e.theme.colors.surfaceContainerHigh};
  }
`,BN=k.button`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 6px;
  border-radius: 50%;
  border: 1px solid ${e=>e.theme.colors.outlineVariant};
  background-color: transparent;
  color: ${e=>e.theme.colors.onSurfaceVariant};
  cursor: pointer;
  transition: ${e=>e.theme.transitions.default};

  &:hover {
    border-color: ${e=>e.theme.colors.primary};
    color: ${e=>e.theme.colors.primary};
  }
`,FN=k.div`
  flex: 1;
  overflow-y: auto;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;

  /* Custom scrollbar styling */
  &::-webkit-scrollbar {
    width: 6px;
  }
  &::-webkit-scrollbar-track {
    background: transparent;
  }
  &::-webkit-scrollbar-thumb {
    background-color: ${e=>e.theme.colors.outlineVariant};
    border-radius: 10px;
  }
`,VN=k.div`
  background-color: ${e=>e.theme.colors.surfaceContainerLowest};
  border: 2px solid ${e=>e.$isActive?e.theme.colors.primary:e.theme.colors.border+"33"};
  border-radius: 16px;
  overflow: hidden;
  box-shadow: ${e=>e.$isActive?e.theme.shadows.md:e.theme.shadows.sm};
  transition: ${e=>e.theme.transitions.default};
  cursor: pointer;
  display: flex;
  flex-direction: row;
  height: ${e=>e.$isActive?"170px":"120px"};

  &:hover {
    box-shadow: ${e=>e.theme.shadows.md};
    border-color: ${e=>e.$isActive?e.theme.colors.primary:e.theme.colors.outline};
  }

  @media (max-width: 768px) {
    height: auto;
    flex-direction: column;
  }
`,WN=k.div`
  width: 120px;
  height: 100%;
  position: relative;
  flex-shrink: 0;
  background-color: #cbd5e1;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  @media (max-width: 768px) {
    width: 100%;
    height: 160px;
  }
`,HN=k.div`
  position: absolute;
  top: 8px;
  right: 8px;
  background-color: rgba(255, 255, 255, 0.95);
  padding: 2px 6px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  gap: 3px;
  font-size: 11px;
  font-weight: 700;
  color: ${e=>e.theme.colors.onSurface};
  box-shadow: ${e=>e.theme.shadows.sm};
  
  svg {
    color: #f59e0b;
    fill: #f59e0b;
  }
`,UN=k.span`
  position: absolute;
  bottom: 8px;
  left: 8px;
  background-color: ${e=>e.theme.colors.primary};
  color: white;
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 9px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`,GN=k.div`
  padding: 12px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  flex-grow: 1;
  min-width: 0; /* prevent text overflow */
  gap: 4px;
`,XN=k.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
`,QN=k.h3`
  font-size: 16px;
  font-weight: 700;
  color: ${e=>e.theme.colors.onSurface};
`,YN=k.span`
  font-size: 12px;
  color: ${e=>e.theme.colors.onSurfaceVariant};
`,KN=k.p`
  font-size: 13px;
  color: ${e=>e.theme.colors.onSurfaceVariant};
  display: flex;
  align-items: center;
  gap: 4px;
`,qN=k.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-top: 4px;
`,Qy=k.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: ${e=>e.theme.colors.onSurfaceVariant};

  svg {
    color: ${e=>e.theme.colors.primary};
  }
`,ZN=k.span`
  height: 8px;
  width: 8px;
  border-radius: 50%;
  background-color: ${e=>e.$color==="success"?e.theme.colors.success:e.$color==="warning"?e.theme.colors.warning:e.theme.colors.danger};
  animation: ${ON} 1.5s infinite;
  display: inline-block;
`,JN=k.button`
  width: 100%;
  padding: 10px;
  border-radius: 8px;
  border: none;
  background-color: ${e=>e.theme.colors.primary};
  color: white;
  font-weight: 600;
  font-size: 13px;
  cursor: pointer;
  transition: ${e=>e.theme.transitions.default};
  margin-top: 4px;

  &:hover {
    background-color: ${e=>e.theme.colors.primaryContainer};
  }
  
  &:active {
    transform: scale(0.98);
  }
`,e6=k.section`
  flex: 1;
  background-color: ${e=>e.theme.colors.surfaceDim};
  position: relative;
  overflow: hidden;
  
  @media (max-width: 768px) {
    height: 40%;
    width: 100%;
  }
`;k.div`
  position: absolute;
  inset: 0;
  background-color: ${e=>e.theme.colors.surfaceContainer};
  background-image: 
    radial-gradient(${e=>e.theme.colors.border} 1px, transparent 1px),
    linear-gradient(to right, rgba(0, 0, 0, 0.02) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(0, 0, 0, 0.02) 1px, transparent 1px);
  background-size: 24px 24px, 120px 120px, 120px 120px;
  opacity: 0.8;
  z-index: 0;
`;const t6=k.div`
  position: absolute;
  top: 16px;
  right: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  z-index: 10;
`,nd=k.button`
  width: 40px;
  height: 40px;
  border-radius: 8px;
  border: none;
  background-color: ${e=>e.theme.colors.surfaceContainerLowest};
  color: ${e=>e.theme.colors.onSurface};
  box-shadow: ${e=>e.theme.shadows.md};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  cursor: pointer;
  transition: ${e=>e.theme.transitions.default};

  &:hover {
    background-color: ${e=>e.theme.colors.surfaceContainerLow};
  }

  &:active {
    transform: scale(0.95);
  }
`,n6=k.div`
  position: absolute;
  bottom: 16px;
  left: 16px;
  background-color: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(4px);
  padding: 4px 8px;
  border-radius: 6px;
  font-size: 10px;
  color: ${e=>e.theme.colors.onSurfaceVariant};
  border: 1px solid ${e=>e.theme.colors.border};
  z-index: 10;
`;k.div`
  position: absolute;
  top: ${e=>e.$top}%;
  left: ${e=>e.$left}%;
  transform: translate(-50%, -100%);
  cursor: pointer;
  z-index: 5;
`;k.div`
  width: ${e=>e.$active?"42px":"34px"};
  height: ${e=>e.$active?"42px":"34px"};
  border-radius: 50% 50% 50% 0;
  background-color: ${e=>e.$type==="Cafe"?"#b45309":e.$type==="Quiet Zone"?"#006c4a":e.theme.colors.primary};
  border: 2px solid white;
  transform: rotate(-45deg);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: ${e=>e.$active?e.theme.shadows.lg:e.theme.shadows.sm};
  transition: ${e=>e.theme.transitions.default};
  filter: ${e=>e.$active?"drop-shadow(0 0 8px rgba(53, 37, 205, 0.5))":"none"};

  &:hover {
    transform: rotate(-45deg) scale(1.1);
  }
`;k.div`
  transform: rotate(45deg);
  color: white;
  font-size: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
`;k.div`
  position: absolute;
  bottom: 54px;
  left: 50%;
  transform: translateX(-50%);
  width: 260px;
  background-color: ${e=>e.theme.colors.surfaceContainerLowest};
  border-radius: 16px;
  border: 1px solid ${e=>e.theme.colors.border};
  box-shadow: ${e=>e.theme.shadows.lg};
  overflow: hidden;
  animation: ${Rb} 0.2s ease-out;
  z-index: 30;
`;k.div`
  height: 96px;
  position: relative;
  background-color: #cbd5e1;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;k.button`
  position: absolute;
  top: 8px;
  right: 8px;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background-color: rgba(0, 0, 0, 0.4);
  color: white;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  transition: ${e=>e.theme.transitions.default};

  &:hover {
    background-color: rgba(0, 0, 0, 0.6);
  }
`;k.div`
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 6px;
`;k.h4`
  font-size: 14px;
  font-weight: 700;
  color: ${e=>e.theme.colors.onSurface};
`;k.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 11px;
  color: ${e=>e.theme.colors.onSurfaceVariant};
`;k.div`
  display: flex;
  gap: 8px;
  margin-top: 4px;
`;k.button`
  flex: 1;
  padding: 6px;
  border-radius: 6px;
  border: none;
  background-color: ${e=>e.theme.colors.primary};
  color: white;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  
  &:hover {
    opacity: 0.9;
  }
`;k.button`
  width: 32px;
  height: 28px;
  border-radius: 6px;
  border: 1px solid ${e=>e.theme.colors.border};
  background-color: transparent;
  color: ${e=>e.theme.colors.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;

  &:hover {
    background-color: ${e=>e.theme.colors.sidebarActiveBg};
  }
`;const r6=k.button`
  position: absolute;
  bottom: 24px;
  right: 24px;
  background-color: ${e=>e.theme.colors.primary};
  color: white;
  padding: 14px 24px;
  border-radius: 9999px;
  border: none;
  font-weight: 700;
  font-size: 14px;
  display: flex;
  align-items: center;
  gap: 8px;
  box-shadow: ${e=>e.theme.shadows.lg};
  cursor: pointer;
  z-index: 10;
  transition: transform 0.2s;

  &:hover {
    transform: scale(1.05);
  }
  
  &:active {
    transform: scale(0.95);
  }
`,o6=()=>{const e=ri(),t=yi(),n=dn(N=>N.ui.themeMode),r=dn(N=>N.venues.venues),[o,i]=y.useState("kinetic-hub"),[s,a]=y.useState([]),[l,u]=y.useState(!1),[d,f]=y.useState(""),[p,h]=y.useState("Coworking"),[x,w]=y.useState(""),[S,g]=y.useState(""),[m,v]=y.useState(""),[b,C]=y.useState("Plenty of Seats"),[j,$]=y.useState(""),[E,R]=y.useState(""),[_,D]=y.useState(["WiFi"]),I=y.useRef(null),z=y.useRef(null),F=y.useRef([]),U=N=>{a(B=>B.includes(N)?B.filter(G=>G!==N):[...B,N])},M=()=>{a([])},V=r.filter(N=>s.length===0?!0:s.every(B=>B==="Power"?N.type==="Coworking"||N.amenities.some(G=>G.name.toLowerCase().includes("plug")||G.name.toLowerCase().includes("power")||G.name.toLowerCase().includes("outlet")):B==="WiFi"?(parseInt(N.wifiSpeed)||0)>=100||N.wifiSpeed.toLowerCase().includes("giga")||N.wifiSpeed.toLowerCase().includes("fiber"):B==="Quiet"?N.type==="Quiet Zone"||N.amenities.some(G=>G.name.toLowerCase().includes("quiet")||G.name.toLowerCase().includes("silent")):B==="Available"?N.occupancyStatus==="Plenty of Seats"||N.occupancyStatus==="Open Now":!0));y.useEffect(()=>{V.length>0&&!V.some(N=>N.id===o)&&i(V[0].id)},[V,o]),y.useEffect(()=>{if(!document.getElementById("leaflet-css-cdn")){const B=document.createElement("link");B.id="leaflet-css-cdn",B.rel="stylesheet",B.href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css",document.head.appendChild(B)}const N=()=>{const B=window.L;if(!B||!I.current||z.current)return;z.current=B.map(I.current,{zoomControl:!1,attributionControl:!1}).setView([51.515,-.09],13);const G=n==="dark"?"https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png":"https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png";B.tileLayer(G,{maxZoom:19}).addTo(z.current)};if(window.L)N();else{const B=document.createElement("script");B.src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js",B.onload=N,document.body.appendChild(B)}},[]),y.useEffect(()=>{const N=window.L;if(!N||!z.current)return;z.current.eachLayer(G=>{G instanceof N.TileLayer&&G.remove()});const B=n==="dark"?"https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png":"https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png";N.tileLayer(B,{maxZoom:19}).addTo(z.current)},[n]),y.useEffect(()=>{const N=window.L;!N||!z.current||(F.current.forEach(B=>B.remove()),F.current=[],V.forEach(B=>{const G=B.id==="kinetic-hub"?51.5236:B.id==="brew-byte"?51.514:B.id==="nexus-hub"?51.53:B.id==="solitude-station"?51.5074:51.515+(B.latitude-50)*5e-4,Ae=B.id==="kinetic-hub"?-.0754:B.id==="brew-byte"?-.093:B.id==="nexus-hub"?-.085:B.id==="solitude-station"?-.1278:-.09+(B.longitude-50)*5e-4,ae=B.id===o,Ce=B.type==="Cafe"?"#b45309":B.type==="Quiet Zone"?"#006c4a":"#3525cd",Jt=N.divIcon({className:"custom-leaflet-marker",html:`
          <div style="
            width: ${ae?"38px":"30px"};
            height: ${ae?"38px":"30px"};
            background-color: ${Ce};
            border: 2px solid white;
            border-radius: 50% 50% 50% 0;
            transform: rotate(-45deg);
            box-shadow: 0 4px 6px rgba(0,0,0,0.15);
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.2s ease;
          ">
            <span style="
              transform: rotate(45deg);
              font-size: 13px;
              color: white;
            ">
              ${B.type==="Cafe"?"☕":B.type==="Quiet Zone"?"🤫":"💼"}
            </span>
          </div>
        `,iconSize:[ae?38:30,ae?38:30],iconAnchor:[ae?19:15,ae?38:30]}),en=N.marker([G,Ae],{icon:Jt}).addTo(z.current);en.on("click",()=>{i(B.id),z.current.setView([G,Ae],14,{animate:!0})}),F.current.push(en),ae&&z.current.setView([G,Ae],14,{animate:!0})}))},[V,o]);const P=()=>{z.current&&z.current.zoomIn()},O=()=>{z.current&&z.current.zoomOut()},L=()=>{z.current&&z.current.setView([51.515,-.09],13,{animate:!0})},K=N=>{i(N)},Q=(N,B)=>{B.stopPropagation();const G=`WS-${Math.floor(1e3+Math.random()*9e3)}`;e(hb({id:G,deskId:`${N.id}-desk-1`,deskName:`${N.name} Desk`,memberName:"Pranav Prakash",memberEmail:"pranav@workspot.com",startTime:new Date().toISOString(),endTime:new Date(Date.now()+4*60*60*1e3).toISOString(),purpose:"Focus Session",amount:15})),we.show({title:"Booking Confirmed!",message:`Your desk at ${N.name} is reserved. Booking code: ${G}`,color:"green"})},q=N=>{e($n("venue")),t(`/venue/${N}`)},te=()=>{if(!d||!S||!x){we.show({title:"Validation Error",message:"Name, Area/Neighborhood, and Address are required.",color:"red"});return}const N={id:d.toLowerCase().replace(/\s+/g,"-"),name:d,type:p,rating:5,reviewsCount:1,distance:"0.1 mi",area:x,address:S,wifiSpeed:m||"150 Mbps",occupancyStatus:b,occupancyColor:b==="Nearly Full"?"danger":b==="Moderately Busy"?"warning":"success",about:E||"A clean, modern workspace newly listed on WorkSpot.",image:j||"https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80",gallery:[j||"https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80"],amenities:_.map(B=>{let G="wifi";return B==="Power Outlets"&&(G="power"),B==="Coffee / Refreshments"&&(G="coffee"),B==="Quiet Study Zone"&&(G="volume_off"),{name:B,icon:G,detail:"Available"}}),reviews:[{reviewerName:"Pranav Prakash",role:"Host",rating:5,timeAgo:"Just now",comment:"Welcome to our new spot!",avatarText:"PP"}],latitude:50+(Math.random()-.5)*20,longitude:50+(Math.random()-.5)*20,markerIcon:"rocket_launch",saved:!1,busynessData:[15,30,50,70,85,90,80,60,40,20,10,5]};e(R_(N)),u(!1),f(""),w(""),g(""),v(""),R(""),$(""),D(["WiFi"]),we.show({title:"Spot Published!",message:`${d} is now live on the Map Explorer!`,color:"green"})};return c.jsxs(AN,{children:[c.jsxs(zN,{children:[c.jsxs(MN,{children:[c.jsxs(LN,{children:[c.jsx(IN,{children:"Find a Spot"}),s.length>0&&c.jsx(Xy,{onClick:M,children:"Clear all"})]}),c.jsxs(DN,{children:[c.jsx(Sa,{$active:s.includes("Power"),onClick:()=>U("Power"),children:"⚡ Power"}),c.jsx(Sa,{$active:s.includes("WiFi"),onClick:()=>U("WiFi"),children:"📶 WiFi"}),c.jsx(Sa,{$active:s.includes("Quiet"),onClick:()=>U("Quiet"),children:"🤫 Quiet"}),c.jsx(Sa,{$active:s.includes("Available"),onClick:()=>U("Available"),children:"✅ Available"}),c.jsx(BN,{title:"More Filters",children:c.jsx(bb,{size:14})})]})]}),c.jsxs(FN,{children:[V.map(N=>{const B=N.id===o;return c.jsxs(VN,{$isActive:B,onClick:()=>K(N.id),children:[c.jsxs(WN,{children:[c.jsx("img",{alt:N.name,src:N.image}),c.jsxs(HN,{children:[c.jsx(Wl,{size:11}),c.jsx("span",{children:N.rating})]}),c.jsx(UN,{children:N.type})]}),c.jsxs(GN,{children:[c.jsxs("div",{children:[c.jsxs(XN,{children:[c.jsx(QN,{children:N.name}),c.jsx(YN,{children:N.distance})]}),c.jsxs(KN,{children:[c.jsx(Yc,{size:12})," ",N.area]})]}),c.jsxs(qN,{children:[c.jsxs(Qy,{children:[c.jsx(Vl,{size:13}),c.jsx("span",{children:N.wifiSpeed})]}),c.jsxs(Qy,{children:[c.jsx(ZN,{$color:N.occupancyColor}),c.jsx("span",{style:{fontWeight:600},children:N.occupancyStatus.split(" ")[0]})]})]}),B&&c.jsxs("div",{style:{display:"flex",gap:"8px",marginTop:"4px"},children:[c.jsx(JN,{onClick:G=>Q(N,G),style:{flex:1},children:"Book Desk"}),c.jsx("button",{onClick:()=>q(N.id),style:{padding:"8px 12px",border:"1px solid #c7c4d8",borderRadius:"8px",background:"transparent",cursor:"pointer",fontSize:"12px",fontWeight:"bold"},children:"Details"})]})]})]},N.id)}),V.length===0&&c.jsxs("div",{style:{textAlign:"center",padding:"40px 20px",color:"#64748b"},children:[c.jsx("p",{children:"No spots match your active filters."}),c.jsx(Xy,{style:{marginTop:"8px"},onClick:M,children:"Clear filters"})]})]})]}),c.jsxs(e6,{children:[c.jsx("div",{ref:I,style:{width:"100%",height:"100%",zIndex:1}}),c.jsxs(t6,{style:{zIndex:10},children:[c.jsx(nd,{onClick:P,title:"Zoom In",children:c.jsx(K_,{})}),c.jsx(nd,{onClick:O,title:"Zoom Out",children:c.jsx(J_,{})}),c.jsx(nd,{onClick:L,title:"My Location",children:c.jsx(oN,{style:{color:"#3525cd"}})})]}),c.jsx(n6,{style:{zIndex:10},children:"Map Data ©OpenStreetMap"}),c.jsxs(r6,{onClick:()=>u(!0),style:{zIndex:10},children:[c.jsx("span",{children:"📍"})," Host a Spot"]})]}),c.jsx(kt,{opened:l,onClose:()=>u(!1),title:c.jsx("span",{style:{fontWeight:800,fontSize:"18px"},children:"Host a Productive Spot"}),centered:!0,radius:"lg",padding:"md",size:"md",children:c.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"12px"},children:[c.jsx(Cn,{label:"Spot Name",placeholder:"e.g. Creative Loft Co.",required:!0,value:d,onChange:N=>f(N.currentTarget.value)}),c.jsxs(Xo,{grow:!0,children:[c.jsx(El,{label:"Spot Type",data:["Coworking","Cafe","Quiet Zone"],required:!0,value:p,onChange:N=>h(N)}),c.jsx(Cn,{label:"Area / Neighborhood",placeholder:"e.g. Shoreditch, London",required:!0,value:x,onChange:N=>w(N.currentTarget.value)})]}),c.jsx(Cn,{label:"Street Address",placeholder:"e.g. 45 Commercial Street, Floor 2",required:!0,value:S,onChange:N=>g(N.currentTarget.value)}),c.jsxs(Xo,{grow:!0,children:[c.jsx(Cn,{label:"Verified WiFi Speed",placeholder:"e.g. 150 Mbps",value:m,onChange:N=>v(N.currentTarget.value)}),c.jsx(El,{label:"Current Occupancy Status",data:["Plenty of Seats","Moderately Busy","Nearly Full","Open Now"],value:b,onChange:N=>C(N)})]}),c.jsx(Cn,{label:"Workspace Image URL",placeholder:"e.g. https://images.unsplash.com/...",value:j,onChange:N=>$(N.currentTarget.value)}),c.jsx(_h,{label:"Available Amenities",placeholder:"Select all that apply",data:["Gigabit WiFi","Power Outlets","Coffee / Refreshments","Quiet Study Zone","Meeting Rooms"],value:_,onChange:D}),c.jsx(kc,{label:"About this space",placeholder:"Describe the environment, seating options, power supply, coffee details...",rows:3,value:E,onChange:N=>R(N.currentTarget.value)}),c.jsx(hn,{onClick:te,fullWidth:!0,color:"indigo",radius:"md",style:{marginTop:"8px"},children:"Publish Workspace"})]})})]})},i6=Zt`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`,s6=k.div`
  max-width: 100%;
  margin: 0 auto;
  padding: 24px 32px;
  animation: ${i6} 0.4s ease-out;
  overflow-y: auto;
  height: 100%;

  @media (max-width: 768px) {
    padding: 16px;
  }

  /* Custom scrollbar styling */
  &::-webkit-scrollbar {
    width: 6px;
  }
  &::-webkit-scrollbar-track {
    background: transparent;
  }
  &::-webkit-scrollbar-thumb {
    background-color: ${e=>e.theme.colors.outlineVariant};
    border-radius: 10px;
  }
`,a6=k.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 32px;
  gap: 16px;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: stretch;
  }
`,l6=k.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`,c6=k.h2`
  font-size: 28px;
  font-weight: 800;
  color: ${e=>e.theme.colors.onSurface};
`,u6=k.p`
  font-size: 14px;
  color: ${e=>e.theme.colors.onSurfaceVariant};
`,d6=k.div`
  display: flex;
  align-items: center;
  gap: 8px;
  overflow-x: auto;
  padding-bottom: 8px;
  
  &::-webkit-scrollbar {
    display: none;
  }
`,Ca=k.button`
  padding: 8px 16px;
  border-radius: 9999px;
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;
  transition: ${e=>e.theme.transitions.default};
  border: 1px solid ${e=>e.$active?e.theme.colors.primary:e.theme.colors.outlineVariant};
  background-color: ${e=>e.$active?e.theme.colors.primary:"transparent"};
  color: ${e=>e.$active?"#ffffff":e.theme.colors.onSurfaceVariant};

  &:hover {
    border-color: ${e=>e.theme.colors.primary};
    background-color: ${e=>e.$active?e.theme.colors.primary:e.theme.colors.sidebarActiveBg};
  }
`,f6=k.div`
  width: 1px;
  height: 24px;
  background-color: ${e=>e.theme.colors.border};
  margin: 0 4px;
`,p6=k.button`
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid ${e=>e.theme.colors.border};
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${e=>e.theme.colors.onSurfaceVariant};
  cursor: pointer;
  
  &:hover {
    border-color: ${e=>e.theme.colors.primary};
    color: ${e=>e.theme.colors.primary};
  }
`,h6=k.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 24px;
  margin-bottom: 40px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 16px;
  }
`,m6=k.div`
  background-color: ${e=>e.theme.colors.surfaceContainerLowest};
  border-radius: 20px;
  border: 1px solid ${e=>e.theme.colors.border}66;
  overflow: hidden;
  box-shadow: ${e=>e.theme.shadows.sm};
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  flex-direction: column;

  &:hover {
    transform: translateY(-4px);
    box-shadow: ${e=>e.theme.shadows.md};
  }
`,g6=k.div`
  height: 180px;
  position: relative;
  background-color: #e2e8f0;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`,y6=k.button`
  position: absolute;
  top: 16px;
  right: 16px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: none;
  background-color: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(4px);
  color: ${e=>e.theme.colors.danger};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  cursor: pointer;
  box-shadow: ${e=>e.theme.shadows.sm};
  transition: ${e=>e.theme.transitions.default};

  &:hover {
    transform: scale(1.05);
    background-color: #ffffff;
  }
  
  svg {
    fill: currentColor;
  }
`,v6=k.span`
  position: absolute;
  bottom: 16px;
  left: 16px;
  background-color: ${e=>e.$color==="success"?e.theme.colors.success:e.$color==="warning"?e.theme.colors.warning:e.theme.colors.danger};
  color: white;
  padding: 4px 12px;
  border-radius: 9999px;
  font-size: 11px;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 6px;
  box-shadow: ${e=>e.theme.shadows.sm};

  span.dot {
    width: 6px;
    height: 6px;
    background-color: white;
    border-radius: 50%;
    animation: ${Zt`
      0% { opacity: 0.4; }
      50% { opacity: 1; }
      100% { opacity: 0.4; }
    `} 1.5s infinite;
  }
`,x6=k.span`
  position: absolute;
  bottom: 16px;
  left: 16px;
  background-color: ${e=>e.theme.colors.errorContainer};
  border: 1px solid ${e=>e.theme.colors.error}33;
  color: ${e=>e.theme.colors.error};
  padding: 4px 12px;
  border-radius: 9999px;
  font-size: 11px;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 4px;
  box-shadow: ${e=>e.theme.shadows.sm};
  backdrop-filter: blur(4px);
`,w6=k.div`
  padding: 20px;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
`,b6=k.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 4px;
`,S6=k.h3`
  font-size: 18px;
  font-weight: 700;
  color: ${e=>e.theme.colors.onSurface};

  &:hover {
    color: ${e=>e.theme.colors.primary};
  }
`,C6=k.div`
  display: flex;
  align-items: center;
  gap: 2px;
  font-size: 13px;
  font-weight: 700;
  color: ${e=>e.theme.colors.onSurfaceVariant};

  svg {
    color: #f59e0b;
    fill: #f59e0b;
  }
`,k6=k.div`
  font-size: 13px;
  color: ${e=>e.theme.colors.onSurfaceVariant};
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 16px;
`,j6=k.div`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px 0;
  border-top: 1px solid ${e=>e.theme.colors.border}44;
  border-bottom: 1px solid ${e=>e.theme.colors.border}44;
  margin-bottom: 16px;
`,rd=k.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  flex: 1;
  
  svg {
    font-size: 16px;
    color: ${e=>e.theme.colors.primary};
  }

  span {
    font-size: 10px;
    font-weight: 700;
    text-transform: uppercase;
    color: ${e=>e.theme.colors.onSurfaceVariant};
  }
`,$6=k.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-top: auto;
`,E6=k.button`
  padding: 10px;
  border-radius: 10px;
  border: 1px solid ${e=>e.theme.colors.primary};
  background-color: transparent;
  color: ${e=>e.theme.colors.primary};
  font-weight: 600;
  font-size: 13px;
  cursor: pointer;
  transition: ${e=>e.theme.transitions.default};

  &:hover {
    background-color: ${e=>e.theme.colors.primary}08;
  }
`,P6=k.button`
  padding: 10px;
  border-radius: 10px;
  border: none;
  background-color: ${e=>e.theme.colors.primary};
  color: white;
  font-weight: 600;
  font-size: 13px;
  cursor: pointer;
  transition: ${e=>e.theme.transitions.default};

  &:hover {
    background-color: ${e=>e.theme.colors.primaryContainer};
  }
`,_b=k.div`
  border: 2px dashed ${e=>e.theme.colors.border};
  border-radius: 20px;
  background-color: ${e=>e.theme.colors.surfaceContainerLow};
  padding: 32px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  min-height: 350px;
  cursor: pointer;
  transition: ${e=>e.theme.transitions.default};

  &:hover {
    background-color: ${e=>e.theme.colors.surfaceContainerHigh};
    border-color: ${e=>e.theme.colors.primary};
  }
`,R6=k.div`
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background-color: ${e=>e.theme.colors.primary}10;
  color: ${e=>e.theme.colors.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 30px;
  margin-bottom: 16px;
  transition: transform 0.3s ease;

  ${_b}:hover & {
    transform: scale(1.1);
  }
`,_6=k.h4`
  font-size: 18px;
  font-weight: 700;
  color: ${e=>e.theme.colors.onSurface};
  margin-bottom: 8px;
`,N6=k.p`
  font-size: 13px;
  color: ${e=>e.theme.colors.onSurfaceVariant};
  max-w: 220px;
  margin-bottom: 24px;
`,T6=k.button`
  padding: 8px 24px;
  border-radius: 9999px;
  border: none;
  background-color: ${e=>e.theme.colors.primary};
  color: white;
  font-weight: 700;
  font-size: 13px;
  cursor: pointer;
  box-shadow: 0 4px 6px -1px rgba(53, 37, 205, 0.2);
`,O6=()=>{const e=ri(),t=yi(),[n,r]=y.useState("All"),i=dn(d=>d.venues.venues).filter(d=>d.saved),s=(d,f)=>{e(gb(d)),we.show({title:"Removed bookmark",message:`${f} has been removed from saved places.`,color:"blue"})},a=d=>{const f=`WS-${Math.floor(1e3+Math.random()*9e3)}`;e(hb({id:f,deskId:`${d.id}-desk-1`,deskName:`${d.name} Desk`,memberName:"Pranav Prakash",memberEmail:"pranav@workspot.com",startTime:new Date().toISOString(),endTime:new Date(Date.now()+8*60*60*1e3).toISOString(),purpose:"Saved Place Booking",amount:25})),we.show({title:"Quick Booked!",message:`Reserved your favorite spot at ${d.name}. Booking code: ${f}`,color:"green"})},l=d=>{e($n("venue")),t(`/venue/${d}`)},u=i.filter(d=>n==="All"?!0:n==="Cafes"?d.type==="Cafe":n==="Coworking"?d.type==="Coworking":n==="Quiet Zones"?d.type==="Quiet Zone":!0);return c.jsxs(s6,{children:[c.jsxs(a6,{children:[c.jsxs(l6,{children:[c.jsx(c6,{children:"Saved Places"}),c.jsx(u6,{children:"Review and book your favorite productive spots."})]}),c.jsxs(d6,{children:[c.jsx(Ca,{$active:n==="All",onClick:()=>r("All"),children:"All"}),c.jsx(Ca,{$active:n==="Cafes",onClick:()=>r("Cafes"),children:"☕ Cafes"}),c.jsx(Ca,{$active:n==="Coworking",onClick:()=>r("Coworking"),children:"💼 Coworking"}),c.jsx(Ca,{$active:n==="Quiet Zones",onClick:()=>r("Quiet Zones"),children:"🤫 Quiet Zones"}),c.jsx(f6,{}),c.jsx(p6,{title:"Sort Bookmarks",children:c.jsx(bb,{size:14})})]})]}),c.jsxs(h6,{children:[u.map(d=>c.jsxs(m6,{children:[c.jsxs(g6,{children:[c.jsx("img",{alt:d.name,src:d.image}),c.jsx(y6,{title:"Remove Bookmark",onClick:()=>s(d.id,d.name),children:c.jsx(Gh,{})}),d.id==="solitude-station"?c.jsxs(x6,{children:[c.jsx(Xh,{size:12})," Ending soon: 2 spots"]}):c.jsxs(v6,{$color:d.occupancyColor,children:[c.jsx("span",{className:"dot"}),d.occupancyStatus]})]}),c.jsxs(w6,{children:[c.jsxs(b6,{children:[c.jsx(S6,{onClick:()=>l(d.id),style:{cursor:"pointer"},children:d.name}),c.jsxs(C6,{children:[c.jsx(Wl,{size:13}),c.jsx("span",{children:d.rating})]})]}),c.jsxs(k6,{children:[c.jsx(Yc,{size:12,style:{color:"#3525cd"}}),c.jsx("span",{children:d.area})]}),c.jsxs(j6,{children:[c.jsxs(rd,{children:[c.jsx(Vl,{}),c.jsx("span",{children:d.wifiSpeed==="Stable"?"STABLE":"FAST"})]}),c.jsxs(rd,{children:[d.type==="Cafe"?c.jsx(wb,{}):d.type==="Quiet Zone"?c.jsx(Vf,{}):c.jsx(Y_,{}),c.jsx("span",{children:d.type==="Cafe"?"POWER":d.type==="Quiet Zone"?"SILENT":"PRINT"})]}),c.jsxs(rd,{children:[d.type==="Cafe"?c.jsx(Wf,{}):d.type==="Quiet Zone"?c.jsx(W_,{}):c.jsx(Wf,{}),c.jsx("span",{children:d.type==="Cafe"?"COFFEE":d.type==="Quiet Zone"?"CLIMATE":"UNLTD"})]})]}),c.jsxs($6,{children:[c.jsx(E6,{onClick:()=>l(d.id),children:"View Details"}),c.jsx(P6,{onClick:()=>a(d),children:"Quick Book"})]})]})]},d.id)),c.jsxs(_b,{onClick:()=>{e($n("dashboard")),t("/dashboard")},children:[c.jsx(R6,{children:c.jsx(q_,{})}),c.jsx(_6,{children:"Explore more"}),c.jsx(N6,{children:"Find more productivity spots to add to your bookmarks."}),c.jsx(T6,{children:"Go to Explorer"})]})]})]})},A6=Zt`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`,z6=Zt`
  0% { transform: scale(0.9); opacity: 0.6; }
  50% { transform: scale(1.2); opacity: 1; }
  100% { transform: scale(0.9); opacity: 0.6; }
`,M6=k.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px 16px;
  animation: ${A6} 0.4s ease-out;
  overflow-y: auto;
  height: 100%;

  /* Custom scrollbar styling */
  &::-webkit-scrollbar {
    width: 6px;
  }
  &::-webkit-scrollbar-track {
    background: transparent;
  }
  &::-webkit-scrollbar-thumb {
    background-color: ${e=>e.theme.colors.outlineVariant};
    border-radius: 10px;
  }
`,L6=k.div`
  display: grid;
  grid-template-columns: 3fr 6fr 3fr;
  gap: 24px;

  @media (max-width: 1024px) {
    grid-template-columns: 4fr 8fr;
  }
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`,Yy=k.aside`
  display: flex;
  flex-direction: column;
  gap: 24px;

  @media (max-width: 1024px) {
    &.right-sidebar {
      display: none;
    }
  }

  @media (max-width: 768px) {
    display: none;
  }
`,ka=k.div`
  background-color: ${e=>e.theme.colors.surfaceContainerLowest};
  border-radius: 16px;
  border: 1px solid ${e=>e.theme.colors.border}50;
  padding: 20px;
  box-shadow: ${e=>e.theme.shadows.sm};
`,od=k.h3`
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  color: ${e=>e.theme.colors.onSurfaceVariant};
  margin-bottom: 16px;
  letter-spacing: 0.5px;
`,Ky=k.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,id=k.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  
  .flag-name {
    display: flex;
    align-items: center;
    gap: 12px;
    
    .flag {
      font-size: 24px;
    }
    
    .name {
      font-weight: 700;
      font-size: 14px;
      color: ${e=>e.theme.colors.onSurface};
    }
    
    .count {
      font-size: 11px;
      color: ${e=>e.theme.colors.onSurfaceVariant};
    }
  }

  svg {
    color: ${e=>e.theme.colors.outline};
  }

  &:hover {
    .name {
      color: ${e=>e.theme.colors.primary};
    }
  }
`,sd=k.div`
  display: flex;
  align-items: center;
  gap: 12px;
  
  img {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    background-color: #cbd5e1;
    object-fit: cover;
  }

  .meta {
    display: flex;
    flex-direction: column;
    
    .name {
      font-weight: 700;
      font-size: 13px;
      color: ${e=>e.theme.colors.onSurface};
    }
    
    .role {
      font-size: 11px;
      color: ${e=>e.theme.colors.primary};
    }
  }
`,I6=k.main`
  display: flex;
  flex-direction: column;
  gap: 20px;
`,D6=k.div`
  background-color: ${e=>e.theme.colors.surfaceContainerLow};
  border-radius: 16px;
  padding: 16px;
  border: 1px solid ${e=>e.theme.colors.border};
`,B6=k.div`
  display: flex;
  gap: 12px;
  align-items: center;
  
  img {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    object-fit: cover;
  }
`,F6=k.button`
  flex: 1;
  text-align: left;
  padding: 12px 16px;
  background-color: ${e=>e.theme.colors.surfaceContainerLowest};
  border: 1px solid ${e=>e.theme.colors.border};
  border-radius: 12px;
  color: ${e=>e.theme.colors.onSurfaceVariant};
  font-size: 14px;
  cursor: pointer;
  transition: ${e=>e.theme.transitions.default};

  &:hover {
    background-color: ${e=>e.theme.colors.surfaceContainerHigh};
  }
`,V6=k.div`
  display: flex;
  gap: 16px;
  margin-top: 12px;
  padding-left: 56px;
`,ad=k.button`
  background: none;
  border: none;
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 700;
  color: ${e=>e.$color};
  cursor: pointer;
  padding: 6px 12px;
  border-radius: 99px;

  &:hover {
    background-color: ${e=>e.$color}10;
  }
`,W6=k.div`
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding-bottom: 4px;
  
  &::-webkit-scrollbar {
    display: none;
  }
`,Ti=k.button`
  padding: 8px 16px;
  border-radius: 99px;
  border: none;
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;
  background-color: ${e=>e.$active?e.theme.colors.primary:e.theme.colors.surfaceContainerHigh};
  color: ${e=>e.$active?"#ffffff":e.theme.colors.onSurfaceVariant};
  transition: ${e=>e.theme.transitions.default};

  &:hover {
    background-color: ${e=>e.$active?e.theme.colors.primary:e.theme.colors.outlineVariant};
  }
`,H6=k.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`,U6=k.article`
  background-color: ${e=>e.theme.colors.surfaceContainerLowest};
  border-radius: 16px;
  border: 1px solid ${e=>e.theme.colors.border};
  overflow: hidden;
  transition: transform 0.2s;

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${e=>e.theme.shadows.sm};
  }
`,G6=k.div`
  padding: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  
  .author {
    display: flex;
    align-items: center;
    gap: 12px;
    
    img {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      object-fit: cover;
    }
    
    .meta {
      display: flex;
      flex-direction: column;
      
      .name {
        font-weight: 700;
        font-size: 14px;
        color: ${e=>e.theme.colors.onSurface};
      }
      
      .time {
        font-size: 11px;
        color: ${e=>e.theme.colors.onSurfaceVariant};
      }
    }
  }

  .options {
    background: none;
    border: none;
    color: ${e=>e.theme.colors.outline};
    cursor: pointer;
    font-size: 18px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
`,X6=k.div`
  padding: 0 16px 16px;
  font-size: 14px;
  line-height: 1.5;
  color: ${e=>e.theme.colors.onSurface};
`,Q6=k.div`
  height: 240px;
  background-color: #f1f5f9;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`,Y6=k.div`
  padding: 0 16px 16px;
  display: flex;
  gap: 16px;
  align-items: center;
  
  .details {
    flex: 1;
    
    .venue {
      font-size: 16px;
      font-weight: 700;
      color: ${e=>e.theme.colors.onSurface};
    }
    
    .location {
      font-size: 13px;
      color: ${e=>e.theme.colors.onSurfaceVariant};
    }
  }

  .speed-grid {
    display: flex;
    gap: 8px;
  }
`,qy=k.div`
  background-color: ${e=>e.theme.colors.surfaceContainerHigh};
  border: 1px solid ${e=>e.$type==="down"?e.theme.colors.success+"22":e.theme.colors.primary+"22"};
  border-radius: 12px;
  padding: 10px 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 80px;

  svg {
    font-size: 14px;
    color: ${e=>e.$type==="down"?e.theme.colors.success:e.theme.colors.primary};
    margin-bottom: 2px;
  }

  .num {
    font-weight: 800;
    font-size: 18px;
    color: ${e=>e.$type==="down"?e.theme.colors.success:e.theme.colors.primary};
  }

  .unit {
    font-size: 9px;
    font-weight: 600;
    color: ${e=>e.theme.colors.onSurfaceVariant};
  }
`;k.span`
  background-color: ${e=>e.theme.colors.secondaryContainer};
  color: ${e=>e.theme.colors.onSecondaryContainer};
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
`;const K6=k.div`
  padding: 12px 16px;
  border-top: 1px solid ${e=>e.theme.colors.border}44;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: ${e=>e.theme.colors.surfaceContainerLowest};
`,q6=k.div`
  display: flex;
  gap: 20px;
`,ja=k.button`
  background: none;
  border: none;
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: ${e=>e.$active?e.theme.colors.danger:e.theme.colors.onSurfaceVariant};
  cursor: pointer;

  &:hover {
    color: ${e=>e.$active?e.theme.colors.danger:e.theme.colors.primary};
  }
  
  svg {
    font-size: 16px;
    fill: ${e=>e.$active?"currentColor":"none"};
  }
`,Z6=k.div`
  height: 160px;
  border-radius: 12px;
  overflow: hidden;
  position: relative;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    filter: grayscale(1);
  }
  
  .map-overlay {
    position: absolute;
    inset: 0;
    background-color: rgba(53, 37, 205, 0.08);
  }

  .pulse-marker {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 12px;
    height: 12px;
    background-color: ${e=>e.theme.colors.primary};
    border-radius: 50%;
    border: 2px solid white;
    box-shadow: ${e=>e.theme.shadows.md};
    
    &::after {
      content: '';
      position: absolute;
      inset: -6px;
      border: 2px solid ${e=>e.theme.colors.primary};
      border-radius: 50%;
      animation: ${z6} 1.5s infinite;
    }
  }

  .active-badge {
    position: absolute;
    bottom: 8px;
    left: 8px;
    background-color: ${e=>e.theme.colors.surfaceContainerLowest};
    padding: 2px 8px;
    border-radius: 4px;
    font-size: 9px;
    font-weight: 700;
    box-shadow: ${e=>e.theme.shadows.sm};
  }
`,J6=k.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 0 8px;
  
  a {
    font-size: 11px;
    color: ${e=>e.theme.colors.outline};
    text-decoration: none;

    &:hover {
      color: ${e=>e.theme.colors.primary};
      text-decoration: underline;
    }
  }
  
  p {
    font-size: 11px;
    color: ${e=>e.theme.colors.outline};
    width: 100%;
    margin-top: 8px;
  }
`,eT=[{id:"post-1",authorName:"Elena Rodriguez",authorAvatar:"https://lh3.googleusercontent.com/aida-public/AB6AXuCwD_c8TnU-IOi1Vpbiobeb9KgLrTBeLhKwC49S7jSYndqo7zv91Tz4cGLXi-KPoV9Hj0_ex4hfoUjvVbDhV5_aBW8doG0aWskp6VFOBums2PJl9RSdC661-q7Z5LpacO84UUzHi5Iwvj4auf59-k291IGiKzFWYwYKwFimoaswHoFfSSIKw7y9P3_jOvNsUB2VMlB3Xj15x-hanLh3RbPc-bHbhe1v6oHYZ6QvZ9KwTlJ-sw6dYnaIRmvkMGNOjEhqPTRc8WM5",timeAgo:"2 hours ago",location:"Lisbon, Portugal",type:"gem",comment:"Found this incredible rooftop secret in Chiado! 🤫 The view over the Tagus is breathtaking and they have power outlets at every single table. Perfect for a sunset focus session. Highly recommended for digital nomads in Lisbon.",image:"https://lh3.googleusercontent.com/aida-public/AB6AXuC564WWRmg27gEY4Su6vYSZM2xKxqhoJH3ZVyj8Sz78vGqgGOaewyGeAkJ_zAMLE-GJV5cUcWeFS9gD16GMRV8RqI8zLlgOdSaKwzgY4YddUQEvx9WoIbELyw5Qv6Ykep1axYL7cPIzSSgANDnu3jv7FmUoeSTEq1nENxX07tADkWYvY7G2dqTlLePv6Q3jTnu5PtmwciiWIdsI00kYmB8U9A2yUZHWbTQLHrkhWbmRZlLs-57VqiAj6Qld3DE1dZRUh1LlQW1X",likes:142,comments:28,liked:!1,bookmarked:!0},{id:"post-2",authorName:"Mark Chen",authorAvatar:"https://lh3.googleusercontent.com/aida-public/AB6AXuAPuS8CflaC_hTnCB3s9i9-C7Ds-wDQxlsupXSz15ST07WnHSzpriQbKOmEaQbR5PYdjBBMlxAlccXB3ooqjvtKXFg8FHm1imbpOEqfSAUzO8ZySnxJyf1P4q-KpXsaB2dn1feS6cKwJLUzNnGZFosOVbT5fe2zUmshCcj2EALElg5fV2ww0_Azj9guGS09RW4i3TbO0ZCTshI2I-Sl9dtp0t_AbscBC-FkCzs0AimqqN50KzKddc4VELVY_utZ7c1-j9vdqyTL",timeAgo:"5 hours ago",location:"Tokyo, Japan",type:"speed",comment:"Verified the WiFi speed at Starbucks Reserve Roastery. Unbelievably fast and reliable connection.",venueName:"Starbucks Reserve Roastery",downloadSpeed:245,uploadSpeed:180,image:"https://lh3.googleusercontent.com/aida-public/AB6AXuD13JZA7utNCigSRVdbzpaMA8X9PYv2YPzIfw1MNHNQ85jgRJUwJJFpxvIuB3-RnCdmkNB3nHj4uFxlCOAdQ28Soen9b-unpDSKzJ0R68KW-omw4CWIpGJMBPLcwLRGwV1vJfIuURw764uva0vaG1wVSd-Mfs4mZ78r59FuPaRs24-0z-ALdpCZtziA7ySUJIggyWq2ziRy9VFrfrjDN0li7g6IP5miJG2fW7GyiA-oKUBi07fji_qtWstQPR1ujmt6GlavUwxq",likes:95,comments:8,liked:!0,bookmarked:!1},{id:"post-3",authorName:"Sarah Jenkins",authorAvatar:"https://lh3.googleusercontent.com/aida-public/AB6AXuBe-_uOugQsHSHfzy6f2pvi165WL-zqRhCMiRXz932pIN-yaP9eCj-rI6rlrS69wAqpZygpQADvah0R-U8rfsT0ZnsuEZu6D0fmRUg9MGeLRLvAIeX6r9RszpZ8Bc0NtuBfbjlCb37I_3jXM_EoQ2QsOpfPKA3jsH90WUjeElbiROYhMH_Jf5aacrSXhhLbMK7iKURmVhhlpruvf43PvmqsbpOLCKO-57nEJyvJGa2DVuV8x_py9Z5FpsqK0SyfYa9zrmYnSHPm",timeAgo:"8 hours ago",location:"Berlin, Germany",type:"standard",comment:"Just settled into St. Oberholz. It's a classic for a reason! The noise level is just right and the coffee is actually decent. Anyone else here today? 👋",likes:65,comments:12,liked:!1,bookmarked:!1}],tT=()=>{const e=yi(),t=ri(),[n,r]=y.useState(eT),[o,i]=y.useState("All"),[s,a]=y.useState(!1),[l,u]=y.useState(""),[d,f]=y.useState("standard"),p=g=>{r(m=>m.map(v=>v.id===g?{...v,likes:v.liked?v.likes-1:v.likes+1,liked:!v.liked}:v))},h=g=>{r(m=>m.map(v=>{if(v.id===g){const b=!v.bookmarked;return we.show({title:b?"Saved to Bookmarks":"Removed Bookmark",message:b?"Post added to your bookmarks list.":"Post removed from bookmarks.",color:"blue"}),{...v,bookmarked:b}}return v}))},x=()=>{if(!l.trim())return;const g={id:`post-${Date.now()}`,authorName:"Pranav Prakash",authorAvatar:"https://lh3.googleusercontent.com/aida-public/AB6AXuCh9zaBzd0dAR2AQEuVcjxuf3Um5cq9mQ4YGRUtl1tsog-15P_UBfNmG--n26IcExkDrSrd0s563TMuMUgRsgwaVro9kzlcvZlq7hmpc5tPHRq6ly63duz6Ftqbd86K_VOHuHSyQuzaPGgTJ-n9rFXnqRsLS2xPdKKnzuv9maIJJHId_tMMz5RSExAfc_B9T5j4b8aOcZyLlIaO173-lOvDx9ZOnkQpiZHpwjXM7hc8ULixmZuhbjyciC6azByxB0219adgT01u",timeAgo:"Just now",location:"London, UK",type:d,comment:l,likes:0,comments:0,liked:!1,bookmarked:!1};d==="speed"&&(g.venueName="The Kinetic Hub",g.downloadSpeed=824,g.uploadSpeed=450),r([g,...n]),u(""),a(!1),we.show({title:"Post Published!",message:"Your report was shared with the WorkSpot community.",color:"green"})},w=()=>{t($n("venue")),e("/venue/kinetic-hub")},S=n.filter(g=>o==="All"?!0:o==="Hidden Gems"?g.type==="gem":o==="WiFi Speed"?g.type==="speed":o==="Cafes"?g.location.toLowerCase().includes("berlin")||g.comment.toLowerCase().includes("starbucks"):o==="Coworking"?g.type==="gem"&&g.comment.toLowerCase().includes("rooftop"):!0);return c.jsxs(M6,{children:[c.jsxs(L6,{children:[c.jsxs(Yy,{children:[c.jsxs(ka,{children:[c.jsx(od,{children:"Trending Cities"}),c.jsxs(Ky,{children:[c.jsxs(id,{onClick:()=>i("All"),children:[c.jsxs("div",{className:"flag-name",children:[c.jsx("span",{className:"flag",children:"🇵🇹"}),c.jsxs("div",{children:[c.jsx("span",{className:"name",children:"Lisbon"}),c.jsx("p",{className:"count",children:"124 new spots"})]})]}),c.jsx(ed,{size:16})]}),c.jsxs(id,{onClick:()=>i("All"),children:[c.jsxs("div",{className:"flag-name",children:[c.jsx("span",{className:"flag",children:"🇯🇵"}),c.jsxs("div",{children:[c.jsx("span",{className:"name",children:"Tokyo"}),c.jsx("p",{className:"count",children:"89 new spots"})]})]}),c.jsx(ed,{size:16})]}),c.jsxs(id,{onClick:()=>i("All"),children:[c.jsxs("div",{className:"flag-name",children:[c.jsx("span",{className:"flag",children:"🇲🇽"}),c.jsxs("div",{children:[c.jsx("span",{className:"name",children:"Mexico City"}),c.jsx("p",{className:"count",children:"67 new spots"})]})]}),c.jsx(ed,{size:16})]})]})]}),c.jsxs(ka,{children:[c.jsx(od,{children:"Top Contributors"}),c.jsxs(Ky,{children:[c.jsxs(sd,{children:[c.jsx("img",{alt:"Elena Avatar",src:"https://lh3.googleusercontent.com/aida-public/AB6AXuCwD_c8TnU-IOi1Vpbiobeb9KgLrTBeLhKwC49S7jSYndqo7zv91Tz4cGLXi-KPoV9Hj0_ex4hfoUjvVbDhV5_aBW8doG0aWskp6VFOBums2PJl9RSdC661-q7Z5LpacO84UUzHi5Iwvj4auf59-k291IGiKzFWYwYKwFimoaswHoFfSSIKw7y9P3_jOvNsUB2VMlB3Xj15x-hanLh3RbPc-bHbhe1v6oHYZ6QvZ9KwTlJ-sw6dYnaIRmvkMGNOjEhqPTRc8WM5"}),c.jsxs("div",{className:"meta",children:[c.jsx("span",{className:"name",children:"Elena Rodriguez"}),c.jsx("span",{className:"role",children:"Master Explorer"})]})]}),c.jsxs(sd,{children:[c.jsx("img",{alt:"Mark Avatar",src:"https://lh3.googleusercontent.com/aida-public/AB6AXuABHsTS68KD1YFlB9DjbqxgQ-bKMWDNKMdG7ahyoIy4i0ls8njLCFl_wpPn_AE-Qf7UIUHqtdhOoYMvDpuzjZQFSU62dAmUS4wbHZojflQFYURcEFvsGWBy-uPsGCimrk6cMpBiq5EIYEh8aJs8PkZCGxrV3NHnxnu_dPvuTHWOQxdAf4YIHE_cWuO5GfgJ19QoiyDUQP_o6jAEyMdgFC7VXjZLytAaP5iT3_s4EUSg9sZqXBjd4Gt9qw-T93BXCTr6pi9C5qnt"}),c.jsxs("div",{className:"meta",children:[c.jsx("span",{className:"name",children:"Mark Chen"}),c.jsx("span",{className:"role",children:"WiFi Guru"})]})]}),c.jsxs(sd,{children:[c.jsx("img",{alt:"Sarah Avatar",src:"https://lh3.googleusercontent.com/aida-public/AB6AXuCv3M9ts-3jM5OZuacO8wiXY2T2H1asBkos_ghQ_I1sS5lhVatBq6O3ge0YrXq8FYqgU3IIumChZafA43M-6GVvlIBNMKL90SLVZ2b3eRji2OvgITIo_-HkbDR7LatSQ8wi0yO7jLWRBqiezLFLFecISKoudNxF7ao5TYdrWxbyGoM3hOGibOSX-x9U7jlUa5-5O8KjWZW151O7Tra_hWMt1NYlNzfmWuJoA7ZCQh1G0-0hBlHtiPy5n5hVR8RUg82EFSTQJ1dI"}),c.jsxs("div",{className:"meta",children:[c.jsx("span",{className:"name",children:"Sarah Jenkins"}),c.jsx("span",{className:"role",children:"Local Guide"})]})]})]})]})]}),c.jsxs(I6,{children:[c.jsxs(D6,{children:[c.jsxs(B6,{children:[c.jsx("img",{alt:"user avatar",src:"https://lh3.googleusercontent.com/aida-public/AB6AXuCh9zaBzd0dAR2AQEuVcjxuf3Um5cq9mQ4YGRUtl1tsog-15P_UBfNmG--n26IcExkDrSrd0s563TMuMUgRsgwaVro9kzlcvZlq7hmpc5tPHRq6ly63duz6Ftqbd86K_VOHuHSyQuzaPGgTJ-n9rFXnqRsLS2xPdKKnzuv9maIJJHId_tMMz5RSExAfc_B9T5j4b8aOcZyLlIaO173-lOvDx9ZOnkQpiZHpwjXM7hc8ULixmZuhbjyciC6azByxB0219adgT01u"}),c.jsx(F6,{onClick:()=>a(!0),children:"Post a hidden gem or WiFi report..."})]}),c.jsxs(V6,{children:[c.jsxs(ad,{$color:"#3525cd",onClick:()=>{f("gem"),a(!0)},children:[c.jsx(nN,{}),c.jsx("span",{children:"Photo"})]}),c.jsxs(ad,{$color:"#006c4a",onClick:()=>{f("speed"),a(!0)},children:[c.jsx(wb,{}),c.jsx("span",{children:"Speed Test"})]}),c.jsxs(ad,{$color:"#684000",onClick:()=>{f("standard"),a(!0)},children:[c.jsx(Yc,{}),c.jsx("span",{children:"Location"})]})]})]}),c.jsxs(W6,{children:[c.jsx(Ti,{$active:o==="All",onClick:()=>i("All"),children:"All Reports"}),c.jsx(Ti,{$active:o==="Hidden Gems",onClick:()=>i("Hidden Gems"),children:"💎 Hidden Gems"}),c.jsx(Ti,{$active:o==="WiFi Speed",onClick:()=>i("WiFi Speed"),children:"⚡ WiFi Speed"}),c.jsx(Ti,{$active:o==="Cafes",onClick:()=>i("Cafes"),children:"☕ Cafes"}),c.jsx(Ti,{$active:o==="Coworking",onClick:()=>i("Coworking"),children:"🏢 Coworking"})]}),c.jsx(H6,{children:S.map(g=>c.jsxs(U6,{children:[c.jsxs(G6,{children:[c.jsxs("div",{className:"author",children:[c.jsx("img",{alt:g.authorName,src:g.authorAvatar}),c.jsxs("div",{className:"meta",children:[c.jsx("span",{className:"name",children:g.authorName}),c.jsxs("span",{className:"time",children:[g.timeAgo," • ",g.location]})]})]}),c.jsx("button",{className:"options",children:c.jsx(kb,{})})]}),c.jsx(X6,{children:c.jsx("p",{children:g.comment})}),g.type==="speed"&&g.downloadSpeed&&c.jsxs(Y6,{children:[c.jsxs("div",{className:"details",children:[c.jsx("span",{className:"venue",children:g.venueName}),c.jsx("p",{className:"location",children:"Tokyo, Japan"})]}),c.jsxs("div",{className:"speed-grid",children:[c.jsxs(qy,{$type:"down",children:[c.jsx(rN,{}),c.jsx("span",{className:"num",children:g.downloadSpeed}),c.jsx("span",{className:"unit",children:"Mbps"})]}),c.jsxs(qy,{$type:"up",children:[c.jsx(U_,{}),c.jsx("span",{className:"num",children:g.uploadSpeed}),c.jsx("span",{className:"unit",children:"Mbps"})]})]})]}),g.image&&c.jsx(Q6,{children:c.jsx("img",{alt:"workspace upload",src:g.image})}),c.jsxs(K6,{children:[c.jsxs(q6,{children:[c.jsxs(ja,{$active:g.liked,onClick:()=>p(g.id),children:[c.jsx(Gh,{}),c.jsx("span",{children:g.likes})]}),c.jsxs(ja,{children:[c.jsx(eN,{}),c.jsx("span",{children:g.comments})]}),c.jsx(ja,{children:c.jsx(Sb,{})})]}),g.type==="speed"?c.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px"},children:[c.jsxs("span",{style:{display:"flex",alignItems:"center",gap:"4px",fontSize:"12px",color:"#006c4a",fontWeight:"bold"},children:[c.jsx(jb,{})," Verified"]}),c.jsx("button",{style:{border:"none",background:"#3525cd",color:"white",padding:"6px 12px",borderRadius:"8px",fontSize:"12px",fontWeight:"bold",cursor:"pointer"},onClick:()=>w(),children:"See Details"})]}):c.jsx(ja,{$active:g.bookmarked,onClick:()=>h(g.id),children:c.jsx(Eb,{})})]})]},g.id))})]}),c.jsxs(Yy,{className:"right-sidebar",children:[c.jsxs(ka,{style:{borderLeft:"4px solid #3525cd"},children:[c.jsx("span",{style:{fontSize:"11px",fontWeight:"bold",color:"#3525cd",textTransform:"uppercase"},children:"Premium Feature"}),c.jsx("h4",{style:{fontSize:"16px",fontWeight:"800",margin:"8px 0 4px"},children:"Join the 1Gbps Club"}),c.jsx("p",{style:{fontSize:"12px",color:"#464555",lineHeight:1.4},children:"Unlock exclusive access to our highest verified fiber-optic workspaces."}),c.jsx("button",{style:{width:"100%",border:"none",background:"#3525cd",color:"white",fontWeight:"bold",fontSize:"13px",padding:"10px",borderRadius:"8px",cursor:"pointer",marginTop:"16px"},onClick:()=>{we.show({title:"Upgrade Successful",message:"You have joined the 1Gbps Club!",color:"green"})},children:"Upgrade Now"})]}),c.jsxs(ka,{children:[c.jsx(od,{children:"Activity Map"}),c.jsxs(Z6,{children:[c.jsx("img",{alt:"Lisbon mini map",src:"https://lh3.googleusercontent.com/aida-public/AB6AXuCtAFxUaIyoVXJGToskPem9GKzH3dB-crp3glYpvB9VXESHQqfJE09uOLuKQKZ_GFibTrLKXzHU1hkcbNUUzU8YhMUyVTNLQwb6W2pd1ROZqI5-CSv2JMD4cVjXJSeKWauUJR3s_EPsWbBwXlQyJlGWGCD-pVhXgxz-WvaViv8syvrRVUt0oi6miikHAZe4bR6mE2M9SsuHYrlmwFEGwDbnj4AtzzFSnqTbcBu6-ClwnIOQpOEsA629cKWmImzkvSSPNhknX0ai"}),c.jsx("div",{className:"map-overlay"}),c.jsx("div",{className:"pulse-marker"}),c.jsx("div",{className:"active-badge",children:"12 Active Users Nearby"})]})]}),c.jsxs(J6,{children:[c.jsx("a",{href:"#",children:"About"}),c.jsx("a",{href:"#",children:"Privacy"}),c.jsx("a",{href:"#",children:"Terms"}),c.jsx("a",{href:"#",children:"Help Center"}),c.jsx("p",{children:"© 2026 WorkSpot Inc."})]})]})]}),c.jsx(kt,{opened:s,onClose:()=>a(!1),title:c.jsx("span",{style:{fontWeight:"bold",fontSize:"16px"},children:"Share workspace report"}),centered:!0,radius:"lg",children:c.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"16px"},children:[c.jsx("textarea",{placeholder:d==="gem"?"Where is this hidden gem and what makes it special?":d==="speed"?"What venue did you run a speed test at?":"What's on your mind?",rows:4,value:l,onChange:g=>u(g.target.value),style:{width:"100%",borderRadius:"12px",border:"1px solid #c7c4d8",padding:"12px",outline:"none",fontSize:"14px",fontFamily:"Inter"}}),c.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[c.jsxs("div",{style:{display:"flex",gap:"8px"},children:[c.jsx("button",{onClick:()=>f("standard"),style:{border:"none",background:d==="standard"?"#dae2fd":"transparent",padding:"6px 12px",borderRadius:"8px",fontSize:"12px",fontWeight:"bold",cursor:"pointer",color:"#3525cd"},children:"Standard"}),c.jsx("button",{onClick:()=>f("gem"),style:{border:"none",background:d==="gem"?"#dae2fd":"transparent",padding:"6px 12px",borderRadius:"8px",fontSize:"12px",fontWeight:"bold",cursor:"pointer",color:"#3525cd"},children:"Gem 💎"}),c.jsx("button",{onClick:()=>f("speed"),style:{border:"none",background:d==="speed"?"#dae2fd":"transparent",padding:"6px 12px",borderRadius:"8px",fontSize:"12px",fontWeight:"bold",cursor:"pointer",color:"#3525cd"},children:"Speed ⚡"})]}),c.jsx("button",{onClick:x,disabled:!l.trim(),style:{border:"none",background:"#3525cd",color:"white",padding:"8px 20px",borderRadius:"12px",fontSize:"14px",fontWeight:"bold",cursor:"pointer",opacity:l.trim()?1:.5},children:"Post"})]})]})})]})},nT=Zt`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`,rT=k.div`
  max-width: 1000px;
  margin: 0 auto;
  padding: 24px 16px;
  animation: ${nT} 0.4s ease-out;
  overflow-y: auto;
  height: 100%;

  /* Custom scrollbar styling */
  &::-webkit-scrollbar {
    width: 6px;
  }
  &::-webkit-scrollbar-track {
    background: transparent;
  }
  &::-webkit-scrollbar-thumb {
    background-color: ${e=>e.theme.colors.outlineVariant};
    border-radius: 10px;
  }
`,oT=k.h2`
  font-size: 28px;
  font-weight: 800;
  color: ${e=>e.theme.colors.primary};
  margin-bottom: 24px;
`,iT=k.div`
  display: flex;
  border-bottom: 1px solid ${e=>e.theme.colors.border};
  width: 100%;
  margin-bottom: 24px;
`,Zy=k.button`
  flex: 1;
  background: none;
  border: none;
  padding: 14px;
  font-family: 'Inter', sans-serif;
  font-size: 15px;
  font-weight: 700;
  color: ${e=>e.$active?e.theme.colors.primary:e.theme.colors.onSurfaceVariant};
  cursor: pointer;
  position: relative;
  transition: ${e=>e.theme.transitions.default};
  border-bottom: 2px solid ${e=>e.$active?e.theme.colors.primary:"transparent"};

  &:hover {
    color: ${e=>e.theme.colors.primary};
  }
`,sT=k.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`,Jy=k.div`
  background-color: ${e=>e.theme.colors.surfaceContainerLowest};
  border-radius: 16px;
  border: 1px solid ${e=>e.theme.colors.border}66;
  box-shadow: ${e=>e.theme.shadows.sm};
  overflow: hidden;
  display: flex;
  flex-direction: column;
  opacity: ${e=>e.$isPast?.85:1};
  filter: ${e=>e.$isPast?"grayscale(0.1)":"none"};
  transition: ${e=>e.theme.transitions.default};

  &:hover {
    box-shadow: ${e=>e.theme.shadows.md};
  }

  @media (min-width: 769px) {
    flex-direction: row;
    height: 180px;
  }
`,aT=k.div`
  height: 140px;
  position: relative;
  background-color: #cbd5e1;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  @media (min-width: 769px) {
    width: 260px;
    height: 100%;
    flex-shrink: 0;
  }
`,lT=k.span`
  position: absolute;
  top: 12px;
  right: 12px;
  background-color: ${e=>e.theme.colors.secondaryContainer};
  color: ${e=>e.theme.colors.secondary};
  padding: 4px 10px;
  border-radius: 8px;
  font-size: 11px;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 6px;
  box-shadow: ${e=>e.theme.shadows.sm};
`,cT=k.div`
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex-grow: 1;
  justify-content: space-between;
`,uT=k.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  
  .title-group {
    display: flex;
    flex-direction: column;
  }
  
  .title {
    font-size: 18px;
    font-weight: 700;
    color: ${e=>e.theme.colors.onSurface};
  }

  .loc {
    font-size: 12px;
    color: ${e=>e.theme.colors.onSurfaceVariant};
  }

  .code {
    font-size: 13px;
    font-weight: 700;
    color: ${e=>e.theme.colors.primary};
  }
`,dT=k.div`
  display: flex;
  gap: 16px;
  padding: 10px 0;
  border-top: 1px solid ${e=>e.theme.colors.border}33;
  border-bottom: 1px solid ${e=>e.theme.colors.border}33;

  .item {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 13px;
    color: ${e=>e.theme.colors.onSurface};
    
    svg {
      color: ${e=>e.theme.colors.primary};
    }
  }
`,fT=k.div`
  display: flex;
  gap: 12px;
`,pT=k.button`
  flex: 1;
  padding: 10px;
  border-radius: 8px;
  border: none;
  background-color: ${e=>e.theme.colors.primary};
  color: white;
  font-weight: 700;
  font-size: 13px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  cursor: pointer;
  transition: ${e=>e.theme.transitions.default};

  &:hover {
    background-color: ${e=>e.theme.colors.primaryContainer};
  }
`,ev=k.button`
  width: 42px;
  height: 38px;
  border-radius: 8px;
  border: 1px solid ${e=>e.theme.colors.border};
  background: transparent;
  color: ${e=>e.theme.colors.onSurfaceVariant};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  
  &:hover {
    background-color: ${e=>e.theme.colors.sidebarActiveBg};
    color: ${e=>e.theme.colors.primary};
  }
`,hT=k.div`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px;
  
  img {
    width: 80px;
    height: 80px;
    border-radius: 12px;
    object-fit: cover;
    background-color: #e2e8f0;
  }
  
  .details {
    flex-grow: 1;
    display: flex;
    flex-direction: column;
    
    .name {
      font-weight: 700;
      font-size: 14px;
      color: ${e=>e.theme.colors.onSurface};
    }
    
    .loc {
      font-size: 12px;
      color: ${e=>e.theme.colors.onSurfaceVariant};
      margin-top: 2px;
    }
    
    .date {
      font-size: 12px;
      color: ${e=>e.theme.colors.onSurfaceVariant};
      margin-top: 6px;
      font-weight: 500;
    }
  }
`,mT=k.button`
  background: none;
  border: none;
  color: ${e=>e.theme.colors.primary};
  font-weight: 700;
  font-size: 13px;
  cursor: pointer;
  padding: 8px 12px;
  border-radius: 8px;
  
  &:hover {
    background-color: ${e=>e.theme.colors.sidebarActiveBg};
  }
`,gT=[{id:"#WS-9902",name:"Nexus Innovation Hub",loc:"Shibuya City, Tokyo",date:"Oct 24, 2026",time:"09:00 - 17:00",image:"https://lh3.googleusercontent.com/aida-public/AB6AXuDcS-uc7NDgFh85qbirVnCO4O4X_sag_YI5pRC3kPMqa_GvSdbOkmXqlUIXgDMoNGm7XFGscvAuTaFo8Nq5IadxHwLzGj_v9mAUa_-PHbWe8WI48UjnqoQ4Wf3PViAq7qki7Z41OK5B2ADBwrsxOrHlgXYcCO__nradMbOKaKdmDKIsiQHITEOAImHviLH2Hrqe8oMd_9RaQFVrxKBXytkE_bvQ5qAq93FyKwzck_bP9tqHpHyPIs21tPKFBo4iLi-rjxECzmkD",hasBadge:!0},{id:"#WS-8841",name:"The Roastery Lounge",loc:"Mitte, Berlin",date:"Oct 26, 2026",time:"11:00 - 15:00",image:"https://lh3.googleusercontent.com/aida-public/AB6AXuDGTJRw1BdNhKOmn6eN3oIuQymQ_yKo0c2a0vfvFITq-xKulwTpx8xqENyGLxcdS899eGiohdIKdtnPRG4VdoOPth_Q8j1Xojr_9ZAQNN-DK4YypoKctxAFGT55m4urK9O7LroLX1wfVOqrhv3QxRsm5Hok3Qjgs3Zauh-BQCVzBGeARzwTwXteZ19IAQD3xlt_C_xAssrOruriqUOyh0NzCZSXhK4DIgPKLPq2YzyOiDuLHVSSBU8URSj6E1ZJX8gY65QAoq0U"}],tv=[{id:"#WS-4012",name:"Green Loft Studios",loc:"Shoreditch, London",date:"Oct 12, 2025",time:"10:00 - 18:00",image:"https://lh3.googleusercontent.com/aida-public/AB6AXuD6ge-e7wefTbXKjXOuwhwpZW9nLj100daQJEzwtPvc2_SjA3ZkdB4oxjnU0owD0pWPlSSO4X_5pmH5wnTy0N7j6FMDd_fQ9ZZjmTa9IEdXKpB0PjTYJu3WTtS-MYxRCXMWUb_TBiTA5dEX-W4YoP38B8-KecP3VPWvYW-qOQecz8BpEYg-QTxseqTgI-JnZ9upi2fXxnRqoKfFaRGcDZAfsSIuw2xKB4JCTwiYHnP_NA8R4lO_9-_asozvSvrxe_SsLSV_njEQ"},{id:"#WS-3105",name:"Cloud Peak Offices",loc:"Silicon Valley, CA",date:"Oct 05, 2025",time:"09:00 - 14:00",image:"https://lh3.googleusercontent.com/aida-public/AB6AXuAr6YzyVES6LsXfCNBbGsb8RH3PMBO2twq8NBbVLeOrntFgHSjAzpn4rQWkIqcWUmcczHKuYkHOyYAz-n3dX2oa44cVU9UVqaIIgRmjZONFTkhnjyV4Rw2aMS37XKxswnSOoNo4PywoRjw7AXrbdhx8tHLRLYO9QKsWqKqKC71u0C-OwrlUb4FKmdXp51RJHeoe_Ihr3ahFhvbkgtDhV-84-MSCpjsP4J5VQ9MqgOYT9D4D2Y3xUwnSfE1jGaCPQCsDqr-kWW-V"}],yT=()=>{const e=ri(),[t,n]=y.useState("upcoming"),i=[...dn(u=>u.booking.bookings).map(u=>({id:u.id,name:u.deskName.replace(" Desk",""),loc:"Midtown Innovation District, London",date:new Date(u.startTime).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"}),time:`${new Date(u.startTime).toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit",hour12:!1})} - ${new Date(u.endTime).toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit",hour12:!1})}`,image:"https://lh3.googleusercontent.com/aida-public/AB6AXuB3InIJBQ6hBJm8I3ni8WsxVsUkWAUuNglsqfi0Vyo3bzc2khPnEYzmvR_C9_GitdbMMwKJOGCw-x9KdmnoX4x8Uy3CX4uE1DIXMr0zDJy29TeSpvFS_g6jvMQRWg6ZN5Rl15OfUqVFA8hGGSAsxQHDiLLuIqCRzfhKIqnmvlZDpVreT_U2DIoEf3fDz-dSKk2mK66WmYmMLVb1YR_ccfAyPgcKhdencpg4HgbucGUSTI2BoRDffbiV1j_mx0JtgPyHoT-m2Pkh",hasBadge:!0})),...gT],s=u=>{we.show({title:"Directions Generated",message:`Showing directions to ${u} on Apple/Google Maps.`,color:"blue"})},a=(u,d)=>{u.startsWith("WS-")&&e(j_(u)),we.show({title:"Booking Cancelled",message:`Your reservation for ${d} has been cancelled successfully.`,color:"red"})},l=u=>{we.show({title:"Review Workspace",message:`Opening review editor for ${u}. Share your feedback!`,color:"green"})};return c.jsxs(rT,{children:[c.jsx(oT,{children:"My Bookings"}),c.jsxs(iT,{children:[c.jsxs(Zy,{$active:t==="upcoming",onClick:()=>n("upcoming"),children:["Upcoming (",i.length,")"]}),c.jsxs(Zy,{$active:t==="past",onClick:()=>n("past"),children:["Past (",tv.length,")"]})]}),c.jsx(sT,{children:t==="upcoming"?i.map((u,d)=>c.jsxs(Jy,{children:[c.jsxs(aT,{children:[c.jsx("img",{alt:u.name,src:u.image}),u.hasBadge&&c.jsxs(lT,{children:[c.jsx("span",{style:{width:"6px",height:"6px",backgroundColor:"#006c4a",borderRadius:"50%"}}),"Plenty of Seats"]})]}),c.jsxs(cT,{children:[c.jsxs(uT,{children:[c.jsxs("div",{className:"title-group",children:[c.jsx("span",{className:"title",children:u.name}),c.jsx("span",{className:"loc",children:u.loc})]}),c.jsx("span",{className:"code",children:u.id})]}),c.jsxs(dT,{children:[c.jsxs("div",{className:"item",children:[c.jsx($b,{}),c.jsx("span",{children:u.date})]}),c.jsxs("div",{className:"item",children:[c.jsx(Xh,{}),c.jsx("span",{children:u.time})]})]}),c.jsxs(fT,{children:[c.jsxs(pT,{onClick:()=>s(u.name),children:[c.jsx(Cb,{}),"Get Directions"]}),c.jsx(ev,{title:"Cancel Booking",onClick:()=>a(u.id,u.name),children:c.jsx(V_,{style:{color:"#ba1a1a"}})}),c.jsx(ev,{title:"More Options",children:c.jsx(kb,{})})]})]})]},d)):tv.map((u,d)=>c.jsx(Jy,{$isPast:!0,children:c.jsxs(hT,{children:[c.jsx("img",{alt:u.name,src:u.image}),c.jsxs("div",{className:"details",children:[c.jsx("span",{className:"name",children:u.name}),c.jsx("span",{className:"loc",children:u.loc}),c.jsxs("span",{className:"date",children:[u.date," • ",u.time]})]}),c.jsx(mT,{onClick:()=>l(u.name),children:"Review"})]})},d))})]})},vT=Zt`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`,xT=Zt`
  from { height: 0; }
  to { height: ${e=>e.$height}%; }
`,wT=Zt`
  0% { transform: scale(0.95); opacity: 0.5; }
  50% { transform: scale(1.15); opacity: 1; }
  100% { transform: scale(0.95); opacity: 0.5; }
`,bT=k.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px 16px;
  animation: ${vT} 0.4s ease-out;
  overflow-y: auto;
  height: 100%;

  /* Custom scrollbar styling */
  &::-webkit-scrollbar {
    width: 6px;
  }
  &::-webkit-scrollbar-track {
    background: transparent;
  }
  &::-webkit-scrollbar-thumb {
    background-color: ${e=>e.theme.colors.outlineVariant};
    border-radius: 10px;
  }
`,ST=k.nav`
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: ${e=>e.theme.colors.onSurfaceVariant};
  margin-bottom: 20px;
  
  span.link {
    cursor: pointer;
    &:hover {
      color: ${e=>e.theme.colors.primary};
      text-decoration: underline;
    }
  }

  span.active {
    font-weight: 700;
    color: ${e=>e.theme.colors.primary};
  }
`,CT=k.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-template-rows: repeat(2, 160px);
  gap: 8px;
  margin-bottom: 24px;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: ${e=>e.theme.shadows.sm};

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    grid-template-rows: repeat(2, 120px);
  }
`,$a=k.div`
  grid-column: span ${e=>e.$spanX||1};
  grid-row: span ${e=>e.$spanY||1};
  position: relative;
  overflow: hidden;
  background-color: #cbd5e1;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.6s ease;
  }

  &:hover img {
    transform: scale(1.05);
  }
`,kT=k.div`
  position: absolute;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 700;
  font-size: 16px;
  cursor: pointer;
  
  &:hover {
    background-color: rgba(0, 0, 0, 0.5);
  }
`,jT=k.div`
  display: grid;
  grid-template-columns: 8fr 4fr;
  gap: 32px;

  @media (max-width: 992px) {
    grid-template-columns: 1fr;
  }
`,$T=k.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
`,ET=k.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  border-bottom: 1px solid ${e=>e.theme.colors.border};
  padding-bottom: 20px;
`,PT=k.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`,RT=k.span`
  background-color: ${e=>e.theme.colors.secondary}15;
  color: ${e=>e.theme.colors.secondary};
  padding: 4px 10px;
  border-radius: 8px;
  font-size: 11px;
  font-weight: 700;
  align-self: flex-start;
`,_T=k.h1`
  font-size: 32px;
  font-weight: 800;
  color: ${e=>e.theme.colors.onSurface};
  letter-spacing: -0.5px;
`,NT=k.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
  font-size: 14px;
  color: ${e=>e.theme.colors.onSurfaceVariant};

  .item {
    display: flex;
    align-items: center;
    gap: 4px;
  }
  
  svg.star {
    color: #f59e0b;
    fill: #f59e0b;
  }
`,TT=k.div`
  display: flex;
  gap: 8px;
`,nv=k.button`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid ${e=>e.theme.colors.border};
  background-color: ${e=>e.$active?e.theme.colors.primary+"10":"transparent"};
  color: ${e=>e.$active?e.theme.colors.primary:e.theme.colors.onSurfaceVariant};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  cursor: pointer;
  transition: ${e=>e.theme.transitions.default};

  &:hover {
    border-color: ${e=>e.theme.colors.primary};
    color: ${e=>e.theme.colors.primary};
    background-color: ${e=>e.theme.colors.sidebarActiveBg};
  }

  svg {
    fill: ${e=>e.$active?e.theme.colors.primary:"none"};
  }
`,ld=k.h3`
  font-size: 20px;
  font-weight: 700;
  color: ${e=>e.theme.colors.onSurface};
  margin-bottom: 16px;
`,OT=k.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;

  @media (max-width: 576px) {
    grid-template-columns: 1fr;
  }
`,AT=k.div`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px;
  border-radius: 12px;
  background-color: ${e=>e.theme.colors.surfaceContainerLow};
  border: 1px solid ${e=>e.theme.colors.border};

  svg {
    font-size: 24px;
    color: ${e=>e.theme.colors.primary};
  }
`,zT=k.div`
  display: flex;
  flex-direction: column;
  
  .name {
    font-weight: 700;
    font-size: 14px;
    color: ${e=>e.theme.colors.onSurface};
  }

  .detail {
    font-size: 12px;
    color: ${e=>e.theme.colors.onSurfaceVariant};
  }
`,MT=k.p`
  font-size: 15px;
  line-height: 1.6;
  color: ${e=>e.theme.colors.onSurfaceVariant};
`,LT=k.div`
  padding: 24px;
  border-radius: 16px;
  border: 1px solid ${e=>e.theme.colors.border};
  background-color: ${e=>e.theme.colors.surfaceContainerLowest};
`,IT=k.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
`,DT=k.span`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  color: ${e=>e.theme.colors.success};
`,BT=k.span`
  width: 8px;
  height: 8px;
  background-color: ${e=>e.theme.colors.success};
  border-radius: 50%;
  animation: ${wT} 1.5s infinite;
`,FT=k.div`
  height: 192px;
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 8px;
  padding: 0 8px;
  border-bottom: 1px solid ${e=>e.theme.colors.border};
  position: relative;
`,VT=k.div`
  flex: 1;
  background-color: ${e=>e.$isCurrent?e.theme.colors.primary:e.theme.colors.surfaceContainerHigh};
  border-radius: 4px 4px 0 0;
  height: 0;
  animation: ${xT} 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
  animation-delay: ${e=>e.$height*2}ms;
  position: relative;
  cursor: pointer;

  &:hover {
    background-color: ${e=>e.$isCurrent?e.theme.colors.primaryContainer:e.theme.colors.outline};
  }

  &::after {
    content: '${e=>e.$height}%';
    position: absolute;
    top: -20px;
    left: 50%;
    transform: translateX(-50%);
    font-size: 10px;
    font-weight: 700;
    color: ${e=>e.theme.colors.onSurfaceVariant};
    opacity: 0;
    transition: opacity 0.2s;
    pointer-events: none;
  }

  &:hover::after {
    opacity: 1;
  }
`,WT=k.div`
  display: flex;
  justify-content: space-between;
  padding: 8px 8px 0;
  font-size: 11px;
  font-weight: 600;
  color: ${e=>e.theme.colors.outline};
  text-transform: uppercase;
`,HT=k.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`,UT=k.div`
  padding: 20px;
  border-radius: 16px;
  border: 1px solid ${e=>e.theme.colors.border};
  background-color: ${e=>e.theme.colors.surfaceContainerLowest};
  display: flex;
  flex-direction: column;
  gap: 12px;
`,GT=k.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`,XT=k.div`
  display: flex;
  align-items: center;
  gap: 12px;
`,QT=k.div`
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background-color: ${e=>e.theme.colors.sidebarActiveBg};
  color: ${e=>e.theme.colors.primary};
  font-weight: 700;
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
`,YT=k.div`
  display: flex;
  flex-direction: column;
  
  .name {
    font-weight: 700;
    font-size: 14px;
    color: ${e=>e.theme.colors.onSurface};
  }

  .role {
    font-size: 12px;
    color: ${e=>e.theme.colors.onSurfaceVariant};
  }
`,KT=k.div`
  display: flex;
  gap: 2px;
  color: #f59e0b;
  font-size: 14px;
`,qT=k.p`
  font-size: 14px;
  font-style: italic;
  line-height: 1.5;
  color: ${e=>e.theme.colors.onSurfaceVariant};
`,ZT=k.div`
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding-bottom: 4px;

  img {
    width: 80px;
    height: 80px;
    border-radius: 8px;
    object-fit: cover;
    cursor: pointer;
  }
`,JT=k.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 4px;
  
  .badge {
    background-color: ${e=>e.theme.colors.surfaceContainerHigh};
    padding: 2px 8px;
    border-radius: 4px;
    font-size: 10px;
    font-weight: 700;
    text-transform: uppercase;
    color: ${e=>e.theme.colors.onSurfaceVariant};
  }
`,eO=k.button`
  background: none;
  border: none;
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: ${e=>e.theme.colors.outline};
  cursor: pointer;
  font-weight: 600;

  &:hover {
    color: ${e=>e.theme.colors.primary};
  }
`,tO=k.aside`
  display: flex;
  flex-direction: column;
  gap: 24px;
`,nO=k.div`
  position: sticky;
  top: 94px;
  padding: 24px;
  border-radius: 20px;
  background-color: ${e=>e.theme.colors.surfaceContainerLowest};
  border: 1px solid ${e=>e.theme.colors.border};
  box-shadow: ${e=>e.theme.shadows.md};
  display: flex;
  flex-direction: column;
  gap: 20px;
`,rO=k.h4`
  font-size: 18px;
  font-weight: 700;
  color: ${e=>e.theme.colors.onSurface};
`,oO=k.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,cd=k.div`
  display: flex;
  flex-direction: column;
  gap: 4px;

  .label-row {
    display: flex;
    justify-content: space-between;
    font-size: 13px;
    font-weight: 700;
    color: ${e=>e.theme.colors.onSurface};
  }

  .value {
    color: ${e=>e.theme.colors.primary};
  }
`,ud=k.div`
  height: 6px;
  width: 100%;
  background-color: ${e=>e.theme.colors.outlineVariant}50;
  border-radius: 99px;
  overflow: hidden;
`,dd=k.div`
  height: 100%;
  width: ${e=>e.$width}%;
  background-color: ${e=>e.$color||e.theme.colors.primary};
  border-radius: 99px;
`,iO=k.div`
  border-top: 1px solid ${e=>e.theme.colors.border};
  padding-top: 16px;
  
  .title {
    font-size: 12px;
    font-weight: 700;
    text-transform: uppercase;
    color: ${e=>e.theme.colors.outline};
    margin-bottom: 12px;
  }
`,sO=k.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
`,fd=k.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 8px;
  border-radius: 12px;
  border: 1px solid ${e=>e.theme.colors.border};
  background: transparent;
  cursor: pointer;
  transition: ${e=>e.theme.transitions.default};

  svg {
    font-size: 16px;
    color: ${e=>e.theme.colors.onSurfaceVariant};
    margin-bottom: 4px;
  }

  span {
    font-size: 10px;
    font-weight: 700;
    color: ${e=>e.theme.colors.onSurfaceVariant};
  }

  &:hover {
    border-color: ${e=>e.theme.colors.primary};
    background-color: ${e=>e.theme.colors.sidebarActiveBg};
    
    svg, span {
      color: ${e=>e.theme.colors.primary};
    }
  }

  &:active {
    transform: scale(0.95);
  }
`,aO=k.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  border-radius: 16px;
  background-color: ${e=>e.theme.colors.surfaceContainerLow};
  border: 1px solid ${e=>e.theme.colors.border};
`,lO=k.div`
  display: flex;
  align-items: center;
  gap: 12px;
  
  .icon-box {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background-color: ${e=>e.theme.colors.primary}15;
    color: ${e=>e.theme.colors.primary};
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
  }

  .texts {
    display: flex;
    flex-direction: column;
    
    .title {
      font-weight: 700;
      font-size: 13px;
    }
    
    .subtitle {
      font-size: 11px;
      color: ${e=>e.theme.colors.onSurfaceVariant};
    }
  }
`,cO=k.label`
  position: relative;
  inline-size: 44px;
  block-size: 24px;
  cursor: pointer;

  input {
    opacity: 0;
    width: 0;
    height: 0;
  }

  .slider {
    position: absolute;
    cursor: pointer;
    inset: 0;
    background-color: #cbd5e1;
    transition: .4s;
    border-radius: 34px;
  }

  .slider:before {
    position: absolute;
    content: "";
    height: 18px;
    width: 18px;
    left: 3px;
    bottom: 3px;
    background-color: white;
    transition: .4s;
    border-radius: 50%;
  }

  input:checked + .slider {
    background-color: ${e=>e.theme.colors.primary};
  }

  input:checked + .slider:before {
    transform: translateX(20px);
  }
`,uO=k.div`
  height: 160px;
  border-radius: 16px;
  overflow: hidden;
  position: relative;
  box-shadow: ${e=>e.theme.shadows.sm};
  border: 1px solid ${e=>e.theme.colors.border};

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  
  .map-overlay {
    position: absolute;
    inset: 0;
    background: rgba(0,0,0,0.05);
  }
`,dO=k.button`
  position: absolute;
  bottom: 12px;
  right: 12px;
  background-color: white;
  width: 36px;
  height: 36px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: ${e=>e.theme.shadows.md};
  border: none;
  color: ${e=>e.theme.colors.primary};
  cursor: pointer;

  &:hover {
    background-color: #f8fafc;
  }
`,fO=k.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,pO=k.button`
  width: 100%;
  padding: 12px;
  border-radius: 12px;
  border: none;
  background-color: ${e=>e.theme.colors.primary};
  color: white;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  transition: ${e=>e.theme.transitions.default};
  box-shadow: 0 4px 6px -1px rgba(53, 37, 205, 0.2);

  &:hover {
    background-color: ${e=>e.theme.colors.primaryContainer};
  }

  &:active {
    transform: scale(0.98);
  }
`,hO=k.button`
  width: 100%;
  padding: 12px;
  border-radius: 12px;
  border: 1px solid ${e=>e.theme.colors.primary};
  background-color: transparent;
  color: ${e=>e.theme.colors.primary};
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  transition: ${e=>e.theme.transitions.default};

  &:hover {
    background-color: ${e=>e.theme.colors.primary}08;
  }

  &:active {
    transform: scale(0.98);
  }
`,mO=k.p`
  text-align: center;
  font-size: 12px;
  color: ${e=>e.theme.colors.onSurfaceVariant};
  opacity: 0.8;
  margin-top: -8px;
`,gO=()=>{const{id:e}=aR(),t=yi(),n=ri(),r=e||"kinetic-hub",o=dn(h=>h.venues.venues),i=o.find(h=>h.id===r)||o[0],[s,a]=y.useState(!1),[l,u]=y.useState({});y.useEffect(()=>{n($n("venue"))},[n]);const d=()=>{n(gb(i.id)),we.show({title:i.saved?"Removed from Saved":"Added to Saved Places",message:`${i.name} has been ${i.saved?"removed from":"added to"} your places list.`,color:"blue"})},f=h=>{we.show({title:"Report Submitted",message:`Thanks for reporting the live ${h} status for ${i.name}!`,color:"green"})},p=h=>{u(x=>({...x,[h]:!x[h]}))};return c.jsxs(bT,{children:[c.jsxs(ST,{children:[c.jsx("span",{className:"link",onClick:()=>t("/dashboard"),children:"Spaces"}),c.jsx(Uy,{}),c.jsx("span",{className:"link",onClick:()=>t("/dashboard"),children:i.area.split(" ")[0]}),c.jsx(Uy,{}),c.jsx("span",{className:"active",children:i.name})]}),c.jsxs(CT,{children:[c.jsx($a,{$spanX:2,$spanY:2,children:c.jsx("img",{alt:`${i.name} atrium`,src:i.gallery[0]||i.image})}),i.gallery[1]&&c.jsx($a,{children:c.jsx("img",{alt:`${i.name} booth`,src:i.gallery[1]})}),i.gallery[2]&&c.jsx($a,{children:c.jsx("img",{alt:`${i.name} room`,src:i.gallery[2]})}),i.gallery[3]&&c.jsxs($a,{$spanX:2,children:[c.jsx("img",{alt:`${i.name} lounge`,src:i.gallery[3]}),c.jsx(kT,{children:"+ 12 Photos"})]})]}),c.jsxs(jT,{children:[c.jsxs($T,{children:[c.jsxs(ET,{children:[c.jsxs(PT,{children:[c.jsx(RT,{children:"Free Access"}),c.jsx(_T,{children:i.name}),c.jsxs(NT,{children:[c.jsxs("div",{className:"item",children:[c.jsx(Yc,{size:14,style:{color:"#3525cd"}}),c.jsx("span",{children:i.address})]}),c.jsxs("div",{className:"item",children:[c.jsx(Wl,{className:"star",size:14}),c.jsxs("span",{children:[i.rating," (",i.reviewsCount," reviews)"]})]})]})]}),c.jsxs(TT,{children:[c.jsx(nv,{title:"Share",onClick:()=>{navigator.clipboard.writeText(window.location.href),we.show({title:"Link Copied",message:"URL copied to clipboard.",color:"blue"})},children:c.jsx(Sb,{})}),c.jsx(nv,{title:i.saved?"Remove Bookmark":"Bookmark Spot",$active:i.saved,onClick:d,children:c.jsx(Gh,{})})]})]}),c.jsxs("section",{children:[c.jsx(ld,{children:"Premium Amenities"}),c.jsx(OT,{children:i.amenities.map((h,x)=>c.jsxs(AT,{children:[h.icon==="wifi_tethering"||h.icon==="wifi"?c.jsx(Vl,{}):h.icon==="chair_alt"?c.jsx(Hy,{}):h.icon==="meeting_room"?c.jsx(Vf,{}):c.jsx(Wf,{}),c.jsxs(zT,{children:[c.jsx("span",{className:"name",children:h.name}),c.jsx("span",{className:"detail",children:h.detail})]})]},x))})]}),c.jsxs("section",{children:[c.jsx(ld,{children:"About this space"}),c.jsx(MT,{children:i.about})]}),c.jsxs(LT,{children:[c.jsxs(IT,{children:[c.jsxs("div",{children:[c.jsx("h4",{style:{fontSize:"18px",fontWeight:700},children:"Live Activity"}),c.jsxs("p",{style:{fontSize:"12px",color:"#64748b",display:"flex",alignItems:"center",gap:"4px",marginTop:"2px"},children:[c.jsx(jb,{size:13})," Community Verified Busyness"]})]}),c.jsxs(DT,{children:[c.jsx(BT,{}),i.occupancyStatus]})]}),c.jsx(FT,{children:i.busynessData.map((h,x)=>c.jsx(VT,{$height:h,$isCurrent:x===4,title:`${x+8} ${x+8<12?"AM":(x+8===12,"PM")}`},x))}),c.jsxs(WT,{children:[c.jsx("span",{children:"8 AM"}),c.jsx("span",{children:"12 PM"}),c.jsx("span",{children:"7 PM"})]})]}),c.jsxs("section",{children:[c.jsx(ld,{children:"Worker Reviews"}),c.jsx(HT,{children:i.reviews.map((h,x)=>c.jsxs(UT,{children:[c.jsxs(GT,{children:[c.jsxs(XT,{children:[c.jsx(QT,{children:h.avatarText}),c.jsxs(YT,{children:[c.jsx("span",{className:"name",children:h.reviewerName}),c.jsx("span",{className:"role",children:h.role})]})]}),c.jsx(KT,{children:Array.from({length:5}).map((w,S)=>c.jsx(Wl,{style:{fill:S<h.rating?"#f59e0b":"none"}},S))})]}),c.jsxs(qT,{children:['"',h.comment,'"']}),h.images&&c.jsx(ZT,{children:h.images.map((w,S)=>c.jsx("img",{alt:"user upload",src:w},S))}),c.jsxs(JT,{children:[c.jsx("span",{className:"badge",children:"Verified Worker"}),c.jsxs(eO,{onClick:()=>p(x),children:[c.jsx(G_,{style:{fill:l[x]?"currentColor":"none"}}),"Helpful (",l[x]?13:12,")"]})]})]},x))})]})]}),c.jsx(tO,{children:c.jsxs(nO,{children:[c.jsx(rO,{children:"Community Insights"}),c.jsxs(oO,{children:[c.jsxs(cd,{children:[c.jsxs("div",{className:"label-row",children:[c.jsx("span",{children:"WiFi Speed"}),c.jsx("span",{className:"value",children:i.wifiSpeed})]}),c.jsx(ud,{children:c.jsx(dd,{$width:i.wifiSpeed==="Stable"?60:85})})]}),c.jsxs(cd,{children:[c.jsxs("div",{className:"label-row",children:[c.jsx("span",{children:"Power Outlets"}),c.jsx("span",{className:"value",style:{color:"#006c4a"},children:"Excellent"})]}),c.jsx(ud,{children:c.jsx(dd,{$width:90,$color:"#006c4a"})})]}),c.jsxs(cd,{children:[c.jsxs("div",{className:"label-row",children:[c.jsx("span",{children:"Noise Level"}),c.jsx("span",{className:"value",style:{color:"#684000"},children:"Moderate"})]}),c.jsx(ud,{children:c.jsx(dd,{$width:50,$color:"#684000"})})]})]}),c.jsxs(iO,{children:[c.jsx("div",{className:"title",children:"Quick Report"}),c.jsxs(sO,{children:[c.jsxs(fd,{onClick:()=>f("WiFi"),children:[c.jsx(Vl,{}),c.jsx("span",{children:"Fast"})]}),c.jsxs(fd,{onClick:()=>f("Seats"),children:[c.jsx(Hy,{}),c.jsx("span",{children:"Seats"})]}),c.jsxs(fd,{onClick:()=>f("Issue"),children:[c.jsx(Vf,{}),c.jsx("span",{children:"Issue"})]})]})]}),c.jsxs(aO,{children:[c.jsxs(lO,{children:[c.jsx("div",{className:"icon-box",children:c.jsx(Pb,{})}),c.jsxs("div",{className:"texts",children:[c.jsx("span",{className:"title",children:"Notify Me"}),c.jsx("span",{className:"subtitle",children:"Alert when busyness is low"})]})]}),c.jsxs(cO,{children:[c.jsx("input",{type:"checkbox",checked:s,onChange:h=>a(h.target.checked)}),c.jsx("span",{className:"slider"})]})]}),c.jsxs(uO,{children:[c.jsx("img",{alt:"Mini location map",src:"https://lh3.googleusercontent.com/aida-public/AB6AXuD4MPLvo88gauN5n0eOEBPT3WUFL_hFqOlCNPadiIneWCYXMKEy4MMos0qWLTIhhPwYe_aloJCmPK4ZJ37KjiSQwzQLSLHh9ykXo_uRB9uqzG875D1h_2itsVxs9vIxglq-GWLFafvt3DyfaME5yIGmFSaccnAp-fFoNzJkteqfKo-fjrXhOg3yPaXWMqUqRe9l8B6PYCT0kkIpUgtnPp-rve0svUdJRZosE9PdZ03TJXIHtqriRDCcaCT9L6Ocrfx3ToUQRXmp"}),c.jsx("div",{className:"map-overlay"}),c.jsx(dO,{title:"Open Directions",children:c.jsx(Cb,{size:18})})]}),c.jsxs(fO,{children:[c.jsx(pO,{onClick:()=>{we.show({title:"Verified Speed",message:"Starting local speed test diagnostics...",color:"blue"})},children:"Verify WiFi Speed"}),c.jsx(hO,{onClick:d,children:isSaved?"Remove Bookmark":"Save to My Spots"})]}),c.jsx(mO,{children:"Community verified 4 minutes ago"})]})})]})]})},yO=Zt`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`,vO=k.div`
  max-width: 900px;
  margin: 0 auto;
  padding: 32px 16px;
  animation: ${yO} 0.4s ease-out;
  overflow-y: auto;
  height: 100%;

  /* Custom scrollbar styling */
  &::-webkit-scrollbar {
    width: 6px;
  }
  &::-webkit-scrollbar-track {
    background: transparent;
  }
  &::-webkit-scrollbar-thumb {
    background-color: ${e=>e.theme.colors.outlineVariant};
    border-radius: 10px;
  }
`,xO=k.div`
  display: flex;
  align-items: center;
  gap: 24px;
  margin-bottom: 32px;
  padding-bottom: 24px;
  border-bottom: 1px solid ${e=>e.theme.colors.border}33;

  @media (max-width: 576px) {
    flex-direction: column;
    text-align: center;
    gap: 16px;
  }
`,wO=k.div`
  width: 100px;
  height: 100px;
  border-radius: 50%;
  overflow: hidden;
  border: 3px solid ${e=>e.theme.colors.primary};
  box-shadow: ${e=>e.theme.shadows.md};
  flex-shrink: 0;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`,bO=k.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`,SO=k.h2`
  font-size: 28px;
  font-weight: 800;
  color: ${e=>e.theme.colors.onSurface};
`,CO=k.span`
  font-size: 13px;
  font-weight: 700;
  color: ${e=>e.theme.colors.primary};
  text-transform: uppercase;
  letter-spacing: 1px;
`,kO=k.p`
  font-size: 14px;
  color: ${e=>e.theme.colors.onSurfaceVariant};
  margin-top: 6px;
  line-height: 1.5;
`,jO=k.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 32px;

  @media (max-width: 576px) {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`,pd=k.div`
  background-color: ${e=>e.theme.colors.surfaceContainerLowest};
  border: 1px solid ${e=>e.theme.colors.border}44;
  border-radius: 16px;
  padding: 20px;
  text-align: center;
  box-shadow: ${e=>e.theme.shadows.sm};
  display: flex;
  flex-direction: column;
  gap: 4px;
`,hd=k.span`
  font-size: 32px;
  font-weight: 800;
  color: ${e=>e.theme.colors.primary};
`,md=k.span`
  font-size: 12px;
  font-weight: 600;
  color: ${e=>e.theme.colors.onSurfaceVariant};
  text-transform: uppercase;
  letter-spacing: 0.5px;
`,rv=k.section`
  background-color: ${e=>e.theme.colors.surfaceContainerLowest};
  border: 1px solid ${e=>e.theme.colors.border}44;
  border-radius: 20px;
  padding: 24px;
  margin-bottom: 32px;
  box-shadow: ${e=>e.theme.shadows.sm};
`,ov=k.h3`
  font-size: 18px;
  font-weight: 700;
  color: ${e=>e.theme.colors.onSurface};
  margin-bottom: 20px;
`,$O=k.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
  gap: 16px;
`,EO=k.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 16px 12px;
  border-radius: 16px;
  border: 1px solid ${e=>e.$earned?e.theme.colors.primary+"22":e.theme.colors.border+"22"};
  background-color: ${e=>e.$earned?e.theme.colors.primary+"08":"transparent"};
  opacity: ${e=>e.$earned?1:.5};
  gap: 8px;
  transition: ${e=>e.theme.transitions.default};

  &:hover {
    transform: translateY(-2px);
  }

  .icon {
    font-size: 28px;
  }

  .name {
    font-weight: 700;
    font-size: 12px;
    color: ${e=>e.theme.colors.onSurface};
  }

  .desc {
    font-size: 10px;
    color: ${e=>e.theme.colors.onSurfaceVariant};
  }
`,PO=()=>{const e=dn(C=>C.booking.bookings),[t,n]=y.useState("Pranav Prakash"),[r,o]=y.useState("Nomad Pro"),[i,s]=y.useState("Digital Nomad & Full-stack Engineer. Love exploring quiet cafes and high-speed coworking spaces around Europe & Asia."),[a,l]=y.useState(!1),[u,d]=y.useState(t),[f,p]=y.useState(r),[h,x]=y.useState(i),w=()=>{n(u),o(f),s(h),l(!1),we.show({title:"Profile Updated",message:"Your profile details have been saved successfully.",color:"green"})},S=()=>{d(t),p(r),x(i),l(!1)},g=24+e.length,m=e.length,v=8,b=[{name:"1Gbps Tester",desc:"Verify wifi speed > 500 Mbps",icon:"⚡",earned:!0},{name:"Early Bird",desc:"Reserve a spot before 8:00 AM",icon:"🌅",earned:!0},{name:"Cafe Specialist",desc:"Check in at 5+ cafes",icon:"☕",earned:!0},{name:"Night Owl",desc:"Working after 10:00 PM",icon:"🦉",earned:!1},{name:"Review Legend",desc:"Post 10+ detailed reviews",icon:"📝",earned:!1}];return c.jsxs(vO,{children:[c.jsxs(xO,{children:[c.jsx(wO,{children:c.jsx("img",{alt:"User profile",src:"https://lh3.googleusercontent.com/aida-public/AB6AXuCh9zaBzd0dAR2AQEuVcjxuf3Um5cq9mQ4YGRUtl1tsog-15P_UBfNmG--n26IcExkDrSrd0s563TMuMUgRsgwaVro9kzlcvZlq7hmpc5tPHRq6ly63duz6Ftqbd86K_VOHuHSyQuzaPGgTJ-n9rFXnqRsLS2xPdKKnzuv9maIJJHId_tMMz5RSExAfc_B9T5j4b8aOcZyLlIaO173-lOvDx9ZOnkQpiZHpwjXM7hc8ULixmZuhbjyciC6azByxB0219adgT01u"})}),c.jsxs(bO,{style:{flexGrow:1},children:[c.jsx(SO,{children:t}),c.jsx(CO,{children:r}),c.jsx(kO,{children:i})]}),c.jsx("div",{children:!a&&c.jsx(hn,{size:"xs",color:"indigo",onClick:()=>l(!0),children:"Edit Profile"})})]}),a&&c.jsxs(rv,{style:{borderLeft:"4px solid #3525cd",marginBottom:"32px"},children:[c.jsx(ov,{children:"Edit Profile Details"}),c.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"12px"},children:[c.jsx(Cn,{label:"Full Name",value:u,onChange:C=>d(C.currentTarget.value),required:!0}),c.jsx(Cn,{label:"Professional Badge / Role",value:f,onChange:C=>p(C.currentTarget.value)}),c.jsx(kc,{label:"Biography",value:h,onChange:C=>x(C.currentTarget.value),rows:3}),c.jsxs(Xo,{style:{marginTop:"8px"},children:[c.jsx(hn,{color:"indigo",size:"xs",onClick:w,children:"Save Changes"}),c.jsx(hn,{variant:"outline",color:"gray",size:"xs",onClick:S,children:"Cancel"})]})]})]}),c.jsxs(jO,{children:[c.jsxs(pd,{children:[c.jsx(hd,{children:g}),c.jsx(md,{children:"Spots Explored"})]}),c.jsxs(pd,{children:[c.jsx(hd,{children:m}),c.jsx(md,{children:"Active Bookings"})]}),c.jsxs(pd,{children:[c.jsx(hd,{children:v}),c.jsx(md,{children:"WiFi Verified"})]})]}),c.jsxs(rv,{children:[c.jsx(ov,{children:"Community Achievements"}),c.jsx($O,{children:b.map((C,j)=>c.jsxs(EO,{$earned:C.earned,children:[c.jsx("span",{className:"icon",children:C.icon}),c.jsx("span",{className:"name",children:C.name}),c.jsx("span",{className:"desc",children:C.desc})]},j))})]})]})},RO=()=>{const e=dn(n=>n.ui.themeMode),t=e==="dark"?A_:yb;return c.jsx(Wx,{theme:O_,forceColorScheme:e,children:c.jsx(j5,{theme:t,children:c.jsxs(qP,{children:[c.jsx(Vn,{position:"top-right",zIndex:1e3}),c.jsx(ER,{children:c.jsx(kR,{children:c.jsxs(rn,{path:"/",element:c.jsx(TN,{}),children:[c.jsx(rn,{index:!0,element:c.jsx(Cy,{to:"/dashboard",replace:!0})}),c.jsx(rn,{path:"dashboard",element:c.jsx(o6,{})}),c.jsx(rn,{path:"saved",element:c.jsx(O6,{})}),c.jsx(rn,{path:"community",element:c.jsx(tT,{})}),c.jsx(rn,{path:"bookings",element:c.jsx(yT,{})}),c.jsx(rn,{path:"venue/:id",element:c.jsx(gO,{})}),c.jsx(rn,{path:"profile",element:c.jsx(PO,{})}),c.jsx(rn,{path:"*",element:c.jsx(Cy,{to:"/dashboard",replace:!0})})]})})})]})})})};gd.createRoot(document.getElementById("root")).render(c.jsx(oe.StrictMode,{children:c.jsx(NC,{store:N_,children:c.jsx(RO,{})})}));
