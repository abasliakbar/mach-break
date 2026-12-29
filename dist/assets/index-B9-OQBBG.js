(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Pa="172",pc=0,no=1,mc=2,vl=1,gc=2,_n=3,Un=0,Le=1,be=2,In=0,wi=1,Ge=2,io=3,so=4,vc=5,Yn=100,_c=101,xc=102,Mc=103,yc=104,Sc=200,wc=201,Ec=202,bc=203,zr=204,Vr=205,Tc=206,Ac=207,Cc=208,Rc=209,Pc=210,Lc=211,Dc=212,Ic=213,Uc=214,Gr=0,Hr=1,Wr=2,Ai=3,Xr=4,qr=5,Yr=6,Kr=7,_l=0,Fc=1,Nc=2,yn=0,Oc=1,Bc=2,kc=3,xl=4,zc=5,Vc=6,Gc=7,Ml=300,Ci=301,Ri=302,Zr=303,$r=304,tr=306,es=1e3,Zn=1001,Jr=1002,He=1003,Hc=1004,cs=1005,Ve=1006,ar=1007,Dn=1008,cn=1009,yl=1010,Sl=1011,ns=1012,La=1013,jn=1014,ln=1015,Fi=1016,Da=1017,Ia=1018,Pi=1020,wl=35902,El=1021,bl=1022,Ye=1023,Tl=1024,Al=1025,Ei=1026,Li=1027,Ua=1028,Fa=1029,Cl=1030,Na=1031,Oa=1033,ks=33776,zs=33777,Vs=33778,Gs=33779,jr=35840,Qr=35841,ta=35842,ea=35843,na=36196,ia=37492,sa=37496,ra=37808,aa=37809,oa=37810,la=37811,ca=37812,ha=37813,ua=37814,da=37815,fa=37816,pa=37817,ma=37818,ga=37819,va=37820,_a=37821,Hs=36492,xa=36494,Ma=36495,Rl=36283,ya=36284,Sa=36285,wa=36286,Wc=3200,Xc=3201,Pl=0,qc=1,Ln="",Ie="srgb",Di="srgb-linear",Ks="linear",ee="srgb",ii=7680,ro=519,Yc=512,Kc=513,Zc=514,Ll=515,$c=516,Jc=517,jc=518,Qc=519,ao=35044,oo="300 es",Mn=2e3,Zs=2001;class Ni{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const we=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let lo=1234567;const $i=Math.PI/180,is=180/Math.PI;function ti(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(we[s&255]+we[s>>8&255]+we[s>>16&255]+we[s>>24&255]+"-"+we[t&255]+we[t>>8&255]+"-"+we[t>>16&15|64]+we[t>>24&255]+"-"+we[e&63|128]+we[e>>8&255]+"-"+we[e>>16&255]+we[e>>24&255]+we[n&255]+we[n>>8&255]+we[n>>16&255]+we[n>>24&255]).toLowerCase()}function Xt(s,t,e){return Math.max(t,Math.min(e,s))}function Ba(s,t){return(s%t+t)%t}function th(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function eh(s,t,e){return s!==t?(e-s)/(t-s):0}function Ji(s,t,e){return(1-e)*s+e*t}function nh(s,t,e,n){return Ji(s,t,1-Math.exp(-e*n))}function ih(s,t=1){return t-Math.abs(Ba(s,t*2)-t)}function sh(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function rh(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function ah(s,t){return s+Math.floor(Math.random()*(t-s+1))}function oh(s,t){return s+Math.random()*(t-s)}function lh(s){return s*(.5-Math.random())}function ch(s){s!==void 0&&(lo=s);let t=lo+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function hh(s){return s*$i}function uh(s){return s*is}function dh(s){return(s&s-1)===0&&s!==0}function fh(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function ph(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function mh(s,t,e,n,i){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),u=a((t-n)/2),p=r((n-t)/2),g=a((n-t)/2);switch(i){case"XYX":s.set(o*h,l*d,l*u,o*c);break;case"YZY":s.set(l*u,o*h,l*d,o*c);break;case"ZXZ":s.set(l*d,l*u,o*h,o*c);break;case"XZX":s.set(o*h,l*g,l*p,o*c);break;case"YXY":s.set(l*p,o*h,l*g,o*c);break;case"ZYZ":s.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function _i(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ce(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const me={DEG2RAD:$i,RAD2DEG:is,generateUUID:ti,clamp:Xt,euclideanModulo:Ba,mapLinear:th,inverseLerp:eh,lerp:Ji,damp:nh,pingpong:ih,smoothstep:sh,smootherstep:rh,randInt:ah,randFloat:oh,randFloatSpread:lh,seededRandom:ch,degToRad:hh,radToDeg:uh,isPowerOfTwo:dh,ceilPowerOfTwo:fh,floorPowerOfTwo:ph,setQuaternionFromProperEuler:mh,normalize:Ce,denormalize:_i};class pt{constructor(t=0,e=0){pt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Gt{constructor(t,e,n,i,r,a,o,l,c){Gt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],g=n[8],_=i[0],m=i[3],f=i[6],E=i[1],y=i[4],x=i[7],L=i[2],C=i[5],A=i[8];return r[0]=a*_+o*E+l*L,r[3]=a*m+o*y+l*C,r[6]=a*f+o*x+l*A,r[1]=c*_+h*E+d*L,r[4]=c*m+h*y+d*C,r[7]=c*f+h*x+d*A,r[2]=u*_+p*E+g*L,r[5]=u*m+p*y+g*C,r[8]=u*f+p*x+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,p=c*r-a*l,g=e*d+n*u+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=d*_,t[1]=(i*c-h*n)*_,t[2]=(o*n-i*a)*_,t[3]=u*_,t[4]=(h*e-i*l)*_,t[5]=(i*r-o*e)*_,t[6]=p*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(or.makeScale(t,e)),this}rotate(t){return this.premultiply(or.makeRotation(-t)),this}translate(t,e){return this.premultiply(or.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const or=new Gt;function Dl(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function $s(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function gh(){const s=$s("canvas");return s.style.display="block",s}const co={};function xi(s){s in co||(co[s]=!0,console.warn(s))}function vh(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function _h(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function xh(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ho=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uo=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mh(){const s={enabled:!0,workingColorSpace:Di,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ee&&(i.r=Sn(i.r),i.g=Sn(i.g),i.b=Sn(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ee&&(i.r=bi(i.r),i.g=bi(i.g),i.b=bi(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ln?Ks:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Di]:{primaries:t,whitePoint:n,transfer:Ks,toXYZ:ho,fromXYZ:uo,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:t,whitePoint:n,transfer:ee,toXYZ:ho,fromXYZ:uo,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}}),s}const $t=Mh();function Sn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function bi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let si;class yh{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{si===void 0&&(si=$s("canvas")),si.width=t.width,si.height=t.height;const n=si.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=si}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=$s("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Sn(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Sn(e[n]/255)*255):e[n]=Sn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Sh=0;class Il{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Sh++}),this.uuid=ti(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(lr(i[a].image)):r.push(lr(i[a]))}else r=lr(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function lr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?yh.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let wh=0;class Te extends Ni{constructor(t=Te.DEFAULT_IMAGE,e=Te.DEFAULT_MAPPING,n=Zn,i=Zn,r=Ve,a=Dn,o=Ye,l=cn,c=Te.DEFAULT_ANISOTROPY,h=Ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wh++}),this.uuid=ti(),this.name="",this.source=new Il(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ml)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case es:t.x=t.x-Math.floor(t.x);break;case Zn:t.x=t.x<0?0:1;break;case Jr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case es:t.y=t.y-Math.floor(t.y);break;case Zn:t.y=t.y<0?0:1;break;case Jr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Te.DEFAULT_IMAGE=null;Te.DEFAULT_MAPPING=Ml;Te.DEFAULT_ANISOTROPY=1;class ne{constructor(t=0,e=0,n=0,i=1){ne.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],g=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,x=(p+1)/2,L=(f+1)/2,C=(h+u)/4,A=(d+_)/4,D=(g+m)/4;return y>x&&y>L?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=C/n,r=A/n):x>L?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=C/i,r=D/i):L<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(L),n=A/r,i=D/r),this.set(n,i,r,e),this}let E=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(d-_)/E,this.z=(u-h)/E,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this.w=Xt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this.w=Xt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Eh extends Ni{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ne(0,0,t,e),this.scissorTest=!1,this.viewport=new ne(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ve,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Te(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new Il(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Fn extends Eh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Ul extends Te{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=He,this.minFilter=He,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class bh extends Te{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=He,this.minFilter=He,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class rn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3];const u=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(d!==_||l!==u||c!==p||h!==g){let m=1-o;const f=l*u+c*p+h*g+d*_,E=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){const L=Math.sqrt(y),C=Math.atan2(L,f*E);m=Math.sin(m*C)/L,o=Math.sin(o*C)/L}const x=o*E;if(l=l*m+u*x,c=c*m+p*x,h=h*m+g*x,d=d*m+_*x,m===1-o){const L=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=L,c*=L,h*=L,d*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[a],u=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*d+l*p-c*u,t[e+1]=l*g+h*u+c*d-o*p,t[e+2]=c*g+h*p+o*u-l*d,t[e+3]=h*g-o*d-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(r/2),u=l(n/2),p=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"YZX":this._x=u*h*d+c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d-u*p*g;break;case"XZY":this._x=u*h*d-c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-i)*p}else if(n>o&&n>d){const p=2*Math.sqrt(1+n-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+c)/p}else if(o>d){const p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+d-n-o);this._w=(a-i)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*i+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(t=0,e=0,n=0){R.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fo.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=i+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return cr.copy(this).projectOnVector(t),this.sub(cr)}reflect(t){return this.sub(cr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const cr=new R,fo=new rn;class ei{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(je.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(je.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=je.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,je):je.fromBufferAttribute(r,a),je.applyMatrix4(t.matrixWorld),this.expandByPoint(je);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),hs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),hs.copy(n.boundingBox)),hs.applyMatrix4(t.matrixWorld),this.union(hs)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,je),je.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Vi),us.subVectors(this.max,Vi),ri.subVectors(t.a,Vi),ai.subVectors(t.b,Vi),oi.subVectors(t.c,Vi),En.subVectors(ai,ri),bn.subVectors(oi,ai),kn.subVectors(ri,oi);let e=[0,-En.z,En.y,0,-bn.z,bn.y,0,-kn.z,kn.y,En.z,0,-En.x,bn.z,0,-bn.x,kn.z,0,-kn.x,-En.y,En.x,0,-bn.y,bn.x,0,-kn.y,kn.x,0];return!hr(e,ri,ai,oi,us)||(e=[1,0,0,0,1,0,0,0,1],!hr(e,ri,ai,oi,us))?!1:(ds.crossVectors(En,bn),e=[ds.x,ds.y,ds.z],hr(e,ri,ai,oi,us))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,je).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(je).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const fn=[new R,new R,new R,new R,new R,new R,new R,new R],je=new R,hs=new ei,ri=new R,ai=new R,oi=new R,En=new R,bn=new R,kn=new R,Vi=new R,us=new R,ds=new R,zn=new R;function hr(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){zn.fromArray(s,r);const o=i.x*Math.abs(zn.x)+i.y*Math.abs(zn.y)+i.z*Math.abs(zn.z),l=t.dot(zn),c=e.dot(zn),h=n.dot(zn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Th=new ei,Gi=new R,ur=new R;class Oi{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Th.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gi.subVectors(t,this.center);const e=Gi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Gi,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ur.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gi.copy(t.center).add(ur)),this.expandByPoint(Gi.copy(t.center).sub(ur))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const pn=new R,dr=new R,fs=new R,Tn=new R,fr=new R,ps=new R,pr=new R;class Fl{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pn.copy(this.origin).addScaledVector(this.direction,e),pn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){dr.copy(t).add(e).multiplyScalar(.5),fs.copy(e).sub(t).normalize(),Tn.copy(this.origin).sub(dr);const r=t.distanceTo(e)*.5,a=-this.direction.dot(fs),o=Tn.dot(this.direction),l=-Tn.dot(fs),c=Tn.lengthSq(),h=Math.abs(1-a*a);let d,u,p,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){const _=1/h;d*=_,u*=_,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(dr).addScaledVector(fs,u),p}intersectSphere(t,e){pn.subVectors(t.center,this.origin);const n=pn.dot(this.direction),i=pn.dot(pn)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,pn)!==null}intersectTriangle(t,e,n,i,r){fr.subVectors(e,t),ps.subVectors(n,t),pr.crossVectors(fr,ps);let a=this.direction.dot(pr),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Tn.subVectors(this.origin,t);const l=o*this.direction.dot(ps.crossVectors(Tn,ps));if(l<0)return null;const c=o*this.direction.dot(fr.cross(Tn));if(c<0||l+c>a)return null;const h=-o*Tn.dot(pr);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ie{constructor(t,e,n,i,r,a,o,l,c,h,d,u,p,g,_,m){ie.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,d,u,p,g,_,m)}set(t,e,n,i,r,a,o,l,c,h,d,u,p,g,_,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=i,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ie().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/li.setFromMatrixColumn(t,0).length(),r=1/li.setFromMatrixColumn(t,1).length(),a=1/li.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=a*h,p=a*d,g=o*h,_=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=p+g*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){const u=l*h,p=l*d,g=c*h,_=c*d;e[0]=u+_*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){const u=l*h,p=l*d,g=c*h,_=c*d;e[0]=u-_*o,e[4]=-a*d,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const u=a*h,p=a*d,g=o*h,_=o*d;e[0]=l*h,e[4]=g*c-p,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,p=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-u*d,e[8]=g*d+p,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*d+g,e[10]=u-_*d}else if(t.order==="XZY"){const u=a*l,p=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=a*h,e[9]=p*d-g,e[2]=g*d-p,e[6]=o*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ah,t,Ch)}lookAt(t,e,n){const i=this.elements;return Oe.subVectors(t,e),Oe.lengthSq()===0&&(Oe.z=1),Oe.normalize(),An.crossVectors(n,Oe),An.lengthSq()===0&&(Math.abs(n.z)===1?Oe.x+=1e-4:Oe.z+=1e-4,Oe.normalize(),An.crossVectors(n,Oe)),An.normalize(),ms.crossVectors(Oe,An),i[0]=An.x,i[4]=ms.x,i[8]=Oe.x,i[1]=An.y,i[5]=ms.y,i[9]=Oe.y,i[2]=An.z,i[6]=ms.z,i[10]=Oe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],g=n[2],_=n[6],m=n[10],f=n[14],E=n[3],y=n[7],x=n[11],L=n[15],C=i[0],A=i[4],D=i[8],S=i[12],v=i[1],P=i[5],I=i[9],U=i[13],V=i[2],X=i[6],G=i[10],$=i[14],k=i[3],at=i[7],ct=i[11],gt=i[15];return r[0]=a*C+o*v+l*V+c*k,r[4]=a*A+o*P+l*X+c*at,r[8]=a*D+o*I+l*G+c*ct,r[12]=a*S+o*U+l*$+c*gt,r[1]=h*C+d*v+u*V+p*k,r[5]=h*A+d*P+u*X+p*at,r[9]=h*D+d*I+u*G+p*ct,r[13]=h*S+d*U+u*$+p*gt,r[2]=g*C+_*v+m*V+f*k,r[6]=g*A+_*P+m*X+f*at,r[10]=g*D+_*I+m*G+f*ct,r[14]=g*S+_*U+m*$+f*gt,r[3]=E*C+y*v+x*V+L*k,r[7]=E*A+y*P+x*X+L*at,r[11]=E*D+y*I+x*G+L*ct,r[15]=E*S+y*U+x*$+L*gt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],p=t[14],g=t[3],_=t[7],m=t[11],f=t[15];return g*(+r*l*d-i*c*d-r*o*u+n*c*u+i*o*p-n*l*p)+_*(+e*l*p-e*c*u+r*a*u-i*a*p+i*c*h-r*l*h)+m*(+e*c*d-e*o*p-r*a*d+n*a*p+r*o*h-n*c*h)+f*(-i*o*h-e*l*d+e*o*u+i*a*d-n*a*u+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],p=t[11],g=t[12],_=t[13],m=t[14],f=t[15],E=d*m*c-_*u*c+_*l*p-o*m*p-d*l*f+o*u*f,y=g*u*c-h*m*c-g*l*p+a*m*p+h*l*f-a*u*f,x=h*_*c-g*d*c+g*o*p-a*_*p-h*o*f+a*d*f,L=g*d*l-h*_*l-g*o*u+a*_*u+h*o*m-a*d*m,C=e*E+n*y+i*x+r*L;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/C;return t[0]=E*A,t[1]=(_*u*r-d*m*r-_*i*p+n*m*p+d*i*f-n*u*f)*A,t[2]=(o*m*r-_*l*r+_*i*c-n*m*c-o*i*f+n*l*f)*A,t[3]=(d*l*r-o*u*r-d*i*c+n*u*c+o*i*p-n*l*p)*A,t[4]=y*A,t[5]=(h*m*r-g*u*r+g*i*p-e*m*p-h*i*f+e*u*f)*A,t[6]=(g*l*r-a*m*r-g*i*c+e*m*c+a*i*f-e*l*f)*A,t[7]=(a*u*r-h*l*r+h*i*c-e*u*c-a*i*p+e*l*p)*A,t[8]=x*A,t[9]=(g*d*r-h*_*r-g*n*p+e*_*p+h*n*f-e*d*f)*A,t[10]=(a*_*r-g*o*r+g*n*c-e*_*c-a*n*f+e*o*f)*A,t[11]=(h*o*r-a*d*r-h*n*c+e*d*c+a*n*p-e*o*p)*A,t[12]=L*A,t[13]=(h*_*i-g*d*i+g*n*u-e*_*u-h*n*m+e*d*m)*A,t[14]=(g*o*i-a*_*i-g*n*l+e*_*l+a*n*m-e*o*m)*A,t[15]=(a*d*i-h*o*i+h*n*l-e*d*l-a*n*u+e*o*u)*A,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,p=r*h,g=r*d,_=a*h,m=a*d,f=o*d,E=l*c,y=l*h,x=l*d,L=n.x,C=n.y,A=n.z;return i[0]=(1-(_+f))*L,i[1]=(p+x)*L,i[2]=(g-y)*L,i[3]=0,i[4]=(p-x)*C,i[5]=(1-(u+f))*C,i[6]=(m+E)*C,i[7]=0,i[8]=(g+y)*A,i[9]=(m-E)*A,i[10]=(1-(u+_))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=li.set(i[0],i[1],i[2]).length();const a=li.set(i[4],i[5],i[6]).length(),o=li.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Qe.copy(this);const c=1/r,h=1/a,d=1/o;return Qe.elements[0]*=c,Qe.elements[1]*=c,Qe.elements[2]*=c,Qe.elements[4]*=h,Qe.elements[5]*=h,Qe.elements[6]*=h,Qe.elements[8]*=d,Qe.elements[9]*=d,Qe.elements[10]*=d,e.setFromRotationMatrix(Qe),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=Mn){const l=this.elements,c=2*r/(e-t),h=2*r/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i);let p,g;if(o===Mn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Zs)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Mn){const l=this.elements,c=1/(e-t),h=1/(n-i),d=1/(a-r),u=(e+t)*c,p=(n+i)*h;let g,_;if(o===Mn)g=(a+r)*d,_=-2*d;else if(o===Zs)g=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const li=new R,Qe=new ie,Ah=new R(0,0,0),Ch=new R(1,1,1),An=new R,ms=new R,Oe=new R,po=new ie,mo=new rn;class Ze{constructor(t=0,e=0,n=0,i=Ze.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return po.makeRotationFromQuaternion(t),this.setFromRotationMatrix(po,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mo.setFromEuler(this),this.setFromQuaternion(mo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ze.DEFAULT_ORDER="XYZ";class Nl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Rh=0;const go=new R,ci=new rn,mn=new ie,gs=new R,Hi=new R,Ph=new R,Lh=new rn,vo=new R(1,0,0),_o=new R(0,1,0),xo=new R(0,0,1),Mo={type:"added"},Dh={type:"removed"},hi={type:"childadded",child:null},mr={type:"childremoved",child:null};class he extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rh++}),this.uuid=ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=he.DEFAULT_UP.clone();const t=new R,e=new Ze,n=new rn,i=new R(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ie},normalMatrix:{value:new Gt}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=he.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=he.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ci.setFromAxisAngle(t,e),this.quaternion.multiply(ci),this}rotateOnWorldAxis(t,e){return ci.setFromAxisAngle(t,e),this.quaternion.premultiply(ci),this}rotateX(t){return this.rotateOnAxis(vo,t)}rotateY(t){return this.rotateOnAxis(_o,t)}rotateZ(t){return this.rotateOnAxis(xo,t)}translateOnAxis(t,e){return go.copy(t).applyQuaternion(this.quaternion),this.position.add(go.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vo,t)}translateY(t){return this.translateOnAxis(_o,t)}translateZ(t){return this.translateOnAxis(xo,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?gs.copy(t):gs.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Hi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mn.lookAt(Hi,gs,this.up):mn.lookAt(gs,Hi,this.up),this.quaternion.setFromRotationMatrix(mn),i&&(mn.extractRotation(i.matrixWorld),ci.setFromRotationMatrix(mn),this.quaternion.premultiply(ci.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mo),hi.child=t,this.dispatchEvent(hi),hi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Dh),mr.child=t,this.dispatchEvent(mr),mr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mn.multiply(t.parent.matrixWorld)),t.applyMatrix4(mn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mo),hi.child=t,this.dispatchEvent(hi),hi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hi,t,Ph),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hi,Lh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}he.DEFAULT_UP=new R(0,1,0);he.DEFAULT_MATRIX_AUTO_UPDATE=!0;he.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const tn=new R,gn=new R,gr=new R,vn=new R,ui=new R,di=new R,yo=new R,vr=new R,_r=new R,xr=new R,Mr=new ne,yr=new ne,Sr=new ne;class sn{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),tn.subVectors(t,e),i.cross(tn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){tn.subVectors(i,e),gn.subVectors(n,e),gr.subVectors(t,e);const a=tn.dot(tn),o=tn.dot(gn),l=tn.dot(gr),c=gn.dot(gn),h=gn.dot(gr),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const u=1/d,p=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,vn)===null?!1:vn.x>=0&&vn.y>=0&&vn.x+vn.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vn.x),l.addScaledVector(a,vn.y),l.addScaledVector(o,vn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Mr.setScalar(0),yr.setScalar(0),Sr.setScalar(0),Mr.fromBufferAttribute(t,e),yr.fromBufferAttribute(t,n),Sr.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Mr,r.x),a.addScaledVector(yr,r.y),a.addScaledVector(Sr,r.z),a}static isFrontFacing(t,e,n,i){return tn.subVectors(n,e),gn.subVectors(t,e),tn.cross(gn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return tn.subVectors(this.c,this.b),gn.subVectors(this.a,this.b),tn.cross(gn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return sn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return sn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return sn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return sn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return sn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;ui.subVectors(i,n),di.subVectors(r,n),vr.subVectors(t,n);const l=ui.dot(vr),c=di.dot(vr);if(l<=0&&c<=0)return e.copy(n);_r.subVectors(t,i);const h=ui.dot(_r),d=di.dot(_r);if(h>=0&&d<=h)return e.copy(i);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(ui,a);xr.subVectors(t,r);const p=ui.dot(xr),g=di.dot(xr);if(g>=0&&p<=g)return e.copy(r);const _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(di,o);const m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return yo.subVectors(r,i),o=(d-h)/(d-h+(p-g)),e.copy(i).addScaledVector(yo,o);const f=1/(m+_+u);return a=_*f,o=u*f,e.copy(n).addScaledVector(ui,a).addScaledVector(di,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ol={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cn={h:0,s:0,l:0},vs={h:0,s:0,l:0};function wr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Lt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=$t.workingColorSpace){return this.r=t,this.g=e,this.b=n,$t.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=$t.workingColorSpace){if(t=Ba(t,1),e=Xt(e,0,1),n=Xt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=wr(a,r,t+1/3),this.g=wr(a,r,t),this.b=wr(a,r,t-1/3)}return $t.toWorkingColorSpace(this,i),this}setStyle(t,e=Ie){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){const n=Ol[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Sn(t.r),this.g=Sn(t.g),this.b=Sn(t.b),this}copyLinearToSRGB(t){return this.r=bi(t.r),this.g=bi(t.g),this.b=bi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return $t.fromWorkingColorSpace(Ee.copy(this),t),Math.round(Xt(Ee.r*255,0,255))*65536+Math.round(Xt(Ee.g*255,0,255))*256+Math.round(Xt(Ee.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.fromWorkingColorSpace(Ee.copy(this),e);const n=Ee.r,i=Ee.g,r=Ee.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=$t.workingColorSpace){return $t.fromWorkingColorSpace(Ee.copy(this),e),t.r=Ee.r,t.g=Ee.g,t.b=Ee.b,t}getStyle(t=Ie){$t.fromWorkingColorSpace(Ee.copy(this),t);const e=Ee.r,n=Ee.g,i=Ee.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Cn),this.setHSL(Cn.h+t,Cn.s+e,Cn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Cn),t.getHSL(vs);const n=Ji(Cn.h,vs.h,e),i=Ji(Cn.s,vs.s,e),r=Ji(Cn.l,vs.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ee=new Lt;Lt.NAMES=Ol;let Ih=0;class Bi extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ih++}),this.uuid=ti(),this.name="",this.type="Material",this.blending=wi,this.side=Un,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zr,this.blendDst=Vr,this.blendEquation=Yn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=Ai,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ro,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ii,this.stencilZFail=ii,this.stencilZPass=ii,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==wi&&(n.blending=this.blending),this.side!==Un&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==zr&&(n.blendSrc=this.blendSrc),this.blendDst!==Vr&&(n.blendDst=this.blendDst),this.blendEquation!==Yn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ai&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ro&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ii&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ii&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ii&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ge extends Bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.combine=_l,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const fe=new R,_s=new pt;class ue{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ao,this.updateRanges=[],this.gpuType=ln,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)_s.fromBufferAttribute(this,e),_s.applyMatrix3(t),this.setXY(e,_s.x,_s.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.applyMatrix3(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.applyMatrix4(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.applyNormalMatrix(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.transformDirection(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=_i(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ce(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=_i(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=_i(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=_i(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=_i(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array),i=Ce(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array),i=Ce(i,this.array),r=Ce(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ao&&(t.usage=this.usage),t}}class Bl extends ue{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class kl extends ue{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ae extends ue{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Uh=0;const qe=new ie,Er=new he,fi=new R,Be=new ei,Wi=new ei,Me=new R;class ve extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Uh++}),this.uuid=ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Dl(t)?kl:Bl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Gt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return qe.makeRotationFromQuaternion(t),this.applyMatrix4(qe),this}rotateX(t){return qe.makeRotationX(t),this.applyMatrix4(qe),this}rotateY(t){return qe.makeRotationY(t),this.applyMatrix4(qe),this}rotateZ(t){return qe.makeRotationZ(t),this.applyMatrix4(qe),this}translate(t,e,n){return qe.makeTranslation(t,e,n),this.applyMatrix4(qe),this}scale(t,e,n){return qe.makeScale(t,e,n),this.applyMatrix4(qe),this}lookAt(t){return Er.lookAt(t),Er.updateMatrix(),this.applyMatrix4(Er.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fi).negate(),this.translate(fi.x,fi.y,fi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ae(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];Be.setFromBufferAttribute(r),this.morphTargetsRelative?(Me.addVectors(this.boundingBox.min,Be.min),this.boundingBox.expandByPoint(Me),Me.addVectors(this.boundingBox.max,Be.max),this.boundingBox.expandByPoint(Me)):(this.boundingBox.expandByPoint(Be.min),this.boundingBox.expandByPoint(Be.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const n=this.boundingSphere.center;if(Be.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Wi.setFromBufferAttribute(o),this.morphTargetsRelative?(Me.addVectors(Be.min,Wi.min),Be.expandByPoint(Me),Me.addVectors(Be.max,Wi.max),Be.expandByPoint(Me)):(Be.expandByPoint(Wi.min),Be.expandByPoint(Wi.max))}Be.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Me.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Me));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Me.fromBufferAttribute(o,c),l&&(fi.fromBufferAttribute(t,c),Me.add(fi)),i=Math.max(i,n.distanceToSquared(Me))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ue(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<n.count;D++)o[D]=new R,l[D]=new R;const c=new R,h=new R,d=new R,u=new pt,p=new pt,g=new pt,_=new R,m=new R;function f(D,S,v){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,v),u.fromBufferAttribute(r,D),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,v),h.sub(c),d.sub(c),p.sub(u),g.sub(u);const P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(P),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(P),o[D].add(_),o[S].add(_),o[v].add(_),l[D].add(m),l[S].add(m),l[v].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let D=0,S=E.length;D<S;++D){const v=E[D],P=v.start,I=v.count;for(let U=P,V=P+I;U<V;U+=3)f(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const y=new R,x=new R,L=new R,C=new R;function A(D){L.fromBufferAttribute(i,D),C.copy(L);const S=o[D];y.copy(S),y.sub(L.multiplyScalar(L.dot(S))).normalize(),x.crossVectors(C,S);const P=x.dot(l[D])<0?-1:1;a.setXYZW(D,y.x,y.y,y.z,P)}for(let D=0,S=E.length;D<S;++D){const v=E[D],P=v.start,I=v.count;for(let U=P,V=P+I;U<V;U+=3)A(t.getX(U+0)),A(t.getX(U+1)),A(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ue(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);const i=new R,r=new R,a=new R,o=new R,l=new R,c=new R,h=new R,d=new R;if(t)for(let u=0,p=t.count;u<p;u+=3){const g=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Me.fromBufferAttribute(t,e),Me.normalize(),t.setXYZ(e,Me.x,Me.y,Me.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let p=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*h;for(let f=0;f<h;f++)u[g++]=c[p++]}return new ue(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ve,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const So=new ie,Vn=new Fl,xs=new Oi,wo=new R,Ms=new R,ys=new R,Ss=new R,br=new R,ws=new R,Eo=new R,Es=new R;class Tt extends he{constructor(t=new ve,e=new ge){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){ws.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],d=r[l];h!==0&&(br.fromBufferAttribute(d,t),a?ws.addScaledVector(br,h):ws.addScaledVector(br.sub(e),h))}e.add(ws)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xs.copy(n.boundingSphere),xs.applyMatrix4(r),Vn.copy(t.ray).recast(t.near),!(xs.containsPoint(Vn.origin)===!1&&(Vn.intersectSphere(xs,wo)===null||Vn.origin.distanceToSquared(wo)>(t.far-t.near)**2))&&(So.copy(r).invert(),Vn.copy(t.ray).applyMatrix4(So),!(n.boundingBox!==null&&Vn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Vn)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){const m=u[g],f=a[m.materialIndex],E=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let x=E,L=y;x<L;x+=3){const C=o.getX(x),A=o.getX(x+1),D=o.getX(x+2);i=bs(this,f,t,n,c,h,d,C,A,D),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const E=o.getX(m),y=o.getX(m+1),x=o.getX(m+2);i=bs(this,a,t,n,c,h,d,E,y,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){const m=u[g],f=a[m.materialIndex],E=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=E,L=y;x<L;x+=3){const C=x,A=x+1,D=x+2;i=bs(this,f,t,n,c,h,d,C,A,D),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const E=m,y=m+1,x=m+2;i=bs(this,a,t,n,c,h,d,E,y,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function Fh(s,t,e,n,i,r,a,o){let l;if(t.side===Le?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Un,o),l===null)return null;Es.copy(o),Es.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Es);return c<e.near||c>e.far?null:{distance:c,point:Es.clone(),object:s}}function bs(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,Ms),s.getVertexPosition(l,ys),s.getVertexPosition(c,Ss);const h=Fh(s,t,e,n,Ms,ys,Ss,Eo);if(h){const d=new R;sn.getBarycoord(Eo,Ms,ys,Ss,d),i&&(h.uv=sn.getInterpolatedAttribute(i,o,l,c,d,new pt)),r&&(h.uv1=sn.getInterpolatedAttribute(r,o,l,c,d,new pt)),a&&(h.normal=sn.getInterpolatedAttribute(a,o,l,c,d,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new R,materialIndex:0};sn.getNormal(Ms,ys,Ss,u.normal),h.face=u,h.barycoord=d}return h}class te extends ve{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let u=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(d,2));function g(_,m,f,E,y,x,L,C,A,D,S){const v=x/A,P=L/D,I=x/2,U=L/2,V=C/2,X=A+1,G=D+1;let $=0,k=0;const at=new R;for(let ct=0;ct<G;ct++){const gt=ct*P-U;for(let Dt=0;Dt<X;Dt++){const Nt=Dt*v-I;at[_]=Nt*E,at[m]=gt*y,at[f]=V,c.push(at.x,at.y,at.z),at[_]=0,at[m]=0,at[f]=C>0?1:-1,h.push(at.x,at.y,at.z),d.push(Dt/A),d.push(1-ct/D),$+=1}}for(let ct=0;ct<D;ct++)for(let gt=0;gt<A;gt++){const Dt=u+gt+X*ct,Nt=u+gt+X*(ct+1),K=u+(gt+1)+X*(ct+1),st=u+(gt+1)+X*ct;l.push(Dt,Nt,st),l.push(Nt,K,st),k+=6}o.addGroup(p,k,S),p+=k,u+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new te(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ii(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Re(s){const t={};for(let e=0;e<s.length;e++){const n=Ii(s[e]);for(const i in n)t[i]=n[i]}return t}function Nh(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function zl(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}const Oh={clone:Ii,merge:Re};var Bh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Fe extends Bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bh,this.fragmentShader=kh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ii(t.uniforms),this.uniformsGroups=Nh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Vl extends he{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=Mn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Rn=new R,bo=new pt,To=new pt;class ze extends Vl{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=is*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan($i*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return is*2*Math.atan(Math.tan($i*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Rn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Rn.x,Rn.y).multiplyScalar(-t/Rn.z),Rn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Rn.x,Rn.y).multiplyScalar(-t/Rn.z)}getViewSize(t,e){return this.getViewBounds(t,bo,To),e.subVectors(To,bo)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan($i*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const pi=-90,mi=1;class zh extends he{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new ze(pi,mi,t,e);i.layers=this.layers,this.add(i);const r=new ze(pi,mi,t,e);r.layers=this.layers,this.add(r);const a=new ze(pi,mi,t,e);a.layers=this.layers,this.add(a);const o=new ze(pi,mi,t,e);o.layers=this.layers,this.add(o);const l=new ze(pi,mi,t,e);l.layers=this.layers,this.add(l);const c=new ze(pi,mi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Mn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Zs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,u,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Gl extends Te{constructor(t,e,n,i,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ci,super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Vh extends Fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Gl(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ve}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new te(5,5,5),r=new Fe({name:"CubemapFromEquirect",uniforms:Ii(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Le,blending:In});r.uniforms.tEquirect.value=e;const a=new Tt(i,r),o=e.minFilter;return e.minFilter===Dn&&(e.minFilter=Ve),new zh(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}class ka{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Lt(t),this.density=e}clone(){return new ka(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Hl extends he{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ze,this.environmentIntensity=1,this.environmentRotation=new Ze,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Gh extends Te{constructor(t=null,e=1,n=1,i,r,a,o,l,c=He,h=He,d,u){super(null,a,o,l,c,h,i,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ao extends ue{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const gi=new ie,Co=new ie,Ts=[],Ro=new ei,Hh=new ie,Xi=new Tt,qi=new Oi;class Wh extends Tt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ao(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Hh)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gi),Ro.copy(t.boundingBox).applyMatrix4(gi),this.boundingBox.union(Ro)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Oi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gi),qi.copy(t.boundingSphere).applyMatrix4(gi),this.boundingSphere.union(qi)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Xi.geometry=this.geometry,Xi.material=this.material,Xi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qi.copy(this.boundingSphere),qi.applyMatrix4(n),t.ray.intersectsSphere(qi)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,gi),Co.multiplyMatrices(n,gi),Xi.matrixWorld=Co,Xi.raycast(t,Ts);for(let a=0,o=Ts.length;a<o;a++){const l=Ts[a];l.instanceId=r,l.object=this,e.push(l)}Ts.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ao(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gh(new Float32Array(i*this.count),i,this.count,Ua,ln));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const Tr=new R,Xh=new R,qh=new Gt;class Xn{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Tr.subVectors(n,e).cross(Xh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Tr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||qh.getNormalMatrix(t),i=this.coplanarPoint(Tr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Gn=new Oi,As=new R;class za{constructor(t=new Xn,e=new Xn,n=new Xn,i=new Xn,r=new Xn,a=new Xn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Mn){const n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],d=i[6],u=i[7],p=i[8],g=i[9],_=i[10],m=i[11],f=i[12],E=i[13],y=i[14],x=i[15];if(n[0].setComponents(l-r,u-c,m-p,x-f).normalize(),n[1].setComponents(l+r,u+c,m+p,x+f).normalize(),n[2].setComponents(l+a,u+h,m+g,x+E).normalize(),n[3].setComponents(l-a,u-h,m-g,x-E).normalize(),n[4].setComponents(l-o,u-d,m-_,x-y).normalize(),e===Mn)n[5].setComponents(l+o,u+d,m+_,x+y).normalize();else if(e===Zs)n[5].setComponents(o,d,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gn)}intersectsSprite(t){return Gn.center.set(0,0,0),Gn.radius=.7071067811865476,Gn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gn)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(As.x=i.normal.x>0?t.max.x:t.min.x,As.y=i.normal.y>0?t.max.y:t.min.y,As.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(As)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ws extends Bi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Po=new ie,Ea=new Fl,Cs=new Oi,Rs=new R;class Ar extends he{constructor(t=new ve,e=new Ws){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cs.copy(n.boundingSphere),Cs.applyMatrix4(i),Cs.radius+=r,t.ray.intersectsSphere(Cs)===!1)return;Po.copy(i).invert(),Ea.copy(t.ray).applyMatrix4(Po);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=u,_=p;g<_;g++){const m=c.getX(g);Rs.fromBufferAttribute(d,m),Lo(Rs,m,l,i,t,e,this)}}else{const u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let g=u,_=p;g<_;g++)Rs.fromBufferAttribute(d,g),Lo(Rs,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Lo(s,t,e,n,i,r,a){const o=Ea.distanceSqToPoint(s);if(o<e){const l=new R;Ea.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Ke extends he{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Yh extends Te{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Wl extends Te{constructor(t,e,n,i,r,a,o,l,c,h=Ei){if(h!==Ei&&h!==Li)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ei&&(n=jn),n===void 0&&h===Li&&(n=Pi),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:He,this.minFilter=l!==void 0?l:He,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class un{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);const h=n[i],u=n[i+1]-h,p=(a-h)/u;return(i+p)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new pt:new R);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new R,i=[],r=[],a=[],o=new R,l=new ie;for(let p=0;p<=t;p++){const g=p/t;i[p]=this.getTangentAt(g,new R)}r[0]=new R,a[0]=new R;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Xt(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(i[p],r[p])}if(e===!0){let p=Math.acos(Xt(r[0].dot(r[t]),-1,1));p/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],p*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Va extends un{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new pt){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Kh extends Va{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Ga(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,p*=h,i(a,o,u,p)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+n*o}}}const Ps=new R,Cr=new Ga,Rr=new Ga,Pr=new Ga;class Zh extends un{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new R){const n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Ps.subVectors(i[0],i[1]).add(i[0]),c=Ps);const d=i[o%r],u=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Ps.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Ps),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(d),p),_=Math.pow(d.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Cr.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,_,m),Rr.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,_,m),Pr.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Cr.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Rr.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Pr.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Cr.calc(l),Rr.calc(l),Pr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new R().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Do(s,t,e,n,i){const r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function $h(s,t){const e=1-s;return e*e*t}function Jh(s,t){return 2*(1-s)*s*t}function jh(s,t){return s*s*t}function ji(s,t,e,n){return $h(s,t)+Jh(s,e)+jh(s,n)}function Qh(s,t){const e=1-s;return e*e*e*t}function tu(s,t){const e=1-s;return 3*e*e*s*t}function eu(s,t){return 3*(1-s)*s*s*t}function nu(s,t){return s*s*s*t}function Qi(s,t,e,n,i){return Qh(s,t)+tu(s,e)+eu(s,n)+nu(s,i)}class Xl extends un{constructor(t=new pt,e=new pt,n=new pt,i=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new pt){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Qi(t,i.x,r.x,a.x,o.x),Qi(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class iu extends un{constructor(t=new R,e=new R,n=new R,i=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new R){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Qi(t,i.x,r.x,a.x,o.x),Qi(t,i.y,r.y,a.y,o.y),Qi(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ql extends un{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class su extends un{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Yl extends un{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(ji(t,i.x,r.x,a.x),ji(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ru extends un{constructor(t=new R,e=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new R){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(ji(t,i.x,r.x,a.x),ji(t,i.y,r.y,a.y),ji(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Kl extends un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){const n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(Do(o,l.x,c.x,h.x,d.x),Do(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new pt().fromArray(i))}return this}}var ba=Object.freeze({__proto__:null,ArcCurve:Kh,CatmullRomCurve3:Zh,CubicBezierCurve:Xl,CubicBezierCurve3:iu,EllipseCurve:Va,LineCurve:ql,LineCurve3:su,QuadraticBezierCurve:Yl,QuadraticBezierCurve3:ru,SplineCurve:Kl});class au extends un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ba[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new ba[i.type]().fromJSON(i))}return this}}class Io extends au{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new ql(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Yl(this.currentPoint.clone(),new pt(t,e),new pt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){const o=new Xl(this.currentPoint.clone(),new pt(t,e),new pt(n,i),new pt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Kl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){const c=new Va(t,e,n,i,r,a,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Nn extends ve{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],d=[],u=[],p=[];let g=0;const _=[],m=n/2;let f=0;E(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ae(d,3)),this.setAttribute("normal",new ae(u,3)),this.setAttribute("uv",new ae(p,2));function E(){const x=new R,L=new R;let C=0;const A=(e-t)/n;for(let D=0;D<=r;D++){const S=[],v=D/r,P=v*(e-t)+t;for(let I=0;I<=i;I++){const U=I/i,V=U*l+o,X=Math.sin(V),G=Math.cos(V);L.x=P*X,L.y=-v*n+m,L.z=P*G,d.push(L.x,L.y,L.z),x.set(X,A,G).normalize(),u.push(x.x,x.y,x.z),p.push(U,1-v),S.push(g++)}_.push(S)}for(let D=0;D<i;D++)for(let S=0;S<r;S++){const v=_[S][D],P=_[S+1][D],I=_[S+1][D+1],U=_[S][D+1];(t>0||S!==0)&&(h.push(v,P,U),C+=3),(e>0||S!==r-1)&&(h.push(P,I,U),C+=3)}c.addGroup(f,C,0),f+=C}function y(x){const L=g,C=new pt,A=new R;let D=0;const S=x===!0?t:e,v=x===!0?1:-1;for(let I=1;I<=i;I++)d.push(0,m*v,0),u.push(0,v,0),p.push(.5,.5),g++;const P=g;for(let I=0;I<=i;I++){const V=I/i*l+o,X=Math.cos(V),G=Math.sin(V);A.x=S*G,A.y=m*v,A.z=S*X,d.push(A.x,A.y,A.z),u.push(0,v,0),C.x=X*.5+.5,C.y=G*.5*v+.5,p.push(C.x,C.y),g++}for(let I=0;I<i;I++){const U=L+I,V=P+I;x===!0?h.push(V,V+1,U):h.push(V+1,V,U),D+=3}c.addGroup(f,D,x===!0?1:2),f+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ue extends Nn{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Ue(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ha extends ve{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new ae(r,3)),this.setAttribute("normal",new ae(r.slice(),3)),this.setAttribute("uv",new ae(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(E){const y=new R,x=new R,L=new R;for(let C=0;C<e.length;C+=3)p(e[C+0],y),p(e[C+1],x),p(e[C+2],L),l(y,x,L,E)}function l(E,y,x,L){const C=L+1,A=[];for(let D=0;D<=C;D++){A[D]=[];const S=E.clone().lerp(x,D/C),v=y.clone().lerp(x,D/C),P=C-D;for(let I=0;I<=P;I++)I===0&&D===C?A[D][I]=S:A[D][I]=S.clone().lerp(v,I/P)}for(let D=0;D<C;D++)for(let S=0;S<2*(C-D)-1;S++){const v=Math.floor(S/2);S%2===0?(u(A[D][v+1]),u(A[D+1][v]),u(A[D][v])):(u(A[D][v+1]),u(A[D+1][v+1]),u(A[D+1][v]))}}function c(E){const y=new R;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(E),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function h(){const E=new R;for(let y=0;y<r.length;y+=3){E.x=r[y+0],E.y=r[y+1],E.z=r[y+2];const x=m(E)/2/Math.PI+.5,L=f(E)/Math.PI+.5;a.push(x,1-L)}g(),d()}function d(){for(let E=0;E<a.length;E+=6){const y=a[E+0],x=a[E+2],L=a[E+4],C=Math.max(y,x,L),A=Math.min(y,x,L);C>.9&&A<.1&&(y<.2&&(a[E+0]+=1),x<.2&&(a[E+2]+=1),L<.2&&(a[E+4]+=1))}}function u(E){r.push(E.x,E.y,E.z)}function p(E,y){const x=E*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function g(){const E=new R,y=new R,x=new R,L=new R,C=new pt,A=new pt,D=new pt;for(let S=0,v=0;S<r.length;S+=9,v+=6){E.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),x.set(r[S+6],r[S+7],r[S+8]),C.set(a[v+0],a[v+1]),A.set(a[v+2],a[v+3]),D.set(a[v+4],a[v+5]),L.copy(E).add(y).add(x).divideScalar(3);const P=m(L);_(C,v+0,E,P),_(A,v+2,y,P),_(D,v+4,x,P)}}function _(E,y,x,L){L<0&&E.x===1&&(a[y]=E.x-1),x.x===0&&x.z===0&&(a[y]=L/2/Math.PI+.5)}function m(E){return Math.atan2(E.z,-E.x)}function f(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ha(t.vertices,t.indices,t.radius,t.details)}}class ke extends Io{constructor(t){super(t),this.uuid=ti(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Io().fromJSON(i))}return this}}const ou={triangulate:function(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=Zl(s,0,i,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,d,u,p;if(n&&(r=du(s,t,r,e)),s.length>80*e){o=c=s[0],l=h=s[1];for(let g=e;g<i;g+=e)d=s[g],u=s[g+1],d<o&&(o=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return ss(r,a,e,o,l,p,0),a}};function Zl(s,t,e,n,i){let r,a;if(i===wu(s,t,e,n)>0)for(r=t;r<e;r+=n)a=Uo(r,s[r],s[r+1],a);else for(r=e-n;r>=t;r-=n)a=Uo(r,s[r],s[r+1],a);return a&&er(a,a.next)&&(as(a),a=a.next),a}function Qn(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(er(e,e.next)||oe(e.prev,e,e.next)===0)){if(as(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ss(s,t,e,n,i,r,a){if(!s)return;!a&&r&&vu(s,n,i,r);let o=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?cu(s,n,i,r):lu(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),as(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=hu(Qn(s),t,e),ss(s,t,e,n,i,r,2)):a===2&&uu(s,t,e,n,i,r):ss(Qn(s),t,e,n,i,r,1);break}}}function lu(s){const t=s.prev,e=s,n=s.next;if(oe(t,e,n)>=0)return!1;const i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=i<r?i<a?i:a:r<a?r:a,d=o<l?o<c?o:c:l<c?l:c,u=i>r?i>a?i:a:r>a?r:a,p=o>l?o>c?o:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=p&&Mi(i,o,r,l,a,c,g.x,g.y)&&oe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function cu(s,t,e,n){const i=s.prev,r=s,a=s.next;if(oe(i,r,a)>=0)return!1;const o=i.x,l=r.x,c=a.x,h=i.y,d=r.y,u=a.y,p=o<l?o<c?o:c:l<c?l:c,g=h<d?h<u?h:u:d<u?d:u,_=o>l?o>c?o:c:l>c?l:c,m=h>d?h>u?h:u:d>u?d:u,f=Ta(p,g,t,e,n),E=Ta(_,m,t,e,n);let y=s.prevZ,x=s.nextZ;for(;y&&y.z>=f&&x&&x.z<=E;){if(y.x>=p&&y.x<=_&&y.y>=g&&y.y<=m&&y!==i&&y!==a&&Mi(o,h,l,d,c,u,y.x,y.y)&&oe(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=p&&x.x<=_&&x.y>=g&&x.y<=m&&x!==i&&x!==a&&Mi(o,h,l,d,c,u,x.x,x.y)&&oe(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=f;){if(y.x>=p&&y.x<=_&&y.y>=g&&y.y<=m&&y!==i&&y!==a&&Mi(o,h,l,d,c,u,y.x,y.y)&&oe(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=E;){if(x.x>=p&&x.x<=_&&x.y>=g&&x.y<=m&&x!==i&&x!==a&&Mi(o,h,l,d,c,u,x.x,x.y)&&oe(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function hu(s,t,e){let n=s;do{const i=n.prev,r=n.next.next;!er(i,r)&&$l(i,n,n.next,r)&&rs(i,r)&&rs(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),as(n),as(n.next),n=s=r),n=n.next}while(n!==s);return Qn(n)}function uu(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Mu(a,o)){let l=Jl(a,o);a=Qn(a,a.next),l=Qn(l,l.next),ss(a,t,e,n,i,r,0),ss(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function du(s,t,e,n){const i=[];let r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=Zl(s,o,l,n,!1),c===c.next&&(c.steiner=!0),i.push(xu(c));for(i.sort(fu),r=0;r<i.length;r++)e=pu(i[r],e);return e}function fu(s,t){return s.x-t.x}function pu(s,t){const e=mu(s,t);if(!e)return t;const n=Jl(e,s);return Qn(n,n.next),Qn(e,e.next)}function mu(s,t){let e=t,n=-1/0,i;const r=s.x,a=s.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const u=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,i=e.x<e.next.x?e:e.next,u===r))return i}e=e.next}while(e!==t);if(!i)return null;const o=i,l=i.x,c=i.y;let h=1/0,d;e=i;do r>=e.x&&e.x>=l&&r!==e.x&&Mi(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(d=Math.abs(a-e.y)/(r-e.x),rs(e,s)&&(d<h||d===h&&(e.x>i.x||e.x===i.x&&gu(i,e)))&&(i=e,h=d)),e=e.next;while(e!==o);return i}function gu(s,t){return oe(s.prev,s,t.prev)<0&&oe(t.next,s,s.next)<0}function vu(s,t,e,n){let i=s;do i.z===0&&(i.z=Ta(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,_u(i)}function _u(s){let t,e,n,i,r,a,o,l,c=1;do{for(e=s,s=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,o--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,c*=2}while(a>1);return s}function Ta(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function xu(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Mi(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function Mu(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!yu(s,t)&&(rs(s,t)&&rs(t,s)&&Su(s,t)&&(oe(s.prev,s,t.prev)||oe(s,t.prev,t))||er(s,t)&&oe(s.prev,s,s.next)>0&&oe(t.prev,t,t.next)>0)}function oe(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function er(s,t){return s.x===t.x&&s.y===t.y}function $l(s,t,e,n){const i=Ds(oe(s,t,e)),r=Ds(oe(s,t,n)),a=Ds(oe(e,n,s)),o=Ds(oe(e,n,t));return!!(i!==r&&a!==o||i===0&&Ls(s,e,t)||r===0&&Ls(s,n,t)||a===0&&Ls(e,s,n)||o===0&&Ls(e,t,n))}function Ls(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Ds(s){return s>0?1:s<0?-1:0}function yu(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&$l(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function rs(s,t){return oe(s.prev,s,s.next)<0?oe(s,t,s.next)>=0&&oe(s,s.prev,t)>=0:oe(s,t,s.prev)<0||oe(s,s.next,t)<0}function Su(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Jl(s,t){const e=new Aa(s.i,s.x,s.y),n=new Aa(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Uo(s,t,e,n){const i=new Aa(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function as(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Aa(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function wu(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}class ts{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return ts.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];Fo(t),No(n,t);let a=t.length;e.forEach(Fo);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,No(n,e[l]);const o=ou.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Fo(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function No(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class nr extends ve{constructor(t=new ke([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new ae(i,3)),this.setAttribute("uv",new ae(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const f=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:Eu;let y,x=!1,L,C,A,D;f&&(y=f.getSpacedPoints(h),x=!0,u=!1,L=f.computeFrenetFrames(h,!1),C=new R,A=new R,D=new R),u||(m=0,p=0,g=0,_=0);const S=o.extractPoints(c);let v=S.shape;const P=S.holes;if(!ts.isClockWise(v)){v=v.reverse();for(let W=0,Q=P.length;W<Q;W++){const T=P[W];ts.isClockWise(T)&&(P[W]=T.reverse())}}const U=ts.triangulateShape(v,P),V=v;for(let W=0,Q=P.length;W<Q;W++){const T=P[W];v=v.concat(T)}function X(W,Q,T){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(Q,T)}const G=v.length,$=U.length;function k(W,Q,T){let q,j,ot;const nt=W.x-Q.x,ut=W.y-Q.y,it=T.x-W.x,b=T.y-W.y,M=nt*nt+ut*ut,B=nt*b-ut*it;if(Math.abs(B)>Number.EPSILON){const Z=Math.sqrt(M),et=Math.sqrt(it*it+b*b),J=Q.x-ut/Z,St=Q.y+nt/Z,ft=T.x-b/et,_t=T.y+it/et,qt=((ft-J)*b-(_t-St)*it)/(nt*b-ut*it);q=J+nt*qt-W.x,j=St+ut*qt-W.y;const lt=q*q+j*j;if(lt<=2)return new pt(q,j);ot=Math.sqrt(lt/2)}else{let Z=!1;nt>Number.EPSILON?it>Number.EPSILON&&(Z=!0):nt<-Number.EPSILON?it<-Number.EPSILON&&(Z=!0):Math.sign(ut)===Math.sign(b)&&(Z=!0),Z?(q=-ut,j=nt,ot=Math.sqrt(M)):(q=nt,j=ut,ot=Math.sqrt(M/2))}return new pt(q/ot,j/ot)}const at=[];for(let W=0,Q=V.length,T=Q-1,q=W+1;W<Q;W++,T++,q++)T===Q&&(T=0),q===Q&&(q=0),at[W]=k(V[W],V[T],V[q]);const ct=[];let gt,Dt=at.concat();for(let W=0,Q=P.length;W<Q;W++){const T=P[W];gt=[];for(let q=0,j=T.length,ot=j-1,nt=q+1;q<j;q++,ot++,nt++)ot===j&&(ot=0),nt===j&&(nt=0),gt[q]=k(T[q],T[ot],T[nt]);ct.push(gt),Dt=Dt.concat(gt)}for(let W=0;W<m;W++){const Q=W/m,T=p*Math.cos(Q*Math.PI/2),q=g*Math.sin(Q*Math.PI/2)+_;for(let j=0,ot=V.length;j<ot;j++){const nt=X(V[j],at[j],q);ht(nt.x,nt.y,-T)}for(let j=0,ot=P.length;j<ot;j++){const nt=P[j];gt=ct[j];for(let ut=0,it=nt.length;ut<it;ut++){const b=X(nt[ut],gt[ut],q);ht(b.x,b.y,-T)}}}const Nt=g+_;for(let W=0;W<G;W++){const Q=u?X(v[W],Dt[W],Nt):v[W];x?(A.copy(L.normals[0]).multiplyScalar(Q.x),C.copy(L.binormals[0]).multiplyScalar(Q.y),D.copy(y[0]).add(A).add(C),ht(D.x,D.y,D.z)):ht(Q.x,Q.y,0)}for(let W=1;W<=h;W++)for(let Q=0;Q<G;Q++){const T=u?X(v[Q],Dt[Q],Nt):v[Q];x?(A.copy(L.normals[W]).multiplyScalar(T.x),C.copy(L.binormals[W]).multiplyScalar(T.y),D.copy(y[W]).add(A).add(C),ht(D.x,D.y,D.z)):ht(T.x,T.y,d/h*W)}for(let W=m-1;W>=0;W--){const Q=W/m,T=p*Math.cos(Q*Math.PI/2),q=g*Math.sin(Q*Math.PI/2)+_;for(let j=0,ot=V.length;j<ot;j++){const nt=X(V[j],at[j],q);ht(nt.x,nt.y,d+T)}for(let j=0,ot=P.length;j<ot;j++){const nt=P[j];gt=ct[j];for(let ut=0,it=nt.length;ut<it;ut++){const b=X(nt[ut],gt[ut],q);x?ht(b.x,b.y+y[h-1].y,y[h-1].x+T):ht(b.x,b.y,d+T)}}}K(),st();function K(){const W=i.length/3;if(u){let Q=0,T=G*Q;for(let q=0;q<$;q++){const j=U[q];It(j[2]+T,j[1]+T,j[0]+T)}Q=h+m*2,T=G*Q;for(let q=0;q<$;q++){const j=U[q];It(j[0]+T,j[1]+T,j[2]+T)}}else{for(let Q=0;Q<$;Q++){const T=U[Q];It(T[2],T[1],T[0])}for(let Q=0;Q<$;Q++){const T=U[Q];It(T[0]+G*h,T[1]+G*h,T[2]+G*h)}}n.addGroup(W,i.length/3-W,0)}function st(){const W=i.length/3;let Q=0;yt(V,Q),Q+=V.length;for(let T=0,q=P.length;T<q;T++){const j=P[T];yt(j,Q),Q+=j.length}n.addGroup(W,i.length/3-W,1)}function yt(W,Q){let T=W.length;for(;--T>=0;){const q=T;let j=T-1;j<0&&(j=W.length-1);for(let ot=0,nt=h+m*2;ot<nt;ot++){const ut=G*ot,it=G*(ot+1),b=Q+q+ut,M=Q+j+ut,B=Q+j+it,Z=Q+q+it;mt(b,M,B,Z)}}}function ht(W,Q,T){l.push(W),l.push(Q),l.push(T)}function It(W,Q,T){dt(W),dt(Q),dt(T);const q=i.length/3,j=E.generateTopUV(n,i,q-3,q-2,q-1);bt(j[0]),bt(j[1]),bt(j[2])}function mt(W,Q,T,q){dt(W),dt(Q),dt(q),dt(Q),dt(T),dt(q);const j=i.length/3,ot=E.generateSideWallUV(n,i,j-6,j-3,j-2,j-1);bt(ot[0]),bt(ot[1]),bt(ot[3]),bt(ot[1]),bt(ot[2]),bt(ot[3])}function dt(W){i.push(l[W*3+0]),i.push(l[W*3+1]),i.push(l[W*3+2])}function bt(W){r.push(W.x),r.push(W.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return bu(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ba[i.type]().fromJSON(i)),new nr(n,t.options)}}const Eu={generateTopUV:function(s,t,e,n,i){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new pt(r,a),new pt(o,l),new pt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[i*3],p=t[i*3+1],g=t[i*3+2],_=t[r*3],m=t[r*3+1],f=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new pt(a,1-l),new pt(c,1-d),new pt(u,1-g),new pt(_,1-f)]:[new pt(o,1-l),new pt(h,1-d),new pt(p,1-g),new pt(m,1-f)]}};function bu(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Js extends Ha{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Js(t.radius,t.detail)}}class hn extends ve{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=t/o,u=e/l,p=[],g=[],_=[],m=[];for(let f=0;f<h;f++){const E=f*u-a;for(let y=0;y<c;y++){const x=y*d-r;g.push(x,-E,0),_.push(0,0,1),m.push(y/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let E=0;E<o;E++){const y=E+c*f,x=E+c*(f+1),L=E+1+c*(f+1),C=E+1+c*f;p.push(y,x,C),p.push(x,L,C)}this.setIndex(p),this.setAttribute("position",new ae(g,3)),this.setAttribute("normal",new ae(_,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Wa extends ve{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],h=[];let d=t;const u=(e-t)/i,p=new R,g=new pt;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){const f=r+m/n*a;p.x=d*Math.cos(f),p.y=d*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let _=0;_<i;_++){const m=_*(n+1);for(let f=0;f<n;f++){const E=f+m,y=E,x=E+n+1,L=E+n+2,C=E+1;o.push(y,x,C),o.push(x,L,C)}}this.setIndex(o),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(c,3)),this.setAttribute("uv",new ae(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wa(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ui extends ve{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new R,u=new R,p=[],g=[],_=[],m=[];for(let f=0;f<=n;f++){const E=[],y=f/n;let x=0;f===0&&a===0?x=.5/e:f===n&&l===Math.PI&&(x=-.5/e);for(let L=0;L<=e;L++){const C=L/e;d.x=-t*Math.cos(i+C*r)*Math.sin(a+y*o),d.y=t*Math.cos(a+y*o),d.z=t*Math.sin(i+C*r)*Math.sin(a+y*o),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(C+x,1-y),E.push(c++)}h.push(E)}for(let f=0;f<n;f++)for(let E=0;E<e;E++){const y=h[f][E+1],x=h[f][E],L=h[f+1][E],C=h[f+1][E+1];(f!==0||a>0)&&p.push(y,x,C),(f!==n-1||l<Math.PI)&&p.push(x,L,C)}this.setIndex(p),this.setAttribute("position",new ae(g,3)),this.setAttribute("normal",new ae(_,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ui(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Xa extends ve{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],l=[],c=[],h=new R,d=new R,u=new R;for(let p=0;p<=n;p++)for(let g=0;g<=i;g++){const _=g/i*r,m=p/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),o.push(d.x,d.y,d.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){const _=(i+1)*p+g-1,m=(i+1)*(p-1)+g-1,f=(i+1)*(p-1)+g,E=(i+1)*p+g;a.push(_,m,E),a.push(m,f,E)}this.setIndex(a),this.setAttribute("position",new ae(o,3)),this.setAttribute("normal",new ae(l,3)),this.setAttribute("uv",new ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xa(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class en extends Bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pl,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Tu extends en{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Lt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Lt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Lt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Au extends Bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Cu extends Bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class qa extends he{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Ru extends qa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(he.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Lr=new ie,Oo=new R,Bo=new R;class jl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new za,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Oo.setFromMatrixPosition(t.matrixWorld),e.position.copy(Oo),Bo.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bo),e.updateMatrixWorld(),Lr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Lr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const ko=new ie,Yi=new R,Dr=new R;class Pu extends jl{constructor(){super(new ze(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pt(4,2),this._viewportCount=6,this._viewports=[new ne(2,1,1,1),new ne(0,1,1,1),new ne(3,1,1,1),new ne(1,1,1,1),new ne(3,0,1,1),new ne(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Yi.setFromMatrixPosition(t.matrixWorld),n.position.copy(Yi),Dr.copy(n.position),Dr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Dr),n.updateMatrixWorld(),i.makeTranslation(-Yi.x,-Yi.y,-Yi.z),ko.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ko)}}class Ql extends qa{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Pu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Ya extends Vl{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Lu extends jl{constructor(){super(new Ya(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class zo extends qa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(he.DEFAULT_UP),this.updateMatrix(),this.target=new he,this.shadow=new Lu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Du extends ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}function Vo(s,t,e,n){const i=Iu(n);switch(e){case El:return s*t;case Tl:return s*t;case Al:return s*t*2;case Ua:return s*t/i.components*i.byteLength;case Fa:return s*t/i.components*i.byteLength;case Cl:return s*t*2/i.components*i.byteLength;case Na:return s*t*2/i.components*i.byteLength;case bl:return s*t*3/i.components*i.byteLength;case Ye:return s*t*4/i.components*i.byteLength;case Oa:return s*t*4/i.components*i.byteLength;case ks:case zs:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Vs:case Gs:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Qr:case ea:return Math.max(s,16)*Math.max(t,8)/4;case jr:case ta:return Math.max(s,8)*Math.max(t,8)/2;case na:case ia:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case sa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ra:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case aa:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case oa:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case la:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ca:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ha:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case ua:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case da:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case fa:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case pa:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case ma:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ga:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case va:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case _a:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Hs:case xa:case Ma:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Rl:case ya:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Sa:case wa:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Iu(s){switch(s){case cn:case yl:return{byteLength:1,components:1};case ns:case Sl:case Fi:return{byteLength:2,components:1};case Da:case Ia:return{byteLength:2,components:4};case jn:case La:case ln:return{byteLength:4,components:1};case wl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Pa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Pa);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function tc(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Uu(s){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(s.bindBuffer(c,o),d.length===0)s.bufferSubData(c,0,h);else{d.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<d.length;p++){const g=d[u],_=d[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){const _=d[p];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var Fu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nu=`#ifdef USE_ALPHAHASH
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
#endif`,Ou=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ku=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vu=`#ifdef USE_AOMAP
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
#endif`,Gu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hu=`#ifdef USE_BATCHING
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
#endif`,Wu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ku=`#ifdef USE_IRIDESCENCE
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
#endif`,Zu=`#ifdef USE_BUMPMAP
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
#endif`,$u=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ju=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ju=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,td=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ed=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,nd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,id=`#if defined( USE_COLOR_ALPHA )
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
#endif`,sd=`#define PI 3.141592653589793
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
} // validated`,rd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ad=`vec3 transformedNormal = objectNormal;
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
#endif`,od=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ld=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ud="gl_FragColor = linearToOutputTexel( gl_FragColor );",dd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fd=`#ifdef USE_ENVMAP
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
#endif`,pd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,md=`#ifdef USE_ENVMAP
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
#endif`,gd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vd=`#ifdef USE_ENVMAP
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
#endif`,_d=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Md=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sd=`#ifdef USE_GRADIENTMAP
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
}`,wd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ed=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Td=`uniform bool receiveShadow;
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
#endif`,Ad=`#ifdef USE_ENVMAP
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
#endif`,Cd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ld=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dd=`PhysicalMaterial material;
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
#endif`,Id=`struct PhysicalMaterial {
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
}`,Ud=`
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
#endif`,Fd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Nd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Od=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wd=`#if defined( USE_POINTS_UV )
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
#endif`,Xd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$d=`#ifdef USE_MORPHTARGETS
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
#endif`,Jd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ef=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sf=`#ifdef USE_NORMALMAP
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
#endif`,rf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,af=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,of=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,uf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,df=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ff=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_f=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mf=`float getShadowMask() {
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
}`,yf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sf=`#ifdef USE_SKINNING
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
#endif`,wf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ef=`#ifdef USE_SKINNING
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
#endif`,bf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Af=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rf=`#ifdef USE_TRANSMISSION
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
#endif`,Pf=`#ifdef USE_TRANSMISSION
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
#endif`,Lf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Df=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,If=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ff=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nf=`uniform sampler2D t2D;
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
}`,Of=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,kf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vf=`#include <common>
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
}`,Gf=`#if DEPTH_PACKING == 3200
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
}`,Hf=`#define DISTANCE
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
}`,Wf=`#define DISTANCE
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
}`,Xf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yf=`uniform float scale;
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
}`,Kf=`uniform vec3 diffuse;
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
}`,Zf=`#include <common>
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
}`,$f=`uniform vec3 diffuse;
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
}`,Jf=`#define LAMBERT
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
}`,jf=`#define LAMBERT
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
}`,Qf=`#define MATCAP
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
}`,tp=`#define MATCAP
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
}`,ep=`#define NORMAL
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
}`,np=`#define NORMAL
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
}`,ip=`#define PHONG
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
}`,sp=`#define PHONG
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
}`,rp=`#define STANDARD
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
}`,ap=`#define STANDARD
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
}`,op=`#define TOON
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
}`,lp=`#define TOON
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
}`,cp=`uniform float size;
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
}`,hp=`uniform vec3 diffuse;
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
}`,up=`#include <common>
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
}`,dp=`uniform vec3 color;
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
}`,fp=`uniform float rotation;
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
}`,pp=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:Fu,alphahash_pars_fragment:Nu,alphamap_fragment:Ou,alphamap_pars_fragment:Bu,alphatest_fragment:ku,alphatest_pars_fragment:zu,aomap_fragment:Vu,aomap_pars_fragment:Gu,batching_pars_vertex:Hu,batching_vertex:Wu,begin_vertex:Xu,beginnormal_vertex:qu,bsdfs:Yu,iridescence_fragment:Ku,bumpmap_pars_fragment:Zu,clipping_planes_fragment:$u,clipping_planes_pars_fragment:Ju,clipping_planes_pars_vertex:ju,clipping_planes_vertex:Qu,color_fragment:td,color_pars_fragment:ed,color_pars_vertex:nd,color_vertex:id,common:sd,cube_uv_reflection_fragment:rd,defaultnormal_vertex:ad,displacementmap_pars_vertex:od,displacementmap_vertex:ld,emissivemap_fragment:cd,emissivemap_pars_fragment:hd,colorspace_fragment:ud,colorspace_pars_fragment:dd,envmap_fragment:fd,envmap_common_pars_fragment:pd,envmap_pars_fragment:md,envmap_pars_vertex:gd,envmap_physical_pars_fragment:Ad,envmap_vertex:vd,fog_vertex:_d,fog_pars_vertex:xd,fog_fragment:Md,fog_pars_fragment:yd,gradientmap_pars_fragment:Sd,lightmap_pars_fragment:wd,lights_lambert_fragment:Ed,lights_lambert_pars_fragment:bd,lights_pars_begin:Td,lights_toon_fragment:Cd,lights_toon_pars_fragment:Rd,lights_phong_fragment:Pd,lights_phong_pars_fragment:Ld,lights_physical_fragment:Dd,lights_physical_pars_fragment:Id,lights_fragment_begin:Ud,lights_fragment_maps:Fd,lights_fragment_end:Nd,logdepthbuf_fragment:Od,logdepthbuf_pars_fragment:Bd,logdepthbuf_pars_vertex:kd,logdepthbuf_vertex:zd,map_fragment:Vd,map_pars_fragment:Gd,map_particle_fragment:Hd,map_particle_pars_fragment:Wd,metalnessmap_fragment:Xd,metalnessmap_pars_fragment:qd,morphinstance_vertex:Yd,morphcolor_vertex:Kd,morphnormal_vertex:Zd,morphtarget_pars_vertex:$d,morphtarget_vertex:Jd,normal_fragment_begin:jd,normal_fragment_maps:Qd,normal_pars_fragment:tf,normal_pars_vertex:ef,normal_vertex:nf,normalmap_pars_fragment:sf,clearcoat_normal_fragment_begin:rf,clearcoat_normal_fragment_maps:af,clearcoat_pars_fragment:of,iridescence_pars_fragment:lf,opaque_fragment:cf,packing:hf,premultiplied_alpha_fragment:uf,project_vertex:df,dithering_fragment:ff,dithering_pars_fragment:pf,roughnessmap_fragment:mf,roughnessmap_pars_fragment:gf,shadowmap_pars_fragment:vf,shadowmap_pars_vertex:_f,shadowmap_vertex:xf,shadowmask_pars_fragment:Mf,skinbase_vertex:yf,skinning_pars_vertex:Sf,skinning_vertex:wf,skinnormal_vertex:Ef,specularmap_fragment:bf,specularmap_pars_fragment:Tf,tonemapping_fragment:Af,tonemapping_pars_fragment:Cf,transmission_fragment:Rf,transmission_pars_fragment:Pf,uv_pars_fragment:Lf,uv_pars_vertex:Df,uv_vertex:If,worldpos_vertex:Uf,background_vert:Ff,background_frag:Nf,backgroundCube_vert:Of,backgroundCube_frag:Bf,cube_vert:kf,cube_frag:zf,depth_vert:Vf,depth_frag:Gf,distanceRGBA_vert:Hf,distanceRGBA_frag:Wf,equirect_vert:Xf,equirect_frag:qf,linedashed_vert:Yf,linedashed_frag:Kf,meshbasic_vert:Zf,meshbasic_frag:$f,meshlambert_vert:Jf,meshlambert_frag:jf,meshmatcap_vert:Qf,meshmatcap_frag:tp,meshnormal_vert:ep,meshnormal_frag:np,meshphong_vert:ip,meshphong_frag:sp,meshphysical_vert:rp,meshphysical_frag:ap,meshtoon_vert:op,meshtoon_frag:lp,points_vert:cp,points_frag:hp,shadow_vert:up,shadow_frag:dp,sprite_vert:fp,sprite_frag:pp},vt={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},on={basic:{uniforms:Re([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:Re([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:Re([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:Re([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:Re([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:Re([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:Re([vt.points,vt.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:Re([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:Re([vt.common,vt.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:Re([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:Re([vt.sprite,vt.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:Re([vt.common,vt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:Re([vt.lights,vt.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};on.physical={uniforms:Re([on.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};const Is={r:0,b:0,g:0},Hn=new Ze,mp=new ie;function gp(s,t,e,n,i,r,a){const o=new Lt(0);let l=r===!0?0:1,c,h,d=null,u=0,p=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function _(y){let x=!1;const L=g(y);L===null?f(o,l):L&&L.isColor&&(f(L,1),x=!0);const C=s.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(y,x){const L=g(x);L&&(L.isCubeTexture||L.mapping===tr)?(h===void 0&&(h=new Tt(new te(1,1,1),new Fe({name:"BackgroundCubeMaterial",uniforms:Ii(on.backgroundCube.uniforms),vertexShader:on.backgroundCube.vertexShader,fragmentShader:on.backgroundCube.fragmentShader,side:Le,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,A,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Hn.copy(x.backgroundRotation),Hn.x*=-1,Hn.y*=-1,Hn.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Hn.y*=-1,Hn.z*=-1),h.material.uniforms.envMap.value=L,h.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(mp.makeRotationFromEuler(Hn)),h.material.toneMapped=$t.getTransfer(L.colorSpace)!==ee,(d!==L||u!==L.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,d=L,u=L.version,p=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):L&&L.isTexture&&(c===void 0&&(c=new Tt(new hn(2,2),new Fe({name:"BackgroundMaterial",uniforms:Ii(on.background.uniforms),vertexShader:on.background.vertexShader,fragmentShader:on.background.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=L,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=$t.getTransfer(L.colorSpace)!==ee,L.matrixAutoUpdate===!0&&L.updateMatrix(),c.material.uniforms.uvTransform.value.copy(L.matrix),(d!==L||u!==L.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,d=L,u=L.version,p=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function f(y,x){y.getRGB(Is,zl(s)),n.buffers.color.setClear(Is.r,Is.g,Is.b,x,a)}function E(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),l=x,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,f(o,l)},render:_,addToRenderList:m,dispose:E}}function vp(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let r=i,a=!1;function o(v,P,I,U,V){let X=!1;const G=d(U,I,P);r!==G&&(r=G,c(r.object)),X=p(v,U,I,V),X&&g(v,U,I,V),V!==null&&t.update(V,s.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,x(v,P,I,U),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return s.createVertexArray()}function c(v){return s.bindVertexArray(v)}function h(v){return s.deleteVertexArray(v)}function d(v,P,I){const U=I.wireframe===!0;let V=n[v.id];V===void 0&&(V={},n[v.id]=V);let X=V[P.id];X===void 0&&(X={},V[P.id]=X);let G=X[U];return G===void 0&&(G=u(l()),X[U]=G),G}function u(v){const P=[],I=[],U=[];for(let V=0;V<e;V++)P[V]=0,I[V]=0,U[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:I,attributeDivisors:U,object:v,attributes:{},index:null}}function p(v,P,I,U){const V=r.attributes,X=P.attributes;let G=0;const $=I.getAttributes();for(const k in $)if($[k].location>=0){const ct=V[k];let gt=X[k];if(gt===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(gt=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(gt=v.instanceColor)),ct===void 0||ct.attribute!==gt||gt&&ct.data!==gt.data)return!0;G++}return r.attributesNum!==G||r.index!==U}function g(v,P,I,U){const V={},X=P.attributes;let G=0;const $=I.getAttributes();for(const k in $)if($[k].location>=0){let ct=X[k];ct===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(ct=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(ct=v.instanceColor));const gt={};gt.attribute=ct,ct&&ct.data&&(gt.data=ct.data),V[k]=gt,G++}r.attributes=V,r.attributesNum=G,r.index=U}function _(){const v=r.newAttributes;for(let P=0,I=v.length;P<I;P++)v[P]=0}function m(v){f(v,0)}function f(v,P){const I=r.newAttributes,U=r.enabledAttributes,V=r.attributeDivisors;I[v]=1,U[v]===0&&(s.enableVertexAttribArray(v),U[v]=1),V[v]!==P&&(s.vertexAttribDivisor(v,P),V[v]=P)}function E(){const v=r.newAttributes,P=r.enabledAttributes;for(let I=0,U=P.length;I<U;I++)P[I]!==v[I]&&(s.disableVertexAttribArray(I),P[I]=0)}function y(v,P,I,U,V,X,G){G===!0?s.vertexAttribIPointer(v,P,I,V,X):s.vertexAttribPointer(v,P,I,U,V,X)}function x(v,P,I,U){_();const V=U.attributes,X=I.getAttributes(),G=P.defaultAttributeValues;for(const $ in X){const k=X[$];if(k.location>=0){let at=V[$];if(at===void 0&&($==="instanceMatrix"&&v.instanceMatrix&&(at=v.instanceMatrix),$==="instanceColor"&&v.instanceColor&&(at=v.instanceColor)),at!==void 0){const ct=at.normalized,gt=at.itemSize,Dt=t.get(at);if(Dt===void 0)continue;const Nt=Dt.buffer,K=Dt.type,st=Dt.bytesPerElement,yt=K===s.INT||K===s.UNSIGNED_INT||at.gpuType===La;if(at.isInterleavedBufferAttribute){const ht=at.data,It=ht.stride,mt=at.offset;if(ht.isInstancedInterleavedBuffer){for(let dt=0;dt<k.locationSize;dt++)f(k.location+dt,ht.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let dt=0;dt<k.locationSize;dt++)m(k.location+dt);s.bindBuffer(s.ARRAY_BUFFER,Nt);for(let dt=0;dt<k.locationSize;dt++)y(k.location+dt,gt/k.locationSize,K,ct,It*st,(mt+gt/k.locationSize*dt)*st,yt)}else{if(at.isInstancedBufferAttribute){for(let ht=0;ht<k.locationSize;ht++)f(k.location+ht,at.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let ht=0;ht<k.locationSize;ht++)m(k.location+ht);s.bindBuffer(s.ARRAY_BUFFER,Nt);for(let ht=0;ht<k.locationSize;ht++)y(k.location+ht,gt/k.locationSize,K,ct,gt*st,gt/k.locationSize*ht*st,yt)}}else if(G!==void 0){const ct=G[$];if(ct!==void 0)switch(ct.length){case 2:s.vertexAttrib2fv(k.location,ct);break;case 3:s.vertexAttrib3fv(k.location,ct);break;case 4:s.vertexAttrib4fv(k.location,ct);break;default:s.vertexAttrib1fv(k.location,ct)}}}}E()}function L(){D();for(const v in n){const P=n[v];for(const I in P){const U=P[I];for(const V in U)h(U[V].object),delete U[V];delete P[I]}delete n[v]}}function C(v){if(n[v.id]===void 0)return;const P=n[v.id];for(const I in P){const U=P[I];for(const V in U)h(U[V].object),delete U[V];delete P[I]}delete n[v.id]}function A(v){for(const P in n){const I=n[P];if(I[v.id]===void 0)continue;const U=I[v.id];for(const V in U)h(U[V].object),delete U[V];delete I[v.id]}}function D(){S(),a=!0,r!==i&&(r=i,c(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:D,resetDefaultState:S,dispose:L,releaseStatesOfGeometry:C,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:E}}function _p(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,d){d!==0&&(s.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];e.update(p,n,1)}function l(c,h,d,u){if(d===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_]*u[_];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function xp(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(A){return!(A!==Ye&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const D=A===Fi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==cn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==ln&&!D)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),E=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,C=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:E,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:L,maxSamples:C}}function Mp(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new Xn,o=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const p=d.length!==0||u||n!==0||i;return i=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,p){const g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,f=s.get(d);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{const E=r?0:n,y=E*4;let x=f.clippingState||null;l.value=x,x=h(g,u,y,p);for(let L=0;L!==y;++L)x[L]=e[L];f.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,p,g){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const f=p+_*4,E=u.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<f)&&(m=new Float32Array(f));for(let y=0,x=p;y!==_;++y,x+=4)a.copy(d[y]).applyMatrix4(E,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function yp(s){let t=new WeakMap;function e(a,o){return o===Zr?a.mapping=Ci:o===$r&&(a.mapping=Ri),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Zr||o===$r)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Vh(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const yi=4,Go=[.125,.215,.35,.446,.526,.582],Kn=20,Ir=new Ya,Ho=new Lt;let Ur=null,Fr=0,Nr=0,Or=!1;const qn=(1+Math.sqrt(5))/2,vi=1/qn,Wo=[new R(-qn,vi,0),new R(qn,vi,0),new R(-vi,0,qn),new R(vi,0,qn),new R(0,qn,-vi),new R(0,qn,vi),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)];class Xo{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Ur=this._renderer.getRenderTarget(),Fr=this._renderer.getActiveCubeFace(),Nr=this._renderer.getActiveMipmapLevel(),Or=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ko(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ur,Fr,Nr),this._renderer.xr.enabled=Or,t.scissorTest=!1,Us(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ci||t.mapping===Ri?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ur=this._renderer.getRenderTarget(),Fr=this._renderer.getActiveCubeFace(),Nr=this._renderer.getActiveMipmapLevel(),Or=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ve,minFilter:Ve,generateMipmaps:!1,type:Fi,format:Ye,colorSpace:Di,depthBuffer:!1},i=qo(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qo(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Sp(r)),this._blurMaterial=wp(r,t,e)}return i}_compileMaterial(t){const e=new Tt(this._lodPlanes[0],t);this._renderer.compile(e,Ir)}_sceneToCubeUV(t,e,n,i){const o=new ze(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Ho),h.toneMapping=yn,h.autoClear=!1;const p=new ge({name:"PMREM.Background",side:Le,depthWrite:!1,depthTest:!1}),g=new Tt(new te,p);let _=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,_=!0):(p.color.copy(Ho),_=!0);for(let f=0;f<6;f++){const E=f%3;E===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):E===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));const y=this._cubeSize;Us(i,E*y,f>2?y:0,y,y),h.setRenderTarget(i),_&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Ci||t.mapping===Ri;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ko()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yo());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new Tt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Us(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ir)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Wo[(i-r-1)%Wo.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new Tt(this._lodPlanes[i],c),u=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Kn-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Kn;m>Kn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Kn}`);const f=[];let E=0;for(let A=0;A<Kn;++A){const D=A/_,S=Math.exp(-D*D/2);f.push(S),A===0?E+=S:A<m&&(E+=2*S)}for(let A=0;A<f.length;A++)f[A]=f[A]/E;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=f,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:y}=this;u.dTheta.value=g,u.mipInt.value=y-n;const x=this._sizeLods[i],L=3*x*(i>y-yi?i-y+yi:0),C=4*(this._cubeSize-x);Us(e,L,C,3*x,2*x),l.setRenderTarget(e),l.render(d,Ir)}}function Sp(s){const t=[],e=[],n=[];let i=s;const r=s-yi+1+Go.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>s-yi?l=Go[a-s+yi-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,_=3,m=2,f=1,E=new Float32Array(_*g*p),y=new Float32Array(m*g*p),x=new Float32Array(f*g*p);for(let C=0;C<p;C++){const A=C%3*2/3-1,D=C>2?0:-1,S=[A,D,0,A+2/3,D,0,A+2/3,D+1,0,A,D,0,A+2/3,D+1,0,A,D+1,0];E.set(S,_*g*C),y.set(u,m*g*C);const v=[C,C,C,C,C,C];x.set(v,f*g*C)}const L=new ve;L.setAttribute("position",new ue(E,_)),L.setAttribute("uv",new ue(y,m)),L.setAttribute("faceIndex",new ue(x,f)),t.push(L),i>yi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function qo(s,t,e){const n=new Fn(s,t,e);return n.texture.mapping=tr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Us(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function wp(s,t,e){const n=new Float32Array(Kn),i=new R(0,1,0);return new Fe({name:"SphericalGaussianBlur",defines:{n:Kn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ka(),fragmentShader:`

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
		`,blending:In,depthTest:!1,depthWrite:!1})}function Yo(){return new Fe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ka(),fragmentShader:`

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
		`,blending:In,depthTest:!1,depthWrite:!1})}function Ko(){return new Fe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ka(),fragmentShader:`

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
	`}function Ep(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Zr||l===$r,h=l===Ci||l===Ri;if(c||h){let d=t.get(o);const u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Xo(s)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const p=o.image;return c&&p&&p.height>0||h&&p&&i(p)?(e===null&&(e=new Xo(s)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function bp(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&xi("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Tp(s,t,e,n){const i={},r=new WeakMap;function a(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete i[u.id];const p=r.get(u);p&&(t.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return i[u.id]===!0||(u.addEventListener("dispose",a),i[u.id]=!0,e.memory.geometries++),u}function l(d){const u=d.attributes;for(const p in u)t.update(u[p],s.ARRAY_BUFFER)}function c(d){const u=[],p=d.index,g=d.attributes.position;let _=0;if(p!==null){const E=p.array;_=p.version;for(let y=0,x=E.length;y<x;y+=3){const L=E[y+0],C=E[y+1],A=E[y+2];u.push(L,C,C,A,A,L)}}else if(g!==void 0){const E=g.array;_=g.version;for(let y=0,x=E.length/3-1;y<x;y+=3){const L=y+0,C=y+1,A=y+2;u.push(L,C,C,A,A,L)}}else return;const m=new(Dl(u)?kl:Bl)(u,1);m.version=_;const f=r.get(d);f&&t.remove(f),r.set(d,m)}function h(d){const u=r.get(d);if(u){const p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function Ap(s,t,e){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,p){s.drawElements(n,p,r,u*a),e.update(p,n,1)}function c(u,p,g){g!==0&&(s.drawElementsInstanced(n,p,r,u*a,g),e.update(p,n,g))}function h(u,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function d(u,p,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<u.length;f++)c(u[f]/a,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,u,0,_,0,g);let f=0;for(let E=0;E<g;E++)f+=p[E]*_[E];e.update(f,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Cp(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Rp(s,t,e){const n=new WeakMap,i=new ne;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let v=function(){D.dispose(),n.delete(o),o.removeEventListener("dispose",v)};var p=v;u!==void 0&&u.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],E=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let x=0;g===!0&&(x=1),_===!0&&(x=2),m===!0&&(x=3);let L=o.attributes.position.count*x,C=1;L>t.maxTextureSize&&(C=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);const A=new Float32Array(L*C*4*d),D=new Ul(A,L,C,d);D.type=ln,D.needsUpdate=!0;const S=x*4;for(let P=0;P<d;P++){const I=f[P],U=E[P],V=y[P],X=L*C*4*P;for(let G=0;G<I.count;G++){const $=G*S;g===!0&&(i.fromBufferAttribute(I,G),A[X+$+0]=i.x,A[X+$+1]=i.y,A[X+$+2]=i.z,A[X+$+3]=0),_===!0&&(i.fromBufferAttribute(U,G),A[X+$+4]=i.x,A[X+$+5]=i.y,A[X+$+6]=i.z,A[X+$+7]=0),m===!0&&(i.fromBufferAttribute(V,G),A[X+$+8]=i.x,A[X+$+9]=i.y,A[X+$+10]=i.z,A[X+$+11]=V.itemSize===4?i.w:1)}}u={count:d,texture:D,size:new pt(L,C)},n.set(o,u),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",_),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function Pp(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,d=t.get(l,h);if(i.get(d)!==c&&(t.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return d}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const ec=new Te,Zo=new Wl(1,1),nc=new Ul,ic=new bh,sc=new Gl,$o=[],Jo=[],jo=new Float32Array(16),Qo=new Float32Array(9),tl=new Float32Array(4);function ki(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=$o[i];if(r===void 0&&(r=new Float32Array(i),$o[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function _e(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function xe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function ir(s,t){let e=Jo[t];e===void 0&&(e=new Int32Array(t),Jo[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Lp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Dp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;s.uniform2fv(this.addr,t),xe(e,t)}}function Ip(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_e(e,t))return;s.uniform3fv(this.addr,t),xe(e,t)}}function Up(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;s.uniform4fv(this.addr,t),xe(e,t)}}function Fp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),xe(e,t)}else{if(_e(e,n))return;tl.set(n),s.uniformMatrix2fv(this.addr,!1,tl),xe(e,n)}}function Np(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),xe(e,t)}else{if(_e(e,n))return;Qo.set(n),s.uniformMatrix3fv(this.addr,!1,Qo),xe(e,n)}}function Op(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),xe(e,t)}else{if(_e(e,n))return;jo.set(n),s.uniformMatrix4fv(this.addr,!1,jo),xe(e,n)}}function Bp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function kp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;s.uniform2iv(this.addr,t),xe(e,t)}}function zp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_e(e,t))return;s.uniform3iv(this.addr,t),xe(e,t)}}function Vp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;s.uniform4iv(this.addr,t),xe(e,t)}}function Gp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Hp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;s.uniform2uiv(this.addr,t),xe(e,t)}}function Wp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_e(e,t))return;s.uniform3uiv(this.addr,t),xe(e,t)}}function Xp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;s.uniform4uiv(this.addr,t),xe(e,t)}}function qp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Zo.compareFunction=Ll,r=Zo):r=ec,e.setTexture2D(t||r,i)}function Yp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||ic,i)}function Kp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||sc,i)}function Zp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||nc,i)}function $p(s){switch(s){case 5126:return Lp;case 35664:return Dp;case 35665:return Ip;case 35666:return Up;case 35674:return Fp;case 35675:return Np;case 35676:return Op;case 5124:case 35670:return Bp;case 35667:case 35671:return kp;case 35668:case 35672:return zp;case 35669:case 35673:return Vp;case 5125:return Gp;case 36294:return Hp;case 36295:return Wp;case 36296:return Xp;case 35678:case 36198:case 36298:case 36306:case 35682:return qp;case 35679:case 36299:case 36307:return Yp;case 35680:case 36300:case 36308:case 36293:return Kp;case 36289:case 36303:case 36311:case 36292:return Zp}}function Jp(s,t){s.uniform1fv(this.addr,t)}function jp(s,t){const e=ki(t,this.size,2);s.uniform2fv(this.addr,e)}function Qp(s,t){const e=ki(t,this.size,3);s.uniform3fv(this.addr,e)}function tm(s,t){const e=ki(t,this.size,4);s.uniform4fv(this.addr,e)}function em(s,t){const e=ki(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function nm(s,t){const e=ki(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function im(s,t){const e=ki(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function sm(s,t){s.uniform1iv(this.addr,t)}function rm(s,t){s.uniform2iv(this.addr,t)}function am(s,t){s.uniform3iv(this.addr,t)}function om(s,t){s.uniform4iv(this.addr,t)}function lm(s,t){s.uniform1uiv(this.addr,t)}function cm(s,t){s.uniform2uiv(this.addr,t)}function hm(s,t){s.uniform3uiv(this.addr,t)}function um(s,t){s.uniform4uiv(this.addr,t)}function dm(s,t,e){const n=this.cache,i=t.length,r=ir(e,i);_e(n,r)||(s.uniform1iv(this.addr,r),xe(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||ec,r[a])}function fm(s,t,e){const n=this.cache,i=t.length,r=ir(e,i);_e(n,r)||(s.uniform1iv(this.addr,r),xe(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||ic,r[a])}function pm(s,t,e){const n=this.cache,i=t.length,r=ir(e,i);_e(n,r)||(s.uniform1iv(this.addr,r),xe(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||sc,r[a])}function mm(s,t,e){const n=this.cache,i=t.length,r=ir(e,i);_e(n,r)||(s.uniform1iv(this.addr,r),xe(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||nc,r[a])}function gm(s){switch(s){case 5126:return Jp;case 35664:return jp;case 35665:return Qp;case 35666:return tm;case 35674:return em;case 35675:return nm;case 35676:return im;case 5124:case 35670:return sm;case 35667:case 35671:return rm;case 35668:case 35672:return am;case 35669:case 35673:return om;case 5125:return lm;case 36294:return cm;case 36295:return hm;case 36296:return um;case 35678:case 36198:case 36298:case 36306:case 35682:return dm;case 35679:case 36299:case 36307:return fm;case 35680:case 36300:case 36308:case 36293:return pm;case 36289:case 36303:case 36311:case 36292:return mm}}class vm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$p(e.type)}}class _m{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=gm(e.type)}}class xm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const Br=/(\w+)(\])?(\[|\.)?/g;function el(s,t){s.seq.push(t),s.map[t.id]=t}function Mm(s,t,e){const n=s.name,i=n.length;for(Br.lastIndex=0;;){const r=Br.exec(n),a=Br.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){el(e,c===void 0?new vm(o,s,t):new _m(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new xm(o),el(e,d)),e=d}}}class Xs{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);Mm(r,a,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function nl(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const ym=37297;let Sm=0;function wm(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const il=new Gt;function Em(s){$t._getMatrix(il,$t.workingColorSpace,s);const t=`mat3( ${il.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(s)){case Ks:return[t,"LinearTransferOETF"];case ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function sl(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+wm(s.getShaderSource(t),a)}else return i}function bm(s,t){const e=Em(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Tm(s,t){let e;switch(t){case Oc:e="Linear";break;case Bc:e="Reinhard";break;case kc:e="Cineon";break;case xl:e="ACESFilmic";break;case Vc:e="AgX";break;case Gc:e="Neutral";break;case zc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Fs=new R;function Am(){$t.getLuminanceCoefficients(Fs);const s=Fs.x.toFixed(4),t=Fs.y.toFixed(4),e=Fs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cm(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zi).join(`
`)}function Rm(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Pm(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Zi(s){return s!==""}function rl(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function al(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Lm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ca(s){return s.replace(Lm,Im)}const Dm=new Map;function Im(s,t){let e=Wt[t];if(e===void 0){const n=Dm.get(t);if(n!==void 0)e=Wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ca(e)}const Um=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ol(s){return s.replace(Um,Fm)}function Fm(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function ll(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function Nm(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===vl?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===gc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===_n&&(t="SHADOWMAP_TYPE_VSM"),t}function Om(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ci:case Ri:t="ENVMAP_TYPE_CUBE";break;case tr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Bm(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ri:t="ENVMAP_MODE_REFRACTION";break}return t}function km(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case _l:t="ENVMAP_BLENDING_MULTIPLY";break;case Fc:t="ENVMAP_BLENDING_MIX";break;case Nc:t="ENVMAP_BLENDING_ADD";break}return t}function zm(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Vm(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Nm(e),c=Om(e),h=Bm(e),d=km(e),u=zm(e),p=Cm(e),g=Rm(r),_=i.createProgram();let m,f,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Zi).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Zi).join(`
`),f.length>0&&(f+=`
`)):(m=[ll(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zi).join(`
`),f=[ll(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yn?"#define TONE_MAPPING":"",e.toneMapping!==yn?Wt.tonemapping_pars_fragment:"",e.toneMapping!==yn?Tm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,bm("linearToOutputTexel",e.outputColorSpace),Am(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zi).join(`
`)),a=Ca(a),a=rl(a,e),a=al(a,e),o=Ca(o),o=rl(o,e),o=al(o,e),a=ol(a),o=ol(o),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===oo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===oo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const y=E+m+a,x=E+f+o,L=nl(i,i.VERTEX_SHADER,y),C=nl(i,i.FRAGMENT_SHADER,x);i.attachShader(_,L),i.attachShader(_,C),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function A(P){if(s.debug.checkShaderErrors){const I=i.getProgramInfoLog(_).trim(),U=i.getShaderInfoLog(L).trim(),V=i.getShaderInfoLog(C).trim();let X=!0,G=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(X=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,L,C);else{const $=sl(i,L,"vertex"),k=sl(i,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+I+`
`+$+`
`+k)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(U===""||V==="")&&(G=!1);G&&(P.diagnostics={runnable:X,programLog:I,vertexShader:{log:U,prefix:m},fragmentShader:{log:V,prefix:f}})}i.deleteShader(L),i.deleteShader(C),D=new Xs(i,_),S=Pm(i,_)}let D;this.getUniforms=function(){return D===void 0&&A(this),D};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=i.getProgramParameter(_,ym)),v},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Sm++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=L,this.fragmentShader=C,this}let Gm=0;class Hm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Wm(t),e.set(t,n)),n}}class Wm{constructor(t){this.id=Gm++,this.code=t,this.usedTimes=0}}function Xm(s,t,e,n,i,r,a){const o=new Nl,l=new Hm,c=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures;let p=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,v,P,I,U){const V=I.fog,X=U.geometry,G=S.isMeshStandardMaterial?I.environment:null,$=(S.isMeshStandardMaterial?e:t).get(S.envMap||G),k=$&&$.mapping===tr?$.image.height:null,at=g[S.type];S.precision!==null&&(p=i.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const ct=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,gt=ct!==void 0?ct.length:0;let Dt=0;X.morphAttributes.position!==void 0&&(Dt=1),X.morphAttributes.normal!==void 0&&(Dt=2),X.morphAttributes.color!==void 0&&(Dt=3);let Nt,K,st,yt;if(at){const Qt=on[at];Nt=Qt.vertexShader,K=Qt.fragmentShader}else Nt=S.vertexShader,K=S.fragmentShader,l.update(S),st=l.getVertexShaderID(S),yt=l.getFragmentShaderID(S);const ht=s.getRenderTarget(),It=s.state.buffers.depth.getReversed(),mt=U.isInstancedMesh===!0,dt=U.isBatchedMesh===!0,bt=!!S.map,W=!!S.matcap,Q=!!$,T=!!S.aoMap,q=!!S.lightMap,j=!!S.bumpMap,ot=!!S.normalMap,nt=!!S.displacementMap,ut=!!S.emissiveMap,it=!!S.metalnessMap,b=!!S.roughnessMap,M=S.anisotropy>0,B=S.clearcoat>0,Z=S.dispersion>0,et=S.iridescence>0,J=S.sheen>0,St=S.transmission>0,ft=M&&!!S.anisotropyMap,_t=B&&!!S.clearcoatMap,qt=B&&!!S.clearcoatNormalMap,lt=B&&!!S.clearcoatRoughnessMap,Ct=et&&!!S.iridescenceMap,Ot=et&&!!S.iridescenceThicknessMap,Bt=J&&!!S.sheenColorMap,Rt=J&&!!S.sheenRoughnessMap,Yt=!!S.specularMap,Ht=!!S.specularColorMap,se=!!S.specularIntensityMap,F=St&&!!S.transmissionMap,xt=St&&!!S.thicknessMap,Y=!!S.gradientMap,tt=!!S.alphaMap,Et=S.alphaTest>0,wt=!!S.alphaHash,Vt=!!S.extensions;let le=yn;S.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(le=s.toneMapping);const Se={shaderID:at,shaderType:S.type,shaderName:S.name,vertexShader:Nt,fragmentShader:K,defines:S.defines,customVertexShaderID:st,customFragmentShaderID:yt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:dt,batchingColor:dt&&U._colorsTexture!==null,instancing:mt,instancingColor:mt&&U.instanceColor!==null,instancingMorph:mt&&U.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ht===null?s.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:Di,alphaToCoverage:!!S.alphaToCoverage,map:bt,matcap:W,envMap:Q,envMapMode:Q&&$.mapping,envMapCubeUVHeight:k,aoMap:T,lightMap:q,bumpMap:j,normalMap:ot,displacementMap:u&&nt,emissiveMap:ut,normalMapObjectSpace:ot&&S.normalMapType===qc,normalMapTangentSpace:ot&&S.normalMapType===Pl,metalnessMap:it,roughnessMap:b,anisotropy:M,anisotropyMap:ft,clearcoat:B,clearcoatMap:_t,clearcoatNormalMap:qt,clearcoatRoughnessMap:lt,dispersion:Z,iridescence:et,iridescenceMap:Ct,iridescenceThicknessMap:Ot,sheen:J,sheenColorMap:Bt,sheenRoughnessMap:Rt,specularMap:Yt,specularColorMap:Ht,specularIntensityMap:se,transmission:St,transmissionMap:F,thicknessMap:xt,gradientMap:Y,opaque:S.transparent===!1&&S.blending===wi&&S.alphaToCoverage===!1,alphaMap:tt,alphaTest:Et,alphaHash:wt,combine:S.combine,mapUv:bt&&_(S.map.channel),aoMapUv:T&&_(S.aoMap.channel),lightMapUv:q&&_(S.lightMap.channel),bumpMapUv:j&&_(S.bumpMap.channel),normalMapUv:ot&&_(S.normalMap.channel),displacementMapUv:nt&&_(S.displacementMap.channel),emissiveMapUv:ut&&_(S.emissiveMap.channel),metalnessMapUv:it&&_(S.metalnessMap.channel),roughnessMapUv:b&&_(S.roughnessMap.channel),anisotropyMapUv:ft&&_(S.anisotropyMap.channel),clearcoatMapUv:_t&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:qt&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ot&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&_(S.sheenRoughnessMap.channel),specularMapUv:Yt&&_(S.specularMap.channel),specularColorMapUv:Ht&&_(S.specularColorMap.channel),specularIntensityMapUv:se&&_(S.specularIntensityMap.channel),transmissionMapUv:F&&_(S.transmissionMap.channel),thicknessMapUv:xt&&_(S.thicknessMap.channel),alphaMapUv:tt&&_(S.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(ot||M),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!X.attributes.uv&&(bt||tt),fog:!!V,useFog:S.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:It,skinning:U.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:Dt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:le,decodeVideoTexture:bt&&S.map.isVideoTexture===!0&&$t.getTransfer(S.map.colorSpace)===ee,decodeVideoTextureEmissive:ut&&S.emissiveMap.isVideoTexture===!0&&$t.getTransfer(S.emissiveMap.colorSpace)===ee,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===be,flipSided:S.side===Le,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Vt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&S.extensions.multiDraw===!0||dt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Se.vertexUv1s=c.has(1),Se.vertexUv2s=c.has(2),Se.vertexUv3s=c.has(3),c.clear(),Se}function f(S){const v=[];if(S.shaderID?v.push(S.shaderID):(v.push(S.customVertexShaderID),v.push(S.customFragmentShaderID)),S.defines!==void 0)for(const P in S.defines)v.push(P),v.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(E(v,S),y(v,S),v.push(s.outputColorSpace)),v.push(S.customProgramCacheKey),v.join()}function E(S,v){S.push(v.precision),S.push(v.outputColorSpace),S.push(v.envMapMode),S.push(v.envMapCubeUVHeight),S.push(v.mapUv),S.push(v.alphaMapUv),S.push(v.lightMapUv),S.push(v.aoMapUv),S.push(v.bumpMapUv),S.push(v.normalMapUv),S.push(v.displacementMapUv),S.push(v.emissiveMapUv),S.push(v.metalnessMapUv),S.push(v.roughnessMapUv),S.push(v.anisotropyMapUv),S.push(v.clearcoatMapUv),S.push(v.clearcoatNormalMapUv),S.push(v.clearcoatRoughnessMapUv),S.push(v.iridescenceMapUv),S.push(v.iridescenceThicknessMapUv),S.push(v.sheenColorMapUv),S.push(v.sheenRoughnessMapUv),S.push(v.specularMapUv),S.push(v.specularColorMapUv),S.push(v.specularIntensityMapUv),S.push(v.transmissionMapUv),S.push(v.thicknessMapUv),S.push(v.combine),S.push(v.fogExp2),S.push(v.sizeAttenuation),S.push(v.morphTargetsCount),S.push(v.morphAttributeCount),S.push(v.numDirLights),S.push(v.numPointLights),S.push(v.numSpotLights),S.push(v.numSpotLightMaps),S.push(v.numHemiLights),S.push(v.numRectAreaLights),S.push(v.numDirLightShadows),S.push(v.numPointLightShadows),S.push(v.numSpotLightShadows),S.push(v.numSpotLightShadowsWithMaps),S.push(v.numLightProbes),S.push(v.shadowMapType),S.push(v.toneMapping),S.push(v.numClippingPlanes),S.push(v.numClipIntersection),S.push(v.depthPacking)}function y(S,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),S.push(o.mask)}function x(S){const v=g[S.type];let P;if(v){const I=on[v];P=Oh.clone(I.uniforms)}else P=S.uniforms;return P}function L(S,v){let P;for(let I=0,U=h.length;I<U;I++){const V=h[I];if(V.cacheKey===v){P=V,++P.usedTimes;break}}return P===void 0&&(P=new Vm(s,v,S,r),h.push(P)),P}function C(S){if(--S.usedTimes===0){const v=h.indexOf(S);h[v]=h[h.length-1],h.pop(),S.destroy()}}function A(S){l.remove(S)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:x,acquireProgram:L,releaseProgram:C,releaseShaderCache:A,programs:h,dispose:D}}function qm(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Ym(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function cl(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function hl(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(d,u,p,g,_,m){let f=s[t];return f===void 0?(f={id:d.id,object:d,geometry:u,material:p,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},s[t]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=p,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=_,f.group=m),t++,f}function o(d,u,p,g,_,m){const f=a(d,u,p,g,_,m);p.transmission>0?n.push(f):p.transparent===!0?i.push(f):e.push(f)}function l(d,u,p,g,_,m){const f=a(d,u,p,g,_,m);p.transmission>0?n.unshift(f):p.transparent===!0?i.unshift(f):e.unshift(f)}function c(d,u){e.length>1&&e.sort(d||Ym),n.length>1&&n.sort(u||cl),i.length>1&&i.sort(u||cl)}function h(){for(let d=t,u=s.length;d<u;d++){const p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function Km(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new hl,s.set(n,[a])):i>=r.length?(a=new hl,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Zm(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new Lt};break;case"SpotLight":e={position:new R,direction:new R,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new R,halfWidth:new R,halfHeight:new R};break}return s[t.id]=e,e}}}function $m(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Jm=0;function jm(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Qm(s){const t=new Zm,e=$m(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);const i=new R,r=new ie,a=new ie;function o(c){let h=0,d=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,E=0,y=0,x=0,L=0,C=0,A=0;c.sort(jm);for(let S=0,v=c.length;S<v;S++){const P=c[S],I=P.color,U=P.intensity,V=P.distance,X=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=I.r*U,d+=I.g*U,u+=I.b*U;else if(P.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(P.sh.coefficients[G],U);A++}else if(P.isDirectionalLight){const G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const $=P.shadow,k=e.get(P);k.shadowIntensity=$.intensity,k.shadowBias=$.bias,k.shadowNormalBias=$.normalBias,k.shadowRadius=$.radius,k.shadowMapSize=$.mapSize,n.directionalShadow[p]=k,n.directionalShadowMap[p]=X,n.directionalShadowMatrix[p]=P.shadow.matrix,E++}n.directional[p]=G,p++}else if(P.isSpotLight){const G=t.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(I).multiplyScalar(U),G.distance=V,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,n.spot[_]=G;const $=P.shadow;if(P.map&&(n.spotLightMap[L]=P.map,L++,$.updateMatrices(P),P.castShadow&&C++),n.spotLightMatrix[_]=$.matrix,P.castShadow){const k=e.get(P);k.shadowIntensity=$.intensity,k.shadowBias=$.bias,k.shadowNormalBias=$.normalBias,k.shadowRadius=$.radius,k.shadowMapSize=$.mapSize,n.spotShadow[_]=k,n.spotShadowMap[_]=X,x++}_++}else if(P.isRectAreaLight){const G=t.get(P);G.color.copy(I).multiplyScalar(U),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=G,m++}else if(P.isPointLight){const G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){const $=P.shadow,k=e.get(P);k.shadowIntensity=$.intensity,k.shadowBias=$.bias,k.shadowNormalBias=$.normalBias,k.shadowRadius=$.radius,k.shadowMapSize=$.mapSize,k.shadowCameraNear=$.camera.near,k.shadowCameraFar=$.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=P.shadow.matrix,y++}n.point[g]=G,g++}else if(P.isHemisphereLight){const G=t.get(P);G.skyColor.copy(P.color).multiplyScalar(U),G.groundColor.copy(P.groundColor).multiplyScalar(U),n.hemi[f]=G,f++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const D=n.hash;(D.directionalLength!==p||D.pointLength!==g||D.spotLength!==_||D.rectAreaLength!==m||D.hemiLength!==f||D.numDirectionalShadows!==E||D.numPointShadows!==y||D.numSpotShadows!==x||D.numSpotMaps!==L||D.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+L-C,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=A,D.directionalLength=p,D.pointLength=g,D.spotLength=_,D.rectAreaLength=m,D.hemiLength=f,D.numDirectionalShadows=E,D.numPointShadows=y,D.numSpotShadows=x,D.numSpotMaps=L,D.numLightProbes=A,n.version=Jm++)}function l(c,h){let d=0,u=0,p=0,g=0,_=0;const m=h.matrixWorldInverse;for(let f=0,E=c.length;f<E;f++){const y=c[f];if(y.isDirectionalLight){const x=n.directional[d];x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),d++}else if(y.isSpotLight){const x=n.spot[p];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),p++}else if(y.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){const x=n.point[u];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),u++}else if(y.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function ul(s){const t=new Qm(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function t0(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new ul(s),t.set(i,[o])):r>=a.length?(o=new ul(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const e0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n0=`uniform sampler2D shadow_pass;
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
}`;function i0(s,t,e){let n=new za;const i=new pt,r=new pt,a=new ne,o=new Au({depthPacking:Xc}),l=new Cu,c={},h=e.maxTextureSize,d={[Un]:Le,[Le]:Un,[be]:be},u=new Fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:e0,fragmentShader:n0}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const g=new ve;g.setAttribute("position",new ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Tt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vl;let f=this.type;this.render=function(C,A,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;const S=s.getRenderTarget(),v=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),I=s.state;I.setBlending(In),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const U=f!==_n&&this.type===_n,V=f===_n&&this.type!==_n;for(let X=0,G=C.length;X<G;X++){const $=C[X],k=$.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);const at=k.getFrameExtents();if(i.multiply(at),r.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/at.x),i.x=r.x*at.x,k.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/at.y),i.y=r.y*at.y,k.mapSize.y=r.y)),k.map===null||U===!0||V===!0){const gt=this.type!==_n?{minFilter:He,magFilter:He}:{};k.map!==null&&k.map.dispose(),k.map=new Fn(i.x,i.y,gt),k.map.texture.name=$.name+".shadowMap",k.camera.updateProjectionMatrix()}s.setRenderTarget(k.map),s.clear();const ct=k.getViewportCount();for(let gt=0;gt<ct;gt++){const Dt=k.getViewport(gt);a.set(r.x*Dt.x,r.y*Dt.y,r.x*Dt.z,r.y*Dt.w),I.viewport(a),k.updateMatrices($,gt),n=k.getFrustum(),x(A,D,k.camera,$,this.type)}k.isPointLightShadow!==!0&&this.type===_n&&E(k,D),k.needsUpdate=!1}f=this.type,m.needsUpdate=!1,s.setRenderTarget(S,v,P)};function E(C,A){const D=t.update(_);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Fn(i.x,i.y)),u.uniforms.shadow_pass.value=C.map.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,s.setRenderTarget(C.mapPass),s.clear(),s.renderBufferDirect(A,null,D,u,_,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,s.setRenderTarget(C.map),s.clear(),s.renderBufferDirect(A,null,D,p,_,null)}function y(C,A,D,S){let v=null;const P=D.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(P!==void 0)v=P;else if(v=D.isPointLight===!0?l:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const I=v.uuid,U=A.uuid;let V=c[I];V===void 0&&(V={},c[I]=V);let X=V[U];X===void 0&&(X=v.clone(),V[U]=X,A.addEventListener("dispose",L)),v=X}if(v.visible=A.visible,v.wireframe=A.wireframe,S===_n?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:d[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,D.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const I=s.properties.get(v);I.light=D}return v}function x(C,A,D,S,v){if(C.visible===!1)return;if(C.layers.test(A.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&v===_n)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,C.matrixWorld);const U=t.update(C),V=C.material;if(Array.isArray(V)){const X=U.groups;for(let G=0,$=X.length;G<$;G++){const k=X[G],at=V[k.materialIndex];if(at&&at.visible){const ct=y(C,at,S,v);C.onBeforeShadow(s,C,A,D,U,ct,k),s.renderBufferDirect(D,null,U,ct,C,k),C.onAfterShadow(s,C,A,D,U,ct,k)}}}else if(V.visible){const X=y(C,V,S,v);C.onBeforeShadow(s,C,A,D,U,X,null),s.renderBufferDirect(D,null,U,X,C,null),C.onAfterShadow(s,C,A,D,U,X,null)}}const I=C.children;for(let U=0,V=I.length;U<V;U++)x(I[U],A,D,S,v)}function L(C){C.target.removeEventListener("dispose",L);for(const D in c){const S=c[D],v=C.target.uuid;v in S&&(S[v].dispose(),delete S[v])}}}const s0={[Gr]:Hr,[Wr]:Yr,[Xr]:Kr,[Ai]:qr,[Hr]:Gr,[Yr]:Wr,[Kr]:Xr,[qr]:Ai};function r0(s,t){function e(){let F=!1;const xt=new ne;let Y=null;const tt=new ne(0,0,0,0);return{setMask:function(Et){Y!==Et&&!F&&(s.colorMask(Et,Et,Et,Et),Y=Et)},setLocked:function(Et){F=Et},setClear:function(Et,wt,Vt,le,Se){Se===!0&&(Et*=le,wt*=le,Vt*=le),xt.set(Et,wt,Vt,le),tt.equals(xt)===!1&&(s.clearColor(Et,wt,Vt,le),tt.copy(xt))},reset:function(){F=!1,Y=null,tt.set(-1,0,0,0)}}}function n(){let F=!1,xt=!1,Y=null,tt=null,Et=null;return{setReversed:function(wt){if(xt!==wt){const Vt=t.get("EXT_clip_control");xt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT);const le=Et;Et=null,this.setClear(le)}xt=wt},getReversed:function(){return xt},setTest:function(wt){wt?ht(s.DEPTH_TEST):It(s.DEPTH_TEST)},setMask:function(wt){Y!==wt&&!F&&(s.depthMask(wt),Y=wt)},setFunc:function(wt){if(xt&&(wt=s0[wt]),tt!==wt){switch(wt){case Gr:s.depthFunc(s.NEVER);break;case Hr:s.depthFunc(s.ALWAYS);break;case Wr:s.depthFunc(s.LESS);break;case Ai:s.depthFunc(s.LEQUAL);break;case Xr:s.depthFunc(s.EQUAL);break;case qr:s.depthFunc(s.GEQUAL);break;case Yr:s.depthFunc(s.GREATER);break;case Kr:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}tt=wt}},setLocked:function(wt){F=wt},setClear:function(wt){Et!==wt&&(xt&&(wt=1-wt),s.clearDepth(wt),Et=wt)},reset:function(){F=!1,Y=null,tt=null,Et=null,xt=!1}}}function i(){let F=!1,xt=null,Y=null,tt=null,Et=null,wt=null,Vt=null,le=null,Se=null;return{setTest:function(Qt){F||(Qt?ht(s.STENCIL_TEST):It(s.STENCIL_TEST))},setMask:function(Qt){xt!==Qt&&!F&&(s.stencilMask(Qt),xt=Qt)},setFunc:function(Qt,$e,dn){(Y!==Qt||tt!==$e||Et!==dn)&&(s.stencilFunc(Qt,$e,dn),Y=Qt,tt=$e,Et=dn)},setOp:function(Qt,$e,dn){(wt!==Qt||Vt!==$e||le!==dn)&&(s.stencilOp(Qt,$e,dn),wt=Qt,Vt=$e,le=dn)},setLocked:function(Qt){F=Qt},setClear:function(Qt){Se!==Qt&&(s.clearStencil(Qt),Se=Qt)},reset:function(){F=!1,xt=null,Y=null,tt=null,Et=null,wt=null,Vt=null,le=null,Se=null}}}const r=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,p=[],g=null,_=!1,m=null,f=null,E=null,y=null,x=null,L=null,C=null,A=new Lt(0,0,0),D=0,S=!1,v=null,P=null,I=null,U=null,V=null;const X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,$=0;const k=s.getParameter(s.VERSION);k.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(k)[1]),G=$>=1):k.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),G=$>=2);let at=null,ct={};const gt=s.getParameter(s.SCISSOR_BOX),Dt=s.getParameter(s.VIEWPORT),Nt=new ne().fromArray(gt),K=new ne().fromArray(Dt);function st(F,xt,Y,tt){const Et=new Uint8Array(4),wt=s.createTexture();s.bindTexture(F,wt),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Vt=0;Vt<Y;Vt++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(xt,0,s.RGBA,1,1,tt,0,s.RGBA,s.UNSIGNED_BYTE,Et):s.texImage2D(xt+Vt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Et);return wt}const yt={};yt[s.TEXTURE_2D]=st(s.TEXTURE_2D,s.TEXTURE_2D,1),yt[s.TEXTURE_CUBE_MAP]=st(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[s.TEXTURE_2D_ARRAY]=st(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),yt[s.TEXTURE_3D]=st(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ht(s.DEPTH_TEST),a.setFunc(Ai),j(!1),ot(no),ht(s.CULL_FACE),T(In);function ht(F){h[F]!==!0&&(s.enable(F),h[F]=!0)}function It(F){h[F]!==!1&&(s.disable(F),h[F]=!1)}function mt(F,xt){return d[F]!==xt?(s.bindFramebuffer(F,xt),d[F]=xt,F===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=xt),F===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=xt),!0):!1}function dt(F,xt){let Y=p,tt=!1;if(F){Y=u.get(xt),Y===void 0&&(Y=[],u.set(xt,Y));const Et=F.textures;if(Y.length!==Et.length||Y[0]!==s.COLOR_ATTACHMENT0){for(let wt=0,Vt=Et.length;wt<Vt;wt++)Y[wt]=s.COLOR_ATTACHMENT0+wt;Y.length=Et.length,tt=!0}}else Y[0]!==s.BACK&&(Y[0]=s.BACK,tt=!0);tt&&s.drawBuffers(Y)}function bt(F){return g!==F?(s.useProgram(F),g=F,!0):!1}const W={[Yn]:s.FUNC_ADD,[_c]:s.FUNC_SUBTRACT,[xc]:s.FUNC_REVERSE_SUBTRACT};W[Mc]=s.MIN,W[yc]=s.MAX;const Q={[Sc]:s.ZERO,[wc]:s.ONE,[Ec]:s.SRC_COLOR,[zr]:s.SRC_ALPHA,[Pc]:s.SRC_ALPHA_SATURATE,[Cc]:s.DST_COLOR,[Tc]:s.DST_ALPHA,[bc]:s.ONE_MINUS_SRC_COLOR,[Vr]:s.ONE_MINUS_SRC_ALPHA,[Rc]:s.ONE_MINUS_DST_COLOR,[Ac]:s.ONE_MINUS_DST_ALPHA,[Lc]:s.CONSTANT_COLOR,[Dc]:s.ONE_MINUS_CONSTANT_COLOR,[Ic]:s.CONSTANT_ALPHA,[Uc]:s.ONE_MINUS_CONSTANT_ALPHA};function T(F,xt,Y,tt,Et,wt,Vt,le,Se,Qt){if(F===In){_===!0&&(It(s.BLEND),_=!1);return}if(_===!1&&(ht(s.BLEND),_=!0),F!==vc){if(F!==m||Qt!==S){if((f!==Yn||x!==Yn)&&(s.blendEquation(s.FUNC_ADD),f=Yn,x=Yn),Qt)switch(F){case wi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ge:s.blendFunc(s.ONE,s.ONE);break;case io:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case so:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case wi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ge:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case io:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case so:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}E=null,y=null,L=null,C=null,A.set(0,0,0),D=0,m=F,S=Qt}return}Et=Et||xt,wt=wt||Y,Vt=Vt||tt,(xt!==f||Et!==x)&&(s.blendEquationSeparate(W[xt],W[Et]),f=xt,x=Et),(Y!==E||tt!==y||wt!==L||Vt!==C)&&(s.blendFuncSeparate(Q[Y],Q[tt],Q[wt],Q[Vt]),E=Y,y=tt,L=wt,C=Vt),(le.equals(A)===!1||Se!==D)&&(s.blendColor(le.r,le.g,le.b,Se),A.copy(le),D=Se),m=F,S=!1}function q(F,xt){F.side===be?It(s.CULL_FACE):ht(s.CULL_FACE);let Y=F.side===Le;xt&&(Y=!Y),j(Y),F.blending===wi&&F.transparent===!1?T(In):T(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);const tt=F.stencilWrite;o.setTest(tt),tt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ut(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ht(s.SAMPLE_ALPHA_TO_COVERAGE):It(s.SAMPLE_ALPHA_TO_COVERAGE)}function j(F){v!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),v=F)}function ot(F){F!==pc?(ht(s.CULL_FACE),F!==P&&(F===no?s.cullFace(s.BACK):F===mc?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):It(s.CULL_FACE),P=F}function nt(F){F!==I&&(G&&s.lineWidth(F),I=F)}function ut(F,xt,Y){F?(ht(s.POLYGON_OFFSET_FILL),(U!==xt||V!==Y)&&(s.polygonOffset(xt,Y),U=xt,V=Y)):It(s.POLYGON_OFFSET_FILL)}function it(F){F?ht(s.SCISSOR_TEST):It(s.SCISSOR_TEST)}function b(F){F===void 0&&(F=s.TEXTURE0+X-1),at!==F&&(s.activeTexture(F),at=F)}function M(F,xt,Y){Y===void 0&&(at===null?Y=s.TEXTURE0+X-1:Y=at);let tt=ct[Y];tt===void 0&&(tt={type:void 0,texture:void 0},ct[Y]=tt),(tt.type!==F||tt.texture!==xt)&&(at!==Y&&(s.activeTexture(Y),at=Y),s.bindTexture(F,xt||yt[F]),tt.type=F,tt.texture=xt)}function B(){const F=ct[at];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Z(){try{s.compressedTexImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function et(){try{s.compressedTexImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function J(){try{s.texSubImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function St(){try{s.texSubImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ft(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function _t(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function qt(){try{s.texStorage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function lt(){try{s.texStorage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ct(){try{s.texImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ot(){try{s.texImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Bt(F){Nt.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),Nt.copy(F))}function Rt(F){K.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),K.copy(F))}function Yt(F,xt){let Y=c.get(xt);Y===void 0&&(Y=new WeakMap,c.set(xt,Y));let tt=Y.get(F);tt===void 0&&(tt=s.getUniformBlockIndex(xt,F.name),Y.set(F,tt))}function Ht(F,xt){const tt=c.get(xt).get(F);l.get(xt)!==tt&&(s.uniformBlockBinding(xt,tt,F.__bindingPointIndex),l.set(xt,tt))}function se(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},at=null,ct={},d={},u=new WeakMap,p=[],g=null,_=!1,m=null,f=null,E=null,y=null,x=null,L=null,C=null,A=new Lt(0,0,0),D=0,S=!1,v=null,P=null,I=null,U=null,V=null,Nt.set(0,0,s.canvas.width,s.canvas.height),K.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ht,disable:It,bindFramebuffer:mt,drawBuffers:dt,useProgram:bt,setBlending:T,setMaterial:q,setFlipSided:j,setCullFace:ot,setLineWidth:nt,setPolygonOffset:ut,setScissorTest:it,activeTexture:b,bindTexture:M,unbindTexture:B,compressedTexImage2D:Z,compressedTexImage3D:et,texImage2D:Ct,texImage3D:Ot,updateUBOMapping:Yt,uniformBlockBinding:Ht,texStorage2D:qt,texStorage3D:lt,texSubImage2D:J,texSubImage3D:St,compressedTexSubImage2D:ft,compressedTexSubImage3D:_t,scissor:Bt,viewport:Rt,reset:se}}function a0(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,h=new WeakMap;let d;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,M){return p?new OffscreenCanvas(b,M):$s("canvas")}function _(b,M,B){let Z=1;const et=it(b);if((et.width>B||et.height>B)&&(Z=B/Math.max(et.width,et.height)),Z<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const J=Math.floor(Z*et.width),St=Math.floor(Z*et.height);d===void 0&&(d=g(J,St));const ft=M?g(J,St):d;return ft.width=J,ft.height=St,ft.getContext("2d").drawImage(b,0,0,J,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+J+"x"+St+")."),ft}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),b;return b}function m(b){return b.generateMipmaps}function f(b){s.generateMipmap(b)}function E(b){return b.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?s.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(b,M,B,Z,et=!1){if(b!==null){if(s[b]!==void 0)return s[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let J=M;if(M===s.RED&&(B===s.FLOAT&&(J=s.R32F),B===s.HALF_FLOAT&&(J=s.R16F),B===s.UNSIGNED_BYTE&&(J=s.R8)),M===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&(J=s.R8UI),B===s.UNSIGNED_SHORT&&(J=s.R16UI),B===s.UNSIGNED_INT&&(J=s.R32UI),B===s.BYTE&&(J=s.R8I),B===s.SHORT&&(J=s.R16I),B===s.INT&&(J=s.R32I)),M===s.RG&&(B===s.FLOAT&&(J=s.RG32F),B===s.HALF_FLOAT&&(J=s.RG16F),B===s.UNSIGNED_BYTE&&(J=s.RG8)),M===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&(J=s.RG8UI),B===s.UNSIGNED_SHORT&&(J=s.RG16UI),B===s.UNSIGNED_INT&&(J=s.RG32UI),B===s.BYTE&&(J=s.RG8I),B===s.SHORT&&(J=s.RG16I),B===s.INT&&(J=s.RG32I)),M===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&(J=s.RGB8UI),B===s.UNSIGNED_SHORT&&(J=s.RGB16UI),B===s.UNSIGNED_INT&&(J=s.RGB32UI),B===s.BYTE&&(J=s.RGB8I),B===s.SHORT&&(J=s.RGB16I),B===s.INT&&(J=s.RGB32I)),M===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),B===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),B===s.UNSIGNED_INT&&(J=s.RGBA32UI),B===s.BYTE&&(J=s.RGBA8I),B===s.SHORT&&(J=s.RGBA16I),B===s.INT&&(J=s.RGBA32I)),M===s.RGB&&B===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),M===s.RGBA){const St=et?Ks:$t.getTransfer(Z);B===s.FLOAT&&(J=s.RGBA32F),B===s.HALF_FLOAT&&(J=s.RGBA16F),B===s.UNSIGNED_BYTE&&(J=St===ee?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function x(b,M){let B;return b?M===null||M===jn||M===Pi?B=s.DEPTH24_STENCIL8:M===ln?B=s.DEPTH32F_STENCIL8:M===ns&&(B=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===jn||M===Pi?B=s.DEPTH_COMPONENT24:M===ln?B=s.DEPTH_COMPONENT32F:M===ns&&(B=s.DEPTH_COMPONENT16),B}function L(b,M){return m(b)===!0||b.isFramebufferTexture&&b.minFilter!==He&&b.minFilter!==Ve?Math.log2(Math.max(M.width,M.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?M.mipmaps.length:1}function C(b){const M=b.target;M.removeEventListener("dispose",C),D(M),M.isVideoTexture&&h.delete(M)}function A(b){const M=b.target;M.removeEventListener("dispose",A),v(M)}function D(b){const M=n.get(b);if(M.__webglInit===void 0)return;const B=b.source,Z=u.get(B);if(Z){const et=Z[M.__cacheKey];et.usedTimes--,et.usedTimes===0&&S(b),Object.keys(Z).length===0&&u.delete(B)}n.remove(b)}function S(b){const M=n.get(b);s.deleteTexture(M.__webglTexture);const B=b.source,Z=u.get(B);delete Z[M.__cacheKey],a.memory.textures--}function v(b){const M=n.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),n.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(M.__webglFramebuffer[Z]))for(let et=0;et<M.__webglFramebuffer[Z].length;et++)s.deleteFramebuffer(M.__webglFramebuffer[Z][et]);else s.deleteFramebuffer(M.__webglFramebuffer[Z]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[Z])}else{if(Array.isArray(M.__webglFramebuffer))for(let Z=0;Z<M.__webglFramebuffer.length;Z++)s.deleteFramebuffer(M.__webglFramebuffer[Z]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Z=0;Z<M.__webglColorRenderbuffer.length;Z++)M.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[Z]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const B=b.textures;for(let Z=0,et=B.length;Z<et;Z++){const J=n.get(B[Z]);J.__webglTexture&&(s.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(B[Z])}n.remove(b)}let P=0;function I(){P=0}function U(){const b=P;return b>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+i.maxTextures),P+=1,b}function V(b){const M=[];return M.push(b.wrapS),M.push(b.wrapT),M.push(b.wrapR||0),M.push(b.magFilter),M.push(b.minFilter),M.push(b.anisotropy),M.push(b.internalFormat),M.push(b.format),M.push(b.type),M.push(b.generateMipmaps),M.push(b.premultiplyAlpha),M.push(b.flipY),M.push(b.unpackAlignment),M.push(b.colorSpace),M.join()}function X(b,M){const B=n.get(b);if(b.isVideoTexture&&nt(b),b.isRenderTargetTexture===!1&&b.version>0&&B.__version!==b.version){const Z=b.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(B,b,M);return}}e.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+M)}function G(b,M){const B=n.get(b);if(b.version>0&&B.__version!==b.version){K(B,b,M);return}e.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+M)}function $(b,M){const B=n.get(b);if(b.version>0&&B.__version!==b.version){K(B,b,M);return}e.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+M)}function k(b,M){const B=n.get(b);if(b.version>0&&B.__version!==b.version){st(B,b,M);return}e.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+M)}const at={[es]:s.REPEAT,[Zn]:s.CLAMP_TO_EDGE,[Jr]:s.MIRRORED_REPEAT},ct={[He]:s.NEAREST,[Hc]:s.NEAREST_MIPMAP_NEAREST,[cs]:s.NEAREST_MIPMAP_LINEAR,[Ve]:s.LINEAR,[ar]:s.LINEAR_MIPMAP_NEAREST,[Dn]:s.LINEAR_MIPMAP_LINEAR},gt={[Yc]:s.NEVER,[Qc]:s.ALWAYS,[Kc]:s.LESS,[Ll]:s.LEQUAL,[Zc]:s.EQUAL,[jc]:s.GEQUAL,[$c]:s.GREATER,[Jc]:s.NOTEQUAL};function Dt(b,M){if(M.type===ln&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Ve||M.magFilter===ar||M.magFilter===cs||M.magFilter===Dn||M.minFilter===Ve||M.minFilter===ar||M.minFilter===cs||M.minFilter===Dn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(b,s.TEXTURE_WRAP_S,at[M.wrapS]),s.texParameteri(b,s.TEXTURE_WRAP_T,at[M.wrapT]),(b===s.TEXTURE_3D||b===s.TEXTURE_2D_ARRAY)&&s.texParameteri(b,s.TEXTURE_WRAP_R,at[M.wrapR]),s.texParameteri(b,s.TEXTURE_MAG_FILTER,ct[M.magFilter]),s.texParameteri(b,s.TEXTURE_MIN_FILTER,ct[M.minFilter]),M.compareFunction&&(s.texParameteri(b,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(b,s.TEXTURE_COMPARE_FUNC,gt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===He||M.minFilter!==cs&&M.minFilter!==Dn||M.type===ln&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");s.texParameterf(b,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Nt(b,M){let B=!1;b.__webglInit===void 0&&(b.__webglInit=!0,M.addEventListener("dispose",C));const Z=M.source;let et=u.get(Z);et===void 0&&(et={},u.set(Z,et));const J=V(M);if(J!==b.__cacheKey){et[J]===void 0&&(et[J]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,B=!0),et[J].usedTimes++;const St=et[b.__cacheKey];St!==void 0&&(et[b.__cacheKey].usedTimes--,St.usedTimes===0&&S(M)),b.__cacheKey=J,b.__webglTexture=et[J].texture}return B}function K(b,M,B){let Z=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Z=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Z=s.TEXTURE_3D);const et=Nt(b,M),J=M.source;e.bindTexture(Z,b.__webglTexture,s.TEXTURE0+B);const St=n.get(J);if(J.version!==St.__version||et===!0){e.activeTexture(s.TEXTURE0+B);const ft=$t.getPrimaries($t.workingColorSpace),_t=M.colorSpace===Ln?null:$t.getPrimaries(M.colorSpace),qt=M.colorSpace===Ln||ft===_t?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let lt=_(M.image,!1,i.maxTextureSize);lt=ut(M,lt);const Ct=r.convert(M.format,M.colorSpace),Ot=r.convert(M.type);let Bt=y(M.internalFormat,Ct,Ot,M.colorSpace,M.isVideoTexture);Dt(Z,M);let Rt;const Yt=M.mipmaps,Ht=M.isVideoTexture!==!0,se=St.__version===void 0||et===!0,F=J.dataReady,xt=L(M,lt);if(M.isDepthTexture)Bt=x(M.format===Li,M.type),se&&(Ht?e.texStorage2D(s.TEXTURE_2D,1,Bt,lt.width,lt.height):e.texImage2D(s.TEXTURE_2D,0,Bt,lt.width,lt.height,0,Ct,Ot,null));else if(M.isDataTexture)if(Yt.length>0){Ht&&se&&e.texStorage2D(s.TEXTURE_2D,xt,Bt,Yt[0].width,Yt[0].height);for(let Y=0,tt=Yt.length;Y<tt;Y++)Rt=Yt[Y],Ht?F&&e.texSubImage2D(s.TEXTURE_2D,Y,0,0,Rt.width,Rt.height,Ct,Ot,Rt.data):e.texImage2D(s.TEXTURE_2D,Y,Bt,Rt.width,Rt.height,0,Ct,Ot,Rt.data);M.generateMipmaps=!1}else Ht?(se&&e.texStorage2D(s.TEXTURE_2D,xt,Bt,lt.width,lt.height),F&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,lt.width,lt.height,Ct,Ot,lt.data)):e.texImage2D(s.TEXTURE_2D,0,Bt,lt.width,lt.height,0,Ct,Ot,lt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ht&&se&&e.texStorage3D(s.TEXTURE_2D_ARRAY,xt,Bt,Yt[0].width,Yt[0].height,lt.depth);for(let Y=0,tt=Yt.length;Y<tt;Y++)if(Rt=Yt[Y],M.format!==Ye)if(Ct!==null)if(Ht){if(F)if(M.layerUpdates.size>0){const Et=Vo(Rt.width,Rt.height,M.format,M.type);for(const wt of M.layerUpdates){const Vt=Rt.data.subarray(wt*Et/Rt.data.BYTES_PER_ELEMENT,(wt+1)*Et/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,wt,Rt.width,Rt.height,1,Ct,Vt)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,0,Rt.width,Rt.height,lt.depth,Ct,Rt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Y,Bt,Rt.width,Rt.height,lt.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ht?F&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,0,Rt.width,Rt.height,lt.depth,Ct,Ot,Rt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Y,Bt,Rt.width,Rt.height,lt.depth,0,Ct,Ot,Rt.data)}else{Ht&&se&&e.texStorage2D(s.TEXTURE_2D,xt,Bt,Yt[0].width,Yt[0].height);for(let Y=0,tt=Yt.length;Y<tt;Y++)Rt=Yt[Y],M.format!==Ye?Ct!==null?Ht?F&&e.compressedTexSubImage2D(s.TEXTURE_2D,Y,0,0,Rt.width,Rt.height,Ct,Rt.data):e.compressedTexImage2D(s.TEXTURE_2D,Y,Bt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?F&&e.texSubImage2D(s.TEXTURE_2D,Y,0,0,Rt.width,Rt.height,Ct,Ot,Rt.data):e.texImage2D(s.TEXTURE_2D,Y,Bt,Rt.width,Rt.height,0,Ct,Ot,Rt.data)}else if(M.isDataArrayTexture)if(Ht){if(se&&e.texStorage3D(s.TEXTURE_2D_ARRAY,xt,Bt,lt.width,lt.height,lt.depth),F)if(M.layerUpdates.size>0){const Y=Vo(lt.width,lt.height,M.format,M.type);for(const tt of M.layerUpdates){const Et=lt.data.subarray(tt*Y/lt.data.BYTES_PER_ELEMENT,(tt+1)*Y/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,tt,lt.width,lt.height,1,Ct,Ot,Et)}M.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Ct,Ot,lt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Bt,lt.width,lt.height,lt.depth,0,Ct,Ot,lt.data);else if(M.isData3DTexture)Ht?(se&&e.texStorage3D(s.TEXTURE_3D,xt,Bt,lt.width,lt.height,lt.depth),F&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Ct,Ot,lt.data)):e.texImage3D(s.TEXTURE_3D,0,Bt,lt.width,lt.height,lt.depth,0,Ct,Ot,lt.data);else if(M.isFramebufferTexture){if(se)if(Ht)e.texStorage2D(s.TEXTURE_2D,xt,Bt,lt.width,lt.height);else{let Y=lt.width,tt=lt.height;for(let Et=0;Et<xt;Et++)e.texImage2D(s.TEXTURE_2D,Et,Bt,Y,tt,0,Ct,Ot,null),Y>>=1,tt>>=1}}else if(Yt.length>0){if(Ht&&se){const Y=it(Yt[0]);e.texStorage2D(s.TEXTURE_2D,xt,Bt,Y.width,Y.height)}for(let Y=0,tt=Yt.length;Y<tt;Y++)Rt=Yt[Y],Ht?F&&e.texSubImage2D(s.TEXTURE_2D,Y,0,0,Ct,Ot,Rt):e.texImage2D(s.TEXTURE_2D,Y,Bt,Ct,Ot,Rt);M.generateMipmaps=!1}else if(Ht){if(se){const Y=it(lt);e.texStorage2D(s.TEXTURE_2D,xt,Bt,Y.width,Y.height)}F&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Ct,Ot,lt)}else e.texImage2D(s.TEXTURE_2D,0,Bt,Ct,Ot,lt);m(M)&&f(Z),St.__version=J.version,M.onUpdate&&M.onUpdate(M)}b.__version=M.version}function st(b,M,B){if(M.image.length!==6)return;const Z=Nt(b,M),et=M.source;e.bindTexture(s.TEXTURE_CUBE_MAP,b.__webglTexture,s.TEXTURE0+B);const J=n.get(et);if(et.version!==J.__version||Z===!0){e.activeTexture(s.TEXTURE0+B);const St=$t.getPrimaries($t.workingColorSpace),ft=M.colorSpace===Ln?null:$t.getPrimaries(M.colorSpace),_t=M.colorSpace===Ln||St===ft?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);const qt=M.isCompressedTexture||M.image[0].isCompressedTexture,lt=M.image[0]&&M.image[0].isDataTexture,Ct=[];for(let tt=0;tt<6;tt++)!qt&&!lt?Ct[tt]=_(M.image[tt],!0,i.maxCubemapSize):Ct[tt]=lt?M.image[tt].image:M.image[tt],Ct[tt]=ut(M,Ct[tt]);const Ot=Ct[0],Bt=r.convert(M.format,M.colorSpace),Rt=r.convert(M.type),Yt=y(M.internalFormat,Bt,Rt,M.colorSpace),Ht=M.isVideoTexture!==!0,se=J.__version===void 0||Z===!0,F=et.dataReady;let xt=L(M,Ot);Dt(s.TEXTURE_CUBE_MAP,M);let Y;if(qt){Ht&&se&&e.texStorage2D(s.TEXTURE_CUBE_MAP,xt,Yt,Ot.width,Ot.height);for(let tt=0;tt<6;tt++){Y=Ct[tt].mipmaps;for(let Et=0;Et<Y.length;Et++){const wt=Y[Et];M.format!==Ye?Bt!==null?Ht?F&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Et,0,0,wt.width,wt.height,Bt,wt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Et,Yt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Et,0,0,wt.width,wt.height,Bt,Rt,wt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Et,Yt,wt.width,wt.height,0,Bt,Rt,wt.data)}}}else{if(Y=M.mipmaps,Ht&&se){Y.length>0&&xt++;const tt=it(Ct[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,xt,Yt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(lt){Ht?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Ct[tt].width,Ct[tt].height,Bt,Rt,Ct[tt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Yt,Ct[tt].width,Ct[tt].height,0,Bt,Rt,Ct[tt].data);for(let Et=0;Et<Y.length;Et++){const Vt=Y[Et].image[tt].image;Ht?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Et+1,0,0,Vt.width,Vt.height,Bt,Rt,Vt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Et+1,Yt,Vt.width,Vt.height,0,Bt,Rt,Vt.data)}}else{Ht?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Bt,Rt,Ct[tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Yt,Bt,Rt,Ct[tt]);for(let Et=0;Et<Y.length;Et++){const wt=Y[Et];Ht?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Et+1,0,0,Bt,Rt,wt.image[tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Et+1,Yt,Bt,Rt,wt.image[tt])}}}m(M)&&f(s.TEXTURE_CUBE_MAP),J.__version=et.version,M.onUpdate&&M.onUpdate(M)}b.__version=M.version}function yt(b,M,B,Z,et,J){const St=r.convert(B.format,B.colorSpace),ft=r.convert(B.type),_t=y(B.internalFormat,St,ft,B.colorSpace),qt=n.get(M),lt=n.get(B);if(lt.__renderTarget=M,!qt.__hasExternalTextures){const Ct=Math.max(1,M.width>>J),Ot=Math.max(1,M.height>>J);et===s.TEXTURE_3D||et===s.TEXTURE_2D_ARRAY?e.texImage3D(et,J,_t,Ct,Ot,M.depth,0,St,ft,null):e.texImage2D(et,J,_t,Ct,Ot,0,St,ft,null)}e.bindFramebuffer(s.FRAMEBUFFER,b),ot(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Z,et,lt.__webglTexture,0,j(M)):(et===s.TEXTURE_2D||et>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Z,et,lt.__webglTexture,J),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ht(b,M,B){if(s.bindRenderbuffer(s.RENDERBUFFER,b),M.depthBuffer){const Z=M.depthTexture,et=Z&&Z.isDepthTexture?Z.type:null,J=x(M.stencilBuffer,et),St=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=j(M);ot(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ft,J,M.width,M.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,ft,J,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,J,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,St,s.RENDERBUFFER,b)}else{const Z=M.textures;for(let et=0;et<Z.length;et++){const J=Z[et],St=r.convert(J.format,J.colorSpace),ft=r.convert(J.type),_t=y(J.internalFormat,St,ft,J.colorSpace),qt=j(M);B&&ot(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,qt,_t,M.width,M.height):ot(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,qt,_t,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,_t,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function It(b,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,b),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(M.depthTexture);Z.__renderTarget=M,(!Z.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),X(M.depthTexture,0);const et=Z.__webglTexture,J=j(M);if(M.depthTexture.format===Ei)ot(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,et,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,et,0);else if(M.depthTexture.format===Li)ot(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,et,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function mt(b){const M=n.get(b),B=b.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==b.depthTexture){const Z=b.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Z){const et=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Z.removeEventListener("dispose",et)};Z.addEventListener("dispose",et),M.__depthDisposeCallback=et}M.__boundDepthTexture=Z}if(b.depthTexture&&!M.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");It(M.__webglFramebuffer,b)}else if(B){M.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[Z]),M.__webglDepthbuffer[Z]===void 0)M.__webglDepthbuffer[Z]=s.createRenderbuffer(),ht(M.__webglDepthbuffer[Z],b,!1);else{const et=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=M.__webglDepthbuffer[Z];s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,J)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),ht(M.__webglDepthbuffer,b,!1);else{const Z=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,et=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,et),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,et)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function dt(b,M,B){const Z=n.get(b);M!==void 0&&yt(Z.__webglFramebuffer,b,b.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&mt(b)}function bt(b){const M=b.texture,B=n.get(b),Z=n.get(M);b.addEventListener("dispose",A);const et=b.textures,J=b.isWebGLCubeRenderTarget===!0,St=et.length>1;if(St||(Z.__webglTexture===void 0&&(Z.__webglTexture=s.createTexture()),Z.__version=M.version,a.memory.textures++),J){B.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer[ft]=[];for(let _t=0;_t<M.mipmaps.length;_t++)B.__webglFramebuffer[ft][_t]=s.createFramebuffer()}else B.__webglFramebuffer[ft]=s.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer=[];for(let ft=0;ft<M.mipmaps.length;ft++)B.__webglFramebuffer[ft]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(St)for(let ft=0,_t=et.length;ft<_t;ft++){const qt=n.get(et[ft]);qt.__webglTexture===void 0&&(qt.__webglTexture=s.createTexture(),a.memory.textures++)}if(b.samples>0&&ot(b)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ft=0;ft<et.length;ft++){const _t=et[ft];B.__webglColorRenderbuffer[ft]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[ft]);const qt=r.convert(_t.format,_t.colorSpace),lt=r.convert(_t.type),Ct=y(_t.internalFormat,qt,lt,_t.colorSpace,b.isXRRenderTarget===!0),Ot=j(b);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ot,Ct,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,B.__webglColorRenderbuffer[ft])}s.bindRenderbuffer(s.RENDERBUFFER,null),b.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),ht(B.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(J){e.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture),Dt(s.TEXTURE_CUBE_MAP,M);for(let ft=0;ft<6;ft++)if(M.mipmaps&&M.mipmaps.length>0)for(let _t=0;_t<M.mipmaps.length;_t++)yt(B.__webglFramebuffer[ft][_t],b,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,_t);else yt(B.__webglFramebuffer[ft],b,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(M)&&f(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let ft=0,_t=et.length;ft<_t;ft++){const qt=et[ft],lt=n.get(qt);e.bindTexture(s.TEXTURE_2D,lt.__webglTexture),Dt(s.TEXTURE_2D,qt),yt(B.__webglFramebuffer,b,qt,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,0),m(qt)&&f(s.TEXTURE_2D)}e.unbindTexture()}else{let ft=s.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ft=b.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ft,Z.__webglTexture),Dt(ft,M),M.mipmaps&&M.mipmaps.length>0)for(let _t=0;_t<M.mipmaps.length;_t++)yt(B.__webglFramebuffer[_t],b,M,s.COLOR_ATTACHMENT0,ft,_t);else yt(B.__webglFramebuffer,b,M,s.COLOR_ATTACHMENT0,ft,0);m(M)&&f(ft),e.unbindTexture()}b.depthBuffer&&mt(b)}function W(b){const M=b.textures;for(let B=0,Z=M.length;B<Z;B++){const et=M[B];if(m(et)){const J=E(b),St=n.get(et).__webglTexture;e.bindTexture(J,St),f(J),e.unbindTexture()}}}const Q=[],T=[];function q(b){if(b.samples>0){if(ot(b)===!1){const M=b.textures,B=b.width,Z=b.height;let et=s.COLOR_BUFFER_BIT;const J=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,St=n.get(b),ft=M.length>1;if(ft)for(let _t=0;_t<M.length;_t++)e.bindFramebuffer(s.FRAMEBUFFER,St.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,St.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let _t=0;_t<M.length;_t++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(et|=s.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(et|=s.STENCIL_BUFFER_BIT)),ft){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,St.__webglColorRenderbuffer[_t]);const qt=n.get(M[_t]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,qt,0)}s.blitFramebuffer(0,0,B,Z,0,0,B,Z,et,s.NEAREST),l===!0&&(Q.length=0,T.length=0,Q.push(s.COLOR_ATTACHMENT0+_t),b.depthBuffer&&b.resolveDepthBuffer===!1&&(Q.push(J),T.push(J),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,T)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Q))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ft)for(let _t=0;_t<M.length;_t++){e.bindFramebuffer(s.FRAMEBUFFER,St.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,St.__webglColorRenderbuffer[_t]);const qt=n.get(M[_t]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,St.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.TEXTURE_2D,qt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&l){const M=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function j(b){return Math.min(i.maxSamples,b.samples)}function ot(b){const M=n.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function nt(b){const M=a.render.frame;h.get(b)!==M&&(h.set(b,M),b.update())}function ut(b,M){const B=b.colorSpace,Z=b.format,et=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||B!==Di&&B!==Ln&&($t.getTransfer(B)===ee?(Z!==Ye||et!==cn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),M}function it(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=I,this.setTexture2D=X,this.setTexture2DArray=G,this.setTexture3D=$,this.setTextureCube=k,this.rebindTextures=dt,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=q,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=ot}function o0(s,t){function e(n,i=Ln){let r;const a=$t.getTransfer(i);if(n===cn)return s.UNSIGNED_BYTE;if(n===Da)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ia)return s.UNSIGNED_SHORT_5_5_5_1;if(n===wl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===yl)return s.BYTE;if(n===Sl)return s.SHORT;if(n===ns)return s.UNSIGNED_SHORT;if(n===La)return s.INT;if(n===jn)return s.UNSIGNED_INT;if(n===ln)return s.FLOAT;if(n===Fi)return s.HALF_FLOAT;if(n===El)return s.ALPHA;if(n===bl)return s.RGB;if(n===Ye)return s.RGBA;if(n===Tl)return s.LUMINANCE;if(n===Al)return s.LUMINANCE_ALPHA;if(n===Ei)return s.DEPTH_COMPONENT;if(n===Li)return s.DEPTH_STENCIL;if(n===Ua)return s.RED;if(n===Fa)return s.RED_INTEGER;if(n===Cl)return s.RG;if(n===Na)return s.RG_INTEGER;if(n===Oa)return s.RGBA_INTEGER;if(n===ks||n===zs||n===Vs||n===Gs)if(a===ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ks)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Gs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ks)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Gs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===jr||n===Qr||n===ta||n===ea)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===jr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ta)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ea)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===na||n===ia||n===sa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===na||n===ia)return a===ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sa)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ra||n===aa||n===oa||n===la||n===ca||n===ha||n===ua||n===da||n===fa||n===pa||n===ma||n===ga||n===va||n===_a)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ra)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===aa)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oa)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===la)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ca)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ha)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ua)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===da)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fa)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pa)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ma)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ga)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===va)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_a)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Hs||n===xa||n===Ma)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Hs)return a===ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ma)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rl||n===ya||n===Sa||n===wa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Hs)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ya)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Pi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const l0={type:"move"};class kr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),f=this._getHandJoint(c,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(l0)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ke;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const c0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h0=`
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

}`;class u0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Te,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Fe({vertexShader:c0,fragmentShader:h0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Tt(new hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class d0 extends Ni{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,g=null;const _=new u0,m=e.getContextAttributes();let f=null,E=null;const y=[],x=[],L=new pt;let C=null;const A=new ze;A.viewport=new ne;const D=new ze;D.viewport=new ne;const S=[A,D],v=new Du;let P=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let st=y[K];return st===void 0&&(st=new kr,y[K]=st),st.getTargetRaySpace()},this.getControllerGrip=function(K){let st=y[K];return st===void 0&&(st=new kr,y[K]=st),st.getGripSpace()},this.getHand=function(K){let st=y[K];return st===void 0&&(st=new kr,y[K]=st),st.getHandSpace()};function U(K){const st=x.indexOf(K.inputSource);if(st===-1)return;const yt=y[st];yt!==void 0&&(yt.update(K.inputSource,K.frame,c||a),yt.dispatchEvent({type:K.type,data:K.inputSource}))}function V(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",X);for(let K=0;K<y.length;K++){const st=x[K];st!==null&&(x[K]=null,y[K].disconnect(st))}P=null,I=null,_.reset(),t.setRenderTarget(f),p=null,u=null,d=null,i=null,E=null,Nt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(f=t.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",V),i.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(L),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let yt=null,ht=null,It=null;m.depth&&(It=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=m.stencil?Li:Ei,ht=m.stencil?Pi:jn);const mt={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:r};d=new XRWebGLBinding(i,e),u=d.createProjectionLayer(mt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),E=new Fn(u.textureWidth,u.textureHeight,{format:Ye,type:cn,depthTexture:new Wl(u.textureWidth,u.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}else{const yt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,e,yt),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new Fn(p.framebufferWidth,p.framebufferHeight,{format:Ye,type:cn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Nt.setContext(i),Nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function X(K){for(let st=0;st<K.removed.length;st++){const yt=K.removed[st],ht=x.indexOf(yt);ht>=0&&(x[ht]=null,y[ht].disconnect(yt))}for(let st=0;st<K.added.length;st++){const yt=K.added[st];let ht=x.indexOf(yt);if(ht===-1){for(let mt=0;mt<y.length;mt++)if(mt>=x.length){x.push(yt),ht=mt;break}else if(x[mt]===null){x[mt]=yt,ht=mt;break}if(ht===-1)break}const It=y[ht];It&&It.connect(yt)}}const G=new R,$=new R;function k(K,st,yt){G.setFromMatrixPosition(st.matrixWorld),$.setFromMatrixPosition(yt.matrixWorld);const ht=G.distanceTo($),It=st.projectionMatrix.elements,mt=yt.projectionMatrix.elements,dt=It[14]/(It[10]-1),bt=It[14]/(It[10]+1),W=(It[9]+1)/It[5],Q=(It[9]-1)/It[5],T=(It[8]-1)/It[0],q=(mt[8]+1)/mt[0],j=dt*T,ot=dt*q,nt=ht/(-T+q),ut=nt*-T;if(st.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(ut),K.translateZ(nt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),It[10]===-1)K.projectionMatrix.copy(st.projectionMatrix),K.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const it=dt+nt,b=bt+nt,M=j-ut,B=ot+(ht-ut),Z=W*bt/b*it,et=Q*bt/b*it;K.projectionMatrix.makePerspective(M,B,Z,et,it,b),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function at(K,st){st===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(st.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let st=K.near,yt=K.far;_.texture!==null&&(_.depthNear>0&&(st=_.depthNear),_.depthFar>0&&(yt=_.depthFar)),v.near=D.near=A.near=st,v.far=D.far=A.far=yt,(P!==v.near||I!==v.far)&&(i.updateRenderState({depthNear:v.near,depthFar:v.far}),P=v.near,I=v.far),A.layers.mask=K.layers.mask|2,D.layers.mask=K.layers.mask|4,v.layers.mask=A.layers.mask|D.layers.mask;const ht=K.parent,It=v.cameras;at(v,ht);for(let mt=0;mt<It.length;mt++)at(It[mt],ht);It.length===2?k(v,A,D):v.projectionMatrix.copy(A.projectionMatrix),ct(K,v,ht)};function ct(K,st,yt){yt===null?K.matrix.copy(st.matrixWorld):(K.matrix.copy(yt.matrixWorld),K.matrix.invert(),K.matrix.multiply(st.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(st.projectionMatrix),K.projectionMatrixInverse.copy(st.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=is*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let gt=null;function Dt(K,st){if(h=st.getViewerPose(c||a),g=st,h!==null){const yt=h.views;p!==null&&(t.setRenderTargetFramebuffer(E,p.framebuffer),t.setRenderTarget(E));let ht=!1;yt.length!==v.cameras.length&&(v.cameras.length=0,ht=!0);for(let mt=0;mt<yt.length;mt++){const dt=yt[mt];let bt=null;if(p!==null)bt=p.getViewport(dt);else{const Q=d.getViewSubImage(u,dt);bt=Q.viewport,mt===0&&(t.setRenderTargetTextures(E,Q.colorTexture,u.ignoreDepthValues?void 0:Q.depthStencilTexture),t.setRenderTarget(E))}let W=S[mt];W===void 0&&(W=new ze,W.layers.enable(mt),W.viewport=new ne,S[mt]=W),W.matrix.fromArray(dt.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(dt.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(bt.x,bt.y,bt.width,bt.height),mt===0&&(v.matrix.copy(W.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ht===!0&&v.cameras.push(W)}const It=i.enabledFeatures;if(It&&It.includes("depth-sensing")){const mt=d.getDepthInformation(yt[0]);mt&&mt.isValid&&mt.texture&&_.init(t,mt,i.renderState)}}for(let yt=0;yt<y.length;yt++){const ht=x[yt],It=y[yt];ht!==null&&It!==void 0&&It.update(ht,st,c||a)}gt&&gt(K,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}const Nt=new tc;Nt.setAnimationLoop(Dt),this.setAnimationLoop=function(K){gt=K},this.dispose=function(){}}}const Wn=new Ze,f0=new ie;function p0(s,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,zl(s)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function i(m,f,E,y,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,x)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,E,y):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Le&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Le&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const E=t.get(f),y=E.envMap,x=E.envMapRotation;y&&(m.envMap.value=y,Wn.copy(x),Wn.x*=-1,Wn.y*=-1,Wn.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Wn.y*=-1,Wn.z*=-1),m.envMapRotation.value.setFromMatrix4(f0.makeRotationFromEuler(Wn)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,E,y){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*E,m.scale.value=y*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,E){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Le&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){const E=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function m0(s,t,e,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,y){const x=y.program;n.uniformBlockBinding(E,x)}function c(E,y){let x=i[E.id];x===void 0&&(g(E),x=h(E),i[E.id]=x,E.addEventListener("dispose",m));const L=y.program;n.updateUBOMapping(E,L);const C=t.render.frame;r[E.id]!==C&&(u(E),r[E.id]=C)}function h(E){const y=d();E.__bindingPointIndex=y;const x=s.createBuffer(),L=E.__size,C=E.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,L,C),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,x),x}function d(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(E){const y=i[E.id],x=E.uniforms,L=E.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let C=0,A=x.length;C<A;C++){const D=Array.isArray(x[C])?x[C]:[x[C]];for(let S=0,v=D.length;S<v;S++){const P=D[S];if(p(P,C,S,L)===!0){const I=P.__offset,U=Array.isArray(P.value)?P.value:[P.value];let V=0;for(let X=0;X<U.length;X++){const G=U[X],$=_(G);typeof G=="number"||typeof G=="boolean"?(P.__data[0]=G,s.bufferSubData(s.UNIFORM_BUFFER,I+V,P.__data)):G.isMatrix3?(P.__data[0]=G.elements[0],P.__data[1]=G.elements[1],P.__data[2]=G.elements[2],P.__data[3]=0,P.__data[4]=G.elements[3],P.__data[5]=G.elements[4],P.__data[6]=G.elements[5],P.__data[7]=0,P.__data[8]=G.elements[6],P.__data[9]=G.elements[7],P.__data[10]=G.elements[8],P.__data[11]=0):(G.toArray(P.__data,V),V+=$.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,I,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(E,y,x,L){const C=E.value,A=y+"_"+x;if(L[A]===void 0)return typeof C=="number"||typeof C=="boolean"?L[A]=C:L[A]=C.clone(),!0;{const D=L[A];if(typeof C=="number"||typeof C=="boolean"){if(D!==C)return L[A]=C,!0}else if(D.equals(C)===!1)return D.copy(C),!0}return!1}function g(E){const y=E.uniforms;let x=0;const L=16;for(let A=0,D=y.length;A<D;A++){const S=Array.isArray(y[A])?y[A]:[y[A]];for(let v=0,P=S.length;v<P;v++){const I=S[v],U=Array.isArray(I.value)?I.value:[I.value];for(let V=0,X=U.length;V<X;V++){const G=U[V],$=_(G),k=x%L,at=k%$.boundary,ct=k+at;x+=at,ct!==0&&L-ct<$.storage&&(x+=L-ct),I.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=x,x+=$.storage}}}const C=x%L;return C>0&&(x+=L-C),E.__size=x,E.__cache={},this}function _(E){const y={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(y.boundary=4,y.storage=4):E.isVector2?(y.boundary=8,y.storage=8):E.isVector3||E.isColor?(y.boundary=16,y.storage=12):E.isVector4?(y.boundary=16,y.storage=16):E.isMatrix3?(y.boundary=48,y.storage=48):E.isMatrix4?(y.boundary=64,y.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),y}function m(E){const y=E.target;y.removeEventListener("dispose",m);const x=a.indexOf(y.__bindingPointIndex);a.splice(x,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function f(){for(const E in i)s.deleteBuffer(i[E]);a=[],i={},r={}}return{bind:l,update:c,dispose:f}}class g0{constructor(t={}){const{canvas:e=gh(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,f=null;const E=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ie,this.toneMapping=yn,this.toneMappingExposure=1;const x=this;let L=!1,C=0,A=0,D=null,S=-1,v=null;const P=new ne,I=new ne;let U=null;const V=new Lt(0);let X=0,G=e.width,$=e.height,k=1,at=null,ct=null;const gt=new ne(0,0,G,$),Dt=new ne(0,0,G,$);let Nt=!1;const K=new za;let st=!1,yt=!1;this.transmissionResolutionScale=1;const ht=new ie,It=new ie,mt=new R,dt=new ne,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let W=!1;function Q(){return D===null?k:1}let T=n;function q(w,N){return e.getContext(w,N)}try{const w={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Pa}`),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",wt,!1),T===null){const N="webgl2";if(T=q(N,w),T===null)throw q(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let j,ot,nt,ut,it,b,M,B,Z,et,J,St,ft,_t,qt,lt,Ct,Ot,Bt,Rt,Yt,Ht,se,F;function xt(){j=new bp(T),j.init(),Ht=new o0(T,j),ot=new xp(T,j,t,Ht),nt=new r0(T,j),ot.reverseDepthBuffer&&u&&nt.buffers.depth.setReversed(!0),ut=new Cp(T),it=new qm,b=new a0(T,j,nt,it,ot,Ht,ut),M=new yp(x),B=new Ep(x),Z=new Uu(T),se=new vp(T,Z),et=new Tp(T,Z,ut,se),J=new Pp(T,et,Z,ut),Bt=new Rp(T,ot,b),lt=new Mp(it),St=new Xm(x,M,B,j,ot,se,lt),ft=new p0(x,it),_t=new Km,qt=new t0(j),Ot=new gp(x,M,B,nt,J,p,l),Ct=new i0(x,J,ot),F=new m0(T,ut,ot,nt),Rt=new _p(T,j,ut),Yt=new Ap(T,j,ut),ut.programs=St.programs,x.capabilities=ot,x.extensions=j,x.properties=it,x.renderLists=_t,x.shadowMap=Ct,x.state=nt,x.info=ut}xt();const Y=new d0(x,T);this.xr=Y,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){const w=j.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=j.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(w){w!==void 0&&(k=w,this.setSize(G,$,!1))},this.getSize=function(w){return w.set(G,$)},this.setSize=function(w,N,z=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=w,$=N,e.width=Math.floor(w*k),e.height=Math.floor(N*k),z===!0&&(e.style.width=w+"px",e.style.height=N+"px"),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(G*k,$*k).floor()},this.setDrawingBufferSize=function(w,N,z){G=w,$=N,k=z,e.width=Math.floor(w*z),e.height=Math.floor(N*z),this.setViewport(0,0,w,N)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(gt)},this.setViewport=function(w,N,z,H){w.isVector4?gt.set(w.x,w.y,w.z,w.w):gt.set(w,N,z,H),nt.viewport(P.copy(gt).multiplyScalar(k).round())},this.getScissor=function(w){return w.copy(Dt)},this.setScissor=function(w,N,z,H){w.isVector4?Dt.set(w.x,w.y,w.z,w.w):Dt.set(w,N,z,H),nt.scissor(I.copy(Dt).multiplyScalar(k).round())},this.getScissorTest=function(){return Nt},this.setScissorTest=function(w){nt.setScissorTest(Nt=w)},this.setOpaqueSort=function(w){at=w},this.setTransparentSort=function(w){ct=w},this.getClearColor=function(w){return w.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor.apply(Ot,arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha.apply(Ot,arguments)},this.clear=function(w=!0,N=!0,z=!0){let H=0;if(w){let O=!1;if(D!==null){const rt=D.texture.format;O=rt===Oa||rt===Na||rt===Fa}if(O){const rt=D.texture.type,Mt=rt===cn||rt===jn||rt===ns||rt===Pi||rt===Da||rt===Ia,At=Ot.getClearColor(),Pt=Ot.getClearAlpha(),kt=At.r,zt=At.g,Ut=At.b;Mt?(g[0]=kt,g[1]=zt,g[2]=Ut,g[3]=Pt,T.clearBufferuiv(T.COLOR,0,g)):(_[0]=kt,_[1]=zt,_[2]=Ut,_[3]=Pt,T.clearBufferiv(T.COLOR,0,_))}else H|=T.COLOR_BUFFER_BIT}N&&(H|=T.DEPTH_BUFFER_BIT),z&&(H|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),Ot.dispose(),_t.dispose(),qt.dispose(),it.dispose(),M.dispose(),B.dispose(),J.dispose(),se.dispose(),F.dispose(),St.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Za),Y.removeEventListener("sessionend",$a),On.stop()};function tt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function Et(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const w=ut.autoReset,N=Ct.enabled,z=Ct.autoUpdate,H=Ct.needsUpdate,O=Ct.type;xt(),ut.autoReset=w,Ct.enabled=N,Ct.autoUpdate=z,Ct.needsUpdate=H,Ct.type=O}function wt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Vt(w){const N=w.target;N.removeEventListener("dispose",Vt),le(N)}function le(w){Se(w),it.remove(w)}function Se(w){const N=it.get(w).programs;N!==void 0&&(N.forEach(function(z){St.releaseProgram(z)}),w.isShaderMaterial&&St.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,z,H,O,rt){N===null&&(N=bt);const Mt=O.isMesh&&O.matrixWorld.determinant()<0,At=lc(w,N,z,H,O);nt.setMaterial(H,Mt);let Pt=z.index,kt=1;if(H.wireframe===!0){if(Pt=et.getWireframeAttribute(z),Pt===void 0)return;kt=2}const zt=z.drawRange,Ut=z.attributes.position;let Kt=zt.start*kt,Jt=(zt.start+zt.count)*kt;rt!==null&&(Kt=Math.max(Kt,rt.start*kt),Jt=Math.min(Jt,(rt.start+rt.count)*kt)),Pt!==null?(Kt=Math.max(Kt,0),Jt=Math.min(Jt,Pt.count)):Ut!=null&&(Kt=Math.max(Kt,0),Jt=Math.min(Jt,Ut.count));const de=Jt-Kt;if(de<0||de===1/0)return;se.setup(O,H,At,z,Pt);let ce,Zt=Rt;if(Pt!==null&&(ce=Z.get(Pt),Zt=Yt,Zt.setIndex(ce)),O.isMesh)H.wireframe===!0?(nt.setLineWidth(H.wireframeLinewidth*Q()),Zt.setMode(T.LINES)):Zt.setMode(T.TRIANGLES);else if(O.isLine){let Ft=H.linewidth;Ft===void 0&&(Ft=1),nt.setLineWidth(Ft*Q()),O.isLineSegments?Zt.setMode(T.LINES):O.isLineLoop?Zt.setMode(T.LINE_LOOP):Zt.setMode(T.LINE_STRIP)}else O.isPoints?Zt.setMode(T.POINTS):O.isSprite&&Zt.setMode(T.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Zt.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(j.get("WEBGL_multi_draw"))Zt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Ft=O._multiDrawStarts,ye=O._multiDrawCounts,jt=O._multiDrawCount,Je=Pt?Z.get(Pt).bytesPerElement:1,ni=it.get(H).currentProgram.getUniforms();for(let Ne=0;Ne<jt;Ne++)ni.setValue(T,"_gl_DrawID",Ne),Zt.render(Ft[Ne]/Je,ye[Ne])}else if(O.isInstancedMesh)Zt.renderInstances(Kt,de,O.count);else if(z.isInstancedBufferGeometry){const Ft=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,ye=Math.min(z.instanceCount,Ft);Zt.renderInstances(Kt,de,ye)}else Zt.render(Kt,de)};function Qt(w,N,z){w.transparent===!0&&w.side===be&&w.forceSinglePass===!1?(w.side=Le,w.needsUpdate=!0,ls(w,N,z),w.side=Un,w.needsUpdate=!0,ls(w,N,z),w.side=be):ls(w,N,z)}this.compile=function(w,N,z=null){z===null&&(z=w),f=qt.get(z),f.init(N),y.push(f),z.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),w!==z&&w.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),f.setupLights();const H=new Set;return w.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const rt=O.material;if(rt)if(Array.isArray(rt))for(let Mt=0;Mt<rt.length;Mt++){const At=rt[Mt];Qt(At,z,O),H.add(At)}else Qt(rt,z,O),H.add(rt)}),y.pop(),f=null,H},this.compileAsync=function(w,N,z=null){const H=this.compile(w,N,z);return new Promise(O=>{function rt(){if(H.forEach(function(Mt){it.get(Mt).currentProgram.isReady()&&H.delete(Mt)}),H.size===0){O(w);return}setTimeout(rt,10)}j.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let $e=null;function dn(w){$e&&$e(w)}function Za(){On.stop()}function $a(){On.start()}const On=new tc;On.setAnimationLoop(dn),typeof self<"u"&&On.setContext(self),this.setAnimationLoop=function(w){$e=w,Y.setAnimationLoop(w),w===null?On.stop():On.start()},Y.addEventListener("sessionstart",Za),Y.addEventListener("sessionend",$a),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(N),N=Y.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,N,D),f=qt.get(w,y.length),f.init(N),y.push(f),It.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),K.setFromProjectionMatrix(It),yt=this.localClippingEnabled,st=lt.init(this.clippingPlanes,yt),m=_t.get(w,E.length),m.init(),E.push(m),Y.enabled===!0&&Y.isPresenting===!0){const rt=x.xr.getDepthSensingMesh();rt!==null&&sr(rt,N,-1/0,x.sortObjects)}sr(w,N,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(at,ct),W=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,W&&Ot.addToRenderList(m,w),this.info.render.frame++,st===!0&&lt.beginShadows();const z=f.state.shadowsArray;Ct.render(z,w,N),st===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=m.opaque,O=m.transmissive;if(f.setupLights(),N.isArrayCamera){const rt=N.cameras;if(O.length>0)for(let Mt=0,At=rt.length;Mt<At;Mt++){const Pt=rt[Mt];ja(H,O,w,Pt)}W&&Ot.render(w);for(let Mt=0,At=rt.length;Mt<At;Mt++){const Pt=rt[Mt];Ja(m,w,Pt,Pt.viewport)}}else O.length>0&&ja(H,O,w,N),W&&Ot.render(w),Ja(m,w,N);D!==null&&A===0&&(b.updateMultisampleRenderTarget(D),b.updateRenderTargetMipmap(D)),w.isScene===!0&&w.onAfterRender(x,w,N),se.resetDefaultState(),S=-1,v=null,y.pop(),y.length>0?(f=y[y.length-1],st===!0&&lt.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function sr(w,N,z,H){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)f.pushLight(w),w.castShadow&&f.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||K.intersectsSprite(w)){H&&dt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(It);const Mt=J.update(w),At=w.material;At.visible&&m.push(w,Mt,At,z,dt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||K.intersectsObject(w))){const Mt=J.update(w),At=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),dt.copy(w.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),dt.copy(Mt.boundingSphere.center)),dt.applyMatrix4(w.matrixWorld).applyMatrix4(It)),Array.isArray(At)){const Pt=Mt.groups;for(let kt=0,zt=Pt.length;kt<zt;kt++){const Ut=Pt[kt],Kt=At[Ut.materialIndex];Kt&&Kt.visible&&m.push(w,Mt,Kt,z,dt.z,Ut)}}else At.visible&&m.push(w,Mt,At,z,dt.z,null)}}const rt=w.children;for(let Mt=0,At=rt.length;Mt<At;Mt++)sr(rt[Mt],N,z,H)}function Ja(w,N,z,H){const O=w.opaque,rt=w.transmissive,Mt=w.transparent;f.setupLightsView(z),st===!0&&lt.setGlobalState(x.clippingPlanes,z),H&&nt.viewport(P.copy(H)),O.length>0&&os(O,N,z),rt.length>0&&os(rt,N,z),Mt.length>0&&os(Mt,N,z),nt.buffers.depth.setTest(!0),nt.buffers.depth.setMask(!0),nt.buffers.color.setMask(!0),nt.setPolygonOffset(!1)}function ja(w,N,z,H){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[H.id]===void 0&&(f.state.transmissionRenderTarget[H.id]=new Fn(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float")?Fi:cn,minFilter:Dn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$t.workingColorSpace}));const rt=f.state.transmissionRenderTarget[H.id],Mt=H.viewport||P;rt.setSize(Mt.z*x.transmissionResolutionScale,Mt.w*x.transmissionResolutionScale);const At=x.getRenderTarget();x.setRenderTarget(rt),x.getClearColor(V),X=x.getClearAlpha(),X<1&&x.setClearColor(16777215,.5),x.clear(),W&&Ot.render(z);const Pt=x.toneMapping;x.toneMapping=yn;const kt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),f.setupLightsView(H),st===!0&&lt.setGlobalState(x.clippingPlanes,H),os(w,z,H),b.updateMultisampleRenderTarget(rt),b.updateRenderTargetMipmap(rt),j.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let Ut=0,Kt=N.length;Ut<Kt;Ut++){const Jt=N[Ut],de=Jt.object,ce=Jt.geometry,Zt=Jt.material,Ft=Jt.group;if(Zt.side===be&&de.layers.test(H.layers)){const ye=Zt.side;Zt.side=Le,Zt.needsUpdate=!0,Qa(de,z,H,ce,Zt,Ft),Zt.side=ye,Zt.needsUpdate=!0,zt=!0}}zt===!0&&(b.updateMultisampleRenderTarget(rt),b.updateRenderTargetMipmap(rt))}x.setRenderTarget(At),x.setClearColor(V,X),kt!==void 0&&(H.viewport=kt),x.toneMapping=Pt}function os(w,N,z){const H=N.isScene===!0?N.overrideMaterial:null;for(let O=0,rt=w.length;O<rt;O++){const Mt=w[O],At=Mt.object,Pt=Mt.geometry,kt=H===null?Mt.material:H,zt=Mt.group;At.layers.test(z.layers)&&Qa(At,N,z,Pt,kt,zt)}}function Qa(w,N,z,H,O,rt){w.onBeforeRender(x,N,z,H,O,rt),w.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),O.onBeforeRender(x,N,z,H,w,rt),O.transparent===!0&&O.side===be&&O.forceSinglePass===!1?(O.side=Le,O.needsUpdate=!0,x.renderBufferDirect(z,N,H,O,w,rt),O.side=Un,O.needsUpdate=!0,x.renderBufferDirect(z,N,H,O,w,rt),O.side=be):x.renderBufferDirect(z,N,H,O,w,rt),w.onAfterRender(x,N,z,H,O,rt)}function ls(w,N,z){N.isScene!==!0&&(N=bt);const H=it.get(w),O=f.state.lights,rt=f.state.shadowsArray,Mt=O.state.version,At=St.getParameters(w,O.state,rt,N,z),Pt=St.getProgramCacheKey(At);let kt=H.programs;H.environment=w.isMeshStandardMaterial?N.environment:null,H.fog=N.fog,H.envMap=(w.isMeshStandardMaterial?B:M).get(w.envMap||H.environment),H.envMapRotation=H.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,kt===void 0&&(w.addEventListener("dispose",Vt),kt=new Map,H.programs=kt);let zt=kt.get(Pt);if(zt!==void 0){if(H.currentProgram===zt&&H.lightsStateVersion===Mt)return eo(w,At),zt}else At.uniforms=St.getUniforms(w),w.onBeforeCompile(At,x),zt=St.acquireProgram(At,Pt),kt.set(Pt,zt),H.uniforms=At.uniforms;const Ut=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ut.clippingPlanes=lt.uniform),eo(w,At),H.needsLights=hc(w),H.lightsStateVersion=Mt,H.needsLights&&(Ut.ambientLightColor.value=O.state.ambient,Ut.lightProbe.value=O.state.probe,Ut.directionalLights.value=O.state.directional,Ut.directionalLightShadows.value=O.state.directionalShadow,Ut.spotLights.value=O.state.spot,Ut.spotLightShadows.value=O.state.spotShadow,Ut.rectAreaLights.value=O.state.rectArea,Ut.ltc_1.value=O.state.rectAreaLTC1,Ut.ltc_2.value=O.state.rectAreaLTC2,Ut.pointLights.value=O.state.point,Ut.pointLightShadows.value=O.state.pointShadow,Ut.hemisphereLights.value=O.state.hemi,Ut.directionalShadowMap.value=O.state.directionalShadowMap,Ut.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ut.spotShadowMap.value=O.state.spotShadowMap,Ut.spotLightMatrix.value=O.state.spotLightMatrix,Ut.spotLightMap.value=O.state.spotLightMap,Ut.pointShadowMap.value=O.state.pointShadowMap,Ut.pointShadowMatrix.value=O.state.pointShadowMatrix),H.currentProgram=zt,H.uniformsList=null,zt}function to(w){if(w.uniformsList===null){const N=w.currentProgram.getUniforms();w.uniformsList=Xs.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function eo(w,N){const z=it.get(w);z.outputColorSpace=N.outputColorSpace,z.batching=N.batching,z.batchingColor=N.batchingColor,z.instancing=N.instancing,z.instancingColor=N.instancingColor,z.instancingMorph=N.instancingMorph,z.skinning=N.skinning,z.morphTargets=N.morphTargets,z.morphNormals=N.morphNormals,z.morphColors=N.morphColors,z.morphTargetsCount=N.morphTargetsCount,z.numClippingPlanes=N.numClippingPlanes,z.numIntersection=N.numClipIntersection,z.vertexAlphas=N.vertexAlphas,z.vertexTangents=N.vertexTangents,z.toneMapping=N.toneMapping}function lc(w,N,z,H,O){N.isScene!==!0&&(N=bt),b.resetTextureUnits();const rt=N.fog,Mt=H.isMeshStandardMaterial?N.environment:null,At=D===null?x.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Di,Pt=(H.isMeshStandardMaterial?B:M).get(H.envMap||Mt),kt=H.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,zt=!!z.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ut=!!z.morphAttributes.position,Kt=!!z.morphAttributes.normal,Jt=!!z.morphAttributes.color;let de=yn;H.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(de=x.toneMapping);const ce=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Zt=ce!==void 0?ce.length:0,Ft=it.get(H),ye=f.state.lights;if(st===!0&&(yt===!0||w!==v)){const Ae=w===v&&H.id===S;lt.setState(H,w,Ae)}let jt=!1;H.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==ye.state.version||Ft.outputColorSpace!==At||O.isBatchedMesh&&Ft.batching===!1||!O.isBatchedMesh&&Ft.batching===!0||O.isBatchedMesh&&Ft.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ft.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ft.instancing===!1||!O.isInstancedMesh&&Ft.instancing===!0||O.isSkinnedMesh&&Ft.skinning===!1||!O.isSkinnedMesh&&Ft.skinning===!0||O.isInstancedMesh&&Ft.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ft.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ft.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ft.instancingMorph===!1&&O.morphTexture!==null||Ft.envMap!==Pt||H.fog===!0&&Ft.fog!==rt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==lt.numPlanes||Ft.numIntersection!==lt.numIntersection)||Ft.vertexAlphas!==kt||Ft.vertexTangents!==zt||Ft.morphTargets!==Ut||Ft.morphNormals!==Kt||Ft.morphColors!==Jt||Ft.toneMapping!==de||Ft.morphTargetsCount!==Zt)&&(jt=!0):(jt=!0,Ft.__version=H.version);let Je=Ft.currentProgram;jt===!0&&(Je=ls(H,N,O));let ni=!1,Ne=!1,zi=!1;const re=Je.getUniforms(),We=Ft.uniforms;if(nt.useProgram(Je.program)&&(ni=!0,Ne=!0,zi=!0),H.id!==S&&(S=H.id,Ne=!0),ni||v!==w){nt.buffers.depth.getReversed()?(ht.copy(w.projectionMatrix),_h(ht),xh(ht),re.setValue(T,"projectionMatrix",ht)):re.setValue(T,"projectionMatrix",w.projectionMatrix),re.setValue(T,"viewMatrix",w.matrixWorldInverse);const De=re.map.cameraPosition;De!==void 0&&De.setValue(T,mt.setFromMatrixPosition(w.matrixWorld)),ot.logarithmicDepthBuffer&&re.setValue(T,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&re.setValue(T,"isOrthographic",w.isOrthographicCamera===!0),v!==w&&(v=w,Ne=!0,zi=!0)}if(O.isSkinnedMesh){re.setOptional(T,O,"bindMatrix"),re.setOptional(T,O,"bindMatrixInverse");const Ae=O.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),re.setValue(T,"boneTexture",Ae.boneTexture,b))}O.isBatchedMesh&&(re.setOptional(T,O,"batchingTexture"),re.setValue(T,"batchingTexture",O._matricesTexture,b),re.setOptional(T,O,"batchingIdTexture"),re.setValue(T,"batchingIdTexture",O._indirectTexture,b),re.setOptional(T,O,"batchingColorTexture"),O._colorsTexture!==null&&re.setValue(T,"batchingColorTexture",O._colorsTexture,b));const Xe=z.morphAttributes;if((Xe.position!==void 0||Xe.normal!==void 0||Xe.color!==void 0)&&Bt.update(O,z,Je),(Ne||Ft.receiveShadow!==O.receiveShadow)&&(Ft.receiveShadow=O.receiveShadow,re.setValue(T,"receiveShadow",O.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(We.envMap.value=Pt,We.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&N.environment!==null&&(We.envMapIntensity.value=N.environmentIntensity),Ne&&(re.setValue(T,"toneMappingExposure",x.toneMappingExposure),Ft.needsLights&&cc(We,zi),rt&&H.fog===!0&&ft.refreshFogUniforms(We,rt),ft.refreshMaterialUniforms(We,H,k,$,f.state.transmissionRenderTarget[w.id]),Xs.upload(T,to(Ft),We,b)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Xs.upload(T,to(Ft),We,b),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&re.setValue(T,"center",O.center),re.setValue(T,"modelViewMatrix",O.modelViewMatrix),re.setValue(T,"normalMatrix",O.normalMatrix),re.setValue(T,"modelMatrix",O.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const Ae=H.uniformsGroups;for(let De=0,rr=Ae.length;De<rr;De++){const Bn=Ae[De];F.update(Bn,Je),F.bind(Bn,Je)}}return Je}function cc(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function hc(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(w,N,z){it.get(w.texture).__webglTexture=N,it.get(w.depthTexture).__webglTexture=z;const H=it.get(w);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=z===void 0,H.__autoAllocateDepthBuffer||j.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,N){const z=it.get(w);z.__webglFramebuffer=N,z.__useDefaultFramebuffer=N===void 0};const uc=T.createFramebuffer();this.setRenderTarget=function(w,N=0,z=0){D=w,C=N,A=z;let H=!0,O=null,rt=!1,Mt=!1;if(w){const Pt=it.get(w);if(Pt.__useDefaultFramebuffer!==void 0)nt.bindFramebuffer(T.FRAMEBUFFER,null),H=!1;else if(Pt.__webglFramebuffer===void 0)b.setupRenderTarget(w);else if(Pt.__hasExternalTextures)b.rebindTextures(w,it.get(w.texture).__webglTexture,it.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ut=w.depthTexture;if(Pt.__boundDepthTexture!==Ut){if(Ut!==null&&it.has(Ut)&&(w.width!==Ut.image.width||w.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(w)}}const kt=w.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(Mt=!0);const zt=it.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(zt[N])?O=zt[N][z]:O=zt[N],rt=!0):w.samples>0&&b.useMultisampledRTT(w)===!1?O=it.get(w).__webglMultisampledFramebuffer:Array.isArray(zt)?O=zt[z]:O=zt,P.copy(w.viewport),I.copy(w.scissor),U=w.scissorTest}else P.copy(gt).multiplyScalar(k).floor(),I.copy(Dt).multiplyScalar(k).floor(),U=Nt;if(z!==0&&(O=uc),nt.bindFramebuffer(T.FRAMEBUFFER,O)&&H&&nt.drawBuffers(w,O),nt.viewport(P),nt.scissor(I),nt.setScissorTest(U),rt){const Pt=it.get(w.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+N,Pt.__webglTexture,z)}else if(Mt){const Pt=it.get(w.texture),kt=N;T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,Pt.__webglTexture,z,kt)}else if(w!==null&&z!==0){const Pt=it.get(w.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Pt.__webglTexture,z)}S=-1},this.readRenderTargetPixels=function(w,N,z,H,O,rt,Mt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=it.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Mt!==void 0&&(At=At[Mt]),At){nt.bindFramebuffer(T.FRAMEBUFFER,At);try{const Pt=w.texture,kt=Pt.format,zt=Pt.type;if(!ot.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ot.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-H&&z>=0&&z<=w.height-O&&T.readPixels(N,z,H,O,Ht.convert(kt),Ht.convert(zt),rt)}finally{const Pt=D!==null?it.get(D).__webglFramebuffer:null;nt.bindFramebuffer(T.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(w,N,z,H,O,rt,Mt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=it.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Mt!==void 0&&(At=At[Mt]),At){const Pt=w.texture,kt=Pt.format,zt=Pt.type;if(!ot.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ot.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=w.width-H&&z>=0&&z<=w.height-O){nt.bindFramebuffer(T.FRAMEBUFFER,At);const Ut=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,Ut),T.bufferData(T.PIXEL_PACK_BUFFER,rt.byteLength,T.STREAM_READ),T.readPixels(N,z,H,O,Ht.convert(kt),Ht.convert(zt),0);const Kt=D!==null?it.get(D).__webglFramebuffer:null;nt.bindFramebuffer(T.FRAMEBUFFER,Kt);const Jt=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await vh(T,Jt,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,Ut),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,rt),T.deleteBuffer(Ut),T.deleteSync(Jt),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,N=null,z=0){w.isTexture!==!0&&(xi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,w=arguments[1]);const H=Math.pow(2,-z),O=Math.floor(w.image.width*H),rt=Math.floor(w.image.height*H),Mt=N!==null?N.x:0,At=N!==null?N.y:0;b.setTexture2D(w,0),T.copyTexSubImage2D(T.TEXTURE_2D,z,0,0,Mt,At,O,rt),nt.unbindTexture()};const dc=T.createFramebuffer(),fc=T.createFramebuffer();this.copyTextureToTexture=function(w,N,z=null,H=null,O=0,rt=null){w.isTexture!==!0&&(xi("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,w=arguments[1],N=arguments[2],rt=arguments[3]||0,z=null),rt===null&&(O!==0?(xi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),rt=O,O=0):rt=0);let Mt,At,Pt,kt,zt,Ut,Kt,Jt,de;const ce=w.isCompressedTexture?w.mipmaps[rt]:w.image;if(z!==null)Mt=z.max.x-z.min.x,At=z.max.y-z.min.y,Pt=z.isBox3?z.max.z-z.min.z:1,kt=z.min.x,zt=z.min.y,Ut=z.isBox3?z.min.z:0;else{const Xe=Math.pow(2,-O);Mt=Math.floor(ce.width*Xe),At=Math.floor(ce.height*Xe),w.isDataArrayTexture?Pt=ce.depth:w.isData3DTexture?Pt=Math.floor(ce.depth*Xe):Pt=1,kt=0,zt=0,Ut=0}H!==null?(Kt=H.x,Jt=H.y,de=H.z):(Kt=0,Jt=0,de=0);const Zt=Ht.convert(N.format),Ft=Ht.convert(N.type);let ye;N.isData3DTexture?(b.setTexture3D(N,0),ye=T.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(b.setTexture2DArray(N,0),ye=T.TEXTURE_2D_ARRAY):(b.setTexture2D(N,0),ye=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,N.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,N.unpackAlignment);const jt=T.getParameter(T.UNPACK_ROW_LENGTH),Je=T.getParameter(T.UNPACK_IMAGE_HEIGHT),ni=T.getParameter(T.UNPACK_SKIP_PIXELS),Ne=T.getParameter(T.UNPACK_SKIP_ROWS),zi=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,ce.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,ce.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,kt),T.pixelStorei(T.UNPACK_SKIP_ROWS,zt),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Ut);const re=w.isDataArrayTexture||w.isData3DTexture,We=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){const Xe=it.get(w),Ae=it.get(N),De=it.get(Xe.__renderTarget),rr=it.get(Ae.__renderTarget);nt.bindFramebuffer(T.READ_FRAMEBUFFER,De.__webglFramebuffer),nt.bindFramebuffer(T.DRAW_FRAMEBUFFER,rr.__webglFramebuffer);for(let Bn=0;Bn<Pt;Bn++)re&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,it.get(w).__webglTexture,O,Ut+Bn),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,it.get(N).__webglTexture,rt,de+Bn)),T.blitFramebuffer(kt,zt,Mt,At,Kt,Jt,Mt,At,T.DEPTH_BUFFER_BIT,T.NEAREST);nt.bindFramebuffer(T.READ_FRAMEBUFFER,null),nt.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(O!==0||w.isRenderTargetTexture||it.has(w)){const Xe=it.get(w),Ae=it.get(N);nt.bindFramebuffer(T.READ_FRAMEBUFFER,dc),nt.bindFramebuffer(T.DRAW_FRAMEBUFFER,fc);for(let De=0;De<Pt;De++)re?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Xe.__webglTexture,O,Ut+De):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Xe.__webglTexture,O),We?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Ae.__webglTexture,rt,de+De):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Ae.__webglTexture,rt),O!==0?T.blitFramebuffer(kt,zt,Mt,At,Kt,Jt,Mt,At,T.COLOR_BUFFER_BIT,T.NEAREST):We?T.copyTexSubImage3D(ye,rt,Kt,Jt,de+De,kt,zt,Mt,At):T.copyTexSubImage2D(ye,rt,Kt,Jt,kt,zt,Mt,At);nt.bindFramebuffer(T.READ_FRAMEBUFFER,null),nt.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else We?w.isDataTexture||w.isData3DTexture?T.texSubImage3D(ye,rt,Kt,Jt,de,Mt,At,Pt,Zt,Ft,ce.data):N.isCompressedArrayTexture?T.compressedTexSubImage3D(ye,rt,Kt,Jt,de,Mt,At,Pt,Zt,ce.data):T.texSubImage3D(ye,rt,Kt,Jt,de,Mt,At,Pt,Zt,Ft,ce):w.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,rt,Kt,Jt,Mt,At,Zt,Ft,ce.data):w.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,rt,Kt,Jt,ce.width,ce.height,Zt,ce.data):T.texSubImage2D(T.TEXTURE_2D,rt,Kt,Jt,Mt,At,Zt,Ft,ce);T.pixelStorei(T.UNPACK_ROW_LENGTH,jt),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Je),T.pixelStorei(T.UNPACK_SKIP_PIXELS,ni),T.pixelStorei(T.UNPACK_SKIP_ROWS,Ne),T.pixelStorei(T.UNPACK_SKIP_IMAGES,zi),rt===0&&N.generateMipmaps&&T.generateMipmap(ye),nt.unbindTexture()},this.copyTextureToTexture3D=function(w,N,z=null,H=null,O=0){return w.isTexture!==!0&&(xi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,H=arguments[1]||null,w=arguments[2],N=arguments[3],O=arguments[4]||0),xi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,N,z,H,O)},this.initRenderTarget=function(w){it.get(w).__webglFramebuffer===void 0&&b.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?b.setTextureCube(w,0):w.isData3DTexture?b.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?b.setTexture2DArray(w,0):b.setTexture2D(w,0),nt.unbindTexture()},this.resetState=function(){C=0,A=0,D=null,nt.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=$t._getDrawingBufferColorSpace(t),e.unpackColorSpace=$t._getUnpackColorSpace()}}class v0{ctx=null;masterGain=null;noiseBuffer=null;engineNoiseGain=null;engineNoiseFilter=null;engineOsc=null;engineSubOsc=null;engineOscGain=null;engineOscFilter=null;lockOsc=null;lockGain=null;lockLfoTimer=0;abCrackleGain=null;abCrackleFilter=null;rwrTimer=0;rwrStep=0;gpwsTimer=0;gpwsStep=0;windGain=null;windFilter=null;unlocked=!1;muted=!1;unlock(){if(this.unlocked){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume();return}try{const t=window.AudioContext||window.webkitAudioContext;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.muted?0:.36,this.masterGain.connect(this.ctx.destination);const e=this.ctx.sampleRate*2;this.noiseBuffer=this.ctx.createBuffer(1,e,this.ctx.sampleRate);const n=this.noiseBuffer.getChannelData(0);let i=0;for(let c=0;c<e;c++){const h=Math.random()*2-1;n[c]=(i+.08*h)/1.08,i=n[c]}this.engineOscFilter=this.ctx.createBiquadFilter(),this.engineOscFilter.type="bandpass",this.engineOscFilter.frequency.value=240,this.engineOscFilter.Q.value=1.8,this.engineOscGain=this.ctx.createGain(),this.engineOscGain.gain.value=0,this.engineOsc=this.ctx.createOscillator(),this.engineOsc.type="sawtooth",this.engineOsc.frequency.value=95,this.engineSubOsc=this.ctx.createOscillator(),this.engineSubOsc.type="triangle",this.engineSubOsc.frequency.value=47.5,this.engineOsc.connect(this.engineOscFilter),this.engineSubOsc.connect(this.engineOscFilter),this.engineOscFilter.connect(this.engineOscGain),this.engineOscGain.connect(this.masterGain),this.engineOsc.start(),this.engineSubOsc.start();const r=this.ctx.createBufferSource();r.buffer=this.noiseBuffer,r.loop=!0,this.engineNoiseFilter=this.ctx.createBiquadFilter(),this.engineNoiseFilter.type="lowpass",this.engineNoiseFilter.frequency.value=220,this.engineNoiseFilter.Q.value=.85,this.engineNoiseGain=this.ctx.createGain(),this.engineNoiseGain.gain.value=0,r.connect(this.engineNoiseFilter),this.engineNoiseFilter.connect(this.engineNoiseGain),this.engineNoiseGain.connect(this.masterGain),r.start();const a=this.ctx.createBufferSource();a.buffer=this.noiseBuffer,a.loop=!0,this.abCrackleFilter=this.ctx.createBiquadFilter(),this.abCrackleFilter.type="bandpass",this.abCrackleFilter.frequency.value=1150,this.abCrackleFilter.Q.value=.7,this.abCrackleGain=this.ctx.createGain(),this.abCrackleGain.gain.value=0,a.connect(this.abCrackleFilter),this.abCrackleFilter.connect(this.abCrackleGain),this.abCrackleGain.connect(this.masterGain),a.start();const o=this.ctx.createBufferSource();o.buffer=this.noiseBuffer,o.loop=!0,this.windFilter=this.ctx.createBiquadFilter(),this.windFilter.type="bandpass",this.windFilter.frequency.value=540,this.windFilter.Q.value=1.1,this.windGain=this.ctx.createGain(),this.windGain.gain.value=0,o.connect(this.windFilter),this.windFilter.connect(this.windGain),this.windGain.connect(this.masterGain),o.start(),this.lockOsc=this.ctx.createOscillator(),this.lockOsc.type="sawtooth",this.lockOsc.frequency.value=190;const l=this.ctx.createBiquadFilter();l.type="lowpass",l.frequency.value=1800,this.lockGain=this.ctx.createGain(),this.lockGain.gain.value=0,this.lockOsc.connect(l),l.connect(this.lockGain),this.lockGain.connect(this.masterGain),this.lockOsc.start(),this.unlocked=!0}catch{}}setMuted(t){this.muted=t,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(t?0:.36,this.ctx.currentTime,.04)}toggleMute(){return this.setMuted(!this.muted),this.muted}isMuted(){return this.muted}update(t,e,n,i,r,a,o,l=!1,c=.2){if(!this.unlocked||!this.ctx||!this.engineOsc||!this.engineSubOsc||!this.engineOscGain||!this.engineOscFilter||!this.engineNoiseGain||!this.engineNoiseFilter||!this.abCrackleGain||!this.abCrackleFilter||!this.windGain||!this.windFilter||!this.lockOsc||!this.lockGain)return;const h=this.ctx.currentTime,d=Math.max(0,Math.min(1,e)),u=Math.max(0,Math.min(1,n)),p=r?.68:1,g=82+u*112+d*72+(i?36:0);this.engineOsc.frequency.setTargetAtTime(g,h,.07),this.engineSubOsc.frequency.setTargetAtTime(g*.5,h,.07),this.engineOscFilter.frequency.setTargetAtTime((220+u*290+d*190)*(r?.72:1),h,.08),this.engineOscGain.gain.setTargetAtTime((.08+u*.1+d*.06)*p,h,.08);const _=i?860:185+u*170+d*140,m=(i?1.12:.14+u*.22+d*.14)*p;this.engineNoiseFilter.frequency.setTargetAtTime(_*(r?.72:1),h,.09),this.engineNoiseGain.gain.setTargetAtTime(m,h,.09);const f=i?.26+Math.random()*.18:0;this.abCrackleGain.gain.setTargetAtTime(f*p,h,.04),this.abCrackleFilter.frequency.setTargetAtTime(880+Math.random()*720,h,.04);const E=Math.max(.58,1-c*.35);if(this.windFilter.frequency.setTargetAtTime(380+d*1120,h,.09),this.windGain.gain.setTargetAtTime((.03+d*.34)*E*(r?.4:1),h,.09),a==="locking"){this.lockLfoTimer+=t*12.5;const y=.5+.5*Math.sin(this.lockLfoTimer*Math.PI*2);this.lockOsc.type="sawtooth",this.lockOsc.frequency.setTargetAtTime(165+y*62,h,.02),this.lockGain.gain.setTargetAtTime(.06+y*.1,h,.02)}else a==="locked"?(this.lockOsc.type="triangle",this.lockOsc.frequency.setTargetAtTime(1480,h,.015),this.lockGain.gain.setTargetAtTime(.16,h,.02)):(this.lockLfoTimer=0,this.lockGain.gain.setTargetAtTime(0,h,.04));o?(this.rwrTimer-=t,this.rwrTimer<=0&&(this.rwrStep===0?(this.playTone(960,.065,.2,"square"),this.playTone(480,.065,.08,"sawtooth"),this.rwrTimer=.095,this.rwrStep=1):this.rwrStep===1?(this.playTone(1180,.065,.22,"square"),this.rwrTimer=.26,this.rwrStep=2):(this.playTone(540,.11,.12,"sawtooth"),this.rwrTimer=.22,this.rwrStep=0))):(this.rwrTimer=0,this.rwrStep=0),l&&!o?(this.gpwsTimer-=t,this.gpwsTimer<=0&&(this.gpwsStep===0?(this.playSweepTone(580,960,.14,.18,"sawtooth"),this.gpwsTimer=.18,this.gpwsStep=1):(this.playSweepTone(640,1080,.15,.2,"sawtooth"),this.gpwsTimer=.56,this.gpwsStep=0))):(this.gpwsTimer=0,this.gpwsStep=0)}playSweepTone(t,e,n,i,r){if(!this.ctx||!this.masterGain||this.muted)return;const a=this.ctx.currentTime,o=this.ctx.createOscillator(),l=this.ctx.createGain();o.type=r,o.frequency.setValueAtTime(t,a),o.frequency.exponentialRampToValueAtTime(e,a+n),l.gain.setValueAtTime(i,a),l.gain.exponentialRampToValueAtTime(.001,a+n),o.connect(l),l.connect(this.masterGain),o.start(a),o.stop(a+n+.02)}playSonicBoom(){if(!this.ctx||!this.masterGain||!this.noiseBuffer||this.muted)return;const t=this.ctx.currentTime,e=.36;this.masterGain.gain.cancelScheduledValues(t),this.masterGain.gain.setValueAtTime(e*.25,t),this.masterGain.gain.exponentialRampToValueAtTime(e,t+.16);const n=t+.09,i=this.ctx.createOscillator(),r=this.ctx.createGain();i.type="sine",i.frequency.setValueAtTime(118,n),i.frequency.exponentialRampToValueAtTime(26,n+.65),r.gain.setValueAtTime(.95,n),r.gain.exponentialRampToValueAtTime(.001,n+.72),i.connect(r),r.connect(this.masterGain),i.start(n),i.stop(n+.75);const a=this.ctx.createBufferSource();a.buffer=this.noiseBuffer;const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(1850,n),o.frequency.exponentialRampToValueAtTime(95,n+.58);const l=this.ctx.createGain();l.gain.setValueAtTime(1.1,n),l.gain.exponentialRampToValueAtTime(.001,n+.62),a.connect(o),o.connect(l),l.connect(this.masterGain),a.start(n),a.stop(n+.65)}playTone(t,e,n,i){if(!this.ctx||!this.masterGain||this.muted)return;const r=this.ctx.currentTime,a=this.ctx.createOscillator(),o=this.ctx.createGain();a.type=i,a.frequency.setValueAtTime(t,r),o.gain.setValueAtTime(n,r),o.gain.exponentialRampToValueAtTime(.001,r+e),a.connect(o),o.connect(this.masterGain),a.start(r),a.stop(r+e+.015)}playCannon(){if(!this.ctx||!this.masterGain||!this.noiseBuffer||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.value=1280,n.Q.value=1.3;const i=this.ctx.createGain();i.gain.setValueAtTime(.32,t),i.gain.exponentialRampToValueAtTime(.001,t+.052),e.connect(n),n.connect(i),i.connect(this.masterGain),e.start(t),e.stop(t+.058);const r=this.ctx.createOscillator(),a=this.ctx.createGain();r.type="sawtooth",r.frequency.setValueAtTime(175,t),r.frequency.exponentialRampToValueAtTime(58,t+.052),a.gain.setValueAtTime(.28,t),a.gain.exponentialRampToValueAtTime(.001,t+.055),r.connect(a),a.connect(this.masterGain),r.start(t),r.stop(t+.06)}playMissileLaunch(){if(!this.ctx||!this.masterGain||!this.noiseBuffer||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(420,t),n.frequency.exponentialRampToValueAtTime(1850,t+.28),n.frequency.exponentialRampToValueAtTime(260,t+.95),n.Q.value=.9;const i=this.ctx.createGain();i.gain.setValueAtTime(.72,t),i.gain.exponentialRampToValueAtTime(.001,t+.98),e.connect(n),n.connect(i),i.connect(this.masterGain),e.start(t),e.stop(t+1.02),this.playTone(210,.14,.2,"triangle")}playFlare(){if(!this.ctx||!this.masterGain||!this.noiseBuffer||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="highpass",n.frequency.value=1950;const i=this.ctx.createGain();i.gain.setValueAtTime(.48,t),i.gain.exponentialRampToValueAtTime(.001,t+.19),e.connect(n),n.connect(i),i.connect(this.masterGain),e.start(t),e.stop(t+.21),this.playTone(340,.065,.24,"triangle")}playHit(){this.playTone(1680,.036,.2,"triangle"),this.playTone(2520,.024,.12,"sine")}playExplosion(){if(!this.ctx||!this.masterGain||!this.noiseBuffer||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.setValueAtTime(980,t),n.frequency.exponentialRampToValueAtTime(68,t+1.35);const i=this.ctx.createGain();i.gain.setValueAtTime(1.15,t),i.gain.exponentialRampToValueAtTime(.001,t+1.42),e.connect(n),n.connect(i),i.connect(this.masterGain),e.start(t),e.stop(t+1.45);const r=this.ctx.createOscillator(),a=this.ctx.createGain();r.type="sine",r.frequency.setValueAtTime(92,t),r.frequency.exponentialRampToValueAtTime(28,t+.55),a.gain.setValueAtTime(.62,t),a.gain.exponentialRampToValueAtTime(.001,t+.58),r.connect(a),a.connect(this.masterGain),r.start(t),r.stop(t+.6)}dispose(){this.ctx&&(this.ctx.close(),this.ctx=null,this.unlocked=!1)}}class _0{state="MERGE";phaseTimer=0;missileCooldown;gunCooldown;flareCooldown=0;breakSide=Math.random()<.5?-1:1;jinkSign=Math.random()<.5?-1:1;jinkFlipTimer=0;altitudeBias=(Math.random()-.5)*320;altitudeShiftTimer=5+Math.random()*8;scaling;toTarget=new R;tailPoint=new R;rightVec=new R;dirToTarget=new R;upVec=new R(0,1,0);outAim=new R(0,0,-1);tmpOffset=new R;constructor(t={agilityScale:1,accuracyScale:1,wave:1}){this.scaling=t,this.missileCooldown=Math.max(5.5,13-t.wave*.65)+Math.random()*8,this.gunCooldown=1+Math.random()*1.4}reset(){this.state="MERGE",this.phaseTimer=0,this.flareCooldown=0,this.missileCooldown=Math.max(5.5,13-this.scaling.wave*.65)+Math.random()*8,this.gunCooldown=1+Math.random()*1.4,this.breakSide=Math.random()<.5?-1:1}update(t,e,n,i){if(this.phaseTimer+=t,this.missileCooldown=Math.max(0,this.missileCooldown-t),this.gunCooldown=Math.max(0,this.gunCooldown-t),this.flareCooldown=Math.max(0,this.flareCooldown-t),this.altitudeShiftTimer-=t,this.altitudeShiftTimer<=0){this.altitudeShiftTimer=6+Math.random()*9;const _=Math.random();_<.44?this.altitudeBias=-260-Math.random()*160:_<.76?this.altitudeBias=(Math.random()-.5)*180:this.altitudeBias=220+Math.random()*260}const r=n[0];if(!r||!r.isAlive){this.state="MERGE";const _=this.phaseTimer*.25;return this.outAim.set(Math.cos(_),0,Math.sin(_)).normalize(),{aimDirection:this.outAim,throttle:.68,afterburner:!1,airbrake:!1,firePrimary:!1,fireMissile:!1,deployFlare:!1}}this.toTarget.copy(r.position).sub(e.position);const a=this.toTarget.length();this.dirToTarget.copy(this.toTarget).normalize();const o=e.forward.dot(this.dirToTarget),l=r.forward.dot(this.dirToTarget)<-.82;this.rightVec.crossVectors(e.forward,this.upVec),this.rightVec.lengthSq()<.001?this.rightVec.set(1,0,0):this.rightVec.normalize();let c=!1,h=.78,d=!1,u=!1,p=!1,g=!1;if(i!==null&&i<1500?this.state!=="EVADE_MISSILE"&&(this.state="EVADE_MISSILE",this.phaseTimer=0,this.jinkFlipTimer=0,this.jinkSign=Math.random()<.5?-1:1):this.state==="EVADE_MISSILE"&&this.phaseTimer>1.7&&(this.state="LAG_PURSUIT",this.phaseTimer=0),this.state!=="EVADE_MISSILE"&&(a<230?this.state!=="EXTEND"&&(this.state="EXTEND",this.phaseTimer=0,this.breakSide=Math.random()<.5?-1:1):this.state==="EXTEND"&&(this.phaseTimer>2.8||a>860)?(this.state="LAG_PURSUIT",this.phaseTimer=0):a<560&&l&&this.state!=="SCISSORS"&&this.state!=="EXTEND"?(this.state="SCISSORS",this.phaseTimer=0,this.jinkFlipTimer=0):this.state==="SCISSORS"&&(this.phaseTimer>3.6||a>780)?(this.state=a<420?"EXTEND":"LAG_PURSUIT",this.phaseTimer=0):this.state==="MERGE"&&a<1180?(this.state="LAG_PURSUIT",this.phaseTimer=0):this.state==="LAG_PURSUIT"&&a>2350&&(this.state="MERGE",this.phaseTimer=0)),this.state==="EVADE_MISSILE")this.jinkFlipTimer+=t,this.jinkFlipTimer>.85&&(this.jinkFlipTimer=0,this.jinkSign=-this.jinkSign),this.outAim.copy(this.rightVec).multiplyScalar(this.jinkSign*1.18).addScaledVector(this.dirToTarget,-.32).add(this.tmpOffset.set(0,this.jinkSign*.34,0)).normalize(),h=1,d=!0,i!==null&&i<920&&this.flareCooldown<=0&&(c=!0,this.flareCooldown=3.6);else if(this.state==="SCISSORS")this.jinkFlipTimer+=t,this.jinkFlipTimer>1.1&&(this.jinkFlipTimer=0,this.jinkSign=-this.jinkSign),this.outAim.copy(this.dirToTarget).multiplyScalar(.55).addScaledVector(this.rightVec,this.jinkSign*.95).add(this.tmpOffset.set(0,Math.sin(this.phaseTimer*2.2)*.32,0)).normalize(),h=.62,u=a<440;else if(this.state==="MERGE"){const _=Math.min(a/540,.75);this.outAim.copy(r.position).addScaledVector(r.velocity,_*.45),this.outAim.y+=this.altitudeBias*Math.min(1,Math.max(0,(a-500)/1e3)),this.outAim.sub(e.position).normalize(),h=.95,d=a>1280}else if(this.state==="EXTEND")this.outAim.copy(this.dirToTarget).negate().addScaledVector(this.rightVec,this.breakSide*.85).add(this.tmpOffset.set(0,.22,0)).normalize(),h=.98,d=!0;else{const _=Math.min(260,Math.max(85,a*.28));if(a>560&&e.forward.dot(r.forward)<.72)this.tailPoint.copy(r.position).addScaledVector(r.forward,-_),this.tailPoint.y+=this.altitudeBias*.45,this.outAim.copy(this.tailPoint).sub(e.position).normalize();else{const x=Math.min(a/700,.85)*(.64+.26*this.scaling.accuracyScale);this.outAim.copy(r.position).addScaledVector(r.velocity,x).sub(e.position).normalize()}h=a>1050?.92:.74,d=a>1520;const f=Math.max(.88,.95-(this.scaling.accuracyScale-1)*.04),E=1020+Math.min(320,(this.scaling.wave-1)*40);a<E&&a>210&&o>f&&this.gunCooldown<=0&&(p=!0,this.gunCooldown=Math.max(.14,.26-(this.scaling.wave-1)*.016)+Math.random()*.14);const y=Math.max(.82,.9-(this.scaling.accuracyScale-1)*.03);a<1780&&a>480&&o>y&&this.missileCooldown<=0&&(g=!0,this.missileCooldown=Math.max(6.5,13.5-this.scaling.wave*.65)+Math.random()*8)}return e.position.y<110?(this.outAim.y=Math.max(this.outAim.y,.42),this.outAim.normalize()):e.position.y>2200&&(this.outAim.y=Math.min(this.outAim.y,-.35),this.outAim.normalize()),{aimDirection:this.outAim,throttle:h,afterburner:d,airbrake:u,firePrimary:p,fireMissile:g,deployFlare:c}}}function $n(s,t,e,n){const i=(s%e+e)%e,r=(t%e+e)%e;let a=Math.imul(i,374761393)+Math.imul(r,668265263)+Math.imul(n,1442695041);return a=(a^a>>>13)>>>0,a=Math.imul(a,1274126177)>>>0,((a^a>>>16)>>>0)/4294967296}function qs(s,t,e,n){const i=s*e,r=t*e,a=Math.floor(i),o=Math.floor(r),l=i-a,c=r-o,h=l*l*(3-2*l),d=c*c*(3-2*c),u=$n(a,o,e,n),p=$n(a+1,o,e,n),g=$n(a,o+1,e,n),_=$n(a+1,o+1,e,n);return(u*(1-h)+p*h)*(1-d)+(g*(1-h)+_*h)*d}function Si(s,t,e,n,i){let r=0,a=.5,o=0,l=e;for(let c=0;c<n;c++)r+=qs(s,t,l,i+c*31)*a,o+=a,a*=.5,l*=2;return r/o}function Jn(s,t,e=4){const n=new Yh(s);return n.wrapS=es,n.wrapT=es,n.anisotropy=e,n.generateMipmaps=!0,n.minFilter=Dn,n.magFilter=Ve,t&&(n.colorSpace=Ie),n.needsUpdate=!0,n}function rc(s,t,e){const n=document.createElement("canvas");n.width=t,n.height=t;const i=n.getContext("2d"),r=i.createImageData(t,t),a=r.data;for(let o=0;o<t;o++){const l=(o-1+t)%t,c=(o+1)%t;for(let h=0;h<t;h++){const d=(h-1+t)%t,u=(h+1)%t,p=s[o*t+d],g=s[o*t+u],_=s[l*t+h],m=s[c*t+h];let f=(p-g)*e,E=(_-m)*e;const y=1,x=1/Math.hypot(f,E,y);f*=x,E*=x;const L=y*x,C=(o*t+h)*4;a[C]=Math.round((f*.5+.5)*255),a[C+1]=Math.round((E*.5+.5)*255),a[C+2]=Math.round((L*.5+.5)*255),a[C+3]=255}}return i.putImageData(r,0,0),Jn(n,!1)}function x0(s=256){const t=document.createElement("canvas");t.width=s,t.height=s;const e=t.getContext("2d"),n=e.createImageData(s,s),i=document.createElement("canvas");i.width=s,i.height=s;const r=i.getContext("2d"),a=r.createImageData(s,s),o=document.createElement("canvas");o.width=s,o.height=s;const l=o.getContext("2d"),c=l.createImageData(s,s),h=new Float32Array(s*s),d=document.createElement("canvas");d.width=s,d.height=s;const u=d.getContext("2d"),p=u.createImageData(s,s);for(let y=0;y<s;y++){const x=y/s;for(let L=0;L<s;L++){const C=L/s,A=(y*s+L)*4,D=Si(C*1,x*2,6,3,101),S=qs(C,x,48,203),v=$n(L,y,s,307)>.992?.14:0,P=.86+D*.1+S*.04;n.data[A]=Math.min(255,Math.round((P*.94+v)*255)),n.data[A+1]=Math.min(255,Math.round((P*.97+v)*255)),n.data[A+2]=Math.min(255,Math.round((P*1.02+v)*255)),n.data[A+3]=255;const I=Math.max(20,Math.min(255,Math.round((.68+D*.24-v*3.5)*255)));a.data[A]=I,a.data[A+1]=I,a.data[A+2]=I,a.data[A+3]=255;const U=Si(C,x,6,3,409)*.28,V=.5+.5*Math.sin((x*8+U*12)*Math.PI*2),X=Si(C,x,8,4,521),G=1-Math.abs(qs(C,x,14,613)*2-1),$=V*.34+X*.46+G*G*.2;h[y*s+L]=$;const k=.46+$*.48;c.data[A]=Math.min(255,Math.round(k*.95*255)),c.data[A+1]=Math.min(255,Math.round(k*.98*255)),c.data[A+2]=Math.min(255,Math.round(k*1.04*255)),c.data[A+3]=255;const at=Si(C,x,6,3,733),ct=qs(C,x,32,857),gt=at*.65+ct*.35;p.data[A]=Math.round((.28+gt*.22)*255),p.data[A+1]=Math.round((.36+gt*.28)*255),p.data[A+2]=Math.round((.25+gt*.16)*255),p.data[A+3]=255}}e.putImageData(n,0,0),r.putImageData(a,0,0),l.putImageData(c,0,0),u.putImageData(p,0,0);const g=Jn(t,!0),_=Jn(i,!1),m=Jn(o,!0),f=rc(h,s,4.8),E=Jn(d,!0);return{snowMap:g,snowRoughnessMap:_,rockMap:m,rockNormalMap:f,forestMap:E,dispose:()=>{g.dispose(),_.dispose(),m.dispose(),f.dispose(),E.dispose()}}}function M0(s=256){const t=new Float32Array(s*s);for(let n=0;n<s;n++){const i=n/s;for(let r=0;r<s;r++){const a=r/s,o=Si(a,i,5,3,911),l=Si(a*2+.3,i*1-.2,6,3,977);t[n*s+r]=o*.58+l*.42}}const e=rc(t,s,2.4);return e.repeat.set(36,36),e}let Ki=null;function y0(s=256){if(Ki)return Ki;const t=document.createElement("canvas");t.width=s,t.height=s;const e=t.getContext("2d"),n=document.createElement("canvas");n.width=s,n.height=s;const i=n.getContext("2d"),r=e.createImageData(s,s),a=i.createImageData(s,s);for(let h=0;h<s;h++){const d=($n(0,h,s,1201)-.5)*14;for(let u=0;u<s;u++){const p=($n(u,h,s,1303)-.5)*8,g=Math.max(0,Math.min(255,Math.round(138+d+p))),_=Math.max(0,Math.min(255,Math.round(88+d*.8+p))),m=(h*s+u)*4;r.data[m]=g,r.data[m+1]=g,r.data[m+2]=g,r.data[m+3]=255,a.data[m]=_,a.data[m+1]=_,a.data[m+2]=_,a.data[m+3]=255}}e.putImageData(r,0,0),i.putImageData(a,0,0),e.strokeStyle="rgba(42, 48, 56, 0.42)",e.lineWidth=1.5,i.strokeStyle="rgba(175, 175, 175, 0.45)",i.lineWidth=1.5;const o=[0,64,128,192];for(const h of o)e.beginPath(),e.moveTo(h,0),e.lineTo(h,s),e.stroke(),e.beginPath(),e.moveTo(0,h),e.lineTo(s,h),e.stroke(),i.beginPath(),i.moveTo(h,0),i.lineTo(h,s),i.stroke(),i.beginPath(),i.moveTo(0,h),i.lineTo(s,h),i.stroke();e.beginPath(),e.moveTo(0,64),e.lineTo(128,192),e.lineTo(256,128),e.stroke();const l=Jn(t,!1),c=Jn(n,!1);return l.repeat.set(2,2),c.repeat.set(2,2),Ki={bumpMap:l,roughnessMap:c,dispose:()=>{l.dispose(),c.dispose(),Ki=null}},Ki}const wn=0,an=2400,dl=36,Ns=2,fl=125;function xn(s,t){let e=Math.imul(s,374761393)+Math.imul(t,668265263);return e=(e^e>>>13)>>>0,e=Math.imul(e,1274126177)>>>0,((e^e>>>16)>>>0)/4294967296}function pl(s){return s*s*(3-2*s)}function nn(s,t,e){return s+(t-s)*e}function Ti(s,t){const e=Math.floor(s),n=Math.floor(t),i=pl(s-e),r=pl(t-n),a=xn(e,n),o=xn(e+1,n),l=xn(e,n+1),c=xn(e+1,n+1);return nn(nn(a,o,i),nn(l,c,i),r)}function Ys(s,t,e=4){let n=0,i=.5,r=1,a=0;for(let o=0;o<e;o++)n+=i*Ti(s*r,t*r),a+=i,i*=.5,r*=2.04;return n/a}function ml(s,t,e=5){let n=0,i=.54,r=1,a=1,o=0;for(let l=0;l<e;l++){let c=1-Math.abs(Ti(s*r,t*r)*2-1);c*=c,c*=a,a=Math.max(0,Math.min(1,c*1.85)),n+=c*i,o+=i,r*=2.12,i*=.48}return o>0?n/o:0}function pe(s,t,e){const n=Math.max(0,Math.min(1,(e-s)/(t-s)));return n*n*(3-2*n)}function S0(s,t){const n=Math.floor((s+3800)/7600),i=Math.floor((t+7600*.5)/7600);let r=1;if(n===0&&i===0||xn(n*17+3,i*31+7)>.28){const o=n===0&&i===0?0:(xn(n,i)-.5)*2100,l=n===0&&i===0?0:(xn(n+19,i-13)-.5)*2100,c=n*7600+o,h=i*7600+l,d=n===0&&i===0?.88:.78+xn(n+5,i+9)*.35,u=n===0&&i===0?.66:.66+xn(n-8,i+4)*.35,p=Math.hypot((s-c)*d,(t-h)*u);r=pe(820,2020,p)}return r}function Pe(s,t){const e=Ys(s*18e-5+3.1,t*18e-5-1.7,2)-.5,n=Ys(s*18e-5-5.4,t*18e-5+2.3,2)-.5,i=Ti((s+e*920)*38e-5+8.3,(t+n*920)*38e-5+1.1)-.5,r=Ti((s+e*920)*38e-5-2.9,(t+n*920)*38e-5-4.7)-.5,a=s+e*780+i*280,o=t+n*780+r*280,l=S0(a,o),c=Math.sin(t*68e-5+.4)*640+Math.cos(t*24e-5)*420,h=Math.abs(((s-c+3600)%7200+7200)%7200-3600),d=pe(180,880,h),u=Math.cos(s*56e-5-.8)*620+Math.sin(s*22e-5)*380,p=Math.abs(((t-u+3600)%7200+7200)%7200-3600),g=pe(220,1020,p),_=Math.min(l,.24+.76*Math.min(d,g)),m=Ys(a*16e-5+11.4,o*16e-5-7.2,4),f=ml(a*36e-5-4.8,o*36e-5+9.1,5),E=ml(a*78e-5+2.1,o*78e-5-6.3,3),y=(Ti(s*.0024,t*.0024)-.5)*26,L=m*300+Math.pow(f,1.08)*1020+E*210*(.35+m*.65)+y,C=-62*(1-pe(0,.42,l));let A=nn(C,L,pe(0,.92,_));return l<.75&&A>-6&&A<34&&(A=nn(A,Math.max(A,4.5),.32*(1-pe(.15,.75,l)))),A}function w0(s){let t=0;const e=s.map(l=>{const c=l.geo.index?l.geo.toNonIndexed():l.geo;return c.attributes.normal||c.computeVertexNormals(),t+=c.attributes.position.count,{g:c,color:l.color}}),n=new Float32Array(t*3),i=new Float32Array(t*3),r=new Float32Array(t*3);let a=0;for(const{g:l,color:c}of e){const h=l.attributes.position.array,d=l.attributes.normal.array,u=l.attributes.position.count;n.set(h,a*3),i.set(d,a*3);for(let p=0;p<u;p++){const g=(a+p)*3,_=h[p*3+1],m=.84+Math.min(.28,Math.max(0,_/36*.28));r[g]=Math.min(1,c.r*m),r[g+1]=Math.min(1,c.g*m),r[g+2]=Math.min(1,c.b*m)}a+=u,l.dispose()}const o=new ve;return o.setAttribute("position",new ue(n,3)),o.setAttribute("normal",new ue(i,3)),o.setAttribute("color",new ue(r,3)),o}function E0(){const s=new Nn(1.05,1.75,10,5,1);s.translate(0,4.5,0);const t=new Ue(9.4,16,6,1);t.translate(0,14,0);const e=new Ue(7.2,14.5,6,1);e.rotateY(.52),e.translate(0,22,0);const n=new Ue(4.7,13,6,1);return n.rotateY(1.05),n.translate(0,29.8,0),w0([{geo:s,color:new Lt("#3f2d21")},{geo:t,color:new Lt("#b6ccb8")},{geo:e,color:new Lt("#cde0ce")},{geo:n,color:new Lt("#e2f0e3")}])}class b0{group=new Ke;chunks=new Map;terrainMat;textures;pineGeo;pineMat;colBed=new Lt("#1d3038");colShore=new Lt("#736552");colMeadow=new Lt("#4a6646");colForest=new Lt("#214231");colRock=new Lt("#545d69");colRockDark=new Lt("#38404b");colSnow=new Lt("#f1f7fd");colSnowTint=new Lt("#cde0f4");treePalette=["#1d422d","#244d35","#2a563b","#193827","#305c40"];tmpCol=new Lt;tmpTreeCol=new Lt;tmpDummy=new he;timberlineTint=new Lt("#7a948f");centerCx=Number.NaN;centerCz=Number.NaN;constructor(){this.textures=x0(256),this.terrainMat=new en({vertexColors:!0,roughness:.88,metalness:.03,flatShading:!1}),this.terrainMat.onBeforeCompile=t=>{t.uniforms.uSnowMap={value:this.textures.snowMap},t.uniforms.uSnowRough={value:this.textures.snowRoughnessMap},t.uniforms.uRockMap={value:this.textures.rockMap},t.uniforms.uRockNormal={value:this.textures.rockNormalMap},t.uniforms.uForestMap={value:this.textures.forestMap},t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
          }`)},this.pineGeo=E0(),this.pineMat=new en({vertexColors:!0,roughness:.92,metalness:0,flatShading:!0}),this.update(0,0)}chunkKey(t,e){return`${t},${e}`}populateChunk(t,e,n){t.cx=e,t.cz=n;const i=e*an,r=n*an;t.group.position.set(i,0,r);const a=t.mesh.geometry,o=a.attributes.position;let l=a.attributes.normal;l||(l=new ue(new Float32Array(o.count*3),3),a.setAttribute("normal",l));const c=l.array;let h=a.attributes.color;h||(h=new ue(new Float32Array(o.count*3),3),a.setAttribute("color",h));const d=h.array,u=this.tmpCol,p=24,g=1/(2*p);for(let L=0;L<o.count;L++){const C=o.getX(L),A=o.getZ(L),D=i+C,S=r+A,v=Pe(D,S);o.setY(L,v);const P=Pe(D-p,S),I=Pe(D+p,S),U=Pe(D,S-p),V=Pe(D,S+p),X=(P-I)*g,G=(U-V)*g,$=Math.hypot(X,1,G),k=X/$,at=1/$,ct=G/$;c[L*3]=k,c[L*3+1]=at,c[L*3+2]=ct;const gt=1-Math.max(0,Math.min(1,at)),Dt=(Ti(D*.0042+2.7,S*.0042-1.9)-.5)*.14;if(v<-3)u.copy(this.colBed);else if(v<24){const Nt=pe(-3,24,v);u.copy(this.colShore).lerp(this.colMeadow,Nt*.65)}else if(v<275){const Nt=pe(24,115,v);u.copy(this.colMeadow).lerp(this.colForest,Nt)}else{const Nt=pe(310+Dt*120,520+Dt*120,v),K=nn(this.colSnowTint.r,this.colSnow.r,pe(450,800,v)),st=nn(this.colSnowTint.g,this.colSnow.g,pe(450,800,v)),yt=nn(this.colSnowTint.b,this.colSnow.b,pe(450,800,v));u.copy(this.colForest).lerp(this.colRock,pe(250,390,v)),u.r=nn(u.r,K,Nt),u.g=nn(u.g,st,Nt),u.b=nn(u.b,yt,Nt)}if(v>=16){const Nt=pe(.18,.38,gt),K=gt>.36?this.colRockDark:this.colRock;u.lerp(K,Nt*(v>540?.58:.94)),v>580&&gt<.36&&u.lerp(this.colSnow,pe(580,780,v)*.78)}d[L*3]=Math.max(0,Math.min(1,u.r+Dt*.06)),d[L*3+1]=Math.max(0,Math.min(1,u.g+Dt*.06)),d[L*3+2]=Math.max(0,Math.min(1,u.b+Dt*.05))}o.needsUpdate=!0,l.needsUpdate=!0,h.needsUpdate=!0;const _=this.tmpDummy,m=this.tmpTreeCol;let f=(e*73856093^n*19349663^8819)>>>0;const E=()=>(f=f*1664525+1013904223>>>0,f/4294967296);let y=0;const x=16;for(let L=0;L<1150&&y<fl;L++){const C=(E()-.5)*(an-40),A=(E()-.5)*(an-40),D=i+C,S=r+A,v=Pe(D,S);if(v<20||v>365)continue;const P=Pe(D+x,S),I=Pe(D,S+x),U=Math.hypot((P-v)/x,(I-v)/x);if(U>.6)continue;const V=Ys(D*.0014+4.2,S*.0014-3.7,2),X=pe(20,58,v),G=1-pe(255,365,v),$=1-pe(.32,.6,U),k=pe(.28,.72,V)*X*G*$;if(E()>k)continue;const at=.72+E()*.98,ct=.72+E()*.64;_.position.set(C,v-2.4,A),_.rotation.set(0,E()*Math.PI*2,0),_.scale.set(ct,at,ct),_.updateMatrix(),t.forest.setMatrixAt(y,_.matrix),m.set(this.treePalette[Math.floor(E()*this.treePalette.length)]),v>260&&m.lerp(this.timberlineTint,pe(260,355,v)*.34),t.forest.setColorAt(y,m),y++}t.forest.count=y,t.forest.instanceMatrix.needsUpdate=!0,t.forest.instanceColor&&(t.forest.instanceColor.needsUpdate=!0),t.mesh.geometry.computeBoundingSphere()}createChunk(){const t=new hn(an,an,dl,dl);t.rotateX(-Math.PI/2);const e=new Tt(t,this.terrainMat);e.receiveShadow=!1,e.castShadow=!1;const n=new Wh(this.pineGeo,this.pineMat,fl);n.frustumCulled=!1;const i=new Ke;return i.add(e),i.add(n),this.group.add(i),{cx:0,cz:0,group:i,mesh:e,forest:n}}update(t,e){const n=Math.floor((t+an*.5)/an),i=Math.floor((e+an*.5)/an);if(n===this.centerCx&&i===this.centerCz)return;this.centerCx=n,this.centerCz=i;const r=new Set,a=[];for(let l=-Ns;l<=Ns;l++)for(let c=-Ns;c<=Ns;c++){const h=n+c,d=i+l,u=this.chunkKey(h,d);r.add(u),this.chunks.has(u)||a.push({cx:h,cz:d,key:u})}const o=[];for(const[l,c]of this.chunks.entries())r.has(l)||(o.push(c),this.chunks.delete(l));for(const l of a){const c=o.pop()??this.createChunk();this.populateChunk(c,l.cx,l.cz),this.chunks.set(l.key,c)}}}class js{mesh;maxPoints;points=[];rights=[];positions;alphas;geometry;material;baseWidth;head=0;count=0;timer=0;sampleInterval=.018;intensity=0;constructor(t=64,e=.16,n="#eef7ff"){this.maxPoints=t,this.baseWidth=e;for(let a=0;a<t;a++)this.points.push(new R),this.rights.push(new R(1,0,0));const i=t*2;this.positions=new Float32Array(i*3),this.alphas=new Float32Array(i);const r=[];for(let a=0;a<t-1;a++){const o=a*2,l=o+1,c=o+2,h=o+3;r.push(o,l,c,l,h,c)}this.geometry=new ve,this.geometry.setAttribute("position",new ue(this.positions,3)),this.geometry.setAttribute("aAlpha",new ue(this.alphas,1)),this.geometry.setIndex(r),this.geometry.setDrawRange(0,0),this.material=new Fe({transparent:!0,depthWrite:!1,side:be,uniforms:{uColor:{value:new Lt(n)},uOpacity:{value:.65}},vertexShader:`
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
      `}),this.mesh=new Tt(this.geometry,this.material),this.mesh.frustumCulled=!1}reset(){this.head=0,this.count=0,this.timer=0,this.geometry.setDrawRange(0,0)}update(t,e,n,i){if(this.intensity+=(i-this.intensity)*Math.min(1,t*8),this.material.uniforms.uOpacity.value=Math.max(0,Math.min(.82,this.intensity)),this.timer+=t,this.timer>=this.sampleInterval?(this.timer=0,this.head=(this.head+1)%this.maxPoints,this.points[this.head].copy(e),this.rights[this.head].copy(n).normalize(),this.count<this.maxPoints&&this.count++):this.count>0&&(this.points[this.head].copy(e),this.rights[this.head].copy(n).normalize()),this.count<2){this.geometry.setDrawRange(0,0);return}for(let r=0;r<this.count;r++){const a=(this.head-r+this.maxPoints)%this.maxPoints,o=this.points[a],l=this.rights[a],c=1-r/(this.count-1),h=this.baseWidth*(.35+(1-c)*1.45),d=r*6;this.positions[d]=o.x-l.x*h,this.positions[d+1]=o.y-l.y*h,this.positions[d+2]=o.z-l.z*h,this.positions[d+3]=o.x+l.x*h,this.positions[d+4]=o.y+l.y*h,this.positions[d+5]=o.z+l.z*h;const u=Math.pow(c,1.35);this.alphas[r*2]=u,this.alphas[r*2+1]=u}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aAlpha.needsUpdate=!0,this.geometry.setDrawRange(0,(this.count-1)*6)}}const Qs={f22:{id:"f22",name:"F-22 Raptor",role:"Air Dominance",tagline:"Balanced stealth, twin canted tails, high agility & speed",minSpeedKmh:300,maxMilSpeedKmh:1680,maxAbSpeedKmh:2420,accelMultiplier:1,abAccelMultiplier:1.15,pitchRate:1.72,rollRate:2.75,yawRate:1.25,lockRange:2100,lockTime:1.45,lockConeDeg:18,armorMultiplier:.9,primaryColor:"#6f7c8a",accentColor:"#9fb0c2",trimColor:"#363f4a",stripeColor:"#e85d2a",stats:{speed:88,agility:88,lock:80,armor:86}},f35:{id:"f35",name:"F-35 Lightning II",role:"Sensor Strike",tagline:"Single engine, longest missile lock range & fastest lock",minSpeedKmh:280,maxMilSpeedKmh:1520,maxAbSpeedKmh:2180,accelMultiplier:.94,abAccelMultiplier:1.05,pitchRate:1.56,rollRate:2.55,yawRate:1.18,lockRange:2950,lockTime:.95,lockConeDeg:24,armorMultiplier:.82,primaryColor:"#586470",accentColor:"#7c8b99",trimColor:"#2c343d",stripeColor:"#38bdf8",stats:{speed:74,agility:76,lock:100,armor:96}},su57:{id:"su57",name:"Su-57 Felon",role:"Supermaneuverable",tagline:"Blended wing-body, wide-set twin engines, highest turn rate",minSpeedKmh:270,maxMilSpeedKmh:1640,maxAbSpeedKmh:2380,accelMultiplier:1.02,abAccelMultiplier:1.14,pitchRate:2.15,rollRate:3.15,yawRate:1.52,lockRange:2050,lockTime:1.55,lockConeDeg:19,armorMultiplier:.96,primaryColor:"#4f6478",accentColor:"#7f9bb3",trimColor:"#26323d",stripeColor:"#f59e0b",stats:{speed:84,agility:100,lock:76,armor:80}},j20:{id:"j20",name:"J-20 Mighty Dragon",role:"Interceptor",tagline:"Canard-delta silhouette, highest top speed & AB acceleration",minSpeedKmh:320,maxMilSpeedKmh:1820,maxAbSpeedKmh:2680,accelMultiplier:1.18,abAccelMultiplier:1.42,pitchRate:1.62,rollRate:2.6,yawRate:1.2,lockRange:2250,lockTime:1.38,lockConeDeg:18,armorMultiplier:1,primaryColor:"#464d56",accentColor:"#6d7785",trimColor:"#23282e",stripeColor:"#ef4444",stats:{speed:100,agility:80,lock:84,armor:76}}},T0=["f22","f35","su57","j20"];function Os(s,t,e,n,i,r,a=3.6){const o=new Nn(i*.9,i*1.08,1.15,10);o.rotateX(Math.PI/2);const l=new Tt(o,r);l.position.set(t,e,n),s.add(l);const c=new Nn(i*.72,i*.72,.12,10);c.rotateX(Math.PI/2);const h=new ge({color:"#ff9d3b",transparent:!0,opacity:.85}),d=new Tt(c,h);d.position.set(t,e,n+.52),s.add(d);const u=new Ue(i*.76,a,10,1,!0);u.rotateX(Math.PI/2),u.translate(0,0,a*.5);const p=new ge({color:"#ff7b24",transparent:!0,opacity:.72,blending:Ge,depthWrite:!1,side:be}),g=new Tt(u,p);g.position.set(t,e,n+.54),s.add(g);const _=new Ue(i*.44,a*.62,8,1,!0);_.rotateX(Math.PI/2),_.translate(0,0,a*.31);const m=new ge({color:"#fff1b8",transparent:!0,opacity:.92,blending:Ge,depthWrite:!1,side:be}),f=new Tt(_,m);f.position.set(t,e,n+.54),s.add(f);const E=new Ql("#ff8f3a",0,18,2);return E.position.set(t,e,n+1.15),s.add(E),{outer:g,inner:f,ring:d,light:E}}function Pn(s,t,e,n,i,r){const a=new nr(s,{depth:e,bevelEnabled:!0,bevelThickness:.035,bevelSize:.035,bevelSegments:1});a.rotateX(Math.PI/2);const o=new Tt(a,t);return o.position.set(n,i,r),o}function Bs(s,t,e,n,i,r,a,o,l,c,h){const d=new nr(n,{depth:.14,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:1});d.rotateY(-Math.PI/2);const u=new Tt(d,t);u.position.set(i,r,a),u.rotation.z=o,s.add(u);const p=new te(.18,.28,h),g=new Tt(p,e);g.position.set(i-Math.sin(o)*l,r+Math.cos(o)*l,a+c),g.rotation.z=o,s.add(g)}function Ra(s="f22",t){const e=Qs[s],n=new Ke,i=new Ke;n.add(i);const r=y0(256),a=new en({color:t?.primaryColor??e.primaryColor,metalness:.62,roughness:.32,bumpMap:r.bumpMap,bumpScale:.035,roughnessMap:r.roughnessMap,flatShading:!0}),o=new en({color:t?.accentColor??e.accentColor,metalness:.66,roughness:.28,bumpMap:r.bumpMap,bumpScale:.03,roughnessMap:r.roughnessMap,flatShading:!0}),l=new en({color:t?.trimColor??e.trimColor,metalness:.68,roughness:.4,bumpMap:r.bumpMap,bumpScale:.025,roughnessMap:r.roughnessMap,flatShading:!0}),c=new en({color:t?.stripeColor??e.stripeColor,metalness:.28,roughness:.36,flatShading:!0}),h=new en({color:"#1f2328",metalness:.88,roughness:.3,flatShading:!0}),d=new Tu({color:"#1b2b3a",metalness:.42,roughness:.08,reflectivity:.95,clearcoat:1,clearcoatRoughness:.06,transparent:!0,opacity:.86}),u=[];let p=6.6,g=2.6,_=-4.2,m=.8;const f=(mt,dt,bt,W,Q)=>{const T=new Ui(.68,12,8);T.scale(mt,dt,bt);const q=new Tt(T,d);q.position.set(0,W,Q),i.add(q);const j=new Tt(new te(mt*1.68,.14,bt*1.25),l);j.position.set(0,W-.12,Q+.1),i.add(j)};if(s==="f22"){const mt=new te(2.35,.95,9.6),dt=mt.attributes.position;for(let q=0;q<dt.count;q++)dt.getZ(q)<0&&dt.setX(q,dt.getX(q)*.62);mt.computeVertexNormals();const bt=new Tt(mt,a);bt.position.set(0,0,.3),i.add(bt);const W=new Tt(new te(1.05,.5,5.2),o);W.position.set(0,.56,1.5),i.add(W);const Q=new Ue(.76,4.4,6);Q.rotateX(-Math.PI/2),Q.scale(1.1,.62,1);const T=new Tt(Q,l);T.position.set(0,-.04,-6.55),i.add(T),f(.84,.72,2.85,.56,-2.15);for(const q of[-1,1]){const j=new Tt(new te(.86,.78,5.2),a);j.position.set(q*1.18,-.14,-.25),i.add(j);const ot=new Tt(new te(.68,.62,.12),h);ot.position.set(q*1.15,-.14,-2.86),i.add(ot);const nt=new ke;nt.moveTo(0,-2.8),nt.lineTo(q*5.65,1.35),nt.lineTo(q*5.65,2.35),nt.lineTo(q*1.35,3.1),nt.lineTo(0,2.55),nt.closePath(),i.add(Pn(nt,a,.16,q*.92,.06,-.15));const ut=new Tt(new te(.45,.19,2.5),c);ut.position.set(q*3.1,.06,.72),ut.rotation.y=q*-.58,i.add(ut);const it=new ke;it.moveTo(0,-.45),it.lineTo(q*2.55,1.15),it.lineTo(q*2.35,1.95),it.lineTo(0,1.45),it.closePath(),i.add(Pn(it,o,.11,q*.98,0,3.6));const b=new ke;b.moveTo(0,0),b.lineTo(1.75,0),b.lineTo(2.45,2.05),b.lineTo(1.35,2.05),b.closePath(),Bs(i,a,c,b,q*1.18,.25,2.35,q*-.42,1.95,1.85,1.05),u.push(Os(i,q*.68,.02,5.25,.52,h,3.6))}p=6.6,g=2.6}else if(s==="f35"){const mt=new te(2.75,1.18,9.1),dt=mt.attributes.position;for(let q=0;q<dt.count;q++)dt.getZ(q)<0?dt.setX(q,dt.getX(q)*.68):dt.setX(q,dt.getX(q)*.85);mt.computeVertexNormals();const bt=new Tt(mt,a);bt.position.set(0,.04,.25),i.add(bt);const W=new Tt(new te(1.55,.62,5.8),o);W.position.set(0,.66,1.1),i.add(W);const Q=new Ue(.84,3.9,6);Q.rotateX(-Math.PI/2),Q.scale(1.18,.72,1);const T=new Tt(Q,l);T.position.set(0,-.02,-6.1),i.add(T),f(.88,.78,2.55,.68,-2.05);for(const q of[-1,1]){const j=new Tt(new te(.95,.88,4.4),l);j.position.set(q*1.28,-.1,-.8),i.add(j);const ot=new ke;ot.moveTo(0,-2.1),ot.lineTo(q*4.85,.2),ot.lineTo(q*4.85,1.6),ot.lineTo(q*.1,2.65),ot.closePath(),i.add(Pn(ot,a,.2,q*1.08,.1,-.25));const nt=new Tt(new te(.55,.22,2.3),c);nt.position.set(q*3.1,.11,.4),nt.rotation.y=q*-.45,i.add(nt);const ut=new ke;ut.moveTo(0,-.35),ut.lineTo(q*2.3,.75),ut.lineTo(q*2.15,1.65),ut.lineTo(0,1.25),ut.closePath(),i.add(Pn(ut,o,.12,q*.9,.05,3.2));const it=new ke;it.moveTo(0,0),it.lineTo(1.65,0),it.lineTo(2.25,1.95),it.lineTo(1.2,1.95),it.closePath(),Bs(i,a,c,it,q*.98,.35,2.3,q*-.38,1.85,1.65,1)}u.push(Os(i,0,.04,5.05,.88,h,4.1)),p=5.95,g=1.6}else if(s==="su57"){const mt=new Tt(new te(3.4,.72,9.8),a);mt.position.set(0,0,.2),i.add(mt);for(const W of[-1,1]){const Q=new Tt(new te(1.12,.84,7.6),o);Q.position.set(W*1.15,-.05,1.25),i.add(Q);const T=new Tt(new te(.96,.68,3.2),l);T.position.set(W*1.15,-.22,-1.6),i.add(T)}const dt=new Ue(.74,4.9,6);dt.rotateX(-Math.PI/2),dt.scale(1.22,.56,1);const bt=new Tt(dt,l);bt.position.set(0,-.02,-6.9),i.add(bt),f(.78,.68,3.1,.54,-2.35);for(const W of[-1,1]){const Q=new ke;Q.moveTo(0,-3.9),Q.lineTo(W*5.95,1),Q.lineTo(W*5.95,2.25),Q.lineTo(W*.2,3.35),Q.closePath(),i.add(Pn(Q,a,.14,W*1.35,.04,-.15));const T=new Tt(new te(.42,.17,3.2),c);T.position.set(W*3.85,.05,.72),T.rotation.y=W*-.62,i.add(T);const q=new ke;q.moveTo(0,-.5),q.lineTo(W*2.85,1),q.lineTo(W*2.6,1.85),q.lineTo(0,1.35),q.closePath(),i.add(Pn(q,o,.1,W*1.48,-.02,3.85));const j=new ke;j.moveTo(0,0),j.lineTo(1.55,0),j.lineTo(2.1,1.75),j.lineTo(1.05,1.75),j.closePath(),Bs(i,a,c,j,W*1.72,.22,2.95,W*-.48,1.65,1.45,.95),u.push(Os(i,W*1.15,-.02,5.45,.56,h,3.9))}p=7.3,g=2.4}else{const mt=new te(2.15,.92,11.2),dt=mt.attributes.position;for(let q=0;q<dt.count;q++)dt.getZ(q)<-1&&dt.setX(q,dt.getX(q)*.58);mt.computeVertexNormals();const bt=new Tt(mt,a);bt.position.set(0,0,-.2),i.add(bt);const W=new Tt(new te(.98,.48,6.2),o);W.position.set(0,.55,1),i.add(W);const Q=new Ue(.7,4.9,6);Q.rotateX(-Math.PI/2),Q.scale(1.02,.6,1);const T=new Tt(Q,l);T.position.set(0,-.03,-8),i.add(T),f(.78,.72,2.8,.58,-3.15);for(const q of[-1,1]){const j=new Tt(new te(.84,.74,4.8),l);j.position.set(q*1.12,-.1,-1.2),i.add(j);const ot=new ke;ot.moveTo(0,-.5),ot.lineTo(q*2.15,.55),ot.lineTo(q*1.95,1.25),ot.lineTo(0,1.1),ot.closePath();const nt=Pn(ot,o,.1,q*.92,.14,-3.3);nt.rotation.x=.06,i.add(nt);const ut=new ke;ut.moveTo(0,-3.2),ut.lineTo(q*5.35,2.35),ut.lineTo(q*5.35,3),ut.lineTo(0,3.2),ut.closePath(),i.add(Pn(ut,a,.15,q*.94,.02,1.1));const it=new Tt(new te(.42,.18,2.9),c);it.position.set(q*2.9,.04,1.65),it.rotation.y=q*-.78,i.add(it);const b=new ke;b.moveTo(0,0),b.lineTo(1.85,0),b.lineTo(2.4,2.15),b.lineTo(1.25,2.15),b.closePath(),Bs(i,a,c,b,q*1.05,.25,3.05,q*-.45,2.02,1.75,1),u.push(Os(i,q*.64,.02,5.55,.5,h,4.4))}p=6.32,g=4.15,_=-5}const E=new Ui(.09,6,6),y=new Tt(E,new ge({color:"#ff3838"}));y.position.set(-p,.04,g-.5),i.add(y);const x=new Tt(E,new ge({color:"#38ff88"}));x.position.set(p,.04,g-.5),i.add(x);const L=new he;L.position.set(-p,.04,g),i.add(L);const C=new he;C.position.set(p,.04,g),i.add(C);const A=new he;A.position.set(m,.05,_),i.add(A);const D=new Ue(.32,1.9,6);D.rotateX(-Math.PI/2);const S=new ge({color:"#ffe07d",transparent:!0,opacity:0,blending:Ge,depthWrite:!1}),v=new Tt(D,S);v.position.set(m,.05,_-.7),i.add(v);const P=new Ql("#ffd060",0,14,2);P.position.set(m,.05,_-.5),i.add(P);const I=new Ke,U=new en({color:"#1b222a",metalness:.72,roughness:.45}),V=new Tt(new Xa(.82,.028,6,18,Math.PI),U);V.position.set(0,-.05,-.82),I.add(V);const X=new Tt(new te(1.65,.09,.14),U);X.position.set(0,-.34,-.9),I.add(X);for(const mt of[-1,1]){const dt=new Tt(new te(.08,.08,1.2),U);dt.position.set(mt*.78,-.36,-.35),I.add(dt);const bt=new Tt(new te(.032,.72,.04),U);bt.position.set(mt*.52,.02,-.82),bt.rotation.z=mt*.52,bt.rotation.x=.25,I.add(bt)}const G=new Tt(new te(.95,.16,.5),U);G.position.set(0,-.44,-.86),I.add(G);const $=new Tt(new hn(.46,.34),new ge({color:"#58ffa8",transparent:!0,opacity:.06,side:be,depthWrite:!1}));$.position.set(0,-.09,-.78),I.add($),I.visible=!1,n.add(I);const k=new Ue(4.8,7.6,28,1,!0);k.rotateX(-Math.PI/2);const at=new Fe({transparent:!0,depthWrite:!1,side:be,blending:Ge,uniforms:{uTime:{value:0},uIntensity:{value:0}},vertexShader:`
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
    `}),ct=new Tt(k,at);ct.position.set(0,.08,1.6),ct.visible=!1,i.add(ct);const gt=new Fe({transparent:!0,depthWrite:!1,side:be,blending:Ge,uniforms:{uTime:{value:0},uIntensity:{value:0}},vertexShader:`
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
    `}),Dt=new Ke;for(const mt of[-1,1]){const dt=new hn(4.4,5.2,1,1);dt.rotateX(-Math.PI/2);const bt=new Tt(dt,gt);bt.position.set(mt*2.8,.38,.85),bt.rotation.z=mt*-.06,bt.rotation.y=mt*.25,Dt.add(bt)}Dt.visible=!1,i.add(Dt);let Nt=.35,K=0,st=0,yt=0;return{root:n,airframe:i,cockpitFrame:I,leftWingtipAnchor:L,rightWingtipAnchor:C,muzzleAnchor:A,muzzleFlash:v,muzzleLight:P,afterburners:u,updateEffects:(mt,dt,bt,W,Q=.7,T=0)=>{const q=bt?1.55:.12+dt*.58;Nt+=(q-Nt)*Math.min(1,W*10);const j=.9+Math.sin(mt*48)*.07+Math.cos(mt*73)*.05;for(const ut of u){const it=Nt*j,b=bt?1.18:.65+dt*.32;ut.outer.scale.set(b,b,Math.max(.05,it)),ut.inner.scale.set(b*.9,b*.9,Math.max(.05,it*.95));const M=ut.outer.material,B=ut.inner.material,Z=ut.ring.material;M.color.set(bt?"#ff9130":"#ff6a1a"),M.opacity=Math.min(.88,.25+Nt*.45),B.color.set(bt?"#dff4ff":"#ffe8a8"),B.opacity=Math.min(.95,.2+Nt*.52),Z.opacity=.35+Nt*.4,ut.light.intensity=bt?4.5*j:dt*1.4,ut.light.color.set(bt?"#8bd0ff":"#ff8f3a")}const ot=Math.abs(Q-1),nt=ot<.065?Math.max(0,1-ot/.065):0;if(st=me.damp(st,nt,11,W),at.uniforms.uTime.value=mt,at.uniforms.uIntensity.value=st,ct.visible=st>.015,ct.visible){const ut=.85+st*.38;ct.scale.set(ut,ut,.9+st*.35)}if(yt=me.damp(yt,Math.max(0,Math.min(1,T)),8.5,W),gt.uniforms.uTime.value=mt,gt.uniforms.uIntensity.value=yt,Dt.visible=yt>.02,K>0){K=Math.max(0,K-W);const ut=K/.05;S.opacity=ut*.95,v.scale.setScalar(.8+ut*.65),P.intensity=ut*5}else S.opacity=0,P.intensity=0},triggerMuzzleFlash:()=>{K=.05}}}class A0{id;callsign;rig;position=new R;quaternion=new rn;forward=new R(0,0,-1);up=new R(0,1,0);right=new R(1,0,0);velocity=new R;ai;leftContrail;rightContrail;alive=!0;hp=100;maxHp=100;speedKmh=840;scene;scaling;rollRate=0;pitchRate=0;yawRate=0;time=0;tmpInvQuat=new rn;tmpQuat=new rn;tmpEuler=new Ze(0,0,0,"YXZ");tmpVec1=new R;tmpVec2=new R;worldUp=new R(0,1,0);constructor(t,e,n,i,r,a={agilityScale:1,accuracyScale:1,wave:1}){this.scene=t,this.id=e,this.callsign=r,this.scaling=a,this.ai=new _0(a),this.rig=Ra(n,{primaryColor:"#2d3138",accentColor:"#474c57",trimColor:"#191b20",stripeColor:"#ff2f2f"}),this.position.copy(i),this.rig.root.position.copy(i),t.add(this.rig.root),this.leftContrail=new js(48,.13,"#ffe9e6"),this.rightContrail=new js(48,.13,"#ffe9e6"),t.add(this.leftContrail.mesh),t.add(this.rightContrail.mesh),this.syncBasis()}syncBasis(){this.forward.set(0,0,-1).applyQuaternion(this.quaternion).normalize(),this.up.set(0,1,0).applyQuaternion(this.quaternion).normalize(),this.right.set(1,0,0).applyQuaternion(this.quaternion).normalize()}applyDamage(t){return this.alive?(this.hp-=t,this.hp<=0?(this.hp=0,this.destroy(),!0):!1):!1}destroy(){this.alive=!1,this.rig.root.visible=!1,this.leftContrail.mesh.visible=!1,this.rightContrail.mesh.visible=!1}update(t,e,n,i,r){if(!this.alive)return null;this.time+=t;const a=this.ai.update(t,{position:this.position,velocity:this.velocity,forward:this.forward,isAlive:!0},[{position:e,velocity:n,forward:i,isAlive:!0}],r),o=Math.min(260,(this.scaling.wave-1)*35),l=(a.afterburner?1360:660+a.throttle*520)+o;this.speedKmh+=(l-this.speedKmh)*Math.min(1,t*.85),this.tmpInvQuat.copy(this.quaternion).invert();const c=this.tmpVec1.copy(a.aimDirection).applyQuaternion(this.tmpInvQuat),h=Math.atan2(-c.x,-c.z),d=Math.hypot(c.x,c.z),u=Math.atan2(c.y,Math.max(1e-4,-c.z>0?-c.z:d)),p=this.tmpVec2.copy(this.worldUp).applyQuaternion(this.tmpInvQuat),g=Math.atan2(p.x,p.y),_=this.ai.state==="EVADE_MISSILE"||this.ai.state==="SCISSORS";let f=Math.max(-1,Math.min(1,h*2.9))*(_?1.38:1.18)-g;for(;f>Math.PI;)f-=Math.PI*2;for(;f<-Math.PI;)f+=Math.PI*2;const E=this.scaling.agilityScale*(_?1.28:1),y=1.95*E,x=1.15*E,L=.62*E;this.rollRate+=(Math.max(-y,Math.min(y,f*3.2))-this.rollRate)*Math.min(1,t*5.8),this.pitchRate+=(Math.max(-x,Math.min(x,u*2.6))-this.pitchRate)*Math.min(1,t*5.5),this.yawRate+=(Math.max(-L,Math.min(L,h*1.65))-this.yawRate)*Math.min(1,t*5.2);const C=Math.max(wn,Pe(this.position.x,this.position.z)),A=Math.max(wn,Pe(this.position.x+this.forward.x*180,this.position.z+this.forward.z*180)),D=this.position.y-Math.max(C,A);D<135&&this.forward.y<.12&&(this.pitchRate=Math.max(this.pitchRate,Math.max(0,(135-D)/95)*1.9)),this.tmpEuler.set(this.pitchRate*t,this.yawRate*t,this.rollRate*t,"YXZ"),this.tmpQuat.setFromEuler(this.tmpEuler),this.quaternion.multiply(this.tmpQuat).normalize(),this.syncBasis();const S=this.speedKmh*.22;this.velocity.copy(this.forward).multiplyScalar(S),this.position.addScaledVector(this.velocity,t);const v=Math.max(wn,Pe(this.position.x,this.position.z));this.position.y<v+60&&(this.position.y=v+60,this.forward.y<.08&&(this.tmpQuat.setFromAxisAngle(this.right,.18),this.quaternion.premultiply(this.tmpQuat).normalize(),this.syncBasis())),this.rig.root.position.copy(this.position),this.rig.root.quaternion.copy(this.quaternion),this.rig.updateEffects(this.time,a.throttle,a.afterburner,t),this.rig.leftWingtipAnchor.getWorldPosition(this.tmpVec1),this.rig.rightWingtipAnchor.getWorldPosition(this.tmpVec2);const P=_?.78:a.afterburner?.56:.24;return this.leftContrail.update(t,this.tmpVec1,this.right,P),this.rightContrail.update(t,this.tmpVec2,this.right,P),a}dispose(){this.scene.remove(this.rig.root),this.scene.remove(this.leftContrail.mesh),this.scene.remove(this.rightContrail.mesh)}}const C0=.24;class R0{jetId;spec;rig;position=new R(0,620,600);quaternion=new rn;forward=new R(0,0,-1);up=new R(0,1,0);right=new R(1,0,0);velocity=new R(0,0,-1);leftContrail;rightContrail;speedKmh=920;throttle=.62;afterburner=!1;airbrake=!1;gForce=1;mach=.75;cobraActive=!1;cobraTimer=0;cobraCooldown=0;wasSupersonic=!1;cannonHeat=0;cannonOverheated=!1;cannonCooldownTimer=0;missiles=6;maxMissiles=6;flares=10;maxFlares=10;hp=100;score=0;kills=0;wave=1;missileRegenTimer=0;scene;yawRate=0;pitchRate=0;rollRate=0;prevForward=new R(0,0,-1);smoothedG=1;time=0;tmpVec1=new R;tmpVec2=new R;tmpVec3=new R;tmpQuat=new rn;tmpInvQuat=new rn;tmpEuler=new Ze(0,0,0,"YXZ");worldUp=new R(0,1,0);constructor(t,e="f22"){this.scene=t,this.jetId=e,this.spec=Qs[e],this.rig=Ra(e),t.add(this.rig.root),this.leftContrail=new js(68,.14,"#eef7ff"),this.rightContrail=new js(68,.14,"#eef7ff"),t.add(this.leftContrail.mesh),t.add(this.rightContrail.mesh),this.reset()}setJetModel(t){this.jetId!==t&&(this.scene.remove(this.rig.root),this.jetId=t,this.spec=Qs[t],this.rig=Ra(t),this.rig.root.position.copy(this.position),this.rig.root.quaternion.copy(this.quaternion),this.scene.add(this.rig.root),this.leftContrail.reset(),this.rightContrail.reset())}reset(t=!1){this.position.set(0,620,600),this.quaternion.identity(),this.speedKmh=940,this.throttle=.62,this.afterburner=!1,this.airbrake=!1,this.yawRate=0,this.pitchRate=0,this.rollRate=0,this.smoothedG=1,this.gForce=1,this.mach=.75,this.wasSupersonic=!1,this.cobraActive=!1,this.cobraTimer=0,this.cobraCooldown=0,this.cannonHeat=0,this.cannonOverheated=!1,this.cannonCooldownTimer=0,this.hp=100,t&&(this.missiles=this.maxMissiles,this.flares=this.maxFlares,this.score=0,this.kills=0,this.wave=1),this.syncBasis(),this.prevForward.copy(this.forward),this.rig.root.position.copy(this.position),this.rig.root.quaternion.copy(this.quaternion),this.leftContrail.reset(),this.rightContrail.reset()}resupplyWave(){this.missiles=Math.min(this.maxMissiles,this.missiles+3),this.flares=Math.min(this.maxFlares,this.flares+4),this.hp=Math.min(100,this.hp+30)}addCannonHeat(t){this.cannonHeat=Math.min(1,this.cannonHeat+t),this.cannonHeat>=1&&(this.cannonOverheated=!0,this.cannonCooldownTimer=1.8)}consumeMissile(){return this.missiles<=0?!1:(this.missiles--,!0)}consumeFlare(){return this.flares<=0?!1:(this.flares--,!0)}canPerformCobra(){return(this.jetId==="su57"||this.jetId==="f22")&&this.speedKmh<1120&&!this.cobraActive&&this.cobraCooldown<=0}triggerCobra(){return this.canPerformCobra()?(this.cobraActive=!0,this.cobraTimer=0,this.cobraCooldown=3.2,!0):!1}syncBasis(){this.forward.set(0,0,-1).applyQuaternion(this.quaternion).normalize(),this.up.set(0,1,0).applyQuaternion(this.quaternion).normalize(),this.right.set(1,0,0).applyQuaternion(this.quaternion).normalize()}update(t,e,n,i){this.time+=t,this.cobraCooldown=Math.max(0,this.cobraCooldown-t),this.cannonOverheated?(this.cannonCooldownTimer-=t,this.cannonHeat=Math.max(0,this.cannonHeat-t*.48),(this.cannonCooldownTimer<=0||this.cannonHeat<=.15)&&(this.cannonOverheated=!1)):e.fireCannon||(this.cannonHeat=Math.max(0,this.cannonHeat-t*.36)),this.missiles<this.maxMissiles&&e.active?(this.missileRegenTimer+=t,this.missileRegenTimer>=16&&(this.missileRegenTimer=0,this.missiles++)):this.missileRegenTimer=0,e.active?(e.throttleUp&&(this.throttle=Math.min(1,this.throttle+t*.68)),e.throttleDown&&(this.throttle=Math.max(.05,this.throttle-t*.72)),this.airbrake=e.airbrake,this.afterburner=e.afterburner&&!this.airbrake,this.afterburner&&(this.throttle=Math.max(this.throttle,.92))):(this.airbrake=!1,this.afterburner=!1,this.throttle+=(.58-this.throttle)*t*2);const{minSpeedKmh:r,maxMilSpeedKmh:a,maxAbSpeedKmh:o,accelMultiplier:l,abAccelMultiplier:c}=this.spec;let d=((this.afterburner?o:r+(a-r)*this.throttle)-this.speedKmh)*(this.afterburner?1.02*c:.74*l);this.airbrake&&(d-=480),d-=this.forward.y*185,d-=Math.max(0,(this.smoothedG-1.5)*24),this.speedKmh=Math.max(r,Math.min(o,this.speedKmh+d*t)),this.tmpInvQuat.copy(this.quaternion).invert();const u=this.tmpVec1.copy(n).normalize().applyQuaternion(this.tmpInvQuat),p=Math.max(1e-4,-u.z>.001?-u.z:Math.hypot(u.x,u.z)),g=Math.atan2(-u.x,p),_=Math.atan2(u.y,p),m=me.degToRad(1.5),f=(St,ft)=>{const _t=Math.abs(St);return _t<=ft?0:Math.sign(St)*(_t-ft)},E=f(g,m),y=f(_,m),x=this.tmpVec2.copy(this.worldUp).applyQuaternion(this.tmpInvQuat),L=Math.atan2(x.x,x.y),C=Math.max(0,Math.min(1,(.92-Math.abs(this.forward.y))/.25)),A=Math.abs(g),D=me.degToRad(68);let S=0;if(e.active&&A>me.degToRad(2.2)){const St=Math.min(1,(A-me.degToRad(2.2))/me.degToRad(26)),ft=St*(2-St);S=Math.sign(g)*ft*D*C}let v=S-L;for(;v>Math.PI;)v-=Math.PI*2;for(;v<-Math.PI;)v+=Math.PI*2;Math.abs(v)<me.degToRad(1.2)&&(v=0);const P=(e.rollLeft?1:0)-(e.rollRight?1:0),I=(e.yawLeft?1:0)-(e.yawRight?1:0),U=(this.speedKmh-r)/(o-r),V=.92+Math.sin(Math.min(1,U*1.3)*Math.PI*.5)*.32,X=this.spec.rollRate,G=this.spec.pitchRate,$=this.spec.yawRate,k=(St,ft,_t)=>{if(St===0)return 0;const qt=St*ft;return Math.max(-_t,Math.min(_t,qt))},at=P!==0?P*X:e.active?k(v,3.6,X):k(-L,2.2,X*.6),ct=e.active?k(y,2.85*V,G):Math.cos(this.time*.2)*.012,gt=A>m?k(E,1.95*V,$*.72):0,Dt=I!==0?I*$:e.active?gt:0,Nt=P!==0?11.5:9.5,K=ct===0?11:8.5,st=Dt===0?12:8.2;this.cobraActive?(this.cobraTimer+=t,this.pitchRate=this.cobraTimer<.42?3.2:-1.85,this.rollRate=me.damp(this.rollRate,0,8,t),this.yawRate=me.damp(this.yawRate,0,8,t),this.speedKmh=Math.max(this.spec.minSpeedKmh,this.speedKmh-560*t),this.cobraTimer>=1.12&&(this.cobraActive=!1,this.cobraTimer=0)):(this.rollRate=me.damp(this.rollRate,at,Nt,t),this.pitchRate=me.damp(this.pitchRate,ct,K,t),this.yawRate=me.damp(this.yawRate,Dt,st,t)),at===0&&Math.abs(this.rollRate)<.002&&(this.rollRate=0),ct===0&&Math.abs(this.pitchRate)<.002&&(this.pitchRate=0),Dt===0&&Math.abs(this.yawRate)<.002&&(this.yawRate=0);const yt=Math.max(wn,Pe(this.position.x,this.position.z)),ht=this.position.x+this.forward.x*160,It=this.position.z+this.forward.z*160,mt=Math.max(wn,Pe(ht,It)),dt=Math.max(yt,mt),bt=this.position.y-dt,W=24;if(bt<115&&this.forward.y<.08){const St=Math.max(0,(115-bt)/90);this.pitchRate=Math.max(this.pitchRate,St*1.9)}this.tmpEuler.set(this.pitchRate*t,this.yawRate*t,this.rollRate*t,"YXZ"),this.tmpQuat.setFromEuler(this.tmpEuler),this.quaternion.multiply(this.tmpQuat).normalize(),this.syncBasis();const Q=this.speedKmh*C0;this.velocity.copy(this.forward).multiplyScalar(Q),this.position.addScaledVector(this.velocity,t);const T=Math.max(wn,Pe(this.position.x,this.position.z)),q=T+W;this.position.y<q&&(this.position.y=q,this.forward.y<.04&&(this.tmpQuat.setFromAxisAngle(this.right,.16),this.quaternion.premultiply(this.tmpQuat).normalize(),this.syncBasis())),this.position.y>4200&&(this.position.y=4200);const j=1225-Math.min(this.position.y,11e3)*.014;this.mach=this.speedKmh/j;const ot=this.mach>=1,nt=ot&&!this.wasSupersonic&&e.active;this.wasSupersonic=ot;const ut=this.prevForward.angleTo(this.forward),it=t>1e-4?ut/t:0;let b=Math.max(.2,Math.min(9.8,1+it*(this.speedKmh/3.6)/24));this.cobraActive&&this.cobraTimer<.42?b=9.2:this.pitchRate<-.95&&(b=-1.6),this.smoothedG+=(b-this.smoothedG)*Math.min(1,t*6),this.gForce=this.smoothedG,this.prevForward.copy(this.forward);const M=Math.min(1,Math.max(0,(this.gForce-2.3)*.24)+(this.cobraActive?.95:0)+(this.mach>.94?.25:0));this.rig.root.position.copy(this.position),this.rig.root.quaternion.copy(this.quaternion),this.rig.airframe.visible=!i,this.rig.cockpitFrame.visible=i,this.rig.updateEffects(this.time,this.throttle,this.afterburner,t,this.mach,M);const B=Math.min(.9,Math.max(0,(U-.14)*.48)+Math.max(0,(this.gForce-1.9)*.22)+(this.afterburner?.26:0)+(this.cobraActive?.45:0));this.rig.leftWingtipAnchor.getWorldPosition(this.tmpVec1),this.rig.rightWingtipAnchor.getWorldPosition(this.tmpVec3),this.leftContrail.update(t,this.tmpVec1,this.right,B),this.rightContrail.update(t,this.tmpVec3,this.right,B),this.tmpEuler.setFromQuaternion(this.quaternion,"YXZ");let Z=-me.radToDeg(this.tmpEuler.y)%360;Z<0&&(Z+=360);const et=Math.max(0,this.position.y-T),J=et<90&&this.velocity.y<-6;return{jetName:this.spec.name,speedKmh:this.speedKmh,mach:this.mach,altitudeM:this.position.y,throttle:this.throttle,afterburner:this.afterburner,airbrake:this.airbrake,headingDeg:Z,pitchDeg:me.radToDeg(this.tmpEuler.x),rollDeg:me.radToDeg(this.tmpEuler.z),gForce:this.gForce,agl:et,lowAltitudeWarning:et<125&&this.forward.y<.02,gpwsWarning:J,supersonic:ot,justBrokeMach1:nt,cobraActive:this.cobraActive,canCobra:this.canPerformCobra(),cannonHeat:this.cannonHeat,cannonOverheated:this.cannonOverheated,missiles:this.missiles,maxMissiles:this.maxMissiles,flares:this.flares,maxFlares:this.maxFlares,hp:this.hp,score:this.score,kills:this.kills,wave:this.wave}}}const ac=780;class P0{scene;bullets=[];missiles=[];flares=[];particles=[];shockwaves=[];bulletGeo=new Nn(.14,.14,9.5,5);playerBulletMat=new ge({color:"#ffe57a"});enemyBulletMat=new ge({color:"#ff5d42"});flareGeo=new Ui(.62,6,6);particleGeo=new Js(1,0);smokeGeo=new Js(.68,0);shockwaveGeo=new Wa(.82,1,28);missileBodyGeo=new Nn(.18,.2,3.2,6);missileBodyMat=new en({color:"#e6edf5",metalness:.4,roughness:.35});missileFlameGeo=new Ue(.24,2.3,6);missileFlameMat=new ge({color:"#ff9436",transparent:!0,opacity:.92,blending:Ge,depthWrite:!1});tmpVec=new R;tmpVec2=new R;upAxis=new R(0,1,0);smokeTimer=0;maxBullets=120;maxFlares=32;maxParticles=160;maxShockwaves=12;constructor(t){this.scene=t,this.bulletGeo.rotateX(Math.PI/2),this.missileBodyGeo.rotateX(Math.PI/2),this.missileFlameGeo.rotateX(Math.PI/2),this.missileFlameGeo.translate(0,0,2.5)}spawnBullet(t,e,n,i){if(this.bullets.length>=this.maxBullets){const o=this.bullets.shift();o&&this.scene.remove(o.mesh)}const r=new Tt(this.bulletGeo,i?this.playerBulletMat:this.enemyBulletMat);r.position.copy(t);const a=e.clone().normalize().multiplyScalar(ac).addScaledVector(n,.35);this.tmpVec.copy(t).add(a),r.lookAt(this.tmpVec),this.scene.add(r),this.bullets.push({mesh:r,position:r.position,velocity:a,life:0,maxLife:2.1,fromPlayer:i,damage:i?24:7})}spawnMissile(t,e,n,i,r){const a=new Ke,o=new Tt(this.missileBodyGeo,this.missileBodyMat),l=new Tt(this.missileFlameGeo,this.missileFlameMat);a.add(o),a.add(l),a.position.copy(t);const c=e.clone().normalize();a.lookAt(t.clone().add(c)),this.scene.add(a),this.missiles.push({mesh:a,position:a.position,velocity:c.clone().multiplyScalar(n+180),direction:c,target:i,life:0,maxLife:r?7.6:6.4,fromPlayer:r,speed:r?Math.max(n+350,635):Math.max(n+220,455),turnRate:r?2.75:1.4,flareDistracted:!1})}spawnFlares(t,e,n,i,r){const a=[{side:-1,spread:18,drop:12,color:"#fff9e0"},{side:1,spread:18,drop:12,color:"#fff9e0"},{side:-1,spread:34,drop:20,color:"#ffae42"},{side:1,spread:34,drop:20,color:"#ffae42"}];for(const o of a){const l=new ge({color:o.color,transparent:!0,opacity:.98}),c=new Tt(this.flareGeo,l);if(c.position.copy(t).addScaledVector(e,o.side*1.6).addScaledVector(n,-3),this.scene.add(c),this.flares.length>=this.maxFlares){const d=this.flares.shift();d&&(this.scene.remove(d.mesh),d.mesh.material.dispose())}const h=i.clone().multiplyScalar(.42).addScaledVector(e,o.side*(o.spread+Math.random()*10)).add(new R(0,-(o.drop+Math.random()*6),0));this.flares.push({mesh:c,position:c.position,velocity:h,life:0,maxLife:2.9})}for(const o of this.missiles)(r&&!o.fromPlayer&&o.position.distanceTo(t)<1200||!r&&o.fromPlayer&&o.position.distanceTo(t)<760&&Math.random()<.45)&&(o.flareDistracted=!0)}spawnExplosion(t,e=1){const n=new ge({color:"#fff9d6",transparent:!0,opacity:.98,blending:Ge,depthWrite:!1}),i=new Tt(this.particleGeo,n);i.position.copy(t),this.scene.add(i),this.particles.push({mesh:i,velocity:new R,life:0,maxLife:.34,startScale:2.4*e,endScale:13.5*e});const r=Math.round(18*e),a=["#fff4c4","#ff9d3b","#ff4720","#2e343d"];for(let o=0;o<r;o++){const l=o>=r*.62,c=new ge({color:l?a[3]:a[o%3],transparent:!0,opacity:l?.72:.96}),h=new Tt(this.particleGeo,c);h.position.copy(t),this.scene.add(h);const d=(28+Math.random()*105)*e,u=new R(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1).normalize().multiplyScalar(d);if(this.particles.length>=this.maxParticles){const p=this.particles.shift();p&&(this.scene.remove(p.mesh),p.mesh.material.dispose())}this.particles.push({mesh:h,velocity:u,life:0,maxLife:(l?1.4:.78)+Math.random()*.45,startScale:(l?2.4:1.6)*e,endScale:(l?8.8:.25)*e})}for(let o=0;o<2;o++){const l=new ge({color:o===0?"#ffe5a3":"#ff8c42",transparent:!0,opacity:o===0?.85:.62,side:be,blending:Ge,depthWrite:!1}),c=new Tt(this.shockwaveGeo,l);if(c.position.copy(t),o===0?c.rotation.set(Math.PI/2,0,Math.random()*Math.PI):c.rotation.set(.35,Math.random()*Math.PI,.2),this.scene.add(c),this.shockwaves.length>=this.maxShockwaves){const h=this.shockwaves.shift();h&&(this.scene.remove(h.mesh),h.mesh.material.dispose())}this.shockwaves.push({mesh:c,life:0,maxLife:o===0?.58:.72,maxScale:(o===0?36:26)*e})}}spawnHitSpark(t){for(let e=0;e<5;e++){const n=new ge({color:e===0?"#ffffff":"#ffb83b",transparent:!0,opacity:.96}),i=new Tt(this.particleGeo,n);i.position.copy(t),this.scene.add(i);const r=new R(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1).normalize().multiplyScalar(36+Math.random()*52);this.particles.push({mesh:i,velocity:r,life:0,maxLife:.28+Math.random()*.14,startScale:1.15,endScale:.12})}}update(t){this.smokeTimer+=t;const e=this.smokeTimer>=.032;e&&(this.smokeTimer=0);for(let n=this.bullets.length-1;n>=0;n--){const i=this.bullets[n];i.life+=t,i.position.addScaledVector(i.velocity,t),(i.life>=i.maxLife||i.position.y<0)&&(this.scene.remove(i.mesh),this.bullets.splice(n,1))}for(let n=this.missiles.length-1;n>=0;n--){const i=this.missiles[n];if(i.life+=t,i.target&&i.target.alive&&!i.flareDistracted){this.tmpVec.copy(i.target.position).sub(i.position);const r=this.tmpVec.length(),a=Math.min(r/Math.max(i.speed,1),1.4);this.tmpVec2.copy(i.target.position).addScaledVector(i.target.velocity,a*.65).sub(i.position).normalize(),i.direction.lerp(this.tmpVec2,Math.min(1,t*i.turnRate*1.45)).normalize()}else i.flareDistracted&&(i.direction.y-=t*.38,i.direction.normalize());if(i.velocity.copy(i.direction).multiplyScalar(i.speed),i.position.addScaledVector(i.velocity,t),i.mesh.lookAt(this.tmpVec.copy(i.position).add(i.direction)),e&&this.particles.length<this.maxParticles){const r=new ge({color:i.fromPlayer?"#f0f7ff":"#ffe2d6",transparent:!0,opacity:.62}),a=new Tt(this.smokeGeo,r);a.position.copy(i.position).addScaledVector(i.direction,-2.5),this.scene.add(a),this.particles.push({mesh:a,velocity:this.upAxis.clone().multiplyScalar(1.8),life:0,maxLife:.92,startScale:.85,endScale:3.4})}(i.life>=i.maxLife||i.position.y<2)&&(this.scene.remove(i.mesh),this.missiles.splice(n,1))}for(let n=this.flares.length-1;n>=0;n--){const i=this.flares[n];i.life+=t,i.velocity.y-=10.5*t,i.velocity.multiplyScalar(Math.pow(.84,t)),i.position.addScaledVector(i.velocity,t);const r=1-i.life/i.maxLife;if(i.mesh.scale.setScalar(.85+r*.75),i.mesh.material.opacity=Math.min(1,r*1.4),e&&this.particles.length<this.maxParticles){const a=new ge({color:"#fff6e0",transparent:!0,opacity:.58*r}),o=new Tt(this.smokeGeo,a);o.position.copy(i.position),this.scene.add(o),this.particles.push({mesh:o,velocity:new R(0,3.2,0),life:0,maxLife:.72,startScale:.7,endScale:2.9})}(i.life>=i.maxLife||i.position.y<2)&&(this.scene.remove(i.mesh),i.mesh.material.dispose(),this.flares.splice(n,1))}for(let n=this.particles.length-1;n>=0;n--){const i=this.particles[n];i.life+=t;const r=Math.min(1,i.life/i.maxLife);i.mesh.position.addScaledVector(i.velocity,t),i.velocity.multiplyScalar(Math.pow(.4,t));const a=i.startScale+(i.endScale-i.startScale)*r;i.mesh.scale.setScalar(a),i.mesh.material.opacity=(1-r)*.85,i.life>=i.maxLife&&(this.scene.remove(i.mesh),i.mesh.material.dispose(),this.particles.splice(n,1))}for(let n=this.shockwaves.length-1;n>=0;n--){const i=this.shockwaves[n];i.life+=t;const r=Math.min(1,i.life/i.maxLife),a=1-Math.pow(1-r,3);i.mesh.scale.setScalar(1+a*i.maxScale),i.mesh.material.opacity=(1-r)*.85,i.life>=i.maxLife&&(this.scene.remove(i.mesh),i.mesh.material.dispose(),this.shockwaves.splice(n,1))}}clear(){for(const t of this.bullets)this.scene.remove(t.mesh);for(const t of this.missiles)this.scene.remove(t.mesh);for(const t of this.flares)this.scene.remove(t.mesh),t.mesh.material.dispose();for(const t of this.particles)this.scene.remove(t.mesh),t.mesh.material.dispose();for(const t of this.shockwaves)this.scene.remove(t.mesh),t.mesh.material.dispose();this.bullets.length=0,this.missiles.length=0,this.flares.length=0,this.particles.length=0,this.shockwaves.length=0}}class L0{root;hudLayer;startOverlay;aimReticle;noseReticle;fpmReticle;leadIndicator;leadLine;hitMarker;targetLayer;edgeLayer;rwrRingEl;rwrArrowsEl;gpwsEl;canopyGlassEl;machBadgeEl;pitchWrap;pitchInner;headingStrip;headingValue;speedScale;speedValue;machValue;altScale;altValue;throttleFill;throttlePct;abBadge;brkBadge;gValue;warningEl;lockBannerEl;camModeEl;audioStateEl;muteBtnEl;jetNameEl;scoreEl;killsEl;waveEl;hpFillEl;vignetteEl;waveBannerEl;waveBannerTitleEl;waveBannerSubEl;gameOverOverlay;goScoreEl;goWaveEl;goKillsEl;goNewRecordEl;bestScoreEl;bestWaveEl;pauseOverlay;helpOverlay;heatFillEl;heatLabelEl;missileCountEl;missilePipsEl;flareCountEl;radarCanvas;radarCtx;targetPool=new Map;edgePool=new Map;hitTimer=0;telemetryTimer=0;telemetryInterval=.055;headingPxPerDeg=3.2;pitchPxPerDeg=5.2;speedPxPerUnit=.22;altPxPerUnit=.24;constructor(t,e,n,i){this.root=t;const r=T0.map(o=>{const l=Qs[o];return`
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
            <div class="hud-tape-sub">METERS MSL</div>
          </div>
        </div>

        <div class="gforce-panel" id="g-value">G +1.0</div>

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
    `,this.hudLayer=this.root.querySelector("#hud-layer"),this.startOverlay=this.root.querySelector("#start-overlay"),this.aimReticle=this.root.querySelector("#reticle-aim"),this.noseReticle=this.root.querySelector("#reticle-nose"),this.fpmReticle=this.root.querySelector("#reticle-fpm"),this.leadIndicator=this.root.querySelector("#lead-indicator"),this.leadLine=this.root.querySelector("#lead-line"),this.hitMarker=this.root.querySelector("#hit-marker"),this.targetLayer=this.root.querySelector("#target-layer"),this.edgeLayer=this.root.querySelector("#edge-layer"),this.rwrRingEl=this.root.querySelector("#rwr-ring"),this.rwrArrowsEl=this.root.querySelector("#rwr-arrows"),this.gpwsEl=this.root.querySelector("#gpws-chevron"),this.canopyGlassEl=this.root.querySelector("#canopy-glass"),this.machBadgeEl=this.root.querySelector("#mach-badge"),this.pitchWrap=this.root.querySelector("#pitch-wrap"),this.pitchInner=this.root.querySelector("#pitch-inner"),this.headingStrip=this.root.querySelector("#heading-strip"),this.headingValue=this.root.querySelector("#heading-value"),this.speedScale=this.root.querySelector("#speed-scale"),this.speedValue=this.root.querySelector("#speed-value"),this.machValue=this.root.querySelector("#mach-value"),this.altScale=this.root.querySelector("#alt-scale"),this.altValue=this.root.querySelector("#alt-value"),this.throttleFill=this.root.querySelector("#throttle-fill"),this.throttlePct=this.root.querySelector("#throttle-pct"),this.abBadge=this.root.querySelector("#badge-ab"),this.brkBadge=this.root.querySelector("#badge-brk"),this.gValue=this.root.querySelector("#g-value"),this.warningEl=this.root.querySelector("#hud-warning"),this.lockBannerEl=this.root.querySelector("#lock-banner"),this.camModeEl=this.root.querySelector("#cam-mode"),this.audioStateEl=this.root.querySelector("#audio-state"),this.muteBtnEl=this.root.querySelector("#btn-mute"),this.jetNameEl=this.root.querySelector("#jet-name"),this.scoreEl=this.root.querySelector("#score-val"),this.killsEl=this.root.querySelector("#kills-val"),this.waveEl=this.root.querySelector("#wave-val"),this.hpFillEl=this.root.querySelector("#hp-fill"),this.vignetteEl=this.root.querySelector("#speed-vignette"),this.waveBannerEl=this.root.querySelector("#wave-banner"),this.waveBannerTitleEl=this.root.querySelector("#wave-banner-title"),this.waveBannerSubEl=this.root.querySelector("#wave-banner-sub"),this.gameOverOverlay=this.root.querySelector("#gameover-overlay"),this.goScoreEl=this.root.querySelector("#go-score"),this.goWaveEl=this.root.querySelector("#go-wave"),this.goKillsEl=this.root.querySelector("#go-kills"),this.goNewRecordEl=this.root.querySelector("#go-new-record"),this.bestScoreEl=this.root.querySelector("#best-score"),this.bestWaveEl=this.root.querySelector("#best-wave"),this.pauseOverlay=this.root.querySelector("#pause-overlay"),this.helpOverlay=this.root.querySelector("#help-overlay"),this.heatFillEl=this.root.querySelector("#heat-fill"),this.heatLabelEl=this.root.querySelector("#heat-label"),this.missileCountEl=this.root.querySelector("#missile-count"),this.missilePipsEl=this.root.querySelector("#missile-pips"),this.flareCountEl=this.root.querySelector("#flare-count"),this.radarCanvas=this.root.querySelector("#radar-canvas"),this.radarCtx=this.radarCanvas.getContext("2d"),this.buildHeadingTicks(),this.buildPitchLadder(),this.buildVerticalTapes();const a=this.root.querySelectorAll(".jet-card");a.forEach(o=>{o.addEventListener("click",()=>{const l=o.dataset.jet;a.forEach(c=>c.classList.toggle("selected",c===o)),i.onSelectJet(l)})}),this.root.querySelector("#btn-launch").addEventListener("click",()=>i.onStart()),this.root.querySelector("#btn-start-help").addEventListener("click",()=>i.onToggleHelp()),this.root.querySelector("#btn-resume").addEventListener("click",()=>i.onResume()),this.root.querySelector("#btn-pause-help").addEventListener("click",()=>i.onToggleHelp()),this.root.querySelector("#btn-pause-restart").addEventListener("click",()=>i.onRestart()),this.root.querySelector("#btn-hangar").addEventListener("click",()=>i.onReturnHangar()),this.root.querySelector("#btn-close-help").addEventListener("click",()=>i.onToggleHelp()),this.root.querySelector("#btn-restart").addEventListener("click",()=>i.onRestart()),this.root.querySelector("#btn-go-hangar").addEventListener("click",()=>i.onReturnHangar()),this.muteBtnEl.addEventListener("click",()=>i.onToggleMute())}buildHeadingTicks(){const t={0:"N",45:"NE",90:"E",135:"SE",180:"S",225:"SW",270:"W",315:"NW"},e=document.createDocumentFragment();for(let n=-180;n<=540;n+=5){const i=(n%360+360)%360,r=i%15===0,a=document.createElement("div");if(a.className=r?"heading-tick major":"heading-tick",a.style.left=`${n*this.headingPxPerDeg}px`,r){const l=document.createElement("span");l.textContent=t[i]??i.toString().padStart(3,"0"),a.appendChild(l)}const o=document.createElement("div");o.className="heading-tick-bar",a.appendChild(o),e.appendChild(a)}this.headingStrip.appendChild(e)}buildPitchLadder(){const t=document.createDocumentFragment();for(let e=-80;e<=80;e+=10){const n=document.createElement("div");n.className="pitch-rung",e===0&&n.classList.add("horizon"),e<0&&n.classList.add("negative"),n.style.top=`${-e*this.pitchPxPerDeg}px`;const i=document.createElement("span");i.className="pitch-rung-label",i.textContent=e===0?"":Math.abs(e).toString();const r=document.createElement("div");r.className="pitch-rung-line left";const a=document.createElement("div");a.style.width="30px";const o=document.createElement("div");o.className="pitch-rung-line right";const l=document.createElement("span");l.className="pitch-rung-label",l.textContent=e===0?"":Math.abs(e).toString(),n.append(i,r,a,o,l),t.appendChild(n)}this.pitchInner.appendChild(t)}buildVerticalTapes(){const t=document.createDocumentFragment();for(let n=0;n<=2800;n+=100){const i=document.createElement("div");i.className="tape-tick",i.style.top=`${-n*this.speedPxPerUnit}px`,i.innerHTML=`<span>${n%200===0?n:""}</span><div class="tape-tick-line"></div>`,t.appendChild(i)}this.speedScale.appendChild(t);const e=document.createDocumentFragment();for(let n=0;n<=4400;n+=100){const i=document.createElement("div");i.className="tape-tick",i.style.top=`${-n*this.altPxPerUnit}px`,i.innerHTML=`<div class="tape-tick-line"></div><span>${n%200===0?n:""}</span>`,e.appendChild(i)}this.altScale.appendChild(e)}setStarted(t){this.startOverlay.classList.toggle("dismissed",t),this.hudLayer.classList.toggle("hidden",!t)}setCameraMode(t){this.camModeEl.textContent=t==="cockpit"?"COCKPIT":"CHASE",this.pitchWrap.classList.toggle("cockpit",t==="cockpit"),this.canopyGlassEl.classList.toggle("active",t==="cockpit")}setMuted(t){this.audioStateEl.textContent=t?"MUTED":"ON",this.muteBtnEl.classList.toggle("muted",t)}showWaveBanner(t,e){this.waveBannerTitleEl.textContent=t,this.waveBannerSubEl.textContent=e,this.waveBannerEl.classList.add("active")}hideWaveBanner(){this.waveBannerEl.classList.remove("active")}setRecords(t,e){this.bestScoreEl.textContent=t.toString(),this.bestWaveEl.textContent=e.toString()}setPaused(t){this.pauseOverlay.classList.toggle("active",t)}setHelpVisible(t){this.helpOverlay.classList.toggle("active",t)}showGameOver(t,e,n,i){this.goScoreEl.textContent=t.toString(),this.goWaveEl.textContent=e.toString(),this.goKillsEl.textContent=n.toString(),this.goNewRecordEl.classList.toggle("active",i),this.gameOverOverlay.classList.add("active")}hideGameOver(){this.gameOverOverlay.classList.remove("active")}flashHitMarker(t,e){this.hitTimer=.14,this.hitMarker.style.left=`${t}px`,this.hitMarker.style.top=`${e}px`,this.hitMarker.classList.add("active")}drawRadar(t,e){const n=this.radarCtx,i=this.radarCanvas.width,r=i*.5,a=i*.5,o=i*.46;n.clearRect(0,0,i,i),n.strokeStyle="rgba(88, 255, 168, 0.22)",n.lineWidth=1.5;for(const c of[.33,.66,1])n.beginPath(),n.arc(r,a,o*c,0,Math.PI*2),n.stroke();n.beginPath(),n.moveTo(r-o,a),n.lineTo(r+o,a),n.moveTo(r,a-o),n.lineTo(r,a+o),n.stroke(),n.fillStyle="rgba(88, 255, 168, 0.08)",n.beginPath(),n.moveTo(r,a),n.arc(r,a,Math.min(o,e/3e3*o),-Math.PI*.5-.34,-Math.PI*.5+.34),n.closePath(),n.fill(),n.fillStyle="rgba(88, 255, 168, 0.96)",n.beginPath(),n.moveTo(r,a-10),n.lineTo(r+7,a+8),n.lineTo(r,a+4),n.lineTo(r-7,a+8),n.closePath(),n.fill();const l=3e3;for(const c of t){const h=c.relX/l,d=c.relZ/l,u=Math.hypot(h,d),p=u>.94?.94/u:1,g=r+h*p*o,_=a+d*p*o;c.kind==="enemy"?(n.fillStyle="#ff4f4f",n.strokeStyle="#ffd2d2",n.lineWidth=1.2,n.beginPath(),n.moveTo(g,_-6),n.lineTo(g+6,_),n.lineTo(g,_+6),n.lineTo(g-6,_),n.closePath(),n.fill(),n.stroke()):(n.fillStyle="#ffc848",n.beginPath(),n.arc(g,_,4.5,0,Math.PI*2),n.fill())}}update(t,e,n,i,r,a,o,l,c,h,d,u,p,g,_,m,f=[]){this.hitTimer>0&&(this.hitTimer=Math.max(0,this.hitTimer-t),this.hitTimer<=0&&this.hitMarker.classList.remove("active")),this.aimReticle.style.left=`${n}px`,this.aimReticle.style.top=`${i}px`,this.noseReticle.style.left=`${r}px`,this.noseReticle.style.top=`${a}px`,this.noseReticle.style.opacity=o?"1":"0",this.fpmReticle.style.left=`${l}px`,this.fpmReticle.style.top=`${c}px`,this.fpmReticle.style.opacity=h?"0.88":"0",o?(this.leadLine.setAttribute("x1",r.toFixed(1)),this.leadLine.setAttribute("y1",a.toFixed(1)),this.leadLine.setAttribute("x2",n.toFixed(1)),this.leadLine.setAttribute("y2",i.toFixed(1)),this.leadLine.style.opacity=Math.hypot(n-r,i-a)>18?"1":"0"):this.leadLine.style.opacity="0",u.visible?(this.leadIndicator.style.left=`${u.x}px`,this.leadIndicator.style.top=`${u.y}px`,this.leadIndicator.style.opacity="1"):this.leadIndicator.style.opacity="0";const E=window.innerWidth||1,y=window.innerHeight||1,x=E*.5,L=y*.5,C=Math.max(46,x-54),A=Math.max(46,L-54),D=new Set;for(const I of d){D.add(I.id);let U=this.targetPool.get(I.id);U||(U=document.createElement("div"),U.className="target-box",U.innerHTML=`
          <div class="target-diamond"></div>
          <div class="target-meta"><span class="t-call"></span><br/><span class="t-dist"></span></div>
          <div class="target-hp"><div class="target-hp-fill"></div></div>
        `,this.targetLayer.appendChild(U),this.targetPool.set(I.id,U));const V=I.visible&&I.screenX>24&&I.screenX<E-24&&I.screenY>24&&I.screenY<y-24;U.style.display=V?"flex":"none",V&&(U.style.left=`${I.screenX}px`,U.style.top=`${I.screenY}px`,U.className=`target-box ${I.lockState}`,U.querySelector(".t-call").textContent=I.lockState==="locked"?"LOCKED":I.callsign,U.querySelector(".t-dist").textContent=`${Math.round(I.distanceM)}m`,U.querySelector(".target-hp-fill").style.width=`${Math.max(0,I.hpRatio*100)}%`);let X=this.edgePool.get(I.id);if(X||(X=document.createElement("div"),X.className="edge-arrow",this.edgeLayer.appendChild(X),this.edgePool.set(I.id,X)),!V&&I.edgeAngle!==void 0){const G=Math.sin(I.edgeAngle),$=-Math.cos(I.edgeAngle),k=Math.min(Math.abs(G)>.001?C/Math.abs(G):9999,Math.abs($)>.001?A/Math.abs($):9999);X.style.display="block",X.style.left=`${x+G*k-7}px`,X.style.top=`${L+$*k-6.5}px`,X.style.transform=`rotate(${I.edgeAngle*180/Math.PI}deg)`,X.classList.toggle("locked",I.lockState==="locked")}else X.style.display="none"}for(const[I,U]of this.targetPool.entries())D.has(I)||(U.remove(),this.targetPool.delete(I));for(const[I,U]of this.edgePool.entries())D.has(I)||(U.remove(),this.edgePool.delete(I));if(this.rwrRingEl.classList.toggle("active",f.length>0),f.length>0){let I="";for(let U=0;U<f.length;U++){const V=f[U].angleRad*180/Math.PI;I+=`<div class="rwr-arrow" style="transform: rotate(${V}deg) translate(-7px, -124px);"></div>`}this.rwrArrowsEl.innerHTML=I}if(this.telemetryTimer+=t,this.telemetryTimer<this.telemetryInterval)return;this.telemetryTimer=0;const S=Math.round(e.headingDeg)%360;this.headingValue.textContent=S.toString().padStart(3,"0"),this.headingStrip.style.transform=`translateX(${-e.headingDeg*this.headingPxPerDeg}px)`,this.pitchInner.style.transform=`rotate(${-e.rollDeg}deg) translateY(${e.pitchDeg*this.pitchPxPerDeg}px)`,this.speedValue.textContent=Math.round(e.speedKmh).toString(),this.machValue.textContent=`KMH · M ${e.mach.toFixed(2)}`,this.speedScale.style.transform=`translateY(${e.speedKmh*this.speedPxPerUnit}px)`,this.altValue.textContent=Math.round(e.altitudeM).toString(),this.altScale.style.transform=`translateY(${e.altitudeM*this.altPxPerUnit}px)`;const v=Math.round(e.throttle*100);this.throttleFill.style.width=`${e.afterburner?100:v}%`,this.throttleFill.classList.toggle("ab",e.afterburner),this.throttleFill.classList.toggle("brake",e.airbrake&&!e.afterburner),this.throttlePct.textContent=e.afterburner?"MAX AB":`THR ${v}%`,this.abBadge.classList.toggle("active",e.afterburner),this.brkBadge.classList.toggle("active",e.airbrake),this.gValue.textContent=`G +${e.gForce.toFixed(1)}`,this.gValue.style.color=e.gForce>6.8?"var(--hud-amber)":"var(--hud-cyan)",this.jetNameEl.textContent=e.jetName.toUpperCase(),this.waveEl.textContent=e.wave.toString(),this.killsEl.textContent=e.kills.toString(),this.scoreEl.textContent=e.score.toString(),this.hpFillEl.style.width=`${Math.max(0,e.hp)}%`,this.hpFillEl.style.background=e.hp<35?"var(--hud-red)":e.hp<65?"var(--hud-amber)":"var(--hud-green)",this.heatFillEl.style.width=`${Math.round(e.cannonHeat*100)}%`,this.heatFillEl.classList.toggle("overheat",e.cannonOverheated),this.heatLabelEl.textContent=e.cannonOverheated?"OVERHEAT":`${Math.round(e.cannonHeat*100)}%`,this.heatLabelEl.classList.toggle("empty",e.cannonOverheated),this.missileCountEl.textContent=`${e.missiles} / ${e.maxMissiles}`,this.missileCountEl.classList.toggle("empty",e.missiles===0),this.missilePipsEl.children.length!==e.maxMissiles&&(this.missilePipsEl.innerHTML=Array.from({length:e.maxMissiles},()=>'<div class="missile-pip"></div>').join("")),Array.from(this.missilePipsEl.children).forEach((I,U)=>{I.classList.toggle("used",U>=e.missiles)}),this.flareCountEl.textContent=`${e.flares} / ${e.maxFlares}`,this.flareCountEl.classList.toggle("empty",e.flares===0),this.gpwsEl.classList.toggle("active",e.gpwsWarning&&!m),this.machBadgeEl.classList.toggle("active",e.supersonic||e.cobraActive),this.machBadgeEl.textContent=e.cobraActive?"COBRA · POST-STALL":`MACH ${e.mach.toFixed(2)}`,m?(this.warningEl.textContent="MISSILE INCOMING · PRESS [F] FLARES",this.warningEl.classList.add("active")):e.lowAltitudeWarning&&!e.gpwsWarning?(this.warningEl.textContent="LOW ALTITUDE · TERRAIN",this.warningEl.classList.add("active")):this.warningEl.classList.remove("active"),_==="locked"?(this.lockBannerEl.textContent="LOCKED · [RMB / R] FIRE",this.lockBannerEl.className="lock-status-banner locked"):_==="locking"?(this.lockBannerEl.textContent="ACQUIRING LOCK...",this.lockBannerEl.className="lock-status-banner locking"):this.lockBannerEl.className="lock-status-banner";const P=Math.min(.85,(e.afterburner?.38:0)+Math.max(0,(e.gForce-3.5)*.1));this.vignetteEl.style.opacity=P.toFixed(2),this.drawRadar(p,g)}}class D0{camera;mode="chase";chasePos=new R;chaseLookAt=new R;chaseUp=new R(0,1,0);currentFov=62;initialized=!1;shakeTime=0;orbitAngle=.65;shockwaveTimer=0;shockwaveStrength=0;tmpTargetPos=new R;tmpLookTarget=new R;tmpUpTarget=new R;worldUp=new R(0,1,0);constructor(t){this.camera=new ze(62,t,.3,22e3)}toggleMode(){return this.mode=this.mode==="chase"?"cockpit":"chase",this.mode}setAspect(t){this.camera.aspect=t,this.camera.updateProjectionMatrix()}triggerShockwave(t=1){this.shockwaveStrength=Math.max(this.shockwaveStrength,t),this.shockwaveTimer=.42}reset(t){this.initialized=!1,this.shockwaveTimer=0,this.shockwaveStrength=0,this.update(.016,t,!1)}getAimWorldDirection(t,e,n){return n.set(t,e,.5).unproject(this.camera).sub(this.camera.position).normalize(),n}updateOrbit(t,e){this.orbitAngle+=t*.24;const n=19.5,i=4.6+Math.sin(this.orbitAngle*1.4)*1.4;this.camera.fov=52,this.camera.updateProjectionMatrix(),this.tmpTargetPos.copy(e.position).addScaledVector(e.right,Math.sin(this.orbitAngle)*n).addScaledVector(e.forward,-Math.cos(this.orbitAngle)*n).addScaledVector(this.worldUp,i),this.camera.position.copy(this.tmpTargetPos),this.camera.up.copy(this.worldUp),this.tmpLookTarget.copy(e.position).addScaledVector(this.worldUp,-1.2),this.camera.lookAt(this.tmpLookTarget),this.initialized=!1}update(t,e,n){this.shakeTime+=t,this.shockwaveTimer>0&&(this.shockwaveTimer=Math.max(0,this.shockwaveTimer-t));const i=this.shockwaveTimer/.42,r=Math.max(0,Math.min(1,(e.speedKmh-300)/2380)),a=this.mode==="cockpit"?72:60,o=i*6.5*this.shockwaveStrength,l=a+r*8.5+(e.afterburner?10:0)-(e.airbrake?3.5:0)+o;if(this.currentFov=me.damp(this.currentFov,l,7.2,t),this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix(),this.mode==="cockpit"){this.tmpTargetPos.copy(e.position).addScaledVector(e.up,.72).addScaledVector(e.forward,1.85),this.camera.position.copy(this.tmpTargetPos),this.camera.quaternion.copy(e.quaternion),e.afterburner&&n&&(this.camera.position.x+=Math.sin(this.shakeTime*57)*.008,this.camera.position.y+=Math.cos(this.shakeTime*63)*.008),this.chasePos.copy(e.position).addScaledVector(e.forward,-19.5).addScaledVector(e.up,5.2),this.chaseLookAt.copy(e.position).addScaledVector(e.forward,60),this.chaseUp.copy(e.up);return}const c=18.8+r*3.4+(e.afterburner?2.6:0)-(e.airbrake?1.8:0),h=5.1+r*.6;if(this.tmpTargetPos.copy(e.position).addScaledVector(e.forward,-c).addScaledVector(e.up,h),this.tmpLookTarget.copy(e.position).addScaledVector(e.forward,58).addScaledVector(e.up,1.4),this.tmpUpTarget.copy(e.up).lerp(this.worldUp,.58).normalize(),!this.initialized)this.chasePos.copy(this.tmpTargetPos),this.chaseLookAt.copy(this.tmpLookTarget),this.chaseUp.copy(this.tmpUpTarget),this.initialized=!0;else{const d=1-Math.exp(-10.5*t),u=1-Math.exp(-15*t),p=1-Math.exp(-7.5*t);this.chasePos.lerp(this.tmpTargetPos,d),this.chaseLookAt.lerp(this.tmpLookTarget,u),this.chaseUp.lerp(this.tmpUpTarget,p).normalize()}if(this.camera.position.copy(this.chasePos),n&&(e.afterburner||e.gForce>4.2||i>.01)){const d=(e.afterburner?.14:0)+Math.max(0,(e.gForce-4.2)*.035)+i*.55*this.shockwaveStrength;this.camera.position.x+=Math.sin(this.shakeTime*51)*d,this.camera.position.y+=Math.cos(this.shakeTime*67)*d}this.camera.up.copy(this.chaseUp),this.camera.lookAt(this.chaseLookAt)}}class I0{sunDirection=new R(.62,.24,-.75).normalize();sunLight;hemiLight;terrain;skyMesh;lakeMesh;waterNormalMap;cloudGroup=new Ke;clouds=[];cloudMatUniforms={uTime:{value:0},uSunColor:{value:new Lt("#fff5e0")},uShadeColor:{value:new Lt("#7f9abf")},uFogColor:{value:new Lt("#c9ddec")}};fogColor=new Lt("#c9ddec");cloudTime=0;constructor(t){t.fog=new ka(this.fogColor.getHex(),188e-6),this.hemiLight=new Ru("#a8d2ff","#274568",.92),t.add(this.hemiLight),this.sunLight=new zo("#ffefd4",2.8),this.sunLight.position.copy(this.sunDirection).multiplyScalar(2500),t.add(this.sunLight);const e=new zo("#74b0f0",.56);e.position.set(-this.sunDirection.x*1200,380,-this.sunDirection.z*1200),t.add(e);const n=new Ui(16e3,36,24),i=new Fe({side:Le,depthWrite:!1,fog:!1,uniforms:{uSunDir:{value:this.sunDirection.clone()},uZenithColor:{value:new Lt("#0d3b7d")},uMidColor:{value:new Lt("#4286cc")},uHorizonColor:{value:this.fogColor.clone()},uWarmHorizonColor:{value:new Lt("#f5ddc2")},uNadirColor:{value:new Lt("#233f58")},uSunColor:{value:new Lt("#fff7e6")}},vertexShader:`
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
      `});this.skyMesh=new Tt(n,i),this.skyMesh.frustumCulled=!1,t.add(this.skyMesh),this.waterNormalMap=M0(256);const r=new hn(14e3,14e3,1,1);r.rotateX(-Math.PI/2);const a=new en({color:"#114a63",metalness:.72,roughness:.12,normalMap:this.waterNormalMap,normalScale:new pt(.45,.45),envMapIntensity:1.2});this.lakeMesh=new Tt(r,a),this.lakeMesh.position.y=wn,t.add(this.lakeMesh),this.terrain=new b0,t.add(this.terrain.group),this.buildClouds(),t.add(this.cloudGroup)}getGroundHeight(t,e){return Math.max(wn,Pe(t,e))}createSeededRandom(t){let e=t>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}createCloudMaterial(t,e){return new Fe({transparent:!0,depthWrite:!1,uniforms:{uTime:this.cloudMatUniforms.uTime,uSunColor:this.cloudMatUniforms.uSunColor,uShadeColor:this.cloudMatUniforms.uShadeColor,uFogColor:this.cloudMatUniforms.uFogColor,uOpacity:{value:t},uSeed:{value:e}},vertexShader:`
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
      `})}buildClouds(){const t=this.createSeededRandom(5513),e=new hn(1,1),n=[{banks:10,puffsPerBank:3,minY:740,maxY:980,minScale:420,maxScale:740,opacity:.68,wrapRadius:5600},{banks:12,puffsPerBank:3,minY:1180,maxY:1580,minScale:560,maxScale:960,opacity:.66,wrapRadius:6800},{banks:8,puffsPerBank:2,minY:1860,maxY:2320,minScale:840,maxScale:1420,opacity:.44,wrapRadius:7800}];for(const i of n)for(let r=0;r<i.banks;r++){const a=(t()-.5)*i.wrapRadius*2,o=(t()-.5)*i.wrapRadius*2,l=i.minY+t()*(i.maxY-i.minY),c=7+t()*11;for(let h=0;h<i.puffsPerBank;h++){const d=this.createCloudMaterial(i.opacity*(.78+t()*.28),t()*20),u=new Tt(e,d),p=i.minScale+t()*(i.maxScale-i.minScale),g=p*(.34+t()*.14);u.scale.set(p,g,1),u.frustumCulled=!1;const _=a+(h===0?0:(t()-.5)*420),m=o+(h===0?0:(t()-.5)*320),f=l+(h===0?0:(t()-.5)*65);u.position.set(_,f,m),this.cloudGroup.add(u),this.clouds.push({mesh:u,baseY:f,speed:c,offsetX:_,offsetZ:m,wrapRadius:i.wrapRadius,radius:p*.34})}}}getCloudDensityAt(t){let e=0;for(let n=0;n<this.clouds.length;n++){const i=this.clouds[n],r=Math.abs(t.y-i.baseY);if(r>i.radius*.48)continue;const a=t.x-i.offsetX,o=t.z-i.offsetZ,l=a*a+o*o,c=i.radius*i.radius;if(l<c){const h=1-Math.sqrt(l)/i.radius,d=1-r/(i.radius*.48),u=h*d;u>e&&(e=u)}}return Math.min(1,e*1.45)}update(t,e){this.cloudTime+=t,this.cloudMatUniforms.uTime.value=this.cloudTime;const n=36/14e3;this.waterNormalMap.offset.x=(e.x*n+performance.now()*28e-6)%1,this.waterNormalMap.offset.y=(-e.z*n+performance.now()*19e-6)%1,this.skyMesh.position.set(e.x,0,e.z),this.lakeMesh.position.set(e.x,wn,e.z),this.terrain.update(e.x,e.z);for(let i=0;i<this.clouds.length;i++){const r=this.clouds[i];r.offsetX+=r.speed*t;const a=r.wrapRadius;let o=r.offsetX-e.x,l=r.offsetZ-e.z;o>a?r.offsetX-=a*2:o<-a&&(r.offsetX+=a*2),l>a?r.offsetZ-=a*2:l<-a&&(r.offsetZ+=a*2),r.mesh.position.set(r.offsetX,r.baseY,r.offsetZ)}}}class U0{state;keys=new Set;mouseLeftDown=!1;onCameraToggle;onMuteToggle;onFireMissile;onDeployFlare;onReset;onPauseToggle;onHelpToggle;onCobra;handleMouseMove=t=>{const e=window.innerWidth||1,n=window.innerHeight||1,i=28,r=Math.max(i,Math.min(e-i,t.clientX)),a=Math.max(i,Math.min(n-i,t.clientY));this.state.mousePxX=r,this.state.mousePxY=a,this.state.aimX=r/e*2-1,this.state.aimY=-(a/n*2-1)};handleMouseDown=t=>{this.state.active&&(t.button===0?(this.mouseLeftDown=!0,this.syncKeys()):t.button===2&&(t.preventDefault(),this.onFireMissile()))};handleMouseUp=t=>{t.button===0&&(this.mouseLeftDown=!1,this.syncKeys())};handleContextMenu=t=>{this.state.active&&t.preventDefault()};handleTouchMove=t=>{if(t.touches.length===0)return;const e=t.touches[0],n=window.innerWidth||1,i=window.innerHeight||1,r=28,a=Math.max(r,Math.min(n-r,e.clientX)),o=Math.max(r,Math.min(i-r,e.clientY));this.state.mousePxX=a,this.state.mousePxY=o,this.state.aimX=a/n*2-1,this.state.aimY=-(o/i*2-1)};handleKeyDown=t=>{const e=t.code;["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(e)&&t.preventDefault(),t.repeat||(e==="Escape"&&this.onPauseToggle(),e==="KeyH"&&this.onHelpToggle(),e==="KeyC"&&this.onCameraToggle(),e==="KeyV"&&this.onMuteToggle(),e==="KeyR"&&this.state.active&&this.onFireMissile(),e==="KeyF"&&this.state.active&&this.onDeployFlare(),e==="KeyX"&&this.state.active&&this.onCobra(),e==="Backspace"&&this.state.active&&this.onReset()),this.keys.add(e),this.syncKeys()};handleKeyUp=t=>{this.keys.delete(t.code),this.syncKeys()};handleBlur=()=>{this.keys.clear(),this.mouseLeftDown=!1,this.syncKeys()};handleResize=()=>{const t=window.innerWidth||1,e=window.innerHeight||1;this.state.mousePxX=(this.state.aimX*.5+.5)*t,this.state.mousePxY=(-this.state.aimY*.5+.5)*e};constructor(t){this.onCameraToggle=t.onCameraToggle,this.onMuteToggle=t.onMuteToggle,this.onFireMissile=t.onFireMissile,this.onDeployFlare=t.onDeployFlare,this.onReset=t.onReset,this.onPauseToggle=t.onPauseToggle,this.onHelpToggle=t.onHelpToggle,this.onCobra=t.onCobra;const e=window.innerWidth||1280,n=window.innerHeight||720;this.state={aimX:0,aimY:0,mousePxX:e*.5,mousePxY:n*.5,throttleUp:!1,throttleDown:!1,afterburner:!1,airbrake:!1,rollLeft:!1,rollRight:!1,yawLeft:!1,yawRight:!1,fireCannon:!1,active:!1},window.addEventListener("mousemove",this.handleMouseMove,{passive:!0}),window.addEventListener("mousedown",this.handleMouseDown),window.addEventListener("mouseup",this.handleMouseUp),window.addEventListener("contextmenu",this.handleContextMenu),window.addEventListener("touchmove",this.handleTouchMove,{passive:!0}),window.addEventListener("keydown",this.handleKeyDown),window.addEventListener("keyup",this.handleKeyUp),window.addEventListener("blur",this.handleBlur),window.addEventListener("resize",this.handleResize)}centerAim(){this.state.aimX=0,this.state.aimY=0,this.state.mousePxX=(window.innerWidth||1280)*.5,this.state.mousePxY=(window.innerHeight||720)*.5}setActive(t){this.state.active=t,t?this.centerAim():(this.mouseLeftDown=!1,this.state.fireCannon=!1)}syncKeys(){this.state.throttleUp=this.keys.has("KeyW")||this.keys.has("ArrowUp"),this.state.throttleDown=this.keys.has("KeyS")||this.keys.has("ArrowDown"),this.state.afterburner=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight"),this.state.airbrake=this.keys.has("ControlLeft")||this.keys.has("ControlRight"),this.state.rollLeft=this.keys.has("KeyA")||this.keys.has("ArrowLeft"),this.state.rollRight=this.keys.has("KeyD")||this.keys.has("ArrowRight"),this.state.yawLeft=this.keys.has("KeyQ"),this.state.yawRight=this.keys.has("KeyE"),this.state.fireCannon=this.mouseLeftDown||this.keys.has("Space")}dispose(){window.removeEventListener("mousemove",this.handleMouseMove),window.removeEventListener("mousedown",this.handleMouseDown),window.removeEventListener("mouseup",this.handleMouseUp),window.removeEventListener("contextmenu",this.handleContextMenu),window.removeEventListener("touchmove",this.handleTouchMove),window.removeEventListener("keydown",this.handleKeyDown),window.removeEventListener("keyup",this.handleKeyUp),window.removeEventListener("blur",this.handleBlur),window.removeEventListener("resize",this.handleResize)}}class F0{windPoints;windPos;windCount=190;windSpan=135;abPoints;abPos;abVel;abLife;abMaxLife;abCount=160;abCursor=0;debrisPoints;debrisPos;debrisVel;debrisLife;debrisMaxLife;debrisCount=240;debrisCursor=0;tmpVec=new R;constructor(t){this.windPos=new Float32Array(this.windCount*3);for(let l=0;l<this.windCount;l++)this.windPos[l*3]=(Math.random()-.5)*this.windSpan,this.windPos[l*3+1]=(Math.random()-.5)*this.windSpan*.65,this.windPos[l*3+2]=(Math.random()-.5)*this.windSpan;const e=new ve;e.setAttribute("position",new ue(this.windPos,3));const n=new Ws({color:"#eaf4ff",size:.48,transparent:!0,opacity:0,depthWrite:!1,blending:Ge,sizeAttenuation:!0});this.windPoints=new Ar(e,n),this.windPoints.frustumCulled=!1,t.add(this.windPoints),this.abPos=new Float32Array(this.abCount*3),this.abVel=new Float32Array(this.abCount*3),this.abLife=new Float32Array(this.abCount),this.abMaxLife=new Float32Array(this.abCount);for(let l=0;l<this.abCount;l++)this.abPos[l*3+1]=-99999,this.abLife[l]=99,this.abMaxLife[l]=.2;const i=new ve;i.setAttribute("position",new ue(this.abPos,3));const r=new Ws({color:"#ffd699",size:.68,transparent:!0,opacity:.85,depthWrite:!1,blending:Ge});this.abPoints=new Ar(i,r),this.abPoints.frustumCulled=!1,t.add(this.abPoints),this.debrisPos=new Float32Array(this.debrisCount*3),this.debrisVel=new Float32Array(this.debrisCount*3),this.debrisLife=new Float32Array(this.debrisCount),this.debrisMaxLife=new Float32Array(this.debrisCount);for(let l=0;l<this.debrisCount;l++)this.debrisPos[l*3+1]=-99999,this.debrisLife[l]=99,this.debrisMaxLife[l]=.6;const a=new ve;a.setAttribute("position",new ue(this.debrisPos,3));const o=new Ws({color:"#ffae52",size:.95,transparent:!0,opacity:.9,depthWrite:!1,blending:Ge});this.debrisPoints=new Ar(a,o),this.debrisPoints.frustumCulled=!1,t.add(this.debrisPoints)}emitAfterburnerSpark(t,e,n){const i=this.abCursor;this.abCursor=(this.abCursor+1)%this.abCount;const r=i*3;this.abPos[r]=t.x+(Math.random()-.5)*.45,this.abPos[r+1]=t.y+(Math.random()-.5)*.45,this.abPos[r+2]=t.z+(Math.random()-.5)*.45;const a=n*(.45+Math.random()*.35);this.abVel[r]=e.x*a+(Math.random()-.5)*8,this.abVel[r+1]=e.y*a+(Math.random()-.5)*8,this.abVel[r+2]=e.z*a+(Math.random()-.5)*8,this.abLife[i]=0,this.abMaxLife[i]=.16+Math.random()*.16}emitDebrisBurst(t,e,n=65){for(let i=0;i<e;i++){const r=this.debrisCursor;this.debrisCursor=(this.debrisCursor+1)%this.debrisCount;const a=r*3;this.debrisPos[a]=t.x,this.debrisPos[a+1]=t.y,this.debrisPos[a+2]=t.z,this.tmpVec.set(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1).normalize().multiplyScalar(n*(.35+Math.random()*.85)),this.debrisVel[a]=this.tmpVec.x,this.debrisVel[a+1]=this.tmpVec.y,this.debrisVel[a+2]=this.tmpVec.z,this.debrisLife[r]=0,this.debrisMaxLife[r]=.4+Math.random()*.65}}update(t,e,n,i,r,a,o,l){const c=this.windSpan*.5,h=this.windPoints.material,d=Math.max(0,Math.min(.62,(o-.18)*.65+(l?.2:0)));h.opacity+=(d-h.opacity)*Math.min(1,t*8);const u=n.x*.18,p=n.y*.18,g=n.z*.18;for(let m=0;m<this.windCount;m++){const f=m*3;this.windPos[f]-=u*t,this.windPos[f+1]-=p*t,this.windPos[f+2]-=g*t;let E=this.windPos[f]-e.x,y=this.windPos[f+1]-e.y,x=this.windPos[f+2]-e.z;E>c?this.windPos[f]-=this.windSpan:E<-c&&(this.windPos[f]+=this.windSpan),y>c*.65?this.windPos[f+1]-=this.windSpan*.65:y<-c*.65&&(this.windPos[f+1]+=this.windSpan*.65),x>c?this.windPos[f+2]-=this.windSpan:x<-c&&(this.windPos[f+2]+=this.windSpan)}if(this.windPoints.geometry.attributes.position.needsUpdate=!0,l){this.tmpVec.copy(r).multiplyScalar(-1);for(let m=0;m<3;m++){const f=m%2===0?-.68:.68,E=this.abPosTemp(i,r,a,f);this.emitAfterburnerSpark(E,this.tmpVec,95+o*80)}}for(let m=0;m<this.abCount;m++){if(this.abLife[m]>=this.abMaxLife[m])continue;this.abLife[m]+=t;const f=m*3;this.abLife[m]>=this.abMaxLife[m]?this.abPos[f+1]=-99999:(this.abPos[f]+=this.abVel[f]*t,this.abPos[f+1]+=this.abVel[f+1]*t,this.abPos[f+2]+=this.abVel[f+2]*t)}this.abPoints.geometry.attributes.position.needsUpdate=!0;const _=Math.pow(.45,t);for(let m=0;m<this.debrisCount;m++){if(this.debrisLife[m]>=this.debrisMaxLife[m])continue;this.debrisLife[m]+=t;const f=m*3;this.debrisLife[m]>=this.debrisMaxLife[m]?this.debrisPos[f+1]=-99999:(this.debrisVel[f]*=_,this.debrisVel[f+1]=this.debrisVel[f+1]*_-12*t,this.debrisVel[f+2]*=_,this.debrisPos[f]+=this.debrisVel[f]*t,this.debrisPos[f+1]+=this.debrisVel[f+1]*t,this.debrisPos[f+2]+=this.debrisVel[f+2]*t)}this.debrisPoints.geometry.attributes.position.needsUpdate=!0}abOriginScratch=new R;abPosTemp(t,e,n,i){return this.abOriginScratch.copy(t).addScaledVector(e,-6.2).addScaledVector(n,i)}clear(){for(let t=0;t<this.abCount;t++)this.abLife[t]=99,this.abPos[t*3+1]=-99999;for(let t=0;t<this.debrisCount;t++)this.debrisLife[t]=99,this.debrisPos[t*3+1]=-99999;this.abPoints.geometry.attributes.position.needsUpdate=!0,this.debrisPoints.geometry.attributes.position.needsUpdate=!0}}class N0{renderer;renderTarget=null;quadScene=new Hl;quadCamera=new Ya(-1,1,1,-1,0,1);material=null;enabled=!1;constructor(t,e,n){this.renderer=t;try{const i=t.getPixelRatio(),r=Math.max(1,Math.floor(e*i)),a=Math.max(1,Math.floor(n*i)),o=t.capabilities.isWebGL2&&!!t.extensions.get("EXT_color_buffer_float");this.renderTarget=new Fn(r,a,{minFilter:Ve,magFilter:Ve,format:Ye,type:o?Fi:cn,depthBuffer:!0,stencilBuffer:!1}),this.material=new Fe({uniforms:{tDiffuse:{value:this.renderTarget.texture},uRadialBlur:{value:0},uChroma:{value:0},uGVignette:{value:0},uNegG:{value:0},uSunGlare:{value:0},uSunPos:{value:new pt(.5,.5)},uCloudMist:{value:0},uBoomFlash:{value:0},uExposure:{value:1.08}},depthTest:!1,depthWrite:!1,vertexShader:`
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
        `});const l=new Tt(new hn(2,2),this.material);l.frustumCulled=!1,this.quadScene.add(l),t.toneMapping=yn,this.enabled=!0}catch{this.enabled=!1,this.renderTarget?.dispose(),this.renderTarget=null}}resize(t,e){if(!this.enabled||!this.renderTarget)return;const n=this.renderer.getPixelRatio();this.renderTarget.setSize(Math.max(1,Math.floor(t*n)),Math.max(1,Math.floor(e*n)))}render(t,e,n){if(!this.enabled||!this.renderTarget||!this.material){this.renderer.render(t,e);return}const i=this.material.uniforms;i.uRadialBlur.value=n.radialBlur,i.uChroma.value=n.chromaOffset,i.uGVignette.value=n.gVignette,i.uNegG.value=n.negGVignette,i.uSunGlare.value=n.sunGlare,i.uSunPos.value.set(n.sunScreenX,n.sunScreenY),i.uCloudMist.value=n.cloudMist,i.uBoomFlash.value=n.boomFlash,this.renderer.setRenderTarget(this.renderTarget),this.renderer.clear(),this.renderer.render(t,e),this.renderer.setRenderTarget(null),this.renderer.render(this.quadScene,this.quadCamera)}dispose(){this.renderTarget?.dispose(),this.material?.dispose()}}const gl=["VIPER-1","GHOST-2","RED-3","KRAIT-4","TALON-5","BANDIT-6"],oc="mach_break_records_v1";function O0(){try{const s=localStorage.getItem(oc);if(!s)return{highScore:0,bestWave:1};const t=JSON.parse(s);return{highScore:typeof t.highScore=="number"?t.highScore:0,bestWave:typeof t.bestWave=="number"?t.bestWave:1}}catch{return{highScore:0,bestWave:1}}}function B0(s){try{localStorage.setItem(oc,JSON.stringify(s))}catch{}}class k0{renderer;scene;environment;player;weapons;particles;postProcessor;cameraController;input;hud;audio;enemies=[];nextEnemyId=1;cannonFireCooldown=0;missileFireCooldown=0;waveClearDelay=0;waveBannerShowing=!1;gameOver=!1;lockTarget=null;lockProgress=0;lockState="none";rafId=null;lastTimestamp=0;started=!1;paused=!1;helpVisible=!1;records=O0();hitStopTimer=0;boomFlash=0;hitFlash=0;smoothCloudMist=0;aimDir=new R;tmpVec1=new R;tmpVec2=new R;tmpProj=new R;yawFwd=new R;yawRight=new R;camFwd=new R;sunWorldScratch=new R;rwrThreats=[];postParams={radialBlur:0,chromaOffset:0,gVignette:0,negGVignette:0,sunGlare:0,sunScreenX:.5,sunScreenY:.5,cloudMist:0,boomFlash:0};handleResize=()=>{const t=window.innerWidth||1,e=window.innerHeight||1;this.renderer.setSize(t,e),this.postProcessor.resize(t,e),this.cameraController.setAspect(t/e)};constructor(t,e){this.renderer=new g0({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.toneMapping=xl,this.renderer.toneMappingExposure=1.08,this.renderer.outputColorSpace=Ie,this.renderer.shadowMap.enabled=!1,this.scene=new Hl,this.environment=new I0(this.scene),this.player=new R0(this.scene,"f22"),this.weapons=new P0(this.scene),this.particles=new F0(this.scene),this.cameraController=new D0(window.innerWidth/(window.innerHeight||1)),this.cameraController.reset(this.player),this.postProcessor=new N0(this.renderer,window.innerWidth,window.innerHeight),this.audio=new v0,this.hud=new L0(e,this.player.jetId,this.records,{onSelectJet:n=>{this.player.setJetModel(n)},onStart:()=>this.start(),onRestart:()=>this.restart(),onResume:()=>this.setPaused(!1),onReturnHangar:()=>this.returnToHangar(),onToggleHelp:()=>this.toggleHelp(),onToggleMute:()=>{this.audio.unlock();const n=this.audio.toggleMute();this.hud.setMuted(n)}}),this.input=new U0({onCameraToggle:()=>{if(!this.started||this.paused||this.gameOver)return;const n=this.cameraController.toggleMode();this.hud.setCameraMode(n)},onMuteToggle:()=>{this.audio.unlock();const n=this.audio.toggleMute();this.hud.setMuted(n)},onFireMissile:()=>{this.paused||this.tryFireMissile()},onDeployFlare:()=>{this.paused||this.tryDeployFlare()},onReset:()=>{!this.started||this.paused||this.gameOver||(this.player.reset(!1),this.input.centerAim(),this.cameraController.reset(this.player))},onPauseToggle:()=>{if(this.helpVisible){this.setHelpVisible(!1);return}!this.started||this.gameOver||this.setPaused(!this.paused)},onHelpToggle:()=>{this.toggleHelp()},onCobra:()=>{!this.started||this.paused||this.gameOver||this.player.triggerCobra()&&this.cameraController.triggerShockwave(.6)}}),this.spawnWave(1),window.addEventListener("resize",this.handleResize),this.lastTimestamp=performance.now(),this.loop(this.lastTimestamp)}setPaused(t){this.paused=t,this.input.setActive(this.started&&!t&&!this.gameOver&&!this.helpVisible),this.hud.setPaused(t)}setHelpVisible(t){this.helpVisible=t,this.hud.setHelpVisible(t),this.started&&!this.gameOver&&this.input.setActive(!this.paused&&!t)}toggleHelp(){this.setHelpVisible(!this.helpVisible)}updateRecords(){let t=!1;return this.player.score>this.records.highScore&&(this.records.highScore=this.player.score,t=!0),this.player.wave>this.records.bestWave&&(this.records.bestWave=this.player.wave,t=!0),t&&(B0(this.records),this.hud.setRecords(this.records.highScore,this.records.bestWave)),t}start(){this.started=!0,this.paused=!1,this.helpVisible=!1,this.gameOver=!1,this.player.rig.root.visible=!0,this.input.setActive(!0),this.hud.setStarted(!0),this.hud.setPaused(!1),this.hud.setHelpVisible(!1),this.hud.hideGameOver(),this.hud.hideWaveBanner(),this.hud.setCameraMode(this.cameraController.mode),this.audio.unlock()}returnToHangar(){this.updateRecords();for(const t of this.enemies)t.dispose();this.enemies.length=0,this.weapons.clear(),this.particles.clear(),this.hitStopTimer=0,this.boomFlash=0,this.hitFlash=0,this.lockTarget=null,this.lockProgress=0,this.lockState="none",this.waveClearDelay=0,this.waveBannerShowing=!1,this.started=!1,this.paused=!1,this.helpVisible=!1,this.gameOver=!1,this.player.reset(!0),this.player.rig.root.visible=!0,this.player.rig.airframe.visible=!0,this.player.rig.cockpitFrame.visible=!1,this.input.setActive(!1),this.hud.setStarted(!1),this.hud.setPaused(!1),this.hud.setHelpVisible(!1),this.hud.hideGameOver(),this.hud.hideWaveBanner(),this.spawnWave(1)}restart(){for(const t of this.enemies)t.dispose();this.enemies.length=0,this.weapons.clear(),this.particles.clear(),this.hitStopTimer=0,this.boomFlash=0,this.hitFlash=0,this.lockTarget=null,this.lockProgress=0,this.lockState="none",this.waveClearDelay=0,this.waveBannerShowing=!1,this.paused=!1,this.helpVisible=!1,this.gameOver=!1,this.player.reset(!0),this.player.rig.root.visible=!0,this.input.centerAim(),this.input.setActive(!0),this.cameraController.reset(this.player),this.hud.setPaused(!1),this.hud.setHelpVisible(!1),this.hud.hideGameOver(),this.hud.hideWaveBanner(),this.spawnWave(1)}triggerGameOver(){if(this.gameOver)return;this.gameOver=!0,this.input.setActive(!1),this.player.rig.root.visible=!1,this.weapons.spawnExplosion(this.player.position,1.8),this.audio.playExplosion(),this.hud.hideWaveBanner();const t=this.updateRecords();this.hud.showGameOver(this.player.score,this.player.wave,this.player.kills,t)}spawnWave(t){const e=Math.min(8,t+1),n=["f22","f35","su57","j20"],i=Math.min(1.55,1+(t-1)*.08),r=Math.min(1.65,1+(t-1)*.1),a=new R(this.player.forward.x,0,this.player.forward.z);a.lengthSq()<.001&&a.set(0,0,-1),a.normalize();const o=new R(-a.z,0,a.x);for(let l=0;l<e;l++){const c=l%3,h=l%2===0?-1:1;let d=1750,u=0;c===0?(d=1280+Math.random()*680,u=(Math.random()-.5)*950):c===1?(d=1650+Math.random()*550,u=(Math.random()-.5)*420):(d=900+Math.random()*850,u=h*(950+Math.random()*620));const p=this.player.position.x+a.x*d+o.x*u,g=this.player.position.z+a.z*d+o.z*u,_=this.environment.getGroundHeight(p,g);let m=this.player.position.y;c===0?m=Math.max(_+80,Math.min(this.player.position.y-160,_+165)):c===1?m=Math.max(_+110,this.player.position.y+(Math.random()-.5)*80):m=Math.max(_+180,this.player.position.y+220+Math.random()*260);const f=new R(p,m,g),E=n[Math.floor(Math.random()*n.length)],y=gl[(t+l)%gl.length],x=new A0(this.scene,this.nextEnemyId++,E,f,y,{agilityScale:i,accuracyScale:r,wave:t});this.enemies.push(x)}}tryFireCannon(){this.player.cannonOverheated||this.cannonFireCooldown>0||(this.cannonFireCooldown=.068,this.player.addCannonHeat(.036),this.player.rig.triggerMuzzleFlash(),this.player.rig.muzzleAnchor.getWorldPosition(this.tmpVec1),this.tmpVec2.copy(this.player.forward),this.tmpVec2.x+=(Math.random()-.5)*.008,this.tmpVec2.y+=(Math.random()-.5)*.008,this.tmpVec2.z+=(Math.random()-.5)*.008,this.tmpVec2.normalize(),this.weapons.spawnBullet(this.tmpVec1,this.tmpVec2,this.player.velocity,!0),this.audio.playCannon())}tryFireMissile(){!this.started||this.missileFireCooldown>0||this.lockState!=="locked"||!this.lockTarget||!this.lockTarget.alive||this.player.consumeMissile()&&(this.missileFireCooldown=.65,this.tmpVec1.copy(this.player.position).addScaledVector(this.player.up,-.7).addScaledVector(this.player.forward,2.5),this.weapons.spawnMissile(this.tmpVec1,this.player.forward,this.player.velocity.length(),this.lockTarget,!0),this.audio.playMissileLaunch())}tryDeployFlare(){!this.started||this.gameOver||this.player.consumeFlare()&&(this.weapons.spawnFlares(this.player.position,this.player.right,this.player.forward,this.player.velocity,!0),this.audio.playFlare())}updateLockOn(t){const e=window.innerWidth||1,n=window.innerHeight||1,i=Math.cos(me.degToRad(this.player.spec.lockConeDeg)),r=this.player.spec.lockRange;let a=null,o=-1/0,l=null,c=1/0;for(const u of this.enemies){if(!u.alive)continue;this.tmpVec1.copy(u.position).sub(this.player.position);const p=this.tmpVec1.length();if(p<c&&(c=p,l=u),p<=r&&p>80){const g=this.tmpVec1.normalize().dot(this.player.forward);if(g>=i){const _=g*1e3-p*.15;_>o&&(o=_,a=u)}}}a&&this.started?(this.lockTarget===a?this.lockProgress=Math.min(1,this.lockProgress+t/this.player.spec.lockTime):(this.lockTarget=a,this.lockProgress=.08),this.lockState=this.lockProgress>=1?"locked":"locking"):(this.lockTarget=null,this.lockProgress=0,this.lockState="none");const h=[];for(const u of this.enemies){if(!u.alive)continue;this.tmpVec1.copy(u.position).sub(this.player.position);const p=this.tmpVec1.length();this.tmpProj.copy(u.position).project(this.cameraController.camera);const g=this.tmpProj.z>-1&&this.tmpProj.z<1,_=(this.tmpProj.x*.5+.5)*e,m=(-this.tmpProj.y*.5+.5)*n,f=this.tmpVec1.dot(this.player.right),E=this.tmpVec1.dot(this.player.up),y=Math.atan2(f,E);let x="searching";u===this.lockTarget&&(x=this.lockState==="locked"?"locked":"locking"),h.push({id:u.id,callsign:u.callsign,screenX:_,screenY:m,distanceM:p,hpRatio:u.hp/u.maxHp,lockState:x,visible:g,edgeAngle:y})}let d={x:0,y:0,visible:!1};if(l&&c<1600){const u=c/ac;this.tmpVec1.copy(l.position).addScaledVector(l.velocity,u),this.tmpProj.copy(this.tmpVec1).project(this.cameraController.camera),this.tmpProj.z>-1&&this.tmpProj.z<1&&(d={x:(this.tmpProj.x*.5+.5)*e,y:(-this.tmpProj.y*.5+.5)*n,visible:!0})}return{targetItems:h,lead:d}}checkCollisions(){for(let t=this.weapons.bullets.length-1;t>=0;t--){const e=this.weapons.bullets[t];if(e.fromPlayer){let n=!1;for(const i of this.enemies)if(i.alive&&e.position.distanceToSquared(i.position)<256){this.weapons.spawnHitSpark(e.position);const r=i.applyDamage(e.damage);this.audio.playHit(),this.tmpProj.copy(i.position).project(this.cameraController.camera),this.hud.flashHitMarker((this.tmpProj.x*.5+.5)*(window.innerWidth||1),(-this.tmpProj.y*.5+.5)*(window.innerHeight||1)),r?(this.player.score+=150,this.player.kills++,this.weapons.spawnExplosion(i.position,1.55),this.particles.emitDebrisBurst(i.position,32,85),this.audio.playExplosion(),this.hitStopTimer=.14,this.cameraController.triggerShockwave(.85)):this.particles.emitDebrisBurst(e.position,6,40),n=!0;break}n&&(this.scene.remove(e.mesh),this.weapons.bullets.splice(t,1))}else if(this.started&&!this.gameOver&&e.position.distanceToSquared(this.player.position)<100){const n=e.damage*this.player.spec.armorMultiplier;this.player.hp=Math.max(0,this.player.hp-n),this.hitFlash=Math.min(1,this.hitFlash+.55),this.weapons.spawnHitSpark(e.position),this.scene.remove(e.mesh),this.weapons.bullets.splice(t,1),this.player.hp<=0&&this.triggerGameOver()}}for(let t=this.weapons.missiles.length-1;t>=0;t--){const e=this.weapons.missiles[t];if(e.fromPlayer){let n=!1;for(const i of this.enemies)if(i.alive&&e.position.distanceToSquared(i.position)<484){i.applyDamage(120),this.player.score+=250,this.player.kills++,this.weapons.spawnExplosion(i.position,1.85),this.particles.emitDebrisBurst(i.position,44,110),this.audio.playExplosion(),this.hitStopTimer=.15,this.cameraController.triggerShockwave(1),this.tmpProj.copy(i.position).project(this.cameraController.camera),this.hud.flashHitMarker((this.tmpProj.x*.5+.5)*(window.innerWidth||1),(-this.tmpProj.y*.5+.5)*(window.innerHeight||1)),n=!0;break}n&&(this.scene.remove(e.mesh),this.weapons.missiles.splice(t,1))}else if(this.started&&!this.gameOver&&!e.flareDistracted&&e.position.distanceToSquared(this.player.position)<196){const n=28*this.player.spec.armorMultiplier;this.player.hp=Math.max(0,this.player.hp-n),this.hitFlash=.9,this.cameraController.triggerShockwave(.9),this.weapons.spawnExplosion(this.player.position,.9),this.particles.emitDebrisBurst(this.player.position,22,65),this.audio.playExplosion(),this.scene.remove(e.mesh),this.weapons.missiles.splice(t,1),this.player.hp<=0&&this.triggerGameOver()}else e.position.y<this.environment.getGroundHeight(e.position.x,e.position.z)&&(this.weapons.spawnExplosion(e.position,.72),this.scene.remove(e.mesh),this.weapons.missiles.splice(t,1))}}loop=t=>{this.rafId=requestAnimationFrame(this.loop);const e=(t-this.lastTimestamp)/1e3;this.lastTimestamp=t;const n=Math.min(Math.max(e,.001),.05);if(this.started&&(this.paused||this.helpVisible&&!this.gameOver)){this.postProcessor.render(this.scene,this.cameraController.camera,this.postParams);return}let i=n;this.hitStopTimer>0&&(this.hitStopTimer=Math.max(0,this.hitStopTimer-n),i=n*.18),this.boomFlash=Math.max(0,this.boomFlash-n*2.4),this.hitFlash=Math.max(0,this.hitFlash-n*3.2),this.cannonFireCooldown=Math.max(0,this.cannonFireCooldown-i),this.missileFireCooldown=Math.max(0,this.missileFireCooldown-i),this.cameraController.getAimWorldDirection(this.input.state.aimX,this.input.state.aimY,this.aimDir);const r=this.started&&this.cameraController.mode==="cockpit",a=this.player.update(i,this.input.state,this.aimDir,r);a.justBrokeMach1&&(this.audio.playSonicBoom(),this.cameraController.triggerShockwave(1.1),this.boomFlash=1),this.started&&!this.gameOver&&this.input.state.fireCannon&&this.tryFireCannon();let o=0;for(const v of this.enemies){if(!v.alive)continue;o++;let P=null;for(const U of this.weapons.missiles)if(U.fromPlayer&&!U.flareDistracted&&U.target===v){const V=U.position.distanceTo(v.position);(P===null||V<P)&&(P=V)}const I=v.update(i,this.player.position,this.player.velocity,this.player.forward,P);this.started&&!this.gameOver&&I&&(I.deployFlare&&this.weapons.spawnFlares(v.position,v.right,v.forward,v.velocity,!1),I.firePrimary&&(v.rig.muzzleAnchor.getWorldPosition(this.tmpVec1),this.weapons.spawnBullet(this.tmpVec1,v.forward,v.velocity,!1)),I.fireMissile&&this.weapons.spawnMissile(v.position,v.forward,v.velocity.length(),{position:this.player.position,velocity:this.player.velocity,alive:!0},!1))}this.started&&!this.gameOver&&o===0&&(this.waveBannerShowing||(this.waveBannerShowing=!0,this.hud.showWaveBanner(`WAVE ${this.player.wave} CLEARED`,"REARMING · +30 HP · +3 MSL · +4 FLARES")),this.waveClearDelay+=i,this.waveClearDelay>=2.8&&(this.waveClearDelay=0,this.waveBannerShowing=!1,this.hud.hideWaveBanner(),this.player.wave++,this.player.resupplyWave(),this.spawnWave(this.player.wave))),this.weapons.update(i),this.checkCollisions(),this.started?this.cameraController.update(i,this.player,this.started):this.cameraController.updateOrbit(i,this.player),this.environment.update(i,this.player.position);const l=window.innerWidth||1,c=window.innerHeight||1;this.tmpVec1.copy(this.player.position).addScaledVector(this.player.forward,260),this.tmpProj.copy(this.tmpVec1).project(this.cameraController.camera);const h=this.tmpProj.z>-1&&this.tmpProj.z<1,d=(this.tmpProj.x*.5+.5)*l,u=(-this.tmpProj.y*.5+.5)*c;this.tmpVec1.copy(this.player.position).addScaledVector(this.player.velocity,1.4),this.tmpProj.copy(this.tmpVec1).project(this.cameraController.camera);const p=this.tmpProj.z>-1&&this.tmpProj.z<1,g=(this.tmpProj.x*.5+.5)*l,_=(-this.tmpProj.y*.5+.5)*c,{targetItems:m,lead:f}=this.updateLockOn(i),E=[];this.yawFwd.set(this.player.forward.x,0,this.player.forward.z).normalize(),this.yawRight.set(-this.yawFwd.z,0,this.yawFwd.x);const y=this.yawFwd,x=this.yawRight;for(const v of this.enemies)v.alive&&(this.tmpVec1.copy(v.position).sub(this.player.position),E.push({relX:this.tmpVec1.dot(x),relZ:-this.tmpVec1.dot(y),kind:"enemy"}));const L=Math.max(0,Math.min(1,(a.speedKmh-this.player.spec.minSpeedKmh)/(this.player.spec.maxAbSpeedKmh-this.player.spec.minSpeedKmh)));this.particles.update(i,this.cameraController.camera.position,this.player.velocity,this.player.position,this.player.forward,this.player.right,L,this.started&&a.afterburner);let C=!1;this.rwrThreats.length=0;for(const v of this.weapons.missiles)if(!v.fromPlayer&&!v.flareDistracted){C=!0,this.tmpVec1.copy(v.position).sub(this.player.position);const P=this.tmpVec1.dot(x),I=-this.tmpVec1.dot(y);E.push({relX:P,relZ:I,kind:"missile"}),this.rwrThreats.push({angleRad:Math.atan2(P,-I)})}if(this.hud.update(n,a,this.input.state.mousePxX,this.input.state.mousePxY,d,u,h,g,_,p,m,f,E,this.player.spec.lockRange,this.lockState,C,this.rwrThreats),this.started){const v=Math.max(0,Math.min(1,a.altitudeM/4200));this.audio.update(n,L,a.throttle,a.afterburner,r,this.lockState,C,a.gpwsWarning,v)}const A=this.started?this.environment.getCloudDensityAt(this.cameraController.camera.position):0;this.smoothCloudMist=me.damp(this.smoothCloudMist,A,5.5,n),this.cameraController.camera.getWorldDirection(this.camFwd);const D=this.camFwd.dot(this.environment.sunDirection),S=D>.35?Math.pow((D-.35)/.65,2):0;this.sunWorldScratch.copy(this.cameraController.camera.position).addScaledVector(this.environment.sunDirection,8e3).project(this.cameraController.camera),this.postParams.radialBlur=this.started?Math.min(1,Math.max(0,(L-.42)*1.1)+(a.afterburner?.38:0)+(a.supersonic?.32:0)):0,this.postParams.chromaOffset=this.started?Math.min(1,(a.afterburner?.25:0)+(a.supersonic?.35:0)+this.boomFlash*.85):0,this.postParams.gVignette=this.started?Math.min(1,Math.max(0,(a.gForce-3)*.16)+(a.cobraActive?.45:0)):0,this.postParams.negGVignette=Math.min(1,Math.max(0,-a.gForce*.42)+this.hitFlash*.72),this.postParams.sunGlare=S,this.postParams.sunScreenX=this.sunWorldScratch.x*.5+.5,this.postParams.sunScreenY=this.sunWorldScratch.y*.5+.5,this.postParams.cloudMist=this.smoothCloudMist,this.postParams.boomFlash=this.boomFlash,this.postProcessor.render(this.scene,this.cameraController.camera,this.postParams)};dispose(){this.rafId!==null&&cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.handleResize),this.input.dispose(),this.audio.dispose(),this.weapons.clear(),this.particles.clear(),this.postProcessor.dispose();for(const t of this.enemies)t.dispose();this.renderer.dispose()}}const z0=document.getElementById("game-canvas"),V0=document.getElementById("hud-root");new k0(z0,V0);
