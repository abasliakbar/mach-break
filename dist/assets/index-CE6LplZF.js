(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Pa="172",mc=0,no=1,gc=2,_l=1,vc=2,xn=3,Un=0,De=1,Ee=2,In=0,wi=1,Xe=2,io=3,so=4,_c=5,Yn=100,xc=101,Mc=102,yc=103,Sc=104,wc=200,bc=201,Tc=202,Ec=203,zr=204,Vr=205,Ac=206,Cc=207,Rc=208,Pc=209,Lc=210,Dc=211,Ic=212,Uc=213,Fc=214,Gr=0,Hr=1,Wr=2,Ai=3,Xr=4,qr=5,Yr=6,Kr=7,xl=0,Nc=1,Oc=2,Sn=0,Bc=1,kc=2,zc=3,Ml=4,Vc=5,Gc=6,Hc=7,yl=300,Ci=301,Ri=302,Zr=303,$r=304,tr=306,es=1e3,Zn=1001,Jr=1002,qe=1003,Wc=1004,cs=1005,We=1006,ar=1007,Dn=1008,un=1009,Sl=1010,wl=1011,ns=1012,La=1013,jn=1014,hn=1015,Fi=1016,Da=1017,Ia=1018,Pi=1020,bl=35902,Tl=1021,El=1022,$e=1023,Al=1024,Cl=1025,bi=1026,Li=1027,Ua=1028,Fa=1029,Rl=1030,Na=1031,Oa=1033,ks=33776,zs=33777,Vs=33778,Gs=33779,jr=35840,Qr=35841,ta=35842,ea=35843,na=36196,ia=37492,sa=37496,ra=37808,aa=37809,oa=37810,la=37811,ca=37812,ha=37813,ua=37814,da=37815,fa=37816,pa=37817,ma=37818,ga=37819,va=37820,_a=37821,Hs=36492,xa=36494,Ma=36495,Pl=36283,ya=36284,Sa=36285,wa=36286,Xc=3200,qc=3201,Ll=0,Yc=1,Ln="",Ue="srgb",Di="srgb-linear",Ks="linear",ee="srgb",ii=7680,ro=519,Kc=512,Zc=513,$c=514,Dl=515,Jc=516,jc=517,Qc=518,th=519,ao=35044,oo="300 es",yn=2e3,Zs=2001;class Ni{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const we=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let lo=1234567;const $i=Math.PI/180,is=180/Math.PI;function ti(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(we[s&255]+we[s>>8&255]+we[s>>16&255]+we[s>>24&255]+"-"+we[t&255]+we[t>>8&255]+"-"+we[t>>16&15|64]+we[t>>24&255]+"-"+we[e&63|128]+we[e>>8&255]+"-"+we[e>>16&255]+we[e>>24&255]+we[n&255]+we[n>>8&255]+we[n>>16&255]+we[n>>24&255]).toLowerCase()}function qt(s,t,e){return Math.max(t,Math.min(e,s))}function Ba(s,t){return(s%t+t)%t}function eh(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function nh(s,t,e){return s!==t?(e-s)/(t-s):0}function Ji(s,t,e){return(1-e)*s+e*t}function ih(s,t,e,n){return Ji(s,t,1-Math.exp(-e*n))}function sh(s,t=1){return t-Math.abs(Ba(s,t*2)-t)}function rh(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function ah(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function oh(s,t){return s+Math.floor(Math.random()*(t-s+1))}function lh(s,t){return s+Math.random()*(t-s)}function ch(s){return s*(.5-Math.random())}function hh(s){s!==void 0&&(lo=s);let t=lo+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function uh(s){return s*$i}function dh(s){return s*is}function fh(s){return(s&s-1)===0&&s!==0}function ph(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function mh(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function gh(s,t,e,n,i){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),u=a((t-n)/2),p=r((n-t)/2),g=a((n-t)/2);switch(i){case"XYX":s.set(o*h,l*d,l*u,o*c);break;case"YZY":s.set(l*u,o*h,l*d,o*c);break;case"ZXZ":s.set(l*d,l*u,o*h,o*c);break;case"XZX":s.set(o*h,l*g,l*p,o*c);break;case"YXY":s.set(l*p,o*h,l*g,o*c);break;case"ZYZ":s.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function _i(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Re(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const ue={DEG2RAD:$i,RAD2DEG:is,generateUUID:ti,clamp:qt,euclideanModulo:Ba,mapLinear:eh,inverseLerp:nh,lerp:Ji,damp:ih,pingpong:sh,smoothstep:rh,smootherstep:ah,randInt:oh,randFloat:lh,randFloatSpread:ch,seededRandom:hh,degToRad:uh,radToDeg:dh,isPowerOfTwo:fh,ceilPowerOfTwo:ph,floorPowerOfTwo:mh,setQuaternionFromProperEuler:gh,normalize:Re,denormalize:_i};class gt{constructor(t=0,e=0){gt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Gt{constructor(t,e,n,i,r,a,o,l,c){Gt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],g=n[8],v=i[0],m=i[3],f=i[6],b=i[1],y=i[4],x=i[7],L=i[2],P=i[5],A=i[8];return r[0]=a*v+o*b+l*L,r[3]=a*m+o*y+l*P,r[6]=a*f+o*x+l*A,r[1]=c*v+h*b+d*L,r[4]=c*m+h*y+d*P,r[7]=c*f+h*x+d*A,r[2]=u*v+p*b+g*L,r[5]=u*m+p*y+g*P,r[8]=u*f+p*x+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,p=c*r-a*l,g=e*d+n*u+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=d*v,t[1]=(i*c-h*n)*v,t[2]=(o*n-i*a)*v,t[3]=u*v,t[4]=(h*e-i*l)*v,t[5]=(i*r-o*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(or.makeScale(t,e)),this}rotate(t){return this.premultiply(or.makeRotation(-t)),this}translate(t,e){return this.premultiply(or.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const or=new Gt;function Il(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function $s(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function vh(){const s=$s("canvas");return s.style.display="block",s}const co={};function xi(s){s in co||(co[s]=!0,console.warn(s))}function _h(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function xh(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Mh(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ho=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uo=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yh(){const s={enabled:!0,workingColorSpace:Di,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ee&&(i.r=wn(i.r),i.g=wn(i.g),i.b=wn(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ee&&(i.r=Ti(i.r),i.g=Ti(i.g),i.b=Ti(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ln?Ks:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Di]:{primaries:t,whitePoint:n,transfer:Ks,toXYZ:ho,fromXYZ:uo,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ue},outputColorSpaceConfig:{drawingBufferColorSpace:Ue}},[Ue]:{primaries:t,whitePoint:n,transfer:ee,toXYZ:ho,fromXYZ:uo,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ue}}}),s}const Jt=yh();function wn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ti(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let si;class Sh{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{si===void 0&&(si=$s("canvas")),si.width=t.width,si.height=t.height;const n=si.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=si}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=$s("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=wn(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(wn(e[n]/255)*255):e[n]=wn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let wh=0;class Ul{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wh++}),this.uuid=ti(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(lr(i[a].image)):r.push(lr(i[a]))}else r=lr(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function lr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Sh.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let bh=0;class Ae extends Ni{constructor(t=Ae.DEFAULT_IMAGE,e=Ae.DEFAULT_MAPPING,n=Zn,i=Zn,r=We,a=Dn,o=$e,l=un,c=Ae.DEFAULT_ANISOTROPY,h=Ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bh++}),this.uuid=ti(),this.name="",this.source=new Ul(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case es:t.x=t.x-Math.floor(t.x);break;case Zn:t.x=t.x<0?0:1;break;case Jr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case es:t.y=t.y-Math.floor(t.y);break;case Zn:t.y=t.y<0?0:1;break;case Jr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ae.DEFAULT_IMAGE=null;Ae.DEFAULT_MAPPING=yl;Ae.DEFAULT_ANISOTROPY=1;class ne{constructor(t=0,e=0,n=0,i=1){ne.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],g=l[9],v=l[2],m=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,x=(p+1)/2,L=(f+1)/2,P=(h+u)/4,A=(d+v)/4,D=(g+m)/4;return y>x&&y>L?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=P/n,r=A/n):x>L?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=P/i,r=D/i):L<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(L),n=A/r,i=D/r),this.set(n,i,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(d-v)/b,this.z=(u-h)/b,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this.w=qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this.w=qt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Th extends Ni{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ne(0,0,t,e),this.scissorTest=!1,this.viewport=new ne(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:We,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ae(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new Ul(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Fn extends Th{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Fl extends Ae{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=qe,this.minFilter=qe,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Eh extends Ae{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=qe,this.minFilter=qe,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class an{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3];const u=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=p,t[e+2]=g,t[e+3]=v;return}if(d!==v||l!==u||c!==p||h!==g){let m=1-o;const f=l*u+c*p+h*g+d*v,b=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){const L=Math.sqrt(y),P=Math.atan2(L,f*b);m=Math.sin(m*P)/L,o=Math.sin(o*P)/L}const x=o*b;if(l=l*m+u*x,c=c*m+p*x,h=h*m+g*x,d=d*m+v*x,m===1-o){const L=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=L,c*=L,h*=L,d*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[a],u=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*d+l*p-c*u,t[e+1]=l*g+h*u+c*d-o*p,t[e+2]=c*g+h*p+o*u-l*d,t[e+3]=h*g-o*d-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(r/2),u=l(n/2),p=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"YZX":this._x=u*h*d+c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d-u*p*g;break;case"XZY":this._x=u*h*d-c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-i)*p}else if(n>o&&n>d){const p=2*Math.sqrt(1+n-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+c)/p}else if(o>d){const p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+d-n-o);this._w=(a-i)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*i+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(t=0,e=0,n=0){R.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fo.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=i+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return cr.copy(this).projectOnVector(t),this.sub(cr)}reflect(t){return this.sub(cr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const cr=new R,fo=new an;class ei{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,tn):tn.fromBufferAttribute(r,a),tn.applyMatrix4(t.matrixWorld),this.expandByPoint(tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),hs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),hs.copy(n.boundingBox)),hs.applyMatrix4(t.matrixWorld),this.union(hs)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,tn),tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Vi),us.subVectors(this.max,Vi),ri.subVectors(t.a,Vi),ai.subVectors(t.b,Vi),oi.subVectors(t.c,Vi),bn.subVectors(ai,ri),Tn.subVectors(oi,ai),kn.subVectors(ri,oi);let e=[0,-bn.z,bn.y,0,-Tn.z,Tn.y,0,-kn.z,kn.y,bn.z,0,-bn.x,Tn.z,0,-Tn.x,kn.z,0,-kn.x,-bn.y,bn.x,0,-Tn.y,Tn.x,0,-kn.y,kn.x,0];return!hr(e,ri,ai,oi,us)||(e=[1,0,0,0,1,0,0,0,1],!hr(e,ri,ai,oi,us))?!1:(ds.crossVectors(bn,Tn),e=[ds.x,ds.y,ds.z],hr(e,ri,ai,oi,us))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(pn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const pn=[new R,new R,new R,new R,new R,new R,new R,new R],tn=new R,hs=new ei,ri=new R,ai=new R,oi=new R,bn=new R,Tn=new R,kn=new R,Vi=new R,us=new R,ds=new R,zn=new R;function hr(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){zn.fromArray(s,r);const o=i.x*Math.abs(zn.x)+i.y*Math.abs(zn.y)+i.z*Math.abs(zn.z),l=t.dot(zn),c=e.dot(zn),h=n.dot(zn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Ah=new ei,Gi=new R,ur=new R;class Oi{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Ah.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gi.subVectors(t,this.center);const e=Gi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Gi,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ur.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gi.copy(t.center).add(ur)),this.expandByPoint(Gi.copy(t.center).sub(ur))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const mn=new R,dr=new R,fs=new R,En=new R,fr=new R,ps=new R,pr=new R;class Nl{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,mn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=mn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(mn.copy(this.origin).addScaledVector(this.direction,e),mn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){dr.copy(t).add(e).multiplyScalar(.5),fs.copy(e).sub(t).normalize(),En.copy(this.origin).sub(dr);const r=t.distanceTo(e)*.5,a=-this.direction.dot(fs),o=En.dot(this.direction),l=-En.dot(fs),c=En.lengthSq(),h=Math.abs(1-a*a);let d,u,p,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){const v=1/h;d*=v,u*=v,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(dr).addScaledVector(fs,u),p}intersectSphere(t,e){mn.subVectors(t.center,this.origin);const n=mn.dot(this.direction),i=mn.dot(mn)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,mn)!==null}intersectTriangle(t,e,n,i,r){fr.subVectors(e,t),ps.subVectors(n,t),pr.crossVectors(fr,ps);let a=this.direction.dot(pr),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;En.subVectors(this.origin,t);const l=o*this.direction.dot(ps.crossVectors(En,ps));if(l<0)return null;const c=o*this.direction.dot(fr.cross(En));if(c<0||l+c>a)return null;const h=-o*En.dot(pr);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ie{constructor(t,e,n,i,r,a,o,l,c,h,d,u,p,g,v,m){ie.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,d,u,p,g,v,m)}set(t,e,n,i,r,a,o,l,c,h,d,u,p,g,v,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=i,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ie().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/li.setFromMatrixColumn(t,0).length(),r=1/li.setFromMatrixColumn(t,1).length(),a=1/li.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=a*h,p=a*d,g=o*h,v=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=p+g*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){const u=l*h,p=l*d,g=c*h,v=c*d;e[0]=u+v*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){const u=l*h,p=l*d,g=c*h,v=c*d;e[0]=u-v*o,e[4]=-a*d,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const u=a*h,p=a*d,g=o*h,v=o*d;e[0]=l*h,e[4]=g*c-p,e[8]=u*c+v,e[1]=l*d,e[5]=v*c+u,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,p=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-u*d,e[8]=g*d+p,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*d+g,e[10]=u-v*d}else if(t.order==="XZY"){const u=a*l,p=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+v,e[5]=a*h,e[9]=p*d-g,e[2]=g*d-p,e[6]=o*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ch,t,Rh)}lookAt(t,e,n){const i=this.elements;return ze.subVectors(t,e),ze.lengthSq()===0&&(ze.z=1),ze.normalize(),An.crossVectors(n,ze),An.lengthSq()===0&&(Math.abs(n.z)===1?ze.x+=1e-4:ze.z+=1e-4,ze.normalize(),An.crossVectors(n,ze)),An.normalize(),ms.crossVectors(ze,An),i[0]=An.x,i[4]=ms.x,i[8]=ze.x,i[1]=An.y,i[5]=ms.y,i[9]=ze.y,i[2]=An.z,i[6]=ms.z,i[10]=ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],g=n[2],v=n[6],m=n[10],f=n[14],b=n[3],y=n[7],x=n[11],L=n[15],P=i[0],A=i[4],D=i[8],S=i[12],_=i[1],C=i[5],N=i[9],U=i[13],G=i[2],k=i[6],B=i[10],Y=i[14],z=i[3],tt=i[7],st=i[11],pt=i[15];return r[0]=a*P+o*_+l*G+c*z,r[4]=a*A+o*C+l*k+c*tt,r[8]=a*D+o*N+l*B+c*st,r[12]=a*S+o*U+l*Y+c*pt,r[1]=h*P+d*_+u*G+p*z,r[5]=h*A+d*C+u*k+p*tt,r[9]=h*D+d*N+u*B+p*st,r[13]=h*S+d*U+u*Y+p*pt,r[2]=g*P+v*_+m*G+f*z,r[6]=g*A+v*C+m*k+f*tt,r[10]=g*D+v*N+m*B+f*st,r[14]=g*S+v*U+m*Y+f*pt,r[3]=b*P+y*_+x*G+L*z,r[7]=b*A+y*C+x*k+L*tt,r[11]=b*D+y*N+x*B+L*st,r[15]=b*S+y*U+x*Y+L*pt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],p=t[14],g=t[3],v=t[7],m=t[11],f=t[15];return g*(+r*l*d-i*c*d-r*o*u+n*c*u+i*o*p-n*l*p)+v*(+e*l*p-e*c*u+r*a*u-i*a*p+i*c*h-r*l*h)+m*(+e*c*d-e*o*p-r*a*d+n*a*p+r*o*h-n*c*h)+f*(-i*o*h-e*l*d+e*o*u+i*a*d-n*a*u+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],p=t[11],g=t[12],v=t[13],m=t[14],f=t[15],b=d*m*c-v*u*c+v*l*p-o*m*p-d*l*f+o*u*f,y=g*u*c-h*m*c-g*l*p+a*m*p+h*l*f-a*u*f,x=h*v*c-g*d*c+g*o*p-a*v*p-h*o*f+a*d*f,L=g*d*l-h*v*l-g*o*u+a*v*u+h*o*m-a*d*m,P=e*b+n*y+i*x+r*L;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/P;return t[0]=b*A,t[1]=(v*u*r-d*m*r-v*i*p+n*m*p+d*i*f-n*u*f)*A,t[2]=(o*m*r-v*l*r+v*i*c-n*m*c-o*i*f+n*l*f)*A,t[3]=(d*l*r-o*u*r-d*i*c+n*u*c+o*i*p-n*l*p)*A,t[4]=y*A,t[5]=(h*m*r-g*u*r+g*i*p-e*m*p-h*i*f+e*u*f)*A,t[6]=(g*l*r-a*m*r-g*i*c+e*m*c+a*i*f-e*l*f)*A,t[7]=(a*u*r-h*l*r+h*i*c-e*u*c-a*i*p+e*l*p)*A,t[8]=x*A,t[9]=(g*d*r-h*v*r-g*n*p+e*v*p+h*n*f-e*d*f)*A,t[10]=(a*v*r-g*o*r+g*n*c-e*v*c-a*n*f+e*o*f)*A,t[11]=(h*o*r-a*d*r-h*n*c+e*d*c+a*n*p-e*o*p)*A,t[12]=L*A,t[13]=(h*v*i-g*d*i+g*n*u-e*v*u-h*n*m+e*d*m)*A,t[14]=(g*o*i-a*v*i-g*n*l+e*v*l+a*n*m-e*o*m)*A,t[15]=(a*d*i-h*o*i+h*n*l-e*d*l-a*n*u+e*o*u)*A,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,p=r*h,g=r*d,v=a*h,m=a*d,f=o*d,b=l*c,y=l*h,x=l*d,L=n.x,P=n.y,A=n.z;return i[0]=(1-(v+f))*L,i[1]=(p+x)*L,i[2]=(g-y)*L,i[3]=0,i[4]=(p-x)*P,i[5]=(1-(u+f))*P,i[6]=(m+b)*P,i[7]=0,i[8]=(g+y)*A,i[9]=(m-b)*A,i[10]=(1-(u+v))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=li.set(i[0],i[1],i[2]).length();const a=li.set(i[4],i[5],i[6]).length(),o=li.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],en.copy(this);const c=1/r,h=1/a,d=1/o;return en.elements[0]*=c,en.elements[1]*=c,en.elements[2]*=c,en.elements[4]*=h,en.elements[5]*=h,en.elements[6]*=h,en.elements[8]*=d,en.elements[9]*=d,en.elements[10]*=d,e.setFromRotationMatrix(en),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=yn){const l=this.elements,c=2*r/(e-t),h=2*r/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i);let p,g;if(o===yn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Zs)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=yn){const l=this.elements,c=1/(e-t),h=1/(n-i),d=1/(a-r),u=(e+t)*c,p=(n+i)*h;let g,v;if(o===yn)g=(a+r)*d,v=-2*d;else if(o===Zs)g=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const li=new R,en=new ie,Ch=new R(0,0,0),Rh=new R(1,1,1),An=new R,ms=new R,ze=new R,po=new ie,mo=new an;class Je{constructor(t=0,e=0,n=0,i=Je.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return po.makeRotationFromQuaternion(t),this.setFromRotationMatrix(po,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mo.setFromEuler(this),this.setFromQuaternion(mo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Je.DEFAULT_ORDER="XYZ";class Ol{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ph=0;const go=new R,ci=new an,gn=new ie,gs=new R,Hi=new R,Lh=new R,Dh=new an,vo=new R(1,0,0),_o=new R(0,1,0),xo=new R(0,0,1),Mo={type:"added"},Ih={type:"removed"},hi={type:"childadded",child:null},mr={type:"childremoved",child:null};class de extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ph++}),this.uuid=ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=de.DEFAULT_UP.clone();const t=new R,e=new Je,n=new an,i=new R(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ie},normalMatrix:{value:new Gt}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=de.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=de.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ol,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ci.setFromAxisAngle(t,e),this.quaternion.multiply(ci),this}rotateOnWorldAxis(t,e){return ci.setFromAxisAngle(t,e),this.quaternion.premultiply(ci),this}rotateX(t){return this.rotateOnAxis(vo,t)}rotateY(t){return this.rotateOnAxis(_o,t)}rotateZ(t){return this.rotateOnAxis(xo,t)}translateOnAxis(t,e){return go.copy(t).applyQuaternion(this.quaternion),this.position.add(go.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vo,t)}translateY(t){return this.translateOnAxis(_o,t)}translateZ(t){return this.translateOnAxis(xo,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?gs.copy(t):gs.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Hi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gn.lookAt(Hi,gs,this.up):gn.lookAt(gs,Hi,this.up),this.quaternion.setFromRotationMatrix(gn),i&&(gn.extractRotation(i.matrixWorld),ci.setFromRotationMatrix(gn),this.quaternion.premultiply(ci.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mo),hi.child=t,this.dispatchEvent(hi),hi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ih),mr.child=t,this.dispatchEvent(mr),mr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gn.multiply(t.parent.matrixWorld)),t.applyMatrix4(gn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mo),hi.child=t,this.dispatchEvent(hi),hi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hi,t,Lh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hi,Dh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}de.DEFAULT_UP=new R(0,1,0);de.DEFAULT_MATRIX_AUTO_UPDATE=!0;de.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const nn=new R,vn=new R,gr=new R,_n=new R,ui=new R,di=new R,yo=new R,vr=new R,_r=new R,xr=new R,Mr=new ne,yr=new ne,Sr=new ne;class rn{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),nn.subVectors(t,e),i.cross(nn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){nn.subVectors(i,e),vn.subVectors(n,e),gr.subVectors(t,e);const a=nn.dot(nn),o=nn.dot(vn),l=nn.dot(gr),c=vn.dot(vn),h=vn.dot(gr),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const u=1/d,p=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,_n)===null?!1:_n.x>=0&&_n.y>=0&&_n.x+_n.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,_n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_n.x),l.addScaledVector(a,_n.y),l.addScaledVector(o,_n.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Mr.setScalar(0),yr.setScalar(0),Sr.setScalar(0),Mr.fromBufferAttribute(t,e),yr.fromBufferAttribute(t,n),Sr.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Mr,r.x),a.addScaledVector(yr,r.y),a.addScaledVector(Sr,r.z),a}static isFrontFacing(t,e,n,i){return nn.subVectors(n,e),vn.subVectors(t,e),nn.cross(vn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return nn.subVectors(this.c,this.b),vn.subVectors(this.a,this.b),nn.cross(vn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return rn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return rn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return rn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return rn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return rn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;ui.subVectors(i,n),di.subVectors(r,n),vr.subVectors(t,n);const l=ui.dot(vr),c=di.dot(vr);if(l<=0&&c<=0)return e.copy(n);_r.subVectors(t,i);const h=ui.dot(_r),d=di.dot(_r);if(h>=0&&d<=h)return e.copy(i);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(ui,a);xr.subVectors(t,r);const p=ui.dot(xr),g=di.dot(xr);if(g>=0&&p<=g)return e.copy(r);const v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(di,o);const m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return yo.subVectors(r,i),o=(d-h)/(d-h+(p-g)),e.copy(i).addScaledVector(yo,o);const f=1/(m+v+u);return a=v*f,o=u*f,e.copy(n).addScaledVector(ui,a).addScaledVector(di,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Bl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cn={h:0,s:0,l:0},vs={h:0,s:0,l:0};function wr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Lt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Jt.workingColorSpace){if(t=Ba(t,1),e=qt(e,0,1),n=qt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=wr(a,r,t+1/3),this.g=wr(a,r,t),this.b=wr(a,r,t-1/3)}return Jt.toWorkingColorSpace(this,i),this}setStyle(t,e=Ue){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ue){const n=Bl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wn(t.r),this.g=wn(t.g),this.b=wn(t.b),this}copyLinearToSRGB(t){return this.r=Ti(t.r),this.g=Ti(t.g),this.b=Ti(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ue){return Jt.fromWorkingColorSpace(be.copy(this),t),Math.round(qt(be.r*255,0,255))*65536+Math.round(qt(be.g*255,0,255))*256+Math.round(qt(be.b*255,0,255))}getHexString(t=Ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.fromWorkingColorSpace(be.copy(this),e);const n=be.r,i=be.g,r=be.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.fromWorkingColorSpace(be.copy(this),e),t.r=be.r,t.g=be.g,t.b=be.b,t}getStyle(t=Ue){Jt.fromWorkingColorSpace(be.copy(this),t);const e=be.r,n=be.g,i=be.b;return t!==Ue?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Cn),this.setHSL(Cn.h+t,Cn.s+e,Cn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Cn),t.getHSL(vs);const n=Ji(Cn.h,vs.h,e),i=Ji(Cn.s,vs.s,e),r=Ji(Cn.l,vs.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const be=new Lt;Lt.NAMES=Bl;let Uh=0;class Bi extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Uh++}),this.uuid=ti(),this.name="",this.type="Material",this.blending=wi,this.side=Un,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zr,this.blendDst=Vr,this.blendEquation=Yn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=Ai,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ro,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ii,this.stencilZFail=ii,this.stencilZPass=ii,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==wi&&(n.blending=this.blending),this.side!==Un&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==zr&&(n.blendSrc=this.blendSrc),this.blendDst!==Vr&&(n.blendDst=this.blendDst),this.blendEquation!==Yn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ai&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ro&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ii&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ii&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ii&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ae extends Bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.combine=xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const me=new R,_s=new gt;class fe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ao,this.updateRanges=[],this.gpuType=hn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)_s.fromBufferAttribute(this,e),_s.applyMatrix3(t),this.setXY(e,_s.x,_s.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyMatrix3(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyMatrix4(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyNormalMatrix(t),this.setXYZ(e,me.x,me.y,me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.transformDirection(t),this.setXYZ(e,me.x,me.y,me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=_i(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Re(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=_i(e,this.array)),e}setX(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=_i(e,this.array)),e}setY(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=_i(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=_i(e,this.array)),e}setW(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),i=Re(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),i=Re(i,this.array),r=Re(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ao&&(t.usage=this.usage),t}}class kl extends fe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class zl extends fe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class oe extends fe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Fh=0;const Ze=new ie,br=new de,fi=new R,Ve=new ei,Wi=new ei,Me=new R;class ve extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fh++}),this.uuid=ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Il(t)?zl:kl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Gt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ze.makeRotationFromQuaternion(t),this.applyMatrix4(Ze),this}rotateX(t){return Ze.makeRotationX(t),this.applyMatrix4(Ze),this}rotateY(t){return Ze.makeRotationY(t),this.applyMatrix4(Ze),this}rotateZ(t){return Ze.makeRotationZ(t),this.applyMatrix4(Ze),this}translate(t,e,n){return Ze.makeTranslation(t,e,n),this.applyMatrix4(Ze),this}scale(t,e,n){return Ze.makeScale(t,e,n),this.applyMatrix4(Ze),this}lookAt(t){return br.lookAt(t),br.updateMatrix(),this.applyMatrix4(br.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fi).negate(),this.translate(fi.x,fi.y,fi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new oe(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];Ve.setFromBufferAttribute(r),this.morphTargetsRelative?(Me.addVectors(this.boundingBox.min,Ve.min),this.boundingBox.expandByPoint(Me),Me.addVectors(this.boundingBox.max,Ve.max),this.boundingBox.expandByPoint(Me)):(this.boundingBox.expandByPoint(Ve.min),this.boundingBox.expandByPoint(Ve.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const n=this.boundingSphere.center;if(Ve.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Wi.setFromBufferAttribute(o),this.morphTargetsRelative?(Me.addVectors(Ve.min,Wi.min),Ve.expandByPoint(Me),Me.addVectors(Ve.max,Wi.max),Ve.expandByPoint(Me)):(Ve.expandByPoint(Wi.min),Ve.expandByPoint(Wi.max))}Ve.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Me.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Me));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Me.fromBufferAttribute(o,c),l&&(fi.fromBufferAttribute(t,c),Me.add(fi)),i=Math.max(i,n.distanceToSquared(Me))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fe(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<n.count;D++)o[D]=new R,l[D]=new R;const c=new R,h=new R,d=new R,u=new gt,p=new gt,g=new gt,v=new R,m=new R;function f(D,S,_){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,_),u.fromBufferAttribute(r,D),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,_),h.sub(c),d.sub(c),p.sub(u),g.sub(u);const C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(C),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(C),o[D].add(v),o[S].add(v),o[_].add(v),l[D].add(m),l[S].add(m),l[_].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let D=0,S=b.length;D<S;++D){const _=b[D],C=_.start,N=_.count;for(let U=C,G=C+N;U<G;U+=3)f(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const y=new R,x=new R,L=new R,P=new R;function A(D){L.fromBufferAttribute(i,D),P.copy(L);const S=o[D];y.copy(S),y.sub(L.multiplyScalar(L.dot(S))).normalize(),x.crossVectors(P,S);const C=x.dot(l[D])<0?-1:1;a.setXYZW(D,y.x,y.y,y.z,C)}for(let D=0,S=b.length;D<S;++D){const _=b[D],C=_.start,N=_.count;for(let U=C,G=C+N;U<G;U+=3)A(t.getX(U+0)),A(t.getX(U+1)),A(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new fe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);const i=new R,r=new R,a=new R,o=new R,l=new R,c=new R,h=new R,d=new R;if(t)for(let u=0,p=t.count;u<p;u+=3){const g=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Me.fromBufferAttribute(t,e),Me.normalize(),t.setXYZ(e,Me.x,Me.y,Me.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let p=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let f=0;f<h;f++)u[g++]=c[p++]}return new fe(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ve,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const So=new ie,Vn=new Nl,xs=new Oi,wo=new R,Ms=new R,ys=new R,Ss=new R,Tr=new R,ws=new R,bo=new R,bs=new R;class ft extends de{constructor(t=new ve,e=new ae){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){ws.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],d=r[l];h!==0&&(Tr.fromBufferAttribute(d,t),a?ws.addScaledVector(Tr,h):ws.addScaledVector(Tr.sub(e),h))}e.add(ws)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xs.copy(n.boundingSphere),xs.applyMatrix4(r),Vn.copy(t.ray).recast(t.near),!(xs.containsPoint(Vn.origin)===!1&&(Vn.intersectSphere(xs,wo)===null||Vn.origin.distanceToSquared(wo)>(t.far-t.near)**2))&&(So.copy(r).invert(),Vn.copy(t.ray).applyMatrix4(So),!(n.boundingBox!==null&&Vn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Vn)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){const m=u[g],f=a[m.materialIndex],b=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let x=b,L=y;x<L;x+=3){const P=o.getX(x),A=o.getX(x+1),D=o.getX(x+2);i=Ts(this,f,t,n,c,h,d,P,A,D),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){const b=o.getX(m),y=o.getX(m+1),x=o.getX(m+2);i=Ts(this,a,t,n,c,h,d,b,y,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){const m=u[g],f=a[m.materialIndex],b=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=b,L=y;x<L;x+=3){const P=x,A=x+1,D=x+2;i=Ts(this,f,t,n,c,h,d,P,A,D),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){const b=m,y=m+1,x=m+2;i=Ts(this,a,t,n,c,h,d,b,y,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function Nh(s,t,e,n,i,r,a,o){let l;if(t.side===De?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Un,o),l===null)return null;bs.copy(o),bs.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(bs);return c<e.near||c>e.far?null:{distance:c,point:bs.clone(),object:s}}function Ts(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,Ms),s.getVertexPosition(l,ys),s.getVertexPosition(c,Ss);const h=Nh(s,t,e,n,Ms,ys,Ss,bo);if(h){const d=new R;rn.getBarycoord(bo,Ms,ys,Ss,d),i&&(h.uv=rn.getInterpolatedAttribute(i,o,l,c,d,new gt)),r&&(h.uv1=rn.getInterpolatedAttribute(r,o,l,c,d,new gt)),a&&(h.normal=rn.getInterpolatedAttribute(a,o,l,c,d,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new R,materialIndex:0};rn.getNormal(Ms,ys,Ss,u.normal),h.face=u,h.barycoord=d}return h}class Xt extends ve{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let u=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(d,2));function g(v,m,f,b,y,x,L,P,A,D,S){const _=x/A,C=L/D,N=x/2,U=L/2,G=P/2,k=A+1,B=D+1;let Y=0,z=0;const tt=new R;for(let st=0;st<B;st++){const pt=st*C-U;for(let It=0;It<k;It++){const Ft=It*_-N;tt[v]=Ft*b,tt[m]=pt*y,tt[f]=G,c.push(tt.x,tt.y,tt.z),tt[v]=0,tt[m]=0,tt[f]=P>0?1:-1,h.push(tt.x,tt.y,tt.z),d.push(It/A),d.push(1-st/D),Y+=1}}for(let st=0;st<D;st++)for(let pt=0;pt<A;pt++){const It=u+pt+k*st,Ft=u+pt+k*(st+1),Z=u+(pt+1)+k*(st+1),rt=u+(pt+1)+k*st;l.push(It,Ft,rt),l.push(Ft,Z,rt),z+=6}o.addGroup(p,z,S),p+=z,u+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ii(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Pe(s){const t={};for(let e=0;e<s.length;e++){const n=Ii(s[e]);for(const i in n)t[i]=n[i]}return t}function Oh(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Vl(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}const Bh={clone:Ii,merge:Pe};var kh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Be extends Bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kh,this.fragmentShader=zh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ii(t.uniforms),this.uniformsGroups=Oh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Gl extends de{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=yn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Rn=new R,To=new gt,Eo=new gt;class He extends Gl{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=is*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan($i*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return is*2*Math.atan(Math.tan($i*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Rn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Rn.x,Rn.y).multiplyScalar(-t/Rn.z),Rn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Rn.x,Rn.y).multiplyScalar(-t/Rn.z)}getViewSize(t,e){return this.getViewBounds(t,To,Eo),e.subVectors(Eo,To)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan($i*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const pi=-90,mi=1;class Vh extends de{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new He(pi,mi,t,e);i.layers=this.layers,this.add(i);const r=new He(pi,mi,t,e);r.layers=this.layers,this.add(r);const a=new He(pi,mi,t,e);a.layers=this.layers,this.add(a);const o=new He(pi,mi,t,e);o.layers=this.layers,this.add(o);const l=new He(pi,mi,t,e);l.layers=this.layers,this.add(l);const c=new He(pi,mi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===yn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Zs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,u,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Hl extends Ae{constructor(t,e,n,i,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ci,super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Gh extends Fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Hl(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:We}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Xt(5,5,5),r=new Be({name:"CubemapFromEquirect",uniforms:Ii(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:De,blending:In});r.uniforms.tEquirect.value=e;const a=new ft(i,r),o=e.minFilter;return e.minFilter===Dn&&(e.minFilter=We),new Vh(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}class ka{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Lt(t),this.density=e}clone(){return new ka(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Wl extends de{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Je,this.environmentIntensity=1,this.environmentRotation=new Je,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Hh extends Ae{constructor(t=null,e=1,n=1,i,r,a,o,l,c=qe,h=qe,d,u){super(null,a,o,l,c,h,i,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ao extends fe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const gi=new ie,Co=new ie,Es=[],Ro=new ei,Wh=new ie,Xi=new ft,qi=new Oi;class Xh extends ft{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ao(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Wh)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gi),Ro.copy(t.boundingBox).applyMatrix4(gi),this.boundingBox.union(Ro)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Oi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gi),qi.copy(t.boundingSphere).applyMatrix4(gi),this.boundingSphere.union(qi)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Xi.geometry=this.geometry,Xi.material=this.material,Xi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qi.copy(this.boundingSphere),qi.applyMatrix4(n),t.ray.intersectsSphere(qi)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,gi),Co.multiplyMatrices(n,gi),Xi.matrixWorld=Co,Xi.raycast(t,Es);for(let a=0,o=Es.length;a<o;a++){const l=Es[a];l.instanceId=r,l.object=this,e.push(l)}Es.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ao(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hh(new Float32Array(i*this.count),i,this.count,Ua,hn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const Er=new R,qh=new R,Yh=new Gt;class Xn{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Er.subVectors(n,e).cross(qh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Er),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Yh.getNormalMatrix(t),i=this.coplanarPoint(Er).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Gn=new Oi,As=new R;class za{constructor(t=new Xn,e=new Xn,n=new Xn,i=new Xn,r=new Xn,a=new Xn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=yn){const n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],d=i[6],u=i[7],p=i[8],g=i[9],v=i[10],m=i[11],f=i[12],b=i[13],y=i[14],x=i[15];if(n[0].setComponents(l-r,u-c,m-p,x-f).normalize(),n[1].setComponents(l+r,u+c,m+p,x+f).normalize(),n[2].setComponents(l+a,u+h,m+g,x+b).normalize(),n[3].setComponents(l-a,u-h,m-g,x-b).normalize(),n[4].setComponents(l-o,u-d,m-v,x-y).normalize(),e===yn)n[5].setComponents(l+o,u+d,m+v,x+y).normalize();else if(e===Zs)n[5].setComponents(o,d,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gn)}intersectsSprite(t){return Gn.center.set(0,0,0),Gn.radius=.7071067811865476,Gn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gn)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(As.x=i.normal.x>0?t.max.x:t.min.x,As.y=i.normal.y>0?t.max.y:t.min.y,As.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(As)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ws extends Bi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Po=new ie,ba=new Nl,Cs=new Oi,Rs=new R;class Ar extends de{constructor(t=new ve,e=new Ws){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cs.copy(n.boundingSphere),Cs.applyMatrix4(i),Cs.radius+=r,t.ray.intersectsSphere(Cs)===!1)return;Po.copy(i).invert(),ba.copy(t.ray).applyMatrix4(Po);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=u,v=p;g<v;g++){const m=c.getX(g);Rs.fromBufferAttribute(d,m),Lo(Rs,m,l,i,t,e,this)}}else{const u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let g=u,v=p;g<v;g++)Rs.fromBufferAttribute(d,g),Lo(Rs,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Lo(s,t,e,n,i,r,a){const o=ba.distanceSqToPoint(s);if(o<e){const l=new R;ba.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Ne extends de{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Kh extends Ae{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Xl extends Ae{constructor(t,e,n,i,r,a,o,l,c,h=bi){if(h!==bi&&h!==Li)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===bi&&(n=jn),n===void 0&&h===Li&&(n=Pi),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:qe,this.minFilter=l!==void 0?l:qe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class dn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);const h=n[i],u=n[i+1]-h,p=(a-h)/u;return(i+p)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new gt:new R);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new R,i=[],r=[],a=[],o=new R,l=new ie;for(let p=0;p<=t;p++){const g=p/t;i[p]=this.getTangentAt(g,new R)}r[0]=new R,a[0]=new R;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(qt(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(i[p],r[p])}if(e===!0){let p=Math.acos(qt(r[0].dot(r[t]),-1,1));p/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],p*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Va extends dn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new gt){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Zh extends Va{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Ga(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,p*=h,i(a,o,u,p)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+n*o}}}const Ps=new R,Cr=new Ga,Rr=new Ga,Pr=new Ga;class $h extends dn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new R){const n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Ps.subVectors(i[0],i[1]).add(i[0]),c=Ps);const d=i[o%r],u=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Ps.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Ps),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(d),p),v=Math.pow(d.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Cr.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,v,m),Rr.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,v,m),Pr.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Cr.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Rr.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Pr.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Cr.calc(l),Rr.calc(l),Pr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new R().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Do(s,t,e,n,i){const r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function Jh(s,t){const e=1-s;return e*e*t}function jh(s,t){return 2*(1-s)*s*t}function Qh(s,t){return s*s*t}function ji(s,t,e,n){return Jh(s,t)+jh(s,e)+Qh(s,n)}function tu(s,t){const e=1-s;return e*e*e*t}function eu(s,t){const e=1-s;return 3*e*e*s*t}function nu(s,t){return 3*(1-s)*s*s*t}function iu(s,t){return s*s*s*t}function Qi(s,t,e,n,i){return tu(s,t)+eu(s,e)+nu(s,n)+iu(s,i)}class ql extends dn{constructor(t=new gt,e=new gt,n=new gt,i=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new gt){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Qi(t,i.x,r.x,a.x,o.x),Qi(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class su extends dn{constructor(t=new R,e=new R,n=new R,i=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new R){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Qi(t,i.x,r.x,a.x,o.x),Qi(t,i.y,r.y,a.y,o.y),Qi(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Yl extends dn{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ru extends dn{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Kl extends dn{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(ji(t,i.x,r.x,a.x),ji(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class au extends dn{constructor(t=new R,e=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new R){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(ji(t,i.x,r.x,a.x),ji(t,i.y,r.y,a.y),ji(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Zl extends dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){const n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(Do(o,l.x,c.x,h.x,d.x),Do(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new gt().fromArray(i))}return this}}var Ta=Object.freeze({__proto__:null,ArcCurve:Zh,CatmullRomCurve3:$h,CubicBezierCurve:ql,CubicBezierCurve3:su,EllipseCurve:Va,LineCurve:Yl,LineCurve3:ru,QuadraticBezierCurve:Kl,QuadraticBezierCurve3:au,SplineCurve:Zl});class ou extends dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ta[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Ta[i.type]().fromJSON(i))}return this}}class Io extends ou{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Yl(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Kl(this.currentPoint.clone(),new gt(t,e),new gt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){const o=new ql(this.currentPoint.clone(),new gt(t,e),new gt(n,i),new gt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Zl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){const c=new Va(t,e,n,i,r,a,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Nn extends ve{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],d=[],u=[],p=[];let g=0;const v=[],m=n/2;let f=0;b(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new oe(d,3)),this.setAttribute("normal",new oe(u,3)),this.setAttribute("uv",new oe(p,2));function b(){const x=new R,L=new R;let P=0;const A=(e-t)/n;for(let D=0;D<=r;D++){const S=[],_=D/r,C=_*(e-t)+t;for(let N=0;N<=i;N++){const U=N/i,G=U*l+o,k=Math.sin(G),B=Math.cos(G);L.x=C*k,L.y=-_*n+m,L.z=C*B,d.push(L.x,L.y,L.z),x.set(k,A,B).normalize(),u.push(x.x,x.y,x.z),p.push(U,1-_),S.push(g++)}v.push(S)}for(let D=0;D<i;D++)for(let S=0;S<r;S++){const _=v[S][D],C=v[S+1][D],N=v[S+1][D+1],U=v[S][D+1];(t>0||S!==0)&&(h.push(_,C,U),P+=3),(e>0||S!==r-1)&&(h.push(C,N,U),P+=3)}c.addGroup(f,P,0),f+=P}function y(x){const L=g,P=new gt,A=new R;let D=0;const S=x===!0?t:e,_=x===!0?1:-1;for(let N=1;N<=i;N++)d.push(0,m*_,0),u.push(0,_,0),p.push(.5,.5),g++;const C=g;for(let N=0;N<=i;N++){const G=N/i*l+o,k=Math.cos(G),B=Math.sin(G);A.x=S*B,A.y=m*_,A.z=S*k,d.push(A.x,A.y,A.z),u.push(0,_,0),P.x=k*.5+.5,P.y=B*.5*_+.5,p.push(P.x,P.y),g++}for(let N=0;N<i;N++){const U=L+N,G=C+N;x===!0?h.push(G,G+1,U):h.push(G+1,G,U),D+=3}c.addGroup(f,D,x===!0?1:2),f+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Fe extends Nn{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Fe(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ha extends ve{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new oe(r,3)),this.setAttribute("normal",new oe(r.slice(),3)),this.setAttribute("uv",new oe(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(b){const y=new R,x=new R,L=new R;for(let P=0;P<e.length;P+=3)p(e[P+0],y),p(e[P+1],x),p(e[P+2],L),l(y,x,L,b)}function l(b,y,x,L){const P=L+1,A=[];for(let D=0;D<=P;D++){A[D]=[];const S=b.clone().lerp(x,D/P),_=y.clone().lerp(x,D/P),C=P-D;for(let N=0;N<=C;N++)N===0&&D===P?A[D][N]=S:A[D][N]=S.clone().lerp(_,N/C)}for(let D=0;D<P;D++)for(let S=0;S<2*(P-D)-1;S++){const _=Math.floor(S/2);S%2===0?(u(A[D][_+1]),u(A[D+1][_]),u(A[D][_])):(u(A[D][_+1]),u(A[D+1][_+1]),u(A[D+1][_]))}}function c(b){const y=new R;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(b),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function h(){const b=new R;for(let y=0;y<r.length;y+=3){b.x=r[y+0],b.y=r[y+1],b.z=r[y+2];const x=m(b)/2/Math.PI+.5,L=f(b)/Math.PI+.5;a.push(x,1-L)}g(),d()}function d(){for(let b=0;b<a.length;b+=6){const y=a[b+0],x=a[b+2],L=a[b+4],P=Math.max(y,x,L),A=Math.min(y,x,L);P>.9&&A<.1&&(y<.2&&(a[b+0]+=1),x<.2&&(a[b+2]+=1),L<.2&&(a[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function p(b,y){const x=b*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function g(){const b=new R,y=new R,x=new R,L=new R,P=new gt,A=new gt,D=new gt;for(let S=0,_=0;S<r.length;S+=9,_+=6){b.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),x.set(r[S+6],r[S+7],r[S+8]),P.set(a[_+0],a[_+1]),A.set(a[_+2],a[_+3]),D.set(a[_+4],a[_+5]),L.copy(b).add(y).add(x).divideScalar(3);const C=m(L);v(P,_+0,b,C),v(A,_+2,y,C),v(D,_+4,x,C)}}function v(b,y,x,L){L<0&&b.x===1&&(a[y]=b.x-1),x.x===0&&x.z===0&&(a[y]=L/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function f(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ha(t.vertices,t.indices,t.radius,t.details)}}class Ge extends Io{constructor(t){super(t),this.uuid=ti(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Io().fromJSON(i))}return this}}const lu={triangulate:function(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=$l(s,0,i,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,d,u,p;if(n&&(r=fu(s,t,r,e)),s.length>80*e){o=c=s[0],l=h=s[1];for(let g=e;g<i;g+=e)d=s[g],u=s[g+1],d<o&&(o=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return ss(r,a,e,o,l,p,0),a}};function $l(s,t,e,n,i){let r,a;if(i===bu(s,t,e,n)>0)for(r=t;r<e;r+=n)a=Uo(r,s[r],s[r+1],a);else for(r=e-n;r>=t;r-=n)a=Uo(r,s[r],s[r+1],a);return a&&er(a,a.next)&&(as(a),a=a.next),a}function Qn(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(er(e,e.next)||le(e.prev,e,e.next)===0)){if(as(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ss(s,t,e,n,i,r,a){if(!s)return;!a&&r&&_u(s,n,i,r);let o=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?hu(s,n,i,r):cu(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),as(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=uu(Qn(s),t,e),ss(s,t,e,n,i,r,2)):a===2&&du(s,t,e,n,i,r):ss(Qn(s),t,e,n,i,r,1);break}}}function cu(s){const t=s.prev,e=s,n=s.next;if(le(t,e,n)>=0)return!1;const i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=i<r?i<a?i:a:r<a?r:a,d=o<l?o<c?o:c:l<c?l:c,u=i>r?i>a?i:a:r>a?r:a,p=o>l?o>c?o:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=p&&Mi(i,o,r,l,a,c,g.x,g.y)&&le(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function hu(s,t,e,n){const i=s.prev,r=s,a=s.next;if(le(i,r,a)>=0)return!1;const o=i.x,l=r.x,c=a.x,h=i.y,d=r.y,u=a.y,p=o<l?o<c?o:c:l<c?l:c,g=h<d?h<u?h:u:d<u?d:u,v=o>l?o>c?o:c:l>c?l:c,m=h>d?h>u?h:u:d>u?d:u,f=Ea(p,g,t,e,n),b=Ea(v,m,t,e,n);let y=s.prevZ,x=s.nextZ;for(;y&&y.z>=f&&x&&x.z<=b;){if(y.x>=p&&y.x<=v&&y.y>=g&&y.y<=m&&y!==i&&y!==a&&Mi(o,h,l,d,c,u,y.x,y.y)&&le(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=p&&x.x<=v&&x.y>=g&&x.y<=m&&x!==i&&x!==a&&Mi(o,h,l,d,c,u,x.x,x.y)&&le(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=f;){if(y.x>=p&&y.x<=v&&y.y>=g&&y.y<=m&&y!==i&&y!==a&&Mi(o,h,l,d,c,u,y.x,y.y)&&le(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=b;){if(x.x>=p&&x.x<=v&&x.y>=g&&x.y<=m&&x!==i&&x!==a&&Mi(o,h,l,d,c,u,x.x,x.y)&&le(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function uu(s,t,e){let n=s;do{const i=n.prev,r=n.next.next;!er(i,r)&&Jl(i,n,n.next,r)&&rs(i,r)&&rs(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),as(n),as(n.next),n=s=r),n=n.next}while(n!==s);return Qn(n)}function du(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&yu(a,o)){let l=jl(a,o);a=Qn(a,a.next),l=Qn(l,l.next),ss(a,t,e,n,i,r,0),ss(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function fu(s,t,e,n){const i=[];let r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=$l(s,o,l,n,!1),c===c.next&&(c.steiner=!0),i.push(Mu(c));for(i.sort(pu),r=0;r<i.length;r++)e=mu(i[r],e);return e}function pu(s,t){return s.x-t.x}function mu(s,t){const e=gu(s,t);if(!e)return t;const n=jl(e,s);return Qn(n,n.next),Qn(e,e.next)}function gu(s,t){let e=t,n=-1/0,i;const r=s.x,a=s.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const u=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,i=e.x<e.next.x?e:e.next,u===r))return i}e=e.next}while(e!==t);if(!i)return null;const o=i,l=i.x,c=i.y;let h=1/0,d;e=i;do r>=e.x&&e.x>=l&&r!==e.x&&Mi(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(d=Math.abs(a-e.y)/(r-e.x),rs(e,s)&&(d<h||d===h&&(e.x>i.x||e.x===i.x&&vu(i,e)))&&(i=e,h=d)),e=e.next;while(e!==o);return i}function vu(s,t){return le(s.prev,s,t.prev)<0&&le(t.next,s,s.next)<0}function _u(s,t,e,n){let i=s;do i.z===0&&(i.z=Ea(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,xu(i)}function xu(s){let t,e,n,i,r,a,o,l,c=1;do{for(e=s,s=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,o--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,c*=2}while(a>1);return s}function Ea(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Mu(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Mi(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function yu(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Su(s,t)&&(rs(s,t)&&rs(t,s)&&wu(s,t)&&(le(s.prev,s,t.prev)||le(s,t.prev,t))||er(s,t)&&le(s.prev,s,s.next)>0&&le(t.prev,t,t.next)>0)}function le(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function er(s,t){return s.x===t.x&&s.y===t.y}function Jl(s,t,e,n){const i=Ds(le(s,t,e)),r=Ds(le(s,t,n)),a=Ds(le(e,n,s)),o=Ds(le(e,n,t));return!!(i!==r&&a!==o||i===0&&Ls(s,e,t)||r===0&&Ls(s,n,t)||a===0&&Ls(e,s,n)||o===0&&Ls(e,t,n))}function Ls(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Ds(s){return s>0?1:s<0?-1:0}function Su(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Jl(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function rs(s,t){return le(s.prev,s,s.next)<0?le(s,t,s.next)>=0&&le(s,s.prev,t)>=0:le(s,t,s.prev)<0||le(s,s.next,t)<0}function wu(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function jl(s,t){const e=new Aa(s.i,s.x,s.y),n=new Aa(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Uo(s,t,e,n){const i=new Aa(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function as(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Aa(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function bu(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}class ts{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return ts.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];Fo(t),No(n,t);let a=t.length;e.forEach(Fo);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,No(n,e[l]);const o=lu.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Fo(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function No(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class nr extends ve{constructor(t=new Ge([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new oe(i,3)),this.setAttribute("uv",new oe(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const f=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:Tu;let y,x=!1,L,P,A,D;f&&(y=f.getSpacedPoints(h),x=!0,u=!1,L=f.computeFrenetFrames(h,!1),P=new R,A=new R,D=new R),u||(m=0,p=0,g=0,v=0);const S=o.extractPoints(c);let _=S.shape;const C=S.holes;if(!ts.isClockWise(_)){_=_.reverse();for(let X=0,Q=C.length;X<Q;X++){const E=C[X];ts.isClockWise(E)&&(C[X]=E.reverse())}}const U=ts.triangulateShape(_,C),G=_;for(let X=0,Q=C.length;X<Q;X++){const E=C[X];_=_.concat(E)}function k(X,Q,E){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(Q,E)}const B=_.length,Y=U.length;function z(X,Q,E){let q,j,ct;const it=X.x-Q.x,dt=X.y-Q.y,at=E.x-X.x,T=E.y-X.y,M=it*it+dt*dt,V=it*T-dt*at;if(Math.abs(V)>Number.EPSILON){const $=Math.sqrt(M),nt=Math.sqrt(at*at+T*T),J=Q.x-dt/$,wt=Q.y+it/$,mt=E.x-T/nt,Mt=E.y+at/nt,Yt=((mt-J)*T-(Mt-wt)*at)/(it*T-dt*at);q=J+it*Yt-X.x,j=wt+dt*Yt-X.y;const lt=q*q+j*j;if(lt<=2)return new gt(q,j);ct=Math.sqrt(lt/2)}else{let $=!1;it>Number.EPSILON?at>Number.EPSILON&&($=!0):it<-Number.EPSILON?at<-Number.EPSILON&&($=!0):Math.sign(dt)===Math.sign(T)&&($=!0),$?(q=-dt,j=it,ct=Math.sqrt(M)):(q=it,j=dt,ct=Math.sqrt(M/2))}return new gt(q/ct,j/ct)}const tt=[];for(let X=0,Q=G.length,E=Q-1,q=X+1;X<Q;X++,E++,q++)E===Q&&(E=0),q===Q&&(q=0),tt[X]=z(G[X],G[E],G[q]);const st=[];let pt,It=tt.concat();for(let X=0,Q=C.length;X<Q;X++){const E=C[X];pt=[];for(let q=0,j=E.length,ct=j-1,it=q+1;q<j;q++,ct++,it++)ct===j&&(ct=0),it===j&&(it=0),pt[q]=z(E[q],E[ct],E[it]);st.push(pt),It=It.concat(pt)}for(let X=0;X<m;X++){const Q=X/m,E=p*Math.cos(Q*Math.PI/2),q=g*Math.sin(Q*Math.PI/2)+v;for(let j=0,ct=G.length;j<ct;j++){const it=k(G[j],tt[j],q);ht(it.x,it.y,-E)}for(let j=0,ct=C.length;j<ct;j++){const it=C[j];pt=st[j];for(let dt=0,at=it.length;dt<at;dt++){const T=k(it[dt],pt[dt],q);ht(T.x,T.y,-E)}}}const Ft=g+v;for(let X=0;X<B;X++){const Q=u?k(_[X],It[X],Ft):_[X];x?(A.copy(L.normals[0]).multiplyScalar(Q.x),P.copy(L.binormals[0]).multiplyScalar(Q.y),D.copy(y[0]).add(A).add(P),ht(D.x,D.y,D.z)):ht(Q.x,Q.y,0)}for(let X=1;X<=h;X++)for(let Q=0;Q<B;Q++){const E=u?k(_[Q],It[Q],Ft):_[Q];x?(A.copy(L.normals[X]).multiplyScalar(E.x),P.copy(L.binormals[X]).multiplyScalar(E.y),D.copy(y[X]).add(A).add(P),ht(D.x,D.y,D.z)):ht(E.x,E.y,d/h*X)}for(let X=m-1;X>=0;X--){const Q=X/m,E=p*Math.cos(Q*Math.PI/2),q=g*Math.sin(Q*Math.PI/2)+v;for(let j=0,ct=G.length;j<ct;j++){const it=k(G[j],tt[j],q);ht(it.x,it.y,d+E)}for(let j=0,ct=C.length;j<ct;j++){const it=C[j];pt=st[j];for(let dt=0,at=it.length;dt<at;dt++){const T=k(it[dt],pt[dt],q);x?ht(T.x,T.y+y[h-1].y,y[h-1].x+E):ht(T.x,T.y,d+E)}}}Z(),rt();function Z(){const X=i.length/3;if(u){let Q=0,E=B*Q;for(let q=0;q<Y;q++){const j=U[q];Dt(j[2]+E,j[1]+E,j[0]+E)}Q=h+m*2,E=B*Q;for(let q=0;q<Y;q++){const j=U[q];Dt(j[0]+E,j[1]+E,j[2]+E)}}else{for(let Q=0;Q<Y;Q++){const E=U[Q];Dt(E[2],E[1],E[0])}for(let Q=0;Q<Y;Q++){const E=U[Q];Dt(E[0]+B*h,E[1]+B*h,E[2]+B*h)}}n.addGroup(X,i.length/3-X,0)}function rt(){const X=i.length/3;let Q=0;xt(G,Q),Q+=G.length;for(let E=0,q=C.length;E<q;E++){const j=C[E];xt(j,Q),Q+=j.length}n.addGroup(X,i.length/3-X,1)}function xt(X,Q){let E=X.length;for(;--E>=0;){const q=E;let j=E-1;j<0&&(j=X.length-1);for(let ct=0,it=h+m*2;ct<it;ct++){const dt=B*ct,at=B*(ct+1),T=Q+q+dt,M=Q+j+dt,V=Q+j+at,$=Q+q+at;vt(T,M,V,$)}}}function ht(X,Q,E){l.push(X),l.push(Q),l.push(E)}function Dt(X,Q,E){ut(X),ut(Q),ut(E);const q=i.length/3,j=b.generateTopUV(n,i,q-3,q-2,q-1);Et(j[0]),Et(j[1]),Et(j[2])}function vt(X,Q,E,q){ut(X),ut(Q),ut(q),ut(Q),ut(E),ut(q);const j=i.length/3,ct=b.generateSideWallUV(n,i,j-6,j-3,j-2,j-1);Et(ct[0]),Et(ct[1]),Et(ct[3]),Et(ct[1]),Et(ct[2]),Et(ct[3])}function ut(X){i.push(l[X*3+0]),i.push(l[X*3+1]),i.push(l[X*3+2])}function Et(X){r.push(X.x),r.push(X.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Eu(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Ta[i.type]().fromJSON(i)),new nr(n,t.options)}}const Tu={generateTopUV:function(s,t,e,n,i){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new gt(r,a),new gt(o,l),new gt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[i*3],p=t[i*3+1],g=t[i*3+2],v=t[r*3],m=t[r*3+1],f=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new gt(a,1-l),new gt(c,1-d),new gt(u,1-g),new gt(v,1-f)]:[new gt(o,1-l),new gt(h,1-d),new gt(p,1-g),new gt(m,1-f)]}};function Eu(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Js extends Ha{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Js(t.radius,t.detail)}}class on extends ve{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=t/o,u=e/l,p=[],g=[],v=[],m=[];for(let f=0;f<h;f++){const b=f*u-a;for(let y=0;y<c;y++){const x=y*d-r;g.push(x,-b,0),v.push(0,0,1),m.push(y/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let b=0;b<o;b++){const y=b+c*f,x=b+c*(f+1),L=b+1+c*(f+1),P=b+1+c*f;p.push(y,x,P),p.push(x,L,P)}this.setIndex(p),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(v,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new on(t.width,t.height,t.widthSegments,t.heightSegments)}}class Wa extends ve{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],h=[];let d=t;const u=(e-t)/i,p=new R,g=new gt;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){const f=r+m/n*a;p.x=d*Math.cos(f),p.y=d*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let v=0;v<i;v++){const m=v*(n+1);for(let f=0;f<n;f++){const b=f+m,y=b,x=b+n+1,L=b+n+2,P=b+1;o.push(y,x,P),o.push(x,L,P)}}this.setIndex(o),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(c,3)),this.setAttribute("uv",new oe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wa(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ui extends ve{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new R,u=new R,p=[],g=[],v=[],m=[];for(let f=0;f<=n;f++){const b=[],y=f/n;let x=0;f===0&&a===0?x=.5/e:f===n&&l===Math.PI&&(x=-.5/e);for(let L=0;L<=e;L++){const P=L/e;d.x=-t*Math.cos(i+P*r)*Math.sin(a+y*o),d.y=t*Math.cos(a+y*o),d.z=t*Math.sin(i+P*r)*Math.sin(a+y*o),g.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(P+x,1-y),b.push(c++)}h.push(b)}for(let f=0;f<n;f++)for(let b=0;b<e;b++){const y=h[f][b+1],x=h[f][b],L=h[f+1][b],P=h[f+1][b+1];(f!==0||a>0)&&p.push(y,x,P),(f!==n-1||l<Math.PI)&&p.push(x,L,P)}this.setIndex(p),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(v,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ui(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Xa extends ve{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],l=[],c=[],h=new R,d=new R,u=new R;for(let p=0;p<=n;p++)for(let g=0;g<=i;g++){const v=g/i*r,m=p/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),o.push(d.x,d.y,d.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){const v=(i+1)*p+g-1,m=(i+1)*(p-1)+g-1,f=(i+1)*(p-1)+g,b=(i+1)*p+g;a.push(v,m,b),a.push(m,f,b)}this.setIndex(a),this.setAttribute("position",new oe(o,3)),this.setAttribute("normal",new oe(l,3)),this.setAttribute("uv",new oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xa(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Le extends Bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ll,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Au extends Le{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new gt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return qt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Lt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Lt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Lt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Cu extends Bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Ru extends Bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class qa extends de{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Pu extends qa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Lr=new ie,Oo=new R,Bo=new R;class Ql{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new za,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Oo.setFromMatrixPosition(t.matrixWorld),e.position.copy(Oo),Bo.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bo),e.updateMatrixWorld(),Lr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Lr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const ko=new ie,Yi=new R,Dr=new R;class Lu extends Ql{constructor(){super(new He(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new gt(4,2),this._viewportCount=6,this._viewports=[new ne(2,1,1,1),new ne(0,1,1,1),new ne(3,1,1,1),new ne(1,1,1,1),new ne(3,0,1,1),new ne(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Yi.setFromMatrixPosition(t.matrixWorld),n.position.copy(Yi),Dr.copy(n.position),Dr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Dr),n.updateMatrixWorld(),i.makeTranslation(-Yi.x,-Yi.y,-Yi.z),ko.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ko)}}class tc extends qa{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Lu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Ya extends Gl{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Du extends Ql{constructor(){super(new Ya(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class zo extends qa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.target=new de,this.shadow=new Du}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Iu extends He{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}function Vo(s,t,e,n){const i=Uu(n);switch(e){case Tl:return s*t;case Al:return s*t;case Cl:return s*t*2;case Ua:return s*t/i.components*i.byteLength;case Fa:return s*t/i.components*i.byteLength;case Rl:return s*t*2/i.components*i.byteLength;case Na:return s*t*2/i.components*i.byteLength;case El:return s*t*3/i.components*i.byteLength;case $e:return s*t*4/i.components*i.byteLength;case Oa:return s*t*4/i.components*i.byteLength;case ks:case zs:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Vs:case Gs:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Qr:case ea:return Math.max(s,16)*Math.max(t,8)/4;case jr:case ta:return Math.max(s,8)*Math.max(t,8)/2;case na:case ia:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case sa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ra:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case aa:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case oa:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case la:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ca:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ha:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case ua:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case da:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case fa:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case pa:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case ma:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ga:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case va:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case _a:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Hs:case xa:case Ma:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Pl:case ya:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Sa:case wa:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Uu(s){switch(s){case un:case Sl:return{byteLength:1,components:1};case ns:case wl:case Fi:return{byteLength:2,components:1};case Da:case Ia:return{byteLength:2,components:4};case jn:case La:case hn:return{byteLength:4,components:1};case bl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Pa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Pa);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ec(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Fu(s){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(s.bindBuffer(c,o),d.length===0)s.bufferSubData(c,0,h);else{d.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<d.length;p++){const g=d[u],v=d[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,d[u]=v)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){const v=d[p];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var Nu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ou=`#ifdef USE_ALPHAHASH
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
#endif`,Bu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ku=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gu=`#ifdef USE_AOMAP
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
#endif`,Hu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wu=`#ifdef USE_BATCHING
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
#endif`,Xu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ku=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zu=`#ifdef USE_IRIDESCENCE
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
#endif`,$u=`#ifdef USE_BUMPMAP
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
#endif`,Ju=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ju=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,td=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ed=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,nd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,id=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,rd=`#define PI 3.141592653589793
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
} // validated`,ad=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,od=`vec3 transformedNormal = objectNormal;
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
#endif`,ld=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ud=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dd="gl_FragColor = linearToOutputTexel( gl_FragColor );",fd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pd=`#ifdef USE_ENVMAP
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
#endif`,md=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,gd=`#ifdef USE_ENVMAP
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
#endif`,vd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_d=`#ifdef USE_ENVMAP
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
#endif`,xd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Md=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wd=`#ifdef USE_GRADIENTMAP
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
}`,bd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Td=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ed=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ad=`uniform bool receiveShadow;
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
#endif`,Cd=`#ifdef USE_ENVMAP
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
#endif`,Rd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ld=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Id=`PhysicalMaterial material;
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
#endif`,Ud=`struct PhysicalMaterial {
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
}`,Fd=`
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
#endif`,Nd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Od=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xd=`#if defined( USE_POINTS_UV )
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
#endif`,qd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$d=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jd=`#ifdef USE_MORPHTARGETS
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
#endif`,jd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ef=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rf=`#ifdef USE_NORMALMAP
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
#endif`,af=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,of=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,uf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,df=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ff=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_f=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yf=`float getShadowMask() {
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
}`,Sf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wf=`#ifdef USE_SKINNING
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
#endif`,bf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tf=`#ifdef USE_SKINNING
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
#endif`,Ef=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Af=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pf=`#ifdef USE_TRANSMISSION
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
#endif`,Lf=`#ifdef USE_TRANSMISSION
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
#endif`,Df=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,If=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ff=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Nf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Of=`uniform sampler2D t2D;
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
}`,Bf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,zf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gf=`#include <common>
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
}`,Hf=`#if DEPTH_PACKING == 3200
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
}`,Wf=`#define DISTANCE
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
}`,Xf=`#define DISTANCE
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
}`,qf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kf=`uniform float scale;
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
}`,Zf=`uniform vec3 diffuse;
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
}`,$f=`#include <common>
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
}`,Jf=`uniform vec3 diffuse;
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
}`,jf=`#define LAMBERT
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
}`,Qf=`#define LAMBERT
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
}`,tp=`#define MATCAP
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
}`,ep=`#define MATCAP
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
}`,np=`#define NORMAL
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
}`,ip=`#define NORMAL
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
}`,sp=`#define PHONG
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
}`,rp=`#define PHONG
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
}`,ap=`#define STANDARD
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
}`,op=`#define STANDARD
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
}`,lp=`#define TOON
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
}`,cp=`#define TOON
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
}`,hp=`uniform float size;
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
}`,up=`uniform vec3 diffuse;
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
}`,dp=`#include <common>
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
}`,fp=`uniform vec3 color;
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
}`,pp=`uniform float rotation;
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
}`,mp=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:Nu,alphahash_pars_fragment:Ou,alphamap_fragment:Bu,alphamap_pars_fragment:ku,alphatest_fragment:zu,alphatest_pars_fragment:Vu,aomap_fragment:Gu,aomap_pars_fragment:Hu,batching_pars_vertex:Wu,batching_vertex:Xu,begin_vertex:qu,beginnormal_vertex:Yu,bsdfs:Ku,iridescence_fragment:Zu,bumpmap_pars_fragment:$u,clipping_planes_fragment:Ju,clipping_planes_pars_fragment:ju,clipping_planes_pars_vertex:Qu,clipping_planes_vertex:td,color_fragment:ed,color_pars_fragment:nd,color_pars_vertex:id,color_vertex:sd,common:rd,cube_uv_reflection_fragment:ad,defaultnormal_vertex:od,displacementmap_pars_vertex:ld,displacementmap_vertex:cd,emissivemap_fragment:hd,emissivemap_pars_fragment:ud,colorspace_fragment:dd,colorspace_pars_fragment:fd,envmap_fragment:pd,envmap_common_pars_fragment:md,envmap_pars_fragment:gd,envmap_pars_vertex:vd,envmap_physical_pars_fragment:Cd,envmap_vertex:_d,fog_vertex:xd,fog_pars_vertex:Md,fog_fragment:yd,fog_pars_fragment:Sd,gradientmap_pars_fragment:wd,lightmap_pars_fragment:bd,lights_lambert_fragment:Td,lights_lambert_pars_fragment:Ed,lights_pars_begin:Ad,lights_toon_fragment:Rd,lights_toon_pars_fragment:Pd,lights_phong_fragment:Ld,lights_phong_pars_fragment:Dd,lights_physical_fragment:Id,lights_physical_pars_fragment:Ud,lights_fragment_begin:Fd,lights_fragment_maps:Nd,lights_fragment_end:Od,logdepthbuf_fragment:Bd,logdepthbuf_pars_fragment:kd,logdepthbuf_pars_vertex:zd,logdepthbuf_vertex:Vd,map_fragment:Gd,map_pars_fragment:Hd,map_particle_fragment:Wd,map_particle_pars_fragment:Xd,metalnessmap_fragment:qd,metalnessmap_pars_fragment:Yd,morphinstance_vertex:Kd,morphcolor_vertex:Zd,morphnormal_vertex:$d,morphtarget_pars_vertex:Jd,morphtarget_vertex:jd,normal_fragment_begin:Qd,normal_fragment_maps:tf,normal_pars_fragment:ef,normal_pars_vertex:nf,normal_vertex:sf,normalmap_pars_fragment:rf,clearcoat_normal_fragment_begin:af,clearcoat_normal_fragment_maps:of,clearcoat_pars_fragment:lf,iridescence_pars_fragment:cf,opaque_fragment:hf,packing:uf,premultiplied_alpha_fragment:df,project_vertex:ff,dithering_fragment:pf,dithering_pars_fragment:mf,roughnessmap_fragment:gf,roughnessmap_pars_fragment:vf,shadowmap_pars_fragment:_f,shadowmap_pars_vertex:xf,shadowmap_vertex:Mf,shadowmask_pars_fragment:yf,skinbase_vertex:Sf,skinning_pars_vertex:wf,skinning_vertex:bf,skinnormal_vertex:Tf,specularmap_fragment:Ef,specularmap_pars_fragment:Af,tonemapping_fragment:Cf,tonemapping_pars_fragment:Rf,transmission_fragment:Pf,transmission_pars_fragment:Lf,uv_pars_fragment:Df,uv_pars_vertex:If,uv_vertex:Uf,worldpos_vertex:Ff,background_vert:Nf,background_frag:Of,backgroundCube_vert:Bf,backgroundCube_frag:kf,cube_vert:zf,cube_frag:Vf,depth_vert:Gf,depth_frag:Hf,distanceRGBA_vert:Wf,distanceRGBA_frag:Xf,equirect_vert:qf,equirect_frag:Yf,linedashed_vert:Kf,linedashed_frag:Zf,meshbasic_vert:$f,meshbasic_frag:Jf,meshlambert_vert:jf,meshlambert_frag:Qf,meshmatcap_vert:tp,meshmatcap_frag:ep,meshnormal_vert:np,meshnormal_frag:ip,meshphong_vert:sp,meshphong_frag:rp,meshphysical_vert:ap,meshphysical_frag:op,meshtoon_vert:lp,meshtoon_frag:cp,points_vert:hp,points_frag:up,shadow_vert:dp,shadow_frag:fp,sprite_vert:pp,sprite_frag:mp},_t={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},cn={basic:{uniforms:Pe([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:Pe([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:Pe([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:Pe([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:Pe([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:Pe([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:Pe([_t.points,_t.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:Pe([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:Pe([_t.common,_t.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:Pe([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:Pe([_t.sprite,_t.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:Pe([_t.common,_t.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:Pe([_t.lights,_t.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};cn.physical={uniforms:Pe([cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};const Is={r:0,b:0,g:0},Hn=new Je,gp=new ie;function vp(s,t,e,n,i,r,a){const o=new Lt(0);let l=r===!0?0:1,c,h,d=null,u=0,p=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function v(y){let x=!1;const L=g(y);L===null?f(o,l):L&&L.isColor&&(f(L,1),x=!0);const P=s.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(y,x){const L=g(x);L&&(L.isCubeTexture||L.mapping===tr)?(h===void 0&&(h=new ft(new Xt(1,1,1),new Be({name:"BackgroundCubeMaterial",uniforms:Ii(cn.backgroundCube.uniforms),vertexShader:cn.backgroundCube.vertexShader,fragmentShader:cn.backgroundCube.fragmentShader,side:De,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,A,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Hn.copy(x.backgroundRotation),Hn.x*=-1,Hn.y*=-1,Hn.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Hn.y*=-1,Hn.z*=-1),h.material.uniforms.envMap.value=L,h.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(gp.makeRotationFromEuler(Hn)),h.material.toneMapped=Jt.getTransfer(L.colorSpace)!==ee,(d!==L||u!==L.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,d=L,u=L.version,p=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):L&&L.isTexture&&(c===void 0&&(c=new ft(new on(2,2),new Be({name:"BackgroundMaterial",uniforms:Ii(cn.background.uniforms),vertexShader:cn.background.vertexShader,fragmentShader:cn.background.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=L,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Jt.getTransfer(L.colorSpace)!==ee,L.matrixAutoUpdate===!0&&L.updateMatrix(),c.material.uniforms.uvTransform.value.copy(L.matrix),(d!==L||u!==L.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,d=L,u=L.version,p=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function f(y,x){y.getRGB(Is,Vl(s)),n.buffers.color.setClear(Is.r,Is.g,Is.b,x,a)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),l=x,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,f(o,l)},render:v,addToRenderList:m,dispose:b}}function _p(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let r=i,a=!1;function o(_,C,N,U,G){let k=!1;const B=d(U,N,C);r!==B&&(r=B,c(r.object)),k=p(_,U,N,G),k&&g(_,U,N,G),G!==null&&t.update(G,s.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,x(_,C,N,U),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return s.createVertexArray()}function c(_){return s.bindVertexArray(_)}function h(_){return s.deleteVertexArray(_)}function d(_,C,N){const U=N.wireframe===!0;let G=n[_.id];G===void 0&&(G={},n[_.id]=G);let k=G[C.id];k===void 0&&(k={},G[C.id]=k);let B=k[U];return B===void 0&&(B=u(l()),k[U]=B),B}function u(_){const C=[],N=[],U=[];for(let G=0;G<e;G++)C[G]=0,N[G]=0,U[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:N,attributeDivisors:U,object:_,attributes:{},index:null}}function p(_,C,N,U){const G=r.attributes,k=C.attributes;let B=0;const Y=N.getAttributes();for(const z in Y)if(Y[z].location>=0){const st=G[z];let pt=k[z];if(pt===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(pt=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(pt=_.instanceColor)),st===void 0||st.attribute!==pt||pt&&st.data!==pt.data)return!0;B++}return r.attributesNum!==B||r.index!==U}function g(_,C,N,U){const G={},k=C.attributes;let B=0;const Y=N.getAttributes();for(const z in Y)if(Y[z].location>=0){let st=k[z];st===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(st=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(st=_.instanceColor));const pt={};pt.attribute=st,st&&st.data&&(pt.data=st.data),G[z]=pt,B++}r.attributes=G,r.attributesNum=B,r.index=U}function v(){const _=r.newAttributes;for(let C=0,N=_.length;C<N;C++)_[C]=0}function m(_){f(_,0)}function f(_,C){const N=r.newAttributes,U=r.enabledAttributes,G=r.attributeDivisors;N[_]=1,U[_]===0&&(s.enableVertexAttribArray(_),U[_]=1),G[_]!==C&&(s.vertexAttribDivisor(_,C),G[_]=C)}function b(){const _=r.newAttributes,C=r.enabledAttributes;for(let N=0,U=C.length;N<U;N++)C[N]!==_[N]&&(s.disableVertexAttribArray(N),C[N]=0)}function y(_,C,N,U,G,k,B){B===!0?s.vertexAttribIPointer(_,C,N,G,k):s.vertexAttribPointer(_,C,N,U,G,k)}function x(_,C,N,U){v();const G=U.attributes,k=N.getAttributes(),B=C.defaultAttributeValues;for(const Y in k){const z=k[Y];if(z.location>=0){let tt=G[Y];if(tt===void 0&&(Y==="instanceMatrix"&&_.instanceMatrix&&(tt=_.instanceMatrix),Y==="instanceColor"&&_.instanceColor&&(tt=_.instanceColor)),tt!==void 0){const st=tt.normalized,pt=tt.itemSize,It=t.get(tt);if(It===void 0)continue;const Ft=It.buffer,Z=It.type,rt=It.bytesPerElement,xt=Z===s.INT||Z===s.UNSIGNED_INT||tt.gpuType===La;if(tt.isInterleavedBufferAttribute){const ht=tt.data,Dt=ht.stride,vt=tt.offset;if(ht.isInstancedInterleavedBuffer){for(let ut=0;ut<z.locationSize;ut++)f(z.location+ut,ht.meshPerAttribute);_.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let ut=0;ut<z.locationSize;ut++)m(z.location+ut);s.bindBuffer(s.ARRAY_BUFFER,Ft);for(let ut=0;ut<z.locationSize;ut++)y(z.location+ut,pt/z.locationSize,Z,st,Dt*rt,(vt+pt/z.locationSize*ut)*rt,xt)}else{if(tt.isInstancedBufferAttribute){for(let ht=0;ht<z.locationSize;ht++)f(z.location+ht,tt.meshPerAttribute);_.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let ht=0;ht<z.locationSize;ht++)m(z.location+ht);s.bindBuffer(s.ARRAY_BUFFER,Ft);for(let ht=0;ht<z.locationSize;ht++)y(z.location+ht,pt/z.locationSize,Z,st,pt*rt,pt/z.locationSize*ht*rt,xt)}}else if(B!==void 0){const st=B[Y];if(st!==void 0)switch(st.length){case 2:s.vertexAttrib2fv(z.location,st);break;case 3:s.vertexAttrib3fv(z.location,st);break;case 4:s.vertexAttrib4fv(z.location,st);break;default:s.vertexAttrib1fv(z.location,st)}}}}b()}function L(){D();for(const _ in n){const C=n[_];for(const N in C){const U=C[N];for(const G in U)h(U[G].object),delete U[G];delete C[N]}delete n[_]}}function P(_){if(n[_.id]===void 0)return;const C=n[_.id];for(const N in C){const U=C[N];for(const G in U)h(U[G].object),delete U[G];delete C[N]}delete n[_.id]}function A(_){for(const C in n){const N=n[C];if(N[_.id]===void 0)continue;const U=N[_.id];for(const G in U)h(U[G].object),delete U[G];delete N[_.id]}}function D(){S(),a=!0,r!==i&&(r=i,c(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:D,resetDefaultState:S,dispose:L,releaseStatesOfGeometry:P,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function xp(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,d){d!==0&&(s.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];e.update(p,n,1)}function l(c,h,d,u){if(d===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let g=0;for(let v=0;v<d;v++)g+=h[v]*u[v];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Mp(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(A){return!(A!==$e&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const D=A===Fi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==un&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==hn&&!D)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,P=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:L,maxSamples:P}}function yp(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new Xn,o=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const p=d.length!==0||u||n!==0||i;return i=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,p){const g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,f=s.get(d);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{const b=r?0:n,y=b*4;let x=f.clippingState||null;l.value=x,x=h(g,u,y,p);for(let L=0;L!==y;++L)x[L]=e[L];f.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,p,g){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const f=p+v*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<f)&&(m=new Float32Array(f));for(let y=0,x=p;y!==v;++y,x+=4)a.copy(d[y]).applyMatrix4(b,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Sp(s){let t=new WeakMap;function e(a,o){return o===Zr?a.mapping=Ci:o===$r&&(a.mapping=Ri),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Zr||o===$r)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Gh(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const yi=4,Go=[.125,.215,.35,.446,.526,.582],Kn=20,Ir=new Ya,Ho=new Lt;let Ur=null,Fr=0,Nr=0,Or=!1;const qn=(1+Math.sqrt(5))/2,vi=1/qn,Wo=[new R(-qn,vi,0),new R(qn,vi,0),new R(-vi,0,qn),new R(vi,0,qn),new R(0,qn,-vi),new R(0,qn,vi),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)];class Xo{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Ur=this._renderer.getRenderTarget(),Fr=this._renderer.getActiveCubeFace(),Nr=this._renderer.getActiveMipmapLevel(),Or=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ko(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ur,Fr,Nr),this._renderer.xr.enabled=Or,t.scissorTest=!1,Us(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ci||t.mapping===Ri?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ur=this._renderer.getRenderTarget(),Fr=this._renderer.getActiveCubeFace(),Nr=this._renderer.getActiveMipmapLevel(),Or=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:We,minFilter:We,generateMipmaps:!1,type:Fi,format:$e,colorSpace:Di,depthBuffer:!1},i=qo(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qo(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wp(r)),this._blurMaterial=bp(r,t,e)}return i}_compileMaterial(t){const e=new ft(this._lodPlanes[0],t);this._renderer.compile(e,Ir)}_sceneToCubeUV(t,e,n,i){const o=new He(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Ho),h.toneMapping=Sn,h.autoClear=!1;const p=new ae({name:"PMREM.Background",side:De,depthWrite:!1,depthTest:!1}),g=new ft(new Xt,p);let v=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,v=!0):(p.color.copy(Ho),v=!0);for(let f=0;f<6;f++){const b=f%3;b===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):b===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));const y=this._cubeSize;Us(i,b*y,f>2?y:0,y,y),h.setRenderTarget(i),v&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Ci||t.mapping===Ri;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ko()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yo());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new ft(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Us(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ir)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Wo[(i-r-1)%Wo.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new ft(this._lodPlanes[i],c),u=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Kn-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Kn;m>Kn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Kn}`);const f=[];let b=0;for(let A=0;A<Kn;++A){const D=A/v,S=Math.exp(-D*D/2);f.push(S),A===0?b+=S:A<m&&(b+=2*S)}for(let A=0;A<f.length;A++)f[A]=f[A]/b;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=f,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:y}=this;u.dTheta.value=g,u.mipInt.value=y-n;const x=this._sizeLods[i],L=3*x*(i>y-yi?i-y+yi:0),P=4*(this._cubeSize-x);Us(e,L,P,3*x,2*x),l.setRenderTarget(e),l.render(d,Ir)}}function wp(s){const t=[],e=[],n=[];let i=s;const r=s-yi+1+Go.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>s-yi?l=Go[a-s+yi-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,v=3,m=2,f=1,b=new Float32Array(v*g*p),y=new Float32Array(m*g*p),x=new Float32Array(f*g*p);for(let P=0;P<p;P++){const A=P%3*2/3-1,D=P>2?0:-1,S=[A,D,0,A+2/3,D,0,A+2/3,D+1,0,A,D,0,A+2/3,D+1,0,A,D+1,0];b.set(S,v*g*P),y.set(u,m*g*P);const _=[P,P,P,P,P,P];x.set(_,f*g*P)}const L=new ve;L.setAttribute("position",new fe(b,v)),L.setAttribute("uv",new fe(y,m)),L.setAttribute("faceIndex",new fe(x,f)),t.push(L),i>yi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function qo(s,t,e){const n=new Fn(s,t,e);return n.texture.mapping=tr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Us(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function bp(s,t,e){const n=new Float32Array(Kn),i=new R(0,1,0);return new Be({name:"SphericalGaussianBlur",defines:{n:Kn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ka(),fragmentShader:`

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
		`,blending:In,depthTest:!1,depthWrite:!1})}function Yo(){return new Be({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ka(),fragmentShader:`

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
		`,blending:In,depthTest:!1,depthWrite:!1})}function Ko(){return new Be({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ka(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:In,depthTest:!1,depthWrite:!1})}function Ka(){return`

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
	`}function Tp(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Zr||l===$r,h=l===Ci||l===Ri;if(c||h){let d=t.get(o);const u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Xo(s)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const p=o.image;return c&&p&&p.height>0||h&&p&&i(p)?(e===null&&(e=new Xo(s)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Ep(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&xi("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Ap(s,t,e,n){const i={},r=new WeakMap;function a(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete i[u.id];const p=r.get(u);p&&(t.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return i[u.id]===!0||(u.addEventListener("dispose",a),i[u.id]=!0,e.memory.geometries++),u}function l(d){const u=d.attributes;for(const p in u)t.update(u[p],s.ARRAY_BUFFER)}function c(d){const u=[],p=d.index,g=d.attributes.position;let v=0;if(p!==null){const b=p.array;v=p.version;for(let y=0,x=b.length;y<x;y+=3){const L=b[y+0],P=b[y+1],A=b[y+2];u.push(L,P,P,A,A,L)}}else if(g!==void 0){const b=g.array;v=g.version;for(let y=0,x=b.length/3-1;y<x;y+=3){const L=y+0,P=y+1,A=y+2;u.push(L,P,P,A,A,L)}}else return;const m=new(Il(u)?zl:kl)(u,1);m.version=v;const f=r.get(d);f&&t.remove(f),r.set(d,m)}function h(d){const u=r.get(d);if(u){const p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function Cp(s,t,e){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,p){s.drawElements(n,p,r,u*a),e.update(p,n,1)}function c(u,p,g){g!==0&&(s.drawElementsInstanced(n,p,r,u*a,g),e.update(p,n,g))}function h(u,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function d(u,p,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<u.length;f++)c(u[f]/a,p[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,u,0,v,0,g);let f=0;for(let b=0;b<g;b++)f+=p[b]*v[b];e.update(f,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Rp(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Pp(s,t,e){const n=new WeakMap,i=new ne;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let _=function(){D.dispose(),n.delete(o),o.removeEventListener("dispose",_)};var p=_;u!==void 0&&u.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],b=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let x=0;g===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let L=o.attributes.position.count*x,P=1;L>t.maxTextureSize&&(P=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);const A=new Float32Array(L*P*4*d),D=new Fl(A,L,P,d);D.type=hn,D.needsUpdate=!0;const S=x*4;for(let C=0;C<d;C++){const N=f[C],U=b[C],G=y[C],k=L*P*4*C;for(let B=0;B<N.count;B++){const Y=B*S;g===!0&&(i.fromBufferAttribute(N,B),A[k+Y+0]=i.x,A[k+Y+1]=i.y,A[k+Y+2]=i.z,A[k+Y+3]=0),v===!0&&(i.fromBufferAttribute(U,B),A[k+Y+4]=i.x,A[k+Y+5]=i.y,A[k+Y+6]=i.z,A[k+Y+7]=0),m===!0&&(i.fromBufferAttribute(G,B),A[k+Y+8]=i.x,A[k+Y+9]=i.y,A[k+Y+10]=i.z,A[k+Y+11]=G.itemSize===4?i.w:1)}}u={count:d,texture:D,size:new gt(L,P)},n.set(o,u),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function Lp(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,d=t.get(l,h);if(i.get(d)!==c&&(t.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return d}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const nc=new Ae,Zo=new Xl(1,1),ic=new Fl,sc=new Eh,rc=new Hl,$o=[],Jo=[],jo=new Float32Array(16),Qo=new Float32Array(9),tl=new Float32Array(4);function ki(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=$o[i];if(r===void 0&&(r=new Float32Array(i),$o[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function _e(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function xe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function ir(s,t){let e=Jo[t];e===void 0&&(e=new Int32Array(t),Jo[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Dp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Ip(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;s.uniform2fv(this.addr,t),xe(e,t)}}function Up(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_e(e,t))return;s.uniform3fv(this.addr,t),xe(e,t)}}function Fp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;s.uniform4fv(this.addr,t),xe(e,t)}}function Np(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),xe(e,t)}else{if(_e(e,n))return;tl.set(n),s.uniformMatrix2fv(this.addr,!1,tl),xe(e,n)}}function Op(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),xe(e,t)}else{if(_e(e,n))return;Qo.set(n),s.uniformMatrix3fv(this.addr,!1,Qo),xe(e,n)}}function Bp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),xe(e,t)}else{if(_e(e,n))return;jo.set(n),s.uniformMatrix4fv(this.addr,!1,jo),xe(e,n)}}function kp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function zp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;s.uniform2iv(this.addr,t),xe(e,t)}}function Vp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_e(e,t))return;s.uniform3iv(this.addr,t),xe(e,t)}}function Gp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;s.uniform4iv(this.addr,t),xe(e,t)}}function Hp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Wp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;s.uniform2uiv(this.addr,t),xe(e,t)}}function Xp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_e(e,t))return;s.uniform3uiv(this.addr,t),xe(e,t)}}function qp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;s.uniform4uiv(this.addr,t),xe(e,t)}}function Yp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Zo.compareFunction=Dl,r=Zo):r=nc,e.setTexture2D(t||r,i)}function Kp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||sc,i)}function Zp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||rc,i)}function $p(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||ic,i)}function Jp(s){switch(s){case 5126:return Dp;case 35664:return Ip;case 35665:return Up;case 35666:return Fp;case 35674:return Np;case 35675:return Op;case 35676:return Bp;case 5124:case 35670:return kp;case 35667:case 35671:return zp;case 35668:case 35672:return Vp;case 35669:case 35673:return Gp;case 5125:return Hp;case 36294:return Wp;case 36295:return Xp;case 36296:return qp;case 35678:case 36198:case 36298:case 36306:case 35682:return Yp;case 35679:case 36299:case 36307:return Kp;case 35680:case 36300:case 36308:case 36293:return Zp;case 36289:case 36303:case 36311:case 36292:return $p}}function jp(s,t){s.uniform1fv(this.addr,t)}function Qp(s,t){const e=ki(t,this.size,2);s.uniform2fv(this.addr,e)}function tm(s,t){const e=ki(t,this.size,3);s.uniform3fv(this.addr,e)}function em(s,t){const e=ki(t,this.size,4);s.uniform4fv(this.addr,e)}function nm(s,t){const e=ki(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function im(s,t){const e=ki(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function sm(s,t){const e=ki(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function rm(s,t){s.uniform1iv(this.addr,t)}function am(s,t){s.uniform2iv(this.addr,t)}function om(s,t){s.uniform3iv(this.addr,t)}function lm(s,t){s.uniform4iv(this.addr,t)}function cm(s,t){s.uniform1uiv(this.addr,t)}function hm(s,t){s.uniform2uiv(this.addr,t)}function um(s,t){s.uniform3uiv(this.addr,t)}function dm(s,t){s.uniform4uiv(this.addr,t)}function fm(s,t,e){const n=this.cache,i=t.length,r=ir(e,i);_e(n,r)||(s.uniform1iv(this.addr,r),xe(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||nc,r[a])}function pm(s,t,e){const n=this.cache,i=t.length,r=ir(e,i);_e(n,r)||(s.uniform1iv(this.addr,r),xe(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||sc,r[a])}function mm(s,t,e){const n=this.cache,i=t.length,r=ir(e,i);_e(n,r)||(s.uniform1iv(this.addr,r),xe(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||rc,r[a])}function gm(s,t,e){const n=this.cache,i=t.length,r=ir(e,i);_e(n,r)||(s.uniform1iv(this.addr,r),xe(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||ic,r[a])}function vm(s){switch(s){case 5126:return jp;case 35664:return Qp;case 35665:return tm;case 35666:return em;case 35674:return nm;case 35675:return im;case 35676:return sm;case 5124:case 35670:return rm;case 35667:case 35671:return am;case 35668:case 35672:return om;case 35669:case 35673:return lm;case 5125:return cm;case 36294:return hm;case 36295:return um;case 36296:return dm;case 35678:case 36198:case 36298:case 36306:case 35682:return fm;case 35679:case 36299:case 36307:return pm;case 35680:case 36300:case 36308:case 36293:return mm;case 36289:case 36303:case 36311:case 36292:return gm}}class _m{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Jp(e.type)}}class xm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=vm(e.type)}}class Mm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const Br=/(\w+)(\])?(\[|\.)?/g;function el(s,t){s.seq.push(t),s.map[t.id]=t}function ym(s,t,e){const n=s.name,i=n.length;for(Br.lastIndex=0;;){const r=Br.exec(n),a=Br.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){el(e,c===void 0?new _m(o,s,t):new xm(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new Mm(o),el(e,d)),e=d}}}class Xs{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);ym(r,a,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function nl(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Sm=37297;let wm=0;function bm(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const il=new Gt;function Tm(s){Jt._getMatrix(il,Jt.workingColorSpace,s);const t=`mat3( ${il.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(s)){case Ks:return[t,"LinearTransferOETF"];case ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function sl(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+bm(s.getShaderSource(t),a)}else return i}function Em(s,t){const e=Tm(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Am(s,t){let e;switch(t){case Bc:e="Linear";break;case kc:e="Reinhard";break;case zc:e="Cineon";break;case Ml:e="ACESFilmic";break;case Gc:e="AgX";break;case Hc:e="Neutral";break;case Vc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Fs=new R;function Cm(){Jt.getLuminanceCoefficients(Fs);const s=Fs.x.toFixed(4),t=Fs.y.toFixed(4),e=Fs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rm(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zi).join(`
`)}function Pm(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Lm(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Zi(s){return s!==""}function rl(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function al(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Dm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ca(s){return s.replace(Dm,Um)}const Im=new Map;function Um(s,t){let e=Wt[t];if(e===void 0){const n=Im.get(t);if(n!==void 0)e=Wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ca(e)}const Fm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ol(s){return s.replace(Fm,Nm)}function Nm(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function ll(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Om(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===_l?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===vc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===xn&&(t="SHADOWMAP_TYPE_VSM"),t}function Bm(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ci:case Ri:t="ENVMAP_TYPE_CUBE";break;case tr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function km(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ri:t="ENVMAP_MODE_REFRACTION";break}return t}function zm(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case xl:t="ENVMAP_BLENDING_MULTIPLY";break;case Nc:t="ENVMAP_BLENDING_MIX";break;case Oc:t="ENVMAP_BLENDING_ADD";break}return t}function Vm(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Gm(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Om(e),c=Bm(e),h=km(e),d=zm(e),u=Vm(e),p=Rm(e),g=Pm(r),v=i.createProgram();let m,f,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Zi).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Zi).join(`
`),f.length>0&&(f+=`
`)):(m=[ll(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zi).join(`
`),f=[ll(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Sn?"#define TONE_MAPPING":"",e.toneMapping!==Sn?Wt.tonemapping_pars_fragment:"",e.toneMapping!==Sn?Am("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,Em("linearToOutputTexel",e.outputColorSpace),Cm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zi).join(`
`)),a=Ca(a),a=rl(a,e),a=al(a,e),o=Ca(o),o=rl(o,e),o=al(o,e),a=ol(a),o=ol(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===oo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===oo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const y=b+m+a,x=b+f+o,L=nl(i,i.VERTEX_SHADER,y),P=nl(i,i.FRAGMENT_SHADER,x);i.attachShader(v,L),i.attachShader(v,P),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function A(C){if(s.debug.checkShaderErrors){const N=i.getProgramInfoLog(v).trim(),U=i.getShaderInfoLog(L).trim(),G=i.getShaderInfoLog(P).trim();let k=!0,B=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,L,P);else{const Y=sl(i,L,"vertex"),z=sl(i,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+Y+`
`+z)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(U===""||G==="")&&(B=!1);B&&(C.diagnostics={runnable:k,programLog:N,vertexShader:{log:U,prefix:m},fragmentShader:{log:G,prefix:f}})}i.deleteShader(L),i.deleteShader(P),D=new Xs(i,v),S=Lm(i,v)}let D;this.getUniforms=function(){return D===void 0&&A(this),D};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=i.getProgramParameter(v,Sm)),_},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=wm++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=L,this.fragmentShader=P,this}let Hm=0;class Wm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Xm(t),e.set(t,n)),n}}class Xm{constructor(t){this.id=Hm++,this.code=t,this.usedTimes=0}}function qm(s,t,e,n,i,r,a){const o=new Ol,l=new Wm,c=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures;let p=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,_,C,N,U){const G=N.fog,k=U.geometry,B=S.isMeshStandardMaterial?N.environment:null,Y=(S.isMeshStandardMaterial?e:t).get(S.envMap||B),z=Y&&Y.mapping===tr?Y.image.height:null,tt=g[S.type];S.precision!==null&&(p=i.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const st=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,pt=st!==void 0?st.length:0;let It=0;k.morphAttributes.position!==void 0&&(It=1),k.morphAttributes.normal!==void 0&&(It=2),k.morphAttributes.color!==void 0&&(It=3);let Ft,Z,rt,xt;if(tt){const te=cn[tt];Ft=te.vertexShader,Z=te.fragmentShader}else Ft=S.vertexShader,Z=S.fragmentShader,l.update(S),rt=l.getVertexShaderID(S),xt=l.getFragmentShaderID(S);const ht=s.getRenderTarget(),Dt=s.state.buffers.depth.getReversed(),vt=U.isInstancedMesh===!0,ut=U.isBatchedMesh===!0,Et=!!S.map,X=!!S.matcap,Q=!!Y,E=!!S.aoMap,q=!!S.lightMap,j=!!S.bumpMap,ct=!!S.normalMap,it=!!S.displacementMap,dt=!!S.emissiveMap,at=!!S.metalnessMap,T=!!S.roughnessMap,M=S.anisotropy>0,V=S.clearcoat>0,$=S.dispersion>0,nt=S.iridescence>0,J=S.sheen>0,wt=S.transmission>0,mt=M&&!!S.anisotropyMap,Mt=V&&!!S.clearcoatMap,Yt=V&&!!S.clearcoatNormalMap,lt=V&&!!S.clearcoatRoughnessMap,Ct=nt&&!!S.iridescenceMap,Ot=nt&&!!S.iridescenceThicknessMap,Bt=J&&!!S.sheenColorMap,Rt=J&&!!S.sheenRoughnessMap,Kt=!!S.specularMap,Ht=!!S.specularColorMap,se=!!S.specularIntensityMap,I=wt&&!!S.transmissionMap,yt=wt&&!!S.thicknessMap,K=!!S.gradientMap,et=!!S.alphaMap,Tt=S.alphaTest>0,bt=!!S.alphaHash,Vt=!!S.extensions;let ce=Sn;S.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(ce=s.toneMapping);const Se={shaderID:tt,shaderType:S.type,shaderName:S.name,vertexShader:Ft,fragmentShader:Z,defines:S.defines,customVertexShaderID:rt,customFragmentShaderID:xt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:ut,batchingColor:ut&&U._colorsTexture!==null,instancing:vt,instancingColor:vt&&U.instanceColor!==null,instancingMorph:vt&&U.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ht===null?s.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:Di,alphaToCoverage:!!S.alphaToCoverage,map:Et,matcap:X,envMap:Q,envMapMode:Q&&Y.mapping,envMapCubeUVHeight:z,aoMap:E,lightMap:q,bumpMap:j,normalMap:ct,displacementMap:u&&it,emissiveMap:dt,normalMapObjectSpace:ct&&S.normalMapType===Yc,normalMapTangentSpace:ct&&S.normalMapType===Ll,metalnessMap:at,roughnessMap:T,anisotropy:M,anisotropyMap:mt,clearcoat:V,clearcoatMap:Mt,clearcoatNormalMap:Yt,clearcoatRoughnessMap:lt,dispersion:$,iridescence:nt,iridescenceMap:Ct,iridescenceThicknessMap:Ot,sheen:J,sheenColorMap:Bt,sheenRoughnessMap:Rt,specularMap:Kt,specularColorMap:Ht,specularIntensityMap:se,transmission:wt,transmissionMap:I,thicknessMap:yt,gradientMap:K,opaque:S.transparent===!1&&S.blending===wi&&S.alphaToCoverage===!1,alphaMap:et,alphaTest:Tt,alphaHash:bt,combine:S.combine,mapUv:Et&&v(S.map.channel),aoMapUv:E&&v(S.aoMap.channel),lightMapUv:q&&v(S.lightMap.channel),bumpMapUv:j&&v(S.bumpMap.channel),normalMapUv:ct&&v(S.normalMap.channel),displacementMapUv:it&&v(S.displacementMap.channel),emissiveMapUv:dt&&v(S.emissiveMap.channel),metalnessMapUv:at&&v(S.metalnessMap.channel),roughnessMapUv:T&&v(S.roughnessMap.channel),anisotropyMapUv:mt&&v(S.anisotropyMap.channel),clearcoatMapUv:Mt&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:Yt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ot&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&v(S.sheenRoughnessMap.channel),specularMapUv:Kt&&v(S.specularMap.channel),specularColorMapUv:Ht&&v(S.specularColorMap.channel),specularIntensityMapUv:se&&v(S.specularIntensityMap.channel),transmissionMapUv:I&&v(S.transmissionMap.channel),thicknessMapUv:yt&&v(S.thicknessMap.channel),alphaMapUv:et&&v(S.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ct||M),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!k.attributes.uv&&(Et||et),fog:!!G,useFog:S.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Dt,skinning:U.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:It,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:ce,decodeVideoTexture:Et&&S.map.isVideoTexture===!0&&Jt.getTransfer(S.map.colorSpace)===ee,decodeVideoTextureEmissive:dt&&S.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(S.emissiveMap.colorSpace)===ee,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ee,flipSided:S.side===De,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Vt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&S.extensions.multiDraw===!0||ut)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Se.vertexUv1s=c.has(1),Se.vertexUv2s=c.has(2),Se.vertexUv3s=c.has(3),c.clear(),Se}function f(S){const _=[];if(S.shaderID?_.push(S.shaderID):(_.push(S.customVertexShaderID),_.push(S.customFragmentShaderID)),S.defines!==void 0)for(const C in S.defines)_.push(C),_.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(b(_,S),y(_,S),_.push(s.outputColorSpace)),_.push(S.customProgramCacheKey),_.join()}function b(S,_){S.push(_.precision),S.push(_.outputColorSpace),S.push(_.envMapMode),S.push(_.envMapCubeUVHeight),S.push(_.mapUv),S.push(_.alphaMapUv),S.push(_.lightMapUv),S.push(_.aoMapUv),S.push(_.bumpMapUv),S.push(_.normalMapUv),S.push(_.displacementMapUv),S.push(_.emissiveMapUv),S.push(_.metalnessMapUv),S.push(_.roughnessMapUv),S.push(_.anisotropyMapUv),S.push(_.clearcoatMapUv),S.push(_.clearcoatNormalMapUv),S.push(_.clearcoatRoughnessMapUv),S.push(_.iridescenceMapUv),S.push(_.iridescenceThicknessMapUv),S.push(_.sheenColorMapUv),S.push(_.sheenRoughnessMapUv),S.push(_.specularMapUv),S.push(_.specularColorMapUv),S.push(_.specularIntensityMapUv),S.push(_.transmissionMapUv),S.push(_.thicknessMapUv),S.push(_.combine),S.push(_.fogExp2),S.push(_.sizeAttenuation),S.push(_.morphTargetsCount),S.push(_.morphAttributeCount),S.push(_.numDirLights),S.push(_.numPointLights),S.push(_.numSpotLights),S.push(_.numSpotLightMaps),S.push(_.numHemiLights),S.push(_.numRectAreaLights),S.push(_.numDirLightShadows),S.push(_.numPointLightShadows),S.push(_.numSpotLightShadows),S.push(_.numSpotLightShadowsWithMaps),S.push(_.numLightProbes),S.push(_.shadowMapType),S.push(_.toneMapping),S.push(_.numClippingPlanes),S.push(_.numClipIntersection),S.push(_.depthPacking)}function y(S,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),S.push(o.mask)}function x(S){const _=g[S.type];let C;if(_){const N=cn[_];C=Bh.clone(N.uniforms)}else C=S.uniforms;return C}function L(S,_){let C;for(let N=0,U=h.length;N<U;N++){const G=h[N];if(G.cacheKey===_){C=G,++C.usedTimes;break}}return C===void 0&&(C=new Gm(s,_,S,r),h.push(C)),C}function P(S){if(--S.usedTimes===0){const _=h.indexOf(S);h[_]=h[h.length-1],h.pop(),S.destroy()}}function A(S){l.remove(S)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:x,acquireProgram:L,releaseProgram:P,releaseShaderCache:A,programs:h,dispose:D}}function Ym(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Km(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function cl(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function hl(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(d,u,p,g,v,m){let f=s[t];return f===void 0?(f={id:d.id,object:d,geometry:u,material:p,groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},s[t]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=p,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=v,f.group=m),t++,f}function o(d,u,p,g,v,m){const f=a(d,u,p,g,v,m);p.transmission>0?n.push(f):p.transparent===!0?i.push(f):e.push(f)}function l(d,u,p,g,v,m){const f=a(d,u,p,g,v,m);p.transmission>0?n.unshift(f):p.transparent===!0?i.unshift(f):e.unshift(f)}function c(d,u){e.length>1&&e.sort(d||Km),n.length>1&&n.sort(u||cl),i.length>1&&i.sort(u||cl)}function h(){for(let d=t,u=s.length;d<u;d++){const p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function Zm(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new hl,s.set(n,[a])):i>=r.length?(a=new hl,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function $m(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new Lt};break;case"SpotLight":e={position:new R,direction:new R,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new R,halfWidth:new R,halfHeight:new R};break}return s[t.id]=e,e}}}function Jm(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let jm=0;function Qm(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function t0(s){const t=new $m,e=Jm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);const i=new R,r=new ie,a=new ie;function o(c){let h=0,d=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,v=0,m=0,f=0,b=0,y=0,x=0,L=0,P=0,A=0;c.sort(Qm);for(let S=0,_=c.length;S<_;S++){const C=c[S],N=C.color,U=C.intensity,G=C.distance,k=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=N.r*U,d+=N.g*U,u+=N.b*U;else if(C.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(C.sh.coefficients[B],U);A++}else if(C.isDirectionalLight){const B=t.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const Y=C.shadow,z=e.get(C);z.shadowIntensity=Y.intensity,z.shadowBias=Y.bias,z.shadowNormalBias=Y.normalBias,z.shadowRadius=Y.radius,z.shadowMapSize=Y.mapSize,n.directionalShadow[p]=z,n.directionalShadowMap[p]=k,n.directionalShadowMatrix[p]=C.shadow.matrix,b++}n.directional[p]=B,p++}else if(C.isSpotLight){const B=t.get(C);B.position.setFromMatrixPosition(C.matrixWorld),B.color.copy(N).multiplyScalar(U),B.distance=G,B.coneCos=Math.cos(C.angle),B.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),B.decay=C.decay,n.spot[v]=B;const Y=C.shadow;if(C.map&&(n.spotLightMap[L]=C.map,L++,Y.updateMatrices(C),C.castShadow&&P++),n.spotLightMatrix[v]=Y.matrix,C.castShadow){const z=e.get(C);z.shadowIntensity=Y.intensity,z.shadowBias=Y.bias,z.shadowNormalBias=Y.normalBias,z.shadowRadius=Y.radius,z.shadowMapSize=Y.mapSize,n.spotShadow[v]=z,n.spotShadowMap[v]=k,x++}v++}else if(C.isRectAreaLight){const B=t.get(C);B.color.copy(N).multiplyScalar(U),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=B,m++}else if(C.isPointLight){const B=t.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),B.distance=C.distance,B.decay=C.decay,C.castShadow){const Y=C.shadow,z=e.get(C);z.shadowIntensity=Y.intensity,z.shadowBias=Y.bias,z.shadowNormalBias=Y.normalBias,z.shadowRadius=Y.radius,z.shadowMapSize=Y.mapSize,z.shadowCameraNear=Y.camera.near,z.shadowCameraFar=Y.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=C.shadow.matrix,y++}n.point[g]=B,g++}else if(C.isHemisphereLight){const B=t.get(C);B.skyColor.copy(C.color).multiplyScalar(U),B.groundColor.copy(C.groundColor).multiplyScalar(U),n.hemi[f]=B,f++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const D=n.hash;(D.directionalLength!==p||D.pointLength!==g||D.spotLength!==v||D.rectAreaLength!==m||D.hemiLength!==f||D.numDirectionalShadows!==b||D.numPointShadows!==y||D.numSpotShadows!==x||D.numSpotMaps!==L||D.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+L-P,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=A,D.directionalLength=p,D.pointLength=g,D.spotLength=v,D.rectAreaLength=m,D.hemiLength=f,D.numDirectionalShadows=b,D.numPointShadows=y,D.numSpotShadows=x,D.numSpotMaps=L,D.numLightProbes=A,n.version=jm++)}function l(c,h){let d=0,u=0,p=0,g=0,v=0;const m=h.matrixWorldInverse;for(let f=0,b=c.length;f<b;f++){const y=c[f];if(y.isDirectionalLight){const x=n.directional[d];x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),d++}else if(y.isSpotLight){const x=n.spot[p];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),p++}else if(y.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){const x=n.point[u];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),u++}else if(y.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function ul(s){const t=new t0(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function e0(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new ul(s),t.set(i,[o])):r>=a.length?(o=new ul(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const n0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i0=`uniform sampler2D shadow_pass;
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
}`;function s0(s,t,e){let n=new za;const i=new gt,r=new gt,a=new ne,o=new Cu({depthPacking:qc}),l=new Ru,c={},h=e.maxTextureSize,d={[Un]:De,[De]:Un,[Ee]:Ee},u=new Be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:n0,fragmentShader:i0}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const g=new ve;g.setAttribute("position",new fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ft(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_l;let f=this.type;this.render=function(P,A,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;const S=s.getRenderTarget(),_=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),N=s.state;N.setBlending(In),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const U=f!==xn&&this.type===xn,G=f===xn&&this.type!==xn;for(let k=0,B=P.length;k<B;k++){const Y=P[k],z=Y.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);const tt=z.getFrameExtents();if(i.multiply(tt),r.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/tt.x),i.x=r.x*tt.x,z.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/tt.y),i.y=r.y*tt.y,z.mapSize.y=r.y)),z.map===null||U===!0||G===!0){const pt=this.type!==xn?{minFilter:qe,magFilter:qe}:{};z.map!==null&&z.map.dispose(),z.map=new Fn(i.x,i.y,pt),z.map.texture.name=Y.name+".shadowMap",z.camera.updateProjectionMatrix()}s.setRenderTarget(z.map),s.clear();const st=z.getViewportCount();for(let pt=0;pt<st;pt++){const It=z.getViewport(pt);a.set(r.x*It.x,r.y*It.y,r.x*It.z,r.y*It.w),N.viewport(a),z.updateMatrices(Y,pt),n=z.getFrustum(),x(A,D,z.camera,Y,this.type)}z.isPointLightShadow!==!0&&this.type===xn&&b(z,D),z.needsUpdate=!1}f=this.type,m.needsUpdate=!1,s.setRenderTarget(S,_,C)};function b(P,A){const D=t.update(v);u.defines.VSM_SAMPLES!==P.blurSamples&&(u.defines.VSM_SAMPLES=P.blurSamples,p.defines.VSM_SAMPLES=P.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Fn(i.x,i.y)),u.uniforms.shadow_pass.value=P.map.texture,u.uniforms.resolution.value=P.mapSize,u.uniforms.radius.value=P.radius,s.setRenderTarget(P.mapPass),s.clear(),s.renderBufferDirect(A,null,D,u,v,null),p.uniforms.shadow_pass.value=P.mapPass.texture,p.uniforms.resolution.value=P.mapSize,p.uniforms.radius.value=P.radius,s.setRenderTarget(P.map),s.clear(),s.renderBufferDirect(A,null,D,p,v,null)}function y(P,A,D,S){let _=null;const C=D.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(C!==void 0)_=C;else if(_=D.isPointLight===!0?l:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const N=_.uuid,U=A.uuid;let G=c[N];G===void 0&&(G={},c[N]=G);let k=G[U];k===void 0&&(k=_.clone(),G[U]=k,A.addEventListener("dispose",L)),_=k}if(_.visible=A.visible,_.wireframe=A.wireframe,S===xn?_.side=A.shadowSide!==null?A.shadowSide:A.side:_.side=A.shadowSide!==null?A.shadowSide:d[A.side],_.alphaMap=A.alphaMap,_.alphaTest=A.alphaTest,_.map=A.map,_.clipShadows=A.clipShadows,_.clippingPlanes=A.clippingPlanes,_.clipIntersection=A.clipIntersection,_.displacementMap=A.displacementMap,_.displacementScale=A.displacementScale,_.displacementBias=A.displacementBias,_.wireframeLinewidth=A.wireframeLinewidth,_.linewidth=A.linewidth,D.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const N=s.properties.get(_);N.light=D}return _}function x(P,A,D,S,_){if(P.visible===!1)return;if(P.layers.test(A.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&_===xn)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,P.matrixWorld);const U=t.update(P),G=P.material;if(Array.isArray(G)){const k=U.groups;for(let B=0,Y=k.length;B<Y;B++){const z=k[B],tt=G[z.materialIndex];if(tt&&tt.visible){const st=y(P,tt,S,_);P.onBeforeShadow(s,P,A,D,U,st,z),s.renderBufferDirect(D,null,U,st,P,z),P.onAfterShadow(s,P,A,D,U,st,z)}}}else if(G.visible){const k=y(P,G,S,_);P.onBeforeShadow(s,P,A,D,U,k,null),s.renderBufferDirect(D,null,U,k,P,null),P.onAfterShadow(s,P,A,D,U,k,null)}}const N=P.children;for(let U=0,G=N.length;U<G;U++)x(N[U],A,D,S,_)}function L(P){P.target.removeEventListener("dispose",L);for(const D in c){const S=c[D],_=P.target.uuid;_ in S&&(S[_].dispose(),delete S[_])}}}const r0={[Gr]:Hr,[Wr]:Yr,[Xr]:Kr,[Ai]:qr,[Hr]:Gr,[Yr]:Wr,[Kr]:Xr,[qr]:Ai};function a0(s,t){function e(){let I=!1;const yt=new ne;let K=null;const et=new ne(0,0,0,0);return{setMask:function(Tt){K!==Tt&&!I&&(s.colorMask(Tt,Tt,Tt,Tt),K=Tt)},setLocked:function(Tt){I=Tt},setClear:function(Tt,bt,Vt,ce,Se){Se===!0&&(Tt*=ce,bt*=ce,Vt*=ce),yt.set(Tt,bt,Vt,ce),et.equals(yt)===!1&&(s.clearColor(Tt,bt,Vt,ce),et.copy(yt))},reset:function(){I=!1,K=null,et.set(-1,0,0,0)}}}function n(){let I=!1,yt=!1,K=null,et=null,Tt=null;return{setReversed:function(bt){if(yt!==bt){const Vt=t.get("EXT_clip_control");yt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT);const ce=Tt;Tt=null,this.setClear(ce)}yt=bt},getReversed:function(){return yt},setTest:function(bt){bt?ht(s.DEPTH_TEST):Dt(s.DEPTH_TEST)},setMask:function(bt){K!==bt&&!I&&(s.depthMask(bt),K=bt)},setFunc:function(bt){if(yt&&(bt=r0[bt]),et!==bt){switch(bt){case Gr:s.depthFunc(s.NEVER);break;case Hr:s.depthFunc(s.ALWAYS);break;case Wr:s.depthFunc(s.LESS);break;case Ai:s.depthFunc(s.LEQUAL);break;case Xr:s.depthFunc(s.EQUAL);break;case qr:s.depthFunc(s.GEQUAL);break;case Yr:s.depthFunc(s.GREATER);break;case Kr:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}et=bt}},setLocked:function(bt){I=bt},setClear:function(bt){Tt!==bt&&(yt&&(bt=1-bt),s.clearDepth(bt),Tt=bt)},reset:function(){I=!1,K=null,et=null,Tt=null,yt=!1}}}function i(){let I=!1,yt=null,K=null,et=null,Tt=null,bt=null,Vt=null,ce=null,Se=null;return{setTest:function(te){I||(te?ht(s.STENCIL_TEST):Dt(s.STENCIL_TEST))},setMask:function(te){yt!==te&&!I&&(s.stencilMask(te),yt=te)},setFunc:function(te,je,fn){(K!==te||et!==je||Tt!==fn)&&(s.stencilFunc(te,je,fn),K=te,et=je,Tt=fn)},setOp:function(te,je,fn){(bt!==te||Vt!==je||ce!==fn)&&(s.stencilOp(te,je,fn),bt=te,Vt=je,ce=fn)},setLocked:function(te){I=te},setClear:function(te){Se!==te&&(s.clearStencil(te),Se=te)},reset:function(){I=!1,yt=null,K=null,et=null,Tt=null,bt=null,Vt=null,ce=null,Se=null}}}const r=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,p=[],g=null,v=!1,m=null,f=null,b=null,y=null,x=null,L=null,P=null,A=new Lt(0,0,0),D=0,S=!1,_=null,C=null,N=null,U=null,G=null;const k=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,Y=0;const z=s.getParameter(s.VERSION);z.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(z)[1]),B=Y>=1):z.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),B=Y>=2);let tt=null,st={};const pt=s.getParameter(s.SCISSOR_BOX),It=s.getParameter(s.VIEWPORT),Ft=new ne().fromArray(pt),Z=new ne().fromArray(It);function rt(I,yt,K,et){const Tt=new Uint8Array(4),bt=s.createTexture();s.bindTexture(I,bt),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Vt=0;Vt<K;Vt++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(yt,0,s.RGBA,1,1,et,0,s.RGBA,s.UNSIGNED_BYTE,Tt):s.texImage2D(yt+Vt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Tt);return bt}const xt={};xt[s.TEXTURE_2D]=rt(s.TEXTURE_2D,s.TEXTURE_2D,1),xt[s.TEXTURE_CUBE_MAP]=rt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[s.TEXTURE_2D_ARRAY]=rt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),xt[s.TEXTURE_3D]=rt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ht(s.DEPTH_TEST),a.setFunc(Ai),j(!1),ct(no),ht(s.CULL_FACE),E(In);function ht(I){h[I]!==!0&&(s.enable(I),h[I]=!0)}function Dt(I){h[I]!==!1&&(s.disable(I),h[I]=!1)}function vt(I,yt){return d[I]!==yt?(s.bindFramebuffer(I,yt),d[I]=yt,I===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=yt),I===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=yt),!0):!1}function ut(I,yt){let K=p,et=!1;if(I){K=u.get(yt),K===void 0&&(K=[],u.set(yt,K));const Tt=I.textures;if(K.length!==Tt.length||K[0]!==s.COLOR_ATTACHMENT0){for(let bt=0,Vt=Tt.length;bt<Vt;bt++)K[bt]=s.COLOR_ATTACHMENT0+bt;K.length=Tt.length,et=!0}}else K[0]!==s.BACK&&(K[0]=s.BACK,et=!0);et&&s.drawBuffers(K)}function Et(I){return g!==I?(s.useProgram(I),g=I,!0):!1}const X={[Yn]:s.FUNC_ADD,[xc]:s.FUNC_SUBTRACT,[Mc]:s.FUNC_REVERSE_SUBTRACT};X[yc]=s.MIN,X[Sc]=s.MAX;const Q={[wc]:s.ZERO,[bc]:s.ONE,[Tc]:s.SRC_COLOR,[zr]:s.SRC_ALPHA,[Lc]:s.SRC_ALPHA_SATURATE,[Rc]:s.DST_COLOR,[Ac]:s.DST_ALPHA,[Ec]:s.ONE_MINUS_SRC_COLOR,[Vr]:s.ONE_MINUS_SRC_ALPHA,[Pc]:s.ONE_MINUS_DST_COLOR,[Cc]:s.ONE_MINUS_DST_ALPHA,[Dc]:s.CONSTANT_COLOR,[Ic]:s.ONE_MINUS_CONSTANT_COLOR,[Uc]:s.CONSTANT_ALPHA,[Fc]:s.ONE_MINUS_CONSTANT_ALPHA};function E(I,yt,K,et,Tt,bt,Vt,ce,Se,te){if(I===In){v===!0&&(Dt(s.BLEND),v=!1);return}if(v===!1&&(ht(s.BLEND),v=!0),I!==_c){if(I!==m||te!==S){if((f!==Yn||x!==Yn)&&(s.blendEquation(s.FUNC_ADD),f=Yn,x=Yn),te)switch(I){case wi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Xe:s.blendFunc(s.ONE,s.ONE);break;case io:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case so:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case wi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Xe:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case io:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case so:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}b=null,y=null,L=null,P=null,A.set(0,0,0),D=0,m=I,S=te}return}Tt=Tt||yt,bt=bt||K,Vt=Vt||et,(yt!==f||Tt!==x)&&(s.blendEquationSeparate(X[yt],X[Tt]),f=yt,x=Tt),(K!==b||et!==y||bt!==L||Vt!==P)&&(s.blendFuncSeparate(Q[K],Q[et],Q[bt],Q[Vt]),b=K,y=et,L=bt,P=Vt),(ce.equals(A)===!1||Se!==D)&&(s.blendColor(ce.r,ce.g,ce.b,Se),A.copy(ce),D=Se),m=I,S=!1}function q(I,yt){I.side===Ee?Dt(s.CULL_FACE):ht(s.CULL_FACE);let K=I.side===De;yt&&(K=!K),j(K),I.blending===wi&&I.transparent===!1?E(In):E(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);const et=I.stencilWrite;o.setTest(et),et&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),dt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ht(s.SAMPLE_ALPHA_TO_COVERAGE):Dt(s.SAMPLE_ALPHA_TO_COVERAGE)}function j(I){_!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),_=I)}function ct(I){I!==mc?(ht(s.CULL_FACE),I!==C&&(I===no?s.cullFace(s.BACK):I===gc?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Dt(s.CULL_FACE),C=I}function it(I){I!==N&&(B&&s.lineWidth(I),N=I)}function dt(I,yt,K){I?(ht(s.POLYGON_OFFSET_FILL),(U!==yt||G!==K)&&(s.polygonOffset(yt,K),U=yt,G=K)):Dt(s.POLYGON_OFFSET_FILL)}function at(I){I?ht(s.SCISSOR_TEST):Dt(s.SCISSOR_TEST)}function T(I){I===void 0&&(I=s.TEXTURE0+k-1),tt!==I&&(s.activeTexture(I),tt=I)}function M(I,yt,K){K===void 0&&(tt===null?K=s.TEXTURE0+k-1:K=tt);let et=st[K];et===void 0&&(et={type:void 0,texture:void 0},st[K]=et),(et.type!==I||et.texture!==yt)&&(tt!==K&&(s.activeTexture(K),tt=K),s.bindTexture(I,yt||xt[I]),et.type=I,et.texture=yt)}function V(){const I=st[tt];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function $(){try{s.compressedTexImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function nt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function J(){try{s.texSubImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function wt(){try{s.texSubImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function mt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Mt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Yt(){try{s.texStorage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function lt(){try{s.texStorage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ct(){try{s.texImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ot(){try{s.texImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Bt(I){Ft.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),Ft.copy(I))}function Rt(I){Z.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),Z.copy(I))}function Kt(I,yt){let K=c.get(yt);K===void 0&&(K=new WeakMap,c.set(yt,K));let et=K.get(I);et===void 0&&(et=s.getUniformBlockIndex(yt,I.name),K.set(I,et))}function Ht(I,yt){const et=c.get(yt).get(I);l.get(yt)!==et&&(s.uniformBlockBinding(yt,et,I.__bindingPointIndex),l.set(yt,et))}function se(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},tt=null,st={},d={},u=new WeakMap,p=[],g=null,v=!1,m=null,f=null,b=null,y=null,x=null,L=null,P=null,A=new Lt(0,0,0),D=0,S=!1,_=null,C=null,N=null,U=null,G=null,Ft.set(0,0,s.canvas.width,s.canvas.height),Z.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ht,disable:Dt,bindFramebuffer:vt,drawBuffers:ut,useProgram:Et,setBlending:E,setMaterial:q,setFlipSided:j,setCullFace:ct,setLineWidth:it,setPolygonOffset:dt,setScissorTest:at,activeTexture:T,bindTexture:M,unbindTexture:V,compressedTexImage2D:$,compressedTexImage3D:nt,texImage2D:Ct,texImage3D:Ot,updateUBOMapping:Kt,uniformBlockBinding:Ht,texStorage2D:Yt,texStorage3D:lt,texSubImage2D:J,texSubImage3D:wt,compressedTexSubImage2D:mt,compressedTexSubImage3D:Mt,scissor:Bt,viewport:Rt,reset:se}}function o0(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new gt,h=new WeakMap;let d;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,M){return p?new OffscreenCanvas(T,M):$s("canvas")}function v(T,M,V){let $=1;const nt=at(T);if((nt.width>V||nt.height>V)&&($=V/Math.max(nt.width,nt.height)),$<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const J=Math.floor($*nt.width),wt=Math.floor($*nt.height);d===void 0&&(d=g(J,wt));const mt=M?g(J,wt):d;return mt.width=J,mt.height=wt,mt.getContext("2d").drawImage(T,0,0,J,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+J+"x"+wt+")."),mt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),T;return T}function m(T){return T.generateMipmaps}function f(T){s.generateMipmap(T)}function b(T){return T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?s.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(T,M,V,$,nt=!1){if(T!==null){if(s[T]!==void 0)return s[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let J=M;if(M===s.RED&&(V===s.FLOAT&&(J=s.R32F),V===s.HALF_FLOAT&&(J=s.R16F),V===s.UNSIGNED_BYTE&&(J=s.R8)),M===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(J=s.R8UI),V===s.UNSIGNED_SHORT&&(J=s.R16UI),V===s.UNSIGNED_INT&&(J=s.R32UI),V===s.BYTE&&(J=s.R8I),V===s.SHORT&&(J=s.R16I),V===s.INT&&(J=s.R32I)),M===s.RG&&(V===s.FLOAT&&(J=s.RG32F),V===s.HALF_FLOAT&&(J=s.RG16F),V===s.UNSIGNED_BYTE&&(J=s.RG8)),M===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(J=s.RG8UI),V===s.UNSIGNED_SHORT&&(J=s.RG16UI),V===s.UNSIGNED_INT&&(J=s.RG32UI),V===s.BYTE&&(J=s.RG8I),V===s.SHORT&&(J=s.RG16I),V===s.INT&&(J=s.RG32I)),M===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(J=s.RGB8UI),V===s.UNSIGNED_SHORT&&(J=s.RGB16UI),V===s.UNSIGNED_INT&&(J=s.RGB32UI),V===s.BYTE&&(J=s.RGB8I),V===s.SHORT&&(J=s.RGB16I),V===s.INT&&(J=s.RGB32I)),M===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),V===s.UNSIGNED_INT&&(J=s.RGBA32UI),V===s.BYTE&&(J=s.RGBA8I),V===s.SHORT&&(J=s.RGBA16I),V===s.INT&&(J=s.RGBA32I)),M===s.RGB&&V===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),M===s.RGBA){const wt=nt?Ks:Jt.getTransfer($);V===s.FLOAT&&(J=s.RGBA32F),V===s.HALF_FLOAT&&(J=s.RGBA16F),V===s.UNSIGNED_BYTE&&(J=wt===ee?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function x(T,M){let V;return T?M===null||M===jn||M===Pi?V=s.DEPTH24_STENCIL8:M===hn?V=s.DEPTH32F_STENCIL8:M===ns&&(V=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===jn||M===Pi?V=s.DEPTH_COMPONENT24:M===hn?V=s.DEPTH_COMPONENT32F:M===ns&&(V=s.DEPTH_COMPONENT16),V}function L(T,M){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==qe&&T.minFilter!==We?Math.log2(Math.max(M.width,M.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?M.mipmaps.length:1}function P(T){const M=T.target;M.removeEventListener("dispose",P),D(M),M.isVideoTexture&&h.delete(M)}function A(T){const M=T.target;M.removeEventListener("dispose",A),_(M)}function D(T){const M=n.get(T);if(M.__webglInit===void 0)return;const V=T.source,$=u.get(V);if($){const nt=$[M.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&S(T),Object.keys($).length===0&&u.delete(V)}n.remove(T)}function S(T){const M=n.get(T);s.deleteTexture(M.__webglTexture);const V=T.source,$=u.get(V);delete $[M.__cacheKey],a.memory.textures--}function _(T){const M=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(M.__webglFramebuffer[$]))for(let nt=0;nt<M.__webglFramebuffer[$].length;nt++)s.deleteFramebuffer(M.__webglFramebuffer[$][nt]);else s.deleteFramebuffer(M.__webglFramebuffer[$]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[$])}else{if(Array.isArray(M.__webglFramebuffer))for(let $=0;$<M.__webglFramebuffer.length;$++)s.deleteFramebuffer(M.__webglFramebuffer[$]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let $=0;$<M.__webglColorRenderbuffer.length;$++)M.__webglColorRenderbuffer[$]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[$]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const V=T.textures;for(let $=0,nt=V.length;$<nt;$++){const J=n.get(V[$]);J.__webglTexture&&(s.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(V[$])}n.remove(T)}let C=0;function N(){C=0}function U(){const T=C;return T>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+i.maxTextures),C+=1,T}function G(T){const M=[];return M.push(T.wrapS),M.push(T.wrapT),M.push(T.wrapR||0),M.push(T.magFilter),M.push(T.minFilter),M.push(T.anisotropy),M.push(T.internalFormat),M.push(T.format),M.push(T.type),M.push(T.generateMipmaps),M.push(T.premultiplyAlpha),M.push(T.flipY),M.push(T.unpackAlignment),M.push(T.colorSpace),M.join()}function k(T,M){const V=n.get(T);if(T.isVideoTexture&&it(T),T.isRenderTargetTexture===!1&&T.version>0&&V.__version!==T.version){const $=T.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(V,T,M);return}}e.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+M)}function B(T,M){const V=n.get(T);if(T.version>0&&V.__version!==T.version){Z(V,T,M);return}e.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+M)}function Y(T,M){const V=n.get(T);if(T.version>0&&V.__version!==T.version){Z(V,T,M);return}e.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+M)}function z(T,M){const V=n.get(T);if(T.version>0&&V.__version!==T.version){rt(V,T,M);return}e.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+M)}const tt={[es]:s.REPEAT,[Zn]:s.CLAMP_TO_EDGE,[Jr]:s.MIRRORED_REPEAT},st={[qe]:s.NEAREST,[Wc]:s.NEAREST_MIPMAP_NEAREST,[cs]:s.NEAREST_MIPMAP_LINEAR,[We]:s.LINEAR,[ar]:s.LINEAR_MIPMAP_NEAREST,[Dn]:s.LINEAR_MIPMAP_LINEAR},pt={[Kc]:s.NEVER,[th]:s.ALWAYS,[Zc]:s.LESS,[Dl]:s.LEQUAL,[$c]:s.EQUAL,[Qc]:s.GEQUAL,[Jc]:s.GREATER,[jc]:s.NOTEQUAL};function It(T,M){if(M.type===hn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===We||M.magFilter===ar||M.magFilter===cs||M.magFilter===Dn||M.minFilter===We||M.minFilter===ar||M.minFilter===cs||M.minFilter===Dn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(T,s.TEXTURE_WRAP_S,tt[M.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,tt[M.wrapT]),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,tt[M.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,st[M.magFilter]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,st[M.minFilter]),M.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,pt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===qe||M.minFilter!==cs&&M.minFilter!==Dn||M.type===hn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");s.texParameterf(T,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Ft(T,M){let V=!1;T.__webglInit===void 0&&(T.__webglInit=!0,M.addEventListener("dispose",P));const $=M.source;let nt=u.get($);nt===void 0&&(nt={},u.set($,nt));const J=G(M);if(J!==T.__cacheKey){nt[J]===void 0&&(nt[J]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,V=!0),nt[J].usedTimes++;const wt=nt[T.__cacheKey];wt!==void 0&&(nt[T.__cacheKey].usedTimes--,wt.usedTimes===0&&S(M)),T.__cacheKey=J,T.__webglTexture=nt[J].texture}return V}function Z(T,M,V){let $=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&($=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&($=s.TEXTURE_3D);const nt=Ft(T,M),J=M.source;e.bindTexture($,T.__webglTexture,s.TEXTURE0+V);const wt=n.get(J);if(J.version!==wt.__version||nt===!0){e.activeTexture(s.TEXTURE0+V);const mt=Jt.getPrimaries(Jt.workingColorSpace),Mt=M.colorSpace===Ln?null:Jt.getPrimaries(M.colorSpace),Yt=M.colorSpace===Ln||mt===Mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let lt=v(M.image,!1,i.maxTextureSize);lt=dt(M,lt);const Ct=r.convert(M.format,M.colorSpace),Ot=r.convert(M.type);let Bt=y(M.internalFormat,Ct,Ot,M.colorSpace,M.isVideoTexture);It($,M);let Rt;const Kt=M.mipmaps,Ht=M.isVideoTexture!==!0,se=wt.__version===void 0||nt===!0,I=J.dataReady,yt=L(M,lt);if(M.isDepthTexture)Bt=x(M.format===Li,M.type),se&&(Ht?e.texStorage2D(s.TEXTURE_2D,1,Bt,lt.width,lt.height):e.texImage2D(s.TEXTURE_2D,0,Bt,lt.width,lt.height,0,Ct,Ot,null));else if(M.isDataTexture)if(Kt.length>0){Ht&&se&&e.texStorage2D(s.TEXTURE_2D,yt,Bt,Kt[0].width,Kt[0].height);for(let K=0,et=Kt.length;K<et;K++)Rt=Kt[K],Ht?I&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,Rt.width,Rt.height,Ct,Ot,Rt.data):e.texImage2D(s.TEXTURE_2D,K,Bt,Rt.width,Rt.height,0,Ct,Ot,Rt.data);M.generateMipmaps=!1}else Ht?(se&&e.texStorage2D(s.TEXTURE_2D,yt,Bt,lt.width,lt.height),I&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,lt.width,lt.height,Ct,Ot,lt.data)):e.texImage2D(s.TEXTURE_2D,0,Bt,lt.width,lt.height,0,Ct,Ot,lt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ht&&se&&e.texStorage3D(s.TEXTURE_2D_ARRAY,yt,Bt,Kt[0].width,Kt[0].height,lt.depth);for(let K=0,et=Kt.length;K<et;K++)if(Rt=Kt[K],M.format!==$e)if(Ct!==null)if(Ht){if(I)if(M.layerUpdates.size>0){const Tt=Vo(Rt.width,Rt.height,M.format,M.type);for(const bt of M.layerUpdates){const Vt=Rt.data.subarray(bt*Tt/Rt.data.BYTES_PER_ELEMENT,(bt+1)*Tt/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,bt,Rt.width,Rt.height,1,Ct,Vt)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,Rt.width,Rt.height,lt.depth,Ct,Rt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,K,Bt,Rt.width,Rt.height,lt.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ht?I&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,Rt.width,Rt.height,lt.depth,Ct,Ot,Rt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,K,Bt,Rt.width,Rt.height,lt.depth,0,Ct,Ot,Rt.data)}else{Ht&&se&&e.texStorage2D(s.TEXTURE_2D,yt,Bt,Kt[0].width,Kt[0].height);for(let K=0,et=Kt.length;K<et;K++)Rt=Kt[K],M.format!==$e?Ct!==null?Ht?I&&e.compressedTexSubImage2D(s.TEXTURE_2D,K,0,0,Rt.width,Rt.height,Ct,Rt.data):e.compressedTexImage2D(s.TEXTURE_2D,K,Bt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?I&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,Rt.width,Rt.height,Ct,Ot,Rt.data):e.texImage2D(s.TEXTURE_2D,K,Bt,Rt.width,Rt.height,0,Ct,Ot,Rt.data)}else if(M.isDataArrayTexture)if(Ht){if(se&&e.texStorage3D(s.TEXTURE_2D_ARRAY,yt,Bt,lt.width,lt.height,lt.depth),I)if(M.layerUpdates.size>0){const K=Vo(lt.width,lt.height,M.format,M.type);for(const et of M.layerUpdates){const Tt=lt.data.subarray(et*K/lt.data.BYTES_PER_ELEMENT,(et+1)*K/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,et,lt.width,lt.height,1,Ct,Ot,Tt)}M.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Ct,Ot,lt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Bt,lt.width,lt.height,lt.depth,0,Ct,Ot,lt.data);else if(M.isData3DTexture)Ht?(se&&e.texStorage3D(s.TEXTURE_3D,yt,Bt,lt.width,lt.height,lt.depth),I&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Ct,Ot,lt.data)):e.texImage3D(s.TEXTURE_3D,0,Bt,lt.width,lt.height,lt.depth,0,Ct,Ot,lt.data);else if(M.isFramebufferTexture){if(se)if(Ht)e.texStorage2D(s.TEXTURE_2D,yt,Bt,lt.width,lt.height);else{let K=lt.width,et=lt.height;for(let Tt=0;Tt<yt;Tt++)e.texImage2D(s.TEXTURE_2D,Tt,Bt,K,et,0,Ct,Ot,null),K>>=1,et>>=1}}else if(Kt.length>0){if(Ht&&se){const K=at(Kt[0]);e.texStorage2D(s.TEXTURE_2D,yt,Bt,K.width,K.height)}for(let K=0,et=Kt.length;K<et;K++)Rt=Kt[K],Ht?I&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,Ct,Ot,Rt):e.texImage2D(s.TEXTURE_2D,K,Bt,Ct,Ot,Rt);M.generateMipmaps=!1}else if(Ht){if(se){const K=at(lt);e.texStorage2D(s.TEXTURE_2D,yt,Bt,K.width,K.height)}I&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Ct,Ot,lt)}else e.texImage2D(s.TEXTURE_2D,0,Bt,Ct,Ot,lt);m(M)&&f($),wt.__version=J.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function rt(T,M,V){if(M.image.length!==6)return;const $=Ft(T,M),nt=M.source;e.bindTexture(s.TEXTURE_CUBE_MAP,T.__webglTexture,s.TEXTURE0+V);const J=n.get(nt);if(nt.version!==J.__version||$===!0){e.activeTexture(s.TEXTURE0+V);const wt=Jt.getPrimaries(Jt.workingColorSpace),mt=M.colorSpace===Ln?null:Jt.getPrimaries(M.colorSpace),Mt=M.colorSpace===Ln||wt===mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);const Yt=M.isCompressedTexture||M.image[0].isCompressedTexture,lt=M.image[0]&&M.image[0].isDataTexture,Ct=[];for(let et=0;et<6;et++)!Yt&&!lt?Ct[et]=v(M.image[et],!0,i.maxCubemapSize):Ct[et]=lt?M.image[et].image:M.image[et],Ct[et]=dt(M,Ct[et]);const Ot=Ct[0],Bt=r.convert(M.format,M.colorSpace),Rt=r.convert(M.type),Kt=y(M.internalFormat,Bt,Rt,M.colorSpace),Ht=M.isVideoTexture!==!0,se=J.__version===void 0||$===!0,I=nt.dataReady;let yt=L(M,Ot);It(s.TEXTURE_CUBE_MAP,M);let K;if(Yt){Ht&&se&&e.texStorage2D(s.TEXTURE_CUBE_MAP,yt,Kt,Ot.width,Ot.height);for(let et=0;et<6;et++){K=Ct[et].mipmaps;for(let Tt=0;Tt<K.length;Tt++){const bt=K[Tt];M.format!==$e?Bt!==null?Ht?I&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,Tt,0,0,bt.width,bt.height,Bt,bt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,Tt,Kt,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,Tt,0,0,bt.width,bt.height,Bt,Rt,bt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,Tt,Kt,bt.width,bt.height,0,Bt,Rt,bt.data)}}}else{if(K=M.mipmaps,Ht&&se){K.length>0&&yt++;const et=at(Ct[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,yt,Kt,et.width,et.height)}for(let et=0;et<6;et++)if(lt){Ht?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Ct[et].width,Ct[et].height,Bt,Rt,Ct[et].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Kt,Ct[et].width,Ct[et].height,0,Bt,Rt,Ct[et].data);for(let Tt=0;Tt<K.length;Tt++){const Vt=K[Tt].image[et].image;Ht?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,Tt+1,0,0,Vt.width,Vt.height,Bt,Rt,Vt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,Tt+1,Kt,Vt.width,Vt.height,0,Bt,Rt,Vt.data)}}else{Ht?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Bt,Rt,Ct[et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Kt,Bt,Rt,Ct[et]);for(let Tt=0;Tt<K.length;Tt++){const bt=K[Tt];Ht?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,Tt+1,0,0,Bt,Rt,bt.image[et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,Tt+1,Kt,Bt,Rt,bt.image[et])}}}m(M)&&f(s.TEXTURE_CUBE_MAP),J.__version=nt.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function xt(T,M,V,$,nt,J){const wt=r.convert(V.format,V.colorSpace),mt=r.convert(V.type),Mt=y(V.internalFormat,wt,mt,V.colorSpace),Yt=n.get(M),lt=n.get(V);if(lt.__renderTarget=M,!Yt.__hasExternalTextures){const Ct=Math.max(1,M.width>>J),Ot=Math.max(1,M.height>>J);nt===s.TEXTURE_3D||nt===s.TEXTURE_2D_ARRAY?e.texImage3D(nt,J,Mt,Ct,Ot,M.depth,0,wt,mt,null):e.texImage2D(nt,J,Mt,Ct,Ot,0,wt,mt,null)}e.bindFramebuffer(s.FRAMEBUFFER,T),ct(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,$,nt,lt.__webglTexture,0,j(M)):(nt===s.TEXTURE_2D||nt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,$,nt,lt.__webglTexture,J),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ht(T,M,V){if(s.bindRenderbuffer(s.RENDERBUFFER,T),M.depthBuffer){const $=M.depthTexture,nt=$&&$.isDepthTexture?$.type:null,J=x(M.stencilBuffer,nt),wt=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,mt=j(M);ct(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,mt,J,M.width,M.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,mt,J,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,J,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,wt,s.RENDERBUFFER,T)}else{const $=M.textures;for(let nt=0;nt<$.length;nt++){const J=$[nt],wt=r.convert(J.format,J.colorSpace),mt=r.convert(J.type),Mt=y(J.internalFormat,wt,mt,J.colorSpace),Yt=j(M);V&&ct(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Yt,Mt,M.width,M.height):ct(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Yt,Mt,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,Mt,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Dt(T,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,T),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(M.depthTexture);$.__renderTarget=M,(!$.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),k(M.depthTexture,0);const nt=$.__webglTexture,J=j(M);if(M.depthTexture.format===bi)ct(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,nt,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,nt,0);else if(M.depthTexture.format===Li)ct(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,nt,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function vt(T){const M=n.get(T),V=T.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==T.depthTexture){const $=T.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),$){const nt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,$.removeEventListener("dispose",nt)};$.addEventListener("dispose",nt),M.__depthDisposeCallback=nt}M.__boundDepthTexture=$}if(T.depthTexture&&!M.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Dt(M.__webglFramebuffer,T)}else if(V){M.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[$]),M.__webglDepthbuffer[$]===void 0)M.__webglDepthbuffer[$]=s.createRenderbuffer(),ht(M.__webglDepthbuffer[$],T,!1);else{const nt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=M.__webglDepthbuffer[$];s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,J)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),ht(M.__webglDepthbuffer,T,!1);else{const $=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,nt=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,nt),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,nt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ut(T,M,V){const $=n.get(T);M!==void 0&&xt($.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&vt(T)}function Et(T){const M=T.texture,V=n.get(T),$=n.get(M);T.addEventListener("dispose",A);const nt=T.textures,J=T.isWebGLCubeRenderTarget===!0,wt=nt.length>1;if(wt||($.__webglTexture===void 0&&($.__webglTexture=s.createTexture()),$.__version=M.version,a.memory.textures++),J){V.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer[mt]=[];for(let Mt=0;Mt<M.mipmaps.length;Mt++)V.__webglFramebuffer[mt][Mt]=s.createFramebuffer()}else V.__webglFramebuffer[mt]=s.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer=[];for(let mt=0;mt<M.mipmaps.length;mt++)V.__webglFramebuffer[mt]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(wt)for(let mt=0,Mt=nt.length;mt<Mt;mt++){const Yt=n.get(nt[mt]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=s.createTexture(),a.memory.textures++)}if(T.samples>0&&ct(T)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let mt=0;mt<nt.length;mt++){const Mt=nt[mt];V.__webglColorRenderbuffer[mt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[mt]);const Yt=r.convert(Mt.format,Mt.colorSpace),lt=r.convert(Mt.type),Ct=y(Mt.internalFormat,Yt,lt,Mt.colorSpace,T.isXRRenderTarget===!0),Ot=j(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ot,Ct,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.RENDERBUFFER,V.__webglColorRenderbuffer[mt])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),ht(V.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(J){e.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture),It(s.TEXTURE_CUBE_MAP,M);for(let mt=0;mt<6;mt++)if(M.mipmaps&&M.mipmaps.length>0)for(let Mt=0;Mt<M.mipmaps.length;Mt++)xt(V.__webglFramebuffer[mt][Mt],T,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Mt);else xt(V.__webglFramebuffer[mt],T,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);m(M)&&f(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let mt=0,Mt=nt.length;mt<Mt;mt++){const Yt=nt[mt],lt=n.get(Yt);e.bindTexture(s.TEXTURE_2D,lt.__webglTexture),It(s.TEXTURE_2D,Yt),xt(V.__webglFramebuffer,T,Yt,s.COLOR_ATTACHMENT0+mt,s.TEXTURE_2D,0),m(Yt)&&f(s.TEXTURE_2D)}e.unbindTexture()}else{let mt=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(mt=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(mt,$.__webglTexture),It(mt,M),M.mipmaps&&M.mipmaps.length>0)for(let Mt=0;Mt<M.mipmaps.length;Mt++)xt(V.__webglFramebuffer[Mt],T,M,s.COLOR_ATTACHMENT0,mt,Mt);else xt(V.__webglFramebuffer,T,M,s.COLOR_ATTACHMENT0,mt,0);m(M)&&f(mt),e.unbindTexture()}T.depthBuffer&&vt(T)}function X(T){const M=T.textures;for(let V=0,$=M.length;V<$;V++){const nt=M[V];if(m(nt)){const J=b(T),wt=n.get(nt).__webglTexture;e.bindTexture(J,wt),f(J),e.unbindTexture()}}}const Q=[],E=[];function q(T){if(T.samples>0){if(ct(T)===!1){const M=T.textures,V=T.width,$=T.height;let nt=s.COLOR_BUFFER_BIT;const J=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,wt=n.get(T),mt=M.length>1;if(mt)for(let Mt=0;Mt<M.length;Mt++)e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Mt=0;Mt<M.length;Mt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(nt|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(nt|=s.STENCIL_BUFFER_BIT)),mt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,wt.__webglColorRenderbuffer[Mt]);const Yt=n.get(M[Mt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Yt,0)}s.blitFramebuffer(0,0,V,$,0,0,V,$,nt,s.NEAREST),l===!0&&(Q.length=0,E.length=0,Q.push(s.COLOR_ATTACHMENT0+Mt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Q.push(J),E.push(J),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,E)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Q))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),mt)for(let Mt=0;Mt<M.length;Mt++){e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.RENDERBUFFER,wt.__webglColorRenderbuffer[Mt]);const Yt=n.get(M[Mt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.TEXTURE_2D,Yt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const M=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function j(T){return Math.min(i.maxSamples,T.samples)}function ct(T){const M=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function it(T){const M=a.render.frame;h.get(T)!==M&&(h.set(T,M),T.update())}function dt(T,M){const V=T.colorSpace,$=T.format,nt=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||V!==Di&&V!==Ln&&(Jt.getTransfer(V)===ee?($!==$e||nt!==un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),M}function at(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=N,this.setTexture2D=k,this.setTexture2DArray=B,this.setTexture3D=Y,this.setTextureCube=z,this.rebindTextures=ut,this.setupRenderTarget=Et,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=q,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=ct}function l0(s,t){function e(n,i=Ln){let r;const a=Jt.getTransfer(i);if(n===un)return s.UNSIGNED_BYTE;if(n===Da)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ia)return s.UNSIGNED_SHORT_5_5_5_1;if(n===bl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Sl)return s.BYTE;if(n===wl)return s.SHORT;if(n===ns)return s.UNSIGNED_SHORT;if(n===La)return s.INT;if(n===jn)return s.UNSIGNED_INT;if(n===hn)return s.FLOAT;if(n===Fi)return s.HALF_FLOAT;if(n===Tl)return s.ALPHA;if(n===El)return s.RGB;if(n===$e)return s.RGBA;if(n===Al)return s.LUMINANCE;if(n===Cl)return s.LUMINANCE_ALPHA;if(n===bi)return s.DEPTH_COMPONENT;if(n===Li)return s.DEPTH_STENCIL;if(n===Ua)return s.RED;if(n===Fa)return s.RED_INTEGER;if(n===Rl)return s.RG;if(n===Na)return s.RG_INTEGER;if(n===Oa)return s.RGBA_INTEGER;if(n===ks||n===zs||n===Vs||n===Gs)if(a===ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ks)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Gs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ks)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Gs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===jr||n===Qr||n===ta||n===ea)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===jr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ta)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ea)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===na||n===ia||n===sa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===na||n===ia)return a===ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sa)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ra||n===aa||n===oa||n===la||n===ca||n===ha||n===ua||n===da||n===fa||n===pa||n===ma||n===ga||n===va||n===_a)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ra)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===aa)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oa)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===la)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ca)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ha)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ua)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===da)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fa)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pa)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ma)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ga)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===va)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_a)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Hs||n===xa||n===Ma)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Hs)return a===ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ma)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pl||n===ya||n===Sa||n===wa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Hs)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ya)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Pi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const c0={type:"move"};class kr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),f=this._getHandJoint(c,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(c0)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ne;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const h0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u0=`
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

}`;class d0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Ae,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Be({vertexShader:h0,fragmentShader:u0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ft(new on(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class f0 extends Ni{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,g=null;const v=new d0,m=e.getContextAttributes();let f=null,b=null;const y=[],x=[],L=new gt;let P=null;const A=new He;A.viewport=new ne;const D=new He;D.viewport=new ne;const S=[A,D],_=new Iu;let C=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let rt=y[Z];return rt===void 0&&(rt=new kr,y[Z]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(Z){let rt=y[Z];return rt===void 0&&(rt=new kr,y[Z]=rt),rt.getGripSpace()},this.getHand=function(Z){let rt=y[Z];return rt===void 0&&(rt=new kr,y[Z]=rt),rt.getHandSpace()};function U(Z){const rt=x.indexOf(Z.inputSource);if(rt===-1)return;const xt=y[rt];xt!==void 0&&(xt.update(Z.inputSource,Z.frame,c||a),xt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function G(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",k);for(let Z=0;Z<y.length;Z++){const rt=x[Z];rt!==null&&(x[Z]=null,y[Z].disconnect(rt))}C=null,N=null,v.reset(),t.setRenderTarget(f),p=null,u=null,d=null,i=null,b=null,Ft.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(f=t.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",G),i.addEventListener("inputsourceschange",k),m.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(L),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let xt=null,ht=null,Dt=null;m.depth&&(Dt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=m.stencil?Li:bi,ht=m.stencil?Pi:jn);const vt={colorFormat:e.RGBA8,depthFormat:Dt,scaleFactor:r};d=new XRWebGLBinding(i,e),u=d.createProjectionLayer(vt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new Fn(u.textureWidth,u.textureHeight,{format:$e,type:un,depthTexture:new Xl(u.textureWidth,u.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}else{const xt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,e,xt),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new Fn(p.framebufferWidth,p.framebufferHeight,{format:$e,type:un,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Ft.setContext(i),Ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function k(Z){for(let rt=0;rt<Z.removed.length;rt++){const xt=Z.removed[rt],ht=x.indexOf(xt);ht>=0&&(x[ht]=null,y[ht].disconnect(xt))}for(let rt=0;rt<Z.added.length;rt++){const xt=Z.added[rt];let ht=x.indexOf(xt);if(ht===-1){for(let vt=0;vt<y.length;vt++)if(vt>=x.length){x.push(xt),ht=vt;break}else if(x[vt]===null){x[vt]=xt,ht=vt;break}if(ht===-1)break}const Dt=y[ht];Dt&&Dt.connect(xt)}}const B=new R,Y=new R;function z(Z,rt,xt){B.setFromMatrixPosition(rt.matrixWorld),Y.setFromMatrixPosition(xt.matrixWorld);const ht=B.distanceTo(Y),Dt=rt.projectionMatrix.elements,vt=xt.projectionMatrix.elements,ut=Dt[14]/(Dt[10]-1),Et=Dt[14]/(Dt[10]+1),X=(Dt[9]+1)/Dt[5],Q=(Dt[9]-1)/Dt[5],E=(Dt[8]-1)/Dt[0],q=(vt[8]+1)/vt[0],j=ut*E,ct=ut*q,it=ht/(-E+q),dt=it*-E;if(rt.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(dt),Z.translateZ(it),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Dt[10]===-1)Z.projectionMatrix.copy(rt.projectionMatrix),Z.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{const at=ut+it,T=Et+it,M=j-dt,V=ct+(ht-dt),$=X*Et/T*at,nt=Q*Et/T*at;Z.projectionMatrix.makePerspective(M,V,$,nt,at,T),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function tt(Z,rt){rt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(rt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let rt=Z.near,xt=Z.far;v.texture!==null&&(v.depthNear>0&&(rt=v.depthNear),v.depthFar>0&&(xt=v.depthFar)),_.near=D.near=A.near=rt,_.far=D.far=A.far=xt,(C!==_.near||N!==_.far)&&(i.updateRenderState({depthNear:_.near,depthFar:_.far}),C=_.near,N=_.far),A.layers.mask=Z.layers.mask|2,D.layers.mask=Z.layers.mask|4,_.layers.mask=A.layers.mask|D.layers.mask;const ht=Z.parent,Dt=_.cameras;tt(_,ht);for(let vt=0;vt<Dt.length;vt++)tt(Dt[vt],ht);Dt.length===2?z(_,A,D):_.projectionMatrix.copy(A.projectionMatrix),st(Z,_,ht)};function st(Z,rt,xt){xt===null?Z.matrix.copy(rt.matrixWorld):(Z.matrix.copy(xt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(rt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(rt.projectionMatrix),Z.projectionMatrixInverse.copy(rt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=is*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let pt=null;function It(Z,rt){if(h=rt.getViewerPose(c||a),g=rt,h!==null){const xt=h.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let ht=!1;xt.length!==_.cameras.length&&(_.cameras.length=0,ht=!0);for(let vt=0;vt<xt.length;vt++){const ut=xt[vt];let Et=null;if(p!==null)Et=p.getViewport(ut);else{const Q=d.getViewSubImage(u,ut);Et=Q.viewport,vt===0&&(t.setRenderTargetTextures(b,Q.colorTexture,u.ignoreDepthValues?void 0:Q.depthStencilTexture),t.setRenderTarget(b))}let X=S[vt];X===void 0&&(X=new He,X.layers.enable(vt),X.viewport=new ne,S[vt]=X),X.matrix.fromArray(ut.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(ut.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(Et.x,Et.y,Et.width,Et.height),vt===0&&(_.matrix.copy(X.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ht===!0&&_.cameras.push(X)}const Dt=i.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")){const vt=d.getDepthInformation(xt[0]);vt&&vt.isValid&&vt.texture&&v.init(t,vt,i.renderState)}}for(let xt=0;xt<y.length;xt++){const ht=x[xt],Dt=y[xt];ht!==null&&Dt!==void 0&&Dt.update(ht,rt,c||a)}pt&&pt(Z,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),g=null}const Ft=new ec;Ft.setAnimationLoop(It),this.setAnimationLoop=function(Z){pt=Z},this.dispose=function(){}}}const Wn=new Je,p0=new ie;function m0(s,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Vl(s)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function i(m,f,b,y,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,x)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),v(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,b,y):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===De&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===De&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const b=t.get(f),y=b.envMap,x=b.envMapRotation;y&&(m.envMap.value=y,Wn.copy(x),Wn.x*=-1,Wn.y*=-1,Wn.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Wn.y*=-1,Wn.z*=-1),m.envMapRotation.value.setFromMatrix4(p0.makeRotationFromEuler(Wn)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,b,y){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*b,m.scale.value=y*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,b){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===De&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){const b=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function g0(s,t,e,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,y){const x=y.program;n.uniformBlockBinding(b,x)}function c(b,y){let x=i[b.id];x===void 0&&(g(b),x=h(b),i[b.id]=x,b.addEventListener("dispose",m));const L=y.program;n.updateUBOMapping(b,L);const P=t.render.frame;r[b.id]!==P&&(u(b),r[b.id]=P)}function h(b){const y=d();b.__bindingPointIndex=y;const x=s.createBuffer(),L=b.__size,P=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,L,P),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,x),x}function d(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){const y=i[b.id],x=b.uniforms,L=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let P=0,A=x.length;P<A;P++){const D=Array.isArray(x[P])?x[P]:[x[P]];for(let S=0,_=D.length;S<_;S++){const C=D[S];if(p(C,P,S,L)===!0){const N=C.__offset,U=Array.isArray(C.value)?C.value:[C.value];let G=0;for(let k=0;k<U.length;k++){const B=U[k],Y=v(B);typeof B=="number"||typeof B=="boolean"?(C.__data[0]=B,s.bufferSubData(s.UNIFORM_BUFFER,N+G,C.__data)):B.isMatrix3?(C.__data[0]=B.elements[0],C.__data[1]=B.elements[1],C.__data[2]=B.elements[2],C.__data[3]=0,C.__data[4]=B.elements[3],C.__data[5]=B.elements[4],C.__data[6]=B.elements[5],C.__data[7]=0,C.__data[8]=B.elements[6],C.__data[9]=B.elements[7],C.__data[10]=B.elements[8],C.__data[11]=0):(B.toArray(C.__data,G),G+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(b,y,x,L){const P=b.value,A=y+"_"+x;if(L[A]===void 0)return typeof P=="number"||typeof P=="boolean"?L[A]=P:L[A]=P.clone(),!0;{const D=L[A];if(typeof P=="number"||typeof P=="boolean"){if(D!==P)return L[A]=P,!0}else if(D.equals(P)===!1)return D.copy(P),!0}return!1}function g(b){const y=b.uniforms;let x=0;const L=16;for(let A=0,D=y.length;A<D;A++){const S=Array.isArray(y[A])?y[A]:[y[A]];for(let _=0,C=S.length;_<C;_++){const N=S[_],U=Array.isArray(N.value)?N.value:[N.value];for(let G=0,k=U.length;G<k;G++){const B=U[G],Y=v(B),z=x%L,tt=z%Y.boundary,st=z+tt;x+=tt,st!==0&&L-st<Y.storage&&(x+=L-st),N.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=Y.storage}}}const P=x%L;return P>0&&(x+=L-P),b.__size=x,b.__cache={},this}function v(b){const y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),y}function m(b){const y=b.target;y.removeEventListener("dispose",m);const x=a.indexOf(y.__bindingPointIndex);a.splice(x,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function f(){for(const b in i)s.deleteBuffer(i[b]);a=[],i={},r={}}return{bind:l,update:c,dispose:f}}class v0{constructor(t={}){const{canvas:e=vh(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,f=null;const b=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ue,this.toneMapping=Sn,this.toneMappingExposure=1;const x=this;let L=!1,P=0,A=0,D=null,S=-1,_=null;const C=new ne,N=new ne;let U=null;const G=new Lt(0);let k=0,B=e.width,Y=e.height,z=1,tt=null,st=null;const pt=new ne(0,0,B,Y),It=new ne(0,0,B,Y);let Ft=!1;const Z=new za;let rt=!1,xt=!1;this.transmissionResolutionScale=1;const ht=new ie,Dt=new ie,vt=new R,ut=new ne,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let X=!1;function Q(){return D===null?z:1}let E=n;function q(w,F){return e.getContext(w,F)}try{const w={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Pa}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),E===null){const F="webgl2";if(E=q(F,w),E===null)throw q(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let j,ct,it,dt,at,T,M,V,$,nt,J,wt,mt,Mt,Yt,lt,Ct,Ot,Bt,Rt,Kt,Ht,se,I;function yt(){j=new Ep(E),j.init(),Ht=new l0(E,j),ct=new Mp(E,j,t,Ht),it=new a0(E,j),ct.reverseDepthBuffer&&u&&it.buffers.depth.setReversed(!0),dt=new Rp(E),at=new Ym,T=new o0(E,j,it,at,ct,Ht,dt),M=new Sp(x),V=new Tp(x),$=new Fu(E),se=new _p(E,$),nt=new Ap(E,$,dt,se),J=new Lp(E,nt,$,dt),Bt=new Pp(E,ct,T),lt=new yp(at),wt=new qm(x,M,V,j,ct,se,lt),mt=new m0(x,at),Mt=new Zm,Yt=new e0(j),Ot=new vp(x,M,V,it,J,p,l),Ct=new s0(x,J,ct),I=new g0(E,dt,ct,it),Rt=new xp(E,j,dt),Kt=new Cp(E,j,dt),dt.programs=wt.programs,x.capabilities=ct,x.extensions=j,x.properties=at,x.renderLists=Mt,x.shadowMap=Ct,x.state=it,x.info=dt}yt();const K=new f0(x,E);this.xr=K,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){const w=j.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=j.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(w){w!==void 0&&(z=w,this.setSize(B,Y,!1))},this.getSize=function(w){return w.set(B,Y)},this.setSize=function(w,F,H=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=w,Y=F,e.width=Math.floor(w*z),e.height=Math.floor(F*z),H===!0&&(e.style.width=w+"px",e.style.height=F+"px"),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(B*z,Y*z).floor()},this.setDrawingBufferSize=function(w,F,H){B=w,Y=F,z=H,e.width=Math.floor(w*H),e.height=Math.floor(F*H),this.setViewport(0,0,w,F)},this.getCurrentViewport=function(w){return w.copy(C)},this.getViewport=function(w){return w.copy(pt)},this.setViewport=function(w,F,H,W){w.isVector4?pt.set(w.x,w.y,w.z,w.w):pt.set(w,F,H,W),it.viewport(C.copy(pt).multiplyScalar(z).round())},this.getScissor=function(w){return w.copy(It)},this.setScissor=function(w,F,H,W){w.isVector4?It.set(w.x,w.y,w.z,w.w):It.set(w,F,H,W),it.scissor(N.copy(It).multiplyScalar(z).round())},this.getScissorTest=function(){return Ft},this.setScissorTest=function(w){it.setScissorTest(Ft=w)},this.setOpaqueSort=function(w){tt=w},this.setTransparentSort=function(w){st=w},this.getClearColor=function(w){return w.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor.apply(Ot,arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha.apply(Ot,arguments)},this.clear=function(w=!0,F=!0,H=!0){let W=0;if(w){let O=!1;if(D!==null){const ot=D.texture.format;O=ot===Oa||ot===Na||ot===Fa}if(O){const ot=D.texture.type,St=ot===un||ot===jn||ot===ns||ot===Pi||ot===Da||ot===Ia,At=Ot.getClearColor(),Pt=Ot.getClearAlpha(),kt=At.r,zt=At.g,Ut=At.b;St?(g[0]=kt,g[1]=zt,g[2]=Ut,g[3]=Pt,E.clearBufferuiv(E.COLOR,0,g)):(v[0]=kt,v[1]=zt,v[2]=Ut,v[3]=Pt,E.clearBufferiv(E.COLOR,0,v))}else W|=E.COLOR_BUFFER_BIT}F&&(W|=E.DEPTH_BUFFER_BIT),H&&(W|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Ot.dispose(),Mt.dispose(),Yt.dispose(),at.dispose(),M.dispose(),V.dispose(),J.dispose(),se.dispose(),I.dispose(),wt.dispose(),K.dispose(),K.removeEventListener("sessionstart",Za),K.removeEventListener("sessionend",$a),On.stop()};function et(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const w=dt.autoReset,F=Ct.enabled,H=Ct.autoUpdate,W=Ct.needsUpdate,O=Ct.type;yt(),dt.autoReset=w,Ct.enabled=F,Ct.autoUpdate=H,Ct.needsUpdate=W,Ct.type=O}function bt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Vt(w){const F=w.target;F.removeEventListener("dispose",Vt),ce(F)}function ce(w){Se(w),at.remove(w)}function Se(w){const F=at.get(w).programs;F!==void 0&&(F.forEach(function(H){wt.releaseProgram(H)}),w.isShaderMaterial&&wt.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,H,W,O,ot){F===null&&(F=Et);const St=O.isMesh&&O.matrixWorld.determinant()<0,At=cc(w,F,H,W,O);it.setMaterial(W,St);let Pt=H.index,kt=1;if(W.wireframe===!0){if(Pt=nt.getWireframeAttribute(H),Pt===void 0)return;kt=2}const zt=H.drawRange,Ut=H.attributes.position;let Zt=zt.start*kt,jt=(zt.start+zt.count)*kt;ot!==null&&(Zt=Math.max(Zt,ot.start*kt),jt=Math.min(jt,(ot.start+ot.count)*kt)),Pt!==null?(Zt=Math.max(Zt,0),jt=Math.min(jt,Pt.count)):Ut!=null&&(Zt=Math.max(Zt,0),jt=Math.min(jt,Ut.count));const pe=jt-Zt;if(pe<0||pe===1/0)return;se.setup(O,W,At,H,Pt);let he,$t=Rt;if(Pt!==null&&(he=$.get(Pt),$t=Kt,$t.setIndex(he)),O.isMesh)W.wireframe===!0?(it.setLineWidth(W.wireframeLinewidth*Q()),$t.setMode(E.LINES)):$t.setMode(E.TRIANGLES);else if(O.isLine){let Nt=W.linewidth;Nt===void 0&&(Nt=1),it.setLineWidth(Nt*Q()),O.isLineSegments?$t.setMode(E.LINES):O.isLineLoop?$t.setMode(E.LINE_LOOP):$t.setMode(E.LINE_STRIP)}else O.isPoints?$t.setMode(E.POINTS):O.isSprite&&$t.setMode(E.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)$t.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(j.get("WEBGL_multi_draw"))$t.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Nt=O._multiDrawStarts,ye=O._multiDrawCounts,Qt=O._multiDrawCount,Qe=Pt?$.get(Pt).bytesPerElement:1,ni=at.get(W).currentProgram.getUniforms();for(let ke=0;ke<Qt;ke++)ni.setValue(E,"_gl_DrawID",ke),$t.render(Nt[ke]/Qe,ye[ke])}else if(O.isInstancedMesh)$t.renderInstances(Zt,pe,O.count);else if(H.isInstancedBufferGeometry){const Nt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,ye=Math.min(H.instanceCount,Nt);$t.renderInstances(Zt,pe,ye)}else $t.render(Zt,pe)};function te(w,F,H){w.transparent===!0&&w.side===Ee&&w.forceSinglePass===!1?(w.side=De,w.needsUpdate=!0,ls(w,F,H),w.side=Un,w.needsUpdate=!0,ls(w,F,H),w.side=Ee):ls(w,F,H)}this.compile=function(w,F,H=null){H===null&&(H=w),f=Yt.get(H),f.init(F),y.push(f),H.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),w!==H&&w.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),f.setupLights();const W=new Set;return w.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const ot=O.material;if(ot)if(Array.isArray(ot))for(let St=0;St<ot.length;St++){const At=ot[St];te(At,H,O),W.add(At)}else te(ot,H,O),W.add(ot)}),y.pop(),f=null,W},this.compileAsync=function(w,F,H=null){const W=this.compile(w,F,H);return new Promise(O=>{function ot(){if(W.forEach(function(St){at.get(St).currentProgram.isReady()&&W.delete(St)}),W.size===0){O(w);return}setTimeout(ot,10)}j.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let je=null;function fn(w){je&&je(w)}function Za(){On.stop()}function $a(){On.start()}const On=new ec;On.setAnimationLoop(fn),typeof self<"u"&&On.setContext(self),this.setAnimationLoop=function(w){je=w,K.setAnimationLoop(w),w===null?On.stop():On.start()},K.addEventListener("sessionstart",Za),K.addEventListener("sessionend",$a),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(F),F=K.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,F,D),f=Yt.get(w,y.length),f.init(F),y.push(f),Dt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Z.setFromProjectionMatrix(Dt),xt=this.localClippingEnabled,rt=lt.init(this.clippingPlanes,xt),m=Mt.get(w,b.length),m.init(),b.push(m),K.enabled===!0&&K.isPresenting===!0){const ot=x.xr.getDepthSensingMesh();ot!==null&&sr(ot,F,-1/0,x.sortObjects)}sr(w,F,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(tt,st),X=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,X&&Ot.addToRenderList(m,w),this.info.render.frame++,rt===!0&&lt.beginShadows();const H=f.state.shadowsArray;Ct.render(H,w,F),rt===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=m.opaque,O=m.transmissive;if(f.setupLights(),F.isArrayCamera){const ot=F.cameras;if(O.length>0)for(let St=0,At=ot.length;St<At;St++){const Pt=ot[St];ja(W,O,w,Pt)}X&&Ot.render(w);for(let St=0,At=ot.length;St<At;St++){const Pt=ot[St];Ja(m,w,Pt,Pt.viewport)}}else O.length>0&&ja(W,O,w,F),X&&Ot.render(w),Ja(m,w,F);D!==null&&A===0&&(T.updateMultisampleRenderTarget(D),T.updateRenderTargetMipmap(D)),w.isScene===!0&&w.onAfterRender(x,w,F),se.resetDefaultState(),S=-1,_=null,y.pop(),y.length>0?(f=y[y.length-1],rt===!0&&lt.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function sr(w,F,H,W){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)H=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)f.pushLight(w),w.castShadow&&f.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Z.intersectsSprite(w)){W&&ut.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Dt);const St=J.update(w),At=w.material;At.visible&&m.push(w,St,At,H,ut.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Z.intersectsObject(w))){const St=J.update(w),At=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ut.copy(w.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),ut.copy(St.boundingSphere.center)),ut.applyMatrix4(w.matrixWorld).applyMatrix4(Dt)),Array.isArray(At)){const Pt=St.groups;for(let kt=0,zt=Pt.length;kt<zt;kt++){const Ut=Pt[kt],Zt=At[Ut.materialIndex];Zt&&Zt.visible&&m.push(w,St,Zt,H,ut.z,Ut)}}else At.visible&&m.push(w,St,At,H,ut.z,null)}}const ot=w.children;for(let St=0,At=ot.length;St<At;St++)sr(ot[St],F,H,W)}function Ja(w,F,H,W){const O=w.opaque,ot=w.transmissive,St=w.transparent;f.setupLightsView(H),rt===!0&&lt.setGlobalState(x.clippingPlanes,H),W&&it.viewport(C.copy(W)),O.length>0&&os(O,F,H),ot.length>0&&os(ot,F,H),St.length>0&&os(St,F,H),it.buffers.depth.setTest(!0),it.buffers.depth.setMask(!0),it.buffers.color.setMask(!0),it.setPolygonOffset(!1)}function ja(w,F,H,W){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[W.id]===void 0&&(f.state.transmissionRenderTarget[W.id]=new Fn(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float")?Fi:un,minFilter:Dn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));const ot=f.state.transmissionRenderTarget[W.id],St=W.viewport||C;ot.setSize(St.z*x.transmissionResolutionScale,St.w*x.transmissionResolutionScale);const At=x.getRenderTarget();x.setRenderTarget(ot),x.getClearColor(G),k=x.getClearAlpha(),k<1&&x.setClearColor(16777215,.5),x.clear(),X&&Ot.render(H);const Pt=x.toneMapping;x.toneMapping=Sn;const kt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),f.setupLightsView(W),rt===!0&&lt.setGlobalState(x.clippingPlanes,W),os(w,H,W),T.updateMultisampleRenderTarget(ot),T.updateRenderTargetMipmap(ot),j.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let Ut=0,Zt=F.length;Ut<Zt;Ut++){const jt=F[Ut],pe=jt.object,he=jt.geometry,$t=jt.material,Nt=jt.group;if($t.side===Ee&&pe.layers.test(W.layers)){const ye=$t.side;$t.side=De,$t.needsUpdate=!0,Qa(pe,H,W,he,$t,Nt),$t.side=ye,$t.needsUpdate=!0,zt=!0}}zt===!0&&(T.updateMultisampleRenderTarget(ot),T.updateRenderTargetMipmap(ot))}x.setRenderTarget(At),x.setClearColor(G,k),kt!==void 0&&(W.viewport=kt),x.toneMapping=Pt}function os(w,F,H){const W=F.isScene===!0?F.overrideMaterial:null;for(let O=0,ot=w.length;O<ot;O++){const St=w[O],At=St.object,Pt=St.geometry,kt=W===null?St.material:W,zt=St.group;At.layers.test(H.layers)&&Qa(At,F,H,Pt,kt,zt)}}function Qa(w,F,H,W,O,ot){w.onBeforeRender(x,F,H,W,O,ot),w.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),O.onBeforeRender(x,F,H,W,w,ot),O.transparent===!0&&O.side===Ee&&O.forceSinglePass===!1?(O.side=De,O.needsUpdate=!0,x.renderBufferDirect(H,F,W,O,w,ot),O.side=Un,O.needsUpdate=!0,x.renderBufferDirect(H,F,W,O,w,ot),O.side=Ee):x.renderBufferDirect(H,F,W,O,w,ot),w.onAfterRender(x,F,H,W,O,ot)}function ls(w,F,H){F.isScene!==!0&&(F=Et);const W=at.get(w),O=f.state.lights,ot=f.state.shadowsArray,St=O.state.version,At=wt.getParameters(w,O.state,ot,F,H),Pt=wt.getProgramCacheKey(At);let kt=W.programs;W.environment=w.isMeshStandardMaterial?F.environment:null,W.fog=F.fog,W.envMap=(w.isMeshStandardMaterial?V:M).get(w.envMap||W.environment),W.envMapRotation=W.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,kt===void 0&&(w.addEventListener("dispose",Vt),kt=new Map,W.programs=kt);let zt=kt.get(Pt);if(zt!==void 0){if(W.currentProgram===zt&&W.lightsStateVersion===St)return eo(w,At),zt}else At.uniforms=wt.getUniforms(w),w.onBeforeCompile(At,x),zt=wt.acquireProgram(At,Pt),kt.set(Pt,zt),W.uniforms=At.uniforms;const Ut=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ut.clippingPlanes=lt.uniform),eo(w,At),W.needsLights=uc(w),W.lightsStateVersion=St,W.needsLights&&(Ut.ambientLightColor.value=O.state.ambient,Ut.lightProbe.value=O.state.probe,Ut.directionalLights.value=O.state.directional,Ut.directionalLightShadows.value=O.state.directionalShadow,Ut.spotLights.value=O.state.spot,Ut.spotLightShadows.value=O.state.spotShadow,Ut.rectAreaLights.value=O.state.rectArea,Ut.ltc_1.value=O.state.rectAreaLTC1,Ut.ltc_2.value=O.state.rectAreaLTC2,Ut.pointLights.value=O.state.point,Ut.pointLightShadows.value=O.state.pointShadow,Ut.hemisphereLights.value=O.state.hemi,Ut.directionalShadowMap.value=O.state.directionalShadowMap,Ut.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ut.spotShadowMap.value=O.state.spotShadowMap,Ut.spotLightMatrix.value=O.state.spotLightMatrix,Ut.spotLightMap.value=O.state.spotLightMap,Ut.pointShadowMap.value=O.state.pointShadowMap,Ut.pointShadowMatrix.value=O.state.pointShadowMatrix),W.currentProgram=zt,W.uniformsList=null,zt}function to(w){if(w.uniformsList===null){const F=w.currentProgram.getUniforms();w.uniformsList=Xs.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function eo(w,F){const H=at.get(w);H.outputColorSpace=F.outputColorSpace,H.batching=F.batching,H.batchingColor=F.batchingColor,H.instancing=F.instancing,H.instancingColor=F.instancingColor,H.instancingMorph=F.instancingMorph,H.skinning=F.skinning,H.morphTargets=F.morphTargets,H.morphNormals=F.morphNormals,H.morphColors=F.morphColors,H.morphTargetsCount=F.morphTargetsCount,H.numClippingPlanes=F.numClippingPlanes,H.numIntersection=F.numClipIntersection,H.vertexAlphas=F.vertexAlphas,H.vertexTangents=F.vertexTangents,H.toneMapping=F.toneMapping}function cc(w,F,H,W,O){F.isScene!==!0&&(F=Et),T.resetTextureUnits();const ot=F.fog,St=W.isMeshStandardMaterial?F.environment:null,At=D===null?x.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Di,Pt=(W.isMeshStandardMaterial?V:M).get(W.envMap||St),kt=W.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,zt=!!H.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ut=!!H.morphAttributes.position,Zt=!!H.morphAttributes.normal,jt=!!H.morphAttributes.color;let pe=Sn;W.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(pe=x.toneMapping);const he=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,$t=he!==void 0?he.length:0,Nt=at.get(W),ye=f.state.lights;if(rt===!0&&(xt===!0||w!==_)){const Ce=w===_&&W.id===S;lt.setState(W,w,Ce)}let Qt=!1;W.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==ye.state.version||Nt.outputColorSpace!==At||O.isBatchedMesh&&Nt.batching===!1||!O.isBatchedMesh&&Nt.batching===!0||O.isBatchedMesh&&Nt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Nt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Nt.instancing===!1||!O.isInstancedMesh&&Nt.instancing===!0||O.isSkinnedMesh&&Nt.skinning===!1||!O.isSkinnedMesh&&Nt.skinning===!0||O.isInstancedMesh&&Nt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Nt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Nt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Nt.instancingMorph===!1&&O.morphTexture!==null||Nt.envMap!==Pt||W.fog===!0&&Nt.fog!==ot||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==lt.numPlanes||Nt.numIntersection!==lt.numIntersection)||Nt.vertexAlphas!==kt||Nt.vertexTangents!==zt||Nt.morphTargets!==Ut||Nt.morphNormals!==Zt||Nt.morphColors!==jt||Nt.toneMapping!==pe||Nt.morphTargetsCount!==$t)&&(Qt=!0):(Qt=!0,Nt.__version=W.version);let Qe=Nt.currentProgram;Qt===!0&&(Qe=ls(W,F,O));let ni=!1,ke=!1,zi=!1;const re=Qe.getUniforms(),Ye=Nt.uniforms;if(it.useProgram(Qe.program)&&(ni=!0,ke=!0,zi=!0),W.id!==S&&(S=W.id,ke=!0),ni||_!==w){it.buffers.depth.getReversed()?(ht.copy(w.projectionMatrix),xh(ht),Mh(ht),re.setValue(E,"projectionMatrix",ht)):re.setValue(E,"projectionMatrix",w.projectionMatrix),re.setValue(E,"viewMatrix",w.matrixWorldInverse);const Ie=re.map.cameraPosition;Ie!==void 0&&Ie.setValue(E,vt.setFromMatrixPosition(w.matrixWorld)),ct.logarithmicDepthBuffer&&re.setValue(E,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&re.setValue(E,"isOrthographic",w.isOrthographicCamera===!0),_!==w&&(_=w,ke=!0,zi=!0)}if(O.isSkinnedMesh){re.setOptional(E,O,"bindMatrix"),re.setOptional(E,O,"bindMatrixInverse");const Ce=O.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),re.setValue(E,"boneTexture",Ce.boneTexture,T))}O.isBatchedMesh&&(re.setOptional(E,O,"batchingTexture"),re.setValue(E,"batchingTexture",O._matricesTexture,T),re.setOptional(E,O,"batchingIdTexture"),re.setValue(E,"batchingIdTexture",O._indirectTexture,T),re.setOptional(E,O,"batchingColorTexture"),O._colorsTexture!==null&&re.setValue(E,"batchingColorTexture",O._colorsTexture,T));const Ke=H.morphAttributes;if((Ke.position!==void 0||Ke.normal!==void 0||Ke.color!==void 0)&&Bt.update(O,H,Qe),(ke||Nt.receiveShadow!==O.receiveShadow)&&(Nt.receiveShadow=O.receiveShadow,re.setValue(E,"receiveShadow",O.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Ye.envMap.value=Pt,Ye.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&F.environment!==null&&(Ye.envMapIntensity.value=F.environmentIntensity),ke&&(re.setValue(E,"toneMappingExposure",x.toneMappingExposure),Nt.needsLights&&hc(Ye,zi),ot&&W.fog===!0&&mt.refreshFogUniforms(Ye,ot),mt.refreshMaterialUniforms(Ye,W,z,Y,f.state.transmissionRenderTarget[w.id]),Xs.upload(E,to(Nt),Ye,T)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Xs.upload(E,to(Nt),Ye,T),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&re.setValue(E,"center",O.center),re.setValue(E,"modelViewMatrix",O.modelViewMatrix),re.setValue(E,"normalMatrix",O.normalMatrix),re.setValue(E,"modelMatrix",O.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const Ce=W.uniformsGroups;for(let Ie=0,rr=Ce.length;Ie<rr;Ie++){const Bn=Ce[Ie];I.update(Bn,Qe),I.bind(Bn,Qe)}}return Qe}function hc(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function uc(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(w,F,H){at.get(w.texture).__webglTexture=F,at.get(w.depthTexture).__webglTexture=H;const W=at.get(w);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=H===void 0,W.__autoAllocateDepthBuffer||j.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,F){const H=at.get(w);H.__webglFramebuffer=F,H.__useDefaultFramebuffer=F===void 0};const dc=E.createFramebuffer();this.setRenderTarget=function(w,F=0,H=0){D=w,P=F,A=H;let W=!0,O=null,ot=!1,St=!1;if(w){const Pt=at.get(w);if(Pt.__useDefaultFramebuffer!==void 0)it.bindFramebuffer(E.FRAMEBUFFER,null),W=!1;else if(Pt.__webglFramebuffer===void 0)T.setupRenderTarget(w);else if(Pt.__hasExternalTextures)T.rebindTextures(w,at.get(w.texture).__webglTexture,at.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ut=w.depthTexture;if(Pt.__boundDepthTexture!==Ut){if(Ut!==null&&at.has(Ut)&&(w.width!==Ut.image.width||w.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(w)}}const kt=w.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(St=!0);const zt=at.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(zt[F])?O=zt[F][H]:O=zt[F],ot=!0):w.samples>0&&T.useMultisampledRTT(w)===!1?O=at.get(w).__webglMultisampledFramebuffer:Array.isArray(zt)?O=zt[H]:O=zt,C.copy(w.viewport),N.copy(w.scissor),U=w.scissorTest}else C.copy(pt).multiplyScalar(z).floor(),N.copy(It).multiplyScalar(z).floor(),U=Ft;if(H!==0&&(O=dc),it.bindFramebuffer(E.FRAMEBUFFER,O)&&W&&it.drawBuffers(w,O),it.viewport(C),it.scissor(N),it.setScissorTest(U),ot){const Pt=at.get(w.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+F,Pt.__webglTexture,H)}else if(St){const Pt=at.get(w.texture),kt=F;E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,Pt.__webglTexture,H,kt)}else if(w!==null&&H!==0){const Pt=at.get(w.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Pt.__webglTexture,H)}S=-1},this.readRenderTargetPixels=function(w,F,H,W,O,ot,St){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=at.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&St!==void 0&&(At=At[St]),At){it.bindFramebuffer(E.FRAMEBUFFER,At);try{const Pt=w.texture,kt=Pt.format,zt=Pt.type;if(!ct.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ct.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-W&&H>=0&&H<=w.height-O&&E.readPixels(F,H,W,O,Ht.convert(kt),Ht.convert(zt),ot)}finally{const Pt=D!==null?at.get(D).__webglFramebuffer:null;it.bindFramebuffer(E.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(w,F,H,W,O,ot,St){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=at.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&St!==void 0&&(At=At[St]),At){const Pt=w.texture,kt=Pt.format,zt=Pt.type;if(!ct.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ct.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=w.width-W&&H>=0&&H<=w.height-O){it.bindFramebuffer(E.FRAMEBUFFER,At);const Ut=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,Ut),E.bufferData(E.PIXEL_PACK_BUFFER,ot.byteLength,E.STREAM_READ),E.readPixels(F,H,W,O,Ht.convert(kt),Ht.convert(zt),0);const Zt=D!==null?at.get(D).__webglFramebuffer:null;it.bindFramebuffer(E.FRAMEBUFFER,Zt);const jt=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await _h(E,jt,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,Ut),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,ot),E.deleteBuffer(Ut),E.deleteSync(jt),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,F=null,H=0){w.isTexture!==!0&&(xi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,w=arguments[1]);const W=Math.pow(2,-H),O=Math.floor(w.image.width*W),ot=Math.floor(w.image.height*W),St=F!==null?F.x:0,At=F!==null?F.y:0;T.setTexture2D(w,0),E.copyTexSubImage2D(E.TEXTURE_2D,H,0,0,St,At,O,ot),it.unbindTexture()};const fc=E.createFramebuffer(),pc=E.createFramebuffer();this.copyTextureToTexture=function(w,F,H=null,W=null,O=0,ot=null){w.isTexture!==!0&&(xi("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,w=arguments[1],F=arguments[2],ot=arguments[3]||0,H=null),ot===null&&(O!==0?(xi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ot=O,O=0):ot=0);let St,At,Pt,kt,zt,Ut,Zt,jt,pe;const he=w.isCompressedTexture?w.mipmaps[ot]:w.image;if(H!==null)St=H.max.x-H.min.x,At=H.max.y-H.min.y,Pt=H.isBox3?H.max.z-H.min.z:1,kt=H.min.x,zt=H.min.y,Ut=H.isBox3?H.min.z:0;else{const Ke=Math.pow(2,-O);St=Math.floor(he.width*Ke),At=Math.floor(he.height*Ke),w.isDataArrayTexture?Pt=he.depth:w.isData3DTexture?Pt=Math.floor(he.depth*Ke):Pt=1,kt=0,zt=0,Ut=0}W!==null?(Zt=W.x,jt=W.y,pe=W.z):(Zt=0,jt=0,pe=0);const $t=Ht.convert(F.format),Nt=Ht.convert(F.type);let ye;F.isData3DTexture?(T.setTexture3D(F,0),ye=E.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(T.setTexture2DArray(F,0),ye=E.TEXTURE_2D_ARRAY):(T.setTexture2D(F,0),ye=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,F.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,F.unpackAlignment);const Qt=E.getParameter(E.UNPACK_ROW_LENGTH),Qe=E.getParameter(E.UNPACK_IMAGE_HEIGHT),ni=E.getParameter(E.UNPACK_SKIP_PIXELS),ke=E.getParameter(E.UNPACK_SKIP_ROWS),zi=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,he.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,he.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,kt),E.pixelStorei(E.UNPACK_SKIP_ROWS,zt),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Ut);const re=w.isDataArrayTexture||w.isData3DTexture,Ye=F.isDataArrayTexture||F.isData3DTexture;if(w.isDepthTexture){const Ke=at.get(w),Ce=at.get(F),Ie=at.get(Ke.__renderTarget),rr=at.get(Ce.__renderTarget);it.bindFramebuffer(E.READ_FRAMEBUFFER,Ie.__webglFramebuffer),it.bindFramebuffer(E.DRAW_FRAMEBUFFER,rr.__webglFramebuffer);for(let Bn=0;Bn<Pt;Bn++)re&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,at.get(w).__webglTexture,O,Ut+Bn),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,at.get(F).__webglTexture,ot,pe+Bn)),E.blitFramebuffer(kt,zt,St,At,Zt,jt,St,At,E.DEPTH_BUFFER_BIT,E.NEAREST);it.bindFramebuffer(E.READ_FRAMEBUFFER,null),it.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(O!==0||w.isRenderTargetTexture||at.has(w)){const Ke=at.get(w),Ce=at.get(F);it.bindFramebuffer(E.READ_FRAMEBUFFER,fc),it.bindFramebuffer(E.DRAW_FRAMEBUFFER,pc);for(let Ie=0;Ie<Pt;Ie++)re?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Ke.__webglTexture,O,Ut+Ie):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Ke.__webglTexture,O),Ye?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Ce.__webglTexture,ot,pe+Ie):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Ce.__webglTexture,ot),O!==0?E.blitFramebuffer(kt,zt,St,At,Zt,jt,St,At,E.COLOR_BUFFER_BIT,E.NEAREST):Ye?E.copyTexSubImage3D(ye,ot,Zt,jt,pe+Ie,kt,zt,St,At):E.copyTexSubImage2D(ye,ot,Zt,jt,kt,zt,St,At);it.bindFramebuffer(E.READ_FRAMEBUFFER,null),it.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else Ye?w.isDataTexture||w.isData3DTexture?E.texSubImage3D(ye,ot,Zt,jt,pe,St,At,Pt,$t,Nt,he.data):F.isCompressedArrayTexture?E.compressedTexSubImage3D(ye,ot,Zt,jt,pe,St,At,Pt,$t,he.data):E.texSubImage3D(ye,ot,Zt,jt,pe,St,At,Pt,$t,Nt,he):w.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,ot,Zt,jt,St,At,$t,Nt,he.data):w.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,ot,Zt,jt,he.width,he.height,$t,he.data):E.texSubImage2D(E.TEXTURE_2D,ot,Zt,jt,St,At,$t,Nt,he);E.pixelStorei(E.UNPACK_ROW_LENGTH,Qt),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Qe),E.pixelStorei(E.UNPACK_SKIP_PIXELS,ni),E.pixelStorei(E.UNPACK_SKIP_ROWS,ke),E.pixelStorei(E.UNPACK_SKIP_IMAGES,zi),ot===0&&F.generateMipmaps&&E.generateMipmap(ye),it.unbindTexture()},this.copyTextureToTexture3D=function(w,F,H=null,W=null,O=0){return w.isTexture!==!0&&(xi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,W=arguments[1]||null,w=arguments[2],F=arguments[3],O=arguments[4]||0),xi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,F,H,W,O)},this.initRenderTarget=function(w){at.get(w).__webglFramebuffer===void 0&&T.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?T.setTextureCube(w,0):w.isData3DTexture?T.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?T.setTexture2DArray(w,0):T.setTexture2D(w,0),it.unbindTexture()},this.resetState=function(){P=0,A=0,D=null,it.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}}class _0{ctx=null;masterGain=null;noiseBuffer=null;engineNoiseGain=null;engineNoiseFilter=null;engineOsc=null;engineSubOsc=null;engineOscGain=null;engineOscFilter=null;lockOsc=null;lockGain=null;lockLfoTimer=0;abCrackleGain=null;abCrackleFilter=null;rwrTimer=0;rwrStep=0;gpwsTimer=0;gpwsStep=0;windGain=null;windFilter=null;unlocked=!1;muted=!1;unlock(){if(this.unlocked){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume();return}try{const t=window.AudioContext||window.webkitAudioContext;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.muted?0:.36,this.masterGain.connect(this.ctx.destination);const e=this.ctx.sampleRate*2;this.noiseBuffer=this.ctx.createBuffer(1,e,this.ctx.sampleRate);const n=this.noiseBuffer.getChannelData(0);let i=0;for(let c=0;c<e;c++){const h=Math.random()*2-1;n[c]=(i+.08*h)/1.08,i=n[c]}this.engineOscFilter=this.ctx.createBiquadFilter(),this.engineOscFilter.type="bandpass",this.engineOscFilter.frequency.value=240,this.engineOscFilter.Q.value=1.8,this.engineOscGain=this.ctx.createGain(),this.engineOscGain.gain.value=0,this.engineOsc=this.ctx.createOscillator(),this.engineOsc.type="sawtooth",this.engineOsc.frequency.value=95,this.engineSubOsc=this.ctx.createOscillator(),this.engineSubOsc.type="triangle",this.engineSubOsc.frequency.value=47.5,this.engineOsc.connect(this.engineOscFilter),this.engineSubOsc.connect(this.engineOscFilter),this.engineOscFilter.connect(this.engineOscGain),this.engineOscGain.connect(this.masterGain),this.engineOsc.start(),this.engineSubOsc.start();const r=this.ctx.createBufferSource();r.buffer=this.noiseBuffer,r.loop=!0,this.engineNoiseFilter=this.ctx.createBiquadFilter(),this.engineNoiseFilter.type="lowpass",this.engineNoiseFilter.frequency.value=220,this.engineNoiseFilter.Q.value=.85,this.engineNoiseGain=this.ctx.createGain(),this.engineNoiseGain.gain.value=0,r.connect(this.engineNoiseFilter),this.engineNoiseFilter.connect(this.engineNoiseGain),this.engineNoiseGain.connect(this.masterGain),r.start();const a=this.ctx.createBufferSource();a.buffer=this.noiseBuffer,a.loop=!0,this.abCrackleFilter=this.ctx.createBiquadFilter(),this.abCrackleFilter.type="bandpass",this.abCrackleFilter.frequency.value=1150,this.abCrackleFilter.Q.value=.7,this.abCrackleGain=this.ctx.createGain(),this.abCrackleGain.gain.value=0,a.connect(this.abCrackleFilter),this.abCrackleFilter.connect(this.abCrackleGain),this.abCrackleGain.connect(this.masterGain),a.start();const o=this.ctx.createBufferSource();o.buffer=this.noiseBuffer,o.loop=!0,this.windFilter=this.ctx.createBiquadFilter(),this.windFilter.type="bandpass",this.windFilter.frequency.value=540,this.windFilter.Q.value=1.1,this.windGain=this.ctx.createGain(),this.windGain.gain.value=0,o.connect(this.windFilter),this.windFilter.connect(this.windGain),this.windGain.connect(this.masterGain),o.start(),this.lockOsc=this.ctx.createOscillator(),this.lockOsc.type="sawtooth",this.lockOsc.frequency.value=190;const l=this.ctx.createBiquadFilter();l.type="lowpass",l.frequency.value=1800,this.lockGain=this.ctx.createGain(),this.lockGain.gain.value=0,this.lockOsc.connect(l),l.connect(this.lockGain),this.lockGain.connect(this.masterGain),this.lockOsc.start(),this.unlocked=!0}catch{}}setMuted(t){this.muted=t,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(t?0:.36,this.ctx.currentTime,.04)}toggleMute(){return this.setMuted(!this.muted),this.muted}isMuted(){return this.muted}update(t,e,n,i,r,a,o,l=!1,c=.2){if(!this.unlocked||!this.ctx||!this.engineOsc||!this.engineSubOsc||!this.engineOscGain||!this.engineOscFilter||!this.engineNoiseGain||!this.engineNoiseFilter||!this.abCrackleGain||!this.abCrackleFilter||!this.windGain||!this.windFilter||!this.lockOsc||!this.lockGain)return;const h=this.ctx.currentTime,d=Math.max(0,Math.min(1,e)),u=Math.max(0,Math.min(1,n)),p=r?.68:1,g=82+u*112+d*72+(i?36:0);this.engineOsc.frequency.setTargetAtTime(g,h,.07),this.engineSubOsc.frequency.setTargetAtTime(g*.5,h,.07),this.engineOscFilter.frequency.setTargetAtTime((220+u*290+d*190)*(r?.72:1),h,.08),this.engineOscGain.gain.setTargetAtTime((.08+u*.1+d*.06)*p,h,.08);const v=i?860:185+u*170+d*140,m=(i?1.12:.14+u*.22+d*.14)*p;this.engineNoiseFilter.frequency.setTargetAtTime(v*(r?.72:1),h,.09),this.engineNoiseGain.gain.setTargetAtTime(m,h,.09);const f=i?.26+Math.random()*.18:0;this.abCrackleGain.gain.setTargetAtTime(f*p,h,.04),this.abCrackleFilter.frequency.setTargetAtTime(880+Math.random()*720,h,.04);const b=Math.max(.58,1-c*.35);if(this.windFilter.frequency.setTargetAtTime(380+d*1120,h,.09),this.windGain.gain.setTargetAtTime((.03+d*.34)*b*(r?.4:1),h,.09),a==="locking"){this.lockLfoTimer+=t*12.5;const y=.5+.5*Math.sin(this.lockLfoTimer*Math.PI*2);this.lockOsc.type="sawtooth",this.lockOsc.frequency.setTargetAtTime(165+y*62,h,.02),this.lockGain.gain.setTargetAtTime(.06+y*.1,h,.02)}else a==="locked"?(this.lockOsc.type="triangle",this.lockOsc.frequency.setTargetAtTime(1480,h,.015),this.lockGain.gain.setTargetAtTime(.16,h,.02)):(this.lockLfoTimer=0,this.lockGain.gain.setTargetAtTime(0,h,.04));o?(this.rwrTimer-=t,this.rwrTimer<=0&&(this.rwrStep===0?(this.playTone(960,.065,.2,"square"),this.playTone(480,.065,.08,"sawtooth"),this.rwrTimer=.095,this.rwrStep=1):this.rwrStep===1?(this.playTone(1180,.065,.22,"square"),this.rwrTimer=.26,this.rwrStep=2):(this.playTone(540,.11,.12,"sawtooth"),this.rwrTimer=.22,this.rwrStep=0))):(this.rwrTimer=0,this.rwrStep=0),l&&!o?(this.gpwsTimer-=t,this.gpwsTimer<=0&&(this.gpwsStep===0?(this.playSweepTone(580,960,.14,.18,"sawtooth"),this.gpwsTimer=.18,this.gpwsStep=1):(this.playSweepTone(640,1080,.15,.2,"sawtooth"),this.gpwsTimer=.56,this.gpwsStep=0))):(this.gpwsTimer=0,this.gpwsStep=0)}playSweepTone(t,e,n,i,r){if(!this.ctx||!this.masterGain||this.muted)return;const a=this.ctx.currentTime,o=this.ctx.createOscillator(),l=this.ctx.createGain();o.type=r,o.frequency.setValueAtTime(t,a),o.frequency.exponentialRampToValueAtTime(e,a+n),l.gain.setValueAtTime(i,a),l.gain.exponentialRampToValueAtTime(.001,a+n),o.connect(l),l.connect(this.masterGain),o.start(a),o.stop(a+n+.02)}playSonicBoom(){if(!this.ctx||!this.masterGain||!this.noiseBuffer||this.muted)return;const t=this.ctx.currentTime,e=.36;this.masterGain.gain.cancelScheduledValues(t),this.masterGain.gain.setValueAtTime(e*.25,t),this.masterGain.gain.exponentialRampToValueAtTime(e,t+.16);const n=t+.09,i=this.ctx.createOscillator(),r=this.ctx.createGain();i.type="sine",i.frequency.setValueAtTime(118,n),i.frequency.exponentialRampToValueAtTime(26,n+.65),r.gain.setValueAtTime(.95,n),r.gain.exponentialRampToValueAtTime(.001,n+.72),i.connect(r),r.connect(this.masterGain),i.start(n),i.stop(n+.75);const a=this.ctx.createBufferSource();a.buffer=this.noiseBuffer;const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(1850,n),o.frequency.exponentialRampToValueAtTime(95,n+.58);const l=this.ctx.createGain();l.gain.setValueAtTime(1.1,n),l.gain.exponentialRampToValueAtTime(.001,n+.62),a.connect(o),o.connect(l),l.connect(this.masterGain),a.start(n),a.stop(n+.65)}playTone(t,e,n,i){if(!this.ctx||!this.masterGain||this.muted)return;const r=this.ctx.currentTime,a=this.ctx.createOscillator(),o=this.ctx.createGain();a.type=i,a.frequency.setValueAtTime(t,r),o.gain.setValueAtTime(n,r),o.gain.exponentialRampToValueAtTime(.001,r+e),a.connect(o),o.connect(this.masterGain),a.start(r),a.stop(r+e+.015)}playCannon(){if(!this.ctx||!this.masterGain||!this.noiseBuffer||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.value=1280,n.Q.value=1.3;const i=this.ctx.createGain();i.gain.setValueAtTime(.32,t),i.gain.exponentialRampToValueAtTime(.001,t+.052),e.connect(n),n.connect(i),i.connect(this.masterGain),e.start(t),e.stop(t+.058);const r=this.ctx.createOscillator(),a=this.ctx.createGain();r.type="sawtooth",r.frequency.setValueAtTime(175,t),r.frequency.exponentialRampToValueAtTime(58,t+.052),a.gain.setValueAtTime(.28,t),a.gain.exponentialRampToValueAtTime(.001,t+.055),r.connect(a),a.connect(this.masterGain),r.start(t),r.stop(t+.06)}playMissileLaunch(){if(!this.ctx||!this.masterGain||!this.noiseBuffer||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(420,t),n.frequency.exponentialRampToValueAtTime(1850,t+.28),n.frequency.exponentialRampToValueAtTime(260,t+.95),n.Q.value=.9;const i=this.ctx.createGain();i.gain.setValueAtTime(.72,t),i.gain.exponentialRampToValueAtTime(.001,t+.98),e.connect(n),n.connect(i),i.connect(this.masterGain),e.start(t),e.stop(t+1.02),this.playTone(210,.14,.2,"triangle")}playFlare(){if(!this.ctx||!this.masterGain||!this.noiseBuffer||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="highpass",n.frequency.value=1950;const i=this.ctx.createGain();i.gain.setValueAtTime(.48,t),i.gain.exponentialRampToValueAtTime(.001,t+.19),e.connect(n),n.connect(i),i.connect(this.masterGain),e.start(t),e.stop(t+.21),this.playTone(340,.065,.24,"triangle")}playHit(){this.playTone(1680,.036,.2,"triangle"),this.playTone(2520,.024,.12,"sine")}playExplosion(){if(!this.ctx||!this.masterGain||!this.noiseBuffer||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.setValueAtTime(980,t),n.frequency.exponentialRampToValueAtTime(68,t+1.35);const i=this.ctx.createGain();i.gain.setValueAtTime(1.15,t),i.gain.exponentialRampToValueAtTime(.001,t+1.42),e.connect(n),n.connect(i),i.connect(this.masterGain),e.start(t),e.stop(t+1.45);const r=this.ctx.createOscillator(),a=this.ctx.createGain();r.type="sine",r.frequency.setValueAtTime(92,t),r.frequency.exponentialRampToValueAtTime(28,t+.55),a.gain.setValueAtTime(.62,t),a.gain.exponentialRampToValueAtTime(.001,t+.58),r.connect(a),a.connect(this.masterGain),r.start(t),r.stop(t+.6)}dispose(){this.ctx&&(this.ctx.close(),this.ctx=null,this.unlocked=!1)}}class x0{state="MERGE";phaseTimer=0;missileCooldown;gunCooldown;flareCooldown=0;breakSide=Math.random()<.5?-1:1;jinkSign=Math.random()<.5?-1:1;jinkFlipTimer=0;altitudeBias=(Math.random()-.5)*320;altitudeShiftTimer=5+Math.random()*8;scaling;toTarget=new R;tailPoint=new R;rightVec=new R;dirToTarget=new R;upVec=new R(0,1,0);outAim=new R(0,0,-1);tmpOffset=new R;constructor(t={agilityScale:1,accuracyScale:1,wave:1}){this.scaling=t,this.missileCooldown=Math.max(5.5,13-t.wave*.65)+Math.random()*8,this.gunCooldown=1+Math.random()*1.4}reset(){this.state="MERGE",this.phaseTimer=0,this.flareCooldown=0,this.missileCooldown=Math.max(5.5,13-this.scaling.wave*.65)+Math.random()*8,this.gunCooldown=1+Math.random()*1.4,this.breakSide=Math.random()<.5?-1:1}update(t,e,n,i){if(this.phaseTimer+=t,this.missileCooldown=Math.max(0,this.missileCooldown-t),this.gunCooldown=Math.max(0,this.gunCooldown-t),this.flareCooldown=Math.max(0,this.flareCooldown-t),this.altitudeShiftTimer-=t,this.altitudeShiftTimer<=0){this.altitudeShiftTimer=6+Math.random()*9;const v=Math.random();v<.44?this.altitudeBias=-260-Math.random()*160:v<.76?this.altitudeBias=(Math.random()-.5)*180:this.altitudeBias=220+Math.random()*260}const r=n[0];if(!r||!r.isAlive){this.state="MERGE";const v=this.phaseTimer*.25;return this.outAim.set(Math.cos(v),0,Math.sin(v)).normalize(),{aimDirection:this.outAim,throttle:.68,afterburner:!1,airbrake:!1,firePrimary:!1,fireMissile:!1,deployFlare:!1}}this.toTarget.copy(r.position).sub(e.position);const a=this.toTarget.length();this.dirToTarget.copy(this.toTarget).normalize();const o=e.forward.dot(this.dirToTarget),l=r.forward.dot(this.dirToTarget)<-.82;this.rightVec.crossVectors(e.forward,this.upVec),this.rightVec.lengthSq()<.001?this.rightVec.set(1,0,0):this.rightVec.normalize();let c=!1,h=.78,d=!1,u=!1,p=!1,g=!1;if(i!==null&&i<1500?this.state!=="EVADE_MISSILE"&&(this.state="EVADE_MISSILE",this.phaseTimer=0,this.jinkFlipTimer=0,this.jinkSign=Math.random()<.5?-1:1):this.state==="EVADE_MISSILE"&&this.phaseTimer>1.7&&(this.state="LAG_PURSUIT",this.phaseTimer=0),this.state!=="EVADE_MISSILE"&&(a<230?this.state!=="EXTEND"&&(this.state="EXTEND",this.phaseTimer=0,this.breakSide=Math.random()<.5?-1:1):this.state==="EXTEND"&&(this.phaseTimer>2.8||a>860)?(this.state="LAG_PURSUIT",this.phaseTimer=0):a<560&&l&&this.state!=="SCISSORS"&&this.state!=="EXTEND"?(this.state="SCISSORS",this.phaseTimer=0,this.jinkFlipTimer=0):this.state==="SCISSORS"&&(this.phaseTimer>3.6||a>780)?(this.state=a<420?"EXTEND":"LAG_PURSUIT",this.phaseTimer=0):this.state==="MERGE"&&a<1180?(this.state="LAG_PURSUIT",this.phaseTimer=0):this.state==="LAG_PURSUIT"&&a>2350&&(this.state="MERGE",this.phaseTimer=0)),this.state==="EVADE_MISSILE")this.jinkFlipTimer+=t,this.jinkFlipTimer>.85&&(this.jinkFlipTimer=0,this.jinkSign=-this.jinkSign),this.outAim.copy(this.rightVec).multiplyScalar(this.jinkSign*1.18).addScaledVector(this.dirToTarget,-.32).add(this.tmpOffset.set(0,this.jinkSign*.34,0)).normalize(),h=1,d=!0,i!==null&&i<920&&this.flareCooldown<=0&&(c=!0,this.flareCooldown=3.6);else if(this.state==="SCISSORS")this.jinkFlipTimer+=t,this.jinkFlipTimer>1.1&&(this.jinkFlipTimer=0,this.jinkSign=-this.jinkSign),this.outAim.copy(this.dirToTarget).multiplyScalar(.55).addScaledVector(this.rightVec,this.jinkSign*.95).add(this.tmpOffset.set(0,Math.sin(this.phaseTimer*2.2)*.32,0)).normalize(),h=.62,u=a<440;else if(this.state==="MERGE"){const v=Math.min(a/540,.75);this.outAim.copy(r.position).addScaledVector(r.velocity,v*.45),this.outAim.y+=this.altitudeBias*Math.min(1,Math.max(0,(a-500)/1e3)),this.outAim.sub(e.position).normalize(),h=.95,d=a>1280}else if(this.state==="EXTEND")this.outAim.copy(this.dirToTarget).negate().addScaledVector(this.rightVec,this.breakSide*.85).add(this.tmpOffset.set(0,.22,0)).normalize(),h=.98,d=!0;else{const v=Math.min(260,Math.max(85,a*.28));if(a>560&&e.forward.dot(r.forward)<.72)this.tailPoint.copy(r.position).addScaledVector(r.forward,-v),this.tailPoint.y+=this.altitudeBias*.45,this.outAim.copy(this.tailPoint).sub(e.position).normalize();else{const x=Math.min(a/700,.85)*(.64+.26*this.scaling.accuracyScale);this.outAim.copy(r.position).addScaledVector(r.velocity,x).sub(e.position).normalize()}h=a>1050?.92:.74,d=a>1520;const f=Math.max(.88,.95-(this.scaling.accuracyScale-1)*.04),b=1020+Math.min(320,(this.scaling.wave-1)*40);a<b&&a>210&&o>f&&this.gunCooldown<=0&&(p=!0,this.gunCooldown=Math.max(.14,.26-(this.scaling.wave-1)*.016)+Math.random()*.14);const y=Math.max(.82,.9-(this.scaling.accuracyScale-1)*.03);a<1780&&a>480&&o>y&&this.missileCooldown<=0&&(g=!0,this.missileCooldown=Math.max(6.5,13.5-this.scaling.wave*.65)+Math.random()*8)}return e.position.y<110?(this.outAim.y=Math.max(this.outAim.y,.42),this.outAim.normalize()):e.position.y>2200&&(this.outAim.y=Math.min(this.outAim.y,-.35),this.outAim.normalize()),{aimDirection:this.outAim,throttle:h,afterburner:d,airbrake:u,firePrimary:p,fireMissile:g,deployFlare:c}}}function $n(s,t,e,n){const i=(s%e+e)%e,r=(t%e+e)%e;let a=Math.imul(i,374761393)+Math.imul(r,668265263)+Math.imul(n,1442695041);return a=(a^a>>>13)>>>0,a=Math.imul(a,1274126177)>>>0,((a^a>>>16)>>>0)/4294967296}function qs(s,t,e,n){const i=s*e,r=t*e,a=Math.floor(i),o=Math.floor(r),l=i-a,c=r-o,h=l*l*(3-2*l),d=c*c*(3-2*c),u=$n(a,o,e,n),p=$n(a+1,o,e,n),g=$n(a,o+1,e,n),v=$n(a+1,o+1,e,n);return(u*(1-h)+p*h)*(1-d)+(g*(1-h)+v*h)*d}function Si(s,t,e,n,i){let r=0,a=.5,o=0,l=e;for(let c=0;c<n;c++)r+=qs(s,t,l,i+c*31)*a,o+=a,a*=.5,l*=2;return r/o}function Jn(s,t,e=4){const n=new Kh(s);return n.wrapS=es,n.wrapT=es,n.anisotropy=e,n.generateMipmaps=!0,n.minFilter=Dn,n.magFilter=We,t&&(n.colorSpace=Ue),n.needsUpdate=!0,n}function ac(s,t,e){const n=document.createElement("canvas");n.width=t,n.height=t;const i=n.getContext("2d"),r=i.createImageData(t,t),a=r.data;for(let o=0;o<t;o++){const l=(o-1+t)%t,c=(o+1)%t;for(let h=0;h<t;h++){const d=(h-1+t)%t,u=(h+1)%t,p=s[o*t+d],g=s[o*t+u],v=s[l*t+h],m=s[c*t+h];let f=(p-g)*e,b=(v-m)*e;const y=1,x=1/Math.hypot(f,b,y);f*=x,b*=x;const L=y*x,P=(o*t+h)*4;a[P]=Math.round((f*.5+.5)*255),a[P+1]=Math.round((b*.5+.5)*255),a[P+2]=Math.round((L*.5+.5)*255),a[P+3]=255}}return i.putImageData(r,0,0),Jn(n,!1)}function M0(s=256){const t=document.createElement("canvas");t.width=s,t.height=s;const e=t.getContext("2d"),n=e.createImageData(s,s),i=document.createElement("canvas");i.width=s,i.height=s;const r=i.getContext("2d"),a=r.createImageData(s,s),o=document.createElement("canvas");o.width=s,o.height=s;const l=o.getContext("2d"),c=l.createImageData(s,s),h=new Float32Array(s*s),d=document.createElement("canvas");d.width=s,d.height=s;const u=d.getContext("2d"),p=u.createImageData(s,s);for(let y=0;y<s;y++){const x=y/s;for(let L=0;L<s;L++){const P=L/s,A=(y*s+L)*4,D=Si(P*1,x*2,6,3,101),S=qs(P,x,48,203),_=$n(L,y,s,307)>.992?.14:0,C=.86+D*.1+S*.04;n.data[A]=Math.min(255,Math.round((C*.94+_)*255)),n.data[A+1]=Math.min(255,Math.round((C*.97+_)*255)),n.data[A+2]=Math.min(255,Math.round((C*1.02+_)*255)),n.data[A+3]=255;const N=Math.max(20,Math.min(255,Math.round((.68+D*.24-_*3.5)*255)));a.data[A]=N,a.data[A+1]=N,a.data[A+2]=N,a.data[A+3]=255;const U=Si(P,x,6,3,409)*.28,G=.5+.5*Math.sin((x*8+U*12)*Math.PI*2),k=Si(P,x,8,4,521),B=1-Math.abs(qs(P,x,14,613)*2-1),Y=G*.34+k*.46+B*B*.2;h[y*s+L]=Y;const z=.46+Y*.48;c.data[A]=Math.min(255,Math.round(z*.95*255)),c.data[A+1]=Math.min(255,Math.round(z*.98*255)),c.data[A+2]=Math.min(255,Math.round(z*1.04*255)),c.data[A+3]=255;const tt=Si(P,x,6,3,733),st=qs(P,x,32,857),pt=tt*.65+st*.35;p.data[A]=Math.round((.28+pt*.22)*255),p.data[A+1]=Math.round((.36+pt*.28)*255),p.data[A+2]=Math.round((.25+pt*.16)*255),p.data[A+3]=255}}e.putImageData(n,0,0),r.putImageData(a,0,0),l.putImageData(c,0,0),u.putImageData(p,0,0);const g=Jn(t,!0),v=Jn(i,!1),m=Jn(o,!0),f=ac(h,s,4.8),b=Jn(d,!0);return{snowMap:g,snowRoughnessMap:v,rockMap:m,rockNormalMap:f,forestMap:b,dispose:()=>{g.dispose(),v.dispose(),m.dispose(),f.dispose(),b.dispose()}}}function y0(s=256){const t=new Float32Array(s*s);for(let n=0;n<s;n++){const i=n/s;for(let r=0;r<s;r++){const a=r/s,o=Si(a,i,5,3,911),l=Si(a*2+.3,i*1-.2,6,3,977);t[n*s+r]=o*.58+l*.42}}const e=ac(t,s,2.4);return e.repeat.set(36,36),e}let Ki=null;function S0(s=256){if(Ki)return Ki;const t=document.createElement("canvas");t.width=s,t.height=s;const e=t.getContext("2d"),n=document.createElement("canvas");n.width=s,n.height=s;const i=n.getContext("2d"),r=e.createImageData(s,s),a=i.createImageData(s,s);for(let h=0;h<s;h++){const d=($n(0,h,s,1201)-.5)*14;for(let u=0;u<s;u++){const p=($n(u,h,s,1303)-.5)*8,g=Math.max(0,Math.min(255,Math.round(138+d+p))),v=Math.max(0,Math.min(255,Math.round(88+d*.8+p))),m=(h*s+u)*4;r.data[m]=g,r.data[m+1]=g,r.data[m+2]=g,r.data[m+3]=255,a.data[m]=v,a.data[m+1]=v,a.data[m+2]=v,a.data[m+3]=255}}e.putImageData(r,0,0),i.putImageData(a,0,0),e.strokeStyle="rgba(42, 48, 56, 0.42)",e.lineWidth=1.5,i.strokeStyle="rgba(175, 175, 175, 0.45)",i.lineWidth=1.5;const o=[0,64,128,192];for(const h of o)e.beginPath(),e.moveTo(h,0),e.lineTo(h,s),e.stroke(),e.beginPath(),e.moveTo(0,h),e.lineTo(s,h),e.stroke(),i.beginPath(),i.moveTo(h,0),i.lineTo(h,s),i.stroke(),i.beginPath(),i.moveTo(0,h),i.lineTo(s,h),i.stroke();e.beginPath(),e.moveTo(0,64),e.lineTo(128,192),e.lineTo(256,128),e.stroke();const l=Jn(t,!1),c=Jn(n,!1);return l.repeat.set(2,2),c.repeat.set(2,2),Ki={bumpMap:l,roughnessMap:c,dispose:()=>{l.dispose(),c.dispose(),Ki=null}},Ki}const Oe=0,ln=2400,dl=36,Ns=2,fl=125;function Mn(s,t){let e=Math.imul(s,374761393)+Math.imul(t,668265263);return e=(e^e>>>13)>>>0,e=Math.imul(e,1274126177)>>>0,((e^e>>>16)>>>0)/4294967296}function pl(s){return s*s*(3-2*s)}function sn(s,t,e){return s+(t-s)*e}function Ei(s,t){const e=Math.floor(s),n=Math.floor(t),i=pl(s-e),r=pl(t-n),a=Mn(e,n),o=Mn(e+1,n),l=Mn(e,n+1),c=Mn(e+1,n+1);return sn(sn(a,o,i),sn(l,c,i),r)}function Ys(s,t,e=4){let n=0,i=.5,r=1,a=0;for(let o=0;o<e;o++)n+=i*Ei(s*r,t*r),a+=i,i*=.5,r*=2.04;return n/a}function ml(s,t,e=5){let n=0,i=.54,r=1,a=1,o=0;for(let l=0;l<e;l++){let c=1-Math.abs(Ei(s*r,t*r)*2-1);c*=c,c*=a,a=Math.max(0,Math.min(1,c*1.85)),n+=c*i,o+=i,r*=2.12,i*=.48}return o>0?n/o:0}function ge(s,t,e){const n=Math.max(0,Math.min(1,(e-s)/(t-s)));return n*n*(3-2*n)}function w0(s,t){const n=Math.floor((s+3800)/7600),i=Math.floor((t+7600*.5)/7600);let r=1;if(n===0&&i===0||Mn(n*17+3,i*31+7)>.28){const o=n===0&&i===0?0:(Mn(n,i)-.5)*2100,l=n===0&&i===0?0:(Mn(n+19,i-13)-.5)*2100,c=n*7600+o,h=i*7600+l,d=n===0&&i===0?.88:.78+Mn(n+5,i+9)*.35,u=n===0&&i===0?.66:.66+Mn(n-8,i+4)*.35,p=Math.hypot((s-c)*d,(t-h)*u);r=ge(820,2020,p)}return r}function Te(s,t){const e=Ys(s*18e-5+3.1,t*18e-5-1.7,2)-.5,n=Ys(s*18e-5-5.4,t*18e-5+2.3,2)-.5,i=Ei((s+e*920)*38e-5+8.3,(t+n*920)*38e-5+1.1)-.5,r=Ei((s+e*920)*38e-5-2.9,(t+n*920)*38e-5-4.7)-.5,a=s+e*780+i*280,o=t+n*780+r*280,l=w0(a,o),c=Math.sin(t*68e-5+.4)*640+Math.cos(t*24e-5)*420,h=Math.abs(((s-c+3600)%7200+7200)%7200-3600),d=ge(180,880,h),u=Math.cos(s*56e-5-.8)*620+Math.sin(s*22e-5)*380,p=Math.abs(((t-u+3600)%7200+7200)%7200-3600),g=ge(220,1020,p),v=Math.min(l,.24+.76*Math.min(d,g)),m=Ys(a*16e-5+11.4,o*16e-5-7.2,4),f=ml(a*36e-5-4.8,o*36e-5+9.1,5),b=ml(a*78e-5+2.1,o*78e-5-6.3,3),y=(Ei(s*.0024,t*.0024)-.5)*26,L=m*300+Math.pow(f,1.08)*1020+b*210*(.35+m*.65)+y,P=-62*(1-ge(0,.42,l));let A=sn(P,L,ge(0,.92,v));return l<.75&&A>-6&&A<34&&(A=sn(A,Math.max(A,4.5),.32*(1-ge(.15,.75,l)))),A}function b0(s){let t=0;const e=s.map(l=>{const c=l.geo.index?l.geo.toNonIndexed():l.geo;return c.attributes.normal||c.computeVertexNormals(),t+=c.attributes.position.count,{g:c,color:l.color}}),n=new Float32Array(t*3),i=new Float32Array(t*3),r=new Float32Array(t*3);let a=0;for(const{g:l,color:c}of e){const h=l.attributes.position.array,d=l.attributes.normal.array,u=l.attributes.position.count;n.set(h,a*3),i.set(d,a*3);for(let p=0;p<u;p++){const g=(a+p)*3,v=h[p*3+1],m=.84+Math.min(.28,Math.max(0,v/36*.28));r[g]=Math.min(1,c.r*m),r[g+1]=Math.min(1,c.g*m),r[g+2]=Math.min(1,c.b*m)}a+=u,l.dispose()}const o=new ve;return o.setAttribute("position",new fe(n,3)),o.setAttribute("normal",new fe(i,3)),o.setAttribute("color",new fe(r,3)),o}function T0(){const s=new Nn(1.05,1.75,10,5,1);s.translate(0,4.5,0);const t=new Fe(9.4,16,6,1);t.translate(0,14,0);const e=new Fe(7.2,14.5,6,1);e.rotateY(.52),e.translate(0,22,0);const n=new Fe(4.7,13,6,1);return n.rotateY(1.05),n.translate(0,29.8,0),b0([{geo:s,color:new Lt("#3f2d21")},{geo:t,color:new Lt("#b6ccb8")},{geo:e,color:new Lt("#cde0ce")},{geo:n,color:new Lt("#e2f0e3")}])}class E0{group=new Ne;chunks=new Map;terrainMat;textures;pineGeo;pineMat;colBed=new Lt("#1d3038");colShore=new Lt("#736552");colMeadow=new Lt("#4a6646");colForest=new Lt("#214231");colRock=new Lt("#545d69");colRockDark=new Lt("#38404b");colSnow=new Lt("#f1f7fd");colSnowTint=new Lt("#cde0f4");treePalette=["#1d422d","#244d35","#2a563b","#193827","#305c40"];tmpCol=new Lt;tmpTreeCol=new Lt;tmpDummy=new de;timberlineTint=new Lt("#7a948f");centerCx=Number.NaN;centerCz=Number.NaN;constructor(){this.textures=M0(256),this.terrainMat=new Le({vertexColors:!0,roughness:.88,metalness:.03,flatShading:!1}),this.terrainMat.onBeforeCompile=t=>{t.uniforms.uSnowMap={value:this.textures.snowMap},t.uniforms.uSnowRough={value:this.textures.snowRoughnessMap},t.uniforms.uRockMap={value:this.textures.rockMap},t.uniforms.uRockNormal={value:this.textures.rockNormalMap},t.uniforms.uForestMap={value:this.textures.forestMap},t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
          varying vec3 vTerrainWorldPos;
          varying vec3 vTerrainWorldNormal;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
          vec4 terrainWp = modelMatrix * vec4(transformed, 1.0);
          vTerrainWorldPos = terrainWp.xyz;
          vTerrainWorldNormal = normalize(mat3(modelMatrix) * objectNormal);`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
          uniform sampler2D uSnowMap;
          uniform sampler2D uSnowRough;
          uniform sampler2D uRockMap;
          uniform sampler2D uRockNormal;
          uniform sampler2D uForestMap;
          varying vec3 vTerrainWorldPos;
          varying vec3 vTerrainWorldNormal;`).replace("#include <color_fragment>",`#include <color_fragment>
          vec3 triW = abs(vTerrainWorldNormal);
          triW = pow(triW, vec3(4.0));
          triW /= max(triW.x + triW.y + triW.z, 0.0001);

          float tileScale = 0.0045;
          vec2 uvX = vTerrainWorldPos.zy * tileScale;
          vec2 uvY = vTerrainWorldPos.xz * tileScale;
          vec2 uvZ = vTerrainWorldPos.xy * tileScale;

          vec3 rockTex = texture2D(uRockMap, uvX).rgb * triW.x
                       + texture2D(uRockMap, uvY).rgb * triW.y
                       + texture2D(uRockMap, uvZ).rgb * triW.z;
          vec3 forestTex = texture2D(uForestMap, uvY * 1.4).rgb;
          vec3 snowTex = texture2D(uSnowMap, uvY * 1.25).rgb;

          float slopeAmt = smoothstep(0.18, 0.42, 1.0 - max(0.0, vTerrainWorldNormal.y));
          float snowAmt = smoothstep(320.0, 560.0, vTerrainWorldPos.y) * (1.0 - slopeAmt * 0.72);
          float forestAmt = smoothstep(20.0, 120.0, vTerrainWorldPos.y) * (1.0 - smoothstep(250.0, 360.0, vTerrainWorldPos.y));

          vec3 detailTex = mix(vec3(0.92), forestTex * 1.35, forestAmt * 0.55);
          detailTex = mix(detailTex, rockTex * 1.18, slopeAmt * 0.72);
          detailTex = mix(detailTex, snowTex * 1.04, snowAmt * 0.68);
          diffuseColor.rgb *= mix(vec3(1.0), detailTex, 0.78);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
          float rSlope = smoothstep(0.18, 0.42, 1.0 - max(0.0, vTerrainWorldNormal.y));
          float rSnow = smoothstep(320.0, 560.0, vTerrainWorldPos.y) * (1.0 - rSlope * 0.72);
          float sGrainR = texture2D(uSnowRough, vTerrainWorldPos.xz * 0.0056).g;
          roughnessFactor = mix(roughnessFactor, 0.94, rSlope);
          roughnessFactor = mix(roughnessFactor, mix(0.62, 0.92, sGrainR), rSnow * 0.85);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
          float bSlope = smoothstep(0.16, 0.44, 1.0 - max(0.0, vTerrainWorldNormal.y));
          if (bSlope > 0.02) {
            vec3 bTriW = abs(vTerrainWorldNormal);
            bTriW = pow(bTriW, vec3(4.0));
            bTriW /= max(bTriW.x + bTriW.y + bTriW.z, 0.0001);
            float bScale = 0.0055;
            vec3 nX = texture2D(uRockNormal, vTerrainWorldPos.zy * bScale).xyz * 2.0 - 1.0;
            vec3 nY = texture2D(uRockNormal, vTerrainWorldPos.xz * bScale).xyz * 2.0 - 1.0;
            vec3 nZ = texture2D(uRockNormal, vTerrainWorldPos.xy * bScale).xyz * 2.0 - 1.0;
            vec3 rBump = normalize(nX * bTriW.x + nY * bTriW.y + nZ * bTriW.z);
            normal = normalize(normal + rBump * bSlope * 0.28);
          }`)},this.pineGeo=T0(),this.pineMat=new Le({vertexColors:!0,roughness:.92,metalness:0,flatShading:!0}),this.update(0,0)}chunkKey(t,e){return`${t},${e}`}populateChunk(t,e,n){t.cx=e,t.cz=n;const i=e*ln,r=n*ln;t.group.position.set(i,0,r);const a=t.mesh.geometry,o=a.attributes.position;let l=a.attributes.normal;l||(l=new fe(new Float32Array(o.count*3),3),a.setAttribute("normal",l));const c=l.array;let h=a.attributes.color;h||(h=new fe(new Float32Array(o.count*3),3),a.setAttribute("color",h));const d=h.array,u=this.tmpCol,p=24,g=1/(2*p);for(let L=0;L<o.count;L++){const P=o.getX(L),A=o.getZ(L),D=i+P,S=r+A,_=Te(D,S);o.setY(L,_);const C=Te(D-p,S),N=Te(D+p,S),U=Te(D,S-p),G=Te(D,S+p),k=(C-N)*g,B=(U-G)*g,Y=Math.hypot(k,1,B),z=k/Y,tt=1/Y,st=B/Y;c[L*3]=z,c[L*3+1]=tt,c[L*3+2]=st;const pt=1-Math.max(0,Math.min(1,tt)),It=(Ei(D*.0042+2.7,S*.0042-1.9)-.5)*.14;if(_<-3)u.copy(this.colBed);else if(_<24){const Ft=ge(-3,24,_);u.copy(this.colShore).lerp(this.colMeadow,Ft*.65)}else if(_<275){const Ft=ge(24,115,_);u.copy(this.colMeadow).lerp(this.colForest,Ft)}else{const Ft=ge(310+It*120,520+It*120,_),Z=sn(this.colSnowTint.r,this.colSnow.r,ge(450,800,_)),rt=sn(this.colSnowTint.g,this.colSnow.g,ge(450,800,_)),xt=sn(this.colSnowTint.b,this.colSnow.b,ge(450,800,_));u.copy(this.colForest).lerp(this.colRock,ge(250,390,_)),u.r=sn(u.r,Z,Ft),u.g=sn(u.g,rt,Ft),u.b=sn(u.b,xt,Ft)}if(_>=16){const Ft=ge(.18,.38,pt),Z=pt>.36?this.colRockDark:this.colRock;u.lerp(Z,Ft*(_>540?.58:.94)),_>580&&pt<.36&&u.lerp(this.colSnow,ge(580,780,_)*.78)}d[L*3]=Math.max(0,Math.min(1,u.r+It*.06)),d[L*3+1]=Math.max(0,Math.min(1,u.g+It*.06)),d[L*3+2]=Math.max(0,Math.min(1,u.b+It*.05))}o.needsUpdate=!0,l.needsUpdate=!0,h.needsUpdate=!0;const v=this.tmpDummy,m=this.tmpTreeCol;let f=(e*73856093^n*19349663^8819)>>>0;const b=()=>(f=f*1664525+1013904223>>>0,f/4294967296);let y=0;const x=16;for(let L=0;L<1150&&y<fl;L++){const P=(b()-.5)*(ln-40),A=(b()-.5)*(ln-40),D=i+P,S=r+A,_=Te(D,S);if(_<20||_>365)continue;const C=Te(D+x,S),N=Te(D,S+x),U=Math.hypot((C-_)/x,(N-_)/x);if(U>.6)continue;const G=Ys(D*.0014+4.2,S*.0014-3.7,2),k=ge(20,58,_),B=1-ge(255,365,_),Y=1-ge(.32,.6,U),z=ge(.28,.72,G)*k*B*Y;if(b()>z)continue;const tt=.72+b()*.98,st=.72+b()*.64;v.position.set(P,_-2.4,A),v.rotation.set(0,b()*Math.PI*2,0),v.scale.set(st,tt,st),v.updateMatrix(),t.forest.setMatrixAt(y,v.matrix),m.set(this.treePalette[Math.floor(b()*this.treePalette.length)]),_>260&&m.lerp(this.timberlineTint,ge(260,355,_)*.34),t.forest.setColorAt(y,m),y++}t.forest.count=y,t.forest.instanceMatrix.needsUpdate=!0,t.forest.instanceColor&&(t.forest.instanceColor.needsUpdate=!0),t.mesh.geometry.computeBoundingSphere()}createChunk(){const t=new on(ln,ln,dl,dl);t.rotateX(-Math.PI/2);const e=new ft(t,this.terrainMat);e.receiveShadow=!1,e.castShadow=!1;const n=new Xh(this.pineGeo,this.pineMat,fl);n.frustumCulled=!1;const i=new Ne;return i.add(e),i.add(n),this.group.add(i),{cx:0,cz:0,group:i,mesh:e,forest:n}}update(t,e){const n=Math.floor((t+ln*.5)/ln),i=Math.floor((e+ln*.5)/ln);if(n===this.centerCx&&i===this.centerCz)return;this.centerCx=n,this.centerCz=i;const r=new Set,a=[];for(let l=-Ns;l<=Ns;l++)for(let c=-Ns;c<=Ns;c++){const h=n+c,d=i+l,u=this.chunkKey(h,d);r.add(u),this.chunks.has(u)||a.push({cx:h,cz:d,key:u})}const o=[];for(const[l,c]of this.chunks.entries())r.has(l)||(o.push(c),this.chunks.delete(l));for(const l of a){const c=o.pop()??this.createChunk();this.populateChunk(c,l.cx,l.cz),this.chunks.set(l.key,c)}}}class js{mesh;maxPoints;points=[];rights=[];positions;alphas;geometry;material;baseWidth;head=0;count=0;timer=0;sampleInterval=.018;intensity=0;constructor(t=64,e=.16,n="#eef7ff"){this.maxPoints=t,this.baseWidth=e;for(let a=0;a<t;a++)this.points.push(new R),this.rights.push(new R(1,0,0));const i=t*2;this.positions=new Float32Array(i*3),this.alphas=new Float32Array(i);const r=[];for(let a=0;a<t-1;a++){const o=a*2,l=o+1,c=o+2,h=o+3;r.push(o,l,c,l,h,c)}this.geometry=new ve,this.geometry.setAttribute("position",new fe(this.positions,3)),this.geometry.setAttribute("aAlpha",new fe(this.alphas,1)),this.geometry.setIndex(r),this.geometry.setDrawRange(0,0),this.material=new Be({transparent:!0,depthWrite:!1,side:Ee,uniforms:{uColor:{value:new Lt(n)},uOpacity:{value:.65}},vertexShader:`
        attribute float aAlpha;
        varying float vAlpha;
        void main() {
          vAlpha = aAlpha;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 uColor;
        uniform float uOpacity;
        varying float vAlpha;
        void main() {
          if (vAlpha <= 0.005) discard;
          gl_FragColor = vec4(uColor, vAlpha * uOpacity);
        }
      `}),this.mesh=new ft(this.geometry,this.material),this.mesh.frustumCulled=!1}reset(){this.head=0,this.count=0,this.timer=0,this.geometry.setDrawRange(0,0)}update(t,e,n,i){if(this.intensity+=(i-this.intensity)*Math.min(1,t*8),this.material.uniforms.uOpacity.value=Math.max(0,Math.min(.82,this.intensity)),this.timer+=t,this.timer>=this.sampleInterval?(this.timer=0,this.head=(this.head+1)%this.maxPoints,this.points[this.head].copy(e),this.rights[this.head].copy(n).normalize(),this.count<this.maxPoints&&this.count++):this.count>0&&(this.points[this.head].copy(e),this.rights[this.head].copy(n).normalize()),this.count<2){this.geometry.setDrawRange(0,0);return}for(let r=0;r<this.count;r++){const a=(this.head-r+this.maxPoints)%this.maxPoints,o=this.points[a],l=this.rights[a],c=1-r/(this.count-1),h=this.baseWidth*(.35+(1-c)*1.45),d=r*6;this.positions[d]=o.x-l.x*h,this.positions[d+1]=o.y-l.y*h,this.positions[d+2]=o.z-l.z*h,this.positions[d+3]=o.x+l.x*h,this.positions[d+4]=o.y+l.y*h,this.positions[d+5]=o.z+l.z*h;const u=Math.pow(c,1.35);this.alphas[r*2]=u,this.alphas[r*2+1]=u}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aAlpha.needsUpdate=!0,this.geometry.setDrawRange(0,(this.count-1)*6)}}const Qs={f22:{id:"f22",name:"F-22 Raptor",role:"Air Dominance",tagline:"Balanced stealth, twin canted tails, high agility & speed",minSpeedKmh:300,maxMilSpeedKmh:1680,maxAbSpeedKmh:2420,accelMultiplier:1,abAccelMultiplier:1.15,pitchRate:1.72,rollRate:2.75,yawRate:1.25,lockRange:2100,lockTime:1.45,lockConeDeg:18,armorMultiplier:.9,primaryColor:"#6f7c8a",accentColor:"#9fb0c2",trimColor:"#363f4a",stripeColor:"#e85d2a",stats:{speed:88,agility:88,lock:80,armor:86}},f35:{id:"f35",name:"F-35 Lightning II",role:"Sensor Strike",tagline:"Single engine, longest missile lock range & fastest lock",minSpeedKmh:280,maxMilSpeedKmh:1520,maxAbSpeedKmh:2180,accelMultiplier:.94,abAccelMultiplier:1.05,pitchRate:1.56,rollRate:2.55,yawRate:1.18,lockRange:2950,lockTime:.95,lockConeDeg:24,armorMultiplier:.82,primaryColor:"#586470",accentColor:"#7c8b99",trimColor:"#2c343d",stripeColor:"#38bdf8",stats:{speed:74,agility:76,lock:100,armor:96}},su57:{id:"su57",name:"Su-57 Felon",role:"Supermaneuverable",tagline:"Blended wing-body, wide-set twin engines, highest turn rate",minSpeedKmh:270,maxMilSpeedKmh:1640,maxAbSpeedKmh:2380,accelMultiplier:1.02,abAccelMultiplier:1.14,pitchRate:2.15,rollRate:3.15,yawRate:1.52,lockRange:2050,lockTime:1.55,lockConeDeg:19,armorMultiplier:.96,primaryColor:"#4f6478",accentColor:"#7f9bb3",trimColor:"#26323d",stripeColor:"#f59e0b",stats:{speed:84,agility:100,lock:76,armor:80}},j20:{id:"j20",name:"J-20 Mighty Dragon",role:"Interceptor",tagline:"Canard-delta silhouette, highest top speed & AB acceleration",minSpeedKmh:320,maxMilSpeedKmh:1820,maxAbSpeedKmh:2680,accelMultiplier:1.18,abAccelMultiplier:1.42,pitchRate:1.62,rollRate:2.6,yawRate:1.2,lockRange:2250,lockTime:1.38,lockConeDeg:18,armorMultiplier:1,primaryColor:"#464d56",accentColor:"#6d7785",trimColor:"#23282e",stripeColor:"#ef4444",stats:{speed:100,agility:80,lock:84,armor:76}}},A0=["f22","f35","su57","j20"];function Os(s,t,e,n,i,r,a=3.6){const o=new Nn(i*.9,i*1.08,1.15,10);o.rotateX(Math.PI/2);const l=new ft(o,r);l.position.set(t,e,n),s.add(l);const c=new Nn(i*.72,i*.72,.12,10);c.rotateX(Math.PI/2);const h=new ae({color:"#ff9d3b",transparent:!0,opacity:.85}),d=new ft(c,h);d.position.set(t,e,n+.52),s.add(d);const u=new Fe(i*.76,a,10,1,!0);u.rotateX(Math.PI/2),u.translate(0,0,a*.5);const p=new ae({color:"#ff7b24",transparent:!0,opacity:.72,blending:Xe,depthWrite:!1,side:Ee}),g=new ft(u,p);g.position.set(t,e,n+.54),s.add(g);const v=new Fe(i*.44,a*.62,8,1,!0);v.rotateX(Math.PI/2),v.translate(0,0,a*.31);const m=new ae({color:"#fff1b8",transparent:!0,opacity:.92,blending:Xe,depthWrite:!1,side:Ee}),f=new ft(v,m);f.position.set(t,e,n+.54),s.add(f);const b=new tc("#ff8f3a",0,18,2);return b.position.set(t,e,n+1.15),s.add(b),{outer:g,inner:f,ring:d,light:b}}function Pn(s,t,e,n,i,r){const a=new nr(s,{depth:e,bevelEnabled:!0,bevelThickness:.035,bevelSize:.035,bevelSegments:1});a.rotateX(Math.PI/2);const o=new ft(a,t);return o.position.set(n,i,r),o}function Bs(s,t,e,n,i,r,a,o,l,c,h){const d=new nr(n,{depth:.14,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:1});d.rotateY(-Math.PI/2);const u=new ft(d,t);u.position.set(i,r,a),u.rotation.z=o,s.add(u);const p=new Xt(.18,.28,h),g=new ft(p,e);g.position.set(i-Math.sin(o)*l,r+Math.cos(o)*l,a+c),g.rotation.z=o,s.add(g)}function Ra(s="f22",t){const e=Qs[s],n=new Ne,i=new Ne;n.add(i);const r=S0(256),a=new Le({color:t?.primaryColor??e.primaryColor,metalness:.62,roughness:.32,bumpMap:r.bumpMap,bumpScale:.035,roughnessMap:r.roughnessMap,flatShading:!0}),o=new Le({color:t?.accentColor??e.accentColor,metalness:.66,roughness:.28,bumpMap:r.bumpMap,bumpScale:.03,roughnessMap:r.roughnessMap,flatShading:!0}),l=new Le({color:t?.trimColor??e.trimColor,metalness:.68,roughness:.4,bumpMap:r.bumpMap,bumpScale:.025,roughnessMap:r.roughnessMap,flatShading:!0}),c=new Le({color:t?.stripeColor??e.stripeColor,metalness:.28,roughness:.36,flatShading:!0}),h=new Le({color:"#1f2328",metalness:.88,roughness:.3,flatShading:!0}),d=new Au({color:"#1b2b3a",metalness:.42,roughness:.08,reflectivity:.95,clearcoat:1,clearcoatRoughness:.06,transparent:!0,opacity:.86}),u=[];let p=6.6,g=2.6,v=-4.2,m=.8;const f=(vt,ut,Et,X,Q)=>{const E=new Ui(.68,12,8);E.scale(vt,ut,Et);const q=new ft(E,d);q.position.set(0,X,Q),i.add(q);const j=new ft(new Xt(vt*1.68,.14,Et*1.25),l);j.position.set(0,X-.12,Q+.1),i.add(j)};if(s==="f22"){const vt=new Xt(2.35,.95,9.6),ut=vt.attributes.position;for(let q=0;q<ut.count;q++)ut.getZ(q)<0&&ut.setX(q,ut.getX(q)*.62);vt.computeVertexNormals();const Et=new ft(vt,a);Et.position.set(0,0,.3),i.add(Et);const X=new ft(new Xt(1.05,.5,5.2),o);X.position.set(0,.56,1.5),i.add(X);const Q=new Fe(.76,4.4,6);Q.rotateX(-Math.PI/2),Q.scale(1.1,.62,1);const E=new ft(Q,l);E.position.set(0,-.04,-6.55),i.add(E),f(.84,.72,2.85,.56,-2.15);for(const q of[-1,1]){const j=new ft(new Xt(.86,.78,5.2),a);j.position.set(q*1.18,-.14,-.25),i.add(j);const ct=new ft(new Xt(.68,.62,.12),h);ct.position.set(q*1.15,-.14,-2.86),i.add(ct);const it=new Ge;it.moveTo(0,-2.8),it.lineTo(q*5.65,1.35),it.lineTo(q*5.65,2.35),it.lineTo(q*1.35,3.1),it.lineTo(0,2.55),it.closePath(),i.add(Pn(it,a,.16,q*.92,.06,-.15));const dt=new ft(new Xt(.45,.19,2.5),c);dt.position.set(q*3.1,.06,.72),dt.rotation.y=q*-.58,i.add(dt);const at=new Ge;at.moveTo(0,-.45),at.lineTo(q*2.55,1.15),at.lineTo(q*2.35,1.95),at.lineTo(0,1.45),at.closePath(),i.add(Pn(at,o,.11,q*.98,0,3.6));const T=new Ge;T.moveTo(0,0),T.lineTo(1.75,0),T.lineTo(2.45,2.05),T.lineTo(1.35,2.05),T.closePath(),Bs(i,a,c,T,q*1.18,.25,2.35,q*-.42,1.95,1.85,1.05),u.push(Os(i,q*.68,.02,5.25,.52,h,3.6))}p=6.6,g=2.6}else if(s==="f35"){const vt=new Xt(2.75,1.18,9.1),ut=vt.attributes.position;for(let q=0;q<ut.count;q++)ut.getZ(q)<0?ut.setX(q,ut.getX(q)*.68):ut.setX(q,ut.getX(q)*.85);vt.computeVertexNormals();const Et=new ft(vt,a);Et.position.set(0,.04,.25),i.add(Et);const X=new ft(new Xt(1.55,.62,5.8),o);X.position.set(0,.66,1.1),i.add(X);const Q=new Fe(.84,3.9,6);Q.rotateX(-Math.PI/2),Q.scale(1.18,.72,1);const E=new ft(Q,l);E.position.set(0,-.02,-6.1),i.add(E),f(.88,.78,2.55,.68,-2.05);for(const q of[-1,1]){const j=new ft(new Xt(.95,.88,4.4),l);j.position.set(q*1.28,-.1,-.8),i.add(j);const ct=new Ge;ct.moveTo(0,-2.1),ct.lineTo(q*4.85,.2),ct.lineTo(q*4.85,1.6),ct.lineTo(q*.1,2.65),ct.closePath(),i.add(Pn(ct,a,.2,q*1.08,.1,-.25));const it=new ft(new Xt(.55,.22,2.3),c);it.position.set(q*3.1,.11,.4),it.rotation.y=q*-.45,i.add(it);const dt=new Ge;dt.moveTo(0,-.35),dt.lineTo(q*2.3,.75),dt.lineTo(q*2.15,1.65),dt.lineTo(0,1.25),dt.closePath(),i.add(Pn(dt,o,.12,q*.9,.05,3.2));const at=new Ge;at.moveTo(0,0),at.lineTo(1.65,0),at.lineTo(2.25,1.95),at.lineTo(1.2,1.95),at.closePath(),Bs(i,a,c,at,q*.98,.35,2.3,q*-.38,1.85,1.65,1)}u.push(Os(i,0,.04,5.05,.88,h,4.1)),p=5.95,g=1.6}else if(s==="su57"){const vt=new ft(new Xt(3.4,.72,9.8),a);vt.position.set(0,0,.2),i.add(vt);for(const X of[-1,1]){const Q=new ft(new Xt(1.12,.84,7.6),o);Q.position.set(X*1.15,-.05,1.25),i.add(Q);const E=new ft(new Xt(.96,.68,3.2),l);E.position.set(X*1.15,-.22,-1.6),i.add(E)}const ut=new Fe(.74,4.9,6);ut.rotateX(-Math.PI/2),ut.scale(1.22,.56,1);const Et=new ft(ut,l);Et.position.set(0,-.02,-6.9),i.add(Et),f(.78,.68,3.1,.54,-2.35);for(const X of[-1,1]){const Q=new Ge;Q.moveTo(0,-3.9),Q.lineTo(X*5.95,1),Q.lineTo(X*5.95,2.25),Q.lineTo(X*.2,3.35),Q.closePath(),i.add(Pn(Q,a,.14,X*1.35,.04,-.15));const E=new ft(new Xt(.42,.17,3.2),c);E.position.set(X*3.85,.05,.72),E.rotation.y=X*-.62,i.add(E);const q=new Ge;q.moveTo(0,-.5),q.lineTo(X*2.85,1),q.lineTo(X*2.6,1.85),q.lineTo(0,1.35),q.closePath(),i.add(Pn(q,o,.1,X*1.48,-.02,3.85));const j=new Ge;j.moveTo(0,0),j.lineTo(1.55,0),j.lineTo(2.1,1.75),j.lineTo(1.05,1.75),j.closePath(),Bs(i,a,c,j,X*1.72,.22,2.95,X*-.48,1.65,1.45,.95),u.push(Os(i,X*1.15,-.02,5.45,.56,h,3.9))}p=7.3,g=2.4}else{const vt=new Xt(2.15,.92,11.2),ut=vt.attributes.position;for(let q=0;q<ut.count;q++)ut.getZ(q)<-1&&ut.setX(q,ut.getX(q)*.58);vt.computeVertexNormals();const Et=new ft(vt,a);Et.position.set(0,0,-.2),i.add(Et);const X=new ft(new Xt(.98,.48,6.2),o);X.position.set(0,.55,1),i.add(X);const Q=new Fe(.7,4.9,6);Q.rotateX(-Math.PI/2),Q.scale(1.02,.6,1);const E=new ft(Q,l);E.position.set(0,-.03,-8),i.add(E),f(.78,.72,2.8,.58,-3.15);for(const q of[-1,1]){const j=new ft(new Xt(.84,.74,4.8),l);j.position.set(q*1.12,-.1,-1.2),i.add(j);const ct=new Ge;ct.moveTo(0,-.5),ct.lineTo(q*2.15,.55),ct.lineTo(q*1.95,1.25),ct.lineTo(0,1.1),ct.closePath();const it=Pn(ct,o,.1,q*.92,.14,-3.3);it.rotation.x=.06,i.add(it);const dt=new Ge;dt.moveTo(0,-3.2),dt.lineTo(q*5.35,2.35),dt.lineTo(q*5.35,3),dt.lineTo(0,3.2),dt.closePath(),i.add(Pn(dt,a,.15,q*.94,.02,1.1));const at=new ft(new Xt(.42,.18,2.9),c);at.position.set(q*2.9,.04,1.65),at.rotation.y=q*-.78,i.add(at);const T=new Ge;T.moveTo(0,0),T.lineTo(1.85,0),T.lineTo(2.4,2.15),T.lineTo(1.25,2.15),T.closePath(),Bs(i,a,c,T,q*1.05,.25,3.05,q*-.45,2.02,1.75,1),u.push(Os(i,q*.64,.02,5.55,.5,h,4.4))}p=6.32,g=4.15,v=-5}const b=new Ui(.09,6,6),y=new ft(b,new ae({color:"#ff3838"}));y.position.set(-p,.04,g-.5),i.add(y);const x=new ft(b,new ae({color:"#38ff88"}));x.position.set(p,.04,g-.5),i.add(x);const L=new de;L.position.set(-p,.04,g),i.add(L);const P=new de;P.position.set(p,.04,g),i.add(P);const A=new de;A.position.set(m,.05,v),i.add(A);const D=new Fe(.32,1.9,6);D.rotateX(-Math.PI/2);const S=new ae({color:"#ffe07d",transparent:!0,opacity:0,blending:Xe,depthWrite:!1}),_=new ft(D,S);_.position.set(m,.05,v-.7),i.add(_);const C=new tc("#ffd060",0,14,2);C.position.set(m,.05,v-.5),i.add(C);const N=new Ne,U=new Le({color:"#1b222a",metalness:.72,roughness:.45}),G=new ft(new Xa(.82,.028,6,18,Math.PI),U);G.position.set(0,-.05,-.82),N.add(G);const k=new ft(new Xt(1.65,.09,.14),U);k.position.set(0,-.34,-.9),N.add(k);for(const vt of[-1,1]){const ut=new ft(new Xt(.08,.08,1.2),U);ut.position.set(vt*.78,-.36,-.35),N.add(ut);const Et=new ft(new Xt(.032,.72,.04),U);Et.position.set(vt*.52,.02,-.82),Et.rotation.z=vt*.52,Et.rotation.x=.25,N.add(Et)}const B=new ft(new Xt(.95,.16,.5),U);B.position.set(0,-.44,-.86),N.add(B);const Y=new ft(new on(.46,.34),new ae({color:"#58ffa8",transparent:!0,opacity:.06,side:Ee,depthWrite:!1}));Y.position.set(0,-.09,-.78),N.add(Y),N.visible=!1,n.add(N);const z=new Fe(4.8,7.6,28,1,!0);z.rotateX(-Math.PI/2);const tt=new Be({transparent:!0,depthWrite:!1,side:Ee,blending:Xe,uniforms:{uTime:{value:0},uIntensity:{value:0}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vNormalV;
      void main() {
        vUv = uv;
        vNormalV = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uIntensity;
      varying vec2 vUv;
      varying vec3 vNormalV;

      void main() {
        if (uIntensity <= 0.005) discard;
        // Soft shimmering leading edge + fade toward rear skirt
        float rim = smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.15, vUv.y);
        float streak = 0.65 + 0.35 * sin(vUv.x * 48.0 + uTime * 22.0) * cos(vUv.y * 18.0 - uTime * 14.0);
        float fresnel = pow(1.0 - abs(vNormalV.z), 1.4);
        float alpha = rim * streak * (0.42 + fresnel * 0.58) * uIntensity;
        vec3 col = mix(vec3(0.84, 0.94, 1.0), vec3(1.0, 1.0, 1.0), fresnel);
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.72));
      }
    `}),st=new ft(z,tt);st.position.set(0,.08,1.6),st.visible=!1,i.add(st);const pt=new Be({transparent:!0,depthWrite:!1,side:Ee,blending:Xe,uniforms:{uTime:{value:0},uIntensity:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uIntensity;
      varying vec2 vUv;
      void main() {
        if (uIntensity <= 0.005) discard;
        float edge = sin(vUv.x * 3.14159) * smoothstep(0.0, 0.35, vUv.y) * smoothstep(1.0, 0.1, vUv.y);
        float wisps = 0.65 + 0.35 * sin(vUv.y * 16.0 - uTime * 18.0 + vUv.x * 9.0);
        gl_FragColor = vec4(0.92, 0.97, 1.0, edge * wisps * uIntensity * 0.58);
      }
    `}),It=new Ne;for(const vt of[-1,1]){const ut=new on(4.4,5.2,1,1);ut.rotateX(-Math.PI/2);const Et=new ft(ut,pt);Et.position.set(vt*2.8,.38,.85),Et.rotation.z=vt*-.06,Et.rotation.y=vt*.25,It.add(Et)}It.visible=!1,i.add(It);let Ft=.35,Z=0,rt=0,xt=0;return{root:n,airframe:i,cockpitFrame:N,leftWingtipAnchor:L,rightWingtipAnchor:P,muzzleAnchor:A,muzzleFlash:_,muzzleLight:C,afterburners:u,updateEffects:(vt,ut,Et,X,Q=.7,E=0)=>{const q=Et?1.55:.12+ut*.58;Ft+=(q-Ft)*Math.min(1,X*10);const j=.9+Math.sin(vt*48)*.07+Math.cos(vt*73)*.05;for(const dt of u){const at=Ft*j,T=Et?1.18:.65+ut*.32;dt.outer.scale.set(T,T,Math.max(.05,at)),dt.inner.scale.set(T*.9,T*.9,Math.max(.05,at*.95));const M=dt.outer.material,V=dt.inner.material,$=dt.ring.material;M.color.set(Et?"#ff9130":"#ff6a1a"),M.opacity=Math.min(.88,.25+Ft*.45),V.color.set(Et?"#dff4ff":"#ffe8a8"),V.opacity=Math.min(.95,.2+Ft*.52),$.opacity=.35+Ft*.4,dt.light.intensity=Et?4.5*j:ut*1.4,dt.light.color.set(Et?"#8bd0ff":"#ff8f3a")}const ct=Math.abs(Q-1),it=ct<.065?Math.max(0,1-ct/.065):0;if(rt=ue.damp(rt,it,11,X),tt.uniforms.uTime.value=vt,tt.uniforms.uIntensity.value=rt,st.visible=rt>.015,st.visible){const dt=.85+rt*.38;st.scale.set(dt,dt,.9+rt*.35)}if(xt=ue.damp(xt,Math.max(0,Math.min(1,E)),8.5,X),pt.uniforms.uTime.value=vt,pt.uniforms.uIntensity.value=xt,It.visible=xt>.02,Z>0){Z=Math.max(0,Z-X);const dt=Z/.05;S.opacity=dt*.95,_.scale.setScalar(.8+dt*.65),C.intensity=dt*5}else S.opacity=0,C.intensity=0},triggerMuzzleFlash:()=>{Z=.05}}}class C0{id;jetType;callsign;rig;position=new R;quaternion=new an;forward=new R(0,0,-1);up=new R(0,1,0);right=new R(1,0,0);velocity=new R;ai;leftContrail;rightContrail;alive=!0;hp=100;maxHp=100;speedKmh=840;scene;scaling;rollRate=0;pitchRate=0;yawRate=0;time=0;tmpInvQuat=new an;tmpQuat=new an;tmpEuler=new Je(0,0,0,"YXZ");tmpVec1=new R;tmpVec2=new R;worldUp=new R(0,1,0);constructor(t,e,n,i,r,a={agilityScale:1,accuracyScale:1,wave:1}){this.scene=t,this.id=e,this.jetType=n,this.callsign=r,this.scaling=a,this.ai=new x0(a),this.rig=Ra(n,{primaryColor:"#2d3138",accentColor:"#474c57",trimColor:"#191b20",stripeColor:"#ff2f2f"}),this.position.copy(i),this.rig.root.position.copy(i),t.add(this.rig.root),this.leftContrail=new js(48,.13,"#ffe9e6"),this.rightContrail=new js(48,.13,"#ffe9e6"),t.add(this.leftContrail.mesh),t.add(this.rightContrail.mesh),this.syncBasis()}syncBasis(){this.forward.set(0,0,-1).applyQuaternion(this.quaternion).normalize(),this.up.set(0,1,0).applyQuaternion(this.quaternion).normalize(),this.right.set(1,0,0).applyQuaternion(this.quaternion).normalize()}applyDamage(t){return this.alive?(this.hp-=t,this.hp<=0?(this.hp=0,this.destroy(),!0):!1):!1}destroy(){this.alive=!1,this.rig.root.visible=!1,this.leftContrail.mesh.visible=!1,this.rightContrail.mesh.visible=!1}update(t,e,n,i,r,a=null,o=!1){if(!this.alive)return null;this.time+=t;const l=this.ai.update(t,{position:this.position,velocity:this.velocity,forward:this.forward,isAlive:!0},[{position:e,velocity:n,forward:i,isAlive:!0}],r);let c=l.aimDirection.x,h=l.aimDirection.y,d=l.aimDirection.z;if(o&&(c=Math.cos(this.time*.2),h=0,d=Math.sin(this.time*.2),l.firePrimary=!1,l.fireMissile=!1),a){this.tmpVec1.copy(this.position).sub(a);const Y=this.tmpVec1.length(),z=1100;if(Y>0&&Y<z){this.tmpVec1.normalize();const tt=(1-Y/z)*1.5;c+=this.tmpVec1.x*tt,h+=this.tmpVec1.y*tt,d+=this.tmpVec1.z*tt;const st=Math.sqrt(c*c+h*h+d*d);st>0&&(c/=st,h/=st,d/=st)}}this.tmpInvQuat.copy(this.quaternion).invert(),this.tmpVec1.set(c,h,d);const u=this.tmpVec1.applyQuaternion(this.tmpInvQuat),p=Math.min(260,(this.scaling.wave-1)*35),g=(l.afterburner?1360:660+l.throttle*520)+p;this.speedKmh+=(g-this.speedKmh)*Math.min(1,t*.85);const v=Math.atan2(-u.x,-u.z),m=Math.hypot(u.x,u.z),f=Math.atan2(u.y,Math.max(1e-4,-u.z>0?-u.z:m)),b=this.tmpVec2.copy(this.worldUp).applyQuaternion(this.tmpInvQuat),y=Math.atan2(b.x,b.y),x=this.ai.state==="EVADE_MISSILE"||this.ai.state==="SCISSORS";let P=Math.max(-1,Math.min(1,v*2.9))*(x?1.38:1.18)-y;for(;P>Math.PI;)P-=Math.PI*2;for(;P<-Math.PI;)P+=Math.PI*2;const A=this.scaling.agilityScale*(x?1.28:1),D=1.95*A,S=1.15*A,_=.62*A;this.rollRate+=(Math.max(-D,Math.min(D,P*3.2))-this.rollRate)*Math.min(1,t*5.8),this.pitchRate+=(Math.max(-S,Math.min(S,f*2.6))-this.pitchRate)*Math.min(1,t*5.5),this.yawRate+=(Math.max(-_,Math.min(_,v*1.65))-this.yawRate)*Math.min(1,t*5.2);const C=Math.max(Oe,Te(this.position.x,this.position.z)),N=Math.max(Oe,Te(this.position.x+this.forward.x*180,this.position.z+this.forward.z*180)),U=this.position.y-Math.max(C,N);U<135&&this.forward.y<.12&&(this.pitchRate=Math.max(this.pitchRate,Math.max(0,(135-U)/95)*1.9)),this.tmpEuler.set(this.pitchRate*t,this.yawRate*t,this.rollRate*t,"YXZ"),this.tmpQuat.setFromEuler(this.tmpEuler),this.quaternion.multiply(this.tmpQuat).normalize(),this.syncBasis();const G=this.speedKmh*.22;this.velocity.copy(this.forward).multiplyScalar(G),this.position.addScaledVector(this.velocity,t);const k=Math.max(Oe,Te(this.position.x,this.position.z));this.position.y<k+60&&(this.position.y=k+60,this.forward.y<.08&&(this.tmpQuat.setFromAxisAngle(this.right,.18),this.quaternion.premultiply(this.tmpQuat).normalize(),this.syncBasis())),this.rig.root.position.copy(this.position),this.rig.root.quaternion.copy(this.quaternion),this.rig.updateEffects(this.time,l.throttle,l.afterburner,t),this.rig.leftWingtipAnchor.getWorldPosition(this.tmpVec1),this.rig.rightWingtipAnchor.getWorldPosition(this.tmpVec2);const B=x?.78:l.afterburner?.56:.24;return this.leftContrail.update(t,this.tmpVec1,this.right,B),this.rightContrail.update(t,this.tmpVec2,this.right,B),l}dispose(){this.scene.remove(this.rig.root),this.scene.remove(this.leftContrail.mesh),this.scene.remove(this.rightContrail.mesh)}}const gl=.24;class R0{jetId;spec;rig;position=new R(0,620,600);quaternion=new an;forward=new R(0,0,-1);up=new R(0,1,0);right=new R(1,0,0);velocity=new R(0,0,-1);leftContrail;rightContrail;speedKmh=920;throttle=.62;afterburner=!1;airbrake=!1;gForce=1;gearDown=!1;arrested=!1;mach=.75;cobraActive=!1;cobraTimer=0;cobraCooldown=0;wasSupersonic=!1;cannonHeat=0;cannonOverheated=!1;cannonCooldownTimer=0;missiles=6;maxMissiles=6;flares=10;maxFlares=10;hp=100;score=0;kills=0;wave=1;missileRegenTimer=0;scene;yawRate=0;pitchRate=0;rollRate=0;prevForward=new R(0,0,-1);smoothedG=1;time=0;tmpVec1=new R;tmpVec2=new R;tmpVec3=new R;tmpQuat=new an;tmpInvQuat=new an;tmpEuler=new Je(0,0,0,"YXZ");worldUp=new R(0,1,0);constructor(t,e="f22"){this.scene=t,this.jetId=e,this.spec=Qs[e],this.rig=Ra(e),t.add(this.rig.root),this.leftContrail=new js(68,.14,"#eef7ff"),this.rightContrail=new js(68,.14,"#eef7ff"),t.add(this.leftContrail.mesh),t.add(this.rightContrail.mesh),this.reset()}setJetModel(t){this.jetId!==t&&(this.scene.remove(this.rig.root),this.jetId=t,this.spec=Qs[t],this.rig=Ra(t),this.rig.root.position.copy(this.position),this.rig.root.quaternion.copy(this.quaternion),this.scene.add(this.rig.root),this.leftContrail.reset(),this.rightContrail.reset())}reset(t=!1){this.position.set(0,620,600),this.quaternion.identity(),this.speedKmh=940,this.throttle=.62,this.afterburner=!1,this.airbrake=!1,this.yawRate=0,this.pitchRate=0,this.rollRate=0,this.smoothedG=1,this.gForce=1,this.mach=.75,this.wasSupersonic=!1,this.cobraActive=!1,this.cobraTimer=0,this.cobraCooldown=0,this.cannonHeat=0,this.cannonOverheated=!1,this.cannonCooldownTimer=0,this.hp=100,t&&(this.missiles=this.maxMissiles,this.flares=this.maxFlares,this.score=0,this.kills=0,this.wave=1),this.syncBasis(),this.prevForward.copy(this.forward),this.rig.root.position.copy(this.position),this.rig.root.quaternion.copy(this.quaternion),this.leftContrail.reset(),this.rightContrail.reset()}resupplyWave(){this.missiles=Math.min(this.maxMissiles,this.missiles+3),this.flares=Math.min(this.maxFlares,this.flares+4),this.hp=Math.min(100,this.hp+30)}addCannonHeat(t){this.cannonHeat=Math.min(1,this.cannonHeat+t),this.cannonHeat>=1&&(this.cannonOverheated=!0,this.cannonCooldownTimer=1.8)}consumeMissile(){return this.missiles<=0?!1:(this.missiles--,!0)}consumeFlare(){return this.flares<=0?!1:(this.flares--,!0)}canPerformCobra(){return(this.jetId==="su57"||this.jetId==="f22")&&this.speedKmh<1120&&!this.cobraActive&&this.cobraCooldown<=0}triggerCobra(){return this.canPerformCobra()?(this.cobraActive=!0,this.cobraTimer=0,this.cobraCooldown=3.2,!0):!1}toggleLandingGear(){return this.gearDown=!this.gearDown,this.gearDown}arrest(t,e){this.arrested=!0,this.position.copy(t),this.quaternion.setFromUnitVectors(new R(0,0,-1),e),this.syncBasis(),this.speedKmh=0,this.velocity.set(0,0,0),this.throttle=0,this.afterburner=!1,this.airbrake=!1}relaunch(t){this.arrested=!1,this.throttle=.7,this.afterburner=!0,this.speedKmh=this.spec.minSpeedKmh,this.velocity.copy(t).multiplyScalar(this.speedKmh*gl),this.position.addScaledVector(new R(0,1,0),20),this.quaternion.setFromUnitVectors(new R(0,0,-1),t),this.syncBasis()}syncBasis(){this.forward.set(0,0,-1).applyQuaternion(this.quaternion).normalize(),this.up.set(0,1,0).applyQuaternion(this.quaternion).normalize(),this.right.set(1,0,0).applyQuaternion(this.quaternion).normalize()}update(t,e,n,i){this.time+=t,this.cobraCooldown=Math.max(0,this.cobraCooldown-t),this.cannonOverheated?(this.cannonCooldownTimer-=t,this.cannonHeat=Math.max(0,this.cannonHeat-t*.48),(this.cannonCooldownTimer<=0||this.cannonHeat<=.15)&&(this.cannonOverheated=!1)):e.fireCannon||(this.cannonHeat=Math.max(0,this.cannonHeat-t*.36)),this.missiles<this.maxMissiles&&e.active?(this.missileRegenTimer+=t,this.missileRegenTimer>=16&&(this.missileRegenTimer=0,this.missiles++)):this.missileRegenTimer=0;let r=0,a=Math.max(Oe,Te(this.position.x,this.position.z)),o=!1,l=!1;if(!this.arrested){e.active?(e.throttleUp&&(this.throttle=Math.min(1,this.throttle+t*.68)),e.throttleDown&&(this.throttle=Math.max(.05,this.throttle-t*.72)),this.airbrake=e.airbrake,this.afterburner=e.afterburner&&!this.airbrake,this.afterburner&&(this.throttle=Math.max(this.throttle,.92))):(this.airbrake=!1,this.afterburner=!1,this.throttle+=(.58-this.throttle)*t*2);const{minSpeedKmh:g,maxMilSpeedKmh:v,maxAbSpeedKmh:m,accelMultiplier:f,abAccelMultiplier:b}=this.spec;let x=((this.afterburner?m:g+(v-g)*this.throttle)-this.speedKmh)*(this.afterburner?1.02*b:.74*f);this.airbrake&&(x-=480),x-=this.forward.y*185,x-=Math.max(0,(this.smoothedG-1.5)*24),this.speedKmh=Math.max(g,Math.min(m,this.speedKmh+x*t)),this.tmpInvQuat.copy(this.quaternion).invert();const L=this.tmpVec1.copy(n).normalize().applyQuaternion(this.tmpInvQuat),P=Math.max(1e-4,-L.z>.001?-L.z:Math.hypot(L.x,L.z)),A=Math.atan2(-L.x,P),D=Math.atan2(L.y,P),S=ue.degToRad(1.5),_=(wt,mt)=>{const Mt=Math.abs(wt);return Mt<=mt?0:Math.sign(wt)*(Mt-mt)},C=_(A,S),N=_(D,S),U=this.tmpVec2.copy(this.worldUp).applyQuaternion(this.tmpInvQuat),G=Math.atan2(U.x,U.y),k=Math.max(0,Math.min(1,(.92-Math.abs(this.forward.y))/.25)),B=Math.abs(A),Y=ue.degToRad(68);let z=0;if(e.active&&B>ue.degToRad(2.2)){const wt=Math.min(1,(B-ue.degToRad(2.2))/ue.degToRad(26)),mt=wt*(2-wt);z=Math.sign(A)*mt*Y*k}let tt=z-G;for(;tt>Math.PI;)tt-=Math.PI*2;for(;tt<-Math.PI;)tt+=Math.PI*2;Math.abs(tt)<ue.degToRad(1.2)&&(tt=0);const st=(e.rollLeft?1:0)-(e.rollRight?1:0),pt=(e.yawLeft?1:0)-(e.yawRight?1:0);r=(this.speedKmh-g)/(m-g);const It=.92+Math.sin(Math.min(1,r*1.3)*Math.PI*.5)*.32,Ft=this.spec.rollRate,Z=this.spec.pitchRate,rt=this.spec.yawRate,xt=(wt,mt,Mt)=>{if(wt===0)return 0;const Yt=wt*mt;return Math.max(-Mt,Math.min(Mt,Yt))},ht=st!==0?st*Ft:e.active?xt(tt,3.6,Ft):xt(-G,2.2,Ft*.6),Dt=e.active?xt(N,2.85*It,Z):Math.cos(this.time*.2)*.012,vt=B>S?xt(C,1.95*It,rt*.72):0,ut=pt!==0?pt*rt:e.active?vt:0,Et=st!==0?11.5:9.5,X=Dt===0?11:8.5,Q=ut===0?12:8.2;this.cobraActive?(this.cobraTimer+=t,this.pitchRate=this.cobraTimer<.42?3.2:-1.85,this.rollRate=ue.damp(this.rollRate,0,8,t),this.yawRate=ue.damp(this.yawRate,0,8,t),this.speedKmh=Math.max(this.spec.minSpeedKmh,this.speedKmh-560*t),this.cobraTimer>=1.12&&(this.cobraActive=!1,this.cobraTimer=0)):(this.rollRate=ue.damp(this.rollRate,ht,Et,t),this.pitchRate=ue.damp(this.pitchRate,Dt,X,t),this.yawRate=ue.damp(this.yawRate,ut,Q,t)),ht===0&&Math.abs(this.rollRate)<.002&&(this.rollRate=0),Dt===0&&Math.abs(this.pitchRate)<.002&&(this.pitchRate=0),ut===0&&Math.abs(this.yawRate)<.002&&(this.yawRate=0);const E=Math.max(Oe,Te(this.position.x,this.position.z)),q=this.position.x+this.forward.x*160,j=this.position.z+this.forward.z*160,ct=Math.max(Oe,Te(q,j)),it=Math.max(E,ct),dt=this.position.y-it,at=24;if(dt<115&&this.forward.y<.08){const wt=Math.max(0,(115-dt)/90);this.pitchRate=Math.max(this.pitchRate,wt*1.9)}this.tmpEuler.set(this.pitchRate*t,this.yawRate*t,this.rollRate*t,"YXZ"),this.tmpQuat.setFromEuler(this.tmpEuler),this.quaternion.multiply(this.tmpQuat).normalize(),this.syncBasis();const T=this.speedKmh*gl;this.velocity.copy(this.forward).multiplyScalar(T),this.position.addScaledVector(this.velocity,t),a=Math.max(Oe,Te(this.position.x,this.position.z));const M=a+at;this.position.y<M&&(this.position.y=M,this.forward.y<.04&&(this.tmpQuat.setFromAxisAngle(this.right,.16),this.quaternion.premultiply(this.tmpQuat).normalize(),this.syncBasis())),this.position.y>4200&&(this.position.y=4200);const V=1225-Math.min(this.position.y,11e3)*.014;this.mach=this.speedKmh/V,o=this.mach>=1,l=o&&!this.wasSupersonic&&e.active,this.wasSupersonic=o;const $=this.prevForward.angleTo(this.forward),nt=t>1e-4?$/t:0;let J=Math.max(.2,Math.min(9.8,1+nt*(this.speedKmh/3.6)/24));this.cobraActive&&this.cobraTimer<.42?J=9.2:this.pitchRate<-.95&&(J=-1.6),this.smoothedG+=(J-this.smoothedG)*Math.min(1,t*6),this.gForce=this.smoothedG,this.prevForward.copy(this.forward)}this.arrested&&(this.speedKmh=0,this.mach=0,this.gForce=1,this.smoothedG=1);const c=Math.min(1,Math.max(0,(this.gForce-2.3)*.24)+(this.cobraActive?.95:0)+(this.mach>.94?.25:0));this.rig.root.position.copy(this.position),this.rig.root.quaternion.copy(this.quaternion),this.rig.airframe.visible=!i,this.rig.cockpitFrame.visible=i,this.rig.updateEffects(this.time,this.throttle,this.afterburner,t,this.mach,c);const h=Math.min(.9,Math.max(0,(r-.14)*.48)+Math.max(0,(this.gForce-1.9)*.22)+(this.afterburner?.26:0)+(this.cobraActive?.45:0));this.rig.leftWingtipAnchor.getWorldPosition(this.tmpVec1),this.rig.rightWingtipAnchor.getWorldPosition(this.tmpVec3),this.leftContrail.update(t,this.tmpVec1,this.right,h),this.rightContrail.update(t,this.tmpVec3,this.right,h),this.tmpEuler.setFromQuaternion(this.quaternion,"YXZ");let d=-ue.radToDeg(this.tmpEuler.y)%360;d<0&&(d+=360);const u=Math.max(0,this.position.y-a),p=u<90&&this.velocity.y<-6;return{jetName:this.spec.name,speedKmh:this.speedKmh,mach:this.mach,altitudeM:this.position.y,throttle:this.throttle,afterburner:this.afterburner,airbrake:this.airbrake,headingDeg:d,pitchDeg:ue.radToDeg(this.tmpEuler.x),rollDeg:ue.radToDeg(this.tmpEuler.z),gForce:this.gForce,agl:u,lowAltitudeWarning:u<125&&this.forward.y<.02,gpwsWarning:p,supersonic:o,justBrokeMach1:l,cobraActive:this.cobraActive,canCobra:this.canPerformCobra(),cannonHeat:this.cannonHeat,cannonOverheated:this.cannonOverheated,missiles:this.missiles,maxMissiles:this.maxMissiles,flares:this.flares,maxFlares:this.maxFlares,hp:this.hp,score:this.score,kills:this.kills,wave:this.wave}}}const oc=780;class P0{scene;bullets=[];missiles=[];flares=[];particles=[];shockwaves=[];bulletGeo=new Nn(.14,.14,9.5,5);playerBulletMat=new ae({color:"#ffe57a"});enemyBulletMat=new ae({color:"#ff5d42"});flareGeo=new Ui(.62,6,6);particleGeo=new Js(1,0);smokeGeo=new Js(.68,0);shockwaveGeo=new Wa(.82,1,28);missileBodyGeo=new Nn(.18,.2,3.2,6);missileBodyMat=new Le({color:"#e6edf5",metalness:.4,roughness:.35});missileFlameGeo=new Fe(.24,2.3,6);missileFlameMat=new ae({color:"#ff9436",transparent:!0,opacity:.92,blending:Xe,depthWrite:!1});tmpVec=new R;tmpVec2=new R;upAxis=new R(0,1,0);smokeTimer=0;maxBullets=120;maxFlares=32;maxParticles=160;maxShockwaves=12;constructor(t){this.scene=t,this.bulletGeo.rotateX(Math.PI/2),this.missileBodyGeo.rotateX(Math.PI/2),this.missileFlameGeo.rotateX(Math.PI/2),this.missileFlameGeo.translate(0,0,2.5)}spawnBullet(t,e,n,i){if(this.bullets.length>=this.maxBullets){const o=this.bullets.shift();o&&this.scene.remove(o.mesh)}const r=new ft(this.bulletGeo,i?this.playerBulletMat:this.enemyBulletMat);r.position.copy(t);const a=e.clone().normalize().multiplyScalar(oc).addScaledVector(n,.35);this.tmpVec.copy(t).add(a),r.lookAt(this.tmpVec),this.scene.add(r),this.bullets.push({mesh:r,position:r.position,velocity:a,life:0,maxLife:2.1,fromPlayer:i,damage:i?24:7})}spawnMissile(t,e,n,i,r){const a=new Ne,o=new ft(this.missileBodyGeo,this.missileBodyMat),l=new ft(this.missileFlameGeo,this.missileFlameMat);a.add(o),a.add(l),a.position.copy(t);const c=e.clone().normalize();a.lookAt(t.clone().add(c)),this.scene.add(a),this.missiles.push({mesh:a,position:a.position,velocity:c.clone().multiplyScalar(n+180),direction:c,target:i,life:0,maxLife:r?7.6:6.4,fromPlayer:r,speed:r?Math.max(n+350,635):Math.max(n+220,455),turnRate:r?2.75:1.4,flareDistracted:!1})}spawnFlares(t,e,n,i,r){const a=[{side:-1,spread:18,drop:12,color:"#fff9e0"},{side:1,spread:18,drop:12,color:"#fff9e0"},{side:-1,spread:34,drop:20,color:"#ffae42"},{side:1,spread:34,drop:20,color:"#ffae42"}];for(const o of a){const l=new ae({color:o.color,transparent:!0,opacity:.98}),c=new ft(this.flareGeo,l);if(c.position.copy(t).addScaledVector(e,o.side*1.6).addScaledVector(n,-3),this.scene.add(c),this.flares.length>=this.maxFlares){const d=this.flares.shift();d&&(this.scene.remove(d.mesh),d.mesh.material.dispose())}const h=i.clone().multiplyScalar(.42).addScaledVector(e,o.side*(o.spread+Math.random()*10)).add(new R(0,-(o.drop+Math.random()*6),0));this.flares.push({mesh:c,position:c.position,velocity:h,life:0,maxLife:2.9})}for(const o of this.missiles)(r&&!o.fromPlayer&&o.position.distanceTo(t)<1200||!r&&o.fromPlayer&&o.position.distanceTo(t)<760&&Math.random()<.45)&&(o.flareDistracted=!0)}spawnExplosion(t,e=1){const n=new ae({color:"#fff9d6",transparent:!0,opacity:.98,blending:Xe,depthWrite:!1}),i=new ft(this.particleGeo,n);i.position.copy(t),this.scene.add(i),this.particles.push({mesh:i,velocity:new R,life:0,maxLife:.34,startScale:2.4*e,endScale:13.5*e});const r=Math.round(18*e),a=["#fff4c4","#ff9d3b","#ff4720","#2e343d"];for(let o=0;o<r;o++){const l=o>=r*.62,c=new ae({color:l?a[3]:a[o%3],transparent:!0,opacity:l?.72:.96}),h=new ft(this.particleGeo,c);h.position.copy(t),this.scene.add(h);const d=(28+Math.random()*105)*e,u=new R(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1).normalize().multiplyScalar(d);if(this.particles.length>=this.maxParticles){const p=this.particles.shift();p&&(this.scene.remove(p.mesh),p.mesh.material.dispose())}this.particles.push({mesh:h,velocity:u,life:0,maxLife:(l?1.4:.78)+Math.random()*.45,startScale:(l?2.4:1.6)*e,endScale:(l?8.8:.25)*e})}for(let o=0;o<2;o++){const l=new ae({color:o===0?"#ffe5a3":"#ff8c42",transparent:!0,opacity:o===0?.85:.62,side:Ee,blending:Xe,depthWrite:!1}),c=new ft(this.shockwaveGeo,l);if(c.position.copy(t),o===0?c.rotation.set(Math.PI/2,0,Math.random()*Math.PI):c.rotation.set(.35,Math.random()*Math.PI,.2),this.scene.add(c),this.shockwaves.length>=this.maxShockwaves){const h=this.shockwaves.shift();h&&(this.scene.remove(h.mesh),h.mesh.material.dispose())}this.shockwaves.push({mesh:c,life:0,maxLife:o===0?.58:.72,maxScale:(o===0?36:26)*e})}}spawnHitSpark(t){for(let e=0;e<5;e++){const n=new ae({color:e===0?"#ffffff":"#ffb83b",transparent:!0,opacity:.96}),i=new ft(this.particleGeo,n);i.position.copy(t),this.scene.add(i);const r=new R(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1).normalize().multiplyScalar(36+Math.random()*52);this.particles.push({mesh:i,velocity:r,life:0,maxLife:.28+Math.random()*.14,startScale:1.15,endScale:.12})}}update(t){this.smokeTimer+=t;const e=this.smokeTimer>=.032;e&&(this.smokeTimer=0);for(let n=this.bullets.length-1;n>=0;n--){const i=this.bullets[n];i.life+=t,i.position.addScaledVector(i.velocity,t),(i.life>=i.maxLife||i.position.y<0)&&(this.scene.remove(i.mesh),this.bullets.splice(n,1))}for(let n=this.missiles.length-1;n>=0;n--){const i=this.missiles[n];if(i.life+=t,i.target&&i.target.alive&&!i.flareDistracted){this.tmpVec.copy(i.target.position).sub(i.position);const r=this.tmpVec.length(),a=Math.min(r/Math.max(i.speed,1),1.4);this.tmpVec2.copy(i.target.position).addScaledVector(i.target.velocity,a*.65).sub(i.position).normalize(),i.direction.lerp(this.tmpVec2,Math.min(1,t*i.turnRate*1.45)).normalize()}else i.flareDistracted&&(i.direction.y-=t*.38,i.direction.normalize());if(i.velocity.copy(i.direction).multiplyScalar(i.speed),i.position.addScaledVector(i.velocity,t),i.mesh.lookAt(this.tmpVec.copy(i.position).add(i.direction)),e&&this.particles.length<this.maxParticles){const r=new ae({color:i.fromPlayer?"#f0f7ff":"#ffe2d6",transparent:!0,opacity:.62}),a=new ft(this.smokeGeo,r);a.position.copy(i.position).addScaledVector(i.direction,-2.5),this.scene.add(a),this.particles.push({mesh:a,velocity:this.upAxis.clone().multiplyScalar(1.8),life:0,maxLife:.92,startScale:.85,endScale:3.4})}(i.life>=i.maxLife||i.position.y<2)&&(this.scene.remove(i.mesh),this.missiles.splice(n,1))}for(let n=this.flares.length-1;n>=0;n--){const i=this.flares[n];i.life+=t,i.velocity.y-=10.5*t,i.velocity.multiplyScalar(Math.pow(.84,t)),i.position.addScaledVector(i.velocity,t);const r=1-i.life/i.maxLife;if(i.mesh.scale.setScalar(.85+r*.75),i.mesh.material.opacity=Math.min(1,r*1.4),e&&this.particles.length<this.maxParticles){const a=new ae({color:"#fff6e0",transparent:!0,opacity:.58*r}),o=new ft(this.smokeGeo,a);o.position.copy(i.position),this.scene.add(o),this.particles.push({mesh:o,velocity:new R(0,3.2,0),life:0,maxLife:.72,startScale:.7,endScale:2.9})}(i.life>=i.maxLife||i.position.y<2)&&(this.scene.remove(i.mesh),i.mesh.material.dispose(),this.flares.splice(n,1))}for(let n=this.particles.length-1;n>=0;n--){const i=this.particles[n];i.life+=t;const r=Math.min(1,i.life/i.maxLife);i.mesh.position.addScaledVector(i.velocity,t),i.velocity.multiplyScalar(Math.pow(.4,t));const a=i.startScale+(i.endScale-i.startScale)*r;i.mesh.scale.setScalar(a),i.mesh.material.opacity=(1-r)*.85,i.life>=i.maxLife&&(this.scene.remove(i.mesh),i.mesh.material.dispose(),this.particles.splice(n,1))}for(let n=this.shockwaves.length-1;n>=0;n--){const i=this.shockwaves[n];i.life+=t;const r=Math.min(1,i.life/i.maxLife),a=1-Math.pow(1-r,3);i.mesh.scale.setScalar(1+a*i.maxScale),i.mesh.material.opacity=(1-r)*.85,i.life>=i.maxLife&&(this.scene.remove(i.mesh),i.mesh.material.dispose(),this.shockwaves.splice(n,1))}}clear(){for(const t of this.bullets)this.scene.remove(t.mesh);for(const t of this.missiles)this.scene.remove(t.mesh);for(const t of this.flares)this.scene.remove(t.mesh),t.mesh.material.dispose();for(const t of this.particles)this.scene.remove(t.mesh),t.mesh.material.dispose();for(const t of this.shockwaves)this.scene.remove(t.mesh),t.mesh.material.dispose();this.bullets.length=0,this.missiles.length=0,this.flares.length=0,this.particles.length=0,this.shockwaves.length=0}}class L0{root;hudLayer;startOverlay;aimReticle;noseReticle;fpmReticle;leadIndicator;leadLine;hitMarker;targetLayer;edgeLayer;rwrRingEl;rwrArrowsEl;gpwsEl;canopyGlassEl;machBadgeEl;pitchWrap;pitchInner;headingStrip;headingValue;speedScale;speedValue;machValue;altScale;altValue;throttleFill;throttlePct;abBadge;brkBadge;gValue;warningEl;lockBannerEl;gearIndicatorEl;carrierBeaconEl;trapBannerEl;trapBannerTitleEl;trapBannerSubEl;camModeEl;audioStateEl;muteBtnEl;jetNameEl;scoreEl;killsEl;waveEl;hpFillEl;vignetteEl;waveBannerEl;waveBannerTitleEl;waveBannerSubEl;gameOverOverlay;goScoreEl;goWaveEl;goKillsEl;goNewRecordEl;bestScoreEl;bestWaveEl;pauseOverlay;helpOverlay;heatFillEl;heatLabelEl;missileCountEl;missilePipsEl;flareCountEl;radarCanvas;radarCtx;targetPool=new Map;edgePool=new Map;hitTimer=0;trapBannerTimer=0;gearDown=!1;telemetryTimer=0;telemetryInterval=.055;KMH_TO_KT=.539957;M_TO_FT=3.28084;headingPxPerDeg=3.2;pitchPxPerDeg=5.2;speedPxPerUnit=.22;altPxPerUnit=.24;constructor(t,e,n,i){this.root=t;const r=A0.map(o=>{const l=Qs[o];return`
        <button class="jet-card ${o===e?"selected":""}" data-jet="${o}" type="button">
          <div class="jet-card-role">${l.role}</div>
          <div class="jet-card-name">${l.name}</div>
          <div class="jet-card-desc">${l.tagline}</div>
          <div class="stat-row"><span>SPD</span><div class="stat-bar"><div class="stat-bar-fill" style="width:${l.stats.speed}%"></div></div></div>
          <div class="stat-row"><span>AGL</span><div class="stat-bar"><div class="stat-bar-fill" style="width:${l.stats.agility}%"></div></div></div>
          <div class="stat-row"><span>LCK</span><div class="stat-bar"><div class="stat-bar-fill" style="width:${l.stats.lock}%"></div></div></div>
          <div class="stat-row"><span>ARM</span><div class="stat-bar"><div class="stat-bar-fill" style="width:${l.stats.armor}%"></div></div></div>
        </button>
      `}).join("");this.root.innerHTML=`
      <div class="hud-layer hidden" id="hud-layer">
        <div class="speed-vignette" id="speed-vignette"></div>
        <div class="canopy-glass" id="canopy-glass"></div>

        <!-- Projected target lock-on diamonds & off-screen directional arrows -->
        <div class="target-layer" id="target-layer"></div>
        <div class="target-layer" id="edge-layer"></div>

        <!-- Center Threat RWR Bearing Ring -->
        <div class="rwr-ring" id="rwr-ring">
          <div id="rwr-arrows"></div>
        </div>

        <!-- Smooth Anti-Aliased SVG Lead Pipper -->
        <div class="lead-indicator" id="lead-indicator">
          <svg viewBox="0 0 36 36" width="36" height="36">
            <circle cx="18" cy="18" r="13" fill="none" stroke="rgba(255, 224, 92, 0.94)" stroke-width="1.8" />
            <circle cx="18" cy="18" r="2.1" fill="rgba(255, 240, 160, 0.98)" />
            <line x1="18" y1="1" x2="18" y2="5" stroke="rgba(255, 224, 92, 0.9)" stroke-width="1.6" />
            <line x1="18" y1="31" x2="18" y2="35" stroke="rgba(255, 224, 92, 0.9)" stroke-width="1.6" />
            <line x1="1" y1="18" x2="5" y2="18" stroke="rgba(255, 224, 92, 0.9)" stroke-width="1.6" />
            <line x1="31" y1="18" x2="35" y2="18" stroke="rgba(255, 224, 92, 0.9)" stroke-width="1.6" />
          </svg>
        </div>

        <!-- Connector line between nose boresight & mouse aim reticle -->
        <svg class="lead-line">
          <line id="lead-line" x1="0" y1="0" x2="0" y2="0" stroke="rgba(242, 248, 255, 0.32)" stroke-width="1.2" stroke-dasharray="4 5" />
        </svg>

        <!-- Pitch Ladder -->
        <div class="pitch-ladder-wrap" id="pitch-wrap">
          <div class="pitch-ladder-inner" id="pitch-inner"></div>
        </div>

        <!-- Mouse Aim Reticle -->
        <div class="reticle-aim" id="reticle-aim">
          <svg viewBox="0 0 48 48" width="48" height="48">
            <circle cx="24" cy="24" r="15" fill="none" stroke="rgba(245, 250, 255, 0.92)" stroke-width="1.5" stroke-dasharray="8 6" />
            <circle cx="24" cy="24" r="2.2" fill="rgba(88, 255, 168, 0.96)" />
            <line x1="24" y1="2" x2="24" y2="8" stroke="rgba(245, 250, 255, 0.92)" stroke-width="1.5" />
            <line x1="24" y1="40" x2="24" y2="46" stroke="rgba(245, 250, 255, 0.92)" stroke-width="1.5" />
            <line x1="2" y1="24" x2="8" y2="24" stroke="rgba(245, 250, 255, 0.92)" stroke-width="1.5" />
            <line x1="40" y1="24" x2="46" y2="24" stroke="rgba(245, 250, 255, 0.92)" stroke-width="1.5" />
          </svg>
        </div>

        <!-- Plane Nose Crosshair -->
        <div class="reticle-nose" id="reticle-nose">
          <svg viewBox="0 0 34 34" width="34" height="34">
            <path d="M4 17 H12 L15 21 L19 13 L22 17 H30" fill="none" stroke="rgba(88, 255, 168, 0.94)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" />
          </svg>
        </div>

        <!-- Dynamic Velocity Vector (Flight Path Marker) -->
        <div class="reticle-fpm" id="reticle-fpm">
          <svg viewBox="0 0 30 30" width="30" height="30">
            <circle cx="15" cy="15" r="5" fill="none" stroke="rgba(76, 228, 255, 0.88)" stroke-width="1.4" />
            <line x1="3" y1="15" x2="10" y2="15" stroke="rgba(76, 228, 255, 0.88)" stroke-width="1.4" />
            <line x1="20" y1="15" x2="27" y2="15" stroke="rgba(76, 228, 255, 0.88)" stroke-width="1.4" />
            <line x1="15" y1="5" x2="15" y2="10" stroke="rgba(76, 228, 255, 0.88)" stroke-width="1.4" />
          </svg>
        </div>

        <div class="hit-marker" id="hit-marker"></div>

        <!-- Top Compass -->
        <div class="heading-tape">
          <div class="heading-strip" id="heading-strip"></div>
        </div>
        <div class="heading-caret">
          <div class="heading-caret-tri"></div>
          <span id="heading-value">000</span>
        </div>

        <!-- Carrier beacon / glideslope cue (shown on final approach) -->
        <div class="carrier-beacon" id="carrier-beacon">
          <span id="carrier-beacon-dist">--.-- NM</span>
          <span id="carrier-beacon-heading">HDG --°</span>
          <span id="carrier-beacon-cue" class="cue-off">--</span>
        </div>

        <!-- Left Vertical Airspeed Tape -->
        <div class="tape-widget left">
          <div class="tape-track">
            <div class="tape-scale" id="speed-scale"></div>
          </div>
          <div class="hud-tape-box speed">
            <div class="hud-tape-label">AIRSPEED</div>
            <div class="hud-tape-value" id="speed-value">920</div>
            <div class="hud-tape-sub" id="mach-value">KMH · M 0.74</div>
          </div>
        </div>

        <!-- Throttle Gauge -->
        <div class="throttle-panel">
          <div class="throttle-track">
            <div class="throttle-fill" id="throttle-fill"></div>
          </div>
          <div class="throttle-meta">
            <span>
              <span class="badge ab" id="badge-ab">AB</span>
              <span class="badge brk" id="badge-brk">BRK</span>
            </span>
            <span id="throttle-pct">THR 62%</span>
          </div>
        </div>

        <!-- Right Vertical Altitude Tape -->
        <div class="tape-widget right">
          <div class="tape-track">
            <div class="tape-scale" id="alt-scale"></div>
          </div>
          <div class="hud-tape-box altitude">
            <div class="hud-tape-label">ALTITUDE</div>
            <div class="hud-tape-value" id="alt-value">620</div>
            <div class="hud-tape-sub">FT MSL</div>
          </div>
        </div>

        <div class="gforce-panel" id="g-value">G +1.0</div>

        <!-- Landing gear / hook indicator -->
        <div class="gear-indicator" id="gear-indicator">GEAR UP</div>

        <!-- Top-left status -->
        <div class="hud-status-tl">
          <div class="status-chip"><strong id="jet-name">F-22 RAPTOR</strong></div>
          <div class="status-chip">CAM: <strong id="cam-mode">CHASE</strong></div>
          <button class="status-chip mute-btn" id="btn-mute" type="button">AUDIO: <strong id="audio-state">ON</strong> [V]</button>
          <div class="status-chip">
            <span>HULL</span>
            <div class="hp-bar-mini"><div class="hp-bar-mini-fill" id="hp-fill" style="width:100%"></div></div>
          </div>
        </div>

        <!-- Top-right wave / score / kills -->
        <div class="hud-status-tr">
          <div class="status-chip">WAVE <strong id="wave-val">1</strong></div>
          <div class="status-chip">KILLS <strong id="kills-val">0</strong></div>
          <div class="status-chip">SCORE <strong id="score-val">0</strong></div>
        </div>

        <!-- Wave Cleared Banner -->
        <div class="wave-banner" id="wave-banner">
          <div class="wave-banner-title" id="wave-banner-title">WAVE CLEARED</div>
          <div class="wave-banner-sub" id="wave-banner-sub">+HP · +MISSILES · +FLARES</div>
        </div>

        <!-- Carrier trap banner (brief ~2.5s) -->
        <div class="trap-banner" id="trap-banner">
          <div class="trap-banner-title" id="trap-banner-title">TRAP!</div>
          <div class="trap-banner-sub" id="trap-banner-sub">LANDED — REARMED & REPAIRED</div>
        </div>

        <!-- Warnings & Supersonic Badge -->
        <div class="supersonic-badge" id="mach-badge">MACH 1+</div>
        <div class="hud-warning" id="hud-warning">PULL UP · LOW ALTITUDE</div>
        <div class="gpws-chevron" id="gpws-chevron">
          <svg viewBox="0 0 64 26" width="56" height="22">
            <path d="M8 20 L32 4 L56 20" fill="none" stroke="rgba(255, 204, 72, 0.96)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>PULL UP</span>
        </div>
        <div class="lock-status-banner" id="lock-banner"></div>

        <!-- Bottom-left Circular Radar + Compact Key Legend -->
        <div class="radar-wrap">
          <div class="radar-frame">
            <canvas id="radar-canvas" width="296" height="296"></canvas>
            <div class="radar-label">3.0 KM</div>
          </div>
          <div class="controls-hint-compact">
            <span><kbd>LMB</kbd>/<kbd>SPC</kbd> GUN</span>
            <span><kbd>RMB</kbd>/<kbd>R</kbd> MSL</span>
            <span><kbd>F</kbd> FLARES</span>
            <span><kbd>W</kbd><kbd>S</kbd> THR · <kbd>SHF</kbd> AB</span>
            <span><kbd>A</kbd><kbd>D</kbd> ROLL · <kbd>Q</kbd><kbd>E</kbd> YAW</span>
            <span><kbd>C</kbd> CAM · <kbd>X</kbd> COBRA · <kbd>V</kbd> MUTE · <kbd>H</kbd> HELP</span>
          </div>
        </div>

        <!-- Bottom-right Weapons Status Panel -->
        <div class="weapon-panel">
          <div>
            <div class="weapon-row">
              <span class="weapon-label">M61A2 CANNON</span>
              <span class="weapon-val" id="heat-label">READY</span>
            </div>
            <div class="heat-track">
              <div class="heat-fill" id="heat-fill"></div>
            </div>
          </div>
          <div class="weapon-row">
            <span class="weapon-label">AIM-9X / AMRAAM</span>
            <span class="weapon-val" id="missile-count">6 / 6</span>
          </div>
          <div class="missile-pips" id="missile-pips"></div>
          <div class="weapon-row">
            <span class="weapon-label">FLARES [F]</span>
            <span class="weapon-val" id="flare-count">10 / 10</span>
          </div>
        </div>
      </div>

      <!-- Top Gun-inspired Hangar Start Screen over live 3D orbiting jet -->
      <div class="start-overlay" id="start-overlay">
        <div class="start-hero">
          <div class="title-kicker">AIR SUPERIORITY COMBAT SIMULATOR</div>
          <h1 class="title-main">MACH BREAK</h1>
          <div class="start-records">
            <span>BEST SCORE <strong id="best-score">${n.highScore}</strong></span>
            <span>·</span>
            <span>BEST WAVE <strong id="best-wave">${n.bestWave}</strong></span>
          </div>
        </div>
        <div class="start-bottom-dock">
          <div class="jet-grid" id="jet-grid">${r}</div>
          <div class="start-actions">
            <button class="btn-launch" id="btn-launch" type="button">LAUNCH SORTIE</button>
            <button class="btn-secondary" id="btn-start-help" type="button">CONTROLS [H]</button>
          </div>
        </div>
      </div>

      <!-- Pause Menu (ESC) -->
      <div class="modal-overlay" id="pause-overlay">
        <div class="modal-card">
          <div class="title-kicker">FLIGHT SUSPENDED</div>
          <h2 class="modal-title">PAUSED</h2>
          <div class="pause-buttons">
            <button class="btn-launch" id="btn-resume" type="button">RESUME</button>
            <button class="btn-secondary" id="btn-pause-help" type="button">CONTROLS [H]</button>
            <button class="btn-secondary" id="btn-pause-restart" type="button">RESTART SORTIE</button>
            <button class="btn-secondary" id="btn-hangar" type="button">RETURN TO HANGAR</button>
          </div>
        </div>
      </div>

      <!-- Controls Legend Overlay (H) -->
      <div class="modal-overlay" id="help-overlay">
        <div class="modal-card">
          <div class="title-kicker">FLIGHT MANUAL</div>
          <h2 class="modal-title">CONTROLS</h2>
          <div class="controls-table">
            <div class="ctrl-item"><span>Aim / Steer</span><kbd>MOUSE</kbd></div>
            <div class="ctrl-item"><span>Autocannon</span><kbd>LMB / SPC</kbd></div>
            <div class="ctrl-item"><span>Throttle Up</span><kbd>W</kbd></div>
            <div class="ctrl-item"><span>Fire Missile</span><kbd>RMB / R</kbd></div>
            <div class="ctrl-item"><span>Throttle Down</span><kbd>S</kbd></div>
            <div class="ctrl-item"><span>Deploy Flares</span><kbd>F</kbd></div>
            <div class="ctrl-item"><span>Afterburner</span><kbd>SHIFT</kbd></div>
            <div class="ctrl-item"><span>Camera View</span><kbd>C</kbd></div>
            <div class="ctrl-item"><span>Airbrake</span><kbd>CTRL</kbd></div>
            <div class="ctrl-item"><span>Mute Audio</span><kbd>V</kbd></div>
            <div class="ctrl-item"><span>Manual Roll</span><kbd>A / D</kbd></div>
            <div class="ctrl-item"><span>Pause Menu</span><kbd>ESC</kbd></div>
            <div class="ctrl-item"><span>Manual Yaw</span><kbd>Q / E</kbd></div>
            <div class="ctrl-item"><span>Cobra (Su57/F22)</span><kbd>X</kbd></div>
            <div class="ctrl-item"><span>Reset Position</span><kbd>BKSP</kbd></div>
          </div>
          <button class="btn-launch" id="btn-close-help" type="button">CLOSE [H]</button>
        </div>
      </div>

      <!-- Game Over Overlay -->
      <div class="gameover-overlay" id="gameover-overlay">
        <div class="title-kicker" style="color: var(--hud-red)">SIGNAL LOST</div>
        <h2 class="gameover-title">SHOT DOWN</h2>
        <div class="new-record-badge" id="go-new-record">NEW PERSONAL RECORD</div>
        <div class="gameover-stats">
          <div class="go-stat"><div class="go-stat-label">SCORE</div><div class="go-stat-val" id="go-score">0</div></div>
          <div class="go-stat"><div class="go-stat-label">WAVE</div><div class="go-stat-val" id="go-wave">1</div></div>
          <div class="go-stat"><div class="go-stat-label">KILLS</div><div class="go-stat-val" id="go-kills">0</div></div>
        </div>
        <div class="start-actions">
          <button class="btn-launch" id="btn-restart" type="button">RESTART SORTIE</button>
          <button class="btn-secondary" id="btn-go-hangar" type="button">HANGAR</button>
        </div>
      </div>
    `,this.hudLayer=this.root.querySelector("#hud-layer"),this.startOverlay=this.root.querySelector("#start-overlay"),this.aimReticle=this.root.querySelector("#reticle-aim"),this.noseReticle=this.root.querySelector("#reticle-nose"),this.fpmReticle=this.root.querySelector("#reticle-fpm"),this.leadIndicator=this.root.querySelector("#lead-indicator"),this.leadLine=this.root.querySelector("#lead-line"),this.hitMarker=this.root.querySelector("#hit-marker"),this.targetLayer=this.root.querySelector("#target-layer"),this.edgeLayer=this.root.querySelector("#edge-layer"),this.rwrRingEl=this.root.querySelector("#rwr-ring"),this.rwrArrowsEl=this.root.querySelector("#rwr-arrows"),this.gpwsEl=this.root.querySelector("#gpws-chevron"),this.canopyGlassEl=this.root.querySelector("#canopy-glass"),this.machBadgeEl=this.root.querySelector("#mach-badge"),this.pitchWrap=this.root.querySelector("#pitch-wrap"),this.pitchInner=this.root.querySelector("#pitch-inner"),this.headingStrip=this.root.querySelector("#heading-strip"),this.headingValue=this.root.querySelector("#heading-value"),this.speedScale=this.root.querySelector("#speed-scale"),this.speedValue=this.root.querySelector("#speed-value"),this.machValue=this.root.querySelector("#mach-value"),this.altScale=this.root.querySelector("#alt-scale"),this.altValue=this.root.querySelector("#alt-value"),this.throttleFill=this.root.querySelector("#throttle-fill"),this.throttlePct=this.root.querySelector("#throttle-pct"),this.abBadge=this.root.querySelector("#badge-ab"),this.brkBadge=this.root.querySelector("#badge-brk"),this.gValue=this.root.querySelector("#g-value"),this.warningEl=this.root.querySelector("#hud-warning"),this.lockBannerEl=this.root.querySelector("#lock-banner"),this.gearIndicatorEl=this.root.querySelector("#gear-indicator"),this.carrierBeaconEl=this.root.querySelector("#carrier-beacon"),this.trapBannerEl=this.root.querySelector("#trap-banner"),this.trapBannerTitleEl=this.root.querySelector("#trap-banner-title"),this.trapBannerSubEl=this.root.querySelector("#trap-banner-sub"),this.camModeEl=this.root.querySelector("#cam-mode"),this.audioStateEl=this.root.querySelector("#audio-state"),this.muteBtnEl=this.root.querySelector("#btn-mute"),this.jetNameEl=this.root.querySelector("#jet-name"),this.scoreEl=this.root.querySelector("#score-val"),this.killsEl=this.root.querySelector("#kills-val"),this.waveEl=this.root.querySelector("#wave-val"),this.hpFillEl=this.root.querySelector("#hp-fill"),this.vignetteEl=this.root.querySelector("#speed-vignette"),this.waveBannerEl=this.root.querySelector("#wave-banner"),this.waveBannerTitleEl=this.root.querySelector("#wave-banner-title"),this.waveBannerSubEl=this.root.querySelector("#wave-banner-sub"),this.gameOverOverlay=this.root.querySelector("#gameover-overlay"),this.goScoreEl=this.root.querySelector("#go-score"),this.goWaveEl=this.root.querySelector("#go-wave"),this.goKillsEl=this.root.querySelector("#go-kills"),this.goNewRecordEl=this.root.querySelector("#go-new-record"),this.bestScoreEl=this.root.querySelector("#best-score"),this.bestWaveEl=this.root.querySelector("#best-wave"),this.pauseOverlay=this.root.querySelector("#pause-overlay"),this.helpOverlay=this.root.querySelector("#help-overlay"),this.heatFillEl=this.root.querySelector("#heat-fill"),this.heatLabelEl=this.root.querySelector("#heat-label"),this.missileCountEl=this.root.querySelector("#missile-count"),this.missilePipsEl=this.root.querySelector("#missile-pips"),this.flareCountEl=this.root.querySelector("#flare-count"),this.radarCanvas=this.root.querySelector("#radar-canvas"),this.radarCtx=this.radarCanvas.getContext("2d"),this.buildHeadingTicks(),this.buildPitchLadder(),this.buildVerticalTapes();const a=this.root.querySelectorAll(".jet-card");a.forEach(o=>{o.addEventListener("click",()=>{const l=o.dataset.jet;a.forEach(c=>c.classList.toggle("selected",c===o)),i.onSelectJet(l)})}),this.root.querySelector("#btn-launch").addEventListener("click",()=>i.onStart()),this.root.querySelector("#btn-start-help").addEventListener("click",()=>i.onToggleHelp()),this.root.querySelector("#btn-resume").addEventListener("click",()=>i.onResume()),this.root.querySelector("#btn-pause-help").addEventListener("click",()=>i.onToggleHelp()),this.root.querySelector("#btn-pause-restart").addEventListener("click",()=>i.onRestart()),this.root.querySelector("#btn-hangar").addEventListener("click",()=>i.onReturnHangar()),this.root.querySelector("#btn-close-help").addEventListener("click",()=>i.onToggleHelp()),this.root.querySelector("#btn-restart").addEventListener("click",()=>i.onRestart()),this.root.querySelector("#btn-go-hangar").addEventListener("click",()=>i.onReturnHangar()),this.muteBtnEl.addEventListener("click",()=>i.onToggleMute())}buildHeadingTicks(){const t={0:"N",45:"NE",90:"E",135:"SE",180:"S",225:"SW",270:"W",315:"NW"},e=document.createDocumentFragment();for(let n=-180;n<=540;n+=5){const i=(n%360+360)%360,r=i%15===0,a=document.createElement("div");if(a.className=r?"heading-tick major":"heading-tick",a.style.left=`${n*this.headingPxPerDeg}px`,r){const l=document.createElement("span");l.textContent=t[i]??i.toString().padStart(3,"0"),a.appendChild(l)}const o=document.createElement("div");o.className="heading-tick-bar",a.appendChild(o),e.appendChild(a)}this.headingStrip.appendChild(e)}buildPitchLadder(){const t=document.createDocumentFragment();for(let e=-80;e<=80;e+=10){const n=document.createElement("div");n.className="pitch-rung",e===0&&n.classList.add("horizon"),e<0&&n.classList.add("negative"),n.style.top=`${-e*this.pitchPxPerDeg}px`;const i=document.createElement("span");i.className="pitch-rung-label",i.textContent=e===0?"":Math.abs(e).toString();const r=document.createElement("div");r.className="pitch-rung-line left";const a=document.createElement("div");a.style.width="30px";const o=document.createElement("div");o.className="pitch-rung-line right";const l=document.createElement("span");l.className="pitch-rung-label",l.textContent=e===0?"":Math.abs(e).toString(),n.append(i,r,a,o,l),t.appendChild(n)}this.pitchInner.appendChild(t)}buildVerticalTapes(){const t=document.createDocumentFragment();for(let n=0;n<=1600;n+=50){const i=document.createElement("div");i.className="tape-tick",i.style.top=`${-n*this.speedPxPerUnit}px`,i.innerHTML=`<span>${n%200===0?n:""}</span><div class="tape-tick-line"></div>`,t.appendChild(i)}this.speedScale.appendChild(t);const e=document.createDocumentFragment();for(let n=0;n<=15e3;n+=200){const i=document.createElement("div");i.className="tape-tick",i.style.top=`${-n*this.altPxPerUnit}px`,i.innerHTML=`<div class="tape-tick-line"></div><span>${n%200===0?n:""}</span>`,e.appendChild(i)}this.altScale.appendChild(e)}setStarted(t){this.startOverlay.classList.toggle("dismissed",t),this.hudLayer.classList.toggle("hidden",!t)}setCameraMode(t){this.camModeEl.textContent=t==="cockpit"?"COCKPIT":"CHASE",this.pitchWrap.classList.toggle("cockpit",t==="cockpit"),this.canopyGlassEl.classList.toggle("active",t==="cockpit")}setMuted(t){this.audioStateEl.textContent=t?"MUTED":"ON",this.muteBtnEl.classList.toggle("muted",t)}setLandingGear(t){this.gearDown=t,this.gearIndicatorEl.textContent=t?"GEAR DOWN · HOOK ARMED":"GEAR UP",this.gearIndicatorEl.classList.toggle("gear-down",t),this.gearIndicatorEl.classList.toggle("gear-up",!t)}showTrapBanner(){this.trapBannerTitleEl.textContent="TRAP!",this.trapBannerSubEl.textContent="LANDED — REARMED & REPAIRED",this.trapBannerEl.classList.add("active"),this.trapBannerTimer=2.5}updateTrapBanner(t){this.trapBannerTimer>0&&(this.trapBannerTimer=Math.max(0,this.trapBannerTimer-t),this.trapBannerTimer<=0&&this.trapBannerEl.classList.remove("active"))}showWaveBanner(t,e){this.waveBannerTitleEl.textContent=t,this.waveBannerSubEl.textContent=e,this.waveBannerEl.classList.add("active")}hideWaveBanner(){this.waveBannerEl.classList.remove("active")}setRecords(t,e){this.bestScoreEl.textContent=t.toString(),this.bestWaveEl.textContent=e.toString()}setPaused(t){this.pauseOverlay.classList.toggle("active",t)}setHelpVisible(t){this.helpOverlay.classList.toggle("active",t)}showGameOver(t,e,n,i){this.goScoreEl.textContent=t.toString(),this.goWaveEl.textContent=e.toString(),this.goKillsEl.textContent=n.toString(),this.goNewRecordEl.classList.toggle("active",i),this.gameOverOverlay.classList.add("active")}hideGameOver(){this.gameOverOverlay.classList.remove("active")}flashHitMarker(t,e){this.hitTimer=.14,this.hitMarker.style.left=`${t}px`,this.hitMarker.style.top=`${e}px`,this.hitMarker.classList.add("active")}drawRadar(t,e){const n=this.radarCtx,i=this.radarCanvas.width,r=i*.5,a=i*.5,o=i*.46;n.clearRect(0,0,i,i),n.strokeStyle="rgba(88, 255, 168, 0.22)",n.lineWidth=1.5;for(const c of[.33,.66,1])n.beginPath(),n.arc(r,a,o*c,0,Math.PI*2),n.stroke();n.beginPath(),n.moveTo(r-o,a),n.lineTo(r+o,a),n.moveTo(r,a-o),n.lineTo(r,a+o),n.stroke(),n.fillStyle="rgba(88, 255, 168, 0.08)",n.beginPath(),n.moveTo(r,a),n.arc(r,a,Math.min(o,e/3e3*o),-Math.PI*.5-.34,-Math.PI*.5+.34),n.closePath(),n.fill(),n.fillStyle="rgba(88, 255, 168, 0.96)",n.beginPath(),n.moveTo(r,a-10),n.lineTo(r+7,a+8),n.lineTo(r,a+4),n.lineTo(r-7,a+8),n.closePath(),n.fill();const l=3e3;for(const c of t){const h=c.relX/l,d=c.relZ/l,u=Math.hypot(h,d),p=u>.94?.94/u:1,g=r+h*p*o,v=a+d*p*o;c.kind==="enemy"?(n.fillStyle="#ff4f4f",n.strokeStyle="#ffd2d2",n.lineWidth=1.2,n.beginPath(),n.moveTo(g,v-6),n.lineTo(g+6,v),n.lineTo(g,v+6),n.lineTo(g-6,v),n.closePath(),n.fill(),n.stroke()):(n.fillStyle="#ffc848",n.beginPath(),n.arc(g,v,4.5,0,Math.PI*2),n.fill())}}update(t,e,n,i,r,a,o,l,c,h,d,u,p,g,v,m,f=[],b=null){this.hitTimer>0&&(this.hitTimer=Math.max(0,this.hitTimer-t),this.hitTimer<=0&&this.hitMarker.classList.remove("active")),this.aimReticle.style.left=`${n}px`,this.aimReticle.style.top=`${i}px`,this.noseReticle.style.left=`${r}px`,this.noseReticle.style.top=`${a}px`,this.noseReticle.style.opacity=o?"1":"0",this.fpmReticle.style.left=`${l}px`,this.fpmReticle.style.top=`${c}px`,this.fpmReticle.style.opacity=h?"0.88":"0",o?(this.leadLine.setAttribute("x1",r.toFixed(1)),this.leadLine.setAttribute("y1",a.toFixed(1)),this.leadLine.setAttribute("x2",n.toFixed(1)),this.leadLine.setAttribute("y2",i.toFixed(1)),this.leadLine.style.opacity=Math.hypot(n-r,i-a)>18?"1":"0"):this.leadLine.style.opacity="0",u.visible?(this.leadIndicator.style.left=`${u.x}px`,this.leadIndicator.style.top=`${u.y}px`,this.leadIndicator.style.opacity="1"):this.leadIndicator.style.opacity="0";const y=window.innerWidth||1,x=window.innerHeight||1,L=y*.5,P=x*.5,A=Math.max(46,L-54),D=Math.max(46,P-54),S=new Set;for(const k of d){S.add(k.id);let B=this.targetPool.get(k.id);B||(B=document.createElement("div"),B.className="target-box",B.innerHTML=`
          <div class="target-diamond"></div>
          <div class="target-meta"><span class="t-call"></span><br/><span class="t-dist"></span></div>
          <div class="target-hp"><div class="target-hp-fill"></div></div>
        `,this.targetLayer.appendChild(B),this.targetPool.set(k.id,B));const Y=k.visible&&k.screenX>24&&k.screenX<y-24&&k.screenY>24&&k.screenY<x-24;B.style.display=Y?"flex":"none",Y&&(B.style.left=`${k.screenX}px`,B.style.top=`${k.screenY}px`,B.className=`target-box ${k.lockState}`,B.querySelector(".t-call").textContent=k.lockState==="locked"?"LOCKED":k.callsign,B.querySelector(".t-dist").textContent=`${Math.round(k.distanceM)}m`,B.querySelector(".target-hp-fill").style.width=`${Math.max(0,k.hpRatio*100)}%`);let z=this.edgePool.get(k.id);if(z||(z=document.createElement("div"),z.className="edge-arrow",this.edgeLayer.appendChild(z),this.edgePool.set(k.id,z)),!Y&&k.edgeAngle!==void 0){const tt=Math.sin(k.edgeAngle),st=-Math.cos(k.edgeAngle),pt=Math.min(Math.abs(tt)>.001?A/Math.abs(tt):9999,Math.abs(st)>.001?D/Math.abs(st):9999);z.style.display="block",z.style.left=`${L+tt*pt-7}px`,z.style.top=`${P+st*pt-6.5}px`,z.style.transform=`rotate(${k.edgeAngle*180/Math.PI}deg)`,z.classList.toggle("locked",k.lockState==="locked")}else z.style.display="none"}for(const[k,B]of this.targetPool.entries())S.has(k)||(B.remove(),this.targetPool.delete(k));for(const[k,B]of this.edgePool.entries())S.has(k)||(B.remove(),this.edgePool.delete(k));if(this.rwrRingEl.classList.toggle("active",f.length>0),f.length>0){let k="";for(let B=0;B<f.length;B++){const Y=f[B].angleRad*180/Math.PI;k+=`<div class="rwr-arrow" style="transform: rotate(${Y}deg) translate(-7px, -124px);"></div>`}this.rwrArrowsEl.innerHTML=k}if(this.telemetryTimer+=t,this.telemetryTimer<this.telemetryInterval)return;if(this.telemetryTimer=0,this.gearIndicatorEl.style.display=this.gearDown?"block":"none",b){const{distanceNm:k,headingDiffDeg:B,cue:Y}=b;this.carrierBeaconEl.style.display="block",this.carrierBeaconEl.querySelector("#carrier-beacon-dist").textContent=k.toFixed(2)+" NM";const z=this.carrierBeaconEl.querySelector("#carrier-beacon-cue");z.textContent=Y??"--",z.className=`cue-${Y??"off"}`;const tt=this.carrierBeaconEl.querySelector("#carrier-beacon-heading");tt&&(tt.textContent=`HDG ${Math.round(B)}°`)}else this.carrierBeaconEl.style.display="none";this.updateTrapBanner(t);const _=Math.round(e.headingDeg)%360;this.headingValue.textContent=_.toString().padStart(3,"0"),this.headingStrip.style.transform=`translateX(${-e.headingDeg*this.headingPxPerDeg}px)`,this.pitchInner.style.transform=`rotate(${-e.rollDeg}deg) translateY(${e.pitchDeg*this.pitchPxPerDeg}px)`;const C=e.speedKmh*this.KMH_TO_KT;this.speedValue.textContent=Math.round(C).toString()+" KT",this.machValue.textContent=`M ${e.mach.toFixed(2)}`,this.speedScale.style.transform=`translateY(${C*this.speedPxPerUnit}px)`;const N=e.altitudeM*this.M_TO_FT;this.altValue.textContent=Math.round(N).toString()+" FT",this.altScale.style.transform=`translateY(${N*this.altPxPerUnit}px)`;const U=Math.round(e.throttle*100);this.throttleFill.style.width=`${e.afterburner?100:U}%`,this.throttleFill.classList.toggle("ab",e.afterburner),this.throttleFill.classList.toggle("brake",e.airbrake&&!e.afterburner),this.throttlePct.textContent=e.afterburner?"MAX AB":`THR ${U}%`,this.abBadge.classList.toggle("active",e.afterburner),this.brkBadge.classList.toggle("active",e.airbrake),this.gValue.textContent=`G +${e.gForce.toFixed(1)}`,this.gValue.style.color=e.gForce>6.8?"var(--hud-amber)":"var(--hud-cyan)",this.jetNameEl.textContent=e.jetName.toUpperCase(),this.waveEl.textContent=e.wave.toString(),this.killsEl.textContent=e.kills.toString(),this.scoreEl.textContent=e.score.toString(),this.hpFillEl.style.width=`${Math.max(0,e.hp)}%`,this.hpFillEl.style.background=e.hp<35?"var(--hud-red)":e.hp<65?"var(--hud-amber)":"var(--hud-green)",this.heatFillEl.style.width=`${Math.round(e.cannonHeat*100)}%`,this.heatFillEl.classList.toggle("overheat",e.cannonOverheated),this.heatLabelEl.textContent=e.cannonOverheated?"OVERHEAT":`${Math.round(e.cannonHeat*100)}%`,this.heatLabelEl.classList.toggle("empty",e.cannonOverheated),this.missileCountEl.textContent=`${e.missiles} / ${e.maxMissiles}`,this.missileCountEl.classList.toggle("empty",e.missiles===0),this.missilePipsEl.children.length!==e.maxMissiles&&(this.missilePipsEl.innerHTML=Array.from({length:e.maxMissiles},()=>'<div class="missile-pip"></div>').join("")),Array.from(this.missilePipsEl.children).forEach((k,B)=>{k.classList.toggle("used",B>=e.missiles)}),this.flareCountEl.textContent=`${e.flares} / ${e.maxFlares}`,this.flareCountEl.classList.toggle("empty",e.flares===0),this.gpwsEl.classList.toggle("active",e.gpwsWarning&&!m),this.machBadgeEl.classList.toggle("active",e.supersonic||e.cobraActive),this.machBadgeEl.textContent=e.cobraActive?"COBRA · POST-STALL":`MACH ${e.mach.toFixed(2)}`,m?(this.warningEl.textContent="MISSILE INCOMING · PRESS [F] FLARES",this.warningEl.classList.add("active")):e.lowAltitudeWarning&&!e.gpwsWarning?(this.warningEl.textContent="LOW ALTITUDE · TERRAIN",this.warningEl.classList.add("active")):this.warningEl.classList.remove("active"),v==="locked"?(this.lockBannerEl.textContent="LOCKED · [RMB / R] FIRE",this.lockBannerEl.className="lock-status-banner locked"):v==="locking"?(this.lockBannerEl.textContent="ACQUIRING LOCK...",this.lockBannerEl.className="lock-status-banner locking"):this.lockBannerEl.className="lock-status-banner";const G=Math.min(.85,(e.afterburner?.38:0)+Math.max(0,(e.gForce-3.5)*.1));this.vignetteEl.style.opacity=G.toFixed(2),this.drawRadar(p,g)}}class D0{camera;mode="chase";chasePos=new R;chaseLookAt=new R;chaseUp=new R(0,1,0);currentFov=62;initialized=!1;shakeTime=0;orbitAngle=.65;shockwaveTimer=0;shockwaveStrength=0;tmpTargetPos=new R;tmpLookTarget=new R;tmpUpTarget=new R;worldUp=new R(0,1,0);constructor(t){this.camera=new He(62,t,.3,22e3)}toggleMode(){return this.mode=this.mode==="chase"?"cockpit":"chase",this.mode}setAspect(t){this.camera.aspect=t,this.camera.updateProjectionMatrix()}triggerShockwave(t=1){this.shockwaveStrength=Math.max(this.shockwaveStrength,t),this.shockwaveTimer=.42}reset(t){this.initialized=!1,this.shockwaveTimer=0,this.shockwaveStrength=0,this.update(.016,t,!1)}getAimWorldDirection(t,e,n){return n.set(t,e,.5).unproject(this.camera).sub(this.camera.position).normalize(),n}updateOrbit(t,e){this.orbitAngle+=t*.24;const n=19.5,i=4.6+Math.sin(this.orbitAngle*1.4)*1.4;this.camera.fov=52,this.camera.updateProjectionMatrix(),this.tmpTargetPos.copy(e.position).addScaledVector(e.right,Math.sin(this.orbitAngle)*n).addScaledVector(e.forward,-Math.cos(this.orbitAngle)*n).addScaledVector(this.worldUp,i),this.camera.position.copy(this.tmpTargetPos),this.camera.up.copy(this.worldUp),this.tmpLookTarget.copy(e.position).addScaledVector(this.worldUp,-1.2),this.camera.lookAt(this.tmpLookTarget),this.initialized=!1}update(t,e,n){this.shakeTime+=t,this.shockwaveTimer>0&&(this.shockwaveTimer=Math.max(0,this.shockwaveTimer-t));const i=this.shockwaveTimer/.42,r=Math.max(0,Math.min(1,(e.speedKmh-300)/2380)),a=this.mode==="cockpit"?72:60,o=i*6.5*this.shockwaveStrength,l=a+r*8.5+(e.afterburner?10:0)-(e.airbrake?3.5:0)+o;if(this.currentFov=ue.damp(this.currentFov,l,7.2,t),this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix(),this.mode==="cockpit"){this.tmpTargetPos.copy(e.position).addScaledVector(e.up,.72).addScaledVector(e.forward,1.85),this.camera.position.copy(this.tmpTargetPos),this.camera.quaternion.copy(e.quaternion),e.afterburner&&n&&(this.camera.position.x+=Math.sin(this.shakeTime*57)*.008,this.camera.position.y+=Math.cos(this.shakeTime*63)*.008),this.chasePos.copy(e.position).addScaledVector(e.forward,-19.5).addScaledVector(e.up,5.2),this.chaseLookAt.copy(e.position).addScaledVector(e.forward,60),this.chaseUp.copy(e.up);return}const c=18.8+r*3.4+(e.afterburner?2.6:0)-(e.airbrake?1.8:0),h=5.1+r*.6;if(this.tmpTargetPos.copy(e.position).addScaledVector(e.forward,-c).addScaledVector(e.up,h),this.tmpLookTarget.copy(e.position).addScaledVector(e.forward,58).addScaledVector(e.up,1.4),this.tmpUpTarget.copy(e.up).lerp(this.worldUp,.58).normalize(),!this.initialized)this.chasePos.copy(this.tmpTargetPos),this.chaseLookAt.copy(this.tmpLookTarget),this.chaseUp.copy(this.tmpUpTarget),this.initialized=!0;else{const d=1-Math.exp(-10.5*t),u=1-Math.exp(-15*t),p=1-Math.exp(-7.5*t);this.chasePos.lerp(this.tmpTargetPos,d),this.chaseLookAt.lerp(this.tmpLookTarget,u),this.chaseUp.lerp(this.tmpUpTarget,p).normalize()}if(this.camera.position.copy(this.chasePos),n&&(e.afterburner||e.gForce>4.2||i>.01)){const d=(e.afterburner?.14:0)+Math.max(0,(e.gForce-4.2)*.035)+i*.55*this.shockwaveStrength;this.camera.position.x+=Math.sin(this.shakeTime*51)*d,this.camera.position.y+=Math.cos(this.shakeTime*67)*d}this.camera.up.copy(this.chaseUp),this.camera.lookAt(this.chaseLookAt)}}class I0{sunDirection=new R(.62,.24,-.75).normalize();sunLight;hemiLight;terrain;skyMesh;lakeMesh;waterNormalMap;cloudGroup=new Ne;clouds=[];cloudMatUniforms={uTime:{value:0},uSunColor:{value:new Lt("#fff5e0")},uShadeColor:{value:new Lt("#7f9abf")},uFogColor:{value:new Lt("#c9ddec")}};fogColor=new Lt("#c9ddec");cloudTime=0;constructor(t){t.fog=new ka(this.fogColor.getHex(),188e-6),this.hemiLight=new Pu("#a8d2ff","#274568",.92),t.add(this.hemiLight),this.sunLight=new zo("#ffefd4",2.8),this.sunLight.position.copy(this.sunDirection).multiplyScalar(2500),t.add(this.sunLight);const e=new zo("#74b0f0",.56);e.position.set(-this.sunDirection.x*1200,380,-this.sunDirection.z*1200),t.add(e);const n=new Ui(16e3,36,24),i=new Be({side:De,depthWrite:!1,fog:!1,uniforms:{uSunDir:{value:this.sunDirection.clone()},uZenithColor:{value:new Lt("#0d3b7d")},uMidColor:{value:new Lt("#4286cc")},uHorizonColor:{value:this.fogColor.clone()},uWarmHorizonColor:{value:new Lt("#f5ddc2")},uNadirColor:{value:new Lt("#233f58")},uSunColor:{value:new Lt("#fff7e6")}},vertexShader:`
        varying vec3 vWorldDir;
        void main() {
          vec4 worldPos = modelMatrix * vec4(position, 1.0);
          vWorldDir = normalize(position);
          gl_Position = projectionMatrix * viewMatrix * worldPos;
        }
      `,fragmentShader:`
        uniform vec3 uSunDir;
        uniform vec3 uZenithColor;
        uniform vec3 uMidColor;
        uniform vec3 uHorizonColor;
        uniform vec3 uWarmHorizonColor;
        uniform vec3 uNadirColor;
        uniform vec3 uSunColor;
        varying vec3 vWorldDir;

        void main() {
          vec3 dir = normalize(vWorldDir);
          vec3 sunDir = normalize(uSunDir);
          float h = dir.y;
          float cosTheta = max(dot(dir, sunDir), 0.0);

          // Rayleigh vertical optical gradient (deep cold blue zenith -> icy pale horizon)
          vec3 col;
          if (h >= 0.0) {
            float rayleigh = pow(clamp(1.0 - h, 0.0, 1.0), 3.2);
            float tMid = smoothstep(0.0, 0.34, h);
            float tTop = smoothstep(0.22, 0.92, h);
            col = mix(uHorizonColor, uMidColor, tMid);
            col = mix(col, uZenithColor, tTop);

            // Warm-gold horizon scattering along the sun azimuth
            float horizonBand = exp(-h * 8.5);
            float sunAzimuth = pow(max(dot(normalize(vec3(dir.x, 0.0, dir.z)), normalize(vec3(sunDir.x, 0.0, sunDir.z))), 0.0), 2.8);
            col = mix(col, uWarmHorizonColor, horizonBand * sunAzimuth * 0.48);
            col = mix(col, uHorizonColor, rayleigh * 0.22);
          } else {
            float tn = smoothstep(0.0, -0.35, h);
            col = mix(uHorizonColor, uNadirColor, tn);
          }

          // Mie forward-scattering phase halo around the sun
          float g = 0.78;
          float mie = (1.0 - g * g) / pow(max(1.0 + g * g - 2.0 * g * cosTheta, 0.08), 1.5);
          col += vec3(1.0, 0.89, 0.72) * min(mie * 0.065, 0.48);
          col += vec3(1.0, 0.94, 0.82) * pow(cosTheta, 16.0) * 0.22;

          // Soft solar corona + crisp glowing sun disc
          col += vec3(1.0, 0.97, 0.9) * pow(cosTheta, 180.0) * 0.85;
          float disc = smoothstep(0.9986, 0.99945, cosTheta);
          col = mix(col, uSunColor * 1.65, disc);

          // Subtle crisp horizon haze band matching FogExp2
          float band = exp(-abs(h) * 14.0);
          col = mix(col, mix(uHorizonColor, uWarmHorizonColor, pow(cosTheta, 4.0) * 0.25), band * 0.35);

          gl_FragColor = vec4(col, 1.0);
        }
      `});this.skyMesh=new ft(n,i),this.skyMesh.frustumCulled=!1,t.add(this.skyMesh),this.waterNormalMap=y0(256);const r=new on(14e3,14e3,1,1);r.rotateX(-Math.PI/2);const a=new Le({color:"#114a63",metalness:.72,roughness:.12,normalMap:this.waterNormalMap,normalScale:new gt(.45,.45),envMapIntensity:1.2});this.lakeMesh=new ft(r,a),this.lakeMesh.position.y=Oe,t.add(this.lakeMesh),this.terrain=new E0,t.add(this.terrain.group),this.buildClouds(),t.add(this.cloudGroup)}getGroundHeight(t,e){return Math.max(Oe,Te(t,e))}createSeededRandom(t){let e=t>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}createCloudMaterial(t,e){return new Be({transparent:!0,depthWrite:!1,uniforms:{uTime:this.cloudMatUniforms.uTime,uSunColor:this.cloudMatUniforms.uSunColor,uShadeColor:this.cloudMatUniforms.uShadeColor,uFogColor:this.cloudMatUniforms.uFogColor,uOpacity:{value:t},uSeed:{value:e}},vertexShader:`
        varying vec2 vUv;
        varying float vDist;
        void main() {
          vUv = uv;
          // Camera-facing billboard oriented right in the vertex shader
          vec4 worldCenter = modelMatrix * vec4(0.0, 0.0, 0.0, 1.0);
          vec4 mvCenter = viewMatrix * worldCenter;
          vDist = -mvCenter.z;
          vec2 scale = vec2(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz));
          mvCenter.xy += position.xy * scale;
          gl_Position = projectionMatrix * mvCenter;
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform vec3 uSunColor;
        uniform vec3 uShadeColor;
        uniform vec3 uFogColor;
        uniform float uOpacity;
        uniform float uSeed;
        varying vec2 vUv;
        varying float vDist;

        float hash21(vec2 p) {
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
        }

        float vnoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          float a = hash21(i);
          float b = hash21(i + vec2(1.0, 0.0));
          float c = hash21(i + vec2(0.0, 1.0));
          float d = hash21(i + vec2(1.0, 1.0));
          return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
        }

        void main() {
          vec2 p = vUv * 2.0 - 1.0;
          // Wide soft ellipsoid silhouette for alpine cloud banks
          vec2 q = vec2(p.x * 0.96, p.y * 1.18);
          float d = length(q);
          if (d >= 1.0) discard;

          vec2 nUv = vUv * 3.4 + vec2(uSeed * 1.7 + uTime * 0.012, uSeed * 0.9);
          float n = vnoise(nUv) * 0.62 + vnoise(nUv * 2.2 + 4.3) * 0.38;
          float puff = smoothstep(0.96, 0.24, d + (n - 0.5) * 0.36);

          // Warm sunlit top vs cool slate-blue underside shading
          float lightBand = smoothstep(-0.55, 0.65, p.y + (n - 0.45) * 0.35);
          vec3 col = mix(uShadeColor, uSunColor, lightBand);

          // Soft atmospheric fog blend so distant banks dissolve naturally
          float fogFactor = 1.0 - exp(-pow(vDist * 0.000188, 2.0));
          col = mix(col, uFogColor, clamp(fogFactor * 0.92, 0.0, 0.92));

          float alpha = puff * uOpacity * smoothstep(0.0, 0.16, 1.0 - d);
          if (alpha < 0.01) discard;
          gl_FragColor = vec4(col, alpha);
        }
      `})}buildClouds(){const t=this.createSeededRandom(5513),e=new on(1,1),n=[{banks:10,puffsPerBank:3,minY:740,maxY:980,minScale:420,maxScale:740,opacity:.68,wrapRadius:5600},{banks:12,puffsPerBank:3,minY:1180,maxY:1580,minScale:560,maxScale:960,opacity:.66,wrapRadius:6800},{banks:8,puffsPerBank:2,minY:1860,maxY:2320,minScale:840,maxScale:1420,opacity:.44,wrapRadius:7800}];for(const i of n)for(let r=0;r<i.banks;r++){const a=(t()-.5)*i.wrapRadius*2,o=(t()-.5)*i.wrapRadius*2,l=i.minY+t()*(i.maxY-i.minY),c=7+t()*11;for(let h=0;h<i.puffsPerBank;h++){const d=this.createCloudMaterial(i.opacity*(.78+t()*.28),t()*20),u=new ft(e,d),p=i.minScale+t()*(i.maxScale-i.minScale),g=p*(.34+t()*.14);u.scale.set(p,g,1),u.frustumCulled=!1;const v=a+(h===0?0:(t()-.5)*420),m=o+(h===0?0:(t()-.5)*320),f=l+(h===0?0:(t()-.5)*65);u.position.set(v,f,m),this.cloudGroup.add(u),this.clouds.push({mesh:u,baseY:f,speed:c,offsetX:v,offsetZ:m,wrapRadius:i.wrapRadius,radius:p*.34})}}}getCloudDensityAt(t){let e=0;for(let n=0;n<this.clouds.length;n++){const i=this.clouds[n],r=Math.abs(t.y-i.baseY);if(r>i.radius*.48)continue;const a=t.x-i.offsetX,o=t.z-i.offsetZ,l=a*a+o*o,c=i.radius*i.radius;if(l<c){const h=1-Math.sqrt(l)/i.radius,d=1-r/(i.radius*.48),u=h*d;u>e&&(e=u)}}return Math.min(1,e*1.45)}update(t,e){this.cloudTime+=t,this.cloudMatUniforms.uTime.value=this.cloudTime;const n=36/14e3;this.waterNormalMap.offset.x=(e.x*n+performance.now()*28e-6)%1,this.waterNormalMap.offset.y=(-e.z*n+performance.now()*19e-6)%1,this.skyMesh.position.set(e.x,0,e.z),this.lakeMesh.position.set(e.x,Oe,e.z),this.terrain.update(e.x,e.z);for(let i=0;i<this.clouds.length;i++){const r=this.clouds[i];r.offsetX+=r.speed*t;const a=r.wrapRadius;let o=r.offsetX-e.x,l=r.offsetZ-e.z;o>a?r.offsetX-=a*2:o<-a&&(r.offsetX+=a*2),l>a?r.offsetZ-=a*2:l<-a&&(r.offsetZ+=a*2),r.mesh.position.set(r.offsetX,r.baseY,r.offsetZ)}}}class U0{state;keys=new Set;mouseLeftDown=!1;onCameraToggle;onMuteToggle;onFireMissile;onDeployFlare;onReset;onPauseToggle;onHelpToggle;onCobra;onToggleLandingGear;handleMouseMove=t=>{const e=window.innerWidth||1,n=window.innerHeight||1,i=28,r=Math.max(i,Math.min(e-i,t.clientX)),a=Math.max(i,Math.min(n-i,t.clientY));this.state.mousePxX=r,this.state.mousePxY=a,this.state.aimX=r/e*2-1,this.state.aimY=-(a/n*2-1)};handleMouseDown=t=>{this.state.active&&(t.button===0?(this.mouseLeftDown=!0,this.syncKeys()):t.button===2&&(t.preventDefault(),this.onFireMissile()))};handleMouseUp=t=>{t.button===0&&(this.mouseLeftDown=!1,this.syncKeys())};handleContextMenu=t=>{this.state.active&&t.preventDefault()};handleTouchMove=t=>{if(t.touches.length===0)return;const e=t.touches[0],n=window.innerWidth||1,i=window.innerHeight||1,r=28,a=Math.max(r,Math.min(n-r,e.clientX)),o=Math.max(r,Math.min(i-r,e.clientY));this.state.mousePxX=a,this.state.mousePxY=o,this.state.aimX=a/n*2-1,this.state.aimY=-(o/i*2-1)};handleKeyDown=t=>{const e=t.code;["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(e)&&t.preventDefault(),t.repeat||(e==="Escape"&&this.onPauseToggle(),e==="KeyH"&&this.onHelpToggle(),e==="KeyC"&&this.onCameraToggle(),e==="KeyV"&&this.onMuteToggle(),e==="KeyR"&&this.state.active&&this.onFireMissile(),e==="KeyF"&&this.state.active&&this.onDeployFlare(),e==="KeyX"&&this.state.active&&this.onCobra(),e==="KeyG"&&this.state.active&&this.onToggleLandingGear(),e==="Backspace"&&this.state.active&&this.onReset()),this.keys.add(e),this.syncKeys()};handleKeyUp=t=>{this.keys.delete(t.code),this.syncKeys()};handleBlur=()=>{this.keys.clear(),this.mouseLeftDown=!1,this.syncKeys()};handleResize=()=>{const t=window.innerWidth||1,e=window.innerHeight||1;this.state.mousePxX=(this.state.aimX*.5+.5)*t,this.state.mousePxY=(-this.state.aimY*.5+.5)*e};constructor(t){this.onCameraToggle=t.onCameraToggle,this.onMuteToggle=t.onMuteToggle,this.onFireMissile=t.onFireMissile,this.onDeployFlare=t.onDeployFlare,this.onReset=t.onReset,this.onPauseToggle=t.onPauseToggle,this.onHelpToggle=t.onHelpToggle,this.onCobra=t.onCobra,this.onToggleLandingGear=t.onToggleLandingGear;const e=window.innerWidth||1280,n=window.innerHeight||720;this.state={aimX:0,aimY:0,mousePxX:e*.5,mousePxY:n*.5,throttleUp:!1,throttleDown:!1,afterburner:!1,airbrake:!1,rollLeft:!1,rollRight:!1,yawLeft:!1,yawRight:!1,fireCannon:!1,active:!1},window.addEventListener("mousemove",this.handleMouseMove,{passive:!0}),window.addEventListener("mousedown",this.handleMouseDown),window.addEventListener("mouseup",this.handleMouseUp),window.addEventListener("contextmenu",this.handleContextMenu),window.addEventListener("touchmove",this.handleTouchMove,{passive:!0}),window.addEventListener("keydown",this.handleKeyDown),window.addEventListener("keyup",this.handleKeyUp),window.addEventListener("blur",this.handleBlur),window.addEventListener("resize",this.handleResize)}centerAim(){this.state.aimX=0,this.state.aimY=0,this.state.mousePxX=(window.innerWidth||1280)*.5,this.state.mousePxY=(window.innerHeight||720)*.5}setActive(t){this.state.active=t,t?this.centerAim():(this.mouseLeftDown=!1,this.state.fireCannon=!1)}syncKeys(){this.state.throttleUp=this.keys.has("KeyW")||this.keys.has("ArrowUp"),this.state.throttleDown=this.keys.has("KeyS")||this.keys.has("ArrowDown"),this.state.afterburner=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight"),this.state.airbrake=this.keys.has("ControlLeft")||this.keys.has("ControlRight"),this.state.rollLeft=this.keys.has("KeyA")||this.keys.has("ArrowLeft"),this.state.rollRight=this.keys.has("KeyD")||this.keys.has("ArrowRight"),this.state.yawLeft=this.keys.has("KeyQ"),this.state.yawRight=this.keys.has("KeyE"),this.state.fireCannon=this.mouseLeftDown||this.keys.has("Space")}dispose(){window.removeEventListener("mousemove",this.handleMouseMove),window.removeEventListener("mousedown",this.handleMouseDown),window.removeEventListener("mouseup",this.handleMouseUp),window.removeEventListener("contextmenu",this.handleContextMenu),window.removeEventListener("touchmove",this.handleTouchMove),window.removeEventListener("keydown",this.handleKeyDown),window.removeEventListener("keyup",this.handleKeyUp),window.removeEventListener("blur",this.handleBlur),window.removeEventListener("resize",this.handleResize)}}class F0{root=new Ne;position=new R;heading=new R(0,0,-1);right=new R(1,0,0);deckHalfLength=200;deckHalfWidth=50;deckTopY=Oe+2;deckLights=[];tmpVec=new R;beaconRangeNm=10;glideSlopeDeg=3;glideSlopeBandDeg=4;headingAlignDeg=35;maxSinkRateFps=12;lightTime=0;wakeTime=0;constructor(){this.position.set(0,Oe,-2500),this.root.position.copy(this.position),this.buildHull(),this.buildDeck(),this.buildMarkings(),this.buildIsland(),this.buildDeckLights(),this.buildWake()}buildHull(){const t=new Xt(this.deckHalfWidth*2+22,14,this.deckHalfLength*2+44),e=new Le({color:"#3d4a59",flatShading:!0}),n=new ft(t,e);n.position.set(0,Oe-7,0),n.castShadow=!1,n.receiveShadow=!1,this.root.add(n)}buildDeck(){const t=new Xt(this.deckHalfWidth*2,4,this.deckHalfLength*2),e=new Le({color:"#c9c9c9",flatShading:!0}),n=new ft(t,e);n.position.set(0,this.deckTopY-2,0),n.castShadow=!1,n.receiveShadow=!1,this.root.add(n);const i=new Xt(this.deckHalfWidth*2+2,1,this.deckHalfLength*2+2),r=new Le({color:"#9aa5b1",flatShading:!0}),a=new ft(i,r);a.position.set(0,this.deckTopY-2.5,0),this.root.add(a)}buildMarkings(){const t=new Xt(1.5,.45,this.deckHalfLength*2),e=new ae({color:"#ffffff"}),n=new ft(t,e);n.position.set(0,this.deckTopY+.24,0),this.root.add(n);const i=new Xt(1.5,.45,14);for(let l=-this.deckHalfLength+20;l<this.deckHalfLength;l+=42){const c=new ft(i,e);c.position.set(0,this.deckTopY+.24,l),this.root.add(c)}const r=new Xt(34,.45,56),a=new ae({color:"#f7e55e"}),o=new ft(r,a);o.position.set(0,this.deckTopY+.24,150),this.root.add(o);for(let l=110;l<=145;l+=12){const c=new Xt(this.deckHalfWidth*2-6,.3,.6),h=new ae({color:"#e8c43c"}),d=new ft(c,h);d.position.set(0,this.deckTopY+.26,l),this.root.add(d)}}buildIsland(){const t=new Ne,e=new Le({color:"#8d99a6",flatShading:!0}),n=new ft(new Xt(32,26,44),e);n.position.set(this.deckHalfWidth+9,13,110),t.add(n);const i=new ft(new Xt(22,10,26),e);i.position.set(this.deckHalfWidth+9,28,110),t.add(i);const r=new ft(new Xt(2,14,2),e);r.position.set(this.deckHalfWidth+9,37,110),t.add(r),t.position.set(0,this.deckTopY-2,0),this.root.add(t)}buildDeckLights(){const e=(this.deckHalfLength*2-40)/9,n=["#ffffff","#f7e55e","#ffffff"];for(const i of[-1,1])for(let r=0;r<10;r++){const a=-this.deckHalfLength+20+r*e,o=new Xt(1.4,.9,2),l=new ae({color:n[r%n.length]}),c=new ft(o,l);c.position.set(i*(this.deckHalfWidth+1.2),this.deckTopY+.6,a),this.root.add(c),this.deckLights.push({mesh:c,baseOpacity:1})}}buildWake(){const t=new on(70,160),e=new ae({color:"#e8eef5",transparent:!0,opacity:.3,depthWrite:!1});this.wakeMesh=new ft(t,e),this.wakeMesh.rotation.x=-Math.PI/2,this.wakeMesh.position.set(0,Oe+.45,this.deckHalfLength+70),this.root.add(this.wakeMesh)}wakeMesh;update(t){this.lightTime+=t,this.wakeTime+=t;const e=.55+.45*Math.sin(this.lightTime*4);for(const n of this.deckLights)n.mesh.material.opacity=e;this.wakeMesh&&(this.wakeMesh.material.opacity=.22+.1*Math.sin(this.wakeTime*2.5),this.wakeMesh.scale.set(1,1+.08*Math.sin(this.wakeTime*1.7),1))}getApproachCue(t,e,n,i){this.tmpVec.copy(this.position).sub(t);const r=this.tmpVec.length(),a=r/1852,o=r*3.28084;if(a>this.beaconRangeNm)return null;const l=Math.abs(ue.radToDeg(e.angleTo(this.heading))),c=Math.max(0,n)*3.28084;let h=null;const d=Math.hypot(t.x-this.position.x,t.z-this.position.z);if(d>100&&l<this.headingAlignDeg){const u=t.y-this.deckTopY,p=Math.abs(ue.radToDeg(Math.atan2(u,d)));p>this.glideSlopeDeg+this.glideSlopeBandDeg?h="TOO_HIGH":p<this.glideSlopeDeg-this.glideSlopeBandDeg?h="TOO_LOW":h="ON_GLIDESLOPE"}else l>=this.headingAlignDeg&&(h="OFF_AXIS");return{distanceNm:a,distanceFt:o,headingDiffDeg:l,cue:h,sinkRateFps:c,maxSinkRateFps:this.maxSinkRateFps}}isTrapZone(t){this.tmpVec.copy(t).sub(this.position);const e=this.tmpVec.dot(this.right),n=this.tmpVec.dot(this.heading),i=Math.abs(e)<=this.deckHalfWidth&&Math.abs(n)<=this.deckHalfLength,r=t.y>=this.deckTopY-15&&t.y<=this.deckTopY+110;return i&&r}dispose(){this.root.traverse(t=>{t instanceof ft&&(t.geometry.dispose(),t.material.dispose())})}}class N0{windPoints;windPos;windCount=190;windSpan=135;abPoints;abPos;abVel;abLife;abMaxLife;abCount=160;abCursor=0;debrisPoints;debrisPos;debrisVel;debrisLife;debrisMaxLife;debrisCount=240;debrisCursor=0;tmpVec=new R;constructor(t){this.windPos=new Float32Array(this.windCount*3);for(let l=0;l<this.windCount;l++)this.windPos[l*3]=(Math.random()-.5)*this.windSpan,this.windPos[l*3+1]=(Math.random()-.5)*this.windSpan*.65,this.windPos[l*3+2]=(Math.random()-.5)*this.windSpan;const e=new ve;e.setAttribute("position",new fe(this.windPos,3));const n=new Ws({color:"#eaf4ff",size:.48,transparent:!0,opacity:0,depthWrite:!1,blending:Xe,sizeAttenuation:!0});this.windPoints=new Ar(e,n),this.windPoints.frustumCulled=!1,t.add(this.windPoints),this.abPos=new Float32Array(this.abCount*3),this.abVel=new Float32Array(this.abCount*3),this.abLife=new Float32Array(this.abCount),this.abMaxLife=new Float32Array(this.abCount);for(let l=0;l<this.abCount;l++)this.abPos[l*3+1]=-99999,this.abLife[l]=99,this.abMaxLife[l]=.2;const i=new ve;i.setAttribute("position",new fe(this.abPos,3));const r=new Ws({color:"#ffd699",size:.68,transparent:!0,opacity:.85,depthWrite:!1,blending:Xe});this.abPoints=new Ar(i,r),this.abPoints.frustumCulled=!1,t.add(this.abPoints),this.debrisPos=new Float32Array(this.debrisCount*3),this.debrisVel=new Float32Array(this.debrisCount*3),this.debrisLife=new Float32Array(this.debrisCount),this.debrisMaxLife=new Float32Array(this.debrisCount);for(let l=0;l<this.debrisCount;l++)this.debrisPos[l*3+1]=-99999,this.debrisLife[l]=99,this.debrisMaxLife[l]=.6;const a=new ve;a.setAttribute("position",new fe(this.debrisPos,3));const o=new Ws({color:"#ffae52",size:.95,transparent:!0,opacity:.9,depthWrite:!1,blending:Xe});this.debrisPoints=new Ar(a,o),this.debrisPoints.frustumCulled=!1,t.add(this.debrisPoints)}emitAfterburnerSpark(t,e,n){const i=this.abCursor;this.abCursor=(this.abCursor+1)%this.abCount;const r=i*3;this.abPos[r]=t.x+(Math.random()-.5)*.45,this.abPos[r+1]=t.y+(Math.random()-.5)*.45,this.abPos[r+2]=t.z+(Math.random()-.5)*.45;const a=n*(.45+Math.random()*.35);this.abVel[r]=e.x*a+(Math.random()-.5)*8,this.abVel[r+1]=e.y*a+(Math.random()-.5)*8,this.abVel[r+2]=e.z*a+(Math.random()-.5)*8,this.abLife[i]=0,this.abMaxLife[i]=.16+Math.random()*.16}emitDebrisBurst(t,e,n=65){for(let i=0;i<e;i++){const r=this.debrisCursor;this.debrisCursor=(this.debrisCursor+1)%this.debrisCount;const a=r*3;this.debrisPos[a]=t.x,this.debrisPos[a+1]=t.y,this.debrisPos[a+2]=t.z,this.tmpVec.set(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1).normalize().multiplyScalar(n*(.35+Math.random()*.85)),this.debrisVel[a]=this.tmpVec.x,this.debrisVel[a+1]=this.tmpVec.y,this.debrisVel[a+2]=this.tmpVec.z,this.debrisLife[r]=0,this.debrisMaxLife[r]=.4+Math.random()*.65}}update(t,e,n,i,r,a,o,l){const c=this.windSpan*.5,h=this.windPoints.material,d=Math.max(0,Math.min(.62,(o-.18)*.65+(l?.2:0)));h.opacity+=(d-h.opacity)*Math.min(1,t*8);const u=n.x*.18,p=n.y*.18,g=n.z*.18;for(let m=0;m<this.windCount;m++){const f=m*3;this.windPos[f]-=u*t,this.windPos[f+1]-=p*t,this.windPos[f+2]-=g*t;let b=this.windPos[f]-e.x,y=this.windPos[f+1]-e.y,x=this.windPos[f+2]-e.z;b>c?this.windPos[f]-=this.windSpan:b<-c&&(this.windPos[f]+=this.windSpan),y>c*.65?this.windPos[f+1]-=this.windSpan*.65:y<-c*.65&&(this.windPos[f+1]+=this.windSpan*.65),x>c?this.windPos[f+2]-=this.windSpan:x<-c&&(this.windPos[f+2]+=this.windSpan)}if(this.windPoints.geometry.attributes.position.needsUpdate=!0,l){this.tmpVec.copy(r).multiplyScalar(-1);for(let m=0;m<3;m++){const f=m%2===0?-.68:.68,b=this.abPosTemp(i,r,a,f);this.emitAfterburnerSpark(b,this.tmpVec,95+o*80)}}for(let m=0;m<this.abCount;m++){if(this.abLife[m]>=this.abMaxLife[m])continue;this.abLife[m]+=t;const f=m*3;this.abLife[m]>=this.abMaxLife[m]?this.abPos[f+1]=-99999:(this.abPos[f]+=this.abVel[f]*t,this.abPos[f+1]+=this.abVel[f+1]*t,this.abPos[f+2]+=this.abVel[f+2]*t)}this.abPoints.geometry.attributes.position.needsUpdate=!0;const v=Math.pow(.45,t);for(let m=0;m<this.debrisCount;m++){if(this.debrisLife[m]>=this.debrisMaxLife[m])continue;this.debrisLife[m]+=t;const f=m*3;this.debrisLife[m]>=this.debrisMaxLife[m]?this.debrisPos[f+1]=-99999:(this.debrisVel[f]*=v,this.debrisVel[f+1]=this.debrisVel[f+1]*v-12*t,this.debrisVel[f+2]*=v,this.debrisPos[f]+=this.debrisVel[f]*t,this.debrisPos[f+1]+=this.debrisVel[f+1]*t,this.debrisPos[f+2]+=this.debrisVel[f+2]*t)}this.debrisPoints.geometry.attributes.position.needsUpdate=!0}abOriginScratch=new R;abPosTemp(t,e,n,i){return this.abOriginScratch.copy(t).addScaledVector(e,-6.2).addScaledVector(n,i)}clear(){for(let t=0;t<this.abCount;t++)this.abLife[t]=99,this.abPos[t*3+1]=-99999;for(let t=0;t<this.debrisCount;t++)this.debrisLife[t]=99,this.debrisPos[t*3+1]=-99999;this.abPoints.geometry.attributes.position.needsUpdate=!0,this.debrisPoints.geometry.attributes.position.needsUpdate=!0}}class O0{renderer;renderTarget=null;quadScene=new Wl;quadCamera=new Ya(-1,1,1,-1,0,1);material=null;enabled=!1;constructor(t,e,n){this.renderer=t;try{const i=t.getPixelRatio(),r=Math.max(1,Math.floor(e*i)),a=Math.max(1,Math.floor(n*i)),o=t.capabilities.isWebGL2&&!!t.extensions.get("EXT_color_buffer_float");this.renderTarget=new Fn(r,a,{minFilter:We,magFilter:We,format:$e,type:o?Fi:un,depthBuffer:!0,stencilBuffer:!1}),this.material=new Be({uniforms:{tDiffuse:{value:this.renderTarget.texture},uRadialBlur:{value:0},uChroma:{value:0},uGVignette:{value:0},uNegG:{value:0},uSunGlare:{value:0},uSunPos:{value:new gt(.5,.5)},uCloudMist:{value:0},uBoomFlash:{value:0},uExposure:{value:1.08}},depthTest:!1,depthWrite:!1,vertexShader:`
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = vec4(position.xy, 0.0, 1.0);
          }
        `,fragmentShader:`
          uniform sampler2D tDiffuse;
          uniform float uRadialBlur;
          uniform float uChroma;
          uniform float uGVignette;
          uniform float uNegG;
          uniform float uSunGlare;
          uniform vec2 uSunPos;
          uniform float uCloudMist;
          uniform float uBoomFlash;
          uniform float uExposure;
          varying vec2 vUv;

          // ACES Filmic approximation (RRT + ODT fit by Stephen Hill / Narkowicz)
          vec3 acesFilmic(vec3 x) {
            const float a = 2.51;
            const float b = 0.03;
            const float c = 2.43;
            const float d = 0.59;
            const float e = 0.14;
            return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
          }

          vec3 linearToSRGB(vec3 c) {
            return pow(max(c, vec3(0.0)), vec3(1.0 / 2.2));
          }

          void main() {
            vec2 center = vec2(0.5);
            vec2 dir = vUv - center;
            float dist = length(dir);

            // 1. Speed-driven radial zoom motion blur (6-tap lightweight sample)
            vec3 col;
            if (uRadialBlur > 0.005) {
              float strength = uRadialBlur * 0.022 * smoothstep(0.14, 0.82, dist);
              vec3 acc = vec3(0.0);
              const float weights[6] = float[6](0.26, 0.22, 0.18, 0.14, 0.11, 0.09);
              for (int i = 0; i < 6; i++) {
                float scale = 1.0 - float(i) * strength;
                vec2 suv = center + dir * scale;
                acc += texture2D(tDiffuse, clamp(suv, 0.001, 0.999)).rgb * weights[i];
              }
              col = acc;
            } else {
              col = texture2D(tDiffuse, vUv).rgb;
            }

            // 2. Subtle edge chromatic aberration (scales with speed & sonic shockwave)
            float caAmt = uChroma * 0.0042 * smoothstep(0.28, 0.88, dist);
            if (caAmt > 0.0001) {
              vec2 shift = dir * caAmt;
              float r = texture2D(tDiffuse, clamp(vUv + shift, 0.001, 0.999)).r;
              float b = texture2D(tDiffuse, clamp(vUv - shift, 0.001, 0.999)).b;
              col.r = mix(col.r, r, 0.65);
              col.b = mix(col.b, b, 0.65);
            }

            // 3. Soft solar glare / bloom wash when looking toward the sun
            if (uSunGlare > 0.005) {
              float sunDist = length(vUv - uSunPos);
              float coreGlow = exp(-sunDist * 4.5);
              float wideWash = exp(-sunDist * 1.9);
              vec3 warmSun = vec3(1.0, 0.91, 0.74);
              col += warmSun * (coreGlow * 0.42 + wideWash * 0.18) * uSunGlare;
            }

            // 4. Subtle crisp Mach 1 sonic boom pressure flash
            if (uBoomFlash > 0.005) {
              float ring = exp(-pow((dist - (0.55 - uBoomFlash * 0.35)) * 10.0, 2.0));
              col += vec3(0.88, 0.95, 1.0) * ring * uBoomFlash * 0.24;
            }

            // 5. Tone mapping & sRGB output
            col = acesFilmic(col * uExposure);
            col = linearToSRGB(col);

            // 6. Dynamic G-force tunnel-vision vignette & negative-G / hit red wash
            float vigEdge = smoothstep(0.32, 0.86, dist);
            col *= 1.0 - vigEdge * uGVignette * 0.72;
            if (uNegG > 0.005) {
              col = mix(col, vec3(0.88, 0.12, 0.1), vigEdge * uNegG * 0.58);
            }

            // 7. White cloud-mist screen overlay when slicing straight through a cloud bank
            if (uCloudMist > 0.005) {
              vec3 mistCol = vec3(0.89, 0.93, 0.98);
              float mistAlpha = uCloudMist * (0.48 + 0.42 * smoothstep(0.08, 0.82, dist));
              col = mix(col, mistCol, clamp(mistAlpha, 0.0, 0.82));
            }

            gl_FragColor = vec4(col, 1.0);
          }
        `});const l=new ft(new on(2,2),this.material);l.frustumCulled=!1,this.quadScene.add(l),t.toneMapping=Sn,this.enabled=!0}catch{this.enabled=!1,this.renderTarget?.dispose(),this.renderTarget=null}}resize(t,e){if(!this.enabled||!this.renderTarget)return;const n=this.renderer.getPixelRatio();this.renderTarget.setSize(Math.max(1,Math.floor(t*n)),Math.max(1,Math.floor(e*n)))}render(t,e,n){if(!this.enabled||!this.renderTarget||!this.material){this.renderer.render(t,e);return}const i=this.material.uniforms;i.uRadialBlur.value=n.radialBlur,i.uChroma.value=n.chromaOffset,i.uGVignette.value=n.gVignette,i.uNegG.value=n.negGVignette,i.uSunGlare.value=n.sunGlare,i.uSunPos.value.set(n.sunScreenX,n.sunScreenY),i.uCloudMist.value=n.cloudMist,i.uBoomFlash.value=n.boomFlash,this.renderer.setRenderTarget(this.renderTarget),this.renderer.clear(),this.renderer.render(t,e),this.renderer.setRenderTarget(null),this.renderer.render(this.quadScene,this.quadCamera)}dispose(){this.renderTarget?.dispose(),this.material?.dispose()}}const vl=["VIPER-1","GHOST-2","RED-3","KRAIT-4","TALON-5","BANDIT-6"],lc="mach_break_records_v1";function B0(){try{const s=localStorage.getItem(lc);if(!s)return{highScore:0,bestWave:1};const t=JSON.parse(s);return{highScore:typeof t.highScore=="number"?t.highScore:0,bestWave:typeof t.bestWave=="number"?t.bestWave:1}}catch{return{highScore:0,bestWave:1}}}function k0(s){try{localStorage.setItem(lc,JSON.stringify(s))}catch{}}class z0{renderer;scene;environment;player;weapons;particles;postProcessor;cameraController;input;hud;audio;enemies=[];carrier;TRAP_MAX_SPEED_KMH=180/.539957;TRAP_MAX_SINK_MPS=12/3.28084;TRAP_HEADING_DEG=25;nextEnemyId=1;cannonFireCooldown=0;missileFireCooldown=0;waveClearDelay=0;waveBannerShowing=!1;gameOver=!1;lockTarget=null;lockProgress=0;lockState="none";rafId=null;lastTimestamp=0;started=!1;paused=!1;helpVisible=!1;records=B0();hitStopTimer=0;boomFlash=0;hitFlash=0;smoothCloudMist=0;wasAfterburner=!1;aimDir=new R;tmpVec1=new R;tmpVec2=new R;tmpProj=new R;yawFwd=new R;yawRight=new R;camFwd=new R;sunWorldScratch=new R;rwrThreats=[];postParams={radialBlur:0,chromaOffset:0,gVignette:0,negGVignette:0,sunGlare:0,sunScreenX:.5,sunScreenY:.5,cloudMist:0,boomFlash:0};handleResize=()=>{const t=window.innerWidth||1,e=window.innerHeight||1;this.renderer.setSize(t,e),this.postProcessor.resize(t,e),this.cameraController.setAspect(t/e)};constructor(t,e){this.renderer=new v0({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.toneMapping=Ml,this.renderer.toneMappingExposure=1.08,this.renderer.outputColorSpace=Ue,this.renderer.shadowMap.enabled=!1,this.scene=new Wl,this.environment=new I0(this.scene),this.carrier=new F0,this.scene.add(this.carrier.root),this.player=new R0(this.scene,"f22"),this.weapons=new P0(this.scene),this.particles=new N0(this.scene),this.cameraController=new D0(window.innerWidth/(window.innerHeight||1)),this.cameraController.reset(this.player),this.postProcessor=new O0(this.renderer,window.innerWidth,window.innerHeight),this.audio=new _0,this.hud=new L0(e,this.player.jetId,this.records,{onSelectJet:n=>{this.player.setJetModel(n)},onStart:()=>this.start(),onRestart:()=>this.restart(),onResume:()=>this.setPaused(!1),onReturnHangar:()=>this.returnToHangar(),onToggleHelp:()=>this.toggleHelp(),onToggleMute:()=>{this.audio.unlock();const n=this.audio.toggleMute();this.hud.setMuted(n)}}),this.input=new U0({onCameraToggle:()=>{if(!this.started||this.paused||this.gameOver)return;const n=this.cameraController.toggleMode();this.hud.setCameraMode(n)},onMuteToggle:()=>{this.audio.unlock();const n=this.audio.toggleMute();this.hud.setMuted(n)},onFireMissile:()=>{this.paused||this.tryFireMissile()},onDeployFlare:()=>{this.paused||this.tryDeployFlare()},onReset:()=>{!this.started||this.paused||this.gameOver||(this.player.reset(!1),this.input.centerAim(),this.cameraController.reset(this.player))},onPauseToggle:()=>{if(this.helpVisible){this.setHelpVisible(!1);return}!this.started||this.gameOver||this.setPaused(!this.paused)},onHelpToggle:()=>{this.toggleHelp()},onCobra:()=>{!this.started||this.paused||this.gameOver||this.player.triggerCobra()&&this.cameraController.triggerShockwave(.6)},onToggleLandingGear:()=>{if(!this.started||this.paused||this.gameOver)return;const n=this.player.toggleLandingGear();this.hud.setLandingGear?.(n)}}),this.spawnWave(1),window.addEventListener("resize",this.handleResize),this.lastTimestamp=performance.now(),this.loop(this.lastTimestamp)}setPaused(t){this.paused=t,this.input.setActive(this.started&&!t&&!this.gameOver&&!this.helpVisible),this.hud.setPaused(t)}setHelpVisible(t){this.helpVisible=t,this.hud.setHelpVisible(t),this.started&&!this.gameOver&&this.input.setActive(!this.paused&&!t)}toggleHelp(){this.setHelpVisible(!this.helpVisible)}updateRecords(){let t=!1;return this.player.score>this.records.highScore&&(this.records.highScore=this.player.score,t=!0),this.player.wave>this.records.bestWave&&(this.records.bestWave=this.player.wave,t=!0),t&&(k0(this.records),this.hud.setRecords(this.records.highScore,this.records.bestWave)),t}start(){this.started=!0,this.paused=!1,this.helpVisible=!1,this.gameOver=!1,this.player.rig.root.visible=!0,this.input.setActive(!0),this.hud.setStarted(!0),this.hud.setPaused(!1),this.hud.setHelpVisible(!1),this.hud.hideGameOver(),this.hud.hideWaveBanner(),this.hud.setCameraMode(this.cameraController.mode),this.audio.unlock()}returnToHangar(){this.updateRecords();for(const t of this.enemies)t.dispose();this.enemies.length=0,this.weapons.clear(),this.particles.clear(),this.hitStopTimer=0,this.boomFlash=0,this.hitFlash=0,this.lockTarget=null,this.lockProgress=0,this.lockState="none",this.waveClearDelay=0,this.waveBannerShowing=!1,this.started=!1,this.paused=!1,this.helpVisible=!1,this.gameOver=!1,this.player.reset(!0),this.player.rig.root.visible=!0,this.player.rig.airframe.visible=!0,this.player.rig.cockpitFrame.visible=!1,this.input.setActive(!1),this.hud.setStarted(!1),this.hud.setPaused(!1),this.hud.setHelpVisible(!1),this.hud.hideGameOver(),this.hud.hideWaveBanner(),this.spawnWave(1)}restart(){for(const t of this.enemies)t.dispose();this.enemies.length=0,this.weapons.clear(),this.particles.clear(),this.hitStopTimer=0,this.boomFlash=0,this.hitFlash=0,this.lockTarget=null,this.lockProgress=0,this.lockState="none",this.waveClearDelay=0,this.waveBannerShowing=!1,this.paused=!1,this.helpVisible=!1,this.gameOver=!1,this.player.reset(!0),this.player.rig.root.visible=!0,this.input.centerAim(),this.input.setActive(!0),this.cameraController.reset(this.player),this.hud.setPaused(!1),this.hud.setHelpVisible(!1),this.hud.hideGameOver(),this.hud.hideWaveBanner(),this.spawnWave(1)}triggerGameOver(){if(this.gameOver)return;this.gameOver=!0,this.input.setActive(!1),this.player.rig.root.visible=!1,this.weapons.spawnExplosion(this.player.position,1.8),this.audio.playExplosion(),this.hud.hideWaveBanner();const t=this.updateRecords();this.hud.showGameOver(this.player.score,this.player.wave,this.player.kills,t)}performTrap(){this.player.arrest(this.carrier.position,this.carrier.heading),this.player.hp=100,this.player.missiles=this.player.maxMissiles,this.player.flares=this.player.maxFlares,this.hud.showTrapBanner()}spawnWave(t){const e=Math.min(8,t+1),n=["f22","f35","su57","j20"],i=Math.min(1.55,1+(t-1)*.08),r=Math.min(1.65,1+(t-1)*.1),a=new R(this.player.forward.x,0,this.player.forward.z);a.lengthSq()<.001&&a.set(0,0,-1),a.normalize();const o=new R(-a.z,0,a.x);for(let l=0;l<e;l++){const c=l%3,h=l%2===0?-1:1;let d=1750,u=0;c===0?(d=1280+Math.random()*680,u=(Math.random()-.5)*950):c===1?(d=1650+Math.random()*550,u=(Math.random()-.5)*420):(d=900+Math.random()*850,u=h*(950+Math.random()*620));const p=this.player.position.x+a.x*d+o.x*u,g=this.player.position.z+a.z*d+o.z*u,v=this.environment.getGroundHeight(p,g);let m=this.player.position.y;c===0?m=Math.max(v+80,Math.min(this.player.position.y-160,v+165)):c===1?m=Math.max(v+110,this.player.position.y+(Math.random()-.5)*80):m=Math.max(v+180,this.player.position.y+220+Math.random()*260);const f=new R(p,m,g),b=n[Math.floor(Math.random()*n.length)],y=vl[(t+l)%vl.length],x=new C0(this.scene,this.nextEnemyId++,b,f,y,{agilityScale:i,accuracyScale:r,wave:t});this.enemies.push(x)}}tryFireCannon(){this.player.cannonOverheated||this.cannonFireCooldown>0||(this.cannonFireCooldown=.068,this.player.addCannonHeat(.036),this.player.rig.triggerMuzzleFlash(),this.player.rig.muzzleAnchor.getWorldPosition(this.tmpVec1),this.tmpVec2.copy(this.player.forward),this.tmpVec2.x+=(Math.random()-.5)*.008,this.tmpVec2.y+=(Math.random()-.5)*.008,this.tmpVec2.z+=(Math.random()-.5)*.008,this.tmpVec2.normalize(),this.weapons.spawnBullet(this.tmpVec1,this.tmpVec2,this.player.velocity,!0),this.audio.playCannon())}tryFireMissile(){!this.started||this.missileFireCooldown>0||this.lockState!=="locked"||!this.lockTarget||!this.lockTarget.alive||this.player.consumeMissile()&&(this.missileFireCooldown=.65,this.tmpVec1.copy(this.player.position).addScaledVector(this.player.up,-.7).addScaledVector(this.player.forward,2.5),this.weapons.spawnMissile(this.tmpVec1,this.player.forward,this.player.velocity.length(),this.lockTarget,!0),this.audio.playMissileLaunch())}tryDeployFlare(){!this.started||this.gameOver||this.player.consumeFlare()&&(this.weapons.spawnFlares(this.player.position,this.player.right,this.player.forward,this.player.velocity,!0),this.audio.playFlare())}updateLockOn(t){const e=window.innerWidth||1,n=window.innerHeight||1,i=Math.cos(ue.degToRad(this.player.spec.lockConeDeg)),r=this.player.spec.lockRange;let a=null,o=-1/0,l=null,c=1/0;for(const u of this.enemies){if(!u.alive)continue;this.tmpVec1.copy(u.position).sub(this.player.position);const p=this.tmpVec1.length();if(p<c&&(c=p,l=u),p<=r&&p>80){const g=this.tmpVec1.normalize().dot(this.player.forward);if(g>=i){const v=g*1e3-p*.15;v>o&&(o=v,a=u)}}}a&&this.started?(this.lockTarget===a?this.lockProgress=Math.min(1,this.lockProgress+t/this.player.spec.lockTime):(this.lockTarget=a,this.lockProgress=.08),this.lockState=this.lockProgress>=1?"locked":"locking"):(this.lockTarget=null,this.lockProgress=0,this.lockState="none");const h=[];for(const u of this.enemies){if(!u.alive)continue;this.tmpVec1.copy(u.position).sub(this.player.position);const p=this.tmpVec1.length();this.tmpProj.copy(u.position).project(this.cameraController.camera);const g=this.tmpProj.z>-1&&this.tmpProj.z<1,v=(this.tmpProj.x*.5+.5)*e,m=(-this.tmpProj.y*.5+.5)*n,f=this.tmpVec1.dot(this.player.right),b=this.tmpVec1.dot(this.player.up),y=Math.atan2(f,b);let x="searching";u===this.lockTarget&&(x=this.lockState==="locked"?"locked":"locking"),h.push({id:u.id,callsign:u.callsign,screenX:v,screenY:m,distanceM:p,hpRatio:u.hp/u.maxHp,lockState:x,visible:g,edgeAngle:y})}let d={x:0,y:0,visible:!1};if(l&&c<1600){const u=c/oc;this.tmpVec1.copy(l.position).addScaledVector(l.velocity,u),this.tmpProj.copy(this.tmpVec1).project(this.cameraController.camera),this.tmpProj.z>-1&&this.tmpProj.z<1&&(d={x:(this.tmpProj.x*.5+.5)*e,y:(-this.tmpProj.y*.5+.5)*n,visible:!0})}return{targetItems:h,lead:d}}checkCollisions(){for(let t=this.weapons.bullets.length-1;t>=0;t--){const e=this.weapons.bullets[t];if(e.fromPlayer){let n=!1;for(const i of this.enemies)if(i.alive&&e.position.distanceToSquared(i.position)<256){this.weapons.spawnHitSpark(e.position);const r=i.applyDamage(e.damage);this.audio.playHit(),this.tmpProj.copy(i.position).project(this.cameraController.camera),this.hud.flashHitMarker((this.tmpProj.x*.5+.5)*(window.innerWidth||1),(-this.tmpProj.y*.5+.5)*(window.innerHeight||1)),r?(this.player.score+=150,this.player.kills++,this.weapons.spawnExplosion(i.position,1.55),this.particles.emitDebrisBurst(i.position,32,85),this.audio.playExplosion(),this.hitStopTimer=.14,this.cameraController.triggerShockwave(.85)):this.particles.emitDebrisBurst(e.position,6,40),n=!0;break}n&&(this.scene.remove(e.mesh),this.weapons.bullets.splice(t,1))}else if(this.started&&!this.gameOver&&e.position.distanceToSquared(this.player.position)<100){const n=e.damage*this.player.spec.armorMultiplier;this.player.hp=Math.max(0,this.player.hp-n),this.hitFlash=Math.min(1,this.hitFlash+.55),this.weapons.spawnHitSpark(e.position),this.scene.remove(e.mesh),this.weapons.bullets.splice(t,1),this.player.hp<=0&&this.triggerGameOver()}}for(let t=this.weapons.missiles.length-1;t>=0;t--){const e=this.weapons.missiles[t];if(e.fromPlayer){let n=!1;for(const i of this.enemies)if(i.alive&&e.position.distanceToSquared(i.position)<484){i.applyDamage(120),this.player.score+=250,this.player.kills++,this.weapons.spawnExplosion(i.position,1.85),this.particles.emitDebrisBurst(i.position,44,110),this.audio.playExplosion(),this.hitStopTimer=.15,this.cameraController.triggerShockwave(1),this.tmpProj.copy(i.position).project(this.cameraController.camera),this.hud.flashHitMarker((this.tmpProj.x*.5+.5)*(window.innerWidth||1),(-this.tmpProj.y*.5+.5)*(window.innerHeight||1)),n=!0;break}n&&(this.scene.remove(e.mesh),this.weapons.missiles.splice(t,1))}else if(this.started&&!this.gameOver&&!e.flareDistracted&&e.position.distanceToSquared(this.player.position)<196){const n=28*this.player.spec.armorMultiplier;this.player.hp=Math.max(0,this.player.hp-n),this.hitFlash=.9,this.cameraController.triggerShockwave(.9),this.weapons.spawnExplosion(this.player.position,.9),this.particles.emitDebrisBurst(this.player.position,22,65),this.audio.playExplosion(),this.scene.remove(e.mesh),this.weapons.missiles.splice(t,1),this.player.hp<=0&&this.triggerGameOver()}else e.position.y<this.environment.getGroundHeight(e.position.x,e.position.z)&&(this.weapons.spawnExplosion(e.position,.72),this.scene.remove(e.mesh),this.weapons.missiles.splice(t,1))}}loop=t=>{this.rafId=requestAnimationFrame(this.loop);const e=(t-this.lastTimestamp)/1e3;this.lastTimestamp=t;const n=Math.min(Math.max(e,.001),.05);if(this.started&&(this.paused||this.helpVisible&&!this.gameOver)){this.postProcessor.render(this.scene,this.cameraController.camera,this.postParams);return}let i=n;this.hitStopTimer>0&&(this.hitStopTimer=Math.max(0,this.hitStopTimer-n),i=n*.18),this.boomFlash=Math.max(0,this.boomFlash-n*2.4),this.hitFlash=Math.max(0,this.hitFlash-n*3.2),this.cannonFireCooldown=Math.max(0,this.cannonFireCooldown-i),this.missileFireCooldown=Math.max(0,this.missileFireCooldown-i),this.cameraController.getAimWorldDirection(this.input.state.aimX,this.input.state.aimY,this.aimDir);const r=this.started&&this.cameraController.mode==="cockpit",a=this.player.update(i,this.input.state,this.aimDir,r),o=this.carrier.getApproachCue(this.player.position,this.player.forward,-this.player.velocity.y,this.player.gearDown);if(this.started&&!this.gameOver&&!this.player.arrested&&this.player.gearDown){const C=Math.abs(ue.radToDeg(this.player.forward.angleTo(this.carrier.heading))),N=-this.player.velocity.y,U=this.carrier.isTrapZone(this.player.position),G=this.player.speedKmh<this.TRAP_MAX_SPEED_KMH,k=C<this.TRAP_HEADING_DEG,B=N<this.TRAP_MAX_SINK_MPS;o&&U&&G&&k&&B&&this.performTrap()}if(this.player.arrested){this.player.position.copy(this.carrier.position),this.player.position.y=this.carrier.deckTopY;const C=new R(0,0,-1);this.player.quaternion.setFromUnitVectors(C,this.carrier.heading),this.player.syncBasis(),this.player.speedKmh=0,this.player.velocity.set(0,0,0);const N=this.input.state.afterburner&&!this.wasAfterburner;this.wasAfterburner=this.input.state.afterburner,N&&(this.player.relaunch(this.carrier.heading),this.wasAfterburner=!1)}a.justBrokeMach1&&(this.audio.playSonicBoom(),this.cameraController.triggerShockwave(1.1),this.boomFlash=1),this.started&&!this.gameOver&&this.input.state.fireCannon&&this.tryFireCannon();let l=0;for(const C of this.enemies){if(!C.alive)continue;l++;let N=null;for(const G of this.weapons.missiles)if(G.fromPlayer&&!G.flareDistracted&&G.target===C){const k=G.position.distanceTo(C.position);(N===null||k<N)&&(N=k)}const U=C.update(i,this.player.position,this.player.velocity,this.player.forward,N,this.carrier.position,this.player.arrested);this.started&&!this.gameOver&&U&&(U.deployFlare&&this.weapons.spawnFlares(C.position,C.right,C.forward,C.velocity,!1),U.firePrimary&&(C.rig.muzzleAnchor.getWorldPosition(this.tmpVec1),this.weapons.spawnBullet(this.tmpVec1,C.forward,C.velocity,!1)),U.fireMissile&&this.weapons.spawnMissile(C.position,C.forward,C.velocity.length(),{position:this.player.position,velocity:this.player.velocity,alive:!0},!1))}this.started&&!this.gameOver&&l===0&&(this.waveBannerShowing||(this.waveBannerShowing=!0,this.hud.showWaveBanner(`WAVE ${this.player.wave} CLEARED`,"REARMING · +30 HP · +3 MSL · +4 FLARES")),this.waveClearDelay+=i,this.waveClearDelay>=2.8&&(this.waveClearDelay=0,this.waveBannerShowing=!1,this.hud.hideWaveBanner(),this.player.wave++,this.player.resupplyWave(),this.spawnWave(this.player.wave))),this.weapons.update(i),this.checkCollisions(),this.started?this.cameraController.update(i,this.player,this.started):this.cameraController.updateOrbit(i,this.player),this.environment.update(i,this.player.position),this.carrier.update(i);const c=window.innerWidth||1,h=window.innerHeight||1;this.tmpVec1.copy(this.player.position).addScaledVector(this.player.forward,260),this.tmpProj.copy(this.tmpVec1).project(this.cameraController.camera);const d=this.tmpProj.z>-1&&this.tmpProj.z<1,u=(this.tmpProj.x*.5+.5)*c,p=(-this.tmpProj.y*.5+.5)*h;this.tmpVec1.copy(this.player.position).addScaledVector(this.player.velocity,1.4),this.tmpProj.copy(this.tmpVec1).project(this.cameraController.camera);const g=this.tmpProj.z>-1&&this.tmpProj.z<1,v=(this.tmpProj.x*.5+.5)*c,m=(-this.tmpProj.y*.5+.5)*h,{targetItems:f,lead:b}=this.updateLockOn(i),y=[];this.yawFwd.set(this.player.forward.x,0,this.player.forward.z).normalize(),this.yawRight.set(-this.yawFwd.z,0,this.yawFwd.x);const x=this.yawFwd,L=this.yawRight;for(const C of this.enemies)C.alive&&(this.tmpVec1.copy(C.position).sub(this.player.position),y.push({relX:this.tmpVec1.dot(L),relZ:-this.tmpVec1.dot(x),kind:"enemy"}));const P=Math.max(0,Math.min(1,(a.speedKmh-this.player.spec.minSpeedKmh)/(this.player.spec.maxAbSpeedKmh-this.player.spec.minSpeedKmh)));this.particles.update(i,this.cameraController.camera.position,this.player.velocity,this.player.position,this.player.forward,this.player.right,P,this.started&&a.afterburner);let A=!1;this.rwrThreats.length=0;for(const C of this.weapons.missiles)if(!C.fromPlayer&&!C.flareDistracted){A=!0,this.tmpVec1.copy(C.position).sub(this.player.position);const N=this.tmpVec1.dot(L),U=-this.tmpVec1.dot(x);y.push({relX:N,relZ:U,kind:"missile"}),this.rwrThreats.push({angleRad:Math.atan2(N,-U)})}if(this.hud.update(n,a,this.input.state.mousePxX,this.input.state.mousePxY,u,p,d,v,m,g,f,b,y,this.player.spec.lockRange,this.lockState,A,this.rwrThreats,o),this.started){const C=Math.max(0,Math.min(1,a.altitudeM/4200));this.audio.update(n,P,a.throttle,a.afterburner,r,this.lockState,A,a.gpwsWarning,C)}const D=this.started?this.environment.getCloudDensityAt(this.cameraController.camera.position):0;this.smoothCloudMist=ue.damp(this.smoothCloudMist,D,5.5,n),this.cameraController.camera.getWorldDirection(this.camFwd);const S=this.camFwd.dot(this.environment.sunDirection),_=S>.35?Math.pow((S-.35)/.65,2):0;this.sunWorldScratch.copy(this.cameraController.camera.position).addScaledVector(this.environment.sunDirection,8e3).project(this.cameraController.camera),this.postParams.radialBlur=this.started?Math.min(1,Math.max(0,(P-.42)*1.1)+(a.afterburner?.38:0)+(a.supersonic?.32:0)):0,this.postParams.chromaOffset=this.started?Math.min(1,(a.afterburner?.25:0)+(a.supersonic?.35:0)+this.boomFlash*.85):0,this.postParams.gVignette=this.started?Math.min(1,Math.max(0,(a.gForce-3)*.16)+(a.cobraActive?.45:0)):0,this.postParams.negGVignette=Math.min(1,Math.max(0,-a.gForce*.42)+this.hitFlash*.72),this.postParams.sunGlare=_,this.postParams.sunScreenX=this.sunWorldScratch.x*.5+.5,this.postParams.sunScreenY=this.sunWorldScratch.y*.5+.5,this.postParams.cloudMist=this.smoothCloudMist,this.postParams.boomFlash=this.boomFlash,this.postProcessor.render(this.scene,this.cameraController.camera,this.postParams)};dispose(){this.rafId!==null&&cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.handleResize),this.input.dispose(),this.audio.dispose(),this.weapons.clear(),this.particles.clear(),this.postProcessor.dispose(),this.carrier.dispose();for(const t of this.enemies)t.dispose();this.renderer.dispose()}}const V0=document.getElementById("game-canvas"),G0=document.getElementById("hud-root");new z0(V0,G0);
