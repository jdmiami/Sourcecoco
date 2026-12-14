(()=>{/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Sp=0,d0=1,wp=2;var Of=1,Dh=2,Ai=3,hi=0,nn=1,xt=2,as=0,lr=1,p0=2,m0=3,g0=4,Tp=5,Is=100,Ap=101,Ep=102,Rp=103,Cp=104,Ip=200,Pp=201,Lp=202,Dp=203,ml=204,gl=205,Np=206,Up=207,Fp=208,Op=209,Bp=210,zp=211,kp=212,Vp=213,Hp=214,xl=0,_l=1,yl=2,dr=3,vl=4,Ml=5,bl=6,Sl=7,Nh=0,Gp=1,Wp=2,cs=0,Xp=1,qp=2,Yp=3,Uh=4,Zp=5,$p=6,Kp=7,x0="attached",Jp="detached",Bf=300,pr=301,mr=302,wl=303,Tl=304,ic=306,Ds=1e3,Ri=1001,po=1002,gn=1003,Fh=1004;var or=1005;var An=1006,oo=1007;var li=1008;var Pi=1009,zf=1010,kf=1011,mo=1012,Oh=1013,Li=1014,ei=1015,zs=1016,Bh=1017,zh=1018,gr=1020,Vf=35902,Hf=1021,Gf=1022,kn=1023,Wf=1024,Xf=1025,hr=1026,xr=1027,kh=1028,Vh=1029,qf=1030,Hh=1031;var Gh=1033,ba=33776,Sa=33777,wa=33778,Ta=33779,Al=35840,El=35841,Rl=35842,Cl=35843,Il=36196,Pl=37492,Ll=37496,Dl=37808,Nl=37809,Ul=37810,Fl=37811,Ol=37812,Bl=37813,zl=37814,kl=37815,Vl=37816,Hl=37817,Gl=37818,Wl=37819,Xl=37820,ql=37821,Aa=36492,Yl=36494,Zl=36495,Yf=36283,$l=36284,Kl=36285,Jl=36286;var _r=2300,yr=2301,Nc=2302,_0=2400,y0=2401,v0=2402,jp=2500;var Zf=0,sc=1,Io=2,Qp=3200,em=3201;var Wh=0,tm=1,rs="",Ut="srgb",xn="srgb-linear",rc="linear",bt="srgb";var Xs=7680;var M0=519,nm=512,im=513,sm=514,$f=515,rm=516,om=517,am=518,cm=519,jl=35044,Po=35048;var b0="300 es",Ci=2e3,Ea=2001,ls=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],S0=1234567,ao=Math.PI/180,vr=180/Math.PI;function Vn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[t&63|128]+pn[t>>8&255]+"-"+pn[t>>16&255]+pn[t>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function tn(i,e,t){return Math.max(e,Math.min(t,i))}function Xh(i,e){return(i%e+e)%e}function lm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function hm(i,e,t){return i!==e?(t-i)/(e-i):0}function co(i,e,t){return(1-t)*i+t*e}function um(i,e,t,n){return co(i,e,1-Math.exp(-t*n))}function fm(i,e=1){return e-Math.abs(Xh(i,e*2)-e)}function dm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function pm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function mm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function gm(i,e){return i+Math.random()*(e-i)}function xm(i){return i*(.5-Math.random())}function _m(i){i!==void 0&&(S0=i);let e=S0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ym(i){return i*ao}function vm(i){return i*vr}function Mm(i){return(i&i-1)===0&&i!==0}function bm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Sm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function wm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*m,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*m,a*l);break;case"ZYZ":i.set(c*m,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function vt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Bi={DEG2RAD:ao,RAD2DEG:vr,generateUUID:Vn,clamp:tn,euclideanModulo:Xh,mapLinear:lm,inverseLerp:hm,lerp:co,damp:um,pingpong:fm,smoothstep:dm,smootherstep:pm,randInt:mm,randFloat:gm,randFloatSpread:xm,seededRandom:_m,degToRad:ym,radToDeg:vm,isPowerOfTwo:Mm,ceilPowerOfTwo:bm,floorPowerOfTwo:Sm,setQuaternionFromProperEuler:wm,normalize:vt,denormalize:Qn},Ne=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rt=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],_=s[0],g=s[3],p=s[6],M=s[1],y=s[4],x=s[7],C=s[2],w=s[5],A=s[8];return r[0]=o*_+a*M+c*C,r[3]=o*g+a*y+c*w,r[6]=o*p+a*x+c*A,r[1]=l*_+h*M+u*C,r[4]=l*g+h*y+u*w,r[7]=l*p+h*x+u*A,r[2]=f*_+d*M+m*C,r[5]=f*g+d*y+m*w,r[8]=f*p+d*x+m*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,m=t*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=u*_,e[1]=(s*l-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=f*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=d*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Uc.makeScale(e,t)),this}rotate(e){return this.premultiply(Uc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Uc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Uc=new rt;function Kf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function go(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Tm(){let i=go("canvas");return i.style.display="block",i}var w0={};function so(i){i in w0||(w0[i]=!0,console.warn(i))}function Am(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Em(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Rm(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var ut={enabled:!0,workingColorSpace:xn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===bt&&(i.r=Ii(i.r),i.g=Ii(i.g),i.b=Ii(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===bt&&(i.r=ur(i.r),i.g=ur(i.g),i.b=ur(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===rs?rc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ur(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var T0=[.64,.33,.3,.6,.15,.06],A0=[.2126,.7152,.0722],E0=[.3127,.329],R0=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),C0=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ut.define({[xn]:{primaries:T0,whitePoint:E0,transfer:rc,toXYZ:R0,fromXYZ:C0,luminanceCoefficients:A0,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:T0,whitePoint:E0,transfer:bt,toXYZ:R0,fromXYZ:C0,luminanceCoefficients:A0,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}});var qs,Ql=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{qs===void 0&&(qs=go("canvas")),qs.width=e.width,qs.height=e.height;let n=qs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=qs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=go("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ii(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ii(t[n]/255)*255):t[n]=Ii(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Cm=0,Ra=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=Vn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Fc(s[o].image)):r.push(Fc(s[o]))}else r=Fc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Fc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ql.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Im=0,sn=class i extends ls{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ri,s=Ri,r=An,o=li,a=kn,c=Pi,l=i.DEFAULT_ANISOTROPY,h=rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=Vn(),this.name="",this.source=new Ra(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ds:e.x=e.x-Math.floor(e.x);break;case Ri:e.x=e.x<0?0:1;break;case po:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ds:e.y=e.y-Math.floor(e.y);break;case Ri:e.y=e.y<0?0:1;break;case po:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=Bf;sn.DEFAULT_ANISOTROPY=1;var dt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,x=(d+1)/2,C=(p+1)/2,w=(h+f)/4,A=(u+_)/4,T=(m+g)/4;return y>x&&y>C?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=w/n,r=A/n):x>C?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=w/s,r=T/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=A/r,s=T/r),this.set(n,s,r,t),this}let M=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(u-_)/M,this.z=(f-h)/M,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},eh=class extends ls{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new sn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ra(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ti=class extends eh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ca=class extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var th=class extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ct=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],m=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=_;return}if(u!==_||c!==f||l!==d||h!==m){let g=1-a,p=c*f+l*d+h*m+u*_,M=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let C=Math.sqrt(y),w=Math.atan2(C,p*M);g=Math.sin(g*w)/C,a=Math.sin(a*w)/C}let x=a*M;if(c=c*g+f*x,l=l*g+d*x,h=h*g+m*x,u=u*g+_*x,g===1-a){let C=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=C,l*=C,h*=C,u*=C}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+h*u+c*d-l*f,e[t+1]=c*m+h*f+l*u-a*d,e[t+2]=l*m+h*d+a*f-c*u,e[t+3]=h*m-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(I0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(I0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Oc.copy(this).projectOnVector(e),this.sub(Oc)}reflect(e){return this.sub(Oc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Oc=new D,I0=new ct,Hn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Kn):Kn.fromBufferAttribute(r,o),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qo.copy(n.boundingBox)),qo.applyMatrix4(e.matrixWorld),this.union(qo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Kr),Yo.subVectors(this.max,Kr),Ys.subVectors(e.a,Kr),Zs.subVectors(e.b,Kr),$s.subVectors(e.c,Kr),Qi.subVectors(Zs,Ys),es.subVectors($s,Zs),Ss.subVectors(Ys,$s);let t=[0,-Qi.z,Qi.y,0,-es.z,es.y,0,-Ss.z,Ss.y,Qi.z,0,-Qi.x,es.z,0,-es.x,Ss.z,0,-Ss.x,-Qi.y,Qi.x,0,-es.y,es.x,0,-Ss.y,Ss.x,0];return!Bc(t,Ys,Zs,$s,Yo)||(t=[1,0,0,0,1,0,0,0,1],!Bc(t,Ys,Zs,$s,Yo))?!1:(Zo.crossVectors(Qi,es),t=[Zo.x,Zo.y,Zo.z],Bc(t,Ys,Zs,$s,Yo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},vi=[new D,new D,new D,new D,new D,new D,new D,new D],Kn=new D,qo=new Hn,Ys=new D,Zs=new D,$s=new D,Qi=new D,es=new D,Ss=new D,Kr=new D,Yo=new D,Zo=new D,ws=new D;function Bc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ws.fromArray(i,r);let a=s.x*Math.abs(ws.x)+s.y*Math.abs(ws.y)+s.z*Math.abs(ws.z),c=e.dot(ws),l=t.dot(ws),h=n.dot(ws);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Pm=new Hn,Jr=new D,zc=new D,Nn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Pm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Jr.subVectors(e,this.center);let t=Jr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Jr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Jr.copy(e.center).add(zc)),this.expandByPoint(Jr.copy(e.center).sub(zc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Mi=new D,kc=new D,$o=new D,ts=new D,Vc=new D,Ko=new D,Hc=new D,Mr=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mi.copy(this.origin).addScaledVector(this.direction,t),Mi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){kc.copy(e).add(t).multiplyScalar(.5),$o.copy(t).sub(e).normalize(),ts.copy(this.origin).sub(kc);let r=e.distanceTo(t)*.5,o=-this.direction.dot($o),a=ts.dot(this.direction),c=-ts.dot($o),l=ts.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*c-a,f=o*a-c,m=r*h,u>=0)if(f>=-m)if(f<=m){let _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(kc).addScaledVector($o,f),d}intersectSphere(e,t){Mi.subVectors(e.center,this.origin);let n=Mi.dot(this.direction),s=Mi.dot(Mi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Mi)!==null}intersectTriangle(e,t,n,s,r){Vc.subVectors(t,e),Ko.subVectors(n,e),Hc.crossVectors(Vc,Ko);let o=this.direction.dot(Hc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ts.subVectors(this.origin,e);let c=a*this.direction.dot(Ko.crossVectors(ts,Ko));if(c<0)return null;let l=a*this.direction.dot(Vc.cross(ts));if(l<0||c+l>o)return null;let h=-a*ts.dot(Hc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qe=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,f,d,m,_,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,f,d,m,_,g)}set(e,t,n,s,r,o,a,c,l,h,u,f,d,m,_,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ks.setFromMatrixColumn(e,0).length(),r=1/Ks.setFromMatrixColumn(e,1).length(),o=1/Ks.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,m=a*h,_=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+m*l,t[5]=f-_*l,t[9]=-a*c,t[2]=_-f*l,t[6]=m+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,m=l*h,_=l*u;t[0]=f+_*a,t[4]=m*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=_+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,m=l*h,_=l*u;t[0]=f-_*a,t[4]=-o*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=_-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,m=a*h,_=a*u;t[0]=c*h,t[4]=m*l-d,t[8]=f*l+_,t[1]=c*u,t[5]=_*l+f,t[9]=d*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,m=a*c,_=a*l;t[0]=c*h,t[4]=_-f*u,t[8]=m*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+m,t[10]=f-_*u}else if(e.order==="XZY"){let f=o*c,d=o*l,m=a*c,_=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+_,t[5]=o*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lm,e,Dm)}lookAt(e,t,n){let s=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),ns.crossVectors(n,Ln),ns.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),ns.crossVectors(n,Ln)),ns.normalize(),Jo.crossVectors(Ln,ns),s[0]=ns.x,s[4]=Jo.x,s[8]=Ln.x,s[1]=ns.y,s[5]=Jo.y,s[9]=Ln.y,s[2]=ns.z,s[6]=Jo.z,s[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],_=n[6],g=n[10],p=n[14],M=n[3],y=n[7],x=n[11],C=n[15],w=s[0],A=s[4],T=s[8],S=s[12],v=s[1],P=s[5],O=s[9],F=s[13],Z=s[2],q=s[6],K=s[10],$=s[14],G=s[3],he=s[7],Me=s[11],W=s[15];return r[0]=o*w+a*v+c*Z+l*G,r[4]=o*A+a*P+c*q+l*he,r[8]=o*T+a*O+c*K+l*Me,r[12]=o*S+a*F+c*$+l*W,r[1]=h*w+u*v+f*Z+d*G,r[5]=h*A+u*P+f*q+d*he,r[9]=h*T+u*O+f*K+d*Me,r[13]=h*S+u*F+f*$+d*W,r[2]=m*w+_*v+g*Z+p*G,r[6]=m*A+_*P+g*q+p*he,r[10]=m*T+_*O+g*K+p*Me,r[14]=m*S+_*F+g*$+p*W,r[3]=M*w+y*v+x*Z+C*G,r[7]=M*A+y*P+x*q+C*he,r[11]=M*T+y*O+x*K+C*Me,r[15]=M*S+y*F+x*$+C*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],_=e[7],g=e[11],p=e[15];return m*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+_*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+g*(+t*l*u-t*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-t*c*u+t*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],_=e[13],g=e[14],p=e[15],M=u*g*l-_*f*l+_*c*d-a*g*d-u*c*p+a*f*p,y=m*f*l-h*g*l-m*c*d+o*g*d+h*c*p-o*f*p,x=h*_*l-m*u*l+m*a*d-o*_*d-h*a*p+o*u*p,C=m*u*c-h*_*c-m*a*f+o*_*f+h*a*g-o*u*g,w=t*M+n*y+s*x+r*C;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/w;return e[0]=M*A,e[1]=(_*f*r-u*g*r-_*s*d+n*g*d+u*s*p-n*f*p)*A,e[2]=(a*g*r-_*c*r+_*s*l-n*g*l-a*s*p+n*c*p)*A,e[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*A,e[4]=y*A,e[5]=(h*g*r-m*f*r+m*s*d-t*g*d-h*s*p+t*f*p)*A,e[6]=(m*c*r-o*g*r-m*s*l+t*g*l+o*s*p-t*c*p)*A,e[7]=(o*f*r-h*c*r+h*s*l-t*f*l-o*s*d+t*c*d)*A,e[8]=x*A,e[9]=(m*u*r-h*_*r-m*n*d+t*_*d+h*n*p-t*u*p)*A,e[10]=(o*_*r-m*a*r+m*n*l-t*_*l-o*n*p+t*a*p)*A,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*d-t*a*d)*A,e[12]=C*A,e[13]=(h*_*s-m*u*s+m*n*f-t*_*f-h*n*g+t*u*g)*A,e[14]=(m*a*s-o*_*s-m*n*c+t*_*c+o*n*g-t*a*g)*A,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*f+t*a*f)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,m=r*u,_=o*h,g=o*u,p=a*u,M=c*l,y=c*h,x=c*u,C=n.x,w=n.y,A=n.z;return s[0]=(1-(_+p))*C,s[1]=(d+x)*C,s[2]=(m-y)*C,s[3]=0,s[4]=(d-x)*w,s[5]=(1-(f+p))*w,s[6]=(g+M)*w,s[7]=0,s[8]=(m+y)*A,s[9]=(g-M)*A,s[10]=(1-(f+_))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ks.set(s[0],s[1],s[2]).length(),o=Ks.set(s[4],s[5],s[6]).length(),a=Ks.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Jn.copy(this);let l=1/r,h=1/o,u=1/a;return Jn.elements[0]*=l,Jn.elements[1]*=l,Jn.elements[2]*=l,Jn.elements[4]*=h,Jn.elements[5]*=h,Jn.elements[6]*=h,Jn.elements[8]*=u,Jn.elements[9]*=u,Jn.elements[10]*=u,t.setFromRotationMatrix(Jn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Ci){let c=this.elements,l=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),d,m;if(a===Ci)d=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Ea)d=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Ci){let c=this.elements,l=1/(t-e),h=1/(n-s),u=1/(o-r),f=(t+e)*l,d=(n+s)*h,m,_;if(a===Ci)m=(o+r)*u,_=-2*u;else if(a===Ea)m=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=_,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ks=new D,Jn=new Qe,Lm=new D(0,0,0),Dm=new D(1,1,1),ns=new D,Jo=new D,Ln=new D,P0=new Qe,L0=new ct,$t=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(tn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-tn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(tn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-tn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(tn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-tn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return P0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(P0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return L0.setFromEuler(this),this.setFromQuaternion(L0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$t.DEFAULT_ORDER="XYZ";var Ia=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Nm=0,D0=new D,Js=new ct,bi=new Qe,jo=new D,jr=new D,Um=new D,Fm=new ct,N0=new D(1,0,0),U0=new D(0,1,0),F0=new D(0,0,1),O0={type:"added"},Om={type:"removed"},js={type:"childadded",child:null},Gc={type:"childremoved",child:null},Mt=class i extends ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=Vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new $t,n=new ct,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qe},normalMatrix:{value:new rt}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Js.setFromAxisAngle(e,t),this.quaternion.multiply(Js),this}rotateOnWorldAxis(e,t){return Js.setFromAxisAngle(e,t),this.quaternion.premultiply(Js),this}rotateX(e){return this.rotateOnAxis(N0,e)}rotateY(e){return this.rotateOnAxis(U0,e)}rotateZ(e){return this.rotateOnAxis(F0,e)}translateOnAxis(e,t){return D0.copy(e).applyQuaternion(this.quaternion),this.position.add(D0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(N0,e)}translateY(e){return this.translateOnAxis(U0,e)}translateZ(e){return this.translateOnAxis(F0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?jo.copy(e):jo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(jr,jo,this.up):bi.lookAt(jo,jr,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),Js.setFromRotationMatrix(bi),this.quaternion.premultiply(Js.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(O0),js.child=e,this.dispatchEvent(js),js.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Om),Gc.child=e,this.dispatchEvent(Gc),Gc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(O0),js.child=e,this.dispatchEvent(js),js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,e,Um),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,Fm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Mt.DEFAULT_UP=new D(0,1,0);Mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jn=new D,Si=new D,Wc=new D,wi=new D,Qs=new D,er=new D,B0=new D,Xc=new D,qc=new D,Yc=new D,Zc=new dt,$c=new dt,Kc=new dt,Ps=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),jn.subVectors(e,t),s.cross(jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){jn.subVectors(s,t),Si.subVectors(n,t),Wc.subVectors(e,t);let o=jn.dot(jn),a=jn.dot(Si),c=jn.dot(Wc),l=Si.dot(Si),h=Si.dot(Wc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,m=(o*h-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,wi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,wi.x),c.addScaledVector(o,wi.y),c.addScaledVector(a,wi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Zc.setScalar(0),$c.setScalar(0),Kc.setScalar(0),Zc.fromBufferAttribute(e,t),$c.fromBufferAttribute(e,n),Kc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Zc,r.x),o.addScaledVector($c,r.y),o.addScaledVector(Kc,r.z),o}static isFrontFacing(e,t,n,s){return jn.subVectors(n,t),Si.subVectors(e,t),jn.cross(Si).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),jn.cross(Si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Qs.subVectors(s,n),er.subVectors(r,n),Xc.subVectors(e,n);let c=Qs.dot(Xc),l=er.dot(Xc);if(c<=0&&l<=0)return t.copy(n);qc.subVectors(e,s);let h=Qs.dot(qc),u=er.dot(qc);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Qs,o);Yc.subVectors(e,r);let d=Qs.dot(Yc),m=er.dot(Yc);if(m>=0&&d<=m)return t.copy(r);let _=d*l-c*m;if(_<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(er,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return B0.subVectors(r,s),a=(u-h)/(u-h+(d-m)),t.copy(s).addScaledVector(B0,a);let p=1/(g+_+f);return o=_*p,a=f*p,t.copy(n).addScaledVector(Qs,o).addScaledVector(er,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Jf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},Qo={h:0,s:0,l:0};function Jc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var We=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=ut.workingColorSpace){if(e=Xh(e,1),t=tn(t,0,1),n=tn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Jc(o,r,e+1/3),this.g=Jc(o,r,e),this.b=Jc(o,r,e-1/3)}return ut.toWorkingColorSpace(this,s),this}setStyle(e,t=Ut){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let n=Jf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ii(e.r),this.g=Ii(e.g),this.b=Ii(e.b),this}copyLinearToSRGB(e){return this.r=ur(e.r),this.g=ur(e.g),this.b=ur(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return ut.fromWorkingColorSpace(mn.copy(this),e),Math.round(tn(mn.r*255,0,255))*65536+Math.round(tn(mn.g*255,0,255))*256+Math.round(tn(mn.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.fromWorkingColorSpace(mn.copy(this),t);let n=mn.r,s=mn.g,r=mn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.fromWorkingColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=Ut){ut.fromWorkingColorSpace(mn.copy(this),e);let t=mn.r,n=mn.g,s=mn.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(is),this.setHSL(is.h+e,is.s+t,is.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(is),e.getHSL(Qo);let n=co(is.h,Qo.h,t),s=co(is.s,Qo.s,t),r=co(is.l,Qo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new We;We.NAMES=Jf;var Bm=0,En=class extends ls{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=Vn(),this.name="",this.blending=lr,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ml,this.blendDst=gl,this.blendEquation=Is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=M0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xs,this.stencilZFail=Xs,this.stencilZPass=Xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==lr&&(n.blending=this.blending),this.side!==hi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ml&&(n.blendSrc=this.blendSrc),this.blendDst!==gl&&(n.blendDst=this.blendDst),this.blendEquation!==Is&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==dr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==M0&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Xs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Xs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Bt=class extends En{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $t,this.combine=Nh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var kt=new D,ea=new Ne,It=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=jl,this.updateRanges=[],this.gpuType=ei,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ea.fromBufferAttribute(this,t),ea.applyMatrix3(e),this.setXY(t,ea.x,ea.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Qn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qn(t,this.array)),t}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qn(t,this.array)),t}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qn(t,this.array)),t}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),s=vt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),s=vt(s,this.array),r=vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==jl&&(e.usage=this.usage),e}};var Pa=class extends It{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var La=class extends It{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var it=class extends It{constructor(e,t,n){super(new Float32Array(e),t,n)}},zm=0,zn=new Qe,jc=new Mt,tr=new D,Dn=new Hn,Qr=new Hn,en=new D,_t=class i extends ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=Vn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Kf(e)?La:Pa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return zn.makeRotationFromQuaternion(e),this.applyMatrix4(zn),this}rotateX(e){return zn.makeRotationX(e),this.applyMatrix4(zn),this}rotateY(e){return zn.makeRotationY(e),this.applyMatrix4(zn),this}rotateZ(e){return zn.makeRotationZ(e),this.applyMatrix4(zn),this}translate(e,t,n){return zn.makeTranslation(e,t,n),this.applyMatrix4(zn),this}scale(e,t,n){return zn.makeScale(e,t,n),this.applyMatrix4(zn),this}lookAt(e){return jc.lookAt(e),jc.updateMatrix(),this.applyMatrix4(jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tr).negate(),this.translate(tr.x,tr.y,tr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new it(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Qr.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(Dn.min,Qr.min),Dn.expandByPoint(en),en.addVectors(Dn.max,Qr.max),Dn.expandByPoint(en)):(Dn.expandByPoint(Qr.min),Dn.expandByPoint(Qr.max))}Dn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)en.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(en));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)en.fromBufferAttribute(a,l),c&&(tr.fromBufferAttribute(e,l),en.add(tr)),s=Math.max(s,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new It(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<n.count;T++)a[T]=new D,c[T]=new D;let l=new D,h=new D,u=new D,f=new Ne,d=new Ne,m=new Ne,_=new D,g=new D;function p(T,S,v){l.fromBufferAttribute(n,T),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,v),f.fromBufferAttribute(r,T),d.fromBufferAttribute(r,S),m.fromBufferAttribute(r,v),h.sub(l),u.sub(l),d.sub(f),m.sub(f);let P=1/(d.x*m.y-m.x*d.y);isFinite(P)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(P),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(P),a[T].add(_),a[S].add(_),a[v].add(_),c[T].add(g),c[S].add(g),c[v].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let T=0,S=M.length;T<S;++T){let v=M[T],P=v.start,O=v.count;for(let F=P,Z=P+O;F<Z;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let y=new D,x=new D,C=new D,w=new D;function A(T){C.fromBufferAttribute(s,T),w.copy(C);let S=a[T];y.copy(S),y.sub(C.multiplyScalar(C.dot(S))).normalize(),x.crossVectors(w,S);let P=x.dot(c[T])<0?-1:1;o.setXYZW(T,y.x,y.y,y.z,P)}for(let T=0,S=M.length;T<S;++T){let v=M[T],P=v.start,O=v.count;for(let F=P,Z=P+O;F<Z;F+=3)A(e.getX(F+0)),A(e.getX(F+1)),A(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new It(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,h=new D,u=new D;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),_=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,m=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*h;for(let p=0;p<h;p++)f[m++]=l[d++]}return new It(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},z0=new Qe,Ts=new Mr,ta=new Nn,k0=new D,na=new D,ia=new D,sa=new D,Qc=new D,ra=new D,V0=new D,oa=new D,at=class extends Mt{constructor(e=new _t,t=new Bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ra.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Qc.fromBufferAttribute(u,e),o?ra.addScaledVector(Qc,h):ra.addScaledVector(Qc.sub(t),h))}t.add(ra)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(r),Ts.copy(e.ray).recast(e.near),!(ta.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(ta,k0)===null||Ts.origin.distanceToSquared(k0)>(e.far-e.near)**2))&&(z0.copy(r).invert(),Ts.copy(e.ray).applyMatrix4(z0),!(n.boundingBox!==null&&Ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ts)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){let g=f[m],p=o[g.materialIndex],M=Math.max(g.start,d.start),y=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let x=M,C=y;x<C;x+=3){let w=a.getX(x),A=a.getX(x+1),T=a.getX(x+2);s=aa(this,p,e,n,l,h,u,w,A,T),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){let M=a.getX(g),y=a.getX(g+1),x=a.getX(g+2);s=aa(this,o,e,n,l,h,u,M,y,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){let g=f[m],p=o[g.materialIndex],M=Math.max(g.start,d.start),y=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let x=M,C=y;x<C;x+=3){let w=x,A=x+1,T=x+2;s=aa(this,p,e,n,l,h,u,w,A,T),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){let M=g,y=g+1,x=g+2;s=aa(this,o,e,n,l,h,u,M,y,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function km(i,e,t,n,s,r,o,a){let c;if(e.side===nn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===hi,a),c===null)return null;oa.copy(a),oa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(oa);return l<t.near||l>t.far?null:{distance:l,point:oa.clone(),object:i}}function aa(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,na),i.getVertexPosition(c,ia),i.getVertexPosition(l,sa);let h=km(i,e,t,n,na,ia,sa,V0);if(h){let u=new D;Ps.getBarycoord(V0,na,ia,sa,u),s&&(h.uv=Ps.getInterpolatedAttribute(s,a,c,l,u,new Ne)),r&&(h.uv1=Ps.getInterpolatedAttribute(r,a,c,l,u,new Ne)),o&&(h.normal=Ps.getInterpolatedAttribute(o,a,c,l,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new D,materialIndex:0};Ps.getNormal(na,ia,sa,f.normal),h.face=f,h.barycoord=u}return h}var ni=class i extends _t{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(u,2));function m(_,g,p,M,y,x,C,w,A,T,S){let v=x/A,P=C/T,O=x/2,F=C/2,Z=w/2,q=A+1,K=T+1,$=0,G=0,he=new D;for(let Me=0;Me<K;Me++){let W=Me*P-F;for(let _e=0;_e<q;_e++){let Ae=_e*v-O;he[_]=Ae*M,he[g]=W*y,he[p]=Z,l.push(he.x,he.y,he.z),he[_]=0,he[g]=0,he[p]=w>0?1:-1,h.push(he.x,he.y,he.z),u.push(_e/A),u.push(1-Me/T),$+=1}}for(let Me=0;Me<T;Me++)for(let W=0;W<A;W++){let _e=f+W+q*Me,Ae=f+W+q*(Me+1),z=f+(W+1)+q*(Me+1),oe=f+(W+1)+q*Me;c.push(_e,Ae,oe),c.push(Ae,z,oe),G+=6}a.addGroup(d,G,S),d+=G,f+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function br(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Mn(i){let e={};for(let t=0;t<i.length;t++){let n=br(i[t]);for(let s in n)e[s]=n[s]}return e}function Vm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function jf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var Hm={clone:br,merge:Mn},Gm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vt=class extends En{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gm,this.fragmentShader=Wm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=br(e.uniforms),this.uniformsGroups=Vm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Sr=class extends Mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=Ci}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ss=new D,H0=new Ne,G0=new Ne,Yt=class extends Sr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=vr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ao*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vr*2*Math.atan(Math.tan(ao*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ss.x,ss.y).multiplyScalar(-e/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ss.x,ss.y).multiplyScalar(-e/ss.z)}getViewSize(e,t){return this.getViewBounds(e,H0,G0),t.subVectors(G0,H0)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ao*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},nr=-90,ir=1,nh=class extends Mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Yt(nr,ir,e,t);s.layers=this.layers,this.add(s);let r=new Yt(nr,ir,e,t);r.layers=this.layers,this.add(r);let o=new Yt(nr,ir,e,t);o.layers=this.layers,this.add(o);let a=new Yt(nr,ir,e,t);a.layers=this.layers,this.add(a);let c=new Yt(nr,ir,e,t);c.layers=this.layers,this.add(c);let l=new Yt(nr,ir,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ea)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Da=class extends sn{constructor(e,t,n,s,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:pr,super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ih=class extends ti{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Da(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:An}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ni(5,5,5),r=new Vt({name:"CubemapFromEquirect",uniforms:br(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:as});r.uniforms.tEquirect.value=t;let o=new at(s,r),a=t.minFilter;return t.minFilter===li&&(t.minFilter=An),new nh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},el=new D,Xm=new D,qm=new rt,Ei=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=el.subVectors(n,t).cross(Xm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(el),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||qm.getNormalMatrix(e),s=this.coplanarPoint(el).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},As=new Nn,ca=new D,xo=class{constructor(e=new Ei,t=new Ei,n=new Ei,s=new Ei,r=new Ei,o=new Ei){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ci){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],m=s[9],_=s[10],g=s[11],p=s[12],M=s[13],y=s[14],x=s[15];if(n[0].setComponents(c-r,f-l,g-d,x-p).normalize(),n[1].setComponents(c+r,f+l,g+d,x+p).normalize(),n[2].setComponents(c+o,f+h,g+m,x+M).normalize(),n[3].setComponents(c-o,f-h,g-m,x-M).normalize(),n[4].setComponents(c-a,f-u,g-_,x-y).normalize(),t===Ci)n[5].setComponents(c+a,f+u,g+_,x+y).normalize();else if(t===Ea)n[5].setComponents(a,u,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),As.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),As.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(e){return As.center.set(0,0,0),As.radius=.7071067811865476,As.applyMatrix4(e.matrixWorld),this.intersectsSphere(As)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ca.x=s.normal.x>0?e.max.x:e.min.x,ca.y=s.normal.y>0?e.max.y:e.min.y,ca.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ca)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Qf(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ym(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],_=u[d];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let _=u[d];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var bn=class i extends _t{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],m=[],_=[],g=[];for(let p=0;p<h;p++){let M=p*f-o;for(let y=0;y<l;y++){let x=y*u-r;m.push(x,-M,0),_.push(0,0,1),g.push(y/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){let y=M+l*p,x=M+l*(p+1),C=M+1+l*(p+1),w=M+1+l*p;d.push(y,x,w),d.push(x,C,w)}this.setIndex(d),this.setAttribute("position",new it(m,3)),this.setAttribute("normal",new it(_,3)),this.setAttribute("uv",new it(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Zm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$m=`#ifdef USE_ALPHAHASH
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
#endif`,Km=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,e1=`#ifdef USE_AOMAP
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
#endif`,t1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,n1=`#ifdef USE_BATCHING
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
#endif`,i1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,s1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,r1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,o1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,a1=`#ifdef USE_IRIDESCENCE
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
#endif`,c1=`#ifdef USE_BUMPMAP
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
#endif`,l1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,h1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,u1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,f1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,d1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,p1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,m1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,g1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,x1=`#define PI 3.141592653589793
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
} // validated`,_1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,y1=`vec3 transformedNormal = objectNormal;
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
#endif`,v1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,M1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,b1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,S1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,w1="gl_FragColor = linearToOutputTexel( gl_FragColor );",T1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,A1=`#ifdef USE_ENVMAP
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
#endif`,E1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,R1=`#ifdef USE_ENVMAP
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
#endif`,C1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,I1=`#ifdef USE_ENVMAP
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
#endif`,P1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,L1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,D1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,N1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,U1=`#ifdef USE_GRADIENTMAP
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
}`,F1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,O1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,B1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,z1=`uniform bool receiveShadow;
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
#endif`,k1=`#ifdef USE_ENVMAP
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
#endif`,V1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,H1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,G1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,W1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,X1=`PhysicalMaterial material;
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
#endif`,q1=`struct PhysicalMaterial {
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
}`,Y1=`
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
#endif`,Z1=`#if defined( RE_IndirectDiffuse )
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
#endif`,$1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,K1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,J1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,eg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ng=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ig=`#if defined( USE_POINTS_UV )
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
#endif`,sg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,og=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ag=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lg=`#ifdef USE_MORPHTARGETS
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
#endif`,hg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ug=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gg=`#ifdef USE_NORMALMAP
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
#endif`,xg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_g=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ag=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Eg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lg=`float getShadowMask() {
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
}`,Dg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ng=`#ifdef USE_SKINNING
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
#endif`,Ug=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fg=`#ifdef USE_SKINNING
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
#endif`,Og=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vg=`#ifdef USE_TRANSMISSION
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
#endif`,Hg=`#ifdef USE_TRANSMISSION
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
#endif`,Gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Yg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zg=`uniform sampler2D t2D;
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
}`,$g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qg=`#include <common>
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
}`,e2=`#if DEPTH_PACKING == 3200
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
}`,t2=`#define DISTANCE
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
}`,n2=`#define DISTANCE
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
}`,i2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,s2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r2=`uniform float scale;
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
}`,o2=`uniform vec3 diffuse;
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
}`,a2=`#include <common>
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
}`,c2=`uniform vec3 diffuse;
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
}`,l2=`#define LAMBERT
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
}`,h2=`#define LAMBERT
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
}`,u2=`#define MATCAP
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
}`,f2=`#define MATCAP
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
}`,d2=`#define NORMAL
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
}`,p2=`#define NORMAL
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
}`,m2=`#define PHONG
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
}`,g2=`#define PHONG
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
}`,x2=`#define STANDARD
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
}`,_2=`#define STANDARD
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
}`,y2=`#define TOON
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
}`,v2=`#define TOON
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
}`,M2=`uniform float size;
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
}`,b2=`uniform vec3 diffuse;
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
}`,S2=`#include <common>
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
}`,w2=`uniform vec3 color;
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
}`,T2=`uniform float rotation;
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
}`,A2=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:Zm,alphahash_pars_fragment:$m,alphamap_fragment:Km,alphamap_pars_fragment:Jm,alphatest_fragment:jm,alphatest_pars_fragment:Qm,aomap_fragment:e1,aomap_pars_fragment:t1,batching_pars_vertex:n1,batching_vertex:i1,begin_vertex:s1,beginnormal_vertex:r1,bsdfs:o1,iridescence_fragment:a1,bumpmap_pars_fragment:c1,clipping_planes_fragment:l1,clipping_planes_pars_fragment:h1,clipping_planes_pars_vertex:u1,clipping_planes_vertex:f1,color_fragment:d1,color_pars_fragment:p1,color_pars_vertex:m1,color_vertex:g1,common:x1,cube_uv_reflection_fragment:_1,defaultnormal_vertex:y1,displacementmap_pars_vertex:v1,displacementmap_vertex:M1,emissivemap_fragment:b1,emissivemap_pars_fragment:S1,colorspace_fragment:w1,colorspace_pars_fragment:T1,envmap_fragment:A1,envmap_common_pars_fragment:E1,envmap_pars_fragment:R1,envmap_pars_vertex:C1,envmap_physical_pars_fragment:k1,envmap_vertex:I1,fog_vertex:P1,fog_pars_vertex:L1,fog_fragment:D1,fog_pars_fragment:N1,gradientmap_pars_fragment:U1,lightmap_pars_fragment:F1,lights_lambert_fragment:O1,lights_lambert_pars_fragment:B1,lights_pars_begin:z1,lights_toon_fragment:V1,lights_toon_pars_fragment:H1,lights_phong_fragment:G1,lights_phong_pars_fragment:W1,lights_physical_fragment:X1,lights_physical_pars_fragment:q1,lights_fragment_begin:Y1,lights_fragment_maps:Z1,lights_fragment_end:$1,logdepthbuf_fragment:K1,logdepthbuf_pars_fragment:J1,logdepthbuf_pars_vertex:j1,logdepthbuf_vertex:Q1,map_fragment:eg,map_pars_fragment:tg,map_particle_fragment:ng,map_particle_pars_fragment:ig,metalnessmap_fragment:sg,metalnessmap_pars_fragment:rg,morphinstance_vertex:og,morphcolor_vertex:ag,morphnormal_vertex:cg,morphtarget_pars_vertex:lg,morphtarget_vertex:hg,normal_fragment_begin:ug,normal_fragment_maps:fg,normal_pars_fragment:dg,normal_pars_vertex:pg,normal_vertex:mg,normalmap_pars_fragment:gg,clearcoat_normal_fragment_begin:xg,clearcoat_normal_fragment_maps:_g,clearcoat_pars_fragment:yg,iridescence_pars_fragment:vg,opaque_fragment:Mg,packing:bg,premultiplied_alpha_fragment:Sg,project_vertex:wg,dithering_fragment:Tg,dithering_pars_fragment:Ag,roughnessmap_fragment:Eg,roughnessmap_pars_fragment:Rg,shadowmap_pars_fragment:Cg,shadowmap_pars_vertex:Ig,shadowmap_vertex:Pg,shadowmask_pars_fragment:Lg,skinbase_vertex:Dg,skinning_pars_vertex:Ng,skinning_vertex:Ug,skinnormal_vertex:Fg,specularmap_fragment:Og,specularmap_pars_fragment:Bg,tonemapping_fragment:zg,tonemapping_pars_fragment:kg,transmission_fragment:Vg,transmission_pars_fragment:Hg,uv_pars_fragment:Gg,uv_pars_vertex:Wg,uv_vertex:Xg,worldpos_vertex:qg,background_vert:Yg,background_frag:Zg,backgroundCube_vert:$g,backgroundCube_frag:Kg,cube_vert:Jg,cube_frag:jg,depth_vert:Qg,depth_frag:e2,distanceRGBA_vert:t2,distanceRGBA_frag:n2,equirect_vert:i2,equirect_frag:s2,linedashed_vert:r2,linedashed_frag:o2,meshbasic_vert:a2,meshbasic_frag:c2,meshlambert_vert:l2,meshlambert_frag:h2,meshmatcap_vert:u2,meshmatcap_frag:f2,meshnormal_vert:d2,meshnormal_frag:p2,meshphong_vert:m2,meshphong_frag:g2,meshphysical_vert:x2,meshphysical_frag:_2,meshtoon_vert:y2,meshtoon_frag:v2,points_vert:M2,points_frag:b2,shadow_vert:S2,shadow_frag:w2,sprite_vert:T2,sprite_frag:A2},ze={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},ci={basic:{uniforms:Mn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:Mn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new We(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:Mn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:Mn([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:Mn([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new We(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:Mn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:Mn([ze.points,ze.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:Mn([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:Mn([ze.common,ze.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:Mn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:Mn([ze.sprite,ze.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{uniforms:Mn([ze.common,ze.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{uniforms:Mn([ze.lights,ze.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};ci.physical={uniforms:Mn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var la={r:0,b:0,g:0},Es=new $t,E2=new Qe;function R2(i,e,t,n,s,r,o){let a=new We(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function m(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?t:e).get(y)),y}function _(M){let y=!1,x=m(M);x===null?p(a,c):x&&x.isColor&&(p(x,1),y=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(M,y){let x=m(y);x&&(x.isCubeTexture||x.mapping===ic)?(h===void 0&&(h=new at(new ni(1,1,1),new Vt({name:"BackgroundCubeMaterial",uniforms:br(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Es.copy(y.backgroundRotation),Es.x*=-1,Es.y*=-1,Es.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Es.y*=-1,Es.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(E2.makeRotationFromEuler(Es)),h.material.toneMapped=ut.getTransfer(x.colorSpace)!==bt,(u!==x||f!==x.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,f=x.version,d=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new at(new bn(2,2),new Vt({name:"BackgroundMaterial",uniforms:br(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ut.getTransfer(x.colorSpace)!==bt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,f=x.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,y){M.getRGB(la,jf(i)),n.buffers.color.setClear(la.r,la.g,la.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:_,addToRenderList:g}}function C2(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(v,P,O,F,Z){let q=!1,K=u(F,O,P);r!==K&&(r=K,l(r.object)),q=d(v,F,O,Z),q&&m(v,F,O,Z),Z!==null&&e.update(Z,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,x(v,P,O,F),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,P,O){let F=O.wireframe===!0,Z=n[v.id];Z===void 0&&(Z={},n[v.id]=Z);let q=Z[P.id];q===void 0&&(q={},Z[P.id]=q);let K=q[F];return K===void 0&&(K=f(c()),q[F]=K),K}function f(v){let P=[],O=[],F=[];for(let Z=0;Z<t;Z++)P[Z]=0,O[Z]=0,F[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:O,attributeDivisors:F,object:v,attributes:{},index:null}}function d(v,P,O,F){let Z=r.attributes,q=P.attributes,K=0,$=O.getAttributes();for(let G in $)if($[G].location>=0){let Me=Z[G],W=q[G];if(W===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(W=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(W=v.instanceColor)),Me===void 0||Me.attribute!==W||W&&Me.data!==W.data)return!0;K++}return r.attributesNum!==K||r.index!==F}function m(v,P,O,F){let Z={},q=P.attributes,K=0,$=O.getAttributes();for(let G in $)if($[G].location>=0){let Me=q[G];Me===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(Me=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(Me=v.instanceColor));let W={};W.attribute=Me,Me&&Me.data&&(W.data=Me.data),Z[G]=W,K++}r.attributes=Z,r.attributesNum=K,r.index=F}function _(){let v=r.newAttributes;for(let P=0,O=v.length;P<O;P++)v[P]=0}function g(v){p(v,0)}function p(v,P){let O=r.newAttributes,F=r.enabledAttributes,Z=r.attributeDivisors;O[v]=1,F[v]===0&&(i.enableVertexAttribArray(v),F[v]=1),Z[v]!==P&&(i.vertexAttribDivisor(v,P),Z[v]=P)}function M(){let v=r.newAttributes,P=r.enabledAttributes;for(let O=0,F=P.length;O<F;O++)P[O]!==v[O]&&(i.disableVertexAttribArray(O),P[O]=0)}function y(v,P,O,F,Z,q,K){K===!0?i.vertexAttribIPointer(v,P,O,Z,q):i.vertexAttribPointer(v,P,O,F,Z,q)}function x(v,P,O,F){_();let Z=F.attributes,q=O.getAttributes(),K=P.defaultAttributeValues;for(let $ in q){let G=q[$];if(G.location>=0){let he=Z[$];if(he===void 0&&($==="instanceMatrix"&&v.instanceMatrix&&(he=v.instanceMatrix),$==="instanceColor"&&v.instanceColor&&(he=v.instanceColor)),he!==void 0){let Me=he.normalized,W=he.itemSize,_e=e.get(he);if(_e===void 0)continue;let Ae=_e.buffer,z=_e.type,oe=_e.bytesPerElement,ve=z===i.INT||z===i.UNSIGNED_INT||he.gpuType===Oh;if(he.isInterleavedBufferAttribute){let fe=he.data,k=fe.stride,ie=he.offset;if(fe.isInstancedInterleavedBuffer){for(let pe=0;pe<G.locationSize;pe++)p(G.location+pe,fe.meshPerAttribute);v.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let pe=0;pe<G.locationSize;pe++)g(G.location+pe);i.bindBuffer(i.ARRAY_BUFFER,Ae);for(let pe=0;pe<G.locationSize;pe++)y(G.location+pe,W/G.locationSize,z,Me,k*oe,(ie+W/G.locationSize*pe)*oe,ve)}else{if(he.isInstancedBufferAttribute){for(let fe=0;fe<G.locationSize;fe++)p(G.location+fe,he.meshPerAttribute);v.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let fe=0;fe<G.locationSize;fe++)g(G.location+fe);i.bindBuffer(i.ARRAY_BUFFER,Ae);for(let fe=0;fe<G.locationSize;fe++)y(G.location+fe,W/G.locationSize,z,Me,W*oe,W/G.locationSize*fe*oe,ve)}}else if(K!==void 0){let Me=K[$];if(Me!==void 0)switch(Me.length){case 2:i.vertexAttrib2fv(G.location,Me);break;case 3:i.vertexAttrib3fv(G.location,Me);break;case 4:i.vertexAttrib4fv(G.location,Me);break;default:i.vertexAttrib1fv(G.location,Me)}}}}M()}function C(){T();for(let v in n){let P=n[v];for(let O in P){let F=P[O];for(let Z in F)h(F[Z].object),delete F[Z];delete P[O]}delete n[v]}}function w(v){if(n[v.id]===void 0)return;let P=n[v.id];for(let O in P){let F=P[O];for(let Z in F)h(F[Z].object),delete F[Z];delete P[O]}delete n[v.id]}function A(v){for(let P in n){let O=n[P];if(O[v.id]===void 0)continue;let F=O[v.id];for(let Z in F)h(F[Z].object),delete F[Z];delete O[v.id]}}function T(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:S,dispose:C,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:g,disableUnusedAttributes:M}}function I2(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_]*f[_];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function P2(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==kn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let T=A===zs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Pi&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==ei&&!T)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=m>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:C,maxSamples:w}}function L2(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Ei,a=new rt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let M=r?0:n,y=M*4,x=p.clippingState||null;c.value=x,x=h(m,f,y,d);for(let C=0;C!==y;++C)x[C]=t[C];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,m){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=c.value,m!==!0||g===null){let p=d+_*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,x=d;y!==_;++y,x+=4)o.copy(u[y]).applyMatrix4(M,a),o.normal.toArray(g,x),g[x+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function D2(i){let e=new WeakMap;function t(o,a){return a===wl?o.mapping=pr:a===Tl&&(o.mapping=mr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===wl||a===Tl)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new ih(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var wr=class extends Sr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ar=4,W0=[.125,.215,.35,.446,.526,.582],Ls=20,tl=new wr,X0=new We,nl=null,il=0,sl=0,rl=!1,Cs=(1+Math.sqrt(5))/2,sr=1/Cs,q0=[new D(-Cs,sr,0),new D(Cs,sr,0),new D(-sr,0,Cs),new D(sr,0,Cs),new D(0,Cs,-sr),new D(0,Cs,sr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Tr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){nl=this._renderer.getRenderTarget(),il=this._renderer.getActiveCubeFace(),sl=this._renderer.getActiveMipmapLevel(),rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Z0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(nl,il,sl),this._renderer.xr.enabled=rl,e.scissorTest=!1,ha(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===pr||e.mapping===mr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),nl=this._renderer.getRenderTarget(),il=this._renderer.getActiveCubeFace(),sl=this._renderer.getActiveMipmapLevel(),rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:An,minFilter:An,generateMipmaps:!1,type:zs,format:kn,colorSpace:xn,depthBuffer:!1},s=Y0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Y0(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=N2(r)),this._blurMaterial=U2(r,e,t)}return s}_compileMaterial(e){let t=new at(this._lodPlanes[0],e);this._renderer.compile(t,tl)}_sceneToCubeUV(e,t,n,s){let a=new Yt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(X0),h.toneMapping=cs,h.autoClear=!1;let d=new Bt({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),m=new at(new ni,d),_=!1,g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,_=!0):(d.color.copy(X0),_=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):M===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let y=this._cubeSize;ha(s,M*y,p>2?y:0,y,y),h.setRenderTarget(s),_&&h.render(m,a),h.render(e,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===pr||e.mapping===mr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=$0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Z0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new at(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;ha(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,tl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=q0[(s-r-1)%q0.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new at(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ls-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):Ls;g>Ls&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ls}`);let p=[],M=0;for(let A=0;A<Ls;++A){let T=A/_,S=Math.exp(-T*T/2);p.push(S),A===0?M+=S:A<g&&(M+=2*S)}for(let A=0;A<p.length;A++)p[A]=p[A]/M;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=m,f.mipInt.value=y-n;let x=this._sizeLods[s],C=3*x*(s>y-ar?s-y+ar:0),w=4*(this._cubeSize-x);ha(t,C,w,3*x,2*x),c.setRenderTarget(t),c.render(u,tl)}};function N2(i){let e=[],t=[],n=[],s=i,r=i-ar+1+W0.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-ar?c=W0[o-i+ar-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,_=3,g=2,p=1,M=new Float32Array(_*m*d),y=new Float32Array(g*m*d),x=new Float32Array(p*m*d);for(let w=0;w<d;w++){let A=w%3*2/3-1,T=w>2?0:-1,S=[A,T,0,A+2/3,T,0,A+2/3,T+1,0,A,T,0,A+2/3,T+1,0,A,T+1,0];M.set(S,_*m*w),y.set(f,g*m*w);let v=[w,w,w,w,w,w];x.set(v,p*m*w)}let C=new _t;C.setAttribute("position",new It(M,_)),C.setAttribute("uv",new It(y,g)),C.setAttribute("faceIndex",new It(x,p)),e.push(C),s>ar&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Y0(i,e,t){let n=new ti(i,e,t);return n.texture.mapping=ic,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ha(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function U2(i,e,t){let n=new Float32Array(Ls),s=new D(0,1,0);return new Vt({name:"SphericalGaussianBlur",defines:{n:Ls,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:qh(),fragmentShader:`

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
		`,blending:as,depthTest:!1,depthWrite:!1})}function Z0(){return new Vt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qh(),fragmentShader:`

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
		`,blending:as,depthTest:!1,depthWrite:!1})}function $0(){return new Vt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:as,depthTest:!1,depthWrite:!1})}function qh(){return`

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
	`}function F2(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===wl||c===Tl,h=c===pr||c===mr;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Tr(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Tr(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function O2(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&so("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function B2(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);for(let m in f.morphAttributes){let _=f.morphAttributes[m];for(let g=0,p=_.length;g<p;g++)e.remove(_[g])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let m in f)e.update(f[m],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let m in d){let _=d[m];for(let g=0,p=_.length;g<p;g++)e.update(_[g],i.ARRAY_BUFFER)}}function l(u){let f=[],d=u.index,m=u.attributes.position,_=0;if(d!==null){let M=d.array;_=d.version;for(let y=0,x=M.length;y<x;y+=3){let C=M[y+0],w=M[y+1],A=M[y+2];f.push(C,w,w,A,A,C)}}else if(m!==void 0){let M=m.array;_=m.version;for(let y=0,x=M.length/3-1;y<x;y+=3){let C=y+0,w=y+1,A=y+2;f.push(C,w,w,A,A,C)}}else return;let g=new(Kf(f)?La:Pa)(f,1);g.version=_;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function z2(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*o,m),t.update(d,n,m))}function h(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function u(f,d,m,_){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,m);let p=0;for(let M=0;M<m;M++)p+=d[M]*_[M];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function k2(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function V2(i,e,t){let n=new WeakMap,s=new dt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let S=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],y=0;d===!0&&(y=1),m===!0&&(y=2),_===!0&&(y=3);let x=a.attributes.position.count*y,C=1;x>e.maxTextureSize&&(C=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let w=new Float32Array(x*C*4*u),A=new Ca(w,x,C,u);A.type=ei,A.needsUpdate=!0;let T=y*4;for(let v=0;v<u;v++){let P=g[v],O=p[v],F=M[v],Z=x*C*4*v;for(let q=0;q<P.count;q++){let K=q*T;d===!0&&(s.fromBufferAttribute(P,q),w[Z+K+0]=s.x,w[Z+K+1]=s.y,w[Z+K+2]=s.z,w[Z+K+3]=0),m===!0&&(s.fromBufferAttribute(O,q),w[Z+K+4]=s.x,w[Z+K+5]=s.y,w[Z+K+6]=s.z,w[Z+K+7]=0),_===!0&&(s.fromBufferAttribute(F,q),w[Z+K+8]=s.x,w[Z+K+9]=s.y,w[Z+K+10]=s.z,w[Z+K+11]=F.itemSize===4?s.w:1)}}f={count:u,texture:A,size:new Ne(x,C)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function H2(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Ar=class extends sn{constructor(e,t,n,s,r,o,a,c,l,h=hr){if(h!==hr&&h!==xr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===hr&&(n=Li),n===void 0&&h===xr&&(n=gr),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:gn,this.minFilter=c!==void 0?c:gn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ed=new sn,K0=new Ar(1,1),td=new Ca,nd=new th,id=new Da,J0=[],j0=[],Q0=new Float32Array(16),ef=new Float32Array(9),tf=new Float32Array(4);function Dr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=J0[s];if(r===void 0&&(r=new Float32Array(s),J0[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function oc(i,e){let t=j0[e];t===void 0&&(t=new Int32Array(e),j0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function G2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function W2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2fv(this.addr,e),Jt(t,e)}}function X2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;i.uniform3fv(this.addr,e),Jt(t,e)}}function q2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4fv(this.addr,e),Jt(t,e)}}function Y2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(Kt(t,n))return;tf.set(n),i.uniformMatrix2fv(this.addr,!1,tf),Jt(t,n)}}function Z2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(Kt(t,n))return;ef.set(n),i.uniformMatrix3fv(this.addr,!1,ef),Jt(t,n)}}function $2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(Kt(t,n))return;Q0.set(n),i.uniformMatrix4fv(this.addr,!1,Q0),Jt(t,n)}}function K2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function J2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2iv(this.addr,e),Jt(t,e)}}function j2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3iv(this.addr,e),Jt(t,e)}}function Q2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4iv(this.addr,e),Jt(t,e)}}function ex(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2uiv(this.addr,e),Jt(t,e)}}function nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3uiv(this.addr,e),Jt(t,e)}}function ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4uiv(this.addr,e),Jt(t,e)}}function sx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(K0.compareFunction=$f,r=K0):r=ed,t.setTexture2D(e||r,s)}function rx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||nd,s)}function ox(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||id,s)}function ax(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||td,s)}function cx(i){switch(i){case 5126:return G2;case 35664:return W2;case 35665:return X2;case 35666:return q2;case 35674:return Y2;case 35675:return Z2;case 35676:return $2;case 5124:case 35670:return K2;case 35667:case 35671:return J2;case 35668:case 35672:return j2;case 35669:case 35673:return Q2;case 5125:return ex;case 36294:return tx;case 36295:return nx;case 36296:return ix;case 35678:case 36198:case 36298:case 36306:case 35682:return sx;case 35679:case 36299:case 36307:return rx;case 35680:case 36300:case 36308:case 36293:return ox;case 36289:case 36303:case 36311:case 36292:return ax}}function lx(i,e){i.uniform1fv(this.addr,e)}function hx(i,e){let t=Dr(e,this.size,2);i.uniform2fv(this.addr,t)}function ux(i,e){let t=Dr(e,this.size,3);i.uniform3fv(this.addr,t)}function fx(i,e){let t=Dr(e,this.size,4);i.uniform4fv(this.addr,t)}function dx(i,e){let t=Dr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function px(i,e){let t=Dr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function mx(i,e){let t=Dr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function gx(i,e){i.uniform1iv(this.addr,e)}function xx(i,e){i.uniform2iv(this.addr,e)}function _x(i,e){i.uniform3iv(this.addr,e)}function yx(i,e){i.uniform4iv(this.addr,e)}function vx(i,e){i.uniform1uiv(this.addr,e)}function Mx(i,e){i.uniform2uiv(this.addr,e)}function bx(i,e){i.uniform3uiv(this.addr,e)}function Sx(i,e){i.uniform4uiv(this.addr,e)}function wx(i,e,t){let n=this.cache,s=e.length,r=oc(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||ed,r[o])}function Tx(i,e,t){let n=this.cache,s=e.length,r=oc(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||nd,r[o])}function Ax(i,e,t){let n=this.cache,s=e.length,r=oc(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||id,r[o])}function Ex(i,e,t){let n=this.cache,s=e.length,r=oc(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||td,r[o])}function Rx(i){switch(i){case 5126:return lx;case 35664:return hx;case 35665:return ux;case 35666:return fx;case 35674:return dx;case 35675:return px;case 35676:return mx;case 5124:case 35670:return gx;case 35667:case 35671:return xx;case 35668:case 35672:return _x;case 35669:case 35673:return yx;case 5125:return vx;case 36294:return Mx;case 36295:return bx;case 36296:return Sx;case 35678:case 36198:case 36298:case 36306:case 35682:return wx;case 35679:case 36299:case 36307:return Tx;case 35680:case 36300:case 36308:case 36293:return Ax;case 36289:case 36303:case 36311:case 36292:return Ex}}var sh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=cx(t.type)}},rh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Rx(t.type)}},oh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},ol=/(\w+)(\])?(\[|\.)?/g;function nf(i,e){i.seq.push(e),i.map[e.id]=e}function Cx(i,e,t){let n=i.name,s=n.length;for(ol.lastIndex=0;;){let r=ol.exec(n),o=ol.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){nf(t,l===void 0?new sh(a,i,e):new rh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new oh(a),nf(t,u)),t=u}}}var fr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Cx(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function sf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ix=37297,Px=0;function Lx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var rf=new rt;function Dx(i){ut._getMatrix(rf,ut.workingColorSpace,i);let e=`mat3( ${rf.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case rc:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function of(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Lx(i.getShaderSource(e),o)}else return s}function Nx(i,e){let t=Dx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ux(i,e){let t;switch(e){case Xp:t="Linear";break;case qp:t="Reinhard";break;case Yp:t="Cineon";break;case Uh:t="ACESFilmic";break;case $p:t="AgX";break;case Kp:t="Neutral";break;case Zp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ua=new D;function Fx(){ut.getLuminanceCoefficients(ua);let i=ua.x.toFixed(4),e=ua.y.toFixed(4),t=ua.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ox(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ro).join(`
`)}function Bx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function zx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ro(i){return i!==""}function af(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function cf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var kx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ah(i){return i.replace(kx,Hx)}var Vx=new Map;function Hx(i,e){let t=ot[e];if(t===void 0){let n=Vx.get(e);if(n!==void 0)t=ot[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ah(t)}var Gx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lf(i){return i.replace(Gx,Wx)}function Wx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hf(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Xx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Of?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Dh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ai&&(e="SHADOWMAP_TYPE_VSM"),e}function qx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case pr:case mr:e="ENVMAP_TYPE_CUBE";break;case ic:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Yx(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===mr&&(e="ENVMAP_MODE_REFRACTION"),e}function Zx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Nh:e="ENVMAP_BLENDING_MULTIPLY";break;case Gp:e="ENVMAP_BLENDING_MIX";break;case Wp:e="ENVMAP_BLENDING_ADD";break}return e}function $x(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Kx(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Xx(t),l=qx(t),h=Yx(t),u=Zx(t),f=$x(t),d=Ox(t),m=Bx(r),_=s.createProgram(),g,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ro).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ro).join(`
`),p.length>0&&(p+=`
`)):(g=[hf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ro).join(`
`),p=[hf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==cs?"#define TONE_MAPPING":"",t.toneMapping!==cs?ot.tonemapping_pars_fragment:"",t.toneMapping!==cs?Ux("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,Nx("linearToOutputTexel",t.outputColorSpace),Fx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ro).join(`
`)),o=ah(o),o=af(o,t),o=cf(o,t),a=ah(a),a=af(a,t),a=cf(a,t),o=lf(o),a=lf(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===b0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===b0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=M+g+o,x=M+p+a,C=sf(s,s.VERTEX_SHADER,y),w=sf(s,s.FRAGMENT_SHADER,x);s.attachShader(_,C),s.attachShader(_,w),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(P){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(_).trim(),F=s.getShaderInfoLog(C).trim(),Z=s.getShaderInfoLog(w).trim(),q=!0,K=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,C,w);else{let $=of(s,C,"vertex"),G=of(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+O+`
`+$+`
`+G)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(F===""||Z==="")&&(K=!1);K&&(P.diagnostics={runnable:q,programLog:O,vertexShader:{log:F,prefix:g},fragmentShader:{log:Z,prefix:p}})}s.deleteShader(C),s.deleteShader(w),T=new fr(s,_),S=zx(s,_)}let T;this.getUniforms=function(){return T===void 0&&A(this),T};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,Ix)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Px++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=w,this}var Jx=0,ch=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new lh(e),t.set(e,n)),n}},lh=class{constructor(e){this.id=Jx++,this.code=e,this.usedTimes=0}};function jx(i,e,t,n,s,r,o){let a=new Ia,c=new ch,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function g(S,v,P,O,F){let Z=O.fog,q=F.geometry,K=S.isMeshStandardMaterial?O.environment:null,$=(S.isMeshStandardMaterial?t:e).get(S.envMap||K),G=$&&$.mapping===ic?$.image.height:null,he=m[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let Me=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,W=Me!==void 0?Me.length:0,_e=0;q.morphAttributes.position!==void 0&&(_e=1),q.morphAttributes.normal!==void 0&&(_e=2),q.morphAttributes.color!==void 0&&(_e=3);let Ae,z,oe,ve;if(he){let st=ci[he];Ae=st.vertexShader,z=st.fragmentShader}else Ae=S.vertexShader,z=S.fragmentShader,c.update(S),oe=c.getVertexShaderID(S),ve=c.getFragmentShaderID(S);let fe=i.getRenderTarget(),k=i.state.buffers.depth.getReversed(),ie=F.isInstancedMesh===!0,pe=F.isBatchedMesh===!0,Ie=!!S.map,j=!!S.matcap,ne=!!$,I=!!S.aoMap,Ue=!!S.lightMap,ae=!!S.bumpMap,B=!!S.normalMap,te=!!S.displacementMap,Se=!!S.emissiveMap,le=!!S.metalnessMap,E=!!S.roughnessMap,b=S.anisotropy>0,V=S.clearcoat>0,Q=S.dispersion>0,me=S.iridescence>0,ue=S.sheen>0,L=S.transmission>0,N=b&&!!S.anisotropyMap,J=V&&!!S.clearcoatMap,ye=V&&!!S.clearcoatNormalMap,ee=V&&!!S.clearcoatRoughnessMap,ge=me&&!!S.iridescenceMap,H=me&&!!S.iridescenceThicknessMap,Ee=ue&&!!S.sheenColorMap,de=ue&&!!S.sheenRoughnessMap,Ce=!!S.specularMap,Oe=!!S.specularColorMap,Ve=!!S.specularIntensityMap,U=L&&!!S.transmissionMap,Te=L&&!!S.thicknessMap,se=!!S.gradientMap,xe=!!S.alphaMap,Pe=S.alphaTest>0,De=!!S.alphaHash,qe=!!S.extensions,et=cs;S.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(et=i.toneMapping);let gt={shaderID:he,shaderType:S.type,shaderName:S.name,vertexShader:Ae,fragmentShader:z,defines:S.defines,customVertexShaderID:oe,customFragmentShaderID:ve,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:pe,batchingColor:pe&&F._colorsTexture!==null,instancing:ie,instancingColor:ie&&F.instanceColor!==null,instancingMorph:ie&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:fe===null?i.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:xn,alphaToCoverage:!!S.alphaToCoverage,map:Ie,matcap:j,envMap:ne,envMapMode:ne&&$.mapping,envMapCubeUVHeight:G,aoMap:I,lightMap:Ue,bumpMap:ae,normalMap:B,displacementMap:f&&te,emissiveMap:Se,normalMapObjectSpace:B&&S.normalMapType===tm,normalMapTangentSpace:B&&S.normalMapType===Wh,metalnessMap:le,roughnessMap:E,anisotropy:b,anisotropyMap:N,clearcoat:V,clearcoatMap:J,clearcoatNormalMap:ye,clearcoatRoughnessMap:ee,dispersion:Q,iridescence:me,iridescenceMap:ge,iridescenceThicknessMap:H,sheen:ue,sheenColorMap:Ee,sheenRoughnessMap:de,specularMap:Ce,specularColorMap:Oe,specularIntensityMap:Ve,transmission:L,transmissionMap:U,thicknessMap:Te,gradientMap:se,opaque:S.transparent===!1&&S.blending===lr&&S.alphaToCoverage===!1,alphaMap:xe,alphaTest:Pe,alphaHash:De,combine:S.combine,mapUv:Ie&&_(S.map.channel),aoMapUv:I&&_(S.aoMap.channel),lightMapUv:Ue&&_(S.lightMap.channel),bumpMapUv:ae&&_(S.bumpMap.channel),normalMapUv:B&&_(S.normalMap.channel),displacementMapUv:te&&_(S.displacementMap.channel),emissiveMapUv:Se&&_(S.emissiveMap.channel),metalnessMapUv:le&&_(S.metalnessMap.channel),roughnessMapUv:E&&_(S.roughnessMap.channel),anisotropyMapUv:N&&_(S.anisotropyMap.channel),clearcoatMapUv:J&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:ye&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:H&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:de&&_(S.sheenRoughnessMap.channel),specularMapUv:Ce&&_(S.specularMap.channel),specularColorMapUv:Oe&&_(S.specularColorMap.channel),specularIntensityMapUv:Ve&&_(S.specularIntensityMap.channel),transmissionMapUv:U&&_(S.transmissionMap.channel),thicknessMapUv:Te&&_(S.thicknessMap.channel),alphaMapUv:xe&&_(S.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(B||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!q.attributes.uv&&(Ie||xe),fog:!!Z,useFog:S.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:k,skinning:F.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:_e,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:et,decodeVideoTexture:Ie&&S.map.isVideoTexture===!0&&ut.getTransfer(S.map.colorSpace)===bt,decodeVideoTextureEmissive:Se&&S.emissiveMap.isVideoTexture===!0&&ut.getTransfer(S.emissiveMap.colorSpace)===bt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===xt,flipSided:S.side===nn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:qe&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&S.extensions.multiDraw===!0||pe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return gt.vertexUv1s=l.has(1),gt.vertexUv2s=l.has(2),gt.vertexUv3s=l.has(3),l.clear(),gt}function p(S){let v=[];if(S.shaderID?v.push(S.shaderID):(v.push(S.customVertexShaderID),v.push(S.customFragmentShaderID)),S.defines!==void 0)for(let P in S.defines)v.push(P),v.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(M(v,S),y(v,S),v.push(i.outputColorSpace)),v.push(S.customProgramCacheKey),v.join()}function M(S,v){S.push(v.precision),S.push(v.outputColorSpace),S.push(v.envMapMode),S.push(v.envMapCubeUVHeight),S.push(v.mapUv),S.push(v.alphaMapUv),S.push(v.lightMapUv),S.push(v.aoMapUv),S.push(v.bumpMapUv),S.push(v.normalMapUv),S.push(v.displacementMapUv),S.push(v.emissiveMapUv),S.push(v.metalnessMapUv),S.push(v.roughnessMapUv),S.push(v.anisotropyMapUv),S.push(v.clearcoatMapUv),S.push(v.clearcoatNormalMapUv),S.push(v.clearcoatRoughnessMapUv),S.push(v.iridescenceMapUv),S.push(v.iridescenceThicknessMapUv),S.push(v.sheenColorMapUv),S.push(v.sheenRoughnessMapUv),S.push(v.specularMapUv),S.push(v.specularColorMapUv),S.push(v.specularIntensityMapUv),S.push(v.transmissionMapUv),S.push(v.thicknessMapUv),S.push(v.combine),S.push(v.fogExp2),S.push(v.sizeAttenuation),S.push(v.morphTargetsCount),S.push(v.morphAttributeCount),S.push(v.numDirLights),S.push(v.numPointLights),S.push(v.numSpotLights),S.push(v.numSpotLightMaps),S.push(v.numHemiLights),S.push(v.numRectAreaLights),S.push(v.numDirLightShadows),S.push(v.numPointLightShadows),S.push(v.numSpotLightShadows),S.push(v.numSpotLightShadowsWithMaps),S.push(v.numLightProbes),S.push(v.shadowMapType),S.push(v.toneMapping),S.push(v.numClippingPlanes),S.push(v.numClipIntersection),S.push(v.depthPacking)}function y(S,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){let v=m[S.type],P;if(v){let O=ci[v];P=Hm.clone(O.uniforms)}else P=S.uniforms;return P}function C(S,v){let P;for(let O=0,F=h.length;O<F;O++){let Z=h[O];if(Z.cacheKey===v){P=Z,++P.usedTimes;break}}return P===void 0&&(P=new Kx(i,v,S,r),h.push(P)),P}function w(S){if(--S.usedTimes===0){let v=h.indexOf(S);h[v]=h[h.length-1],h.pop(),S.destroy()}}function A(S){c.remove(S)}function T(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:x,acquireProgram:C,releaseProgram:w,releaseShaderCache:A,programs:h,dispose:T}}function Qx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function e3(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function uf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ff(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,m,_,g){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:_,group:g},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=_,p.group=g),e++,p}function a(u,f,d,m,_,g){let p=o(u,f,d,m,_,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(u,f,d,m,_,g){let p=o(u,f,d,m,_,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||e3),n.length>1&&n.sort(f||uf),s.length>1&&s.sort(f||uf)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function t3(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new ff,i.set(n,[o])):s>=r.length?(o=new ff,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function n3(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new We};break;case"SpotLight":t={position:new D,direction:new D,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function i3(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var s3=0;function r3(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function o3(i){let e=new n3,t=i3(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);let s=new D,r=new Qe,o=new Qe;function a(l){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,m=0,_=0,g=0,p=0,M=0,y=0,x=0,C=0,w=0,A=0;l.sort(r3);for(let S=0,v=l.length;S<v;S++){let P=l[S],O=P.color,F=P.intensity,Z=P.distance,q=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=O.r*F,u+=O.g*F,f+=O.b*F;else if(P.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(P.sh.coefficients[K],F);A++}else if(P.isDirectionalLight){let K=e.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let $=P.shadow,G=t.get(P);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,n.directionalShadow[d]=G,n.directionalShadowMap[d]=q,n.directionalShadowMatrix[d]=P.shadow.matrix,M++}n.directional[d]=K,d++}else if(P.isSpotLight){let K=e.get(P);K.position.setFromMatrixPosition(P.matrixWorld),K.color.copy(O).multiplyScalar(F),K.distance=Z,K.coneCos=Math.cos(P.angle),K.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),K.decay=P.decay,n.spot[_]=K;let $=P.shadow;if(P.map&&(n.spotLightMap[C]=P.map,C++,$.updateMatrices(P),P.castShadow&&w++),n.spotLightMatrix[_]=$.matrix,P.castShadow){let G=t.get(P);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=q,x++}_++}else if(P.isRectAreaLight){let K=e.get(P);K.color.copy(O).multiplyScalar(F),K.halfWidth.set(P.width*.5,0,0),K.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=K,g++}else if(P.isPointLight){let K=e.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),K.distance=P.distance,K.decay=P.decay,P.castShadow){let $=P.shadow,G=t.get(P);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,G.shadowCameraNear=$.camera.near,G.shadowCameraFar=$.camera.far,n.pointShadow[m]=G,n.pointShadowMap[m]=q,n.pointShadowMatrix[m]=P.shadow.matrix,y++}n.point[m]=K,m++}else if(P.isHemisphereLight){let K=e.get(P);K.skyColor.copy(P.color).multiplyScalar(F),K.groundColor.copy(P.groundColor).multiplyScalar(F),n.hemi[p]=K,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ze.LTC_FLOAT_1,n.rectAreaLTC2=ze.LTC_FLOAT_2):(n.rectAreaLTC1=ze.LTC_HALF_1,n.rectAreaLTC2=ze.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let T=n.hash;(T.directionalLength!==d||T.pointLength!==m||T.spotLength!==_||T.rectAreaLength!==g||T.hemiLength!==p||T.numDirectionalShadows!==M||T.numPointShadows!==y||T.numSpotShadows!==x||T.numSpotMaps!==C||T.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+C-w,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=A,T.directionalLength=d,T.pointLength=m,T.spotLength=_,T.rectAreaLength=g,T.hemiLength=p,T.numDirectionalShadows=M,T.numPointShadows=y,T.numSpotShadows=x,T.numSpotMaps=C,T.numLightProbes=A,n.version=s3++)}function c(l,h){let u=0,f=0,d=0,m=0,_=0,g=h.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){let y=l[p];if(y.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),u++}else if(y.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let x=n.rectArea[m];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:n}}function df(i){let e=new o3(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function a3(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new df(i),e.set(s,[a])):r>=o.length?(a=new df(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var hh=class extends En{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Qp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},uh=class extends En{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},c3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,l3=`uniform sampler2D shadow_pass;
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
}`;function h3(i,e,t){let n=new xo,s=new Ne,r=new Ne,o=new dt,a=new hh({depthPacking:em}),c=new uh,l={},h=t.maxTextureSize,u={[hi]:nn,[nn]:hi,[xt]:xt},f=new Vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:c3,fragmentShader:l3}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new _t;m.setAttribute("position",new It(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new at(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Of;let p=this.type;this.render=function(w,A,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let S=i.getRenderTarget(),v=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),O=i.state;O.setBlending(as),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let F=p!==Ai&&this.type===Ai,Z=p===Ai&&this.type!==Ai;for(let q=0,K=w.length;q<K;q++){let $=w[q],G=$.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let he=G.getFrameExtents();if(s.multiply(he),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/he.x),s.x=r.x*he.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/he.y),s.y=r.y*he.y,G.mapSize.y=r.y)),G.map===null||F===!0||Z===!0){let W=this.type!==Ai?{minFilter:gn,magFilter:gn}:{};G.map!==null&&G.map.dispose(),G.map=new ti(s.x,s.y,W),G.map.texture.name=$.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();let Me=G.getViewportCount();for(let W=0;W<Me;W++){let _e=G.getViewport(W);o.set(r.x*_e.x,r.y*_e.y,r.x*_e.z,r.y*_e.w),O.viewport(o),G.updateMatrices($,W),n=G.getFrustum(),x(A,T,G.camera,$,this.type)}G.isPointLightShadow!==!0&&this.type===Ai&&M(G,T),G.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(S,v,P)};function M(w,A){let T=e.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new ti(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(A,null,T,f,_,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(A,null,T,d,_,null)}function y(w,A,T,S){let v=null,P=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)v=P;else if(v=T.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let O=v.uuid,F=A.uuid,Z=l[O];Z===void 0&&(Z={},l[O]=Z);let q=Z[F];q===void 0&&(q=v.clone(),Z[F]=q,A.addEventListener("dispose",C)),v=q}if(v.visible=A.visible,v.wireframe=A.wireframe,S===Ai?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:u[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,T.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let O=i.properties.get(v);O.light=T}return v}function x(w,A,T,S,v){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&v===Ai)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);let F=e.update(w),Z=w.material;if(Array.isArray(Z)){let q=F.groups;for(let K=0,$=q.length;K<$;K++){let G=q[K],he=Z[G.materialIndex];if(he&&he.visible){let Me=y(w,he,S,v);w.onBeforeShadow(i,w,A,T,F,Me,G),i.renderBufferDirect(T,null,F,Me,w,G),w.onAfterShadow(i,w,A,T,F,Me,G)}}}else if(Z.visible){let q=y(w,Z,S,v);w.onBeforeShadow(i,w,A,T,F,q,null),i.renderBufferDirect(T,null,F,q,w,null),w.onAfterShadow(i,w,A,T,F,q,null)}}let O=w.children;for(let F=0,Z=O.length;F<Z;F++)x(O[F],A,T,S,v)}function C(w){w.target.removeEventListener("dispose",C);for(let T in l){let S=l[T],v=w.target.uuid;v in S&&(S[v].dispose(),delete S[v])}}}var u3={[xl]:_l,[yl]:bl,[vl]:Sl,[dr]:Ml,[_l]:xl,[bl]:yl,[Sl]:vl,[Ml]:dr};function f3(i,e){function t(){let U=!1,Te=new dt,se=null,xe=new dt(0,0,0,0);return{setMask:function(Pe){se!==Pe&&!U&&(i.colorMask(Pe,Pe,Pe,Pe),se=Pe)},setLocked:function(Pe){U=Pe},setClear:function(Pe,De,qe,et,gt){gt===!0&&(Pe*=et,De*=et,qe*=et),Te.set(Pe,De,qe,et),xe.equals(Te)===!1&&(i.clearColor(Pe,De,qe,et),xe.copy(Te))},reset:function(){U=!1,se=null,xe.set(-1,0,0,0)}}}function n(){let U=!1,Te=!1,se=null,xe=null,Pe=null;return{setReversed:function(De){if(Te!==De){let qe=e.get("EXT_clip_control");Te?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT);let et=Pe;Pe=null,this.setClear(et)}Te=De},getReversed:function(){return Te},setTest:function(De){De?fe(i.DEPTH_TEST):k(i.DEPTH_TEST)},setMask:function(De){se!==De&&!U&&(i.depthMask(De),se=De)},setFunc:function(De){if(Te&&(De=u3[De]),xe!==De){switch(De){case xl:i.depthFunc(i.NEVER);break;case _l:i.depthFunc(i.ALWAYS);break;case yl:i.depthFunc(i.LESS);break;case dr:i.depthFunc(i.LEQUAL);break;case vl:i.depthFunc(i.EQUAL);break;case Ml:i.depthFunc(i.GEQUAL);break;case bl:i.depthFunc(i.GREATER);break;case Sl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xe=De}},setLocked:function(De){U=De},setClear:function(De){Pe!==De&&(Te&&(De=1-De),i.clearDepth(De),Pe=De)},reset:function(){U=!1,se=null,xe=null,Pe=null,Te=!1}}}function s(){let U=!1,Te=null,se=null,xe=null,Pe=null,De=null,qe=null,et=null,gt=null;return{setTest:function(st){U||(st?fe(i.STENCIL_TEST):k(i.STENCIL_TEST))},setMask:function(st){Te!==st&&!U&&(i.stencilMask(st),Te=st)},setFunc:function(st,Lt,Dt){(se!==st||xe!==Lt||Pe!==Dt)&&(i.stencilFunc(st,Lt,Dt),se=st,xe=Lt,Pe=Dt)},setOp:function(st,Lt,Dt){(De!==st||qe!==Lt||et!==Dt)&&(i.stencilOp(st,Lt,Dt),De=st,qe=Lt,et=Dt)},setLocked:function(st){U=st},setClear:function(st){gt!==st&&(i.clearStencil(st),gt=st)},reset:function(){U=!1,Te=null,se=null,xe=null,Pe=null,De=null,qe=null,et=null,gt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,_=!1,g=null,p=null,M=null,y=null,x=null,C=null,w=null,A=new We(0,0,0),T=0,S=!1,v=null,P=null,O=null,F=null,Z=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,$=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(G)[1]),K=$>=1):G.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),K=$>=2);let he=null,Me={},W=i.getParameter(i.SCISSOR_BOX),_e=i.getParameter(i.VIEWPORT),Ae=new dt().fromArray(W),z=new dt().fromArray(_e);function oe(U,Te,se,xe){let Pe=new Uint8Array(4),De=i.createTexture();i.bindTexture(U,De),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qe=0;qe<se;qe++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(Te,0,i.RGBA,1,1,xe,0,i.RGBA,i.UNSIGNED_BYTE,Pe):i.texImage2D(Te+qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pe);return De}let ve={};ve[i.TEXTURE_2D]=oe(i.TEXTURE_2D,i.TEXTURE_2D,1),ve[i.TEXTURE_CUBE_MAP]=oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[i.TEXTURE_2D_ARRAY]=oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ve[i.TEXTURE_3D]=oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),fe(i.DEPTH_TEST),o.setFunc(dr),ae(!1),B(d0),fe(i.CULL_FACE),I(as);function fe(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function k(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function ie(U,Te){return u[U]!==Te?(i.bindFramebuffer(U,Te),u[U]=Te,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Te),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Te),!0):!1}function pe(U,Te){let se=d,xe=!1;if(U){se=f.get(Te),se===void 0&&(se=[],f.set(Te,se));let Pe=U.textures;if(se.length!==Pe.length||se[0]!==i.COLOR_ATTACHMENT0){for(let De=0,qe=Pe.length;De<qe;De++)se[De]=i.COLOR_ATTACHMENT0+De;se.length=Pe.length,xe=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,xe=!0);xe&&i.drawBuffers(se)}function Ie(U){return m!==U?(i.useProgram(U),m=U,!0):!1}let j={[Is]:i.FUNC_ADD,[Ap]:i.FUNC_SUBTRACT,[Ep]:i.FUNC_REVERSE_SUBTRACT};j[Rp]=i.MIN,j[Cp]=i.MAX;let ne={[Ip]:i.ZERO,[Pp]:i.ONE,[Lp]:i.SRC_COLOR,[ml]:i.SRC_ALPHA,[Bp]:i.SRC_ALPHA_SATURATE,[Fp]:i.DST_COLOR,[Np]:i.DST_ALPHA,[Dp]:i.ONE_MINUS_SRC_COLOR,[gl]:i.ONE_MINUS_SRC_ALPHA,[Op]:i.ONE_MINUS_DST_COLOR,[Up]:i.ONE_MINUS_DST_ALPHA,[zp]:i.CONSTANT_COLOR,[kp]:i.ONE_MINUS_CONSTANT_COLOR,[Vp]:i.CONSTANT_ALPHA,[Hp]:i.ONE_MINUS_CONSTANT_ALPHA};function I(U,Te,se,xe,Pe,De,qe,et,gt,st){if(U===as){_===!0&&(k(i.BLEND),_=!1);return}if(_===!1&&(fe(i.BLEND),_=!0),U!==Tp){if(U!==g||st!==S){if((p!==Is||x!==Is)&&(i.blendEquation(i.FUNC_ADD),p=Is,x=Is),st)switch(U){case lr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case p0:i.blendFunc(i.ONE,i.ONE);break;case m0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case g0:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case lr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case p0:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case m0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case g0:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}M=null,y=null,C=null,w=null,A.set(0,0,0),T=0,g=U,S=st}return}Pe=Pe||Te,De=De||se,qe=qe||xe,(Te!==p||Pe!==x)&&(i.blendEquationSeparate(j[Te],j[Pe]),p=Te,x=Pe),(se!==M||xe!==y||De!==C||qe!==w)&&(i.blendFuncSeparate(ne[se],ne[xe],ne[De],ne[qe]),M=se,y=xe,C=De,w=qe),(et.equals(A)===!1||gt!==T)&&(i.blendColor(et.r,et.g,et.b,gt),A.copy(et),T=gt),g=U,S=!1}function Ue(U,Te){U.side===xt?k(i.CULL_FACE):fe(i.CULL_FACE);let se=U.side===nn;Te&&(se=!se),ae(se),U.blending===lr&&U.transparent===!1?I(as):I(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let xe=U.stencilWrite;a.setTest(xe),xe&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Se(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):k(i.SAMPLE_ALPHA_TO_COVERAGE)}function ae(U){v!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),v=U)}function B(U){U!==Sp?(fe(i.CULL_FACE),U!==P&&(U===d0?i.cullFace(i.BACK):U===wp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):k(i.CULL_FACE),P=U}function te(U){U!==O&&(K&&i.lineWidth(U),O=U)}function Se(U,Te,se){U?(fe(i.POLYGON_OFFSET_FILL),(F!==Te||Z!==se)&&(i.polygonOffset(Te,se),F=Te,Z=se)):k(i.POLYGON_OFFSET_FILL)}function le(U){U?fe(i.SCISSOR_TEST):k(i.SCISSOR_TEST)}function E(U){U===void 0&&(U=i.TEXTURE0+q-1),he!==U&&(i.activeTexture(U),he=U)}function b(U,Te,se){se===void 0&&(he===null?se=i.TEXTURE0+q-1:se=he);let xe=Me[se];xe===void 0&&(xe={type:void 0,texture:void 0},Me[se]=xe),(xe.type!==U||xe.texture!==Te)&&(he!==se&&(i.activeTexture(se),he=se),i.bindTexture(U,Te||ve[U]),xe.type=U,xe.texture=Te)}function V(){let U=Me[he];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function me(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ue(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function L(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function N(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ye(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ee(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ge(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function H(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ee(U){Ae.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Ae.copy(U))}function de(U){z.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),z.copy(U))}function Ce(U,Te){let se=l.get(Te);se===void 0&&(se=new WeakMap,l.set(Te,se));let xe=se.get(U);xe===void 0&&(xe=i.getUniformBlockIndex(Te,U.name),se.set(U,xe))}function Oe(U,Te){let xe=l.get(Te).get(U);c.get(Te)!==xe&&(i.uniformBlockBinding(Te,xe,U.__bindingPointIndex),c.set(Te,xe))}function Ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},he=null,Me={},u={},f=new WeakMap,d=[],m=null,_=!1,g=null,p=null,M=null,y=null,x=null,C=null,w=null,A=new We(0,0,0),T=0,S=!1,v=null,P=null,O=null,F=null,Z=null,Ae.set(0,0,i.canvas.width,i.canvas.height),z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:fe,disable:k,bindFramebuffer:ie,drawBuffers:pe,useProgram:Ie,setBlending:I,setMaterial:Ue,setFlipSided:ae,setCullFace:B,setLineWidth:te,setPolygonOffset:Se,setScissorTest:le,activeTexture:E,bindTexture:b,unbindTexture:V,compressedTexImage2D:Q,compressedTexImage3D:me,texImage2D:ge,texImage3D:H,updateUBOMapping:Ce,uniformBlockBinding:Oe,texStorage2D:ye,texStorage3D:ee,texSubImage2D:ue,texSubImage3D:L,compressedTexSubImage2D:N,compressedTexSubImage3D:J,scissor:Ee,viewport:de,reset:Ve}}function pf(i,e,t,n){let s=d3(n);switch(t){case Hf:return i*e;case Wf:return i*e;case Xf:return i*e*2;case kh:return i*e/s.components*s.byteLength;case Vh:return i*e/s.components*s.byteLength;case qf:return i*e*2/s.components*s.byteLength;case Hh:return i*e*2/s.components*s.byteLength;case Gf:return i*e*3/s.components*s.byteLength;case kn:return i*e*4/s.components*s.byteLength;case Gh:return i*e*4/s.components*s.byteLength;case ba:case Sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case wa:case Ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case El:case Cl:return Math.max(i,16)*Math.max(e,8)/4;case Al:case Rl:return Math.max(i,8)*Math.max(e,8)/2;case Il:case Pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ll:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Nl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ul:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case zl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case kl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Xl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ql:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Aa:case Yl:case Zl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Yf:case $l:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Kl:case Jl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function d3(i){switch(i){case Pi:case zf:return{byteLength:1,components:1};case mo:case kf:case zs:return{byteLength:2,components:1};case Bh:case zh:return{byteLength:2,components:4};case Li:case Oh:case ei:return{byteLength:4,components:1};case Vf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function p3(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ne,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,b){return d?new OffscreenCanvas(E,b):go("canvas")}function _(E,b,V){let Q=1,me=le(E);if((me.width>V||me.height>V)&&(Q=V/Math.max(me.width,me.height)),Q<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let ue=Math.floor(Q*me.width),L=Math.floor(Q*me.height);u===void 0&&(u=m(ue,L));let N=b?m(ue,L):u;return N.width=ue,N.height=L,N.getContext("2d").drawImage(E,0,0,ue,L),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+ue+"x"+L+")."),N}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),E;return E}function g(E){return E.generateMipmaps}function p(E){i.generateMipmap(E)}function M(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(E,b,V,Q,me=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ue=b;if(b===i.RED&&(V===i.FLOAT&&(ue=i.R32F),V===i.HALF_FLOAT&&(ue=i.R16F),V===i.UNSIGNED_BYTE&&(ue=i.R8)),b===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(ue=i.R8UI),V===i.UNSIGNED_SHORT&&(ue=i.R16UI),V===i.UNSIGNED_INT&&(ue=i.R32UI),V===i.BYTE&&(ue=i.R8I),V===i.SHORT&&(ue=i.R16I),V===i.INT&&(ue=i.R32I)),b===i.RG&&(V===i.FLOAT&&(ue=i.RG32F),V===i.HALF_FLOAT&&(ue=i.RG16F),V===i.UNSIGNED_BYTE&&(ue=i.RG8)),b===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(ue=i.RG8UI),V===i.UNSIGNED_SHORT&&(ue=i.RG16UI),V===i.UNSIGNED_INT&&(ue=i.RG32UI),V===i.BYTE&&(ue=i.RG8I),V===i.SHORT&&(ue=i.RG16I),V===i.INT&&(ue=i.RG32I)),b===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(ue=i.RGB8UI),V===i.UNSIGNED_SHORT&&(ue=i.RGB16UI),V===i.UNSIGNED_INT&&(ue=i.RGB32UI),V===i.BYTE&&(ue=i.RGB8I),V===i.SHORT&&(ue=i.RGB16I),V===i.INT&&(ue=i.RGB32I)),b===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(ue=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(ue=i.RGBA16UI),V===i.UNSIGNED_INT&&(ue=i.RGBA32UI),V===i.BYTE&&(ue=i.RGBA8I),V===i.SHORT&&(ue=i.RGBA16I),V===i.INT&&(ue=i.RGBA32I)),b===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(ue=i.RGB9_E5),b===i.RGBA){let L=me?rc:ut.getTransfer(Q);V===i.FLOAT&&(ue=i.RGBA32F),V===i.HALF_FLOAT&&(ue=i.RGBA16F),V===i.UNSIGNED_BYTE&&(ue=L===bt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(ue=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(ue=i.RGB5_A1)}return(ue===i.R16F||ue===i.R32F||ue===i.RG16F||ue===i.RG32F||ue===i.RGBA16F||ue===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function x(E,b){let V;return E?b===null||b===Li||b===gr?V=i.DEPTH24_STENCIL8:b===ei?V=i.DEPTH32F_STENCIL8:b===mo&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Li||b===gr?V=i.DEPTH_COMPONENT24:b===ei?V=i.DEPTH_COMPONENT32F:b===mo&&(V=i.DEPTH_COMPONENT16),V}function C(E,b){return g(E)===!0||E.isFramebufferTexture&&E.minFilter!==gn&&E.minFilter!==An?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function w(E){let b=E.target;b.removeEventListener("dispose",w),T(b),b.isVideoTexture&&h.delete(b)}function A(E){let b=E.target;b.removeEventListener("dispose",A),v(b)}function T(E){let b=n.get(E);if(b.__webglInit===void 0)return;let V=E.source,Q=f.get(V);if(Q){let me=Q[b.__cacheKey];me.usedTimes--,me.usedTimes===0&&S(E),Object.keys(Q).length===0&&f.delete(V)}n.remove(E)}function S(E){let b=n.get(E);i.deleteTexture(b.__webglTexture);let V=E.source,Q=f.get(V);delete Q[b.__cacheKey],o.memory.textures--}function v(E){let b=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(b.__webglFramebuffer[Q]))for(let me=0;me<b.__webglFramebuffer[Q].length;me++)i.deleteFramebuffer(b.__webglFramebuffer[Q][me]);else i.deleteFramebuffer(b.__webglFramebuffer[Q]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[Q])}else{if(Array.isArray(b.__webglFramebuffer))for(let Q=0;Q<b.__webglFramebuffer.length;Q++)i.deleteFramebuffer(b.__webglFramebuffer[Q]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Q=0;Q<b.__webglColorRenderbuffer.length;Q++)b.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[Q]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let V=E.textures;for(let Q=0,me=V.length;Q<me;Q++){let ue=n.get(V[Q]);ue.__webglTexture&&(i.deleteTexture(ue.__webglTexture),o.memory.textures--),n.remove(V[Q])}n.remove(E)}let P=0;function O(){P=0}function F(){let E=P;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),P+=1,E}function Z(E){let b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function q(E,b){let V=n.get(E);if(E.isVideoTexture&&te(E),E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){let Q=E.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(V,E,b);return}}t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+b)}function K(E,b){let V=n.get(E);if(E.version>0&&V.__version!==E.version){z(V,E,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+b)}function $(E,b){let V=n.get(E);if(E.version>0&&V.__version!==E.version){z(V,E,b);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+b)}function G(E,b){let V=n.get(E);if(E.version>0&&V.__version!==E.version){oe(V,E,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+b)}let he={[Ds]:i.REPEAT,[Ri]:i.CLAMP_TO_EDGE,[po]:i.MIRRORED_REPEAT},Me={[gn]:i.NEAREST,[Fh]:i.NEAREST_MIPMAP_NEAREST,[or]:i.NEAREST_MIPMAP_LINEAR,[An]:i.LINEAR,[oo]:i.LINEAR_MIPMAP_NEAREST,[li]:i.LINEAR_MIPMAP_LINEAR},W={[nm]:i.NEVER,[cm]:i.ALWAYS,[im]:i.LESS,[$f]:i.LEQUAL,[sm]:i.EQUAL,[am]:i.GEQUAL,[rm]:i.GREATER,[om]:i.NOTEQUAL};function _e(E,b){if(b.type===ei&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===An||b.magFilter===oo||b.magFilter===or||b.magFilter===li||b.minFilter===An||b.minFilter===oo||b.minFilter===or||b.minFilter===li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,he[b.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,he[b.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,he[b.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,Me[b.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,Me[b.minFilter]),b.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,W[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===gn||b.minFilter!==or&&b.minFilter!==li||b.type===ei&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ae(E,b){let V=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",w));let Q=b.source,me=f.get(Q);me===void 0&&(me={},f.set(Q,me));let ue=Z(b);if(ue!==E.__cacheKey){me[ue]===void 0&&(me[ue]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),me[ue].usedTimes++;let L=me[E.__cacheKey];L!==void 0&&(me[E.__cacheKey].usedTimes--,L.usedTimes===0&&S(b)),E.__cacheKey=ue,E.__webglTexture=me[ue].texture}return V}function z(E,b,V){let Q=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Q=i.TEXTURE_3D);let me=Ae(E,b),ue=b.source;t.bindTexture(Q,E.__webglTexture,i.TEXTURE0+V);let L=n.get(ue);if(ue.version!==L.__version||me===!0){t.activeTexture(i.TEXTURE0+V);let N=ut.getPrimaries(ut.workingColorSpace),J=b.colorSpace===rs?null:ut.getPrimaries(b.colorSpace),ye=b.colorSpace===rs||N===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let ee=_(b.image,!1,s.maxTextureSize);ee=Se(b,ee);let ge=r.convert(b.format,b.colorSpace),H=r.convert(b.type),Ee=y(b.internalFormat,ge,H,b.colorSpace,b.isVideoTexture);_e(Q,b);let de,Ce=b.mipmaps,Oe=b.isVideoTexture!==!0,Ve=L.__version===void 0||me===!0,U=ue.dataReady,Te=C(b,ee);if(b.isDepthTexture)Ee=x(b.format===xr,b.type),Ve&&(Oe?t.texStorage2D(i.TEXTURE_2D,1,Ee,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,Ee,ee.width,ee.height,0,ge,H,null));else if(b.isDataTexture)if(Ce.length>0){Oe&&Ve&&t.texStorage2D(i.TEXTURE_2D,Te,Ee,Ce[0].width,Ce[0].height);for(let se=0,xe=Ce.length;se<xe;se++)de=Ce[se],Oe?U&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,de.width,de.height,ge,H,de.data):t.texImage2D(i.TEXTURE_2D,se,Ee,de.width,de.height,0,ge,H,de.data);b.generateMipmaps=!1}else Oe?(Ve&&t.texStorage2D(i.TEXTURE_2D,Te,Ee,ee.width,ee.height),U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ee.width,ee.height,ge,H,ee.data)):t.texImage2D(i.TEXTURE_2D,0,Ee,ee.width,ee.height,0,ge,H,ee.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Oe&&Ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Te,Ee,Ce[0].width,Ce[0].height,ee.depth);for(let se=0,xe=Ce.length;se<xe;se++)if(de=Ce[se],b.format!==kn)if(ge!==null)if(Oe){if(U)if(b.layerUpdates.size>0){let Pe=pf(de.width,de.height,b.format,b.type);for(let De of b.layerUpdates){let qe=de.data.subarray(De*Pe/de.data.BYTES_PER_ELEMENT,(De+1)*Pe/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,De,de.width,de.height,1,ge,qe)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,de.width,de.height,ee.depth,ge,de.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,Ee,de.width,de.height,ee.depth,0,de.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Oe?U&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,de.width,de.height,ee.depth,ge,H,de.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,Ee,de.width,de.height,ee.depth,0,ge,H,de.data)}else{Oe&&Ve&&t.texStorage2D(i.TEXTURE_2D,Te,Ee,Ce[0].width,Ce[0].height);for(let se=0,xe=Ce.length;se<xe;se++)de=Ce[se],b.format!==kn?ge!==null?Oe?U&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,de.width,de.height,ge,de.data):t.compressedTexImage2D(i.TEXTURE_2D,se,Ee,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Oe?U&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,de.width,de.height,ge,H,de.data):t.texImage2D(i.TEXTURE_2D,se,Ee,de.width,de.height,0,ge,H,de.data)}else if(b.isDataArrayTexture)if(Oe){if(Ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Te,Ee,ee.width,ee.height,ee.depth),U)if(b.layerUpdates.size>0){let se=pf(ee.width,ee.height,b.format,b.type);for(let xe of b.layerUpdates){let Pe=ee.data.subarray(xe*se/ee.data.BYTES_PER_ELEMENT,(xe+1)*se/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xe,ee.width,ee.height,1,ge,H,Pe)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ge,H,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ee,ee.width,ee.height,ee.depth,0,ge,H,ee.data);else if(b.isData3DTexture)Oe?(Ve&&t.texStorage3D(i.TEXTURE_3D,Te,Ee,ee.width,ee.height,ee.depth),U&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ge,H,ee.data)):t.texImage3D(i.TEXTURE_3D,0,Ee,ee.width,ee.height,ee.depth,0,ge,H,ee.data);else if(b.isFramebufferTexture){if(Ve)if(Oe)t.texStorage2D(i.TEXTURE_2D,Te,Ee,ee.width,ee.height);else{let se=ee.width,xe=ee.height;for(let Pe=0;Pe<Te;Pe++)t.texImage2D(i.TEXTURE_2D,Pe,Ee,se,xe,0,ge,H,null),se>>=1,xe>>=1}}else if(Ce.length>0){if(Oe&&Ve){let se=le(Ce[0]);t.texStorage2D(i.TEXTURE_2D,Te,Ee,se.width,se.height)}for(let se=0,xe=Ce.length;se<xe;se++)de=Ce[se],Oe?U&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,ge,H,de):t.texImage2D(i.TEXTURE_2D,se,Ee,ge,H,de);b.generateMipmaps=!1}else if(Oe){if(Ve){let se=le(ee);t.texStorage2D(i.TEXTURE_2D,Te,Ee,se.width,se.height)}U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,H,ee)}else t.texImage2D(i.TEXTURE_2D,0,Ee,ge,H,ee);g(b)&&p(Q),L.__version=ue.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function oe(E,b,V){if(b.image.length!==6)return;let Q=Ae(E,b),me=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+V);let ue=n.get(me);if(me.version!==ue.__version||Q===!0){t.activeTexture(i.TEXTURE0+V);let L=ut.getPrimaries(ut.workingColorSpace),N=b.colorSpace===rs?null:ut.getPrimaries(b.colorSpace),J=b.colorSpace===rs||L===N?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ye=b.isCompressedTexture||b.image[0].isCompressedTexture,ee=b.image[0]&&b.image[0].isDataTexture,ge=[];for(let xe=0;xe<6;xe++)!ye&&!ee?ge[xe]=_(b.image[xe],!0,s.maxCubemapSize):ge[xe]=ee?b.image[xe].image:b.image[xe],ge[xe]=Se(b,ge[xe]);let H=ge[0],Ee=r.convert(b.format,b.colorSpace),de=r.convert(b.type),Ce=y(b.internalFormat,Ee,de,b.colorSpace),Oe=b.isVideoTexture!==!0,Ve=ue.__version===void 0||Q===!0,U=me.dataReady,Te=C(b,H);_e(i.TEXTURE_CUBE_MAP,b);let se;if(ye){Oe&&Ve&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Te,Ce,H.width,H.height);for(let xe=0;xe<6;xe++){se=ge[xe].mipmaps;for(let Pe=0;Pe<se.length;Pe++){let De=se[Pe];b.format!==kn?Ee!==null?Oe?U&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Pe,0,0,De.width,De.height,Ee,De.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Pe,Ce,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Pe,0,0,De.width,De.height,Ee,de,De.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Pe,Ce,De.width,De.height,0,Ee,de,De.data)}}}else{if(se=b.mipmaps,Oe&&Ve){se.length>0&&Te++;let xe=le(ge[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Te,Ce,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(ee){Oe?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,ge[xe].width,ge[xe].height,Ee,de,ge[xe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Ce,ge[xe].width,ge[xe].height,0,Ee,de,ge[xe].data);for(let Pe=0;Pe<se.length;Pe++){let qe=se[Pe].image[xe].image;Oe?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Pe+1,0,0,qe.width,qe.height,Ee,de,qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Pe+1,Ce,qe.width,qe.height,0,Ee,de,qe.data)}}else{Oe?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Ee,de,ge[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Ce,Ee,de,ge[xe]);for(let Pe=0;Pe<se.length;Pe++){let De=se[Pe];Oe?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Pe+1,0,0,Ee,de,De.image[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Pe+1,Ce,Ee,de,De.image[xe])}}}g(b)&&p(i.TEXTURE_CUBE_MAP),ue.__version=me.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function ve(E,b,V,Q,me,ue){let L=r.convert(V.format,V.colorSpace),N=r.convert(V.type),J=y(V.internalFormat,L,N,V.colorSpace),ye=n.get(b),ee=n.get(V);if(ee.__renderTarget=b,!ye.__hasExternalTextures){let ge=Math.max(1,b.width>>ue),H=Math.max(1,b.height>>ue);me===i.TEXTURE_3D||me===i.TEXTURE_2D_ARRAY?t.texImage3D(me,ue,J,ge,H,b.depth,0,L,N,null):t.texImage2D(me,ue,J,ge,H,0,L,N,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),B(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,me,ee.__webglTexture,0,ae(b)):(me===i.TEXTURE_2D||me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,me,ee.__webglTexture,ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(E,b,V){if(i.bindRenderbuffer(i.RENDERBUFFER,E),b.depthBuffer){let Q=b.depthTexture,me=Q&&Q.isDepthTexture?Q.type:null,ue=x(b.stencilBuffer,me),L=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,N=ae(b);B(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,N,ue,b.width,b.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,N,ue,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ue,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,L,i.RENDERBUFFER,E)}else{let Q=b.textures;for(let me=0;me<Q.length;me++){let ue=Q[me],L=r.convert(ue.format,ue.colorSpace),N=r.convert(ue.type),J=y(ue.internalFormat,L,N,ue.colorSpace),ye=ae(b);V&&B(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye,J,b.width,b.height):B(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye,J,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,J,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function k(E,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=n.get(b.depthTexture);Q.__renderTarget=b,(!Q.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),q(b.depthTexture,0);let me=Q.__webglTexture,ue=ae(b);if(b.depthTexture.format===hr)B(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,me,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,me,0);else if(b.depthTexture.format===xr)B(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,me,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,me,0);else throw new Error("Unknown depthTexture format")}function ie(E){let b=n.get(E),V=E.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==E.depthTexture){let Q=E.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Q){let me=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Q.removeEventListener("dispose",me)};Q.addEventListener("dispose",me),b.__depthDisposeCallback=me}b.__boundDepthTexture=Q}if(E.depthTexture&&!b.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");k(b.__webglFramebuffer,E)}else if(V){b.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[Q]),b.__webglDepthbuffer[Q]===void 0)b.__webglDepthbuffer[Q]=i.createRenderbuffer(),fe(b.__webglDepthbuffer[Q],E,!1);else{let me=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=b.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,ue)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),fe(b.__webglDepthbuffer,E,!1);else{let Q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(E,b,V){let Q=n.get(E);b!==void 0&&ve(Q.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&ie(E)}function Ie(E){let b=E.texture,V=n.get(E),Q=n.get(b);E.addEventListener("dispose",A);let me=E.textures,ue=E.isWebGLCubeRenderTarget===!0,L=me.length>1;if(L||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=b.version,o.memory.textures++),ue){V.__webglFramebuffer=[];for(let N=0;N<6;N++)if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer[N]=[];for(let J=0;J<b.mipmaps.length;J++)V.__webglFramebuffer[N][J]=i.createFramebuffer()}else V.__webglFramebuffer[N]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer=[];for(let N=0;N<b.mipmaps.length;N++)V.__webglFramebuffer[N]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(L)for(let N=0,J=me.length;N<J;N++){let ye=n.get(me[N]);ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&B(E)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let N=0;N<me.length;N++){let J=me[N];V.__webglColorRenderbuffer[N]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[N]);let ye=r.convert(J.format,J.colorSpace),ee=r.convert(J.type),ge=y(J.internalFormat,ye,ee,J.colorSpace,E.isXRRenderTarget===!0),H=ae(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,H,ge,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+N,i.RENDERBUFFER,V.__webglColorRenderbuffer[N])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),fe(V.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ue){t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),_e(i.TEXTURE_CUBE_MAP,b);for(let N=0;N<6;N++)if(b.mipmaps&&b.mipmaps.length>0)for(let J=0;J<b.mipmaps.length;J++)ve(V.__webglFramebuffer[N][J],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+N,J);else ve(V.__webglFramebuffer[N],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+N,0);g(b)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(L){for(let N=0,J=me.length;N<J;N++){let ye=me[N],ee=n.get(ye);t.bindTexture(i.TEXTURE_2D,ee.__webglTexture),_e(i.TEXTURE_2D,ye),ve(V.__webglFramebuffer,E,ye,i.COLOR_ATTACHMENT0+N,i.TEXTURE_2D,0),g(ye)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let N=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(N=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(N,Q.__webglTexture),_e(N,b),b.mipmaps&&b.mipmaps.length>0)for(let J=0;J<b.mipmaps.length;J++)ve(V.__webglFramebuffer[J],E,b,i.COLOR_ATTACHMENT0,N,J);else ve(V.__webglFramebuffer,E,b,i.COLOR_ATTACHMENT0,N,0);g(b)&&p(N),t.unbindTexture()}E.depthBuffer&&ie(E)}function j(E){let b=E.textures;for(let V=0,Q=b.length;V<Q;V++){let me=b[V];if(g(me)){let ue=M(E),L=n.get(me).__webglTexture;t.bindTexture(ue,L),p(ue),t.unbindTexture()}}}let ne=[],I=[];function Ue(E){if(E.samples>0){if(B(E)===!1){let b=E.textures,V=E.width,Q=E.height,me=i.COLOR_BUFFER_BIT,ue=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,L=n.get(E),N=b.length>1;if(N)for(let J=0;J<b.length;J++)t.bindFramebuffer(i.FRAMEBUFFER,L.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,L.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,L.__webglFramebuffer);for(let J=0;J<b.length;J++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(me|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(me|=i.STENCIL_BUFFER_BIT)),N){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,L.__webglColorRenderbuffer[J]);let ye=n.get(b[J]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ye,0)}i.blitFramebuffer(0,0,V,Q,0,0,V,Q,me,i.NEAREST),c===!0&&(ne.length=0,I.length=0,ne.push(i.COLOR_ATTACHMENT0+J),E.depthBuffer&&E.resolveDepthBuffer===!1&&(ne.push(ue),I.push(ue),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ne))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),N)for(let J=0;J<b.length;J++){t.bindFramebuffer(i.FRAMEBUFFER,L.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,L.__webglColorRenderbuffer[J]);let ye=n.get(b[J]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.TEXTURE_2D,ye,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,L.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let b=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function ae(E){return Math.min(s.maxSamples,E.samples)}function B(E){let b=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function te(E){let b=o.render.frame;h.get(E)!==b&&(h.set(E,b),E.update())}function Se(E,b){let V=E.colorSpace,Q=E.format,me=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||V!==xn&&V!==rs&&(ut.getTransfer(V)===bt?(Q!==kn||me!==Pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),b}function le(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=O,this.setTexture2D=q,this.setTexture2DArray=K,this.setTexture3D=$,this.setTextureCube=G,this.rebindTextures=pe,this.setupRenderTarget=Ie,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Ue,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=B}function m3(i,e){function t(n,s=rs){let r,o=ut.getTransfer(s);if(n===Pi)return i.UNSIGNED_BYTE;if(n===Bh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zf)return i.BYTE;if(n===kf)return i.SHORT;if(n===mo)return i.UNSIGNED_SHORT;if(n===Oh)return i.INT;if(n===Li)return i.UNSIGNED_INT;if(n===ei)return i.FLOAT;if(n===zs)return i.HALF_FLOAT;if(n===Hf)return i.ALPHA;if(n===Gf)return i.RGB;if(n===kn)return i.RGBA;if(n===Wf)return i.LUMINANCE;if(n===Xf)return i.LUMINANCE_ALPHA;if(n===hr)return i.DEPTH_COMPONENT;if(n===xr)return i.DEPTH_STENCIL;if(n===kh)return i.RED;if(n===Vh)return i.RED_INTEGER;if(n===qf)return i.RG;if(n===Hh)return i.RG_INTEGER;if(n===Gh)return i.RGBA_INTEGER;if(n===ba||n===Sa||n===wa||n===Ta)if(o===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ba)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ba)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Al||n===El||n===Rl||n===Cl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===El)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Il||n===Pl||n===Ll)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Il||n===Pl)return o===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ll)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Vl||n===Hl||n===Gl||n===Wl||n===Xl||n===ql)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Dl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Nl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ul)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ol)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Bl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===kl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ql)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Aa||n===Yl||n===Zl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Aa)return o===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yf||n===$l||n===Kl||n===Jl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Aa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$l)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Kl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var fh=class extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Zt=class extends Mt{constructor(){super(),this.isGroup=!0,this.type="Group"}},g3={type:"move"},lo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,n),p=this._getHandJoint(l,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(g3)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Zt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},x3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_3=`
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

}`,dh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new sn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Vt({vertexShader:x3,fragmentShader:_3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new at(new bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ph=class extends ls{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null,_=new dh,g=t.getContextAttributes(),p=null,M=null,y=[],x=[],C=new Ne,w=null,A=new Yt;A.viewport=new dt;let T=new Yt;T.viewport=new dt;let S=[A,T],v=new fh,P=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let oe=y[z];return oe===void 0&&(oe=new lo,y[z]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(z){let oe=y[z];return oe===void 0&&(oe=new lo,y[z]=oe),oe.getGripSpace()},this.getHand=function(z){let oe=y[z];return oe===void 0&&(oe=new lo,y[z]=oe),oe.getHandSpace()};function F(z){let oe=x.indexOf(z.inputSource);if(oe===-1)return;let ve=y[oe];ve!==void 0&&(ve.update(z.inputSource,z.frame,l||o),ve.dispatchEvent({type:z.type,data:z.inputSource}))}function Z(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",q);for(let z=0;z<y.length;z++){let oe=x[z];oe!==null&&(x[z]=null,y[z].disconnect(oe))}P=null,O=null,_.reset(),e.setRenderTarget(p),d=null,f=null,u=null,s=null,M=null,Ae.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",q),g.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(C),s.renderState.layers===void 0){let oe={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new ti(d.framebufferWidth,d.framebufferHeight,{format:kn,type:Pi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let oe=null,ve=null,fe=null;g.depth&&(fe=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=g.stencil?xr:hr,ve=g.stencil?gr:Li);let k={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(k),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new ti(f.textureWidth,f.textureHeight,{format:kn,type:Pi,depthTexture:new Ar(f.textureWidth,f.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ae.setContext(s),Ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function q(z){for(let oe=0;oe<z.removed.length;oe++){let ve=z.removed[oe],fe=x.indexOf(ve);fe>=0&&(x[fe]=null,y[fe].disconnect(ve))}for(let oe=0;oe<z.added.length;oe++){let ve=z.added[oe],fe=x.indexOf(ve);if(fe===-1){for(let ie=0;ie<y.length;ie++)if(ie>=x.length){x.push(ve),fe=ie;break}else if(x[ie]===null){x[ie]=ve,fe=ie;break}if(fe===-1)break}let k=y[fe];k&&k.connect(ve)}}let K=new D,$=new D;function G(z,oe,ve){K.setFromMatrixPosition(oe.matrixWorld),$.setFromMatrixPosition(ve.matrixWorld);let fe=K.distanceTo($),k=oe.projectionMatrix.elements,ie=ve.projectionMatrix.elements,pe=k[14]/(k[10]-1),Ie=k[14]/(k[10]+1),j=(k[9]+1)/k[5],ne=(k[9]-1)/k[5],I=(k[8]-1)/k[0],Ue=(ie[8]+1)/ie[0],ae=pe*I,B=pe*Ue,te=fe/(-I+Ue),Se=te*-I;if(oe.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(Se),z.translateZ(te),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),k[10]===-1)z.projectionMatrix.copy(oe.projectionMatrix),z.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{let le=pe+te,E=Ie+te,b=ae-Se,V=B+(fe-Se),Q=j*Ie/E*le,me=ne*Ie/E*le;z.projectionMatrix.makePerspective(b,V,Q,me,le,E),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function he(z,oe){oe===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(oe.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let oe=z.near,ve=z.far;_.texture!==null&&(_.depthNear>0&&(oe=_.depthNear),_.depthFar>0&&(ve=_.depthFar)),v.near=T.near=A.near=oe,v.far=T.far=A.far=ve,(P!==v.near||O!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),P=v.near,O=v.far),A.layers.mask=z.layers.mask|2,T.layers.mask=z.layers.mask|4,v.layers.mask=A.layers.mask|T.layers.mask;let fe=z.parent,k=v.cameras;he(v,fe);for(let ie=0;ie<k.length;ie++)he(k[ie],fe);k.length===2?G(v,A,T):v.projectionMatrix.copy(A.projectionMatrix),Me(z,v,fe)};function Me(z,oe,ve){ve===null?z.matrix.copy(oe.matrixWorld):(z.matrix.copy(ve.matrixWorld),z.matrix.invert(),z.matrix.multiply(oe.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(oe.projectionMatrix),z.projectionMatrixInverse.copy(oe.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=vr*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(z){c=z,f!==null&&(f.fixedFoveation=z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let W=null;function _e(z,oe){if(h=oe.getViewerPose(l||o),m=oe,h!==null){let ve=h.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let fe=!1;ve.length!==v.cameras.length&&(v.cameras.length=0,fe=!0);for(let ie=0;ie<ve.length;ie++){let pe=ve[ie],Ie=null;if(d!==null)Ie=d.getViewport(pe);else{let ne=u.getViewSubImage(f,pe);Ie=ne.viewport,ie===0&&(e.setRenderTargetTextures(M,ne.colorTexture,f.ignoreDepthValues?void 0:ne.depthStencilTexture),e.setRenderTarget(M))}let j=S[ie];j===void 0&&(j=new Yt,j.layers.enable(ie),j.viewport=new dt,S[ie]=j),j.matrix.fromArray(pe.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(pe.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(Ie.x,Ie.y,Ie.width,Ie.height),ie===0&&(v.matrix.copy(j.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),fe===!0&&v.cameras.push(j)}let k=s.enabledFeatures;if(k&&k.includes("depth-sensing")){let ie=u.getDepthInformation(ve[0]);ie&&ie.isValid&&ie.texture&&_.init(e,ie,s.renderState)}}for(let ve=0;ve<y.length;ve++){let fe=x[ve],k=y[ve];fe!==null&&k!==void 0&&k.update(fe,oe,l||o)}W&&W(z,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),m=null}let Ae=new Qf;Ae.setAnimationLoop(_e),this.setAnimationLoop=function(z){W=z},this.dispose=function(){}}},Rs=new $t,y3=new Qe;function v3(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,jf(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,M,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,x)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,M,y):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===nn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===nn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let M=e.get(p),y=M.envMap,x=M.envMapRotation;y&&(g.envMap.value=y,Rs.copy(x),Rs.x*=-1,Rs.y*=-1,Rs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Rs.y*=-1,Rs.z*=-1),g.envMapRotation.value.setFromMatrix4(y3.makeRotationFromEuler(Rs)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,M,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===nn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let M=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function M3(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,y){let x=y.program;n.uniformBlockBinding(M,x)}function l(M,y){let x=s[M.id];x===void 0&&(m(M),x=h(M),s[M.id]=x,M.addEventListener("dispose",g));let C=y.program;n.updateUBOMapping(M,C);let w=e.render.frame;r[M.id]!==w&&(f(M),r[M.id]=w)}function h(M){let y=u();M.__bindingPointIndex=y;let x=i.createBuffer(),C=M.__size,w=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,C,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let y=s[M.id],x=M.uniforms,C=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,A=x.length;w<A;w++){let T=Array.isArray(x[w])?x[w]:[x[w]];for(let S=0,v=T.length;S<v;S++){let P=T[S];if(d(P,w,S,C)===!0){let O=P.__offset,F=Array.isArray(P.value)?P.value:[P.value],Z=0;for(let q=0;q<F.length;q++){let K=F[q],$=_(K);typeof K=="number"||typeof K=="boolean"?(P.__data[0]=K,i.bufferSubData(i.UNIFORM_BUFFER,O+Z,P.__data)):K.isMatrix3?(P.__data[0]=K.elements[0],P.__data[1]=K.elements[1],P.__data[2]=K.elements[2],P.__data[3]=0,P.__data[4]=K.elements[3],P.__data[5]=K.elements[4],P.__data[6]=K.elements[5],P.__data[7]=0,P.__data[8]=K.elements[6],P.__data[9]=K.elements[7],P.__data[10]=K.elements[8],P.__data[11]=0):(K.toArray(P.__data,Z),Z+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,y,x,C){let w=M.value,A=y+"_"+x;if(C[A]===void 0)return typeof w=="number"||typeof w=="boolean"?C[A]=w:C[A]=w.clone(),!0;{let T=C[A];if(typeof w=="number"||typeof w=="boolean"){if(T!==w)return C[A]=w,!0}else if(T.equals(w)===!1)return T.copy(w),!0}return!1}function m(M){let y=M.uniforms,x=0,C=16;for(let A=0,T=y.length;A<T;A++){let S=Array.isArray(y[A])?y[A]:[y[A]];for(let v=0,P=S.length;v<P;v++){let O=S[v],F=Array.isArray(O.value)?O.value:[O.value];for(let Z=0,q=F.length;Z<q;Z++){let K=F[Z],$=_(K),G=x%C,he=G%$.boundary,Me=G+he;x+=he,Me!==0&&C-Me<$.storage&&(x+=C-Me),O.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=x,x+=$.storage}}}let w=x%C;return w>0&&(x+=C-w),M.__size=x,M.__cache={},this}function _(M){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function g(M){let y=M.target;y.removeEventListener("dispose",g);let x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Na=class{constructor(e={}){let{canvas:t=Tm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),_=new Int32Array(4),g=null,p=null,M=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ut,this.toneMapping=cs,this.toneMappingExposure=1;let x=this,C=!1,w=0,A=0,T=null,S=-1,v=null,P=new dt,O=new dt,F=null,Z=new We(0),q=0,K=t.width,$=t.height,G=1,he=null,Me=null,W=new dt(0,0,K,$),_e=new dt(0,0,K,$),Ae=!1,z=new xo,oe=!1,ve=!1,fe=new Qe,k=new Qe,ie=new D,pe=new dt,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},j=!1;function ne(){return T===null?G:1}let I=n;function Ue(R,X){return t.getContext(R,X)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",De,!1),I===null){let X="webgl2";if(I=Ue(X,R),I===null)throw Ue(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ae,B,te,Se,le,E,b,V,Q,me,ue,L,N,J,ye,ee,ge,H,Ee,de,Ce,Oe,Ve,U;function Te(){ae=new O2(I),ae.init(),Oe=new m3(I,ae),B=new P2(I,ae,e,Oe),te=new f3(I,ae),B.reverseDepthBuffer&&f&&te.buffers.depth.setReversed(!0),Se=new k2(I),le=new Qx,E=new p3(I,ae,te,le,B,Oe,Se),b=new D2(x),V=new F2(x),Q=new Ym(I),Ve=new C2(I,Q),me=new B2(I,Q,Se,Ve),ue=new H2(I,me,Q,Se),Ee=new V2(I,B,E),ee=new L2(le),L=new jx(x,b,V,ae,B,Ve,ee),N=new v3(x,le),J=new t3,ye=new a3(ae),H=new R2(x,b,V,te,ue,d,c),ge=new h3(x,ue,B),U=new M3(I,Se,B,te),de=new I2(I,ae,Se),Ce=new z2(I,ae,Se),Se.programs=L.programs,x.capabilities=B,x.extensions=ae,x.properties=le,x.renderLists=J,x.shadowMap=ge,x.state=te,x.info=Se}Te();let se=new ph(x,I);this.xr=se,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let R=ae.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ae.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(R){R!==void 0&&(G=R,this.setSize(K,$,!1))},this.getSize=function(R){return R.set(K,$)},this.setSize=function(R,X,re=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=R,$=X,t.width=Math.floor(R*G),t.height=Math.floor(X*G),re===!0&&(t.style.width=R+"px",t.style.height=X+"px"),this.setViewport(0,0,R,X)},this.getDrawingBufferSize=function(R){return R.set(K*G,$*G).floor()},this.setDrawingBufferSize=function(R,X,re){K=R,$=X,G=re,t.width=Math.floor(R*re),t.height=Math.floor(X*re),this.setViewport(0,0,R,X)},this.getCurrentViewport=function(R){return R.copy(P)},this.getViewport=function(R){return R.copy(W)},this.setViewport=function(R,X,re,ce){R.isVector4?W.set(R.x,R.y,R.z,R.w):W.set(R,X,re,ce),te.viewport(P.copy(W).multiplyScalar(G).round())},this.getScissor=function(R){return R.copy(_e)},this.setScissor=function(R,X,re,ce){R.isVector4?_e.set(R.x,R.y,R.z,R.w):_e.set(R,X,re,ce),te.scissor(O.copy(_e).multiplyScalar(G).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(R){te.setScissorTest(Ae=R)},this.setOpaqueSort=function(R){he=R},this.setTransparentSort=function(R){Me=R},this.getClearColor=function(R){return R.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor.apply(H,arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha.apply(H,arguments)},this.clear=function(R=!0,X=!0,re=!0){let ce=0;if(R){let Y=!1;if(T!==null){let Le=T.texture.format;Y=Le===Gh||Le===Hh||Le===Vh}if(Y){let Le=T.texture.type,ke=Le===Pi||Le===Li||Le===mo||Le===gr||Le===Bh||Le===zh,Ye=H.getClearColor(),Ze=H.getClearAlpha(),tt=Ye.r,Be=Ye.g,Fe=Ye.b;ke?(m[0]=tt,m[1]=Be,m[2]=Fe,m[3]=Ze,I.clearBufferuiv(I.COLOR,0,m)):(_[0]=tt,_[1]=Be,_[2]=Fe,_[3]=Ze,I.clearBufferiv(I.COLOR,0,_))}else ce|=I.COLOR_BUFFER_BIT}X&&(ce|=I.DEPTH_BUFFER_BIT),re&&(ce|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(ce)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",De,!1),J.dispose(),ye.dispose(),le.dispose(),b.dispose(),V.dispose(),ue.dispose(),Ve.dispose(),U.dispose(),L.dispose(),se.dispose(),se.removeEventListener("sessionstart",xi),se.removeEventListener("sessionend",$i),hn.stop()};function xe(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let R=Se.autoReset,X=ge.enabled,re=ge.autoUpdate,ce=ge.needsUpdate,Y=ge.type;Te(),Se.autoReset=R,ge.enabled=X,ge.autoUpdate=re,ge.needsUpdate=ce,ge.type=Y}function De(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function qe(R){let X=R.target;X.removeEventListener("dispose",qe),et(X)}function et(R){gt(R),le.remove(R)}function gt(R){let X=le.get(R).programs;X!==void 0&&(X.forEach(function(re){L.releaseProgram(re)}),R.isShaderMaterial&&L.releaseShaderCache(R))}this.renderBufferDirect=function(R,X,re,ce,Y,Le){X===null&&(X=Ie);let ke=Y.isMesh&&Y.matrixWorld.determinant()<0,Ye=$r(R,X,re,ce,Y);te.setMaterial(ce,ke);let Ze=re.index,tt=1;if(ce.wireframe===!0){if(Ze=me.getWireframeAttribute(re),Ze===void 0)return;tt=2}let Be=re.drawRange,Fe=re.attributes.position,He=Be.start*tt,nt=(Be.start+Be.count)*tt;Le!==null&&(He=Math.max(He,Le.start*tt),nt=Math.min(nt,(Le.start+Le.count)*tt)),Ze!==null?(He=Math.max(He,0),nt=Math.min(nt,Ze.count)):Fe!=null&&(He=Math.max(He,0),nt=Math.min(nt,Fe.count));let mt=nt-He;if(mt<0||mt===1/0)return;Ve.setup(Y,ce,Ye,re,Ze);let rn,ft=de;if(Ze!==null&&(rn=Q.get(Ze),ft=Ce,ft.setIndex(rn)),Y.isMesh)ce.wireframe===!0?(te.setLineWidth(ce.wireframeLinewidth*ne()),ft.setMode(I.LINES)):ft.setMode(I.TRIANGLES);else if(Y.isLine){let $e=ce.linewidth;$e===void 0&&($e=1),te.setLineWidth($e*ne()),Y.isLineSegments?ft.setMode(I.LINES):Y.isLineLoop?ft.setMode(I.LINE_LOOP):ft.setMode(I.LINE_STRIP)}else Y.isPoints?ft.setMode(I.POINTS):Y.isSprite&&ft.setMode(I.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)ft.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))ft.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let $e=Y._multiDrawStarts,on=Y._multiDrawCounts,ht=Y._multiDrawCount,Ot=Ze?Q.get(Ze).bytesPerElement:1,Bn=le.get(ce).currentProgram.getUniforms();for(let un=0;un<ht;un++)Bn.setValue(I,"_gl_DrawID",un),ft.render($e[un]/Ot,on[un])}else if(Y.isInstancedMesh)ft.renderInstances(He,mt,Y.count);else if(re.isInstancedBufferGeometry){let $e=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,on=Math.min(re.instanceCount,$e);ft.renderInstances(He,mt,on)}else ft.render(He,mt)};function st(R,X,re){R.transparent===!0&&R.side===xt&&R.forceSinglePass===!1?(R.side=nn,R.needsUpdate=!0,On(R,X,re),R.side=hi,R.needsUpdate=!0,On(R,X,re),R.side=xt):On(R,X,re)}this.compile=function(R,X,re=null){re===null&&(re=R),p=ye.get(re),p.init(X),y.push(p),re.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),R!==re&&R.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights();let ce=new Set;return R.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Le=Y.material;if(Le)if(Array.isArray(Le))for(let ke=0;ke<Le.length;ke++){let Ye=Le[ke];st(Ye,re,Y),ce.add(Ye)}else st(Le,re,Y),ce.add(Le)}),y.pop(),p=null,ce},this.compileAsync=function(R,X,re=null){let ce=this.compile(R,X,re);return new Promise(Y=>{function Le(){if(ce.forEach(function(ke){le.get(ke).currentProgram.isReady()&&ce.delete(ke)}),ce.size===0){Y(R);return}setTimeout(Le,10)}ae.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let Lt=null;function Dt(R){Lt&&Lt(R)}function xi(){hn.stop()}function $i(){hn.start()}let hn=new Qf;hn.setAnimationLoop(Dt),typeof self<"u"&&hn.setContext(self),this.setAnimationLoop=function(R){Lt=R,se.setAnimationLoop(R),R===null?hn.stop():hn.start()},se.addEventListener("sessionstart",xi),se.addEventListener("sessionend",$i),this.render=function(R,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(X),X=se.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,X,T),p=ye.get(R,y.length),p.init(X),y.push(p),k.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),z.setFromProjectionMatrix(k),ve=this.localClippingEnabled,oe=ee.init(this.clippingPlanes,ve),g=J.get(R,M.length),g.init(),M.push(g),se.enabled===!0&&se.isPresenting===!0){let Le=x.xr.getDepthSensingMesh();Le!==null&&Ki(Le,X,-1/0,x.sortObjects)}Ki(R,X,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(he,Me),j=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,j&&H.addToRenderList(g,R),this.info.render.frame++,oe===!0&&ee.beginShadows();let re=p.state.shadowsArray;ge.render(re,R,X),oe===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset();let ce=g.opaque,Y=g.transmissive;if(p.setupLights(),X.isArrayCamera){let Le=X.cameras;if(Y.length>0)for(let ke=0,Ye=Le.length;ke<Ye;ke++){let Ze=Le[ke];qt(ce,Y,R,Ze)}j&&H.render(R);for(let ke=0,Ye=Le.length;ke<Ye;ke++){let Ze=Le[ke];$n(g,R,Ze,Ze.viewport)}}else Y.length>0&&qt(ce,Y,R,X),j&&H.render(R),$n(g,R,X);T!==null&&(E.updateMultisampleRenderTarget(T),E.updateRenderTargetMipmap(T)),R.isScene===!0&&R.onAfterRender(x,R,X),Ve.resetDefaultState(),S=-1,v=null,y.pop(),y.length>0?(p=y[y.length-1],oe===!0&&ee.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function Ki(R,X,re,ce){if(R.visible===!1)return;if(R.layers.test(X.layers)){if(R.isGroup)re=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(X);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||z.intersectsSprite(R)){ce&&pe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(k);let ke=ue.update(R),Ye=R.material;Ye.visible&&g.push(R,ke,Ye,re,pe.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||z.intersectsObject(R))){let ke=ue.update(R),Ye=R.material;if(ce&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),pe.copy(R.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),pe.copy(ke.boundingSphere.center)),pe.applyMatrix4(R.matrixWorld).applyMatrix4(k)),Array.isArray(Ye)){let Ze=ke.groups;for(let tt=0,Be=Ze.length;tt<Be;tt++){let Fe=Ze[tt],He=Ye[Fe.materialIndex];He&&He.visible&&g.push(R,ke,He,re,pe.z,Fe)}}else Ye.visible&&g.push(R,ke,Ye,re,pe.z,null)}}let Le=R.children;for(let ke=0,Ye=Le.length;ke<Ye;ke++)Ki(Le[ke],X,re,ce)}function $n(R,X,re,ce){let Y=R.opaque,Le=R.transmissive,ke=R.transparent;p.setupLightsView(re),oe===!0&&ee.setGlobalState(x.clippingPlanes,re),ce&&te.viewport(P.copy(ce)),Y.length>0&&yn(Y,X,re),Le.length>0&&yn(Le,X,re),ke.length>0&&yn(ke,X,re),te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function qt(R,X,re,ce){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ce.id]===void 0&&(p.state.transmissionRenderTarget[ce.id]=new ti(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?zs:Pi,minFilter:li,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ut.workingColorSpace}));let Le=p.state.transmissionRenderTarget[ce.id],ke=ce.viewport||P;Le.setSize(ke.z,ke.w);let Ye=x.getRenderTarget();x.setRenderTarget(Le),x.getClearColor(Z),q=x.getClearAlpha(),q<1&&x.setClearColor(16777215,.5),x.clear(),j&&H.render(re);let Ze=x.toneMapping;x.toneMapping=cs;let tt=ce.viewport;if(ce.viewport!==void 0&&(ce.viewport=void 0),p.setupLightsView(ce),oe===!0&&ee.setGlobalState(x.clippingPlanes,ce),yn(R,re,ce),E.updateMultisampleRenderTarget(Le),E.updateRenderTargetMipmap(Le),ae.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let Fe=0,He=X.length;Fe<He;Fe++){let nt=X[Fe],mt=nt.object,rn=nt.geometry,ft=nt.material,$e=nt.group;if(ft.side===xt&&mt.layers.test(ce.layers)){let on=ft.side;ft.side=nn,ft.needsUpdate=!0,Ji(mt,re,ce,rn,ft,$e),ft.side=on,ft.needsUpdate=!0,Be=!0}}Be===!0&&(E.updateMultisampleRenderTarget(Le),E.updateRenderTargetMipmap(Le))}x.setRenderTarget(Ye),x.setClearColor(Z,q),tt!==void 0&&(ce.viewport=tt),x.toneMapping=Ze}function yn(R,X,re){let ce=X.isScene===!0?X.overrideMaterial:null;for(let Y=0,Le=R.length;Y<Le;Y++){let ke=R[Y],Ye=ke.object,Ze=ke.geometry,tt=ce===null?ke.material:ce,Be=ke.group;Ye.layers.test(re.layers)&&Ji(Ye,X,re,Ze,tt,Be)}}function Ji(R,X,re,ce,Y,Le){R.onBeforeRender(x,X,re,ce,Y,Le),R.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Y.onBeforeRender(x,X,re,ce,R,Le),Y.transparent===!0&&Y.side===xt&&Y.forceSinglePass===!1?(Y.side=nn,Y.needsUpdate=!0,x.renderBufferDirect(re,X,ce,Y,R,Le),Y.side=hi,Y.needsUpdate=!0,x.renderBufferDirect(re,X,ce,Y,R,Le),Y.side=xt):x.renderBufferDirect(re,X,ce,Y,R,Le),R.onAfterRender(x,X,re,ce,Y,Le)}function On(R,X,re){X.isScene!==!0&&(X=Ie);let ce=le.get(R),Y=p.state.lights,Le=p.state.shadowsArray,ke=Y.state.version,Ye=L.getParameters(R,Y.state,Le,X,re),Ze=L.getProgramCacheKey(Ye),tt=ce.programs;ce.environment=R.isMeshStandardMaterial?X.environment:null,ce.fog=X.fog,ce.envMap=(R.isMeshStandardMaterial?V:b).get(R.envMap||ce.environment),ce.envMapRotation=ce.environment!==null&&R.envMap===null?X.environmentRotation:R.envMapRotation,tt===void 0&&(R.addEventListener("dispose",qe),tt=new Map,ce.programs=tt);let Be=tt.get(Ze);if(Be!==void 0){if(ce.currentProgram===Be&&ce.lightsStateVersion===ke)return Ms(R,Ye),Be}else Ye.uniforms=L.getUniforms(R),R.onBeforeCompile(Ye,x),Be=L.acquireProgram(Ye,Ze),tt.set(Ze,Be),ce.uniforms=Ye.uniforms;let Fe=ce.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Fe.clippingPlanes=ee.uniform),Ms(R,Ye),ce.needsLights=yi(R),ce.lightsStateVersion=ke,ce.needsLights&&(Fe.ambientLightColor.value=Y.state.ambient,Fe.lightProbe.value=Y.state.probe,Fe.directionalLights.value=Y.state.directional,Fe.directionalLightShadows.value=Y.state.directionalShadow,Fe.spotLights.value=Y.state.spot,Fe.spotLightShadows.value=Y.state.spotShadow,Fe.rectAreaLights.value=Y.state.rectArea,Fe.ltc_1.value=Y.state.rectAreaLTC1,Fe.ltc_2.value=Y.state.rectAreaLTC2,Fe.pointLights.value=Y.state.point,Fe.pointLightShadows.value=Y.state.pointShadow,Fe.hemisphereLights.value=Y.state.hemi,Fe.directionalShadowMap.value=Y.state.directionalShadowMap,Fe.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Fe.spotShadowMap.value=Y.state.spotShadowMap,Fe.spotLightMatrix.value=Y.state.spotLightMatrix,Fe.spotLightMap.value=Y.state.spotLightMap,Fe.pointShadowMap.value=Y.state.pointShadowMap,Fe.pointShadowMatrix.value=Y.state.pointShadowMatrix),ce.currentProgram=Be,ce.uniformsList=null,Be}function _i(R){if(R.uniformsList===null){let X=R.currentProgram.getUniforms();R.uniformsList=fr.seqWithValue(X.seq,R.uniforms)}return R.uniformsList}function Ms(R,X){let re=le.get(R);re.outputColorSpace=X.outputColorSpace,re.batching=X.batching,re.batchingColor=X.batchingColor,re.instancing=X.instancing,re.instancingColor=X.instancingColor,re.instancingMorph=X.instancingMorph,re.skinning=X.skinning,re.morphTargets=X.morphTargets,re.morphNormals=X.morphNormals,re.morphColors=X.morphColors,re.morphTargetsCount=X.morphTargetsCount,re.numClippingPlanes=X.numClippingPlanes,re.numIntersection=X.numClipIntersection,re.vertexAlphas=X.vertexAlphas,re.vertexTangents=X.vertexTangents,re.toneMapping=X.toneMapping}function $r(R,X,re,ce,Y){X.isScene!==!0&&(X=Ie),E.resetTextureUnits();let Le=X.fog,ke=ce.isMeshStandardMaterial?X.environment:null,Ye=T===null?x.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:xn,Ze=(ce.isMeshStandardMaterial?V:b).get(ce.envMap||ke),tt=ce.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,Be=!!re.attributes.tangent&&(!!ce.normalMap||ce.anisotropy>0),Fe=!!re.morphAttributes.position,He=!!re.morphAttributes.normal,nt=!!re.morphAttributes.color,mt=cs;ce.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(mt=x.toneMapping);let rn=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,ft=rn!==void 0?rn.length:0,$e=le.get(ce),on=p.state.lights;if(oe===!0&&(ve===!0||R!==v)){let Qt=R===v&&ce.id===S;ee.setState(ce,R,Qt)}let ht=!1;ce.version===$e.__version?($e.needsLights&&$e.lightsStateVersion!==on.state.version||$e.outputColorSpace!==Ye||Y.isBatchedMesh&&$e.batching===!1||!Y.isBatchedMesh&&$e.batching===!0||Y.isBatchedMesh&&$e.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&$e.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&$e.instancing===!1||!Y.isInstancedMesh&&$e.instancing===!0||Y.isSkinnedMesh&&$e.skinning===!1||!Y.isSkinnedMesh&&$e.skinning===!0||Y.isInstancedMesh&&$e.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&$e.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&$e.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&$e.instancingMorph===!1&&Y.morphTexture!==null||$e.envMap!==Ze||ce.fog===!0&&$e.fog!==Le||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==ee.numPlanes||$e.numIntersection!==ee.numIntersection)||$e.vertexAlphas!==tt||$e.vertexTangents!==Be||$e.morphTargets!==Fe||$e.morphNormals!==He||$e.morphColors!==nt||$e.toneMapping!==mt||$e.morphTargetsCount!==ft)&&(ht=!0):(ht=!0,$e.__version=ce.version);let Ot=$e.currentProgram;ht===!0&&(Ot=On(ce,X,Y));let Bn=!1,un=!1,bs=!1,yt=Ot.getUniforms(),fn=$e.uniforms;if(te.useProgram(Ot.program)&&(Bn=!0,un=!0,bs=!0),ce.id!==S&&(S=ce.id,un=!0),Bn||v!==R){te.buffers.depth.getReversed()?(fe.copy(R.projectionMatrix),Em(fe),Rm(fe),yt.setValue(I,"projectionMatrix",fe)):yt.setValue(I,"projectionMatrix",R.projectionMatrix),yt.setValue(I,"viewMatrix",R.matrixWorldInverse);let Tn=yt.map.cameraPosition;Tn!==void 0&&Tn.setValue(I,ie.setFromMatrixPosition(R.matrixWorld)),B.logarithmicDepthBuffer&&yt.setValue(I,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ce.isMeshPhongMaterial||ce.isMeshToonMaterial||ce.isMeshLambertMaterial||ce.isMeshBasicMaterial||ce.isMeshStandardMaterial||ce.isShaderMaterial)&&yt.setValue(I,"isOrthographic",R.isOrthographicCamera===!0),v!==R&&(v=R,un=!0,bs=!0)}if(Y.isSkinnedMesh){yt.setOptional(I,Y,"bindMatrix"),yt.setOptional(I,Y,"bindMatrixInverse");let Qt=Y.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),yt.setValue(I,"boneTexture",Qt.boneTexture,E))}Y.isBatchedMesh&&(yt.setOptional(I,Y,"batchingTexture"),yt.setValue(I,"batchingTexture",Y._matricesTexture,E),yt.setOptional(I,Y,"batchingIdTexture"),yt.setValue(I,"batchingIdTexture",Y._indirectTexture,E),yt.setOptional(I,Y,"batchingColorTexture"),Y._colorsTexture!==null&&yt.setValue(I,"batchingColorTexture",Y._colorsTexture,E));let dn=re.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&Ee.update(Y,re,Ot),(un||$e.receiveShadow!==Y.receiveShadow)&&($e.receiveShadow=Y.receiveShadow,yt.setValue(I,"receiveShadow",Y.receiveShadow)),ce.isMeshGouraudMaterial&&ce.envMap!==null&&(fn.envMap.value=Ze,fn.flipEnvMap.value=Ze.isCubeTexture&&Ze.isRenderTargetTexture===!1?-1:1),ce.isMeshStandardMaterial&&ce.envMap===null&&X.environment!==null&&(fn.envMapIntensity.value=X.environmentIntensity),un&&(yt.setValue(I,"toneMappingExposure",x.toneMappingExposure),$e.needsLights&&ai(fn,bs),Le&&ce.fog===!0&&N.refreshFogUniforms(fn,Le),N.refreshMaterialUniforms(fn,ce,G,$,p.state.transmissionRenderTarget[R.id]),fr.upload(I,_i($e),fn,E)),ce.isShaderMaterial&&ce.uniformsNeedUpdate===!0&&(fr.upload(I,_i($e),fn,E),ce.uniformsNeedUpdate=!1),ce.isSpriteMaterial&&yt.setValue(I,"center",Y.center),yt.setValue(I,"modelViewMatrix",Y.modelViewMatrix),yt.setValue(I,"normalMatrix",Y.normalMatrix),yt.setValue(I,"modelMatrix",Y.matrixWorld),ce.isShaderMaterial||ce.isRawShaderMaterial){let Qt=ce.uniformsGroups;for(let Tn=0,ji=Qt.length;Tn<ji;Tn++){let f0=Qt[Tn];U.update(f0,Ot),U.bind(f0,Ot)}}return Ot}function ai(R,X){R.ambientLightColor.needsUpdate=X,R.lightProbe.needsUpdate=X,R.directionalLights.needsUpdate=X,R.directionalLightShadows.needsUpdate=X,R.pointLights.needsUpdate=X,R.pointLightShadows.needsUpdate=X,R.spotLights.needsUpdate=X,R.spotLightShadows.needsUpdate=X,R.rectAreaLights.needsUpdate=X,R.hemisphereLights.needsUpdate=X}function yi(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(R,X,re){le.get(R.texture).__webglTexture=X,le.get(R.depthTexture).__webglTexture=re;let ce=le.get(R);ce.__hasExternalTextures=!0,ce.__autoAllocateDepthBuffer=re===void 0,ce.__autoAllocateDepthBuffer||ae.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ce.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,X){let re=le.get(R);re.__webglFramebuffer=X,re.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(R,X=0,re=0){T=R,w=X,A=re;let ce=!0,Y=null,Le=!1,ke=!1;if(R){let Ze=le.get(R);if(Ze.__useDefaultFramebuffer!==void 0)te.bindFramebuffer(I.FRAMEBUFFER,null),ce=!1;else if(Ze.__webglFramebuffer===void 0)E.setupRenderTarget(R);else if(Ze.__hasExternalTextures)E.rebindTextures(R,le.get(R.texture).__webglTexture,le.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Fe=R.depthTexture;if(Ze.__boundDepthTexture!==Fe){if(Fe!==null&&le.has(Fe)&&(R.width!==Fe.image.width||R.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(R)}}let tt=R.texture;(tt.isData3DTexture||tt.isDataArrayTexture||tt.isCompressedArrayTexture)&&(ke=!0);let Be=le.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Be[X])?Y=Be[X][re]:Y=Be[X],Le=!0):R.samples>0&&E.useMultisampledRTT(R)===!1?Y=le.get(R).__webglMultisampledFramebuffer:Array.isArray(Be)?Y=Be[re]:Y=Be,P.copy(R.viewport),O.copy(R.scissor),F=R.scissorTest}else P.copy(W).multiplyScalar(G).floor(),O.copy(_e).multiplyScalar(G).floor(),F=Ae;if(te.bindFramebuffer(I.FRAMEBUFFER,Y)&&ce&&te.drawBuffers(R,Y),te.viewport(P),te.scissor(O),te.setScissorTest(F),Le){let Ze=le.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ze.__webglTexture,re)}else if(ke){let Ze=le.get(R.texture),tt=X||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ze.__webglTexture,re||0,tt)}S=-1},this.readRenderTargetPixels=function(R,X,re,ce,Y,Le,ke){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=le.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ke!==void 0&&(Ye=Ye[ke]),Ye){te.bindFramebuffer(I.FRAMEBUFFER,Ye);try{let Ze=R.texture,tt=Ze.format,Be=Ze.type;if(!B.textureFormatReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!B.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=R.width-ce&&re>=0&&re<=R.height-Y&&I.readPixels(X,re,ce,Y,Oe.convert(tt),Oe.convert(Be),Le)}finally{let Ze=T!==null?le.get(T).__webglFramebuffer:null;te.bindFramebuffer(I.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(R,X,re,ce,Y,Le,ke){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=le.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ke!==void 0&&(Ye=Ye[ke]),Ye){let Ze=R.texture,tt=Ze.format,Be=Ze.type;if(!B.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!B.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=R.width-ce&&re>=0&&re<=R.height-Y){te.bindFramebuffer(I.FRAMEBUFFER,Ye);let Fe=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Fe),I.bufferData(I.PIXEL_PACK_BUFFER,Le.byteLength,I.STREAM_READ),I.readPixels(X,re,ce,Y,Oe.convert(tt),Oe.convert(Be),0);let He=T!==null?le.get(T).__webglFramebuffer:null;te.bindFramebuffer(I.FRAMEBUFFER,He);let nt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Am(I,nt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Fe),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Le),I.deleteBuffer(Fe),I.deleteSync(nt),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,X=null,re=0){R.isTexture!==!0&&(so("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,R=arguments[1]);let ce=Math.pow(2,-re),Y=Math.floor(R.image.width*ce),Le=Math.floor(R.image.height*ce),ke=X!==null?X.x:0,Ye=X!==null?X.y:0;E.setTexture2D(R,0),I.copyTexSubImage2D(I.TEXTURE_2D,re,0,0,ke,Ye,Y,Le),te.unbindTexture()},this.copyTextureToTexture=function(R,X,re=null,ce=null,Y=0){R.isTexture!==!0&&(so("WebGLRenderer: copyTextureToTexture function signature has changed."),ce=arguments[0]||null,R=arguments[1],X=arguments[2],Y=arguments[3]||0,re=null);let Le,ke,Ye,Ze,tt,Be,Fe,He,nt,mt=R.isCompressedTexture?R.mipmaps[Y]:R.image;re!==null?(Le=re.max.x-re.min.x,ke=re.max.y-re.min.y,Ye=re.isBox3?re.max.z-re.min.z:1,Ze=re.min.x,tt=re.min.y,Be=re.isBox3?re.min.z:0):(Le=mt.width,ke=mt.height,Ye=mt.depth||1,Ze=0,tt=0,Be=0),ce!==null?(Fe=ce.x,He=ce.y,nt=ce.z):(Fe=0,He=0,nt=0);let rn=Oe.convert(X.format),ft=Oe.convert(X.type),$e;X.isData3DTexture?(E.setTexture3D(X,0),$e=I.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(E.setTexture2DArray(X,0),$e=I.TEXTURE_2D_ARRAY):(E.setTexture2D(X,0),$e=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,X.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,X.unpackAlignment);let on=I.getParameter(I.UNPACK_ROW_LENGTH),ht=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Ot=I.getParameter(I.UNPACK_SKIP_PIXELS),Bn=I.getParameter(I.UNPACK_SKIP_ROWS),un=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,mt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,mt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ze),I.pixelStorei(I.UNPACK_SKIP_ROWS,tt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Be);let bs=R.isDataArrayTexture||R.isData3DTexture,yt=X.isDataArrayTexture||X.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let fn=le.get(R),dn=le.get(X),Qt=le.get(fn.__renderTarget),Tn=le.get(dn.__renderTarget);te.bindFramebuffer(I.READ_FRAMEBUFFER,Qt.__webglFramebuffer),te.bindFramebuffer(I.DRAW_FRAMEBUFFER,Tn.__webglFramebuffer);for(let ji=0;ji<Ye;ji++)bs&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,le.get(R).__webglTexture,Y,Be+ji),R.isDepthTexture?(yt&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,le.get(X).__webglTexture,Y,nt+ji),I.blitFramebuffer(Ze,tt,Le,ke,Fe,He,Le,ke,I.DEPTH_BUFFER_BIT,I.NEAREST)):yt?I.copyTexSubImage3D($e,Y,Fe,He,nt+ji,Ze,tt,Le,ke):I.copyTexSubImage2D($e,Y,Fe,He,nt+ji,Ze,tt,Le,ke);te.bindFramebuffer(I.READ_FRAMEBUFFER,null),te.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else yt?R.isDataTexture||R.isData3DTexture?I.texSubImage3D($e,Y,Fe,He,nt,Le,ke,Ye,rn,ft,mt.data):X.isCompressedArrayTexture?I.compressedTexSubImage3D($e,Y,Fe,He,nt,Le,ke,Ye,rn,mt.data):I.texSubImage3D($e,Y,Fe,He,nt,Le,ke,Ye,rn,ft,mt):R.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Y,Fe,He,Le,ke,rn,ft,mt.data):R.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Y,Fe,He,mt.width,mt.height,rn,mt.data):I.texSubImage2D(I.TEXTURE_2D,Y,Fe,He,Le,ke,rn,ft,mt);I.pixelStorei(I.UNPACK_ROW_LENGTH,on),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ht),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ot),I.pixelStorei(I.UNPACK_SKIP_ROWS,Bn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,un),Y===0&&X.generateMipmaps&&I.generateMipmap($e),te.unbindTexture()},this.copyTextureToTexture3D=function(R,X,re=null,ce=null,Y=0){return R.isTexture!==!0&&(so("WebGLRenderer: copyTextureToTexture3D function signature has changed."),re=arguments[0]||null,ce=arguments[1]||null,R=arguments[2],X=arguments[3],Y=arguments[4]||0),so('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,X,re,ce,Y)},this.initRenderTarget=function(R){le.get(R).__webglFramebuffer===void 0&&E.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?E.setTextureCube(R,0):R.isData3DTexture?E.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?E.setTexture2DArray(R,0):E.setTexture2D(R,0),te.unbindTexture()},this.resetState=function(){w=0,A=0,T=null,te.reset(),Ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}},Ua=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new We(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Er=class extends Mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $t,this.environmentIntensity=1,this.environmentRotation=new $t,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},_o=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=jl,this.updateRanges=[],this.version=0,this.uuid=Vn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},vn=new D,yo=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix4(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyNormalMatrix(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.transformDirection(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Qn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Qn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Qn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Qn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Qn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),s=vt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),s=vt(s,this.array),r=vt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new It(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var mf=new D,gf=new dt,xf=new dt,b3=new D,_f=new Qe,fa=new D,al=new Nn,yf=new Qe,cl=new Mr,Fa=class extends at{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=x0,this.bindMatrix=new Qe,this.bindMatrixInverse=new Qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Hn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,fa),this.boundingBox.expandByPoint(fa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Nn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,fa),this.boundingSphere.expandByPoint(fa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),al.copy(this.boundingSphere),al.applyMatrix4(s),e.ray.intersectsSphere(al)!==!1&&(yf.copy(s).invert(),cl.copy(e.ray).applyMatrix4(yf),!(this.boundingBox!==null&&cl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,cl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new dt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===x0?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Jp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;gf.fromBufferAttribute(s.attributes.skinIndex,e),xf.fromBufferAttribute(s.attributes.skinWeight,e),mf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=xf.getComponent(r);if(o!==0){let a=gf.getComponent(r);_f.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(b3.copy(mf).applyMatrix4(_f),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},vo=class extends Mt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Oa=class extends sn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=gn,h=gn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},vf=new Qe,S3=new Qe,Ba=class i{constructor(e=[],t=[]){this.uuid=Vn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:S3;vf.multiplyMatrices(a,t[r]),vf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Oa(t,e,e,kn,ei);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new vo),this.bones.push(o),this.boneInverses.push(new Qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Ns=class extends It{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},rr=new Qe,Mf=new Qe,da=[],bf=new Hn,w3=new Qe,eo=new at,to=new Nn,ui=class extends at{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ns(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,w3)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Hn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rr),bf.copy(e.boundingBox).applyMatrix4(rr),this.boundingBox.union(bf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Nn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rr),to.copy(e.boundingSphere).applyMatrix4(rr),this.boundingSphere.union(to)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(eo.geometry=this.geometry,eo.material=this.material,eo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),to.copy(this.boundingSphere),to.applyMatrix4(n),e.ray.intersectsSphere(to)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,rr),Mf.multiplyMatrices(n,rr),eo.matrixWorld=Mf,eo.raycast(e,da);for(let o=0,a=da.length;o<a;o++){let c=da[o];c.instanceId=r,c.object=this,t.push(c)}da.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ns(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Oa(new Float32Array(s*this.count),s,this.count,kh,ei));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Us=class extends En{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},za=new D,ka=new D,Sf=new Qe,no=new Mr,pa=new Nn,ll=new D,wf=new D,Rr=class extends Mt{constructor(e=new _t,t=new Us){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)za.fromBufferAttribute(t,s-1),ka.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=za.distanceTo(ka);e.setAttribute("lineDistance",new it(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(s),pa.radius+=r,e.ray.intersectsSphere(pa)===!1)return;Sf.copy(s).invert(),no.copy(e.ray).applyMatrix4(Sf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=d,g=m-1;_<g;_+=l){let p=h.getX(_),M=h.getX(_+1),y=ma(this,e,no,c,p,M);y&&t.push(y)}if(this.isLineLoop){let _=h.getX(m-1),g=h.getX(d),p=ma(this,e,no,c,_,g);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let _=d,g=m-1;_<g;_+=l){let p=ma(this,e,no,c,_,_+1);p&&t.push(p)}if(this.isLineLoop){let _=ma(this,e,no,c,m-1,d);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ma(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(za.fromBufferAttribute(o,s),ka.fromBufferAttribute(o,r),t.distanceSqToSegment(za,ka,ll,wf)>n)return;ll.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ll);if(!(c<e.near||c>e.far))return{distance:c,point:wf.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Tf=new D,Af=new D,Cr=class extends Rr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Tf.fromBufferAttribute(t,s),Af.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Tf.distanceTo(Af);e.setAttribute("lineDistance",new it(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Va=class extends Rr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Mo=class extends En{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ef=new Qe,mh=new Mr,ga=new Nn,xa=new D,Ha=class extends Mt{constructor(e=new _t,t=new Mo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(s),ga.radius+=r,e.ray.intersectsSphere(ga)===!1)return;Ef.copy(s).invert(),mh.copy(e.ray).applyMatrix4(Ef);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,_=d;m<_;m++){let g=l.getX(m);xa.fromBufferAttribute(u,g),Rf(xa,g,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,_=d;m<_;m++)xa.fromBufferAttribute(u,m),Rf(xa,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Rf(i,e,t,n,s,r,o){let a=mh.distanceSqToPoint(i);if(a<t){let c=new D;mh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Fs=class extends sn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Ne:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new D,s=[],r=[],o=[],a=new D,c=new Qe;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new D)}r[0]=new D,o[0]=new D;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(tn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(tn(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},bo=class extends Gn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ne){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},gh=class extends bo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Yh(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var _a=new D,hl=new Yh,ul=new Yh,fl=new Yh,Di=class extends Gn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(_a.subVectors(s[0],s[1]).add(s[0]),l=_a);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(_a.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=_a),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),hl.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,_,g),ul.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,_,g),fl.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(hl.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),ul.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),fl.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(hl.calc(c),ul.calc(c),fl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Cf(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function T3(i,e){let t=1-i;return t*t*e}function A3(i,e){return 2*(1-i)*i*e}function E3(i,e){return i*i*e}function ho(i,e,t,n){return T3(i,e)+A3(i,t)+E3(i,n)}function R3(i,e){let t=1-i;return t*t*t*e}function C3(i,e){let t=1-i;return 3*t*t*i*e}function I3(i,e){return 3*(1-i)*i*i*e}function P3(i,e){return i*i*i*e}function uo(i,e,t,n,s){return R3(i,e)+C3(i,t)+I3(i,n)+P3(i,s)}var Ga=class extends Gn{constructor(e=new Ne,t=new Ne,n=new Ne,s=new Ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ne){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(uo(e,s.x,r.x,o.x,a.x),uo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},So=class extends Gn{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(uo(e,s.x,r.x,o.x,a.x),uo(e,s.y,r.y,o.y,a.y),uo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wa=class extends Gn{constructor(e=new Ne,t=new Ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ne){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xh=class extends Gn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xa=class extends Gn{constructor(e=new Ne,t=new Ne,n=new Ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ne){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ho(e,s.x,r.x,o.x),ho(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qa=class extends Gn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ho(e,s.x,r.x,o.x),ho(e,s.y,r.y,o.y),ho(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ya=class extends Gn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ne){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Cf(a,c.x,l.x,h.x,u.x),Cf(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ne().fromArray(s))}return this}},Za=Object.freeze({__proto__:null,ArcCurve:gh,CatmullRomCurve3:Di,CubicBezierCurve:Ga,CubicBezierCurve3:So,EllipseCurve:bo,LineCurve:Wa,LineCurve3:xh,QuadraticBezierCurve:Xa,QuadraticBezierCurve3:qa,SplineCurve:Ya}),_h=class extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Za[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Za[s.type]().fromJSON(s))}return this}},$a=class extends _h{constructor(e){super(),this.type="Path",this.currentPoint=new Ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Wa(this.currentPoint.clone(),new Ne(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Xa(this.currentPoint.clone(),new Ne(e,t),new Ne(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Ga(this.currentPoint.clone(),new Ne(e,t),new Ne(n,s),new Ne(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ya(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new bo(e,t,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Ht=class i extends _t{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,_=[],g=n/2,p=0;M(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new it(u,3)),this.setAttribute("normal",new it(f,3)),this.setAttribute("uv",new it(d,2));function M(){let x=new D,C=new D,w=0,A=(t-e)/n;for(let T=0;T<=r;T++){let S=[],v=T/r,P=v*(t-e)+e;for(let O=0;O<=s;O++){let F=O/s,Z=F*c+a,q=Math.sin(Z),K=Math.cos(Z);C.x=P*q,C.y=-v*n+g,C.z=P*K,u.push(C.x,C.y,C.z),x.set(q,A,K).normalize(),f.push(x.x,x.y,x.z),d.push(F,1-v),S.push(m++)}_.push(S)}for(let T=0;T<s;T++)for(let S=0;S<r;S++){let v=_[S][T],P=_[S+1][T],O=_[S+1][T+1],F=_[S][T+1];(e>0||S!==0)&&(h.push(v,P,F),w+=3),(t>0||S!==r-1)&&(h.push(P,O,F),w+=3)}l.addGroup(p,w,0),p+=w}function y(x){let C=m,w=new Ne,A=new D,T=0,S=x===!0?e:t,v=x===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,g*v,0),f.push(0,v,0),d.push(.5,.5),m++;let P=m;for(let O=0;O<=s;O++){let Z=O/s*c+a,q=Math.cos(Z),K=Math.sin(Z);A.x=S*K,A.y=g*v,A.z=S*q,u.push(A.x,A.y,A.z),f.push(0,v,0),w.x=q*.5+.5,w.y=K*.5*v+.5,d.push(w.x,w.y),m++}for(let O=0;O<s;O++){let F=C+O,Z=P+O;x===!0?h.push(Z,Z+1,F):h.push(Z+1,Z,F),T+=3}l.addGroup(p,T,x===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var yh=class i extends _t{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new it(r,3)),this.setAttribute("normal",new it(r.slice(),3)),this.setAttribute("uv",new it(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let y=new D,x=new D,C=new D;for(let w=0;w<t.length;w+=3)d(t[w+0],y),d(t[w+1],x),d(t[w+2],C),c(y,x,C,M)}function c(M,y,x,C){let w=C+1,A=[];for(let T=0;T<=w;T++){A[T]=[];let S=M.clone().lerp(x,T/w),v=y.clone().lerp(x,T/w),P=w-T;for(let O=0;O<=P;O++)O===0&&T===w?A[T][O]=S:A[T][O]=S.clone().lerp(v,O/P)}for(let T=0;T<w;T++)for(let S=0;S<2*(w-T)-1;S++){let v=Math.floor(S/2);S%2===0?(f(A[T][v+1]),f(A[T+1][v]),f(A[T][v])):(f(A[T][v+1]),f(A[T+1][v+1]),f(A[T+1][v]))}}function l(M){let y=new D;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(M),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function h(){let M=new D;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];let x=g(M)/2/Math.PI+.5,C=p(M)/Math.PI+.5;o.push(x,1-C)}m(),u()}function u(){for(let M=0;M<o.length;M+=6){let y=o[M+0],x=o[M+2],C=o[M+4],w=Math.max(y,x,C),A=Math.min(y,x,C);w>.9&&A<.1&&(y<.2&&(o[M+0]+=1),x<.2&&(o[M+2]+=1),C<.2&&(o[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,y){let x=M*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function m(){let M=new D,y=new D,x=new D,C=new D,w=new Ne,A=new Ne,T=new Ne;for(let S=0,v=0;S<r.length;S+=9,v+=6){M.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),x.set(r[S+6],r[S+7],r[S+8]),w.set(o[v+0],o[v+1]),A.set(o[v+2],o[v+3]),T.set(o[v+4],o[v+5]),C.copy(M).add(y).add(x).divideScalar(3);let P=g(C);_(w,v+0,M,P),_(A,v+2,y,P),_(T,v+4,x,P)}}function _(M,y,x,C){C<0&&M.x===1&&(o[y]=M.x-1),x.x===0&&x.z===0&&(o[y]=C/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var wo=class extends $a{constructor(e){super(e),this.uuid=Vn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new $a().fromJSON(s))}return this}},L3={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=sd(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,f,d;if(n&&(r=O3(i,e,r,t)),i.length>80*t){a=l=i[0],c=h=i[1];for(let m=t;m<s;m+=t)u=i[m],f=i[m+1],u<a&&(a=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return To(r,o,t,a,c,d,0),o}};function sd(i,e,t,n,s){let r,o;if(s===Z3(i,e,t,n)>0)for(r=e;r<t;r+=n)o=If(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=If(r,i[r],i[r+1],o);return o&&ac(o,o.next)&&(Eo(o),o=o.next),o}function Os(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ac(t,t.next)||Nt(t.prev,t,t.next)===0)){if(Eo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function To(i,e,t,n,s,r,o){if(!i)return;!o&&r&&H3(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?N3(i,n,s,r):D3(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),Eo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=U3(Os(i),e,t),To(i,e,t,n,s,r,2)):o===2&&F3(i,e,t,n,s,r):To(Os(i),e,t,n,s,r,1);break}}}function D3(i){let e=i.prev,t=i,n=i.next;if(Nt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,f=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l,m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&cr(s,a,r,c,o,l,m.x,m.y)&&Nt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function N3(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Nt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,m=h<u?h<f?h:f:u<f?u:f,_=a>c?a>l?a:l:c>l?c:l,g=h>u?h>f?h:f:u>f?u:f,p=vh(d,m,e,t,n),M=vh(_,g,e,t,n),y=i.prevZ,x=i.nextZ;for(;y&&y.z>=p&&x&&x.z<=M;){if(y.x>=d&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&cr(a,h,c,u,l,f,y.x,y.y)&&Nt(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=d&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&cr(a,h,c,u,l,f,x.x,x.y)&&Nt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&cr(a,h,c,u,l,f,y.x,y.y)&&Nt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=M;){if(x.x>=d&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&cr(a,h,c,u,l,f,x.x,x.y)&&Nt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function U3(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!ac(s,r)&&rd(s,n,n.next,r)&&Ao(s,r)&&Ao(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Eo(n),Eo(n.next),n=i=r),n=n.next}while(n!==i);return Os(n)}function F3(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&X3(o,a)){let c=od(o,a);o=Os(o,o.next),c=Os(c,c.next),To(o,e,t,n,s,r,0),To(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function O3(i,e,t,n){let s=[],r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=sd(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(W3(l));for(s.sort(B3),r=0;r<s.length;r++)t=z3(s[r],t);return t}function B3(i,e){return i.x-e.x}function z3(i,e){let t=k3(i,e);if(!t)return e;let n=od(t,i);return Os(n,n.next),Os(t,t.next)}function k3(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&cr(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),Ao(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&V3(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function V3(i,e){return Nt(i.prev,i,e.prev)<0&&Nt(e.next,i,i.next)<0}function H3(i,e,t,n){let s=i;do s.z===0&&(s.z=vh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,G3(s)}function G3(i){let e,t,n,s,r,o,a,c,l=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,l*=2}while(o>1);return i}function vh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function W3(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function cr(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function X3(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!q3(i,e)&&(Ao(i,e)&&Ao(e,i)&&Y3(i,e)&&(Nt(i.prev,i,e.prev)||Nt(i,e.prev,e))||ac(i,e)&&Nt(i.prev,i,i.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ac(i,e){return i.x===e.x&&i.y===e.y}function rd(i,e,t,n){let s=va(Nt(i,e,t)),r=va(Nt(i,e,n)),o=va(Nt(t,n,i)),a=va(Nt(t,n,e));return!!(s!==r&&o!==a||s===0&&ya(i,t,e)||r===0&&ya(i,n,e)||o===0&&ya(t,i,n)||a===0&&ya(t,e,n))}function ya(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function va(i){return i>0?1:i<0?-1:0}function q3(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&rd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ao(i,e){return Nt(i.prev,i,i.next)<0?Nt(i,e,i.next)>=0&&Nt(i,i.prev,e)>=0:Nt(i,e,i.prev)<0||Nt(i,i.next,e)<0}function Y3(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function od(i,e){let t=new Mh(i.i,i.x,i.y),n=new Mh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function If(i,e,t,n){let s=new Mh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Eo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Mh(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Z3(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var fo=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Pf(e),Lf(n,e);let o=e.length;t.forEach(Pf);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Lf(n,t[c]);let a=L3.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Pf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Lf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ka=class i extends _t{constructor(e=new wo([new Ne(.5,.5),new Ne(-.5,.5),new Ne(-.5,-.5),new Ne(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new it(s,3)),this.setAttribute("uv",new it(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:$3,y,x=!1,C,w,A,T;p&&(y=p.getSpacedPoints(h),x=!0,f=!1,C=p.computeFrenetFrames(h,!1),w=new D,A=new D,T=new D),f||(g=0,d=0,m=0,_=0);let S=a.extractPoints(l),v=S.shape,P=S.holes;if(!fo.isClockWise(v)){v=v.reverse();for(let j=0,ne=P.length;j<ne;j++){let I=P[j];fo.isClockWise(I)&&(P[j]=I.reverse())}}let F=fo.triangulateShape(v,P),Z=v;for(let j=0,ne=P.length;j<ne;j++){let I=P[j];v=v.concat(I)}function q(j,ne,I){return ne||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(ne,I)}let K=v.length,$=F.length;function G(j,ne,I){let Ue,ae,B,te=j.x-ne.x,Se=j.y-ne.y,le=I.x-j.x,E=I.y-j.y,b=te*te+Se*Se,V=te*E-Se*le;if(Math.abs(V)>Number.EPSILON){let Q=Math.sqrt(b),me=Math.sqrt(le*le+E*E),ue=ne.x-Se/Q,L=ne.y+te/Q,N=I.x-E/me,J=I.y+le/me,ye=((N-ue)*E-(J-L)*le)/(te*E-Se*le);Ue=ue+te*ye-j.x,ae=L+Se*ye-j.y;let ee=Ue*Ue+ae*ae;if(ee<=2)return new Ne(Ue,ae);B=Math.sqrt(ee/2)}else{let Q=!1;te>Number.EPSILON?le>Number.EPSILON&&(Q=!0):te<-Number.EPSILON?le<-Number.EPSILON&&(Q=!0):Math.sign(Se)===Math.sign(E)&&(Q=!0),Q?(Ue=-Se,ae=te,B=Math.sqrt(b)):(Ue=te,ae=Se,B=Math.sqrt(b/2))}return new Ne(Ue/B,ae/B)}let he=[];for(let j=0,ne=Z.length,I=ne-1,Ue=j+1;j<ne;j++,I++,Ue++)I===ne&&(I=0),Ue===ne&&(Ue=0),he[j]=G(Z[j],Z[I],Z[Ue]);let Me=[],W,_e=he.concat();for(let j=0,ne=P.length;j<ne;j++){let I=P[j];W=[];for(let Ue=0,ae=I.length,B=ae-1,te=Ue+1;Ue<ae;Ue++,B++,te++)B===ae&&(B=0),te===ae&&(te=0),W[Ue]=G(I[Ue],I[B],I[te]);Me.push(W),_e=_e.concat(W)}for(let j=0;j<g;j++){let ne=j/g,I=d*Math.cos(ne*Math.PI/2),Ue=m*Math.sin(ne*Math.PI/2)+_;for(let ae=0,B=Z.length;ae<B;ae++){let te=q(Z[ae],he[ae],Ue);fe(te.x,te.y,-I)}for(let ae=0,B=P.length;ae<B;ae++){let te=P[ae];W=Me[ae];for(let Se=0,le=te.length;Se<le;Se++){let E=q(te[Se],W[Se],Ue);fe(E.x,E.y,-I)}}}let Ae=m+_;for(let j=0;j<K;j++){let ne=f?q(v[j],_e[j],Ae):v[j];x?(A.copy(C.normals[0]).multiplyScalar(ne.x),w.copy(C.binormals[0]).multiplyScalar(ne.y),T.copy(y[0]).add(A).add(w),fe(T.x,T.y,T.z)):fe(ne.x,ne.y,0)}for(let j=1;j<=h;j++)for(let ne=0;ne<K;ne++){let I=f?q(v[ne],_e[ne],Ae):v[ne];x?(A.copy(C.normals[j]).multiplyScalar(I.x),w.copy(C.binormals[j]).multiplyScalar(I.y),T.copy(y[j]).add(A).add(w),fe(T.x,T.y,T.z)):fe(I.x,I.y,u/h*j)}for(let j=g-1;j>=0;j--){let ne=j/g,I=d*Math.cos(ne*Math.PI/2),Ue=m*Math.sin(ne*Math.PI/2)+_;for(let ae=0,B=Z.length;ae<B;ae++){let te=q(Z[ae],he[ae],Ue);fe(te.x,te.y,u+I)}for(let ae=0,B=P.length;ae<B;ae++){let te=P[ae];W=Me[ae];for(let Se=0,le=te.length;Se<le;Se++){let E=q(te[Se],W[Se],Ue);x?fe(E.x,E.y+y[h-1].y,y[h-1].x+I):fe(E.x,E.y,u+I)}}}z(),oe();function z(){let j=s.length/3;if(f){let ne=0,I=K*ne;for(let Ue=0;Ue<$;Ue++){let ae=F[Ue];k(ae[2]+I,ae[1]+I,ae[0]+I)}ne=h+g*2,I=K*ne;for(let Ue=0;Ue<$;Ue++){let ae=F[Ue];k(ae[0]+I,ae[1]+I,ae[2]+I)}}else{for(let ne=0;ne<$;ne++){let I=F[ne];k(I[2],I[1],I[0])}for(let ne=0;ne<$;ne++){let I=F[ne];k(I[0]+K*h,I[1]+K*h,I[2]+K*h)}}n.addGroup(j,s.length/3-j,0)}function oe(){let j=s.length/3,ne=0;ve(Z,ne),ne+=Z.length;for(let I=0,Ue=P.length;I<Ue;I++){let ae=P[I];ve(ae,ne),ne+=ae.length}n.addGroup(j,s.length/3-j,1)}function ve(j,ne){let I=j.length;for(;--I>=0;){let Ue=I,ae=I-1;ae<0&&(ae=j.length-1);for(let B=0,te=h+g*2;B<te;B++){let Se=K*B,le=K*(B+1),E=ne+Ue+Se,b=ne+ae+Se,V=ne+ae+le,Q=ne+Ue+le;ie(E,b,V,Q)}}}function fe(j,ne,I){c.push(j),c.push(ne),c.push(I)}function k(j,ne,I){pe(j),pe(ne),pe(I);let Ue=s.length/3,ae=M.generateTopUV(n,s,Ue-3,Ue-2,Ue-1);Ie(ae[0]),Ie(ae[1]),Ie(ae[2])}function ie(j,ne,I,Ue){pe(j),pe(ne),pe(Ue),pe(ne),pe(I),pe(Ue);let ae=s.length/3,B=M.generateSideWallUV(n,s,ae-6,ae-3,ae-2,ae-1);Ie(B[0]),Ie(B[1]),Ie(B[3]),Ie(B[1]),Ie(B[2]),Ie(B[3])}function pe(j){s.push(c[j*3+0]),s.push(c[j*3+1]),s.push(c[j*3+2])}function Ie(j){r.push(j.x),r.push(j.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return K3(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Za[s.type]().fromJSON(s)),new i(n,e.options)}},$3={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new Ne(r,o),new Ne(a,c),new Ne(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],m=e[s*3+2],_=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Ne(o,1-c),new Ne(l,1-u),new Ne(f,1-m),new Ne(_,1-p)]:[new Ne(a,1-c),new Ne(h,1-u),new Ne(d,1-m),new Ne(g,1-p)]}};function K3(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ja=class i extends yh{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Sn=class i extends _t{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new D,f=new D,d=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){let M=[],y=p/n,x=0;p===0&&o===0?x=.5/t:p===n&&c===Math.PI&&(x=-.5/t);for(let C=0;C<=t;C++){let w=C/t;u.x=-e*Math.cos(s+w*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(s+w*r)*Math.sin(o+y*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),g.push(w+x,1-y),M.push(l++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let y=h[p][M+1],x=h[p][M],C=h[p+1][M],w=h[p+1][M+1];(p!==0||o>0)&&d.push(y,x,w),(p!==n-1||c<Math.PI)&&d.push(x,C,w)}this.setIndex(d),this.setAttribute("position",new it(m,3)),this.setAttribute("normal",new it(_,3)),this.setAttribute("uv",new it(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var hs=class i extends _t{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new D,u=new D,f=new D;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){let _=m/s*r,g=d/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(_),u.y=(e+t*Math.cos(g))*Math.sin(_),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(m/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){let _=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,M=(s+1)*d+m;o.push(_,g,M),o.push(g,p,M)}this.setIndex(o),this.setAttribute("position",new it(a,3)),this.setAttribute("normal",new it(c,3)),this.setAttribute("uv",new it(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ir=class i extends _t{constructor(e=new qa(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,c=new D,l=new Ne,h=new D,u=[],f=[],d=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new it(u,3)),this.setAttribute("normal",new it(f,3)),this.setAttribute("uv",new it(d,2));function _(){for(let y=0;y<t;y++)g(y);g(r===!1?t:0),M(),p()}function g(y){h=e.getPointAt(y/t,h);let x=o.normals[y],C=o.binormals[y];for(let w=0;w<=s;w++){let A=w/s*Math.PI*2,T=Math.sin(A),S=-Math.cos(A);c.x=S*x.x+T*C.x,c.y=S*x.y+T*C.y,c.z=S*x.z+T*C.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let x=1;x<=s;x++){let C=(s+1)*(y-1)+(x-1),w=(s+1)*y+(x-1),A=(s+1)*y+x,T=(s+1)*(y-1)+x;m.push(C,w,T),m.push(w,A,T)}}function M(){for(let y=0;y<=t;y++)for(let x=0;x<=s;x++)l.x=y/t,l.y=x/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Za[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Rt=class extends En{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wh,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $t,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Un=class extends Rt{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ne(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return tn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new We(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new We(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new We(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Wn=class extends En{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wh,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $t,this.combine=Nh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Ma(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function J3(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function j3(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Df(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function ad(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var us=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},bh=class extends us{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_0,endingEnd:_0}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case y0:r=e,a=2*t-n;break;case v0:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case y0:o=e,c=2*n-t;break;case v0:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),_=m*m,g=_*m,p=-f*g+2*f*_-f*m,M=(1+f)*g+(-1.5-2*f)*_+(-.5+f)*m+1,y=(-1-d)*g+(1.5+d)*_+.5*m,x=d*g-d*_;for(let C=0;C!==a;++C)r[C]=p*o[h+C]+M*o[l+C]+y*o[c+C]+x*o[u+C];return r}},Sh=class extends us{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},wh=class extends us{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Xn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ma(t,this.TimeBufferType),this.values=Ma(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ma(e.times,Array),values:Ma(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case _r:t=this.InterpolantFactoryMethodDiscrete;break;case yr:t=this.InterpolantFactoryMethodLinear;break;case Nc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _r;case this.InterpolantFactoryMethodLinear:return yr;case this.InterpolantFactoryMethodSmooth:return Nc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&J3(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Nc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let _=t[u+m];if(_!==t[f+m]||_!==t[d+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=yr;var fs=class extends Xn{constructor(e,t,n){super(e,t,n)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=_r;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var ja=class extends Xn{};ja.prototype.ValueTypeName="color";var Ni=class extends Xn{};Ni.prototype.ValueTypeName="number";var Th=class extends us{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)ct.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ui=class extends Xn{InterpolantFactoryMethodLinear(e){return new Th(this.times,this.values,this.getValueSize(),e)}};Ui.prototype.ValueTypeName="quaternion";Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends Xn{constructor(e,t,n){super(e,t,n)}};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=_r;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends Xn{};Fi.prototype.ValueTypeName="vector";var Qa=class{constructor(e="",t=-1,n=[],s=jp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Vn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(e_(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Xn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=j3(c);c=Df(c,1,h),l=Df(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Ni(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,m,_){if(d.length!==0){let g=[],p=[];ad(d,g,p,m),g.length!==0&&_.push(new u(f,g,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let _=0;_<f[m].morphTargets.length;_++)d[f[m].morphTargets[_]]=-1;for(let _ in d){let g=[],p=[];for(let M=0;M!==f[m].morphTargets.length;++M){let y=f[m];g.push(y.time),p.push(y.morphTarget===_?1:0)}s.push(new Ni(".morphTargetInfluence["+_+"]",g,p))}c=d.length*o}else{let d=".bones["+t[u].name+"]";n(Fi,d+".position",f,"pos",s),n(Ui,d+".quaternion",f,"rot",s),n(Fi,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Q3(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ni;case"vector":case"vector2":case"vector3":case"vector4":return Fi;case"color":return ja;case"quaternion":return Ui;case"bool":case"boolean":return fs;case"string":return ds}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function e_(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Q3(i.type);if(i.times===void 0){let t=[],n=[];ad(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var os={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ah=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},t_=new Ah,Oi=class{constructor(e){this.manager=e!==void 0?e:t_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Oi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ti={},Eh=class extends Error{constructor(e,t){super(e),this.response=t}},Ro=class extends Oi{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=os.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ti[e]!==void 0){Ti[e].push({onLoad:t,onProgress:n,onError:s});return}Ti[e]=[],Ti[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Ti[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,_=0,g=new ReadableStream({start(p){M();function M(){u.read().then(({done:y,value:x})=>{if(y)p.close();else{_+=x.byteLength;let C=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:d});for(let w=0,A=h.length;w<A;w++){let T=h[w];T.onProgress&&T.onProgress(C)}p.enqueue(x),M()}},y=>{p.error(y)})}}});return new Response(g)}else throw new Eh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{os.add(e,l);let h=Ti[e];delete Ti[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Ti[e];if(h===void 0)throw this.manager.itemError(e),l;delete Ti[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Rh=class extends Oi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=os.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=go("img");function c(){h(),os.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var Pr=class extends Oi{constructor(e){super(e)}load(e,t,n,s){let r=new sn,o=new Rh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Lr=class extends Mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ec=class extends Lr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},dl=new Qe,Nf=new D,Uf=new D,Co=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xo,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Nf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Nf),Uf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Uf),t.updateMatrixWorld(),dl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(dl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ch=class extends Co{constructor(){super(new Yt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=vr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},tc=class extends Lr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Ch}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Ff=new Qe,io=new D,pl=new D,Ih=class extends Co{constructor(){super(new Yt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ne(4,2),this._viewportCount=6,this._viewports=[new dt(2,1,1,1),new dt(0,1,1,1),new dt(3,1,1,1),new dt(1,1,1,1),new dt(3,0,1,1),new dt(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),io.setFromMatrixPosition(e.matrixWorld),n.position.copy(io),pl.copy(n.position),pl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(pl),n.updateMatrixWorld(),s.makeTranslation(-io.x,-io.y,-io.z),Ff.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ff)}},ps=class extends Lr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ih}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ph=class extends Co{constructor(){super(new wr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bs=class extends Lr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.shadow=new Ph}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ms=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var nc=class extends Oi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=os.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return os.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),os.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});os.add(e,c),r.manager.itemStart(e)}};var Zh="\\[\\]\\.:\\/",n_=new RegExp("["+Zh+"]","g"),$h="[^"+Zh+"]",i_="[^"+Zh.replace("\\.","")+"]",s_=/((?:WC+[\/:])*)/.source.replace("WC",$h),r_=/(WCOD+)?/.source.replace("WCOD",i_),o_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$h),a_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$h),c_=new RegExp("^"+s_+r_+o_+a_+"$"),l_=["material","materials","bones","map"],Lh=class{constructor(e,t,n){let s=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(n_,"")}static parseTrackName(e){let t=c_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);l_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=Lh;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var py=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var we=(i=0,e=0,t=0)=>new D(i,e,t),{sin:be,cos:Ke,PI:Je,sqrt:my}=Math,Tt=(i,e,t)=>i+(e-i)*t;function Re(i,e=0,t=1){let n=Bi.clamp((i-e)/(t-e),0,1);return n*n*n*(10+n*(-15+6*n))}function Rn(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}function At(i,e=0,t=0,n=0){let s=new Zt;return i.add(s),s.position.set(e,t,n),s}function Ct(i,e,t,n=0,s=0,r=0){let o=new at(e,t);return i.add(o),o.position.set(n,s,r),o}function zt(i,e=.7,t=0){return new Rt({color:i,roughness:e,metalness:t})}var cd=new ni,h_=new Ja(1,0),u_=new Ht(1,1,1,12),Kh=new Wn;function ii(i,e,t,n,s=!1){if(!n.length)return;let r=new ui(e,t,n.length),o=new Mt;return n.forEach(([a,c,l,h,u,f,d,m=0,_=0,g=0],p)=>{o.position.set(c,l,h),o.scale.set(u,f,d),o.rotation.set(_,m,g,"YXZ"),o.updateMatrix(),r.setMatrixAt(p,o.matrix),r.setColorAt(p,new We(a))}),i.add(r),r.castShadow=s,r.receiveShadow=!0,r}function Cn(i){let e=[],t=[],n=[],s=[];return{block:(...r)=>e.push(r),ball:(...r)=>t.push(r),cylinder:(...r)=>n.push(r),shine:(...r)=>s.push(r),finish(r=!1){ii(i,cd,Kh,e,r),ii(i,h_,Kh,t,r),ii(i,u_,Kh,n,r),ii(i,cd,new Bt,s)}}}var Jh=`
float hash(vec2 p){
  vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
  p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
}
float noise(vec2 p){
  vec2 i=floor(p), f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
float fbm(vec2 p){
  return .53*noise(p)+.27*noise(p*2.1)+.14*noise(p*4.3)+.06*noise(p*8.6);
}`;function ld(i){let e={value:0},t=Ct(i.scene,new Sn(1,32,18),new Vt({depthWrite:!1,side:nn,uniforms:{clock:e},vertexShader:`varying vec3 ray;
    void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 ray;
    uniform float clock;
    ${Jh}
    void main(){
      vec3 d=normalize(ray);
      float y=max(0.,d.y);
      vec3 sun=normalize(vec3(-.34,.27,-1.));
      float spot=max(dot(sun,d),0.);
      vec3 air=mix(vec3(1.,.75,.46),vec3(.08,.39,.57),smoothstep(.01,.71,y));
      vec2 q=d.xz/(y+.07)*1.6+vec2(clock*.022,0);
      float f=smoothstep(.46,.78,fbm(q*vec2(.72,1.7)));
      air=mix(air,vec3(1.,.87,.71),f*.78);
      air+=vec3(1.,.57,.15)*(.52*pow(spot,7.)+2.*pow(spot,122.)+6.*pow(spot,3500.));
      gl_FragColor=vec4(air,1.);
      #include <colorspace_fragment>
    }`}));return t.renderOrder=-20,{clock:e,sky:t}}function hd(i){let e=i.roots.bay.root,t=i.props.aerial;t.anisotropy=Math.min(4,i.r.capabilities.getMaxAnisotropy());let n={clock:i.weather.clock,photo:{value:t},county:{value:i.props.route},groves:{value:i.props.farm}},s=`
    float bank(vec2 p,float t){
      vec2 offset=vec2(.068*t,.029*t);
      vec2 base=(p+offset)*.36;
      float broad=fbm(base+.31*noise(base*1.74));
      float detail=fbm(3.*base-vec2(.017*t,0.));
      return broad*.65+detail*.35;
    }
  `,r=Ct(e,new bn(150,150),new Vt({uniforms:n,vertexShader:`varying vec2 pos;
      void main(){
        vec4 world=modelMatrix*vec4(position,1.);
        pos=world.xz;
        gl_Position=projectionMatrix*viewMatrix*world;
      }`,fragmentShader:`uniform sampler2D photo,county,groves;
      uniform float clock;
      varying vec2 pos;
      ${Jh}
      ${s}
      void main(){
        vec2 u=vec2(.5)+pos/vec2(25.716,-19.903);
        // County imagery blended over matching EPSG:3857 coordinates.
        vec2 r=.5+(pos-vec2(-14.193235,15.877792))/vec2(56.,-63.);
        vec2 g=.5+(pos-vec2(-28.119971,31.850009))/vec2(1.88,-1.88);
        float city=1.-smoothstep(.38,.482,max(abs(u.x-.5),abs(u.y-.5)));
        float farms=1.-smoothstep(.36,.48,max(abs(g.x-.5),abs(g.y-.5)));
        vec3 rgb=mix(texture2D(county,r).rgb,texture2D(photo,u).rgb,city);
        rgb=mix(rgb,texture2D(groves,g).rgb,farms);
        float coast=smoothstep(.018,.09,rgb.g-rgb.r)*smoothstep(.05,.24,rgb.b);
        float marine=smoothstep(1.,4.,pos.x);
        rgb=mix(rgb*vec3(1.12,1.03,.895),rgb*vec3(.43,1.49,1.74),marine*coast);
        rgb+=vec3(0.,.085,.119)*marine*coast;
        float shade=smoothstep(.52,.68,bank(pos+vec2(-.42,.49),clock));
        vec3 light=pow(rgb,vec3(2.17))*1.42;
        light*=1.-.36*shade;
        light+=vec3(.012,.024,.023);
        float fade=smoothstep(.426,.496,max(abs(r.x-.5),abs(r.y-.5)));
        fade=max(fade,smoothstep(.82,.86,u.x)*(1.-smoothstep(.26,.35,u.y)));
        float haze=smoothstep(1.,21.,length(cameraPosition.xz-pos));
        light=mix(light,vec3(.56,.71,.84),.48*haze);
        light=mix(light,vec3(.87,.94,1.),fade);
        // Integrate the low cloud in world coordinates between its base
        // and the lens. Once below the base the view is completely clear.
        float height=cameraPosition.y;
        if(height>.205 && height<2.25){
          float thickness=min(.62,height)-.205;
          vec3 ray=vec3((pos-cameraPosition.xz)/height,-1.);
          float trans=1.;
          vec3 fog=vec3(0.);
          for(int j=0;j<9;j++){
            float h=.205+(float(j)+.5)*thickness/9.;
            vec2 p=(pos-ray.xy*h-vec2(-28.12,31.85))*15.;
            p+=vec2(.14,-.08)*clock;
            float slice=h*21.;
            float d=mix(noise(p+floor(slice)*31.),noise(p+ceil(slice)*31.),smoothstep(0.,1.,fract(slice)));
            float billow=.38*d+.62*fbm(p*.69+vec2(h*3.,-h));
            float density=smoothstep(.395,.74,billow)*smoothstep(.205,.31,h)*(1.-smoothstep(.49,.62,h));
            float extinction=1.-exp(-density*thickness*.32);
            vec3 c=mix(vec3(.38,.49,.54),vec3(1.31,1.19,1.02),smoothstep(.21,.62,h));
            fog+=trans*extinction*c;
            trans*=1.-extinction;
          }
          light=mix(light,light*trans+fog,1.-smoothstep(1.2,2.25,height));
        }
        gl_FragColor=vec4(light,1.);
        #include <colorspace_fragment>
      }`}));r.rotation.x=-Je/2;for(let[o,a,c]of[[.31,7.6,4],[.67,3.9,3],[1.05,3.55,3.1],[2.2,1,0],[5.25,.78,9]]){let l=Ct(e,new bn(120,120),new Vt({uniforms:{...n,scale:{value:a},seed:{value:c},level:{value:o}},transparent:!0,depthWrite:!1,side:xt,vertexShader:`varying vec2 pos;
        void main(){
          vec4 world=modelMatrix*vec4(position,1.);
          pos=world.xz;
          gl_Position=projectionMatrix*viewMatrix*world;
        }`,fragmentShader:`varying vec2 pos; uniform float level,clock,scale,seed;
        ${Jh}
        ${s}
        void main(){
          vec2 q=pos*scale+seed;
          float t=clock/scale;
          float f=bank(q,t);
          float edge=smoothstep(.16,.67,length((pos-cameraPosition.xz)/max(1.,cameraPosition.y-2.)));
          float vapor=smoothstep(.53,.73,f+.072*edge);
          float overhead=smoothstep(.025,.04+.12*level,cameraPosition.y-level);
          vapor*=overhead*mix(.50,1.,edge);
          float depth=fbm(q*3.6+t*vec2(.25,.103));
          float slope=f-bank(q+vec2(.39,-.29),t);
          float lit=clamp((f-.47)*2.55+.21*depth+1.72*slope,0.,1.);
          vec3 color=mix(vec3(.36,.48,.57),vec3(1.62,1.47,1.24),lit);
          gl_FragColor=vec4(color,vapor*(.48+.39*edge)*(.66+.39*depth));
          #include <colorspace_fragment>
        }`}),0,o,0);l.rotation.x=-Je/2}i.bay=o=>{let a=i.weather.clock.value,c=i.cam,l=Re(c.aspect,.64,1.67),h=3.95-2.18*l+.19*be(a*.235),u=.74-1.25*l+.13*Ke(a*.29),f=Math.min(24.1,20.2/c.aspect/.65)+.21*be(a*.47),[d,m]=[[3.88,-4.43],[3.13,-2.29],[2.29,-1.87],[3.25,1.61],[3,2.84]][i.zone],_=Re(o,0,1.12),g=Re(o,.54,4.65),p=we(h,f+2.45*_,u);new So(p,we(d,f+3,m),we(-28.12,7.6,31.85),we(-28.12,.18,31.85)).getPoint(g,c.position),c.rotation.set(-Je/2,0,0)}}var In={x:1.01,cart:8.1,ground:-.407},Nr=1.12,nu=6.35,ud=2.48,fd=7.2,Ur=10.8,qn=6.2,f_=Nr,Qh=Nr+nu,dd=i=>-Je*.5*Re(i,f_,Qh),Lo=[{x:In.x,z:In.cart-.72-Nr}];for(let i=1;i<=512;i++){let e=Lo[i-1],t=nu/512,n=dd(Nr+(i-.5)*t);Lo.push({x:e.x-be(n)*t,z:e.z-Ke(n)*t})}var eu=Lo.at(-1),Fr=eu.z;function iu(i){if(i<=Nr)return{x:In.x,z:In.cart-.72-i,yaw:0};if(i>=Qh)return{x:eu.x+i-Qh,z:eu.z,yaw:-Je/2};let e=(i-Nr)*512/nu,t=Math.min(511,Math.floor(e)),n=Lo[t],s=Lo[t+1];return{x:n.x+(s.x-n.x)*(e-t),z:n.z+(s.z-n.z)*(e-t),yaw:dd(i)}}var tu=(i,e)=>{let t=Math.max(0,Math.min(1,i/e));return e*t**4*(2.5-3*t+t*t)+Math.max(0,i-e)};function d_(i){return ud*tu(i-.25,1.85)+(fd-ud)*tu(i-4.35,3.25)}function jh(i){let e=Math.min(qn,Math.max(0,i));return fd*(e-tu(e-1.8,qn-1.8))}function su(i,e=0){let t=d_(i)+jh(e),n=iu(t),s=Re(e,.18,4.54);n.z-=4.4*s;let r=Math.min(qn,e+.001),o=4.4*(Re(r,.18,4.54)-s);return o>0&&(n.yaw+=Math.atan2(o,jh(r)-jh(e))),{...n,distance:t}}var ru={full:[[[-.165,.05205,-.139,.1667786,-.0637683,.2795993,.9433678],[-.165,.0512729,-.139,.1667786,-.0637683,.2795993,.9433678],[-.165,.0489631,-.139,.1667786,-.0637683,.2795993,.9433678],[-.165,.0451204,-.139,.1667786,-.0637683,.2795993,.9433678],[-.165,.0397449,-.139,.1667786,-.0637683,.2795993,.9433678],[-.165,.0328366,-.139,.1667786,-.0637683,.2795993,.9433678],[-.165,.0243955,-.139,.1667786,-.0637683,.2795993,.9433678],[-.165,.0144216,-.139,.1667786,-.0637683,.2795993,.9433678],[-.1649824,.0134537,-.1390241,.1659306,-.0636311,.2790734,.9436823],[-.1649575,.0131357,-.1390586,.1649858,-.0634766,.2784958,.9440289],[-.1649406,.0128883,-.1390889,.1639096,-.063269,.2779985,.9443768],[-.1649271,.0128366,-.1391184,.1627913,-.0630354,.2775767,.9447098],[-.1649153,.0127867,-.1391489,.1616346,-.0627792,.277216,.9450314],[-.1649049,.0127378,-.1391807,.1604252,-.0624984,.2769065,.9453468],[-.1648955,.0126889,-.1392143,.1591474,-.0621904,.2766381,.9456616],[-.1648869,.0126393,-.13925,.1577867,-.0618529,.2764031,.9459804],[-.1648789,.0125881,-.1392882,.1563282,-.0614831,.2761934,.9463079],[-.1648712,.0125345,-.1393292,.1547576,-.0610787,.2760009,.9466484],[-.1648635,.0124777,-.1393734,.1530581,-.060636,.2758187,.9470062],[-.1648584,.0124219,-.139421,.1512228,-.060137,.2757381,.9473562],[-.1648592,.0123739,-.1394722,.1492513,-.0595573,.2758962,.9476594],[-.1648646,.0123302,-.1395276,.1471232,-.0589014,.2762371,.9479339],[-.1648727,.0122871,-.1395875,.1448186,-.058175,.2766966,.9481995],[-.1648789,.0122373,-.13965,.1424036,-.057429,.2770861,.9484969],[-.1648767,.0121716,-.1397109,.1400129,-.056745,.2771433,.9488773],[-.1648665,.0120901,-.1397712,.1376172,-.0561116,.2768831,.9493413],[-.1648496,.0119958,-.1398312,.1351956,-.0555139,.2763536,.9498785],[-.1648364,.0119171,-.1398884,.132873,-.0549227,.2759577,.9503555],[-.1648293,.0118532,-.139943,.1306553,-.0543236,.2757995,.9507433],[-.164828,.0118023,-.1399961,.1284986,-.0537067,.2758667,.9510528],[-.1648314,.0117615,-.140049,.1263514,-.0530637,.2761256,.9513014],[-.1648361,.0117218,-.1401034,.1241336,-.0523923,.2764434,.9515382],[-.1648418,.0116813,-.1401604,.1218007,-.0516814,.276807,.9517729],[-.1648486,.0116397,-.1402209,.1193162,-.0509192,.2772261,.9520067],[-.1648569,.0115966,-.1402858,.1166423,-.0500934,.2777127,.9522399],[-.1648666,.0115511,-.140356,.1137365,-.049191,.2782745,.9524744],[-.1648733,.0114927,-.1404317,.1105874,-.0482336,.2787121,.9527663],[-.1648729,.0114128,-.1405125,.1071914,-.047242,.2788663,.9531589],[-.1648669,.0113212,-.1405992,.1035079,-.0461965,.2787903,.9536394],[-.1648553,.0112101,-.1406928,.0994799,-.0450792,.2784888,.9542095],[-.1648395,.0110792,-.1407946,.0950419,-.0438648,.2780066,.9548588],[-.1648201,.0109286,-.1409058,.0901233,-.0425282,.2773791,.9555784],[-.1647984,.0107593,-.1410267,.0846933,-.0410557,.2766464,.9563516],[-.1647771,.010582,-.1411526,.0789436,-.0394894,.2759244,.9571177],[-.1647567,.0104048,-.1412845,.0728293,-.0378154,.2752268,.9578707],[-.1647369,.0102305,-.141424,.066254,-.0360067,.2745541,.9586105],[-.164718,.0100524,-.1415727,.0591206,-.0340359,.2739088,.9593333],[-.164694,.0098497,-.1417298,.0514226,-.0319207,.2730042,.960107],[-.1646624,.0096127,-.1418958,.043096,-.0296514,.2716908,.9609618],[-.1646276,.0093515,-.1420712,.0340627,-.027192,.270178,.9618234],[-.1645938,.0090979,-.1422565,.0242487,-.0245117,.2686562,.9626188],[-.1645603,.0088222,-.1424532,.0135085,-.0215718,.2670897,.9633356],[-.1645268,.0085191,-.142662,.0016797,-.018329,.2654408,.9639515],[-.1644949,.0083382,-.1428634,-.0100362,-.0151135,.2637954,.964408],[-.1644671,.0084442,-.1430322,-.0198157,-.0124248,.2623304,.9646946],[-.1644431,.0085327,-.1431708,-.0277233,-.01025,.2610556,.9648712],[-.1644214,.0086065,-.1432783,-.0337946,-.0085751,.2598916,.9650083],[-.1644002,.0086447,-.1433558,-.0381493,-.0073633,.258738,.9651659],[-.1643799,.0086541,-.143406,-.0409671,-.0065655,.2576261,.9653535],[-.1643613,.0086376,-.1434315,-.0423999,-.0061404,.2565898,.9655704],[-.1643447,.0085986,-.1434345,-.0425754,-.0060542,.2556603,.9658098],[-.1643306,.0085414,-.1434158,-.0415228,-.0062987,.2548546,.966067],[-.1643192,.0084651,-.1433758,-.039234,-.0068754,.2541873,.9663345],[-.1643102,.0083708,-.1433168,-.0358245,-.0077516,.2536363,.966605],[-.1643025,.0082584,-.1432414,-.0314101,-.0088941,.2531476,.9668768],[-.1642945,.008129,-.1431551,-.0262807,-.0102227,.2526201,.9671546],[-.1642859,.0079949,-.1430593,-.0204982,-.0117204,.2520356,.9674299],[-.1642768,.0078539,-.142955,-.0140849,-.0133809,.251388,.9676914],[-.1642675,.0077029,-.1428457,-.0072474,-.0151505,.2507046,.967918],[-.1642563,.0076914,-.1427678,-.0023399,-.0164215,.2499193,.9681246],[-.1642429,.0076983,-.1427264,2583e-7,-.0170942,.2490305,.9683447],[-.1642281,.0076661,-.1427161,8886e-7,-.0172611,.2480779,.968586],[-.1642122,.0076014,-.1427319,-1389e-7,-.0170038,.2470846,.9688447],[-.1641957,.00751,-.1427689,-.0025405,-.0163961,.2460583,.969113],[-.164179,.0074126,-.1428095,-.0052048,-.015721,.2450144,.9693781],[-.1641636,.0073786,-.1428214,-.0060041,-.0155174,.2440182,.9696279],[-.164149,.0073356,-.142822,-.0060613,-.0155009,.2430469,.9698718],[-.1641345,.0072932,-.1428228,-.0061269,-.0154823,.2420845,.9701123],[-.1641203,.0072513,-.1428235,-.0061927,-.0154636,.2411347,.9703488],[-.1641065,.0072102,-.1428242,-.006257,-.0154454,.2402014,.9705801],[-.164093,.0071698,-.1428249,-.0063159,-.0154285,.2392873,.9708058],[-.16408,.0071303,-.1428255,-.0063747,-.0154117,.2383948,.9710252],[-.1640674,.007092,-.1428262,-.0064337,-.0153949,.237526,.9712379],[-.1640552,.0070547,-.1428268,-.0064927,-.0153781,.2366823,.9714437],[-.1640435,.0070186,-.1428274,-.0065515,-.0153614,.2358635,.9716427],[-.1640322,.0069834,-.1428279,-.0065961,-.0153483,.235071,.9718347],[-.1640213,.0069489,-.142828,-.006617,-.0153409,.2343038,.9720199],[-.1640109,.0069151,-.1428278,-.0066164,-.0153389,.2335614,.9721986],[-.1640009,.0068822,-.1428274,-.0065969,-.0153414,.2328432,.9723709],[-.1639912,.0068499,-.1428267,-.0065609,-.0153479,.2321476,.9725374],[-.1639834,.0068237,-.1428261,-.0065229,-.0153557,.2315857,.9726714],[-.1639783,.006806,-.1428255,-.0064905,-.0153625,.2312087,.9727613],[-.1639739,.0067909,-.1428249,-.0064559,-.01537,.2308913,.9728368],[-.1639698,.0067767,-.1428244,-.0064196,-.0153779,.2305934,.9729075],[-.1639659,.0067628,-.1428238,-.0063823,-.0153861,.2303024,.9729766],[-.163962,.0067491,-.1428232,-.0063439,-.0153947,.2300157,.9730445],[-.1639581,.0067355,-.1428226,-.0063043,-.0154035,.2297328,.9731115],[-.1639543,.006722,-.142822,-.006264,-.0154125,.2294524,.9731777],[-.1639505,.0067087,-.1428214,-.0062227,-.0154216,.2291744,.9732434],[-.1639468,.0066955,-.1428207,-.0061796,-.0154313,.2289019,.9733076],[-.1639433,.0066826,-.14282,-.0061342,-.0154414,.2286369,.97337],[-.1639398,.0066701,-.1428194,-.0060886,-.0154516,.2283798,.9734305],[-.1639365,.0066581,-.1428187,-.0060434,-.0154617,.2281326,.9734886],[-.1639333,.0066465,-.142818,-.0059989,-.0154718,.2278947,.9735444],[-.1639303,.0066352,-.1428174,-.005955,-.0154816,.2276653,.9735982],[-.1639273,.0066244,-.1428168,-.0059119,-.0154913,.227443,.9736503],[-.1639244,.0066138,-.1428162,-.0058698,-.0155009,.2272278,.9737006],[-.1639217,.0066036,-.1428156,-.0058287,-.0155101,.2270193,.9737493],[-.163919,.0065936,-.142815,-.0057886,-.0155191,.2268152,.973797],[-.1639163,.0065838,-.1428144,-.0057495,-.0155279,.2266162,.9738434],[-.1639138,.0065743,-.1428139,-.0057117,-.0155365,.2264217,.9738887],[-.1639113,.006565,-.1428133,-.0056747,-.0155448,.2262324,.9739328],[-.1639089,.0065559,-.1428128,-.0056388,-.0155529,.2260468,.973976]],[[-.052,.0713491,-.175,-.2719492,.1893932,-.2330993,.9142421],[-.052,.070572,-.175,-.2719492,.1893932,-.2330993,.9142421],[-.052,.0682622,-.175,-.2719492,.1893932,-.2330993,.9142421],[-.052,.0644195,-.175,-.2719492,.1893932,-.2330993,.9142421],[-.052,.059044,-.175,-.2719492,.1893932,-.2330993,.9142421],[-.052,.0521357,-.175,-.2719492,.1893932,-.2330993,.9142421],[-.052,.0436946,-.175,-.2719492,.1893932,-.2330993,.9142421],[-.052,.0337206,-.175,-.2719492,.1893932,-.2330993,.9142421],[-.052,.0222139,-.175,-.2719492,.1893932,-.2330993,.9142421],[-.0520604,.016685,-.1750689,-.2741593,.1884272,-.2318451,.9141005],[-.0521977,.0172979,-.1752258,-.2783409,.1865952,-.2294728,.9138112],[-.0523482,.0165326,-.1753956,-.2822907,.1848443,-.2271761,.9135292],[-.0525021,.0165735,-.1755378,-.2870314,.1825671,-.2237417,.9133576],[-.0526763,.0166108,-.1756854,-.2920461,.1800555,-.2197586,.9132335],[-.0528581,.0166817,-.1758343,-.2971098,.1774695,-.2155695,.9131047],[-.0530457,.0167533,-.1759893,-.3023402,.1747935,-.2112545,.9129125],[-.0532414,.0168263,-.1761524,-.3078001,.1719913,-.2067678,.9126474],[-.0534491,.0168875,-.1763133,-.3132098,.169096,-.2019573,.912425],[-.0536575,.0169842,-.1764744,-.318594,.1662007,-.1971271,.9121492],[-.0538665,.0170912,-.1766359,-.323943,.1633034,-.1922964,.9118197],[-.0540839,.0171781,-.1767914,-.329114,.1603644,-.1872419,.9115415],[-.0543113,.0172569,-.1769435,-.3342088,.1573516,-.1818996,.9112945],[-.054542,.0173397,-.1770919,-.3391851,.1543396,-.1764511,.9110422],[-.0547785,.0174302,-.1772391,-.3440862,.151276,-.1708931,.9107776],[-.0550239,.0175114,-.1773871,-.3490066,.1481232,-.16512,.9104885],[-.0552833,.0175807,-.1775369,-.3539869,.1448245,-.1590014,.9101855],[-.0555637,.0176266,-.1776847,-.3589585,.1413211,-.1523373,.9099288],[-.05587,.0176408,-.1778279,-.3638813,.1375644,-.1449787,.9097514],[-.0561968,.0176237,-.1779652,-.368687,.1336127,-.1370627,.9096326],[-.0565463,.017616,-.1780981,-.3734265,.1294237,-.1285283,.9095508],[-.0569242,.0175934,-.1782268,-.3781162,.1249257,-.1192327,.9095083],[-.0573238,.0175423,-.1783353,-.3823214,.1202414,-.109258,.9096346],[-.0577444,.0174659,-.1784241,-.3860505,.1153526,-.0986149,.9099088],[-.058191,.0173195,-.1784914,-.3892639,.1101823,-.087127,.9103529],[-.0586642,.0171612,-.1785265,-.3916676,.1047321,-.0747271,.9110673],[-.0591567,.0169754,-.1785406,-.3935177,.09902,-.0615805,.9118919],[-.0596619,.0168016,-.1785474,-.3951356,.0930966,-.047942,.9126349],[-.0601657,.0166702,-.1785533,-.3966551,.0871211,-.0341924,.9131842],[-.0606745,.016554,-.17856,-.3981328,.0810185,-.0201794,.9135202],[-.0611884,.0164765,-.178554,-.3991804,.074806,-.0059289,.9137965],[-.0617001,.0163781,-.1785211,-.3993776,.068572,.0083646,.9141802],[-.0622018,.0163144,-.178461,-.3987013,.0624097,.0225304,.9146774],[-.0626898,.0162293,-.1783753,-.3971794,.0563536,.0364173,.915285],[-.0631579,.0161197,-.1782657,-.3948455,.0504695,.0498489,.9160048],[-.0636055,.0159762,-.1781262,-.391514,.0447148,.0628814,.9169315],[-.0640028,.0160035,-.1779741,-.3876741,.0395485,.0744722,.9179317],[-.0643413,.0159605,-.1778158,-.3835097,.0350572,.0844087,.919003],[-.0646251,.0158682,-.1776538,-.3791208,.0312001,.0927855,.9201549],[-.0648588,.0157697,-.1774954,-.3747234,.027931,.0997383,.921333],[-.0650528,.0156471,-.1773458,-.3704916,.0251386,.1055645,.9224751],[-.0652043,.0155195,-.1772077,-.3665144,.0228652,.1101643,.9235844],[-.0653073,.0154004,-.1770833,-.3628681,.0211987,.1133335,.9246799],[-.0653683,.0152722,-.1769796,-.3597774,.0200919,.1152453,.9256755],[-.0653921,.0151514,-.1768988,-.3573264,.0195028,.1160242,.9265398],[-.0653812,.0150344,-.1768381,-.3554513,.019399,.1157263,.9273002],[-.0653372,.014913,-.1767955,-.3540992,.0197578,.1143863,.927976],[-.0652614,.0147852,-.1767693,-.3532258,.0205642,.1120232,.9285793],[-.0651546,.0146488,-.1767581,-.3527937,.0218105,.1086402,.929117],[-.0650235,.0144906,-.176751,-.3524612,.0233786,.1044441,.929686],[-.064877,.0142959,-.176735,-.35182,.0251217,.0997047,.9304035],[-.0647162,.0140793,-.1767184,-.3511257,.0270616,.0944313,.9311612],[-.0645425,.0138936,-.1767084,-.350616,.0292139,.0886395,.9318573],[-.0643548,.0137045,-.1767043,-.3502696,.0315925,.082283,.9324927],[-.0641527,.0135063,-.1767056,-.3500687,.0342094,.0753203,.933064],[-.063937,.0133087,-.1767169,-.3501745,.0370695,.0677595,.9334947],[-.0637096,.013123,-.1767428,-.3507603,.0401624,.0596523,.9337001],[-.0634742,.0129068,-.1767617,-.3510574,.0433913,.0511531,.9339483],[-.0632333,.0126933,-.1767721,-.3510061,.0467283,.042328,.9342481],[-.063024,.0125962,-.1767573,-.3500572,.0496116,.0346179,.9347729],[-.0628774,.0125778,-.176732,-.3488208,.0516199,.0292179,.9353105],[-.0627873,.0125269,-.1767007,-.3474653,.052837,.0259271,.9358439],[-.0627453,.0124501,-.1766647,-.3460237,.0533849,.0244285,.9363872],[-.0627425,.0123563,-.1766267,-.3445778,.0533862,.0244037,.9369208],[-.0627712,.0122507,-.1765878,-.3431579,.0529448,.0255828,.9374354],[-.0628246,.0121366,-.176549,-.3417757,.0521494,.0277284,.9379238],[-.0628967,.012016,-.1765105,-.3404286,.0510788,.0306271,.9383823],[-.0629801,.0118803,-.1764683,-.3389397,.0498301,.0340046,.938872],[-.0630702,.0118018,-.1764223,-.3372896,.0484638,.0376953,.9393967],[-.0631329,.0117852,-.176386,-.3359917,.0475043,.0402004,.9398068],[-.0631491,.0117612,-.1763677,-.3353071,.0472367,.0408399,.9400373],[-.063149,.0117398,-.1763581,-.3349172,.0472216,.0408575,.9401761],[-.063149,.0117249,-.1763514,-.334646,.0472103,.0408726,.9402727],[-.0631492,.0117124,-.1763457,-.3344148,.0471973,.0408952,.9403546],[-.0631491,.0117002,-.1763402,-.3341915,.0471886,.0409073,.9404339],[-.0631488,.0116882,-.1763349,-.3339777,.047184,.040908,.94051],[-.0631482,.0116765,-.17633,-.3337728,.0471844,.040899,.9405832],[-.0631474,.0116651,-.1763252,-.3335769,.0471873,.0408804,.9406533],[-.0631465,.011654,-.1763207,-.3333903,.0471931,.0408534,.9407203],[-.0631453,.0116433,-.1763165,-.3332123,.0472025,.0408187,.9407844],[-.063144,.0116328,-.1763124,-.3330422,.0472145,.0407768,.9408459],[-.0631426,.0116226,-.1763085,-.3328796,.0472285,.0407284,.9409048],[-.063141,.0116126,-.1763048,-.332724,.0472448,.040674,.9409614],[-.0631393,.0116029,-.1763013,-.3325744,.0472632,.040614,.941016],[-.0631375,.0115934,-.176298,-.332431,.0472836,.040549,.9410684],[-.0631356,.0115842,-.1762948,-.332294,.0473056,.0404793,.9411187],[-.0631333,.0115729,-.1762909,-.3321261,.0473322,.0403964,.9411802],[-.0631307,.0115597,-.1762862,-.3319282,.047362,.040302,.9412525],[-.063128,.0115461,-.1762815,-.3317258,.0473932,.0402028,.9413266],[-.0631252,.0115326,-.1762768,-.3315267,.0474253,.0401005,.9413994],[-.0631224,.0115194,-.1762723,-.3313324,.0474583,.039996,.9414706],[-.0631196,.0115065,-.1762679,-.3311441,.0474922,.0398899,.9415396],[-.0631168,.0114938,-.1762637,-.3309622,.0475261,.0397826,.9416065],[-.0631139,.0114817,-.1762596,-.3307879,.04756,.0396756,.9416705],[-.0631112,.01147,-.1762558,-.3306218,.0475938,.0395693,.9417316],[-.0631084,.0114587,-.1762521,-.3304632,.0476278,.0394641,.9417899],[-.0631057,.0114479,-.1762486,-.330312,.0476616,.0393599,.9418457],[-.063103,.0114375,-.1762453,-.3301673,.0476954,.0392568,.9418989],[-.0631003,.0114274,-.1762421,-.3300285,.0477291,.0391549,.9419501],[-.0630977,.0114176,-.1762391,-.3298951,.0477616,.0390539,.9419994],[-.0630952,.0114083,-.1762362,-.3297675,.0477937,.0389547,.9420466],[-.0630928,.0113992,-.1762334,-.3296448,.0478248,.0388578,.9420919],[-.0630903,.0113905,-.1762308,-.3295273,.0478557,.0387634,.9421353],[-.063088,.0113821,-.1762282,-.3294145,.0478852,.0386712,.9421771]],[[.065,.0692157,-.175,.2735633,-.1535794,-.3551524,.8805926],[.065,.0684386,-.175,.2735633,-.1535794,-.3551524,.8805926],[.065,.0661288,-.175,.2735633,-.1535794,-.3551524,.8805926],[.065,.0622861,-.175,.2735633,-.1535794,-.3551524,.8805926],[.065,.0569106,-.175,.2735633,-.1535794,-.3551524,.8805926],[.065,.0500023,-.175,.2735633,-.1535794,-.3551524,.8805926],[.065,.0415612,-.175,.2735633,-.1535794,-.3551524,.8805926],[.065,.0315873,-.175,.2735633,-.1535794,-.3551524,.8805926],[.0650002,.0232163,-.1749996,.2735697,-.1535778,-.3551573,.8805889],[.0650015,.0232666,-.1749991,.2735742,-.1535828,-.3551826,.8805764],[.0650029,.0232169,-.1750013,.2735279,-.1536079,-.3552006,.8805792],[.0650061,.0232131,-.1750072,.2734054,-.153672,-.3552416,.8805895],[.0650117,.0232096,-.175015,.273238,-.1537652,-.3553224,.8805926],[.0650184,.0232047,-.1750253,.2730218,-.1538831,-.3554159,.8806013],[.0650243,.0231957,-.1750385,.2727505,-.1540195,-.3554837,.8806342],[.0650297,.0231825,-.1750549,.2724215,-.1541767,-.3555308,.8806896],[.0650347,.0231654,-.1750745,.2720319,-.1543568,-.3555612,.8807661],[.0650396,.0231442,-.1750975,.2715779,-.1545626,-.3555789,.880863],[.0650452,.0231241,-.17512,.2711295,-.1547684,-.3556078,.8809533],[.0650515,.0231091,-.1751388,.2707486,-.1549512,-.3556671,.8810144],[.0650586,.0230978,-.175155,.270415,-.155118,-.3557488,.8810545],[.0650664,.0230891,-.1751695,.2701115,-.1552756,-.3558486,.8810795],[.0650748,.0230823,-.1751829,.2698267,-.1554285,-.3559639,.8810931],[.0650838,.023077,-.1751956,.2695527,-.1555799,-.356094,.8810978],[.0650936,.0230727,-.1752081,.2692831,-.1557324,-.3562376,.8810952],[.0651041,.0230692,-.1752204,.2690113,-.1558893,-.3563967,.8810862],[.0651157,.0230667,-.175233,.2687317,-.1560546,-.3565763,.8810697],[.0651287,.023065,-.1752461,.2684374,-.156232,-.3567814,.8810449],[.0651434,.0230642,-.1752598,.2681243,-.1564246,-.3570172,.8810105],[.06516,.0230644,-.1752744,.2677888,-.1566342,-.3572845,.8809668],[.0651783,.0230651,-.17529,.2674274,-.1568622,-.3575824,.8809152],[.0651984,.0230664,-.1753067,.267039,-.1571092,-.3579116,.8808554],[.0652204,.0230682,-.1753247,.2666206,-.1573765,-.3582722,.8807878],[.0652444,.0230705,-.1753439,.2661705,-.1576654,-.3586661,.880712],[.0652705,.0230733,-.1753644,.265688,-.1579765,-.3590948,.8806272],[.0652987,.023077,-.175386,.2651763,-.1583086,-.3595608,.8805317],[.0653292,.0230817,-.1754086,.2646385,-.1586611,-.3600663,.8804234],[.065362,.0230879,-.175432,.2640779,-.1590328,-.3606136,.8803008],[.0653973,.0230958,-.1754561,.2634954,-.1594239,-.3612052,.880162],[.0654352,.0231054,-.1754808,.2628922,-.1598343,-.3618432,.8800058],[.0654757,.0231193,-.175506,.2622686,-.1602644,-.362531,.8798306],[.0655192,.0231364,-.1755317,.2616249,-.1607147,-.3632711,.8796347],[.0655657,.0231561,-.1755581,.2609606,-.161186,-.3640667,.879417],[.0656155,.0231786,-.175585,.2602741,-.1616796,-.3649217,.8791754],[.065669,.0232038,-.1756127,.2595579,-.1622003,-.3658427,.8789083],[.0657266,.0232315,-.1756421,.2587989,-.1627555,-.3668347,.8786161],[.0657869,.0232574,-.1756751,.2579598,-.1633541,-.3678623,.8783221],[.0658503,.0232812,-.1757126,.2570243,-.1640051,-.3689315,.8780265],[.0659179,.0233035,-.175755,.2559809,-.1647177,-.3700626,.8777218],[.0659911,.0233251,-.1758028,.2548167,-.1655023,-.3712767,.8774002],[.0660706,.0233465,-.1758562,.2535225,-.1663659,-.3725886,.8770556],[.0661418,.0233622,-.1759065,.2523184,-.1671566,-.3737499,.8767583],[.0661982,.0233706,-.1759496,.2513026,-.1678087,-.3746569,.8765385],[.0662428,.0233728,-.1759875,.2504288,-.1683542,-.3753605,.8763828],[.0662787,.0233694,-.1760221,.2496471,-.1688264,-.3759097,.8762796],[.066308,.0233613,-.176055,.2489225,-.1692488,-.3763424,.8762185],[.0663325,.0233491,-.176087,.2482301,-.169639,-.3766869,.8761914],[.0663534,.0233331,-.1761189,.2475523,-.1700091,-.3769648,.876192],[.0663718,.0233142,-.1761511,.2468779,-.1703683,-.3771934,.8762141],[.0663883,.0232926,-.1761838,.2461997,-.1707219,-.3773849,.8762537],[.0664034,.0232703,-.1762171,.2455142,-.1710733,-.3775482,.8763071],[.0664176,.0232477,-.176251,.2448207,-.1714246,-.37769,.8763713],[.0664309,.0232239,-.1762854,.2441202,-.1717757,-.3778151,.8764441],[.0664436,.0231988,-.1763202,.2434141,-.1721268,-.3779263,.8765237],[.0664557,.023175,-.1763551,.2427057,-.1724766,-.3780259,.8766084],[.0664673,.0231514,-.1763901,.2419965,-.1728247,-.3781155,.8766972],[.0664784,.0231272,-.176425,.2412897,-.1731698,-.3781957,.8767893],[.066489,.0231026,-.1764597,.2405878,-.173511,-.3782666,.8768842],[.0664991,.0230777,-.1764941,.2398936,-.1738468,-.3783292,.8769809],[.0665092,.0230543,-.1765269,.2392277,-.17417,-.3783957,.87707],[.0665201,.0230361,-.1765557,.2386366,-.1744642,-.3784961,.8771292],[.0665315,.0230219,-.176581,.2381082,-.1747328,-.3786182,.8771666],[.0665431,.0230105,-.1766038,.2376282,-.1749809,-.3787519,.8771896],[.0665544,.023001,-.1766246,.2371862,-.1752121,-.3788904,.8772033],[.0665655,.0229927,-.1766439,.2367739,-.1754294,-.3790291,.8772113],[.0665763,.0229853,-.176662,.236385,-.1756353,-.3791659,.8772158],[.0665867,.0229784,-.1766792,.236015,-.1758319,-.3792998,.8772182],[.0665968,.0229719,-.1766957,.2356599,-.1760207,-.37943,.8772195],[.0666065,.0229657,-.1767116,.2353174,-.176203,-.3795561,.8772203],[.066616,.0229597,-.176727,.2349858,-.1763794,-.379678,.877221],[.0666251,.0229538,-.1767419,.2346634,-.1765507,-.3797959,.8772218],[.066634,.0229479,-.1767564,.2343498,-.1767171,-.3799095,.8772228],[.0666425,.0229422,-.1767706,.2340442,-.1768791,-.3800194,.8772242],[.0666509,.0229365,-.1767844,.2337468,-.1770368,-.3801259,.8772256],[.0666589,.022931,-.1767978,.233457,-.1771902,-.3802285,.8772274],[.0666667,.0229255,-.1768109,.2331747,-.1773395,-.3803276,.8772293],[.0666743,.0229201,-.1768237,.2328999,-.1774847,-.3804232,.8772315],[.0666816,.0229148,-.1768362,.2326323,-.177626,-.3805161,.8772336],[.0666888,.0229096,-.1768483,.2323718,-.1777635,-.3806062,.8772357],[.0666957,.0229046,-.1768601,.2321183,-.1778973,-.3806937,.8772377],[.0667024,.0228996,-.1768715,.2318714,-.1780274,-.3807787,.8772397],[.066709,.0228948,-.1768827,.2316306,-.1781542,-.380861,.8772419],[.0667154,.02289,-.1768936,.2313958,-.1782778,-.3809413,.8772438],[.0667216,.0228854,-.1769042,.2311672,-.1783983,-.3810191,.8772459],[.0667276,.0228808,-.1769146,.2309438,-.1785157,-.3810943,.8772482],[.0667335,.0228763,-.1769247,.2307258,-.1786304,-.3811677,.8772503],[.0667392,.0228719,-.1769346,.230513,-.1787423,-.3812393,.8772523],[.0667447,.0228676,-.1769443,.2303047,-.1788518,-.3813089,.8772544],[.0667502,.0228634,-.1769538,.2301008,-.1789589,-.3813769,.8772566],[.0667555,.0228592,-.1769631,.2299011,-.1790641,-.3814431,.8772587],[.0667608,.022855,-.1769722,.2297051,-.179167,-.3815077,.8772609],[.0667659,.0228509,-.1769812,.2295124,-.1792682,-.3815708,.8772632],[.0667709,.0228469,-.17699,.2293233,-.1793675,-.3816326,.8772655],[.0667758,.0228429,-.1769986,.2291374,-.1794649,-.3816929,.8772679],[.0667806,.022839,-.1770072,.2289546,-.1795609,-.3817523,.8772702],[.0667854,.0228351,-.1770155,.2287747,-.1796552,-.381811,.8772722],[.0667901,.0228313,-.1770237,.2285975,-.1797482,-.3818683,.8772744],[.0667947,.0228275,-.1770319,.2284225,-.1798401,-.3819247,.8772767],[.0667992,.0228238,-.1770399,.2282497,-.1799306,-.3819803,.8772788],[.0668036,.0228201,-.1770479,.2280795,-.1800199,-.3820353,.8772808],[.0668081,.0228164,-.1770557,.2279113,-.180108,-.3820894,.8772829],[.0668125,.0228128,-.1770634,.2277452,-.1801952,-.3821431,.8772848],[.0668168,.0228092,-.177071,.2275804,-.1802816,-.3821962,.8772866]]],opened:[[[-.132891,.0017148,.103566,.074109,0,0,.99725],[-.1332946,.003582,.1035435,.0666055,.0073039,.100677,.9926603],[-.1341804,.0066029,.103491,.0585434,.0144144,.1986867,.9782068],[-.1359684,.0107052,.1033782,.050043,.0212711,.2931973,.9545044],[-.1390058,.0160199,.1031799,.0412095,.0278182,.3834408,.9222262],[-.1432324,.0242824,.1028321,.030711,.0348752,.4720438,.8803495],[-.1491126,.0351891,.1022264,.018274,.0424873,.5557498,.8300621],[-.1569538,.0471282,.1013349,.0052602,.0500083,.6313742,.7738463],[-.1666106,.0593476,.1001001,-.0082104,.0575858,.6982709,.7134663],[-.177777,.0716461,.0984928,-.0218207,.0652429,.7557776,.6512046],[-.1901221,.0832475,.0965971,-.0349965,.0725836,.8046641,.5882369],[-.2033145,.0938034,.0944902,-.0473196,.0793584,.8454021,.5260783],[-.216988,.10326,.0921904,-.0588808,.0857645,.8789578,.4654146],[-.2308583,.1115669,.0897005,-.0696763,.0919655,.9061048,.4070156],[-.244789,.1185529,.0870764,-.0797339,.0978962,.9279414,.3506904],[-.258744,.1241444,.0843361,-.0891677,.1036123,.9453761,.2959353],[-.2724572,.1289588,.081448,-.0980001,.1094038,.9587634,.2433096],[-.2858822,.132708,.0785147,-.1061814,.1149571,.9686713,.192838],[-.2992031,.1349497,.0755716,-.1138548,.120155,.9757233,.1434012],[-.3124791,.1357929,.0726038,-.1211447,.1250963,.9801924,.0943287],[-.3257039,.13622,.069686,-.1280733,.1295525,.9822177,.0454053],[-.3387869,.1358902,.0668973,-.1345933,.1332884,.981891,-.0029834],[-.3513671,.1360345,.0643394,-.1405663,.1361415,.9794145,-.0495378],[-.3635418,.1354758,.0618931,-.1460592,.1385127,.974961,-.0945102],[-.3754336,.1339317,.0595033,-.1511686,.1405667,.9685994,-.1385798],[-.3870874,.1315129,.0571308,-.1559317,.1424389,.9603242,-.1821373],[-.3985778,.1282415,.0546856,-.1603345,.1444299,.949986,-.2257422],[-.409854,.1243434,.0519682,-.1641212,.147333,.9374198,-.2694463],[-.4209411,.119481,.0490614,-.1673698,.150877,.9224485,-.3135479],[-.4319021,.1142415,.0459799,-.1700918,.1549905,.904763,-.3584002],[-.4426187,.1084325,.0428447,-.172274,.1593262,.8843217,-.4036236],[-.4530327,.1028378,.0396962,-.1738728,.163794,.8609377,-.4491393],[-.4630439,.0959239,.0365693,-.1748094,.1683584,.8345133,-.4946563],[-.472565,.0883029,.0335208,-.1750633,.1728864,.804933,-.5399501],[-.4814919,.0796271,.0306238,-.1747697,.1771765,.7720449,-.5848169],[-.489726,.0696211,.0279425,-.1740159,.1810344,.7352951,-.6295125],[-.4971434,.0581708,.0255144,-.1728303,.1843653,.6939762,-.674193],[-.5036268,.0453368,.0233763,-.1711747,.1870723,.6483203,-.7179025],[-.5090681,.0311894,.0215569,-.1690035,.1890817,.5990368,-.7595004],[-.5135243,.0159463,.0200466,-.1661985,.1903045,.54785,-.7975103],[-.5170796,-258e-6,.0188226,-.1627772,.1907506,.4953076,-.831738],[-.519821,-.0173172,.017859,-.1587845,.1904555,.4417029,-.862214],[-.5218405,-.035141,.0171278,-.1542638,.189455,.3873132,-.8889871],[-.5232348,-.0536549,.0165997,-.1492592,.187787,.332401,-.9121225],[-.5241007,-.0727995,.0162448,-.1438144,.185491,.2772111,-.9316998],[-.5245336,-.0925297,.0160334,-.1379712,.1826048,.2219715,-.9478123],[-.5246302,-.112814,.0159362,-.1317703,.1791673,.1668934,-.9605635],[-.5244806,-.133633,.0159249,-.1252512,.1752173,.1121721,-.9700662],[-.5241715,-.1549782,.0159723,-.1184528,.170793,.0579866,-.9764407],[-.5237845,-.176851,.0160531,-.1114118,.1659325,.0045002,-.9798131],[-.5233955,-.1992614,.0161434,-.104164,.1606731,-.048139,-.9803146],[-.5230717,-.2222266,.0162218,-.0967427,.1550512,-.0997978,-.9780799],[-.5228733,-.2457697,.0162686,-.0891803,.1491027,-.1503571,-.9732461],[-.5228537,-.2699189,.0162664,-.0815068,.1428609,-.1997107,-.9659519],[-.5230621,-.2947059,.0162,-.073751,.1363588,-.2477667,-.9563361],[-.5235376,-.3201655,.0160564,-.0659399,.1296277,-.2944445,-.9445375],[-.524313,-.3463339,.0158246,-.0580982,.1226982,-.3396748,-.9306937],[-.5254154,-.3732487,.0154959,-.0502496,.115599,-.3833995,-.9149408],[-.5268644,-.4009475,.0150632,-.0424159,.1083576,-.4255708,-.8974123],[-.5286759,-.4294676,.0145215,-.0346171,.1010003,-.4661501,-.8782396],[-.5308576,-.458845,.0138674,-.0268718,.0935512,-.505107,-.8575506],[-.5334132,-.4891143,.0130991,-.0191969,.0860338,-.5424215,-.8354691],[-.5363418,-.5203083,.0122162,-.0116082,.0784696,-.5780803,-.8121152],[-.5396401,-.5524574,.0112198,-.0041197,.0708794,-.6120759,-.7876055],[-.5432981,-.5855893,.0101119,.0032559,.063282,-.6444069,-.7620528],[-.5473055,-.6197299,.0088956,.0105071,.0556948,-.6750788,-.7355652],[-.5516482,-.6549017,.0075749,.0176236,.0481344,-.7041023,-.708246],[-.5563094,-.6911237,.0061544,.0245965,.0406159,-.7314939,-.6801926],[-.5612708,-.7284129,.0046397,.0314177,.0331534,-.7572714,-.6515012],[-.5665125,-.7667829,.0030364,.0380806,.0257595,-.7814587,-.622261],[-.5720133,-.8062446,.0013508,.0445789,.0184458,-.8040828,-.5925567],[-.577752,-.8468056,-4105e-7,.050908,.011223,-.8251734,-.5624689]],[[-.132891,.0017148,.103566,.074109,0,0,.99725],[-.1332583,.0032898,.1035176,.0595978,.0069686,.0961107,.9935604],[-.1340292,.0059624,.1034134,.0447554,.0137577,.1897444,.9807165],[-.1355792,.0095996,.1031979,.0297493,.0203143,.2801717,.9592738],[-.1381951,.0143983,.1028272,.0146704,.0266257,.3669328,.9297506],[-.1417618,.0218595,.1022543,-.0023229,.0336318,.4546911,.890011],[-.1469729,.0323453,.1013334,-.0205475,.0409343,.5370572,.8423015],[-.1540552,.0437961,.1000118,-.0387532,.0481207,.6118778,.7885356],[-.1628998,.0557508,.0982712,-.0565933,.0551617,.6784215,.7304099],[-.173261,.0677996,.0961317,-.0736249,.061957,.7361788,.6699116],[-.1847457,.0794968,.0936269,-.0896647,.0685634,.7851293,.6089593],[-.1971481,.0900018,.090813,-.1045301,.074839,.8262834,.5483871],[-.2099986,.0996578,.0877689,-.1181382,.0808314,.86018,.4894895],[-.2231393,.1081335,.0845358,-.1306185,.0865793,.8880736,.432167],[-.2363233,.1154397,.081162,-.14199,.0921141,.9105865,.3770758],[-.2494834,.1214915,.0776487,-.1524507,.0975756,.9286399,.3238296],[-.2624981,.1264607,.0740218,-.1620585,.1030019,.9428025,.2724904],[-.2750815,.1308133,.0703745,-.1707274,.1082963,.953424,.2238455],[-.2875275,.1337249,.0667205,-.1786796,.1132848,.9612871,.1765428],[-.2998873,.1353303,.0630397,-.1860642,.1180787,.9667255,.129921],[-.3122348,.135763,.0593055,-.1929937,.1227693,.9699137,.083359],[-.3244694,.1362949,.0557131,-.199382,.1267472,.9709748,.0372826],[-.336555,.1360847,.0522648,-.2052594,.1300492,.9699937,-.0082476],[-.3481759,.1362463,.0491068,-.2104981,.1324043,.9671962,-.0518767],[-.3594739,.1355808,.0460849,-.2152143,.134279,.9626915,-.0942179],[-.3705344,.1341631,.0431528,-.2194876,.1357929,.9565273,-.1357981],[-.3814001,.1319467,.0402571,-.2233441,.1371139,.948681,-.1769792],[-.3920214,.1294194,.0371607,-.2265951,.139147,.939059,-.2178554],[-.4023938,.1259893,.0339082,-.2292253,.1417693,.9276456,-.258517],[-.4125835,.1215211,.0305151,-.2311814,.1449156,.9142771,-.2994194],[-.4227331,.1165814,.0269158,-.2325505,.1487267,.8984607,-.3414222],[-.4327393,.1112435,.0231946,-.2332333,.1530088,.8801371,-.3841213],[-.4425356,.105334,.0193976,-.23314,.1576875,.85916,-.427346],[-.452039,.0997791,.0156041,-.2322489,.1625683,.8354354,-.4708289],[-.4611654,.092862,.0118767,-.230528,.1675232,.8088697,-.5143177],[-.4698584,.0853968,.0082719,-.2279656,.1724146,.7792169,-.5577868],[-.477996,.0769812,.0048545,-.2247146,.1771089,.7463711,-.6008877],[-.4855147,.0674339,.0016868,-.2208835,.1813964,.7099259,-.64367],[-.4923086,.0566548,-.0011837,-.2166381,.1850894,.669177,-.6863032],[-.4981885,.0444775,-.0036922,-.2117897,.188109,.6236877,-.7285422],[-.5030193,.0309731,-.0058039,-.2063478,.1904033,.5731834,-.7698233],[-.506869,.0164044,-.0075304,-.2001534,.1918506,.5206693,-.8074872],[-.5098311,9117e-7,-.0089029,-.1932346,.1924848,.4668543,-.8412236],[-.5119975,-.0153968,-.0099551,-.185657,.1923419,.4120447,-.8710657],[-.5134665,-.0324307,-.0107235,-.1774855,.1914594,.3565265,-.8970681],[-.5143386,-.0501164,-.0112457,-.1687824,.1898761,.3005699,-.9193027],[-.5147152,-.0683966,-.0115602,-.1596092,.1876321,.2444271,-.9378563],[-.5146966,-.0872291,-.0117052,-.150025,.1847682,.1883313,-.9528298],[-.5143809,-.1065859,-.0117181,-.1400868,.1813243,.1324995,-.9643345],[-.5138615,-.126452,-.0116352,-.1298492,.1773411,.0771307,-.9724918],[-.5132257,-.1468236,-.0114907,-.1193636,.1728587,.0224073,-.9774303],[-.5125543,-.1677072,-.0113169,-.1086798,.1679171,-.031505,-.9792855],[-.5119255,-.1891183,-.0111435,-.0978445,.1625551,-.0844566,-.978197],[-.5114059,-.2110793,-.0109975,-.0869016,.156811,-.1363135,-.9743086],[-.511056,-.233619,-.0109033,-.0758922,.1507226,-.1869565,-.9677657],[-.5109289,-.2567708,-.0108823,-.0648552,.1443253,-.2362802,-.9587157],[-.5110697,-.2805717,-.0109531,-.0538261,.1376537,-.2841935,-.9473057],[-.5115163,-.3050611,-.0111312,-.0428384,.130741,-.3306175,-.9336829],[-.5122986,-.3302802,-.0114298,-.0319225,.1236193,-.3754849,-.9179926],[-.5134404,-.3562704,-.0118589,-.0211065,.1163189,-.4187407,-.900378],[-.5149595,-.3830734,-.0124266,-.0104159,.1088689,-.4603397,-.8809804],[-.5168667,-.4107298,-.013138,1258e-7,.101297,-.5002456,-.859938],[-.519168,-.4392785,-.0139964,.0104977,.0936287,-.5384338,-.8373843],[-.5218628,-.4687565,-.0150032,.0206809,.0858889,-.5748873,-.8134495],[-.5249462,-.4991987,-.0161577,.0306586,.0781002,-.6095958,-.7882597],[-.5284119,-.5306367,-.0174575,.0404161,.0702849,-.6425567,-.7619367],[-.5322467,-.5631004,-.0188993,.0499401,.0624624,-.6737726,-.7345985],[-.5364372,-.5966158,-.0204779,.0592196,.0546514,-.703254,-.7063569],[-.540965,-.6312053,-.0221877,.068245,.0468693,-.7310168,-.6773186],[-.5458107,-.6668882,-.0240215,.0770084,.0391322,-.7570794,-.6475871],[-.5509529,-.7036812,-.025972,.085503,.0314547,-.7814664,-.6172603],[-.5563698,-.7415971,-.0280309,.0937237,.0238501,-.8042055,-.5864304],[-.5620381,-.780646,-.0301898,.1016661,.0163308,-.825329,-.5551841],[-.5679327,-.8208343,-.0324398,.1093278,.0089079,-.8448706,-.5236046],[-.5740292,-.8621662,-.0347717,.1167069,.0015915,-.8628665,-.4917707]],[[-.132891,.0017148,.103566,.074109,0,0,.99725],[-.1333205,.0038235,.1035751,.074315,.0074594,.1027613,.9918981],[-.1342867,.007098,.1035913,.0737337,.0147186,.202763,.976337],[-.1362312,.0114815,.1036167,.0724205,.0217134,.2991229,.9512147],[-.1395147,.0172029,.1036529,.070424,.0283848,.3910271,.9172418],[-.1441132,.0259982,.1036307,.0666553,.0354917,.4802794,.8738588],[-.1504186,.0372237,.1034808,.0607725,.0430528,.5644179,.8221226],[-.158738,.0493841,.1031997,.0537414,.0504947,.6403332,.7645493],[-.1689162,.0618477,.1027452,.0457996,.0578064,.7072636,.7030926],[-.1805895,.0741095,.1020643,.0371462,.0650883,.7648537,.6398301],[-.1934465,.0855449,.101182,.0282436,.0721048,.8135794,.576274],[-.2070836,.0960627,.1001071,.0193434,.0788428,.8541503,.5136507],[-.2212752,.1053618,.0988767,.0105569,.08526,.88788,.4519829],[-.2356202,.113516,.0974542,.0020206,.0915347,.9149944,.3929412],[-.2500456,.1203111,.0959192,-.0062015,.0974872,.9368593,.3357863],[-.2644145,.1258332,.0942526,-.0141356,.1032949,.9541671,.2805272],[-.2785918,.1301896,.0923896,-.021882,.1092945,.9674482,.2272001],[-.2925028,.1336131,.0904499,-.0292591,.1150795,.9772243,.1758785],[-.3063072,.1355524,.0885145,-.0363587,.120431,.9840836,.1255143],[-.320069,.1360505,.0865746,-.0432805,.125439,.9882817,.0754398],[-.3337369,.1363262,.0847472,-.0500113,.1297221,.9899566,.0256344],[-.3471954,.1358792,.0830565,-.0565077,.1332254,.9891948,-.0234887],[-.360069,.1358587,.0815209,-.0626052,.1359792,.9862138,-.070516],[-.3725602,.1348996,.0800275,-.0683996,.1383756,.9811684,-.1161128],[-.3847688,.1329373,.0785441,-.0739694,.1405385,.974105,-.1609251],[-.3967404,.1300174,.0770351,-.0793413,.142605,.9649881,-.2053458],[-.408538,.1259464,.0754999,-.0845708,.1445742,.9536785,-.2498867],[-.4202707,.121493,.0736205,-.0893913,.1476302,.9397123,-.2952209],[-.4317918,.1164515,.071604,-.0938989,.1510728,.9231257,-.3408795],[-.4431038,.1107909,.0694787,-.0980802,.1548215,.903669,-.3870309],[-.4540889,.1052633,.0672992,-.1018956,.1587336,.8812838,-.4333126],[-.4647157,.0985027,.0650706,-.1052905,.1628433,.8556378,-.4798751],[-.4748268,.0909671,.0628774,-.1082637,.1668886,.8268666,-.5260408],[-.4843208,.0822314,.0607794,-.1108713,.1707061,.7947036,-.5718508],[-.4931184,.0721333,.0588189,-.1131651,.1741695,.7587423,-.6173887],[-.5010676,.0605023,.0570385,-.115255,.1771612,.7181926,-.6629704],[-.5080152,.0473487,.0554701,-.1171774,.1795787,.6728097,-.7080593],[-.5139037,.0328878,.0541312,-.1186833,.1812878,.6245634,-.750313],[-.5187951,.0173083,.0530118,-.1196884,.1822413,.5745824,-.7888713],[-.522765,7322e-7,.0520961,-.1202114,.1824702,.5231706,-.8237393],[-.5258967,-.0167342,.0513663,-.1202735,.1820082,.4706141,-.8549443],[-.528279,-.0349994,.0508033,-.1198957,.1808895,.4171862,-.8825303],[-.5300042,-.0539871,.0503869,-.1191005,.1791502,.3631434,-.9065579],[-.5311682,-.0736354,.0500963,-.1179115,.176827,.3087297,-.9271004],[-.5318657,-.0938963,.0499114,-.1163515,.173956,.2541706,-.9442452],[-.5321897,-.1147348,.0498116,-.1144438,.1705738,.1996737,-.9580906],[-.5322313,-.1361276,.0497772,-.1122122,.1667173,.1454343,-.9687428],[-.5320749,-.1580624,.0497894,-.1096795,.1624222,.0916303,-.9763163],[-.5318035,-.1805365,.0498302,-.1068691,.1577241,.0384253,-.980931],[-.531493,-.2035555,.049883,-.1038034,.1526586,-.0140321,-.9827122],[-.5312103,-.2271324,.0499327,-.1005042,.1472586,-.0656077,-.9817889],[-.5310212,-.2512864,.0499652,-.0969932,.1415576,-.116181,-.9782923],[-.5309808,-.2760414,.0499682,-.093291,.1355866,-.1656443,-.9723554],[-.5311369,-.3014255,.0499307,-.089418,.1293768,-.2139031,-.9641118],[-.5315321,-.32747,.0498433,-.0853933,.1229575,-.260874,-.953695],[-.5322024,-.3542078,.0496979,-.0812356,.1163565,-.3064859,-.9412377],[-.5331774,-.3816735,.049488,-.0769629,.109601,-.3506773,-.9268709],[-.5344797,-.4099021,.0492083,-.072592,.1027163,-.3933962,-.9107245],[-.5361261,-.4389284,.0488549,-.068139,.0957267,-.4346029,-.8929243],[-.5381281,-.4687867,.0484249,-.0636189,.0886549,-.474261,-.8735957],[-.5404927,-.4995098,.0479168,-.0590461,.0815221,-.5123486,-.8528579],[-.5432217,-.5311293,.0473298,-.0544344,.0743488,-.5488479,-.830828],[-.5463139,-.5636748,.0466641,-.0497965,.0671538,-.5837458,-.8076209],[-.5497622,-.5971732,.0459209,-.0451444,.0599546,-.6170419,-.7833433],[-.5535585,-.6316489,.0451019,-.040489,.0527675,-.6487351,-.7581023],[-.5576907,-.6671256,.0442094,-.0358408,.0456076,-.6788321,-.7319988],[-.5621452,-.7036217,.0432466,-.0312093,.0384892,-.7073446,-.70513],[-.5669054,-.7411548,.0422167,-.0266032,.0314248,-.7342885,-.6775877],[-.5719526,-.7797387,.0411236,-.022031,.0244264,-.7596843,-.6494597],[-.5772688,-.8193855,.0399714,-.0174999,.0175047,-.7835549,-.6208293],[-.5828338,-.8601034,.0387644,-.0130168,.0106695,-.8059268,-.5917759]]]};var Pt=9.81,ou=-.064,pd=-.136,au=.037,fi=.7615,di=.136+.764*.86,Do=10.4,Or=9.43,Br=1.18,Fn=[[-.088,-.04,-.27,.58,-.79],[.078,-.056,.61,2.22,.38],[.009,.078,-.66,4.38,-.32]];function ki(i,e,t=0){let n=i.attributes.position,s=we(0,1,0).applyQuaternion(e.clone().invert()),r=1/0;for(let o=0;o<n.count;o++)r=Math.min(r,s.x*n.getX(o)+s.y*(n.getY(o)-t)+s.z*n.getZ(o));return-r}function md(i,e){let[t,n,s,r,o]=Fn[e];i.position.set(t,au,n),i.rotation.set(s,r,o,"ZXY")}var Vs=ou+.082,ks=.0125;function gd(i,e,t){let n=t+ks,s=Math.sqrt(2*(e-n)/Pt);if(i<s)return{y:e-.5*Pt*Math.max(0,i)**2,contact:0};let r=s*Pt,o=.027,a=2*o/r,c=i-s;if(c<a)return{y:n-r*c*(1-.5*c/a),contact:1};let l=c-a,h=(o-ks)*Math.exp(-14*l)*(Math.cos(26*l)+14/26*Math.sin(26*l));return{y:t-h*(1-Re(l,.26,.49)),contact:2}}var m_=new ct;function cc(i,e,t,n,s=!1){let r=(s?ru.opened:ru.full)[e],o=Math.min(Math.max(0,t*80),r.length-1),a=Math.floor(o),c=r[a],l=r[a+1]||c,h=o-a;i.quaternion.fromArray(c,3).normalize().slerp(m_.fromArray(l,3).normalize(),h);let u=i.position.set(Tt(c[0],l[0],h),Tt(c[1],l[1],h),Tt(c[2],l[2],h)),f=i.quaternion;if(s&&u.x+.061*2*(f.x*f.y-f.z*f.w)<-.407)return;let d=ki(n,i.quaternion);u.y=t>(s?.05:.26)?d:Math.max(d,u.y)}var zi=6.58,zr=1.57,Hs=Br+2*zr,lc=Hs+1.06,Vi=lc-2.61,hc=[...Fn,[-.149,.148,.68,1,-.73],[-.026,.216,-.52,2.14,.78],[.126,.18,-.71,-1.5,-.11],[.154,-.174,.61,.48,.62],[.006,-.195,.37,.72,-.71],[-.15,-.174,-.62,1,-.52]];function gs(i){let e=[];for(let t=0;t<i;t+=3){let n=Math.min(3,i-t),s=(n-1)*3;e.push({start:3*t,extra:s,total:i*3,final:t+n===i,offset:s*zr})}return e}function xd(i){return(i===6?[5,3,4,7,8,6,2,0,1]:i===3?[5,3,4,1,0,2]:[2,0,1]).map((t,n)=>({id:t,time:Br+(n-i)*zr}))}function _d(i){let t=8.1/(zi-1.36),n=s=>{let r=Math.max(0,s/1.36);return t*1.36*r**4*(2.5+r*(-3+r))};return i<1.36?n(i):i>zi-1.36?8.1-n(zi-i):t*(i-.5*1.36)}var g_=Fn.map(([,,...i])=>new ct().setFromEuler(new $t(...i,"ZXY"))),uc=6.53,No=2.81,x_=[0,1,2,0,2,1,1,2,0],__=[.037,.049,.042];function vd(i,e,t,n,s,r,o,a,c){let l=Re(r,0,1.07),h=Re(r,.43,a-.51),u=Re(r,a-.82,a),f=4*h*(1-h);i.position.lerpVectors(e,t,h),i.position.y=Tt(e.y,o,l)+(t.y-o)*u,i.position.z+=.039*f,i.quaternion.slerpQuaternions(n,s,h),i.rotateZ(c*f)}function y_(i,e){if(i<=0)return e;let t=Math.sqrt(2*e/Pt),n=i-t;return n<=0?e-.5*Pt*i*i:n>=.38?0:-Pt*t/39*be(39*n)*Math.exp(-24*n)*(1-Re(n,.2,.38))}function Md(i,e,t,n,s){if(t<=0)return;let r=x_[e],[o,a]=Fn[r],c=__[r],l=we(n+o+(e<3?0:e<6?-.27:.27),s+di+au+c,a-(e<3?.24:.75)),h=e<3?.829:e===4?1.144:e<6?1.045:e===7?.979:.868;vd(i,i.position.clone(),l,i.quaternion.clone(),g_[r],t,h,No,.081);let u=t-No;if(u>0){let f=Math.max(0,u-Math.sqrt(2*c/Pt));i.position.y+=y_(u,c)-c,i.rotateX((r===1?-.13:.11)*be(f*28)*Math.exp(-10*f))}}function Uo(i,e,t,n,s,r=0){let o=i.cam,a=e.reduce((f,d)=>f.add(d),we()).multiplyScalar(1/e.length);a.y+=r;let c=we(be(t)*Ke(n),be(n),Ke(t)*Ke(n)),l=we(Ke(t),0,-be(t)),h=Math.tan(o.fov*Math.PI/360),u=s/(2*h*Math.min(1,o.aspect));for(let f of e){let d=f.clone().sub(a);u=Math.max(u,d.dot(c)+.072+(Math.abs(d.dot(l))+.078)/(h*o.aspect*.86))}return o.position.copy(a).addScaledVector(c,u),o.lookAt(a),i.distance=u,a}var fc=[2,0,1],yd=2.91;function bd(i,e,t,n){if(t<0)return 0;let s=i.position.clone(),r=i.quaternion.clone(),o=t-yd;cc(i,e,o,n);let a=i.position.clone().add(we(0,.066,0).applyQuaternion(i.quaternion));return a.y+=fi,vd(i,s,a,r,i.quaternion.clone(),t,1.186+.008*e,yd,-.105),Re(o,-.46,.12)}var Sd={"0":[[-.317943,.171283,-.93251],[-.735156,.139115,.66347],[-.253867,.850998,-.459732]],"1":[[-.786363,.610038,.097399],[.695953,.24445,.675199],[-.166899,.969589,-.179003]],"2":[[-.674751,.628051,-.387637],[-.057473,-.151515,.986783],[.626752,.763891,.153795]],"3":[[-.119776,.938159,-.324826],[.525566,-.100049,.844849],[.618823,.726427,-.298935]],"4":[[-.13096,.837507,-.530501],[-.009846,.183931,.98289],[.816075,.569508,-.098399]],"5":[[-.189319,.918138,.34811],[.339425,-.68933,.640011],[.856958,.507153,.091752]],"6":[[-.563003,.822877,-.076816],[.673493,.161624,.721308],[.091063,.95023,-.297945]],"7":[[.05141,.695176,-.716999],[.77282,.064027,.631388],[-.456643,.747003,.483181]],"8":[[.09871,.570014,-.815684],[.583151,.282851,.761531],[-.661132,.709975,.242568]],"9":[[.532019,.526171,-.6634],[.533319,-.103119,.839605],[-.111982,.975201,.190903]],"10":[[-.664614,.502548,-.552932],[-.114459,.36416,.924276],[.4371,.853954,-.282324]],"11":[[.01773,.783721,.62086],[.823828,-.436444,.361695],[.556328,.500238,-.663522]],"12":[[.039454,.713102,-.699949],[.724975,.22438,.651203],[-.610348,.647427,.456414]],"13":[[-.046297,.809281,-.585594],[.360486,.20253,.910512],[-.787312,.589518,.18058]],"14":[[-.69936,.577345,-.421389],[-.116578,.341266,.932709],[.664444,.724801,-.182148]],"15":[[-.005073,.83897,-.544155],[.700008,.005059,.714117],[-.571963,.602733,.556392]],"16":[[-.007385,.647187,-.762296],[.88687,.080767,.454905],[-.181064,.966601,.181379]],"17":[[-.347817,.83222,-.431779],[.039695,.259132,.965026],[.476434,.844025,-.246238]],"18":[[.334474,.596808,-.729347],[.676559,-.021624,.736071],[-.54376,.659386,.519168]],"19":[[.086418,.942095,-.32402],[.459989,-.005745,.887906],[-.738198,.553227,.386011]],"20":[[-.011832,.898919,-.437955],[.656274,-.086163,.749586],[-.594391,.5529,.583953]],"21":[[-.462161,.831988,-.306926],[.445048,.13635,.885065],[.619074,.667287,-.414096]],"22":[[.139046,.780288,-.609768],[.714164,-.025187,.699525],[-.539462,.617,.572968]],"23":[[-.117359,.989351,-.086091],[.739638,.079087,.668342],[-.514887,.705997,.486271]],"24":[[-.193165,.891299,-.410211],[.644382,.167867,.746052],[-.632668,.665036,.396811]],"25":[[.303147,.802241,.514306],[.679438,-.216377,.701103],[-.25128,.829129,.499404]],"26":[[-.36315,.896362,.254278],[.494097,-.387508,.778271],[.42409,.888876,.17334]],"27":[[.319121,.939766,.122484],[.661568,-.104245,.742604],[-.548129,.60858,.573746]],"28":[[.144913,.988921,.032165],[.68061,-.107607,.7247],[-.596738,.492455,.633555]],"29":[[.285708,.941591,.178263],[.688732,-.088804,.719557],[-.595763,.496275,.631489]],"30":[[-.0037,.858685,-.51249],[.540153,.029038,.841066],[-.719753,.533842,.443812]],"31":[[.006693,.680502,-.732716],[.778186,.056074,.625526],[-.42502,.780295,.458799]],"32":[[.121492,.753672,-.645924],[.569353,.036379,.821288],[-.580206,.725531,.370088]],"33":[[.011334,.839008,-.544001],[.65206,.017878,.757956],[-.642526,.543722,.539932]],"34":[[.005618,.588054,-.808802],[.778144,.150268,.609846],[-.440507,.822687,.35936]],"35":[[-.003313,.62412,-.781322],[.766313,.188759,.614113],[-.534397,.717868,.44619]],"36":[[.303511,.951109,-.057208],[.669289,-.123237,.73271],[-.57761,.533994,.617428]],"37":[[-.013473,.712094,-.701955],[.797755,-.022386,.602566],[-.26982,.880427,.389931]],"38":[[-.304164,.907015,-.291219],[.104901,.041149,.993631],[.541049,.835972,-.09174]],"39":[[-.005885,.648194,-.761452],[.718931,.142551,.680306],[-.617943,.579209,.531661]],"40":[[589e-6,.726277,-.687402],[.552344,.147211,.820515],[-.701699,.613484,.362294]]};var xs=Object.fromEntries(Object.entries(Sd).map(([i,[e,t,n]])=>{let s=we(...t).normalize(),r=we(...n).normalize(),o=s.clone().cross(r).normalize(),a=new ct().setFromRotationMatrix(new Qe().makeBasis(s,r,o));return[i,{d:we(...e).normalize(),X:s,Y:r,Z:o,rotation:a}]})),M_=new Set([1,7,13,37,16,34,23,25]),kr=i=>M_.has(i),lu=i=>kr(i)?.019:.0185+.011*(.5+.5*Math.cos(i*19.35+1.08)),dc=(i,e)=>.067*i+lu(e),Fo=960,wd=-.6,Ad=i=>Re(i,-.399,-.34)*(1-.72*Re(i,-.269,-.223)+.72*Re(i,-.215,-.166))*(1-Re(i,-.012,.002)),Ed=i=>Ad(i)*(1-1.72*Re(i,-.283,-.249)+1.72*Re(i,-.197,-.161)+.08*be(214*i));function Rd(i,e,t){let n=2*Math.PI*i,s=[],r=0,o=0;for(let a=0;a<=1.2*Fo;a++){let c=wd+a/Fo;o+=(n*n*(t(c)-r)-2*e*n*o)/Fo,r+=o/Fo,s.push(r)}return a=>{let c=(a-wd)*Fo,l=Math.floor(c);return l<0||l+1>=s.length?0:s[l]+(s[l+1]-s[l])*(c-l)}}var b_=2e11*.024*.0015**3/12,Td=Rd(16,.21,i=>1.19*.219**3/(3*b_)*Ed(i)),S_=Rd(9.2,.34,i=>.0023*Ed(i)),Cd=i=>.003-.0022*Re(i,-.39,-.272)-.004*Re(i,-.2,.04),w_=Cd(0),hu=i=>Cd(i)-w_-.003;function uu(i){let e=Math.max(0,(.118-i)/.219);return e<1?.5*e*e*(3-e):1+1.5*(e-1)}var cu=i=>.046+.031*Re(i,-.39,-.261)-.029*Re(i,-.263,-.188)+.055*Re(i,-.191,.038),T_=i=>-.011*(i/.13)**2;function Id(i){let e=Re(i,.025,.427),n=1-Re(i,-.849,-.43)+e,s=cu(i)*(1-n)+.51*n,r=(hu(i)-T_(cu(i)))*(1-n)+.029*n+.015*(1-Re(i,-.49,-.397));return{x:s,y:r,z:-Td(i)*uu(-cu(i)),bend:Td(i),away:n}}function fu(i,e,t,n){let{d:s,X:r,Y:o}=xs[e],a=r.clone().multiplyScalar(S_(n)).addScaledVector(o,-.0015*Ad(n));return a.addScaledVector(s,-a.dot(s)),s.clone().multiplyScalar(dc(t,e)).add(a).setLength(dc(t,e)).add(i)}function Pd(i,e,t,n){let s=fu(i,e,t,0).sub(i).normalize();return new ct().setFromUnitVectors(xs[e].d,s).multiply(n)}function Oo(i,e=!1){let t=i.clone(),n=t.attributes.position;for(let s=0;s<n.count;s++){let r=n.getX(s),o=n.getY(s),a=n.getZ(s),c=Math.hypot(r,a),l=Math.max(0,Math.min(1,(c-.014)/.006)),h=e?-.007*(c/.035)**2:4e-4+6e-4*l,u=e?h:h+.0015*l;n.setY(s,Math.max(u,o+h+(e?.004:.006)*l))}return t.computeVertexNormals(),t}function Ld(i,e,t){let n=Rn(412);for(let s of[-1,1])for(let r=0;r<48;r++){let o=[],a=2*Je*(r+.4*n())/48,c=.71+.05*n();for(let l=0;l<=27;l++){let h=l/27,u=i.getPointAt(c+.236*h),f=a+s*2.35*h,d=.093+.008*be(h*Je)+.0017*s*Ke(48*f)+.0014*n();o.push(u.add(we(Ke(f)*d,0,be(f)*d)))}t(e,o,.0013+.0017*n(),.0012,[9987118,12751180,7553568,9988406][r%4],32,.56,4)}}function Dd(i,e,t){if(t<0)return 0;let n=3e3,s=.23,r=Math.sqrt(n/(.48+Math.max(0,i-e))),o=r*Math.sqrt(1-s*s);return e*9.81/n*(1-Math.exp(-s*r*t)*(Ke(o*t)+s*r/o*be(o*t)))}function Nd(i,e){let t=e.map(c=>i[c].fork).sort((c,l)=>c.y-l.y)[0],n=Math.max(...e.map(c=>i[c].fork.y))+.058,s=t.y+.009,r=e.reduce((c,l)=>c.add(i[l].center),we()).divideScalar(e.length),o=1/0,a;for(let c=-58;c<=58;c++)for(let l=-58;l<=58;l++){let h=r.x+.003*c,u=r.z+.003*l,f=(h-r.x)**2+(u-r.z)**2+.05*((h-t.x)**2+(u-t.z)**2);f>=o||i.some(({center:d,size:m})=>(h-d.x)**2+(u-d.z)**2+Math.max(0,d.y-n,s-d.y)**2<(.065*m+.016)**2)||(a=we(h,s,u),o=f)}if(!a)throw Error("No vertical crown clearance");return[we(a.x,n,a.z),a]}function Ud(){let i=new Rt({roughness:.78,side:xt});return i.onBeforeCompile=e=>{e.vertexShader=`varying vec3 bract;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
bract=position;`),e.fragmentShader=`varying vec3 bract;
`+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
     float a=atan(bract.z,bract.x), r=length(bract.xz);
     float veins=.5+.27*sin(81.*a+390.*r)+.16*sin(177.*a-210.*r)+.07*sin(a*363.);
     float layers=.5+.5*sin(a*6.+r*181.+bract.y*435.);
     vec3 nut=mix(vec3(.077,.028,.009),vec3(.39,.184,.054),.58*veins+.42*layers);
     diffuseColor.rgb=nut*(.57+.52*smoothstep(.001,.009,bract.y));
   `)},i}function du(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new _t,l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Fd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][f]);let m=Fd(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function Fd(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new It(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<t;m++){let _=h.getComponent(f,m);a.setComponent(f+u,m,_)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function pu(i,e){if(e===Zf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Io||e===sc){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Io)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Od=[[-.09656,1.304004,-.060394,1],[.001746,1.22582,.066569,1],[.010345,1.244323,-.128304,1],[.106655,1.31604,-.078042,1],[-.138693,1.438663,-.110731,1],[.062598,1.339499,.04995,1],[-.050385,1.400177,.028335,1],[.08201,1.446368,-.021838,1],[-.055223,1.548287,-.022414,.7],[.219704,1.414224,-.134578,1.09],[.180935,1.270751,-.190799,1.08],[.32167,1.201682,-.110988,1.15],[.407984,1.349986,-.140579,1.11],[.444316,1.296299,-.294876,1],[.361904,1.201501,-.252385,1.02],[-.412527,1.235319,-.385833,1.02],[-.531828,1.256247,-.331093,1.02],[-.476079,1.368596,-.226551,1.02],[-.343371,1.304334,-.252974,1.02],[-.359479,1.468012,-.236699,1.02],[-.310454,1.492308,-.360401,1.02],[-.63648,1.457708,-.323063,1.02],[-.507803,1.56518,-.303239,1.02],[-.125748,1.650384,-.137794,.72],[-.164226,1.712277,-.075156,.72],[-.074626,1.715422,-.18427,.72],[-.167305,1.663966,-.259483,.72],[-.032069,1.772319,-.273617,.72],[-.123407,1.802089,-.135898,.72],[-.055864,1.831044,-.19504,.72],[.526733,1.529339,-.220991,1],[.666085,1.611532,-.225763,1],[.618373,1.419904,-.239434,1],[.757712,1.52383,-.327378,1],[.639659,1.239042,-.400058,1],[.708841,1.216829,-.292327,1],[.145263,1.496631,-.243959,.95],[-.049235,1.418586,-.205457,.95],[.058221,1.418925,-.305987,.95],[-.348806,1.268337,-.49289,.95],[.293377,1.361919,-.325489,.95]];var zd=Od.map(([i,e,t,n])=>[i,e,t,n*(1-.15*Re(e,1.335,1.58))]),mu=[1,0,2,3,4,5,6,7,8,10,11,14,13,12,9,40,37,38,18,15,16,17,21,19,20,22,39,34,35,32,30,33,31,23,26,24];var pc=we(0,-.47,Math.sqrt(1-.47**2)),xu=we(0,1.352,-.06);function E_(i,e,t){let n=(1.75-t)/1200;return we((i-572)*n,pc.z*(381-e)*n,.47*(381-e)*n).addScaledVector(pc,t).add(xu)}function _u(i){let e=we(...zd[i]),t=xs[i].d,n=Math.asin(t.z),s=Math.atan2(-t.x,t.y);return[e.x,e.y,e.z,n,(i*2.399+Je)%(2*Je)-Je,s]}function si(i,e,t,n,s,r=12,o=.06,a=7){let c=new Di(e),l=c.computeFrenetFrames(r,!1),h=[],u=[],f=[],d=new We(s);for(let _=0;_<=r;_++){let g=c.getPointAt(_/r),p=_/r,M=Tt(1,o,p)*(.98+.05*be(p*17));for(let y=0;y<a;y++){let x=y*2*Je/a;h.push(...g.clone().addScaledVector(l.normals[_],t*Ke(x)*M).addScaledVector(l.binormals[_],n*be(x)*M).toArray());let C=(.52+.55*Math.sqrt(p))*(.74+.27*Ke(x*2)+.05*be(y*7.6));if(u.push(...d.clone().multiplyScalar(C).toArray()),_>0){let w=(_-1)*a+y,A=(_-1)*a+(y+1)%a;f.push(w,A,w+a,w+a,A,A+a)}}}let m=new _t;return m.setAttribute("position",new it(h,3)),m.setAttribute("color",new it(u,3)),m.setIndex(f),m.computeVertexNormals(),i.push(m),c}function R_(i){let e=[],t=Rn(6031),n=we(.025,1.601,-.464),s=we(.035,1.363,-.439),r=[[[555,474,-.26],[429,621,-.21],[323,835,-.13],[202,1161,-.08]],[[656,458,-.24],[728,617,-.19],[811,845,-.14],[934,1170,-.08]],[[694,432,-.32],[943,566,-.18],[1213,743,.02],[1412,994,.14]],[[383,513,-.54],[124,638,-.29],[-186,825,-.25],[-460,981,-.12]],[[506,328,-.39],[289,258,-.39],[105,266,-.32],[-183,307,-.21]],[[694,335,-.39],[928,94,-.17],[1087,-30,-.02],[1396,-177,.16]],[[670,284,-.31],[691,26,-.26],[654,-242,-.09],[558,-519,.09]],[[512,287,-.54],[283,89,-.44],[114,-69,-.41],[-20,-276,-.13]],[[737,402,-.45],[945,417,-.34],[1222,458,-.29],[1419,545,-.25]]];for(let[o,a]of r.entries()){let c=[o<4?s:n,...a.map(h=>E_(...h))],l=si(e,c,.046,o<4?.022:.031,[14732098,14859569,14859057,10392888,8684590,11056437,13488461,7833386,9872420][o],36,.15,14);for(let h=0;h<40;h++){let u=o<2?.58+.41*h/40:.39+.6*h/40;if(o===4&&u<.45)continue;let f=l.getPoint(u);for(let d of[-1,1]){let m=(.22+.24*t())*d,_=o===0&&d===1||o===1&&d===-1,g=_?m*.34:o<2?m:m*.32,p=o===4?-Math.abs(m)*.5:_?-.32:o<2?-.085:m*.67,M=(o<2?.41:.54)*(.72+.55*t()),y=f.clone().add(we(g,-M,p)),x=f.clone().add(we(g*.67,-M*.16,p*.54));si(e,[f,x,y],.017,.0038,[8293170,10198329,5076773,11117113][h%4],6,.03,4)}}}for(let o=0;o<34;o++){let a=o*2.4,c=Ke(a),l=be(a),h=1.19+.32*t(),u=we(.031+.139*c,h,-.47+.134*l),f=we(.029+c*(.24+.23*t()),h+.17+.45*t(),-.48+l*.27),d=u.clone().lerp(f,.52).add(we(.066*c,.075,.03*l));si(e,[u,d,f],.047,.013,[8868910,5910554,11302468,5584158][o%4],10,.03,9);for(let m=0;m<5;m++){let _=d.clone().add(we(.055*(t()-.5),.023*t(),.03*t()));si(e,[u,_,_.clone().add(we(.06*c,-.07-t()*.18,.025*l))],.0016,.001,11240020,6,.06,4)}}return e}var C_=[[[18,1615,-432],[6,1617,-267],[-22,1574,-164],[-38,1485,-113],[-64,1385,-141],[-62,1319,-165]],[[50,1550,-463],[191,1514,-363],[276,1450,-292],[339,1372,-216],[319,1289,-190]],[[-72,1550,-462],[-220,1572,-422],[-349,1516,-391],[-435,1428,-363],[-493,1331,-377]],[[-21,1650,-432],[-59,1731,-286],[-122,1781,-205],[-124,1878,-157]],[[76,1588,-472],[313,1634,-428],[510,1592,-388],[657,1491,-359],[659,1318,-413]]],gu=[[[5,1],[8,7,3],[4,6],[38,37,2,0]],[[36,9,12],[40,13],[10,14,11]],[[20,19,18],[39,15,16],[22,17,21]],[[26,23,24],[27,29,28,25]],[[30,31,33],[32,34,35]]],I_=gu.flatMap((i,e)=>i.map(t=>({i:e,ids:t}))),Bd=i=>I_.find(e=>e.ids.includes(i)).i;function P_(i,e,t,n,s){let r=n.clone().sub(t).normalize(),o=n.clone().sub(e.center).normalize(),a=r.clone().addScaledVector(o,-o.dot(r)).normalize(),c=we().crossVectors(o,a).normalize(),l=.108+.106*s(),h=.042+.071*s(),u=6.28*s(),f=[],d=-1/0;for(let m=0;m<30;m++){let _=(m%2?1:-1)*Math.ceil(m/2)*.206,g=a.clone().applyAxisAngle(o,_).addScaledVector(o,.23).normalize(),p=[n.clone()];for(let y=1;y<=18;y++){let x=y/18,C=n.clone().addScaledVector(g,l*x);if(C.y-=h*x*x,C.addScaledVector(c,.0035*x*be(u+19*x)+.0017*x*be(42*x)),i.some(w=>C.distanceToSquared(w.center)<(.071*w.size+.005)**2||C.distanceToSquared(w.cut)<.012**2))break;p.push(C)}let M=p.length-1.2*Math.abs(_)+g.dot(r);if(M>d&&(f=p,d=M),m>4&&f.length===19)break}return f}function L_(i,e,t,n){if(e.length<3)return;let s=Math.max(1,Math.floor(.28*e.length)),r=e.slice(0,s+1);r.length===2&&r.splice(1,0,e[0].clone().lerp(e[1],.5)),si(i,r,.0045,.0039,t%3?9741122:9929268,9,.58,7);let o=e.slice(s);if(!(o.length<3)){si(i,o,.00255,.00229,t%3?8672304:10123069,18,.19,6);for(let a=2;a<e.length-1;a+=2){let c=e[a],l=e[a+1].clone().sub(e[a-1]).normalize(),h=l.clone().cross(we(.3,1,.6)).normalize().multiplyScalar(a%4?1:-1),u=(.0037-.0019*a/e.length)*(.9+.26*n()),f=c.clone().addScaledVector(h,u*.62).addScaledVector(l,.0018),d=f.clone().addScaledVector(h,u*.82).addScaledVector(l,.0014);si(i,[c,f,d],u,u*.84,a%4?11571281:6567708,4,.51,5)}}}function D_(i,e,t,n){let s=[],r=Rn(289),o=[10062136,11706178,8680234,11248707,9602869];for(let[a,c]of C_.entries()){let[l,h]=Nd(e,gu[a].flat()),u=we(...c[0]).multiplyScalar(.001),f=l.clone().lerp(u,.36);f.y=l.y+.061,si(i,[u,f,l],.021,.017,o[a],30,.67,10);let d=[],m=[],_=si(m,[l,l.clone().lerp(h,.5),h],.016,.014,o[a],28,.76,10),g=Ct(t,m[0].translate(0,-l.y,0),new Wn({vertexColors:!0}));g.position.y=l.y,g.name="Rachis "+a;let p=[],M=[];for(let x of gu[a].flat()){let C=e[x],w=C.fork,A=.064-.073*Re(w.y,h.y,l.y),T,S=1/0;for(let O=0;O<=60;O++){let F=h.clone().lerp(l,O/60),Z=w.clone().sub(F),q=Math.abs(w.y+A-F.y);for(let K of e){let $=K.center.clone().sub(F),G=Bi.clamp($.dot(Z)/Z.lengthSq(),0,1),he=$.addScaledVector(Z,-G).length()-.067*K.size-.007;q+=Math.max(0,-he)*120}q<S&&(T=F,S=q)}let v=[T,T.clone().lerp(w,.5),w];p.push(v),si(d,v,.008,.006,o[a],9,.54,8);let P=P_(e,C,T,w,r);L_(d,P,x,r),M.push(P)}let y=Ct(t,du(d),new Wn({vertexColors:!0,side:xt}));y.name="Pedicels "+a,s.push({stalk:g,branch:y,segments:p,spikes:M,top:l,base:h}),d.forEach(x=>x.dispose())}return s}function N_(i){let e=lu(i),t=i*2.39996,n=new Ht(.003+45e-5*be(t),.0046+5e-4*Ke(t),e,21,6),s=n.attributes.position,r=n.attributes.normal,o=[];for(let a=0;a<s.count;a++){let c=s.getX(a),l=s.getZ(a),h=s.getY(a)/e+.5,u=Math.atan2(l,c),f=be(7*u+t+.4*h),d=1+.046*f+.025*Ke(4*u-t),m=(c*Ke(t)+l*be(t))*.37+35e-5*be(u*8+t);s.setXYZ(a,c*d+.0017*Ke(t)*be(Je*h),h*e+h**5*m,l*d+.0017*be(t)*be(Je*h));let _=r.getY(a)>.9?new We(15783582):new We([9082424,7557930,9738053,7764006,9806650][i%5]);o.push(..._.multiplyScalar((.69+.35*h)*(1+.18*f)).toArray())}return n.setAttribute("color",new it(o,3)),n.computeVertexNormals(),n}function U_(i){let e=2.399*i+.31,t=.946+.052*Ke(e),n=.968+.032*be(e*2.37),s=new Sn(1,40,32),r=s.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o),c=r.getY(o),l=r.getZ(o),h=Math.atan2(l,a),u=Math.sqrt(Math.max(0,1-c*c)),f=Ke(3*h+.21*c+e),d=.061*(1+.024*c+.056*f*u+.021*be(2*h)+.008*be(7*h+c)),m=c*.067-.006*Math.exp(-u*u*30)*(c<0?1:0),_=.0023*u**2*be(c*2+e);r.setXYZ(o,a*d*t+_,m*(c<0?n:1),l*d*(.958+.04*be(e)))}return s.computeVertexNormals(),s}function F_(i){let e=Array.from({length:7},()=>new dt(0,0,0,0)),t=i*2.399,n=new We([7509302,10267198,8950570,7639857,10265142,9999146,8163620][i%7]);return new Vt({uniforms:{nearFruit:{value:e},tone:{value:n},seed:{value:t}},vertexShader:`varying vec3 vP,vW,vN;
   void main(){vP=position;vW=(modelMatrix*vec4(position,1.)).xyz;vN=mat3(modelMatrix)*normal;
   gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,fragmentShader:`varying vec3 vP,vW,vN;
   uniform vec4 nearFruit[7];uniform vec3 tone;uniform float seed;
   float hash(vec2 p){vec3 d=fract(vec3(p.xyx)*vec3(.1031,.11369,.13787));d+=dot(d,d.yzx+19.19);return fract((d.x+d.y)*d.z);}
   float noise(vec2 p){
    vec2 f=fract(p);vec2 i=floor(p);f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
   }
   void main(){
    vec3 N=normalize(vN),V=normalize(cameraPosition-vW);
    vec3 L=normalize(vec3(-.86,.78,.33));
    vec2 p=vec2(atan(vP.z,vP.x),vP.y*19.)+seed;
    float fiber=noise(p*vec2(124.,4.))-.5;
    float scuff=noise(p*vec2(18.,7.));
    float grain=noise(vP.xy*1371.+vP.z*713.);
    float patches=noise(vP.xz*61.+vP.y*32.+seed);
    float dots=smoothstep(.865,.994,noise(vP.xy*611.+vP.z*403.+seed))*smoothstep(.16,.67,patches);
    float furrow=sin(3.*atan(vP.z,vP.x)+vP.y*3.);
    float seam=smoothstep(.79,1.,furrow)*smoothstep(.012,.065,-vP.y);
    float wear=smoothstep(.73,.93,scuff+.18*fiber)*smoothstep(.21,.59,patches);
    vec3 c=tone*(.64+.24*fiber+.22*grain+.38*patches+.1*scuff-.31*seam);
    c=mix(c,vec3(.107,.041,.006),wear*.77);
    c=mix(c,vec3(.119,.052,.01),.91*dots);
    float rub=smoothstep(.55,.84,patches+.14*scuff)*smoothstep(.33,.65,scuff);
    c=mix(c,vec3(.164,.078,.017),rub*(.38+.17*cos(seed)));
    float scar=length(vP.xz)+.0012*fiber+.001*grain;
    if(vP.y<-.05)c=mix(vec3(.114,.051,.008),c,smoothstep(.0014,.0033,scar));
    if(vP.y>.044)c*=.85+.34*smoothstep(.05,.064,vP.y);
    float oc=1.,shade=1.;
    for(int j=0;j<4;j++){
      vec3 d=nearFruit[j].xyz-vW;
      float r=nearFruit[j].w;
      float dist=max(.001,length(d));
      vec3 dir=d/dist;
      oc*=1.-.87*min(1.,r*r/(dist*dist))*max(0.,.32+.68*dot(N,dir));
      float sep=length(d-L*max(0.,dot(d,L)));
      shade*=1.-.88*(1.-smoothstep(.62,1.56,sep/max(.0001,r)))*step(.001,r);
    }
    float light=max(0.,dot(N,L)*.8+.2);
    float gloss=pow(max(dot(N,normalize(L+V)),0.),34.);
    vec3 key=vec3(1.,.92,.66)*shade*(1.61*light*c+.22*gloss*(.65+patches+fiber));
    vec3 fill=vec3(.41,.49,.45)*c*(.86+.28*N.y);
    vec3 result=(key+fill+vec3(.029,.049,.006)*pow(1.-max(dot(V,N),0.),3.))*oc;
    gl_FragColor=vec4(result,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`})}function yu(i,e){return e.map((t,n)=>({...t,fruit:mu[i.start+n]}))}function kd(i,e,t,n){let s=R_(e);Ld(n,s,si);let r=Oo(i.art.originalCap,!0),o=new Rt({vertexColors:!0,roughness:.76}),a=i.bracts,c=zt(8753465),l=zt(13877124),h=zd.map(([M,y,x,C],w)=>{let[,,,A,T,S]=_u(w),v=we(M,y,x),P=Bd(w),O=new ct().setFromEuler(new $t(A,T,S,"ZXY")),F=At(e,M,y,x),Z=we(0,dc(C,w)/C,0),q=Z.clone().multiplyScalar(C).applyQuaternion(O).add(v),{d:K,Z:$}=xs[w],G=$.clone().multiplyScalar(Math.sign(K.dot($))),he=q.clone().addScaledVector(G,.009).addScaledVector(K,.003),Me=t.rod(e,he.toArray(),q.toArray(),.004,c,.003),W=t.rod(e,[0,0,0],[0,7e-4,0],.00295,l),_e=Ct(F,U_(w),F_(w)),Ae=Ct(F,r,a,0,.067,0);Ae.scale.set(.665+.02*be(w),.514+.025*Ke(w),.66+.021*Ke(w)),Ae.rotation.y=w*2.399;let z=Ct(F,N_(w),o,0,.067,0);z.scale.setScalar(1/C);let oe=t.rod(F,[0,.075,0],[0,.077,0],.0035,l);return F.scale.setScalar(C),{calyx:Ae,mass:1.25*C**3,release:Pd(v,w,C,O),socket:q.clone(),pivot:F,n:w,center:v,size:C,rest:O,family:P,cut:q,local:Z,fork:he,tie:Me,slice:W,stub:z,tip:oe,length:he.distanceTo(q),surface:_e}}),u=D_(s,h,e,i),f=u.map((M,y)=>h.filter(x=>x.family===y).reduce((x,C)=>x+C.mass,0));function d(M,y,x){let C=f.slice(),w=f.map(()=>0),A=(T,S)=>{let v=h[T],P=v.family;w[P]+=Dd(C[P],v.mass,S),C[P]-=v.mass};for(let T of mu.slice(0,M.start))A(T,12);for(let T of y)T.time<=x&&A(T.fruit,x-T.time);return w}let m=du(s);s.forEach(M=>M.dispose());let _=Ct(e,m,new Wn({vertexColors:!0,side:xt}));_.receiveShadow=!0;for(let M of h)M.neighbors=h.filter(y=>y!==M).sort((y,x)=>M.center.distanceToSquared(y.center)-M.center.distanceToSquared(x.center)).slice(0,7);let g=we(0,1,0);function p(M,y,x,C,w){let A=yu(M,y),T=d(M,A,C);u.forEach(({stalk:O,branch:F,top:Z,base:q},K)=>{O.scale.y=1-T[K]/(Z.y-q.y),F.position.y=T[K]});let S=[],v=new Set(mu.slice(0,M.start)),P=0;for(let O of h){let{pivot:F,n:Z,local:q,tie:K,size:$,rest:G}=O,he=we(0,T[O.family],0),Me=O.center.clone().add(he),W=O.fork.clone().add(he),_e=O.cut.clone().add(he),Ae=A.find(ne=>ne.fruit===Z),z=v.has(Z),oe=Ae?C-Ae.time:10,ve=z||Ae&&hu(oe)<=-.003,{Z:fe,d:k}=xs[Z];F.visible=!z,ve||P++;let ie=0;for(let ne of A){if(Bd(ne.fruit)!==O.family)continue;let I=.24*_e.distanceTo(h[ne.fruit].cut),Ue=Math.max(0,C-ne.time-I);ie+=.064*be(14*Ue)*Math.exp(-3.25*Ue)}let pe=(.012*be(1.73*w+O.family)+.005*be(4.3*w+Z*.3)+ie)*(Ae?1-Re(oe,-.61,-.413):1),Ie=_e.clone().sub(W).applyAxisAngle(we(1,0,0),pe).add(W);if((z||Ae&&oe>=-.413)&&Ie.copy(fu(Me,Z,$,Math.min(0,oe))),O.socket.copy(Ie),ve){let ne=z?3:oe,I=.0011*Re(ne,0,.07)+.0016*be(38*ne)*Math.exp(-9*ne);Ie.addScaledVector(k,I),Ie.addScaledVector(fe,.0024*be(23*ne)*Math.exp(-6*ne)+.001*Re(ne,0,.15))}if(!z&&ve){let ne=x[Ae.id];ne.getWorldPosition(F.position),ne.getWorldQuaternion(F.quaternion)}else F.quaternion.copy(G).premultiply(new ct().setFromUnitVectors(k,Ie.clone().sub(Me).normalize())),F.position.copy(Ie).sub(q.clone().multiplyScalar($).applyQuaternion(F.quaternion));let j=Ie.clone().sub(W);K.position.lerpVectors(W,Ie,.5),K.scale.y=j.length()/O.length,K.quaternion.setFromUnitVectors(g,j.normalize()),O.slice.visible=ve,O.slice.position.copy(Ie),O.slice.quaternion.copy(K.quaternion),O.stub.visible=!ve||!kr(Z),O.tip.visible=ve&&kr(Z),Ae&&(S[Ae.id]=Ie)}for(let O of h){let F=O.surface.material.uniforms.nearFruit.value;O.neighbors.forEach((Z,q)=>{let K=Z.pivot.position;F[q].set(K.x,K.y,K.z,Z.pivot.visible?.062*Z.size:0)})}return i.canvas.dataset.attached=String(P),{endpoints:S,events:A}}return{members:h,update:p,groups:u,displacement:d}}function Hd({rod:i,steel:e,wood:t}){let n=new Zt,s=zt(7832193,.47,.84),r=zt(9542297,.32,.92),o=zt(13226703,.28,.93),a=new wo;a.moveTo(-.14,-.013),a.bezierCurveTo(-.153,.013,-.012,.04,.115,.028),a.lineTo(.153,.019),a.lineTo(.154,-.031),a.lineTo(.128,-.026),a.lineTo(.118,-.01);let c=A=>.004-.011*(A/.13)**2;for(let A=0;A<46;A++){let T=.118-A*.0054;a.lineTo(T,c(T)),a.lineTo(T-.0046,c(T)-.004)}a.lineTo(-.137,-.021),a.closePath();let l=Ct(n,new Ka(a,{depth:.0015,bevelEnabled:!1}),s);l.position.z=-75e-5;let h=[];for(let A=0;A<46;A++){let T=.118-A*.0054;h.push(T,c(T),79e-5,T-.0046,c(T)-.004,79e-5,T+.001,c(T)+.001,79e-5)}let u=new _t;u.setAttribute("position",new it(h,3)),u.computeVertexNormals(),o.side=xt;let f=Ct(n,u,o),d=we(.8,-.6,0),m=we(.138,.002,0),_=At(n),g=(A,T,S,v,P=S)=>i(_,m.clone().addScaledVector(d,A).toArray(),m.clone().addScaledVector(d,T).toArray(),S,v,P),p=Ct(_,new Ht(.017,.0146,1.847,20,24),t);p.position.copy(m).addScaledVector(d,.9765),p.quaternion.setFromUnitVectors(we(0,1,0),d);let M=p.geometry.attributes.position,y=Float32Array.from({length:M.count},(A,T)=>M.getZ(T)),x=Float32Array.from({length:M.count},(A,T)=>{let S=Math.max(0,(M.getY(T)+.907)/1.83);return 16*S*S*(1-S)*(1-S)});M.setUsage(Po),g(-.011,.056,.02,r,.016),g(.048,.068,.017,e,.016),g(.003,.009,.0205,e);for(let[A,T]of[[.129,.011],[.147,-.003]])i(n,[A,T,-.017],[A,T,.017],.0044,e);let C=[l,f].map(({geometry:A})=>{let T=A.attributes.position,S=T.array.slice(),v=Float32Array.from({length:T.count},(P,O)=>uu(T.getX(O)));return T.setUsage(Po),A.computeBoundingSphere(),A.boundingSphere.radius+=.014,{g:A,a:T,rest:S,weight:v}}),w=NaN;return n.userData.flex=A=>{if(A!==w){w=A;for(let T=0;T<M.count;T++)M.setZ(T,y[T]-.52*A*x[T]);M.needsUpdate=!0,p.geometry.computeVertexNormals();for(let{g:T,a:S,rest:v,weight:P}of C){for(let O=0;O<S.count;O++)S.setZ(O,v[3*O+2]+P[O]*A);S.needsUpdate=!0,T.computeVertexNormals()}}},n}function Vd(i,e){let t=xs[i.n],n=Id(e);return{p:i.socket.clone().addScaledVector(t.X,n.x).addScaledVector(t.Y,n.y).addScaledVector(t.Z,n.z),q:t.rotation,bend:n.bend}}function Gd(i,e,t,n){let s=t.findIndex(u=>n-u.time<.427),r=s<0,o=r?t.length-1:s,a=t[o],c=n-a.time,l=e[a.fruit],h=Vd(l,c);if(i.visible=!0,i.position.copy(h.p),i.quaternion.copy(h.q),o===0&&c<-.849)i.position.z+=.48*(1-Re(c,-1.18,-.849));else if(o>0&&c<-.849){let u=t[o-1],f=Re(n,u.time+.427,a.time-.849),d=Vd(e[u.fruit],.427);i.position.lerpVectors(d.p,h.p,f),i.position.z+=.07*be(Je*f),i.quaternion.slerpQuaternions(d.q,h.q,f)}else r&&(i.position.z+=.48*Re(c,.427,.77));i.userData.flex(h.bend)}function Wd(i,e){let t=Rn(e),n=[],s=[];function r(c,l,h,u){n.push(...c,...l,...h),s.push(...u,...u,...u)}let o=i?25:14;for(let c=0;c<o;c++){let _=function(y,x=0,C=0){let w=y*u*(1-.26*y*y*(1-l)),A=u*y*(f-d*y**1.52)-C,T=x+m*u*y*y;return[w*Ke(h)-T*be(h),A,w*be(h)+T*Ke(h)]},l=c/(o-1),h=c*2.39996+.16*t()+.96+(i&&c===0?-.52:0)+(i&&c===8?.43:0),u=(2.64-1.48*l**4)*(.94+.18*t()),f=.51+l*1.31+.18*t(),d=1.037-l*.43+t()*.15,m=.075*(t()-.5),g=i?65:14,p=new We([7505717,10132292,5863474,6325298,8688947,5271075][c%6]);c<2&&p.set(c===0?9398324:9862197);let M=new We(c<=2?11962182:10988884);for(let y=0;y<g;y++){let x=y/g,C=(y+1)/g,w=_(x,.047*(1-x)**2+.002),A=_(x,-.047*(1-x)**2-.002),T=_(C,.047*(1-C)**2+.002),S=_(C,-.047*(1-C)**2-.002),v=M.clone().multiplyScalar(.53+x*.4).toArray();if(r(w,A,T,v),r(A,S,T,v),i){let P=_(x,0,.031*(1-x)),O=_(C,0,.031*(1-C));r(w,P,T,v),r(P,O,T,v),r(P,A,O,v),r(O,A,S,v)}if(!(x<.126+.016*(c%3)))for(let P of[-1,1]){if(t()<.03)continue;let O=P*(.024+.49*be(Je*x)**.64)*(.81+.26*t()),F=x+(.024+.084*t()+.063*x)*(.93-.64*x*x),Z=(.37+.63*t()+.28*(1-l))*Math.abs(O),q=(.57+.4*t())/g,K=p.clone().multiplyScalar((.54+.42*x)*(.76+.44*t())),$=_(F,O,Z),G=_(x),he=_(x+q);if(!i){let z=_(Tt(x,F,.62),O*.64,Z*.22);r(G,he,z,K.toArray()),r(G,z,$,K.multiplyScalar(.8).toArray());continue}let Me=G,W=he,_e=_(x+q*.49,0,-.005),Ae=t()*.12;for(let z of[.37,.72,1]){let oe=Tt(x,F,z)+z*(1-z)*Ae,ve=Z*z*z-.044*be(z*Je),fe=q*(1-z*z),k=_(oe,O*z,ve),ie=_(oe+fe,O*z,ve),pe=_(oe+fe*.46,O*z,ve-.006*(1-z)),Ie=K.clone().multiplyScalar(.63+.58*z).toArray(),j=Ie.map(ne=>ne*.61);r(Me,_e,k,Ie),r(_e,pe,k,Ie),r(_e,W,pe,j),r(W,ie,pe,j),Me=k,W=ie,_e=pe}}}}let a=new _t;return a.setAttribute("position",new it(n,3)),a.setAttribute("color",new it(s,3)),a.computeVertexNormals(),a}var Xd=new Wn({side:xt,vertexColors:!0}),O_=Wd(!1,45);function Vr(i,e){let t=Cn(i),n=[];for(let[s,r,o,a,c,l]of e){let h=a*.065*be(l);t.cylinder(7491888,s+h/2,r+a/2,o,a*.024,a,a*.024,0,0,-h/a),t.cylinder(7431457,s+h,r+a-.11*c,o,.137*c,.41*c,.137*c),n.push([16777215,s+h,r+a,o,c,c,c,l])}return t.finish(),ii(i,O_,Xd,n)}function qd(i,e){let{rod:t,mat:n}=e,s=i.roots.orchard.root,r=Rn(701),o=In.ground,a=Cn(s),c=[];a.block(6584641,-67,o-.08,0,192,.15,330),a.block(9992276,0,o-.01,0,2.45,.02,135);for(let W of[-.56,.56])a.block(11768682,W,o,.005,.29,.008,135);for(let W=0;W<850;W++){let _e=r()*5-2.5,Ae=r()*30-12;a.ball(W%4?9528116:15716e3,_e,o+.005,Ae,.01+r()*.03,.005,.02+r()*.07,r()*Je)}for(let W=-8;W<=8;W++)for(let _e=-5;_e<=5;_e++){if(!_e&&(!W||W===2||W===3))continue;let Ae=_e*5.15-1.21+(r()-.5)*.32,z=W*5-.72+(r()-.5)*.36;if(_e>0&&Math.abs(z-Fr)<3.7||_e>0&&_e<3&&W===2)continue;let oe=3.55+r()*3;c.push([Ae,o,z,oe,1.1+r()*.54,r()*Je*2]);for(let ve=0;ve<7;ve++){let fe=.45+r()*.58,k=Ae+r()*2-1,ie=z+r()*4-2;Math.abs(k)<1.05+fe*.78&&ie>-.7&&ie<10.2||a.ball([4808487,6846757,2704412,4612909][ve%4],k,o+.24,ie,fe*.78,fe*.69,fe)}}for(let W=0;W<460;W++){let _e=(W%2?1:-1)*(1.23+r()*1.3),Ae=r()*24-10;_e>0&&Ae>Fr-2.1&&Ae<8.8||a.ball(W%5?5466660:9350188,_e,o+.08,Ae,.078,.15+r()*.32,.088,r()*6,r()*.87,r()*1.25)}for(let W=0;W<8;W++){let _e=-13-W*6;a.block(12239196,_e,o,42,5.9,.01,58);for(let Ae=0;Ae<5;Ae++)a.block(5533737,_e-2+Ae,o+.12,42,.72,.24,58)}for(let W of[-1,1]){for(let[_e,Ae]of W<0?[[0,48]]:[[-12,24],[17,14]])a.block(8938038,1.97*W,.02,_e,.065,.075,Ae),a.block(10844486,1.97*W,.4,_e,.065,.072,Ae);for(let _e=-10;_e<=10;_e++)(W<0||_e<=0||_e>=5)&&a.block(8411958,1.97*W,.1,_e*2,.094,1.02,.094)}for(let W=0;W<5;W++)for(let _e of[-1,1])a.block(6371613,_e*1.86,1.24,11.2+W*1.25,.12,3.3,.12);for(let W of[-1,1])a.block(8869673,W*1.1,3.03,13.5,2.4,.15,6,0,0,-.32*W);for(let W=0;W<40;W++)a.block(9527597,0,2.64,10.5+W*.15,4.16,.08,.047);a.finish();let l=Vr(s,c),h=new Di([we(-1.21,o,-.72),we(-.89,.23,-.655),we(-.39,.85,-.59),we(-.028,1.34,-.49),we(.035,1.766,-.438)]),u=new Ir(h,210,.08,32,!1),f=u.attributes.position,d=[];for(let W=0;W<f.count;W++){let _e=Math.floor(W/33)/210,Ae=W%33*2*Je/32,z=_e*37+be(_e*14)*.22+.12*be(Ae*3+_e*67)+.03*be(Ae*5),oe=Math.pow(.5+.5*Ke(z*Je*2),3),ve=.8+.13*r()+.07*be(Ae*4+z),fe=we().fromBufferAttribute(u.attributes.normal,W),k=we().fromBufferAttribute(f,W).addScaledVector(fe,.009*oe+.004*ve);f.setXYZ(W,k.x,k.y,k.z),d.push(...new We(10057802).multiplyScalar(ve*(.74+.34*oe)).toArray())}u.setAttribute("color",new it(d,3)),u.computeVertexNormals(),Ct(s,u,new Rt({vertexColors:!0,roughness:.92}));let m=Ct(s,Wd(!0,6),Xd,.032,1.768,-.447);m.castShadow=!0;let _=kd(i,s,e,h);i.tree={..._,curve:h};let g=[],p=[],M=i.carrier.nuts.slice();for(let W=3;W<9;W++){let _e=At(i.carrier.tray);i.makeFruit(_e).position.y=-.066,M.push(_e)}let y=i.carrier;i.crop=M;let{tray:x,fruitGroup:C,tyre:w,pad:A}=y;A.configure(hc);let T=At(s);T.add(x,C);let S=e.shadow(s,.32,o+.009);S.scale.set(1.28,1.66,1);let v=e.shadow(s,.105,o+.01);v.scale.set(.57,1.4,1);let P=In.cart,O=In.x,F=M.map(()=>{let W=e.shadow(x,.104,Vs+.0013);return W.scale.y=1.28,W}),Z=(W,_e)=>ki(W.surface.geometry,_e)*W.size,q=hc.map(W=>new ct().setFromEuler(new $t(...W.slice(2),"ZXY"))),K=[],$=[],G=[];function he(W,_e){M.forEach((Ae,z)=>{if(Ae.visible=!1,F[z].visible=Number.isFinite(G[z]),!F[z].visible)return;let oe=W-G[z],ve=p[z],fe=K[z],[k,,ie]=g[z],[pe,Ie,j,ne,I]=hc[z],Ue=0,ae=gd(oe,ve,fe),B=Re(oe,0,.55),te=Math.max(0,oe-Math.sqrt(2*(ve-fe)/Pt)),Se=.13*be(te*29)*Math.exp(-9*te)*(1-Re(te,.22,.47)),le=Math.min(1,Math.max(0,oe)/Math.sqrt(2*(ve-fe)/Pt));Ae.position.set(Tt(k+Ue,pe,le),ae.y,Tt(ie,Ie,le)),Ae.quaternion.copy($[z].release).slerp(q[z],B),Ae.rotateX(Se),Ae.rotateZ(Se*Ke(z*2)),ae.contact&&(Ae.position.y+=Z($[z],Ae.quaternion)+Vs-ks-fe),Md(Ae,z,W-Vi-uc,O,o);let E=Re(W-Vi-uc-No,.18,.62);Ae.rotateX(.008*E*be(37*_e+2.3*z)),Ae.position.z+=62e-5*E*be(41*_e+1.7*z),A.press(z,Ae.position.y-fe);let b=F[z];b.position.x=Ae.position.x+.024,b.position.z=Ae.position.z+.012,b.material.opacity=1-Re(Ae.position.y,fe,.154)})}let Me=Ct(s,new bn(1880,1880),new Vt({uniforms:{tile:{value:i.props.farm},blend:{value:1}},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 v; uniform sampler2D tile; uniform float blend;
     void main(){vec3 c=pow(texture2D(tile,v).rgb,vec3(2.17))*1.42;
       gl_FragColor=vec4(c+vec3(.012,.024,.023),blend);}`}),0,12,0);Me.rotation.x=-Je/2,Me.renderOrder=40,i.orchard=W=>{let _e=i.weather.clock.value,Ae=W===0&&!i.cutting,z=W<0&&!i.cutting,oe=i.lot??=gs(1)[0],ve=xd(oe.extra);G=[];let fe=yu(oe,ve);for(let{time:ee,id:ge,fruit:H}of fe){G[ge]=ee;let Ee=_.members[H];p[ge]=Ee.center.y+_.displacement(oe,fe,ee)[Ee.family],$[ge]!==_.members[H]&&($[ge]=_.members[H],g[ge]=_u(H),K[ge]=Vs-ks+Z($[ge],q[ge]))}(Ae||z)&&(W=Math.min(W,-oe.offset));let k=W-Vi,ie=_d((k-2.61)*zi/(6.5-2.61)),pe=ie/P,Ie=.0037*be(Je*pe)*be(145*pe);T.position.set(0,0,ie),S.position.z=ie,v.position.z=ie+.02,T.add(C,x),y.trough.scale.set(oe.extra?1.28:1,1,oe.extra?1.55:1),A.resize(oe.extra>0),x.position.set(0,0,0);let j=G.reduce((ee,ge)=>{let H=W-ge-.5;return ee+(H>0?.011*be(30*H)*Math.exp(-10*H):0)},0);x.rotation.z=j+Ie,w.rotation.set(ie/.127,Je/2,0,"XYZ"),i.parkTruck(s,O,o+di,P-.72),C.position.set(0,0,0),he(W,_e),A.update(),y.chill(k-uc-No);let ne=Math.max(0,W-Br);m.rotation.x=.016*be(_e*2)+.006*be(_e*5)+.042*be(ne*16)*Math.exp(-3*ne),m.rotation.y=.024*be(_e*.71),l.position.x=.013*be(_e*1.5);let{endpoints:I,events:Ue}=_.update(oe,ve,M,W,_e);i.loadManifest=Ue.map(({id:ee,fruit:ge})=>({id:ee,member:_.members[ge]})),i.loadReady=k>=10;let ae=i.pruner;s.add(ae);let B=W+oe.offset,te=Re(B,0,oe.offset+Hs+.02),Se=oe.start%2?-1:1,le=Ue.find(ee=>ee.fruit===0),E=le?W-le.time:0,b=le?Re(E,-1.37,-.5)-Re(E,.24,1.19):0,V=Tt(-.44-.16*be(Je*te)+Se*.13*Ke(Je*te),-1.24,b);!z&&!Ae&&W<Hs+.77?Gd(ae,_.members,Ue,W):ae.visible=!1;let Q=i.cam;i.aperture=W>Hs+.3?.006:.008;let me=Math.max(1,.535/Q.aspect),ue=Ae?i.focus:z?0:1,L=(1.92-.24*ue)*Math.max(1,.45/Q.aspect),N=.038*be(_e*.53)*(z?Re(W,-.42,0):1),J=.018*Ke(_e*.71),ye=xu.clone().add(we(0,-.108+.047*ue,0));if(Q.position.copy(ye).addScaledVector(pc,L).add(we(N,J,0)),Me.visible=z&&W<-1.35,i.scene.fog.density=z?.018-.013*Re(-W,1,2.5):.018,z){let ee=1-Re(W,-2.72,0),ge=Re(ee,.48,.99);Q.position.add(we(0,190.5*ee**5,2.16*ee+4.5*ee*ee)),Q.position.x=Tt(Q.position.x,ye.x,ge),Q.position.z=Tt(Q.position.z,ye.z+1e-5,ge),ye.add(we(0,-.26*ee,0)),Me.material.uniforms.blend.value=Re(Q.position.y,29,124)}else if(!Ae){let ee=Re(B,0,.77),ge=I[ve[0].id].clone();for(let de=1;de<ve.length;de++){let Ce=ve[de];ge.lerp(I[Ce.id],Re(W,Ce.time-1.33,Ce.time-.49))}let H=.923*me;ge.y-=.042,ye.lerp(ge,ee);let Ee=we(H*be(V),-.309+.065*b+.026*be(_e*1.17),H*Ke(V)).add(ge);if(Q.position.lerp(Ee,ee),oe.final&&W>Hs){let de=W-Hs,Ce=Re(de,0,.49),Oe=Re(de,.318,.67),Ve=M[ve.at(-1).id].position.clone(),U=we(0,.062,0),Te=Ve.clone().lerp(U,Oe);ye.lerp(Te,Re(de,0,.15));let se=we(-.23,.994,1.08*me),xe=we(.18,1.179+(oe.extra?.31:0),(1.046+(oe.extra?.23:0))*me);Q.position.lerp(se,Ce).lerp(xe,Oe);let Pe=Re(de,.91,2.19),De=be(Je*pe),qe=Re(k,6.19,9.72),et=M.slice(0,3+oe.extra).map(xi=>xi.position.clone().add(we(0,0,ie))),gt=Q.position.clone(),st=Uo(i,et,-.39*De+.665*qe+.026*be(_e*.85),.44+.22*De+.11*be(Math.PI*qe),.454+.061*De),Lt=Q.position.clone();Q.position.copy(gt).lerp(Lt,Pe),ye.lerp(st,Pe),i.loadYaw=.665*qe+.026*be(_e*.85);let Dt=Math.max(0,de-.5);Q.position.y+=.005*be(Dt*53)*Math.exp(-14*Dt)}}Q.lookAt(ye),i.distance=Q.position.distanceTo(ye),z&&(i.aperture*=Re(W,-2.2,-.2))}}function Yd(i,e,{box:t,mat:n,rod:s,tor:r,shadow:o,wood:a,steel:c},l,h,u,f){let m=At(e,u+1.82,0,f-.32),_=[0,1,2].map(()=>At(m)),[g,p,M]=_,y=n(11635806,.67,.38),x=n(15195332,0,.48),C=n(2173737,.28,.61),w=n(2368549,0,.9),A=n(8432790,0,.77),T=n(12552536,0,.83),S=new Bt({color:16773068}),v=new Bt({color:15400959}),P=o(m,.142,5e-4),O=n(12241861,.32,.19);t(g,1.46,.014,.74,.005,O,0,-.007,-.16),t(g,1.46,.023,.015,.004,c,0,-.014,.208),t(g,1.48,1,.025,.01,c,0,.14,-.53),t(g,1.46,.013,.73,.005,O,0,.361,-.17);for(let $=-16;$<=16;$++)t(g,.003,.64,.007,.001,O,$*.039,.08,-.515);for(let $=0;$<5;$++)t(g,.245,.007,.012,.003,C,0,.239+.013*$,-.495);for(let $ of[-1,1]){t(g,.029,.96,.74,.01,c,$*.426,.12,-.175),t(g,.017,.349,.026,.005,v,$*.403,.172,-.185),s(g,[$*.211,0,-.314],[$*.211,.204,-.314],.053,x,.051),s(g,[$*.211,.204,-.314],[$*.211,.242,-.314],.051,x,.024),s(g,[$*.211,.242,-.314],[$*.211,.269,-.314],.024,y);for(let G=0;G<3;G++)s(g,[$*.23,G*.097,-.08],[$*.23,G*.097+.096,-.08],.055,c)}t(g,.72,.009,.014,.003,v,0,.34,-.425);let F=new ps(13302527,.32,.87);F.position.set(.1,.325,-.17),g.add(F);let Z=Rn(372);for(let $ of[p,M]){let G=Cn($);G.block(16049087,0,1.1,-6,13,5,.08);for(let he=-22;he<23;he++){let Me=.51+Z()**3*2.1;G.block([9282715,14208694,12433059][(he+24)%3],.285*he,Me/2,-5.6,.28,Me,.21)}for(let he=-12;he<=12;he++)G.block(11307352,he*.26,1,-1.45,.019,2.06,.031),G.block(15654080,he*.26+.009,1,-1.428,.004,2,.01),he%3===0&&G.block(13676672,he*.26,1,-1.36,.057,2,.069);for(let he=0;he<6;he++)G.block(6969407,0,.04+.44*he,-1.45,6,.013,.02);G.finish(),Vr($,[[-.76,-.7,-2.42,2.28,.91,1],[.71,-.58,-2.5,2.11,1,3],[.11,-.7,-3.1,2.6,1.1,1]])}for(let $=-6;$<=6;$++)t(M,.125,.024,2.42,.001,a,$*.126,-.012,-.503);t(M,.58,.006,1.68,.003,A,.393,.003,-.52),s(M,[.103,.062,-.238],[.683,.062,-.238],.056,A);for(let $ of[.015,.023,.031,.039,.047,.054])r(M,$,.0013,n(5272933),.102,.062,-.238).rotation.y=Je/2;for(let $=0;$<2;$++)t(M,.185,.071,.109,.008,T,-.202,.0355+.071*$,-.065).rotation.y=.08-.17*$;for(let $=0;$<11;$++)t(M,.016,1.85,.06,.002,a,-.39-$*.024,.925,-.77);for(let $=-2;$<=2;$++)for(let G=-3;G<=1;G++)t(p,.378,.033,.378,.002,w,.38*$,-.0165,G*.38);let q=At(p,.338,0,-.515);q.rotation.y=.34,t(q,.32,.084,1.24,.029,C,0,.377,0),t(q,.175,.075,1.13,.008,c,0,.299,0);for(let $ of[-1,1])t(q,.081,.238,.079,.009,C,0,.152,.419*$),t(q,.371,.046,.094,.01,c,0,.023,.419*$);for(let $=0;$<3;$++){let G=At(p,-.225-$*.094,.069,-.073-$*.275);G.rotation.y=.95,s(G,[-.127,0,0],[.127,0,0],.015,c);for(let he of[-1,1]){let Me=new at(new Ht(.079,.079,.081,6),w);Me.rotation.z=Je/2,Me.position.x=he*.114,G.add(Me),s(G,[he*.153,0,0],[he*.156,0,0],.032,C)}}for(let $ of _)$.traverse(G=>{G.isMesh&&(G.receiveShadow=!0)});m.visible=!1;let K=($,G,he,Me)=>{let W=Re($,.55,2.81),Ae=.133*(Re($,0,.68)-Re($,2.52,3.49)),z=1.82*W,oe=f-.32*W;if(l.position.set(u+z,Ae,oe),h.position.set(u+z,Ae+Me-.0129,oe),m.position.z=f-.32-.96*(1-Re($,2.38,3.26)),m.visible=$>.55,_.forEach((j,ne)=>j.visible=ne===i.destination),!$)return;i.roots.arrival.root.visible=W<.76,he.material.opacity=1-Re(Ae,0,.045),P.material.opacity=W*(1-Re(Ae,0,.126));let ve=be(.67*G),fe=Re($,0,1.1),k=we(l.position.x,Ae+Tt(.086,.061,fe),oe),ie=Tt(.776,.735,fe)*Math.max(1,.54/i.cam.aspect),pe=.158-.071*fe,Ie=.009*ve+.158*be(Je*W);i.cam.position.copy(k).add(we(ie*be(Ie)*Ke(pe),ie*be(pe),ie*Ke(Ie)*Ke(pe))),i.cam.lookAt(k),i.distance=ie-.052,i.aperture=.009};return K.landing=m,K.reset=()=>{m.visible=!1,i.roots.arrival.root.visible=!0},K}var mc=Math.sqrt(88.72059/73.8249),vu=we(.129,.086,-.016),Zd=new ct().setFromRotationMatrix(new Qe().makeBasis(we(0,0,-1),we(1,0,0),we(0,-1,0))),B_=[[[53,60,-26.3],[-.53,-.27,.12],[-.32,.26,1],-.16,.59,1.015,3.84,4.19],[[57,42,-30.7],[-.47,-.23,.21],[-.28,.36,1.05],-.1,.55,1.04,3.78,4.12],[[75,33,-24],[.17,1.12,1.8],[.54,1.98,2.9],-.06,.28,.94,3.65,4.29],[[85,26,-10],[.32,1.28,1.94],[.69,2.1,2.96],-.04,.23,.85,3.58,4.32]];function z_(i){let e=i.geometry.attributes.position,t=we();for(let n=0;n<e.count;n++){t.fromBufferAttribute(e,n);let s=t.y+.363*t.x;if(s<.074)continue;let r=s>.082,o=r?1.92:1.3;t.x=.055+(t.x-.055)*o,t.y+=r?.39:.072,t.z=.01+(t.z-.01)*o-(r?.126:.02),e.setXYZ(n,t.x,t.y,t.z)}e.needsUpdate=!0,i.geometry.computeVertexNormals()}function k_(i,e){z_(i);let t=i.skeleton.bones,n=t.map(c=>({p:c.position.clone().sub(t[0].position).applyQuaternion(Zd),q:Zd.clone().multiply(c.quaternion)})),s=n.slice(1).map(({p:c},l)=>c.clone().sub(n[l].p)),r=s.map(c=>c.length());s.forEach(c=>c.normalize());function o(c,l){l.normalize();let h=t[c];h.quaternion.setFromUnitVectors(s[c],l).multiply(n[c].q),t[c+1].position.copy(h.position).addScaledVector(l,r[c])}function a(c){t[c].quaternion.copy(t[c-1].quaternion)}return(c,l)=>{t[0].position.copy(vu),t[0].quaternion.copy(n[0].q);for(let[u,[f,d,m,_,g,p,M,y]]of B_.entries()){let x=6+u*5,C=Re(c,g,p)-Re(c,M,y),w=(1-C)*be(c*3.6+l+u*.7),A=u<2?0:.065*C*be((c-1.1)*3.3+u*.48+l),T=t[x].position.set(...f).multiplyScalar(.001);T.z-=(1-C)*(u<2?.006:.002),T.y+=.002*w;let S=t[x-1];S.position.copy(vu).lerp(T,.35),S.quaternion.setFromUnitVectors(s[x-1],T.clone().sub(vu).normalize()).multiply(n[x-1].q);for(let v=0;v<3;v++){let P=Tt(d[v],m[v],C)+.035*w+A;o(x+v,we(-Ke(P),_+.06*w+(u===1?-.12:0)*(1-C)+A*.5,be(P)))}a(x+3)}let h=1-Re(c,.58,1)+Re(c,3.76,4.15);if(t[1].position.set(.078,.076,.00588),o(1,we(-26+6*h,-15+5*h,20+12*h)),o(2,we(-28+5*h,-12+6*h,9+14*h)),o(3,we(-14,-6,-3+6*h)),a(4),e){let u=t[3].position.clone().sub(t[4].position).normalize();e.quaternion.setFromUnitVectors(we(1,0,0),u),e.position.copy(t[4].position).add(we(.006,.001,.0114).applyQuaternion(e.quaternion))}}}function V_(i,e,t){let n=Re(i,1.11,1.99)-Re(i,2.9,3.75),s=1-Re(i,0,.93)+Re(i,3.99,4.6),r=4*n*(1-n),o=n*(.418+.007*e),a=Math.max(0,1-((i-3.763)/.013)**2);return{x:(.173+.014*e)*n-.036*r,y:o+82e-5*a,z:.06*n+.015*r,twist:.18*n+.045*r*(e-1),roll:.026*r+.71*(Re(i,2,2.4)-Re(i,2.58,2.88)),reach:s*(.32*Math.max(1,t)+.03),hover:.065*s+.012*4*s*(1-s),yaw:s*(.24+.025*e),pitch:.145*s}}function $d(i,e,{mat:t,group:n,add:s,texture:r}){let o=n(e),a=n(o),c=t(12617578,0,.55);c.map=r("skin"),c.bumpMap=c.map,c.bumpScale=125e-6;let l=s(a,new Sn(.006,28,14),t(15313561,0,.39));l.scale.set(1.06,.9,.22);let h=i.props.right;a.add(h);let u;return h.traverse(f=>{f.isSkinnedMesh&&(f.material=c,f.frustumCulled=!1,u=k_(f,l))}),(f,d,m,_)=>{let g=V_(f,d,i.cam.aspect);u(f,d),o.position.set(g.x,g.y,g.z),o.rotation.set(0,g.twist,g.roll,"YXZ"),a.position.set(g.reach,g.hover,g.reach*.12),a.rotation.set(0,g.yaw,g.pitch),m.position.copy(e.position).add(o.position),m.quaternion.copy(o.quaternion),_.material.opacity=1-Re(g.y,0,.046)}}var{PI:cn,sin:jt,cos:Hi,sqrt:Bo}=Math,an=(...i)=>new D(...i),pi=(i,e,t)=>i+(e-i)*t,Xe=(i,e,t)=>{let n=Math.max(0,Math.min(1,(i-e)/(t-e)));return n*n*n*(10+n*(-15+6*n))},H_=i=>16*i*i*(1-i)*(1-i),xc=10.32,Hr=xc+2.8,zo=Hr+4.6,gc=zo+6.04,bu=3*gc,ko=bu+2.1;function Su(i){let e=Math.max(0,Math.min(i,ko)),t=Math.min(2,Math.floor(e/gc)),n=e-t*gc,s=n-xc,r=n-zo,o=e-bu,a=Xe(s,.92,2.09)*(1-Xe(n,Hr+2.08,Hr+2.81)),c=Xe(r,2.07,4.42),l=(t+c)/3,h=Xe(n,4.93,7.34)-.1*Xe(s,.86,2.09)-.9*Xe(r,1.78,4.34),u=e>=ko?"sealed":o>0?"seal":o===0?"full":r>=0?"strain":n>=Hr?"taste":s>=0?"sample":n>=4.15?"collect":"open";return{n:t,a:n,b:s,u:r,e:o,phase:u,inCup:a,jarFill:l,inPitcher:h}}function Jd(i,e,t){return Math.min(t?ko:bu,i+Math.max(0,e))}function G_(i,e){let t=e<0,n=t?.104*(Xe(i,0,.39)-Xe(i,2.5,2.79)):.308*(Xe(e,.1,.84)-Xe(e,5.18,6.01)),s=t?Xe(i,.39,.86)-Xe(i,2.09,2.5):Xe(e,1.1,1.78)-Xe(e,4.34,5.02),r=cn*(1-Xe(e,.84,1.34)+Xe(e,4.7,5.18)),o=s*(.71+.32*(t?Xe(i,.86,2.09):Xe(e,1.78,4.34)));return{tilt:s,height:n,yaw:r,angle:o}}var Mu=[[3,14],[4.5,16],[12,17.2],[32,19],[52,20.6],[62.5,21.8],[65.4,22.2],[66.5,23.2]];function Kd(i){let e=Math.max(3,Math.min(i*1e3,66.5));for(let t=1;t<Mu.length;t++){let[n,s]=Mu[t-1],[r,o]=Mu[t];if(e<=r)return .001*mc*pi(s,o,(e-n)/(r-n))}}function W_(){let i=new Ht(1,1,1,48,14),e=i.attributes.position,t=e.clone();function n(s,r){let o=-Math.tan(r),a=.0033+.052*s;for(let c=0;c<e.count;c++){let l=t.getX(c),h=t.getZ(c),u=t.getY(c)+.5,f=a;for(let m=0;m<4;m++)f=Bi.clamp(a+l*o*(Kd(f)-65e-5),.0033,.064);f=pi(.0033,f,u);let d=Kd(f)-65e-5;e.setXYZ(c,l*d,f,h*d)}return e.needsUpdate=!0,i.computeVertexNormals(),a}return{geo:i,set:n}}function X_(i,e,t=Math.random){let n=t(),s=i%3,r=(e?-.16:-.333)+s*(e?.045:.078)+(t()-.5)*.012,o=(e?.19:.233)+n*(e?.049:.042),a=(e?.71:.89)+t()*.26,c=an(t()-.5,t()-.5,t()-.5).normalize(),l=(8+t()*6)*(t()<.5?1:-1),h=new ct().setFromEuler(new $t(e?cn/2:t()<.47?cn:0,t()*6.28,0,"YXZ")),u=(e?.21:.26)+.075*t();return(f,d)=>{if(d<=0)return;let m=f.position,_=f.quaternion,g=v=>Math.max(...f.children.filter(P=>P.visible).map(P=>ki(P.geometry,v,-P.position.y))),p=(a+Bo(a*a+2*Pt*(m.y-g(h))))/Pt,M=Pt*p-a,y=Math.max(0,d-p),x=M*u,C=y;C>2*x/Pt&&(C-=2*x/Pt,x*=u);let w=Math.max(0,C*(x-.5*Pt*C)),A=.07,T=(Math.min(d,p)+A*(1-Math.exp(-y/A)))/(p+A);m.x=pi(m.x,r,T),m.z=pi(m.z,o,T),_.premultiply(new ct().setFromAxisAngle(c,l*(Math.min(d,p)+.08*(1-Math.exp(-y/.08))))),_.slerp(h,Xe(d,p-.068,p+.168)),y>0&&_.multiply(new ct().setFromAxisAngle(c,.21*jt(y*36)*Math.exp(-12*y)));let S=g(_);m.y=d<p?Math.max(S,m.y+d*(a-.5*Pt*d)):S+w}}function jd(i,e){let{group:t,add:n,mat:s,box:r,rod:o,tor:a,shadow:c,wood:l,steel:h,coir:u,setup:f}=e,d=f("bench",.72,.29,.14);function m(H,Ee,de){let Ce=i.props[H];Ce.traverse(Oe=>{Oe.isMesh&&de(Oe)}),Ee.add(Ce)}let _=i.foldingTable,g=t(i.roots.unfold.root,0,fi,0),p=new Rt({color:12576226,metalness:.45,roughness:.07,transparent:!0,opacity:.7,depthWrite:!1}),M=new Rt({color:10931921,metalness:.62,roughness:.075,transparent:!0,opacity:.39,depthWrite:!0});M.onBeforeCompile=H=>{H.fragmentShader=H.fragmentShader.replace("#include <opaque_fragment>",`
   float rim=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
   float strip=exp(-pow(abs(normal.x-.55)*21.,2.))+.68*exp(-pow(abs(normal.x+.66)*18.,2.));
   outgoingLight+=vec3(1.,.96,.8)*(strip*.96+rim*rim*.83);
   diffuseColor.a=clamp(.19+rim*.9+.39*strip,0.,1.);
   #include <opaque_fragment>`)};let y=1.39,x=1.39,C=.267,w=.055,A=.1675*x,T=t(d,C,0,w),S=t(T),v=t(d);S.scale.set(y,x,y),m("ball_jar",S,H=>{if(/knurl|lid/.test(H.name)){let Ee=H.clone();Ee.material=h,Ee.position.y-=.1546,v.add(Ee),H.visible=!1}else H.name==="coco_water"?H.visible=!1:(H.material=M,H.renderOrder=4)}),v.scale.set(y,1,y);let P=document.createElement("canvas");P.width=768,P.height=512;let O=P.getContext("2d");O.textAlign="center";for(let H=0;H<2;H++)O.fillStyle=H?"#ffffebed":"#102616ed",O.font="italic 285px serif",O.fillText("Ball",380,305-8*H),O.font="500 36px sans-serif",O.fillText("W I D E   M O U T H",380,414-6*H);let F=new Fs(P);F.colorSpace=Ut;let Z=n(T,new Ht(.06615,.06615,.094,48,1,!0,-.97,1.94),new Bt({map:F,transparent:!0,depthWrite:!1}),0,.11,0);Z.renderOrder=5,Z.material.polygonOffset=!0,Z.material.polygonOffsetFactor=-1,Z.material.polygonOffsetUnits=-3;let q=Bo(.001892705892/(.18*32*jt(cn/32))),K=n(T,new Ht(q,q,1,64),new Rt({color:14411977,transparent:!0,opacity:.66,metalness:.15,roughness:.18,depthWrite:!1})),$=a(T,q,.00135,p);$.rotation.x=cn/2;let G=new ui(new Sn(86e-5,7,5),p,62);T.add(G),G.frustumCulled=!1,G.renderOrder=3;let he=new ui(new Sn(.0011,7,5),M,180),Me=new Mt;for(let H=0;H<180;H++){let Ee=H*2.399;Me.position.set(.0654*Hi(Ee),.033+.134*(H*.3271%1),.0654*jt(Ee)),Me.scale.setScalar(.39+1.15*jt(H*2.17)**8),Me.updateMatrix(),he.setMatrixAt(H,Me.matrix)}he.renderOrder=6,T.add(he);let W=(H,Ee,de)=>{let Ce=c(d,de,4e-4);return Ce.position.set(H,4e-4,Ee),Ce},_e=W(C+.012,w,.136),Ae=t(d);for(let H=0;H<2;H++)a(Ae,.066,.002,h,0,H*.003+.002,0).rotation.x=cn/2;for(let H of[-1,1])o(Ae,[.064,.003,.009*H],[.201,.017,.009*H],.0021,h);n(Ae,new hs(.009,.0021,8,24,cn),h,.201,.017,0).rotation.set(cn/2,0,-cn/2),o(Ae,[-.077,.002,0],[-.063,.002,0],.002,h);let z=[];for(let H=-26;H<=26;H++){let Ee=H*.00243,de=Bo(.064**2-Ee*Ee);for(let Ce=0;Ce<26;Ce++)for(let Oe=0;Oe<2;Oe++)for(let Ve=Ce;Ve<=Ce+1;Ve++){let U=de*(Ve/13-1),Te=.003-.026*(1-(Ee*Ee+U*U)/.064**2);z.push(Oe?Ee:U,Te,Oe?U:Ee)}}let oe=new _t;oe.setAttribute("position",new it(z,3)),Ae.add(new Cr(oe,new Us({color:10920083,transparent:!0,opacity:.74})));let ve=t(d),fe=t(d,-.012,0,.191);m("pitcher",ve,H=>H.material=h),m("tasting_cup",fe,H=>H.material=h),i.props.tasting_cup.scale.set(mc,1,mc);let k=W_(),ie=n(fe,k.geo,p);ie.frustumCulled=!1;let pe=n(ve,new Ht(.038,.038,1,44),p),Ie=Array.from({length:pe.geometry.attributes.position.count},(H,Ee)=>pe.geometry.attributes.position.getY(Ee)>0);pe.frustumCulled=!1;let j=W(.099,w,.104),ne=W(-.012,.191,.047),I=t(d);m("furador_de_coco",I,H=>H.material=h);let Ue=s(14138505,0,.59),ae=W(.104,.225,.102);ae.rotation.order="YXZ",ae.rotation.y=-.48,ae.scale.y=.16;let B=[0,1,2].map(()=>{let H=i.makeFruit(d,!1),Ee=t(d);for(let Ce of["rosette","underside"])n(Ee,i.art[Ce],Ce==="rosette"?i.bracts:u);let de=t(d);return n(de,new Ht(.0093,.0074,.046,24),Ue,0,.023,0),{g:H,cap:Ee,plug:de,capShade:W(0,0,.047),plugShade:W(0,0,.034),shadow:W(0,0,.119)}});for(let H of[!0,!1]){let Ee=[0,1,2];for(let de of B){let Ce=Ee.splice(Math.floor(Math.random()*Ee.length),1)[0];de[H?"flick":"pop"]=X_(Ce,H)}}let te=an(.079,0,.057),Se=new ct;function le(H,Ee,de){let Ce=i.tracks[Ee],Oe=Bi.clamp(de-44,0,Ce.length-1),Ve=Math.floor(Oe),U=Ce[Ve],Te=Ce[Ve+1]||U;H.position.set(...U.slice(0,3)).lerp(an(...Te.slice(0,3)),Oe-Ve).add(te),H.quaternion.fromArray(U,3).slerp(Se.fromArray(Te,3),Oe-Ve)}function E(H){return H<.85?44:H<4.85?44+116*(H-.85)/4:H<7.34?160+54*(H-4.85)/2.49:Math.min(236,214+(H-7.34)*27)}let b=i.roots.taste.root;d.add(b),b.position.copy(fe.position);function V(){let de=new _t,Ce=new It(new Float32Array(385*3),3);Ce.setUsage(Po),de.setAttribute("position",Ce);let Oe=[];for(let Te=0;Te<34;Te++)for(let se=0;se<11;se++){let xe=Te*11+se,Pe=Te*11+(se+1)%11;Oe.push(xe,Pe,xe+11,Pe,Pe+11,xe+11)}de.setIndex(Oe);let Ve=n(d,de,Q);Ve.renderOrder=2,Ve.frustumCulled=!1;let U=n(d,new Sn(1,12,9),Q);return U.renderOrder=2,(Te,se,xe,Pe,De,qe)=>{if(Ve.visible=U.visible=!1,De<xe||De>=Pe)return;let et=.19,gt=Te.y-se.y,st=(Bo(et*et+2*Pt*Math.max(1e-4,gt))-et)/Pt,Lt=(se.x-Te.x)/st,Dt=(se.z-Te.z)/st,xi=Math.hypot(Lt,Dt,et),$i=Math.min(De-xe,st),hn=Math.max(0,De-Pe+st),Ki=qt=>an(Te.x+Lt*qt,Te.y-et*qt-.5*Pt*qt*qt,Te.z+Dt*qt),$n=an(-Dt,0,Lt);if($n.lengthSq()<1e-8&&$n.set(1,0,0),$n.normalize(),Ve.visible=$i>hn+1e-4,!!Ve.visible){for(let qt=0;qt<=34;qt++){let yn=pi(hn,$i,qt/34),Ji=Ki(yn),On=Math.hypot(Lt,Dt,et+Pt*yn),_i=an(Lt,-et-Pt*yn,Dt).normalize().cross($n),Ms=De-yn,$r=(.16+.84*Xe(Ms,xe,xe+.122))*(1-.92*Xe(Ms,Pe-st-.24,Pe-st)),ai=qe*Bo(xi/On)*$r*(1+.043*jt(93*yn-22*De)+.018*jt(177*yn-32*De));for(let yi=0;yi<11;yi++){let R=2*cn*yi/11,X=ai*Hi(R),re=ai*jt(R);Ce.setXYZ(qt*11+yi,Ji.x+$n.x*X+_i.x*re,Ji.y+_i.y*re,Ji.z+$n.z*X+_i.z*re)}}if(Ce.needsUpdate=!0,de.computeVertexNormals(),hn>0){U.visible=!0,U.position.copy(Ki(hn));let qt=.00112*jt(cn*hn/st)**.39;U.scale.set(qt,qt*1.6,qt)}}}}let Q=s(11790824,.29,.073);Q.transparent=!0,Q.opacity=.82,Q.depthWrite=!1,Q.side=xt,Q.onBeforeCompile=H=>{H.fragmentShader=H.fragmentShader.replace("#include <opaque_fragment>",`
    float edge=pow(1.-abs(dot(normal,normalize(vViewPosition))),1.6);
    float glint=exp(-pow(abs(normal.x+.34)*7.5,2.))+.58*exp(-pow(abs(normal.x-.74)*10.,2.));
    outgoingLight=outgoingLight*.38+vec3(.85,.94,1.)*(.57*edge+.8*glint);
    diffuseColor.a=.48+.35*edge+.14*glint;
    #include <opaque_fragment>`)};let me=V(),ue=V(),L=[0,1].map(()=>{let H=a(T,1,.011,p);return H.rotation.x=cn/2,H.renderOrder=3,H}),N=new ui(new Sn(.00115,7,6),p,12);N.frustumCulled=!1,N.renderOrder=3,T.add(N);function J(H,Ee,de,Ce,Oe,Ve){let U=Ce*Math.max(1,.54/i.cam.aspect);i.cam.position.set(H+.011*jt(Ve*.61),Ee+U*jt(Oe)+.004*Hi(Ve*.95),de+U*Hi(Oe)),i.cam.lookAt(H,Ee,de),i.distance=U,i.aperture=.014}let ye=[];I.traverse(H=>{H.isMesh&&ye.push(H)});function ee(H){le(I,"opener",H);let Ee=1-Xe(H,46,53)+Xe(H,121,135);if(I.position.x+=.071*Ee,I.position.z+=.018*Ee,Ee>.97){let de=0;for(let Ce of ye){let Oe=I.quaternion.clone().multiply(Ce.quaternion);de=Math.max(de,ki(Ce.geometry,Oe)-Ce.position.clone().applyQuaternion(I.quaternion).y)}I.position.y=de+Math.max(0,I.position.y-.0056)}ae.material.opacity=1-Xe(I.position.y,0,.054)}i.stageService=H=>{let Ee=[[T,_e,C,w,7.18],[ve,j,.087,w,7.64],[fe,ne,-.012,.191,8.1],[I,ae,.068,.207,8.53]];for(let[de,Ce,Oe,Ve,U]of Ee){let Te=1-Xe(H,U,U+.74);if(de.parent!==g&&g.add(de,Ce),de.visible=Te<1,Ce.visible=Te<1,de===I)ee(44);else if(de.position.set(Oe,0,Ve),de.rotation.set(0,de===ve?cn:0,0),de===ve&&(pe.visible=!1),de===fe&&(ie.visible=!1),de===T){K.visible=$.visible=G.visible=N.visible=!1;for(let se of L)se.visible=!1}de.position.x+=Te*(Oe<0?-.56:.56),de.position.y+=Te*(.53-.14*Te),de.position.z+=.22*jt(cn*Te),Ce.material.opacity=1-Xe(Te,0,.29)}};let ge=Yd(i,d,e,T,v,C,w);i.serviceProps={jar:T,pitcher:ve,cup:fe,lid:v,sieve:Ae,nuts:B,tool:I,top:_,landing:ge.landing},i.bench=(H,Ee=0)=>{if(_.parent!==d&&(d.add(_),_.position.set(0,-.0185,0),_.visible=!0,i.openTable()),g.children.length>0){d.add(...g.children.slice());for(let Be of[T,ve,fe,I,_e,j,ne,ae])Be.visible=!0;T.position.set(C,0,w),fe.position.set(-.012,0,.191),_e.material.opacity=ne.material.opacity=1}let{n:de,a:Ce,b:Oe,u:Ve,e:U,jarFill:Te,inCup:se,inPitcher:xe}=Su(H);T.position.set(C,0,w),_e.material.opacity=1;let Pe=H+Ee,De=-.133,qe,et=E(Ce);ee(et);for(let[Be,Fe]of B.entries()){let{g:He,cap:nt,plug:mt,capShade:rn,plugShade:ft,shadow:$e}=Fe,on=i.rideCargo?.find(dn=>dn.id===fc[Be])?.member??i.tree.members[Be];if(Fe.identity!==on.n){Fe.identity=on.n,Fe.stem&&Fe.stem.removeFromParent(),Fe.stem=n(nt,on.stub.geometry,on.stub.material,0,.004,0),Fe.stem.visible=!kr(on.n),nt.children[0].rotation.y=on.calyx.rotation.y;let dn=He.children[0];if(!dn.userData.unique){let Tn=dn.material;dn.material=Tn.clone(),dn.material.onBeforeCompile=Tn.onBeforeCompile,dn.userData.unique=!0}let Qt=on.surface.material.uniforms.tone.value;dn.material.color.setRGB(.8+.72*Qt.r,.81+.61*Qt.g,.74+7.1*Qt.b)}let ht=H-Be*gc,Ot=E(ht),Bn=ht<8.91?Xe(ht,0,.85):0,un=ht>=8.91,bs=ht-8.91;if(cc(He,Be,un?bs:2,i.art.fruit,un),Bn>0){let dn=He.position.clone(),Qt=He.quaternion.clone();if(le(He,"fruit",Ot),He.position.lerp(dn,1-Bn),He.quaternion.slerp(Qt,1-Bn),He.position.y+=.133*H_(Bn),He.position.y<.042){let Tn=ki(i.art.fruit,He.quaternion);Bn===1&&Ot<142?He.position.y=Tn:He.position.y=Math.max(Tn,He.position.y)}}de===Be&&(qe=He.localToWorld(an(0,.133,0)));let yt=an(0,.048,0).applyQuaternion(He.quaternion).add(He.position);$e.position.set(yt.x+.018,42e-5,yt.z+.006),He.visible=He.position.y>-.74,$e.visible=He.visible,$e.material.opacity=(1-Xe(He.position.y,.031,.136))*Xe(yt.x,-.408,-.312);let fn=Ot>=102;He.userData.closed.visible=!fn,He.userData.bore.visible=He.userData.split.visible=fn,Ot<=54?(nt.position.copy(He.localToWorld(an(0,.133,0))),nt.quaternion.copy(He.quaternion)):(le(nt,"cap",Math.min(59,Ot)),nt.position.y+=.008*Xe(Ot,54,58),Fe.pop(nt,(Ot-59)/30)),rn.position.set(nt.position.x,5e-4,nt.position.z),rn.material.opacity=1-Xe(nt.position.y,.018,.089),mt.visible=fn,ft.visible=fn,fn&&(le(mt,"plug",Math.min(117,Ot)),Fe.flick(mt,(Ot-117)/30),ft.position.set(mt.position.x+.008,4e-4,mt.position.z-.016),ft.material.opacity=1-Xe(mt.position.y,.009,.056))}b.visible=Ce>=Hr&&Ce<zo,fe.position.copy(b.position),fe.quaternion.identity(),ne.material.opacity=1,b.visible&&i.taste(Ce-Hr,de,fe,ne),K.visible=$.visible=G.visible=Te>0;let gt=.18*Te,st=Te>.01?.006*xe*jt(5.4*H)*jt(cn*Te):0;K.rotation.z=st,$.rotation.y=st,K.renderOrder=1,K.scale.y=gt,K.position.y=.011+gt*.5,$.position.y=.011+gt;for(let Be=0;Be<62;Be++){let Fe=(Be*.489+Pe*(.29+.12*Hi(Be)))%1;Me.position.set(.041*jt(Be*8)+.003*Hi(Pe*3+Be),.011+Fe*gt,.035*Hi(17*Be)),Me.scale.setScalar((.45+.9*jt(Be)**2)*jt(cn*Fe)),Me.updateMatrix(),G.setMatrixAt(Be,Me.matrix)}G.instanceMatrix.needsUpdate=!0;let Lt=Xe(Ve,2.03,2.29)-Xe(Ve,4.41,4.92);if(L.forEach((Be,Fe)=>{let He=(Ve*2.65+Fe*.5)%1;Be.visible=Lt>0,Be.position.y=.0117+gt,Be.scale.setScalar(.006+.036*He)}),N.visible=Lt>0,N.visible){for(let Be=0;Be<12;Be++){let Fe=.41+.28*jt(Be*39)**2,He=(H+Be*.317)%(Fe*.42),nt=Math.max(0,Fe*He-4.905*He*He);Me.position.set(He*.11*jt(Be*26),.011+gt+nt,He*.11*Hi(Be*26)),Me.scale.set(1,1+Fe*1.6,1).multiplyScalar(nt>0?Lt:0),Me.updateMatrix(),N.setMatrixAt(Be,Me.matrix)}N.instanceMatrix.needsUpdate=!0}let Dt=Xe(H,zo,zo+1.11)-Xe(U,-.9,-.02);Ae.visible=Dt>0,Ae.position.set(C+.34*(1-Dt),A+.086*(1-Xe(Dt,.65,1)),w),Ae.rotation.y=-.31*Dt;let xi=.83*Xe(U,.83,1.58)+.17*Xe(U,1.55,1.88);v.position.set(C+.29*(1-Xe(U,0,.69)),A-.0129+.012*(1-xi)+.083*(1-Xe(U,.5,.83)),w),v.rotation.y=-3*cn*xi,v.visible=U>=0,T.rotation.y=-.015*Xe(U,1.79,1.89)*(1-Xe(U,1.89,2.1));let $i=Ve<0,{tilt:hn,height:Ki,yaw:$n,angle:qt}=G_(Oe,Ve);ve.rotation.set(0,$n,-qt,"YXZ");let yn=an(.061,.1445,0).applyQuaternion(ve.quaternion),Ji=$i?an(.015,.157,.191):an(C-.038,A+.12,w);ve.position.set(.087,Ki,w).lerp(Ji.sub(yn),hn),j.material.opacity=1-Xe(ve.position.y,0,.085),pe.scale.y=Math.max(.001,.11*xe),pe.position.y=.005+pe.scale.y*.5,pe.visible=xe>.001;let On=pe.geometry.attributes.position,_i=-Math.tan(ve.rotation.z),Ms=Math.min(.134-.037*_i,pe.scale.y);for(let Be=0;Be<On.count;Be++){let Fe=On.getX(Be),He=On.getZ(Be),nt=Math.max(0,Ms+Fe*_i+hn*.0018*jt(11*H+He*48));On.setY(Be,Ie[Be]?nt/pe.scale.y-.5:-.5)}On.needsUpdate=!0,pe.geometry.computeVertexNormals();let $r=se>.001?k.set(se,fe.rotation.z):.0033;ie.visible=se>.001,Oe<0?me(qe,an(.087,pe.scale.y+.005,w),4.85,7.34,Ce,.00368):$i?me(ve.position.clone().add(yn),an(-.012,$r,.191),.86,2.09,Oe,.003):me(ve.position.clone().add(yn),an(C,A+.002,w),1.78,4.34,Ve,.0032),ue(an(C,A-.021,w),an(C,.011+gt,w),1.9,4.42,Ve,.0027);let ai=Xe(Ce,0,1.22)-Xe(Ce,3.72,4.87),yi=Xe(Ce,8.18,9.02)-Xe(Ce,9.87,10.32),R=1-Xe(Ce,0,1.21)+Xe(Ce,7.51,8.98)-.72*yi,X=Xe(et,89,111)-Xe(et,118,135),re=Xe(Ce,8.93,9.42)-Xe(Ce,9.55,10.32),ce=[pi(-.024,De,ai)-.158*yi-.182*re,pi(.176,.14,ai)+.032*X-.078*Xe(Ce,8.18,9.02),.055+.043*ai,1.13-.62*ai+.5*R,.27+.29*ai-.16*X],Y=Xe(Oe,2.1,2.95),Le=[-.01-.002*Y,.103-.046*Y,.151+.04*Y,.74-.26*Y,.56-.44*Y],ke=Xe(Ve,4.4,6.04),Ye=[C-.049*(1-ke),.207-.044*ke-.077*Xe(U,0,2),w,1.25-.32*ke-.154*Xe(U,0,2),.16+.028*Hi(Pe*.66)],Ze=[-.024,.176,.055,1.63,.27],tt=ce.map((Be,Fe)=>{let He=pi(Be,Le[Fe],Xe(Oe,-.48,.27)),nt=pi(He,Ye[Fe],Xe(Ve,-.37,.64));return de===2?nt:pi(nt,Ze[Fe],Xe(Ve,5.06,6.04))});J(...tt,Pe),U>=2.1-1e-6?ge(i.ending||0,Pe,_e,A):ge.reset()}}var Qd={destination:["M3 11l9-8 9 8v10h-7v-7h-4v7H3z","M2 10v4M5 6v12M8 8v8M16 8v8M19 6v12M22 10v4M8 12h8","M12 20Q2 19 2 9Q12 9 12 20Q22 19 22 9Q12 9 12 20ZM8 10L12 3L16 10"],less:["M4 12h16"],more:["M4 12h16M12 4v16"],method:["M12 22C3 20 5 7 8 7Q10 7 12 8Q16 6 18 8Q14 12 19 16Q17 21 15 21ZM12 6Q12 2 16 2Q16 5 12 6Z","M3 5H21V19H3ZM3 10H21M6 15H9"],plan:["M3 19h18M5 15l-1-9 5 5 3-8 3 8 5-5-1 9z","M12 21C3 20 4 13 7 9l5-6 5 6c4 5 3 11-5 12ZM9 16q1 2 3 2"],time:["M2 17h20M5 20h14M6 14a6 6 0 0112 0M2 11h1M5 5l2 2M12 2v3M19 5l-2 2M21 11h1","M17 12a5 5 0 11-10 0 5 5 0 0110 0M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1 1M18 18l1 1M5 19l1-1M18 6l1-1","M21 14A9 9 0 1110 3a8 8 0 0011 11Z"],yes:["M4 12h16M12 4v16"],no:["M12 21C3 20 4 13 7 9l5-6 5 6c4 5 3 11-5 12ZM9 16q1 2 3 2"]};function ep(i,e,t){let[n,s]=i.split(" \xB7 ");return e==="zone"?`<span class="legend">${n}</span><i class="glint"></i>`:`<span class="fob"><svg viewBox="0 0 24 24"><path d="${Qd[e][t]||Qd[e][0]}"/></svg></span><span class="legend">${n}${s?"<b>"+s+"</b>":""}</span><i class="glint"></i>`}function tp(i,e){let t=0,n=0,s=0,r=0,o=[],a=0,c=0,l=matchMedia("(prefers-reduced-motion: reduce)"),h=l.matches;l.addEventListener("change",()=>{h=l.matches,t=n=s=r=0,u()});function u(){o=[...i.querySelectorAll("button.tag")].map((m,_)=>({b:m,j:_,side:Math.sign(parseFloat(m.style.left)-50),depth:1+.19*(_%3)})),!c&&o.length&&(c=1,requestAnimationFrame(f))}function f(m){if(!o.length||!e.isConnected){c=0;return}if(m-a<30&&!h){requestAnimationFrame(f);return}a=m;let _=e.clientWidth,g=h?.35:m*.001;s+=(t-s)*.12,r+=(n-r)*.12;for(let{b:p,j:M,side:y,depth:x}of o){let C=p.matches(":hover,:focus-visible"),w=p.matches(":active"),A=Math.cos(g*1.18+2*M),T=Math.sin(g*1.25+M*2),S=(A*.003+s*.005)*_*x,v=(T*.009+r*.003)*_*x,P=C?0:-y*14+s*7+A*2,O=C?0:6-r*6+T*3,F=w?-9:C?22:4+7*x;p.style.transform=`translate(-50%,-50%) perspective(${_*1.7}px) translate3d(${S}px,${v}px,${F}px) rotateY(${P}deg) rotateX(${O}deg) rotateZ(${-y*2+A*.65}deg)`,p.style.setProperty("--spark",47+37*A+s*13+"%")}h?c=0:requestAnimationFrame(f)}new MutationObserver(u).observe(i,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["aria-pressed"]}),new ResizeObserver(u).observe(e),document.fonts.ready.then(u);function d(m){let _=e.getBoundingClientRect();t=((m.clientX-_.left)/_.width-.5)*2,n=((m.clientY-_.top)/_.height-.5)*2}e.addEventListener("pointermove",d),e.addEventListener("pointerdown",d),e.addEventListener("pointerleave",()=>t=n=0)}async function np(){let i=new URL("assets/rapier.mjs",document.baseURI),{default:e}=await import(i.href);return await e.init(),e}var wu=we(0,1,0);function q_(i,e=we(1,1,1),t=we()){let n=i.attributes.position,s=new Float32Array(n.count*3);for(let r=0;r<n.count;r++)s[3*r]=n.getX(r)*e.x+t.x,s[3*r+1]=n.getY(r)*e.y+t.y,s[3*r+2]=n.getZ(r)*e.z+t.z;return s}function ip(i,e){let t=new i.World({x:0,y:-9.81,z:0}),n=i.ColliderDesc,s=i.RigidBodyDesc;t.lengthUnit=.13,t.timestep=1/120,t.numSolverIterations=7,t.maxCcdSubsteps=5;let{tray:r,trough:o,cold:a,nuts:c,topping:l}=e.carrier,h=e.carrier.chunks.concat(l),{curve:u,groups:f,members:d}=e.tree,m=e.serviceProps,_=[],g={},p=[],M=we(0,-25,0),y=(k,ie,pe)=>n.convexHull(q_(k,ie,pe));function x(k,ie,pe,Ie=.54,j=.08){return g[k]=(g[k]||0)+1,t.createCollider(pe.setFriction(Ie).setRestitution(j),ie)}function C(k,ie,pe=null){let Ie=t.createRigidBody(s.kinematicPositionBased().setCcdEnabled(!0));Ie.setEnabled(!1);let j={body:Ie,node:k,mode:ie,locate:pe,p:we(),q:new ct,active:!1};return _.push(j),Ie}function w(k,ie,pe,Ie,j){let ne=Ie.clone().sub(pe);if(ne.length()<1e-4)return;let I=pe.clone().lerp(Ie,.5);x(k,ie,n.capsule(ne.length()*.5,j).setTranslation(...I.toArray()).setRotation(new ct().setFromUnitVectors(wu,ne.normalize())))}let A=C(e.roots.orchard.root,"orchard");for(let k=0;k<16;k++){let ie=u.getPointAt(k/16),pe=u.getPointAt((k+1)/16);w("trunk",A,ie,pe,.089),k>10&&w("sheath",A,ie,pe,.104)}for(let{stalk:k,branch:ie,segments:pe,spikes:Ie,top:j,base:ne}of f){let I=C(k,"orchard");w("rachis",I,we(j.x,0,j.z),ne.clone().sub(we(0,j.y,0)),.015);let Ue=C(ie,"orchard");for(let ae of Ie)for(let B=1;B<ae.length;B+=5)w("spike",Ue,ae[B-1],ae[Math.min(B+4,ae.length-1)],B===1?.0038:.0019);for(let ae of pe)for(let B=1;B<ae.length;B+=2)w("branch",Ue,ae[B-1],ae[Math.min(B+1,ae.length-1)],.007)}for(let k of d){let ie=C(k.pivot,"orchard"),pe=we(1,1,1).multiplyScalar(k.size);x("husk",ie,y(k.surface.geometry,pe)),x("calyx",ie,y(k.calyx.geometry,k.calyx.scale.clone().multiplyScalar(k.size),k.calyx.position.clone().multiplyScalar(k.size))),w("pedicel",ie,we(0,.067*k.size,0),k.local.clone().multiplyScalar(k.size),.003),x("pedicel",C(k.tie,"orchard"),n.cylinder(k.length*.5,.0035))}let T=C(e.pruner,"orchard");for(let k of e.pruner.children)k.isMesh&&k.geometry.type!=="BufferGeometry"&&x("pruner",T,y(k.geometry.clone().applyQuaternion(k.quaternion),k.scale,k.position));for(let k of o.children.filter(ie=>ie.isMesh&&ie.geometry.isBufferGeometry&&ie.geometry.type==="BoxGeometry"))x("basin",C(k,"orchard"),y(k.geometry),.6,.1);x("cushion",C(r,"orchard"),n.cuboid(.16,.04,.185).setTranslation(0,-.022,0),.71,.05);let S=C(m.top,"bench unfold");x("table",S,n.cuboid(.407,.0185,.314),.56,.1);for(let[k,ie,pe]of[["jar","ball_jar",m.jar],["pitcher","pitcher",m.pitcher],["cup","tasting_cup",m.cup],["opener","furador_de_coco",m.tool]]){let Ie=C(pe,"bench unfold");e.props[ie].traverse(j=>{if(!j.isMesh||k==="jar"&&j.name!=="jar_glass")return;let ne=k==="jar"?we(1.39,1.39,1.39):e.props[ie].scale;x(k,Ie,y(j.geometry.clone().applyQuaternion(j.quaternion),ne,j.position),.46,.065)})}let v=C(m.lid,"bench");x("lid",v,n.cylinder(.00145,.0564).setTranslation(0,.01435,0));for(let k=0;k<32;k++){let ie=k*Math.PI/16;x("lid",v,n.cuboid(.0057,.00645,94e-5).setRotation(new ct().setFromAxisAngle(wu,ie)).setTranslation(.05924*be(ie),.00645,.05924*Math.cos(ie)))}x("sieve",C(m.sieve,"bench"),n.cylinder(.002,.068).setTranslation(0,.002,0));for(let{g:k,cap:ie,plug:pe}of m.nuts)x("husk",C(k,"bench"),y(e.art.fruit)),x("calyx",C(ie,"bench"),y(e.art.rosette)),x("plug",C(pe,"bench"),n.cylinder(.023,.0094).setTranslation(0,.023,0));let P=C(m.landing,"bench");x("destination",P,n.cuboid(.73,.014,.35).setTranslation(0,-.014,-.14));for(let k of c){let ie=C(k,"drive arrival unfold");x("husk",ie,y(e.art.fruit,void 0,we(0,-.066,0))),x("calyx",ie,y(e.art.rosette,void 0,we(0,.067,0)));let pe=C(k,"orchard drive arrival unfold",(Ie,j)=>{a.worldToLocal(Ie),Ie.add(M),j.premultiply(a.getWorldQuaternion(new ct).invert())});x("ice contact",pe,y(e.art.fruit,void 0,we(0,-.066,0))),x("ice crown",pe,y(e.art.rosette,void 0,we(0,.067,0)))}let O=t.createRigidBody(s.fixed().setTranslation(...M.toArray()));for(let k=-.21;k<.22;k+=.03)for(let ie=-.16;ie<.17;ie+=.032)Math.min(...Fn.map(([Ie,j])=>Math.hypot(k-Ie,ie-j)))>.082&&x("pack",O,n.cuboid(.015,.032,.016).setTranslation(k,.001,ie));x("ice bed",O,n.cuboid(.226,.04,.175).setTranslation(0,-.07,0));for(let k of[-1,1])x("bin",O,n.cuboid(.007,.12,.185).setTranslation(k*.233,-.035,0)),x("bin",O,n.cuboid(.237,.12,.007).setTranslation(0,-.035,k*.182));let F=new Mt,Z=new Qe;for(let k=0;k<h.length;k+=3){let ie=h[k];for(let pe=0;pe<ie.count;pe++){ie.getMatrixAt(pe,Z),Z.decompose(F.position,F.quaternion,F.scale);let Ie=F.scale.clone().multiplyScalar(.88),j=t.createRigidBody(s.dynamic().setTranslation(...F.position.add(M).toArray()).setRotation(F.quaternion).setAngularDamping(3).setLinearDamping(2).setCcdEnabled(!0));x("ice",j,y(ie.geometry,Ie).setDensity(917),.32,.16);let ne=k===h.length-3;ne&&j.setEnabled(!1),p.push({b:j,scale:Ie,i:k,j:pe,extra:ne,initial:F.position.clone()})}}let q=k=>_.find(ie=>ie.node===k).body.collider(0).shape,K=[m.cup,m.pitcher,m.jar].map(k=>({node:k,shell:q(k)})),$=q(m.tool),G=we(),he=null;function Me(k){let ie=m.tool;for(let{node:pe,shell:Ie}of K){if(pe.position.distanceTo(ie.position)>.35)continue;if(!k&&he&&ie.position.distanceToSquared(he)<.04){let ne=ie.position.clone().sub(he);if(ne.lengthSq()>1e-8){let I=$.castShape(he,ie.quaternion,ne,Ie,pe.position,pe.quaternion,G,3e-4,1,!1);I&&I.time_of_impact>0&&ie.position.copy(he).addScaledVector(ne,I.time_of_impact)}}let j=$.contactShape(ie.position,ie.quaternion,Ie,pe.position,pe.quaternion,3e-4);j&&j.distance<0&&ie.position.addScaledVector(j.normal1,j.distance-3e-4)}he=ie.position.clone()}let W=m.nuts.map(({g:k,cap:ie})=>({g:k,cap:ie,hull:q(k),petal:q(ie)}));function _e(){for(let{g:k,cap:ie,hull:pe,petal:Ie}of W){if(k.position.distanceTo(ie.position)>.176)continue;let j=wu.clone().applyQuaternion(k.quaternion);if(!(j.dot(ie.position.clone().sub(k.position))<.099))for(let ne=0;ne<4;ne++){let I=pe.contactShape(k.position,k.quaternion,Ie,ie.position,ie.quaternion,12e-5);if(!I||I.distance>=8e-5)break;ie.position.addScaledVector(j,(12e-5-I.distance)/Math.max(.4,j.dot(I.normal1)))}}}let Ae=t.timestep,z=0,oe="",ve=0;function fe(k,ie,pe){let Ie=k!==oe||ie<ve||Math.abs(ie-ve)>.45;k==="bench"&&(_e(),Me(Ie)),oe=k,ve=ie;let ne=k==="arrival"||k==="drive"||k==="unfold"||k==="orchard"&&ie>8.6;if(!ne&&k!=="orchard"&&k!=="bench")return;for(let ae of _){let{node:B,body:te,p:Se,q:le,locate:E}=ae,b=ae.mode.includes(k)&&(B.visible||E&&k==="orchard")&&(!E||ne);b!==ae.active&&te.setEnabled(b),b&&(B.getWorldPosition(Se),B.getWorldQuaternion(le),E&&E(Se,le),(Ie||!ae.active)&&(te.setTranslation(Se,!0),te.setRotation(le,!0))),ae.active=b}let I=ne&&a.userData.iceAge>.16;if(I!==l[0].visible){for(let ae of l)ae.visible=I;for(let{extra:ae,b:B,initial:te}of p)ae&&(B.setEnabled(I),I&&(B.setTranslation(te,!0),B.setLinvel(we(0,-.38,0),!0),B.setAngvel(we(0,0,0),!0)))}z+=Math.min(.083,Math.max(0,pe));let Ue=Math.max(Ie?1:0,Math.floor(z/Ae));z=Math.max(0,z-Ue*Ae);for(let ae=0;ae<Ue;ae++){for(let{body:B,p:te,q:Se,active:le}of _)if(le){let E=1/(Ue-ae),b=B.translation(),V=B.rotation();B.setNextKinematicTranslation(we(b.x,b.y,b.z).lerp(te,E)),B.setNextKinematicRotation(new ct(V.x,V.y,V.z,V.w).slerp(Se,E))}if(ne){let B=ie-(Ue-ae)*Ae,te=k==="drive"?.48:k==="arrival"?.11+.72*(1-Re(B,2.2,3.4)):.12;for(let Se=0;Se<p.length;Se++){let le=p[Se].b;if(le.isEnabled()&&te>0&&(ae+Se)%4===0){let E=105*B+Se*2.4,b=te*le.mass();le.applyImpulse(we(.023*be(E),.058*Math.max(0,be(E*1.71)),.024*be(E*.67)).multiplyScalar(b),!0)}}}t.step()}if(ne){for(let{b:ae,i:B,j:te,scale:Se}of p){F.position.copy(ae.translation()).sub(M),F.quaternion.copy(ae.rotation()),F.scale.copy(Se),F.updateMatrix();for(let le=0;le<3;le++)h[B+le].setMatrixAt(te,F.matrix)}for(let ae of h)ae.instanceMatrix.needsUpdate=!0}}return{step:fe,counts:g,world:t,paths:_}}function sp(i,{box:e,mat:t}){let n=t(13086075,0,.93);n.onBeforeCompile=M=>{M.vertexShader=`varying vec3 flax;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
flax=position;`),M.fragmentShader=`varying vec3 flax;
`+M.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
    vec2 thread=flax.xz*5350.;
    vec2 weave=sin(thread+.25*sin(thread.yx));
    diffuseColor.rgb*=.98+.05*weave.x+.052*weave.y+.03*sin(490.*flax.z);
  `)},e(i,.339,.049,.374,.011,n,0,ou+.0245,0);let s=45,r=new bn(.341,.375,s,s);r.rotateX(-Je/2);let o=r.attributes.position,a=[],c=[];for(let M=0;M<o.count;M++){let y=o.getX(M),x=o.getZ(M),C=Math.max(Math.abs(y/.1705),Math.abs(x/.1875));a.push(Vs-.038*C**12-.002*be(137*y+17*x)*Ke(102*x)*C**2)}let l=Ct(i,r,n);l.receiveShadow=!0;let h=[];for(let M=0;M<64;M++){let y=M*Je/32,x=C=>Math.sign(C)*Math.abs(C)**.22;h.push(we(.169*x(Ke(y)),Vs-.028,.186*x(be(y))))}let u=new Di(h,!0);Ct(i,new Ir(u,112,.0031,6,!0),t(12095316));let f=Array(9).fill(0),d=!0,m=Fn,_=null,g=new It(new Float32Array(o.count*3).fill(1),3);n.vertexColors=!0,r.setAttribute("color",g);let p=i.children.find(M=>M.material===n&&M!==l);return p.material=t(13086075,0,.93),{configure(M){m=M},resize(M){if(_===M)return;_=M;let y=_?1.28:1,x=_?1.55:1;c.length=0;for(let C=0;C<o.count;C++){let w=o.getX(C)*y,A=o.getZ(C)*x;c.push(m.slice(0,_?9:3).map(([T,S])=>Math.exp(-((w-T)**2+(A-S)**2)/.0028)))}d=!0},press(M,y){let x=Math.min(.028,Math.max(0,ks-y));Math.abs(f[M]-x)>1e-5&&(d=!0),f[M]=x},update(){if(d){for(let M=0;M<o.count;M++){let y=c[M],x=0;for(let w=0;w<y.length;w++)x=Math.max(x,y[w]*f[w]);o.setY(M,a[M]-x);let C=Math.max(.12,1-x*78);g.setXYZ(M,C,C,C)}g.needsUpdate=o.needsUpdate=!0,r.computeVertexNormals(),d=!1}}}}function rp(i){if(!i.extensions.has("EXT_color_buffer_float"))return null;let t=new ti(1,1,{type:zs,depthTexture:new Ar(1,1,Li)}),n=new Ne,s={film:{value:t.texture},depthMap:{value:t.depthTexture},planes:{value:new Ne},focus:{value:1},aperture:{value:0},size:{value:n},time:{value:0}},r=new at(new bn(2,2),new Vt({uniforms:s,depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 coord;
    void main(){coord=uv; gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
    varying vec2 coord;
    uniform sampler2D film,depthMap;
    uniform vec2 planes,size;
    uniform float focus,aperture,time;
    float depthAt(vec2 p){
      return planes.x*planes.y/mix(planes.y,planes.x,texture2D(depthMap,p).x);
    }
    void main(){
      float z=depthAt(coord);
      float blur=clamp(abs(1.-focus/z)*aperture,0.,.021);
      vec3 col=texture2D(film,coord).rgb;
      if(blur*size.y>.55){
        float weight=1.;
        vec2 turn=vec2(1.,0.);
        for(int j=0;j<18;j++){
          turn=mat2(-.73737,.67549,-.67549,-.73737)*turn;
          vec2 uv=coord+turn*blur*sqrt((float(j)+.5)/18.)*vec2(size.y/size.x,1.);
          float sampleDepth=depthAt(uv);
          float w=smoothstep(.86*z,z,sampleDepth)+.02;
          vec3 sampleColor=texture2D(film,uv).rgb;
          w*=1.+min(1.6,dot(sampleColor,vec3(.19,.62,.19))*.45);
          col+=sampleColor*w;
          weight+=w;
        }
        col/=weight;
      }
      vec2 p=coord-.5;
      float grain=fract(52.982*fract(dot(gl_FragCoord.xy+floor(time*15.),vec2(.06711,.005837))))-.5;
      col*=vec3(1.05,.995,.955)*(1.04-.49*dot(p,p));
      gl_FragColor=vec4(col,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      gl_FragColor.rgb+=grain*.025;
    }`}));r.frustumCulled=!1;let o=new Sr;return function(c){i.getDrawingBufferSize(n),t.setSize(n.x,n.y),s.planes.value.set(c.cam.near,c.cam.far),s.focus.value=c.distance,s.aperture.value=c.aperture,s.time.value=c.weather.clock.value,i.setRenderTarget(t),i.render(c.scene,c.cam),i.setRenderTarget(null),i.render(r,o)}}function Tu(i,e,t,n){let s=At(i,e,-.89,t),r=Cn(s);r.block(n,0,.35,0,1.67,.48,3.9),r.block(2441286,0,.81,-.21,1.48,.55,2.25),r.block(n,0,1.1,-.21,1.51,.084,2.26);for(let o of[-1,1]){r.shine(16740953,o*.57,.42,1.96,.42,.12,.036),r.shine(16772012,o*.57,.42,-1.96,.42,.12,.036);for(let a of[-1,1])r.cylinder(1384227,o*.769,.275,a*1.16,.27,.19,.27,0,0,Je/2)}return r.finish(),s}function op(i,e){let{box:t,metal:n,wood:s,rod:r,steel:o}=e,{cold:a,fruitGroup:c,chill:l,lay:h}=i.carrier,u=i.roots.drive.root,f=i.truck=At(u),d=i.roots.orchard.root,m=At(u,44,In.ground+.9,Fr);m.rotation.y=-Je/2;let _=At(m),g=Cn(d),p=[],M=[],y=[],x=new We(10056010),C=new We(6052177);for(let L=0;L<=138;L++){let N=iu(L*.235),J=Re(L,37,122);for(let ye of[-1,1]){let ee=ye*(1.61+1.6*J);p.push(N.x+ee*Ke(N.yaw),In.ground+.0015,N.z-ee*be(N.yaw)),M.push(...x.clone().lerp(C,Re(L,65,105)).multiplyScalar(1+.019*be(L*57+ye)).toArray()),L>24&&g.block(L<89?13084795:16309669,N.x+ee*Ke(N.yaw),In.ground+.003,N.z-ee*be(N.yaw),.074,.01,.43,N.yaw)}}for(let L=0;L<276;L+=2)y.push(L,L+1,L+2,L+1,L+3,L+2);let w=new _t;w.setAttribute("position",new it(p,3)),w.setAttribute("color",new it(M,3)),w.setIndex(y),w.computeVertexNormals(),Ct(d,w,new Wn({vertexColors:!0,side:xt})).receiveShadow=!0;for(let L of[-1,1])for(let N=0;N<11;N++){let J=6.2+N*2.18,ye=Fr+L*3.61;g.block(8741441,J,.14,ye,.11,1.06,.11);for(let ee of[.05,.45])g.block(10648916,J+1.09,ee,ye,2.19,.092,.06)}g.finish();let A=Rn(8113),T=Cn(_),S=[],v=66;T.block(5132620,0,-.975,-54,22,.15,150);for(let L=-2;L<23;L++){let N=-L*6;T.block(16772285,1.82,-.895,N,.093,.011,3.3),T.block(16304262,-1.8,-.891,N,.095,.016,6.04);for(let J of[-1,1]){let ye=(L+11)%11,ee=6+21*(.5+.5*be(ye*641.1+J*3)),ge=[11761749,16177324,12234160,12175810,13214320][(ye+1+J)%5];if(T.block(13874832,J*(J<0?10.7:7.3),-.84,N,4.2,.29,6.01),J<0){T.block(5662567,-8.57,-.56,N,.32,.35,6.1),T.block(12306106,-8.57,-.034,N,.064,.091,6.1);for(let H=-2;H<=2;H++)T.block(6647651,-8.57,-.26,N+H*1.2,.042,.56,.059);ye%2===0&&(T.cylinder(4281170,-9.43,1.44,N,.05,4.29,.05),T.shine(16772553,-9.43,3.61,N,.19,.32,.19)),ye%3!==1&&S.push([-9.41,-.7,N,3.33+1.15*Ke(ye*3.71),1.12,ye]);continue}T.block(ge,J*12,ee/2-.71,N,6.2,ee,5.98),T.block(3367011,J*8.84,ee/2-.7,N,.18,ee*.89,5.18);for(let H=1;H<ee/2;H++){for(let Ee of[-1,0,1])T.block(1786955,J*8.71,2*H-.008,N+1.76*Ee,.086,1.37,1.63),T.block(7574680,J*8.64,2*H-.14,N+1.76*Ee,.06,1.02,.68);T.block(3494229,J*8.29,2*H-.282,N,.057,.67,5.64),T.block(15456442,J*8.29,2*H+.066,N,.061,.044,5.77),T.block(15586478,J*8.77,2*H-.7,N,.87,.18,6.02),T.block(6371618,J*8.85,2*H-.96,N,.43,.08,5.4)}T.block(14066792,J*8.39,2.1,N,1.3,.17,5.99),T.block(7813666,J*8.66,.65,N+.37,.81,2.76,.28);for(let H=-2;H<=2;H++)T.block(1588547,J*8.51,1,N+H*1.05,.06,2.28,.97),T.block(15387555,J*8.46,1,N+.52+H*1.05,.09,2.31,.078),H%2===0&&T.shine(16767647,J*8.444,1.79,N+H*1.05,.03,.026,.63);T.block(5599543,J*6.52,-.25,N,1.1,.92,5.8);for(let H=0;H<6;H++)T.ball(4350779,J*6.62,.16,N+H-2.5,.64,.45,.7);S.push([J*5.97,-.69,N,4.4+1.54*be(ye*8+J),1.29,ye+J]),ye%2===0&&(T.cylinder(3355945,J*5.39,1.33,N+2,.052,4.15,.052),T.shine(16768416,J*5.39,3.55,N+2,.26,.41,.26))}}T.finish(),Vr(_,S);let P=At(m),O=Cn(P);for(let L=0;L<115;L++)O.shine(L%4?10274760:16767890,-12-A()*30,-.981,-50+A()*68,.14+A(),.005,.058);for(let L of[-32,-18,-12])O.block(16248794,-25,-.53,L,2.4,.84,5.42),O.block(16248794,-25,.16,L,1.87,.59,2.86),O.block(3232845,-25,.28,L,1.89,.21,2.5),O.cylinder(14337691,-25,2.21,L,.038,5.4,.038);for(let L=0;L<49;L++){let N=5+A()**2*31,J=A()*122-61,ye=-65-A()*28;O.block(L%2?7573647:10986648,J,N*.5-.91,ye,5,N,5);for(let ee=2;ee<N;ee+=1.75)O.block(4413796,J,ee-1,ye+2.51,4.4,.97,.07)}let F=zt(2592157,.24,.23);t(P,88,.11,160,.001,F,-53,-1.056,-26);for(let L=0;L<26;L++){if(L%4===0)continue;let N=4+A()**1.65*26,J=-32-A()*22,ye=23-4.2*L,ee=[12701898,8431530,10268583,11971747][L%4];O.block(ee,J,N*.5-.86,ye,5,N,5.2);for(let ge=1;ge<N;ge+=1.42)O.block(5404028,J+2.51,ge-.71,ye,.082,.96,4.95),O.block(5404028,J,ge-.71,ye+2.61,4.68,.99,.083),O.block(15656663,J,ge-.244,ye,5.51,.16,5.58)}O.finish();let Z=[Tu(m,2.7,-27,13158067),Tu(m,3.5,-8,7680036),Tu(m,3.65,-36,15647895)],q=At(f,0,-.136*(1-.86),0);q.scale.set(.9,.86,.88),t(q,1.32,.046,1.61,.008,s,0,-.159,0);for(let L of[-1,1])t(q,.081,.225,1.63,.009,n,L*.63,-.054,0),r(q,[L*.63,.062,-.81],[L*.63,.062,.81],.021,o);t(q,1.3,.206,.046,.007,n,0,-.056,-.81);let K=Cn(q);K.block(2376250,0,-.348,0,1.42,.34,1.75),K.block(13874314,0,-.441,.89,1.56,.088,.138);for(let L of[-1,1])K.shine(16742191,L*.56,-.28,.88,.214,.081,.024);K.finish();let $=-.03,G=e.shadow(f,1.19,-di+.009);G.scale.set(1.04,1.99,1),G.position.z=-.54;let he=e.shadow(f,.342,-.1355);he.position.z=.48,he.scale.set(1.06,1.27,1);let Me=At(f,0,0,.48);Me.add(a),a.position.set(0,0,0),a.visible=!0;for(let L of[-1,1]){t(q,.07,.024,1.48,.005,n,.416*L,-.124,0);for(let N=0;N<9;N++)t(q,.015,.004,.076,.002,o,.416*L,-.11,-.64+N*.16);t(q,.112,.036,.115,.008,n,.556*L,-.123,.635)}t(q,1.257,.2,.039,.008,zt(2311225,.41,.5),0,-.104,.818),t(q,.187,.052,.016,.006,o,0,-.105,.844);let W=zt(2444609,.41,.36);t(q,1.398,.492,1.48,.054,W,0,-.213,-1.58),t(q,1.435,.089,1.303,.042,W,0,.581,-1.49);let _e=Cn(q);_e.block(1522752,0,.287,-1.469,1.31,.536,1.175),_e.block(4351073,0,.307,-.871,1.156,.411,.019);for(let L of[-1,1])_e.block(3232583,L*.644,.28,-.876,.105,.577,.081),_e.block(1515038,L*.697,.084,-1.56,.229,.109,.078);_e.finish();let Ae=[],z=zt(1645339,.83),oe=zt(2639948,.24,.23);for(let L of[-1,1]){t(q,.046,.455,.988,.022,oe,.65*L,.284,-1.485),t(q,.045,.544,.068,.013,n,.667*L,.283,-1.86),t(q,.024,.404,.835,.012,zt(2838849,.35,.34),.703*L,-.17,-1.374),t(q,.056,.514,.076,.008,n,.655*L,.28,-2.047),t(q,.03,.056,.134,.008,zt(16559945),.707*L,-.073,-2.186),t(q,.186,.07,.81,.019,n,.622*L,-.47,-1.135);let N=e.shadow(f,.265,-di+.011);N.scale.set(.49,1.32,1),N.position.set(.577*L,-di+.011,.466);let J=N.clone();J.position.z=-1.637,f.add(J),t(q,.034,.061,.174,.01,o,.712*L,-.026,-1.14),t(q,.14,.193,.08,.023,n,.753*L,.17,-1.66),t(q,.198,.12,.041,.017,zt(16769696),.47*L,-.236,-2.326);for(let ye of[.53,-1.86]){let ee=At(q,L*.641,-.59,ye),ge=At(ee),H=Ct(ge,new Ht(.31,.31,.17,36),z);H.rotation.z=Je/2,r(ge,[L*.084,0,0],[L*.099,0,0],.177,o),r(ge,[L*.1,0,0],[L*.108,0,0],.084,n);for(let Ee=0;Ee<6;Ee++){let de=Ee*Je/3;r(ge,[L*.098,.125*be(de),.125*Ke(de)],[L*.103,.125*be(de),.125*Ke(de)],.016,z)}Ae.push({swivel:ee,hub:ge,front:ye<0})}}t(q,1.49,.1,.11,.024,n,0,-.474,-2.335),t(q,1.32,.489,.052,.018,oe,0,.284,-2.065),t(q,1.183,.42,.033,.012,oe,0,.294,-.855),t(q,.591,.138,.02,.007,n,0,-.292,.883),t(q,.34,.104,.021,.007,zt(15784874),0,-.298,.894),t(q,.928,.172,.027,.01,z,0,-.248,-2.333);for(let L=0;L<3;L++)t(q,.879,.009,.017,.003,n,0,-.196-.042*L,-2.35);for(let L of[-1,1]){t(q,.026,.072,1.437,.01,W,L*.672,-.147,-.037);for(let N of[-.65,.03,.673])t(q,.033,.189,.048,.007,o,L*.672,-.064,N)}let ve=[];function fe(L){for(;ve.length<L;){let N=a.clone(!0);f.add(N),N.position.set(ve.length===0?-.27:.27,0,-.03);let J=At(N);ve.push({bin:N,load:J})}ve.forEach(({bin:N},J)=>{N.visible=J<L})}i.parkTruck=(L,N,J,ye)=>{fe((i.lot?.extra||0)/3),f.parent!==L&&L.add(f),f.position.set(N,J,ye),f.rotation.set(0,0,0),a.parent!==Me&&Me.add(a),a.position.set(0,0,0)};let k=[];i.unloadTruck=()=>{for(let{member:L,node:N,id:J}of k)d.add(L.pivot),J<3?N.children[0].visible=!0:N.removeFromParent();k=[],i.loadReady=!1};function ie(){k.length||(i.loadReady||i.orchard(Do+Vi),f.updateWorldMatrix(!0,!0),Me.add(c),c.position.set(0,0,0),k=i.loadManifest.map(({id:L,member:N})=>{let J=L<3?i.crop[L]:At(ve[L<6?0:1].load);return L>=3?(J.position.copy(J.parent.worldToLocal(N.pivot.getWorldPosition(we()))),J.quaternion.copy(N.pivot.quaternion)):(J.visible=!0,J.children[0].visible=!1),L<3&&(J.position.copy(Me.worldToLocal(N.pivot.getWorldPosition(we()))),J.quaternion.copy(N.pivot.quaternion)),J.add(N.pivot),N.pivot.position.set(0,0,0),N.pivot.quaternion.identity(),{id:L,node:J,member:N,rest:J.position.clone(),rotation:J.quaternion.clone()}}),i.rideCargo=k)}function pe(L=0,N=0,J=1){ie(),c.parent!==Me&&Me.add(c),h(),c.position.set(0,0,0),l(2),i.carrier.nuts.forEach((ye,ee)=>{let ge=L*(51+4*ee)+2.4*ee;if(ye.position.x+=N*.00146*be(ge),ye.position.z+=N*.0011*Ke(.73*ge),ye.rotateX(.025*N*be(ge+.4)),ye.rotateZ(.017*N*Ke(ge*.91)),J<1){let H=k.find(Ee=>Ee.id===ee);ye.position.lerp(H.rest,1-J),ye.quaternion.slerp(H.rotation,1-J)}});for(let{member:ye}of k){let ee=ye.surface.material.uniforms.nearFruit.value;for(let H of ee)H.w=0;let ge=0;for(let H of k)if(H.member!==ye&&ge<ee.length){let Ee=H.node.getWorldPosition(we());ee[ge++].set(Ee.x,Ee.y,Ee.z,.062*H.member.size)}}}let Ie=()=>i.carrier.nuts.map(L=>L.getWorldPosition(we()));function j(L,N=0){ie();let J=su(L,N),ye=L+N,ee=i.weather.clock.value,ge=Re(L,1.2,6.7),H=Re(N,.24,qn),Ee=Re(N,3.7,qn);d.visible=J.x<109,u.visible=!0;let de=Math.max(0,J.x-44);_.position.z=-v*Math.floor(de/v),P.position.z=-de,Z.forEach((qe,et)=>qe.position.z=-de+(et===0?-59+ye*12%75:-13-et*12+5*be(.51*ye+et))),i.parkTruck(u,J.x,In.ground+di,J.z),f.rotation.y=J.yaw;for(let{hub:qe,swivel:et,front:gt}of Ae)qe.rotation.x=-J.distance/(.31*.86),et.rotation.y=gt?-.56*be(Je*Re(J.distance,.26,8.1)):0;let Ce=Re(L,.03,.88)*(1-Ee);pe(ee,(.24+.44*Re(L,.22,2.3))*(1-Ee),Re(L,0,.4));let Oe=Re(L,.24,2.37)-Re(L,4.02,6.79),Ve=Re(N,2.62,qn),U=J.yaw+Tt(i.loadYaw??.665,1.073,ge)+(.18+.3*be(Je*Re(L,1.8,4.65)))*Oe+ge*(1-H)*(.041*be(ee*.77)+.047*be(ye*.43))-3.35*Re(N,qn-3.4,qn+1.36),Te=Tt(.44,.151,ge)+.104*Ve-.135*Oe*(1-ge);i.cam.fov=36+13*ge*(1-Ve)+(41-10*ge)*Oe,i.cam.updateProjectionMatrix();let se=Ie(),xe=se.reduce((qe,et)=>qe.add(et),we()).divideScalar(3);if(L<2.54)for(let{id:qe,node:et}of k)qe>=3&&se.push(et.getWorldPosition(we()).lerp(xe,Re(L,.3,2.54)));let Pe=we(-be(J.yaw),0,-Ke(J.yaw));for(let qe of se)qe.addScaledVector(Pe,.89*Oe);let De=Ce*(.0026*be(ye*17)+.0012*be(ye*37));Uo(i,se,U,Te,.454+.038*ge+3.6*Oe+.047*Ve,De),i.cam.rotateZ(Ce*(.0077*be(ye*2.57)+.031*Oe+.015*be(.76*ee))),i.aperture=Tt(.006,.00135,ge)+.00145*Ve,i.scene.fog.density=Tt(.018,.0071,ge)+.0199*Ve}i.drive=L=>j(L);let ne=i.roots.arrival.root,I=Cn(ne);I.block(10652523,0,-.238,-1,24,.42,8.3);for(let L=-12;L<=12;L++)I.block(7693911,L,-.025,-1,.009,.012,8.3),L>=-5&&L<=3&&I.block(7693911,0,-.025,L,24,.012,.009);let Ue=zt(2112573,.23,.49),ae=zt(13802343,.27,.52),B=zt(15655118),te=[14793610,9549238,13005136,12361860,5718330],Se=At(ne,0,0,-4.4);for(let L of[-1,1]){t(Se,9,12,4,.019,B,L*6.4,5.95,-1.81),t(Se,1.94,3.94,.12,.012,Ue,L*.98,1.97,0),r(Se,[.13*L,1,.151],[.13*L,2.05,.151],.02,ae);for(let N=0;N<6;N++)t(Se,.028,3.85,.045,.004,ae,L*(.02+.38*N),1.91,.083);for(let N=0;N<3;N++){let J=L*(2.16+N*2.5);I.cylinder(10778441,J,2,-3.31,.278,4,.278),I.cylinder(16305801,J,.19,-3.31,.34,.4,.34);for(let ye=0;ye<16;ye++){let ee=2*Je*ye/16;I.cylinder(15581575,J+.282*Ke(ee),2,-3.31+.282*be(ee),.021,4,.021)}I.shine(16768929,J+.43*L,1.8,-4.13,.089,1.3,.072)}for(let N=0;N<6;N++)I.block(4612198,L*4.89,4.9+N*1.63,-4.14,5.7,1.33,.112);for(let N=0;N<9;N++)I.block(15913638,L*(2.3+.74*N),7.62,-4.08,.069,7.3,.158);for(let[N,J]of[[1.48,-3.08],[3,-2.6],[4.1,-2.34]]){I.cylinder(12288336,N*L,.33,J,.311,.7,.311);for(let ye=0;ye<28;ye++){let ee=2.4*ye;I.ball(ye%3?3229479:6979635,N*L+.201*Ke(ee),.91+A()*.28,J+.201*be(ee),.114,.37+A()*.36,.053,ee,0,-.77*A())}}}t(Se,5.6,.32,2.8,.033,ae,0,3.86,.77),t(Se,4.1,9,2,.03,B,0,8.34,-.89),I.shine(16765834,0,3.684,-2.56,5.24,.022,.073);for(let L=0;L<9;L++)I.shine(16771776,L*.59-2.36,3.674,-3.52,.12,.036,.12);for(let L=0;L<5;L++)I.block(16307614,0,4.65+L*.35,-4.17,3.7,.037,.18);I.block(6905680,0,-.045,6.3,68,.058,6.6);for(let L of[3.14,9.52])I.block(14402721,0,.012,L,62,.104,.18);for(let L=-7;L<=7;L++){let N=3.6*L,J=12.4+.56*Ke(2.2*L);I.block(4609367,N,5.02,J,3.62,10.1,1.7);for(let ye=0;ye<4;ye++)I.block(14862755,N,2.85*ye+.11,J-.9,3.66,.22,1.14),I.block(11568480,N-1.63,2.85*ye+1.47,J-.95,.19,2.82,.57),I.block(8558741,N,2.85*ye+1.55,J-.89,3,2.56,.03),I.block(5464413,N,2.85*ye+1.55,J-.94,.045,2.6,.06);I.block(11437665,N,.22,10.27,3.52,.5,1.18);for(let ye=0;ye<12;ye++)I.ball(ye%3?4940597:8623432,N+(ye-5.5)*.29,.61+A()*.27,10.25+A()*.17,.4,.49,.45,0,0,A())}I.finish();for(let L of[-1,1])for(let[N,J,ye]of[[1.48,-3.08,.52],[3,-2.6,.54],[4.1,-2.34,.58],[2.16,-3.31,.74]])e.shadow(ne,ye,-.028).position.set(N*L,-.028,J);Vr(ne,[[-3.42,0,-2.61,4.37,1.1,1],[3.51,0,-2.64,5,1.1,2],[6.1,0,-2,6,1.5,1],[-7.2,0,-2.53,4.4,1.1,1],[-3.9,0,3.41,5.4,1.41,2],[2.38,0,2.7,4.3,1.21,2],[-12,0,9.9,6.4,1.44,1]]);let le=Cn(Se);for(let L of[-1,1]){for(let N=0;N<9;N++)le.block(12024904,L*(1.98+N*.087),1.87,.19,.041,3.72,.12);for(let N=0;N<5;N++)le.shine(16768674,L*(.4+.265*N),3.31-.13*N,.081,.045,.045,.01);le.shine(16638901,L*1.907,1.81,.197,.028,3.53,.023),le.block(12554581,L*.974,.148,.091,1.915,.211,.048),le.block(8940874,L*.973,3.01,.103,1.896,.065,.08),le.block(13149800,L*.972,3.65,.125,1.91,.072,.08)}le.finish();let E=Array.from({length:5},()=>At(Se));Ct(E[0],new hs(1.96,.13,10,54,Je),B,0,1.79,.18);for(let L=0;L<11;L++)t(E[1],5.4,.053,.07,.004,o,0,4.19+.22*L,.29);for(let L=0;L<12;L++)t(E[2],.33,.33,.28,.004,zt([11877668,16032582,3493957][L%3]),.39*(L-5.5),4.65+.41*be(L),.39).rotation.z=Je/4;for(let L=0;L<4;L++)t(E[3],4.8-L*.79,.27,.24,.01,ae,0,4.23+L*.42,.44);for(let L=-9;L<10;L++)t(E[4],.061,6.08,.22,.005,ae,L*.23,7.03,.34);i.dressCurb=()=>{B.color.set(te[i.zone]),Ue.color.set([3758165,4354435,8601385,4610902,1848369][i.zone]),E.forEach((L,N)=>L.visible=N===i.zone)};let b=.88,V=-.963,Q=$+di,me=()=>{Me.rotation.z=0,Me.position.y=0};i.arrival=L=>{let N=i.approachAt??Ur,J=su(N,qn);ne.position.set(J.x-b-.48,In.ground-$,J.z-V),j(N,L)};let ue=[0,1,2].map(()=>e.shadow(i.roots.unfold.root,.119,fi+65e-5));i.setTable=L=>{ie(),me(),i.parkTruck(ne,b+.48,Q,V),f.rotation.y=-Je/2,pe(),i.roots.unfold.root.add(c);for(let[Ce,Oe]of fc.entries()){let Ve=i.carrier.nuts[Oe];Ve.position.applyQuaternion(f.quaternion).add(we(b,Q,V)),Ve.quaternion.premultiply(f.quaternion);let U=bd(Ve,Ce,L-3.02,i.art.fruit),Te=ue[Ce];Te.position.x=Ve.position.x+.018,Te.position.z=Ve.position.z+.009,Te.visible=U>0,Te.material.opacity=U}let N=Re(L,0,3.14),J=Re(L,3.06,6.47),ye=1.073-Je/2-3.35*Re(L+3.4,0,4.76)-2.54*J,ee=Uo(i,Ie(),ye,.255-.092*N+.315*J+.25*be(J*Je),.539+.046*N+.018*J),ge=Re(L,7.2,9.43),H=we(-.024,fi+.176,.055),Ee=Math.max(0,L-9.43);H.x+=.004*be(.81*Ee),H.y+=.002*be(1.13*Ee);let de=1.63*Math.max(1,.54/i.cam.aspect);i.cam.position.lerp(H.clone().add(we(0,be(.27)*de,Ke(.27)*de)),ge),ee.lerp(H,ge),i.cam.lookAt(ee),i.distance=i.cam.position.distanceTo(ee)},i.park=()=>{i.mode==="unfold"&&ie(),me(),i.parkTruck(ne,b+.48,Q,V),f.rotation.y=-Je/2}}var _c=class extends Oi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Lu(t)}),this.register(function(t){return new Du(t)}),this.register(function(t){return new Hu(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new Uu(t)}),this.register(function(t){return new Fu(t)}),this.register(function(t){return new Ou(t)}),this.register(function(t){return new Bu(t)}),this.register(function(t){return new Pu(t)}),this.register(function(t){return new zu(t)}),this.register(function(t){return new Nu(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new Cu(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new qu(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=ms.extractUrlBase(e);o=ms.resolveURL(l,this.path)}else o=ms.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Ro(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===up){try{o[lt.KHR_BINARY_GLTF]=new Yu(e)}catch(u){s&&s(u);return}r=JSON.parse(o[lt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new e0(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case lt.KHR_MATERIALS_UNLIT:o[u]=new Iu;break;case lt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Zu(r,this.dracoLoader);break;case lt.KHR_TEXTURE_TRANSFORM:o[u]=new $u;break;case lt.KHR_MESH_QUANTIZATION:o[u]=new Ku;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Y_(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var lt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Cu=class{constructor(e){this.parser=e,this.name=lt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new We(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],xn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Bs(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ps(h),l.distance=u;break;case"spot":l=new tc(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Gi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Iu=class{constructor(){this.name=lt.KHR_MATERIALS_UNLIT}getMaterialType(){return Bt}extendParams(e,t,n){let s=[];e.color=new We(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],xn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ut))}return Promise.all(s)}},Pu=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Lu=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ne(a,a)}return Promise.all(r)}},Du=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Nu=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Uu=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new We(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],xn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Ut)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Fu=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Ou=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new We().setRGB(a[0],a[1],a[2],xn),Promise.all(r)}},Bu=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},zu=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new We().setRGB(a[0],a[1],a[2],xn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Ut)),Promise.all(r)}},ku=class{constructor(e){this.parser=e,this.name=lt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Vu=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Hu=class{constructor(e){this.parser=e,this.name=lt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Gu=class{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Wu=class{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Xu=class{constructor(e){this.name=lt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},qu=class{constructor(e){this.name=lt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Yn.TRIANGLES&&l.mode!==Yn.TRIANGLE_STRIP&&l.mode!==Yn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let m of u){let _=new Qe,g=new D,p=new ct,M=new D(1,1,1),y=new ui(m.geometry,m.material,f);for(let x=0;x<f;x++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,x),c.SCALE&&M.fromBufferAttribute(c.SCALE,x),y.setMatrixAt(x,_.compose(g,p,M));for(let x in c)if(x==="_COLOR_0"){let C=c[x];y.instanceColor=new Ns(C.array,C.itemSize,C.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&m.geometry.setAttribute(x,c[x]);Mt.prototype.copy.call(y,m),this.parser.assignFinalMaterial(y),d.push(y)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},up="glTF",Vo=12,ap={JSON:1313821514,BIN:5130562},Yu=class{constructor(e){this.name=lt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Vo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==up)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Vo,r=new DataView(e,Vo),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===ap.JSON){let l=new Uint8Array(e,Vo+o,a);this.content=n.decode(l)}else if(c===ap.BIN){let l=Vo+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Zu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=lt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=ju[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=ju[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Gr[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let m in d.attributes){let _=d.attributes[m],g=c[m];g!==void 0&&(_.normalized=g)}u(d)},a,l,xn,f)})})}},$u=class{constructor(){this.name=lt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Ku=class{constructor(){this.name=lt.KHR_MESH_QUANTIZATION}},yc=class extends us{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,m=e*l,_=m-l,g=-2*d+3*f,p=d-f,M=1-g,y=p-f+u;for(let x=0;x!==a;x++){let C=o[_+x+a],w=o[_+x+c]*h,A=o[m+x+a],T=o[m+x]*h;r[x]=M*C+y*w+g*A+p*T}return r}},Z_=new ct,Ju=class extends yc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Z_.fromArray(r).normalize().toArray(r),r}},Yn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Gr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},cp={9728:gn,9729:An,9984:Fh,9985:oo,9986:or,9987:li},lp={33071:Ri,33648:po,10497:Ds},Au={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ju={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},_s={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},$_={CUBICSPLINE:void 0,LINEAR:yr,STEP:_r},Eu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function K_(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Rt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:hi})),i.DefaultMaterial}function Gs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Gi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function J_(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function j_(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Q_(i){let e,t=i.extensions&&i.extensions[lt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ru(t.attributes):e=i.indices+":"+Ru(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Ru(i.targets[n]);return e}function Ru(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Qu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function ey(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var ty=new Qe,e0=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Y_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Pr(this.options.manager):this.textureLoader=new nc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ro(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Gs(r,a,s),Gi(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[lt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(ms.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Au[s.type],a=Gr[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new It(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Au[s.type],l=Gr[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,_,g;if(d&&d!==u){let p=Math.floor(f/d),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,y=t.cache.get(M);y||(_=new l(a,p*d,s.count*d/h),y=new _o(_,d/h),t.cache.add(M,y)),g=new yo(y,c,f%d/h,m)}else a===null?_=new l(s.count*c):_=new l(a,f,s.count*c),g=new It(_,c,m);if(s.sparse!==void 0){let p=Au.SCALAR,M=Gr[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,C=new M(o[1],y,s.sparse.count*p),w=new l(o[2],x,s.sparse.count*c);a!==null&&(g=new It(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,T=C.length;A<T;A++){let S=C[A];if(g.setX(S,w[A*c]),c>=2&&g.setY(S,w[A*c+1]),c>=3&&g.setZ(S,w[A*c+2]),c>=4&&g.setW(S,w[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=cp[f.magFilter]||An,h.minFilter=cp[f.minFilter]||li,h.wrapS=lp[f.wrapS]||Ds,h.wrapT=lp[f.wrapT]||Ds,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==gn&&h.minFilter!==An,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(_){let g=new sn(_);g.needsUpdate=!0,f(g)}),t.load(ms.resolveURL(u,r.path),m,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),Gi(u,o),u.userData.mimeType=o.mimeType||ey(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[lt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[lt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[lt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Mo,En.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Us,En.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Rt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[lt.KHR_MATERIALS_UNLIT]){let u=s[lt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new We(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],xn),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,Ut)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=xt);let h=r.alphaMode||Eu.OPAQUE;if(h===Eu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Eu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Bt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ne(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Bt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Bt){let u=r.emissiveFactor;a.emissive=new We().setRGB(u[0],u[1],u[2],xn)}return r.emissiveTexture!==void 0&&o!==Bt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Ut)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Gi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Gs(s,u,r),u})}createUniqueName(e){let t=wt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[lt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return hp(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=Q_(l),u=s[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[lt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=hp(new _t,l,t),s[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?K_(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,m=h.length;d<m;d++){let _=h[d],g=o[d],p,M=l[d];if(g.mode===Yn.TRIANGLES||g.mode===Yn.TRIANGLE_STRIP||g.mode===Yn.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new Fa(_,M):new at(_,M),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Yn.TRIANGLE_STRIP?p.geometry=pu(p.geometry,sc):g.mode===Yn.TRIANGLE_FAN&&(p.geometry=pu(p.geometry,Io));else if(g.mode===Yn.LINES)p=new Cr(_,M);else if(g.mode===Yn.LINE_STRIP)p=new Rr(_,M);else if(g.mode===Yn.LINE_LOOP)p=new Va(_,M);else if(g.mode===Yn.POINTS)p=new Ha(_,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&j_(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Gi(p,r),g.extensions&&Gs(s,p,g),t.assignFinalMaterial(p),u.push(p)}for(let d=0,m=u.length;d<m;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Gs(s,u[0],r),u[0];let f=new Zt;r.extensions&&Gs(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Yt(Bi.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new wr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Gi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let f=new Qe;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ba(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],m=s.samplers[d.sampler],_=d.target,g=_.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,M=s.parameters!==void 0?s.parameters[m.output]:m.output;_.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",M)),l.push(m),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],m=u[2],_=u[3],g=u[4],p=[];for(let M=0,y=f.length;M<y;M++){let x=f[M],C=d[M],w=m[M],A=_[M],T=g[M];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();let S=n._createAnimationTracks(x,C,w,A,T);if(S)for(let v=0;v<S.length;v++)p.push(S[v])}return new Qa(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,ty)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new vo:l.length>1?h=new Zt:l.length===1?h=l[0]:h=new Mt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Gi(h,r),r.extensions&&Gs(n,h,r),r.matrix!==void 0){let u=new Qe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Zt;n.name&&(r.name=s.createUniqueName(n.name)),Gi(r,n),n.extensions&&Gs(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof En||f instanceof sn)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];_s[r.path]===_s.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(_s[r.path]){case _s.weights:l=Ni;break;case _s.rotation:l=Ui;break;case _s.position:case _s.scale:l=Fi;break;default:n.itemSize===1?l=Ni:l=Fi;break}let h=s.interpolation!==void 0?$_[s.interpolation]:yr,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let m=new l(c[f]+"."+_s[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Qu(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ui?Ju:yc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function ny(i,e,t){let n=e.attributes,s=new Hn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new D(c[0],c[1],c[2]),new D(l[0],l[1],l[2])),a.normalized){let h=Qu(Gr[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new D,c=new D;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let _=Qu(Gr[f.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Nn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function hp(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=ju[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return ut.workingColorSpace!==xn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ut.workingColorSpace}" not supported.`),Gi(i,e),ny(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?J_(i,e.targets,t):i})}var vc=class extends Er{constructor(){super();let e=new ni;e.deleteAttribute("uv");let t=new Rt({side:nn}),n=new Rt,s=new ps(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new at(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new at(e,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new at(e,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let c=new at(e,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new at(e,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let h=new at(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new at(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let f=new at(e,Wr(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);let d=new at(e,Wr(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);let m=new at(e,Wr(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let _=new at(e,Wr(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);let g=new at(e,Wr(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);let p=new at(e,Wr(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Wr(i){let e=new Bt;return e.color.setScalar(i),e}var Ho=new D;function Zn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Ho.copy(e),Ho[n]=0,Ho.normalize();let l=.5*o/(o+a),h=1-Ho.angleTo(i)/c;return Math.sign(Ho[t])===1?h*l:a/(o+a)+l+l*(1-h)}var Mc=class extends ni{constructor(e=1,t=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new D,c=new D,l=new D(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,d=h.length/6,m=new D,_=.5/s;for(let g=0,p=0;g<h.length;g+=3,p+=2)switch(a.fromArray(h,g),c.copy(a),c.x-=Math.sign(c.x)*_,c.y-=Math.sign(c.y)*_,c.z-=Math.sign(c.z)*_,c.normalize(),h[g+0]=l.x*Math.sign(a.x)+c.x*r,h[g+1]=l.y*Math.sign(a.y)+c.y*r,h[g+2]=l.z*Math.sign(a.z)+c.z*r,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/d)){case 0:m.set(1,0,0),f[p+0]=Zn(m,c,"z","y",r,n),f[p+1]=1-Zn(m,c,"y","z",r,t);break;case 1:m.set(-1,0,0),f[p+0]=1-Zn(m,c,"z","y",r,n),f[p+1]=1-Zn(m,c,"y","z",r,t);break;case 2:m.set(0,1,0),f[p+0]=1-Zn(m,c,"x","z",r,e),f[p+1]=Zn(m,c,"z","x",r,n);break;case 3:m.set(0,-1,0),f[p+0]=1-Zn(m,c,"x","z",r,e),f[p+1]=1-Zn(m,c,"z","x",r,n);break;case 4:m.set(0,0,1),f[p+0]=1-Zn(m,c,"x","y",r,e),f[p+1]=1-Zn(m,c,"y","x",r,t);break;case 5:m.set(0,0,-1),f[p+0]=Zn(m,c,"x","y",r,e),f[p+1]=1-Zn(m,c,"y","x",r,t);break}}};var Ws=Math.PI,bc=(...i)=>new D(...i),iy=()=>new ct,sy=i=>i<=0?0:i>=1?1:i*i*i*(10+i*(-15+6*i)),ys=(i,e,t)=>sy((i-e)/(t-e)),ln=(i,e=0,t=.6)=>new Rt({color:i,metalness:e,roughness:t});function ri(i,...e){let t=new Zt;return i.add(t),e.length&&t.position.set(...e),t}function Wi(i,e,t,...n){let s=new at(e,t);return i.add(s),n.length&&s.position.set(...n),s}function Gt(i,e,t,n,s,r,...o){return Wi(i,new Mc(e,t,n,2,s),r,...o)}function Wt(i,e,t,n,s,r=n){let o=bc(...e),a=bc(...t),c=Wi(i,new Ht(r,n,o.distanceTo(a),24),s);return c.position.copy(o).lerp(a,.5),c.quaternion.setFromUnitVectors(bc(0,1,0),a.sub(o).normalize()),c}function fp(i,e,t,n,...s){return Wi(i,new hs(e,t,10,64),n,...s)}function t0(i){let e=document.createElement("canvas");e.width=e.height=768;let t=e.getContext("2d"),n=137,s=()=>(n=1664525*n+1013904223>>>0)/4294967296;t.fillStyle=i==="wood"?"#925631":i==="fruit"?"#759122":"#f6e1d4",t.fillRect(0,0,768,768);for(let o=0;o<3e4;o++){let a=s()*768,c=s()*768;t.fillStyle=s()>.48?"#542b13":"#fffccb",t.globalAlpha=s()*.22,i==="wood"&&t.fillRect(a,c,s()*166,1),i==="fruit"&&t.fillRect(a,c,s()*47,1),i==="skin"&&t.fillRect(a,c,2,2)}if(i==="fruit")for(let o=0;o<1700;o++){let a=s()*768,c=s()*768,l=.3+2.4*s()**5;t.fillStyle="#42210c",t.globalAlpha=s()*.85,t.beginPath(),t.ellipse(a,c,l*.86,l*1.05,s()*2,0,Ws*2),t.fill()}if(i==="fruit")for(let o=0;o<59;o++){let a=s()*768,c=s()*768;t.strokeStyle=o%2?"#461d0b":"#5d3517",t.globalAlpha=.14+s()*.51,t.lineWidth=.48+s()*1.63,t.beginPath(),t.moveTo(a,c);for(let l=1;l<16;l++)t.lineTo(a+l*s()*.44,c+l*(1+s()*.24));t.stroke()}let r=new Fs(e);return r.colorSpace=Ut,r}function Xr(i,e,t){let n=document.createElement("canvas");n.width=n.height=128;let s=n.getContext("2d"),r=s.createRadialGradient(64,64,10,64,64,64);r.addColorStop(0,"#160e0af2"),r.addColorStop(.43,"#26140390"),r.addColorStop(1,"#150f0800"),s.fillStyle=r,s.fillRect(0,0,128,128);let o=Wi(i,new bn(e*2,e*1.3),new Bt({map:new Fs(n),transparent:!0,depthWrite:!1}),0,t,0);return o.rotation.x=-Ws/2,o}var Sc=class i{static async load(e,t){let n=np(),s=new _c,r=["film","pitcher","furador_de_coco","tasting_cup","ball_jar","right"],[o,a,c,l,...h]=await Promise.all([fetch("assets/motion.json").then(m=>m.json()),...["miami-aerial","route","farm"].map(m=>new Pr().loadAsync("assets/"+m+".jpg")),...r.map(m=>s.loadAsync("assets/"+m+".glb"))]),u={};h[0].scene.traverse(m=>{m.isMesh&&(u[m.name]=m.geometry)}),u.originalCap=u.rosette,u.rosette=Oo(u.rosette),u.underside=Oo(u.underside);let f=Object.fromEntries(r.map((m,_)=>[m,h[_].scene])),d=new i(e,t,u,o,{...f,aerial:a,route:c,farm:l});return d.dynamics=ip(await n,d),d}constructor(e,t,n,s,r){this.art=n,this.tracks=s,this.props=r,this.zone=0,this.focus=0,this.game=t,this.canvas=e,this.r=new Na({canvas:e,antialias:!1,powerPreference:"high-performance"});let o=this.r.getContext(),a=o.getExtension("WEBGL_debug_renderer_info");this.soft=!!(a&&/swiftshader|llvmpipe/i.test(o.getParameter(a.UNMASKED_RENDERER_WEBGL))),this.r.toneMapping=Uh,this.r.toneMappingExposure=.99,this.expose=rp(this.r),this.r.shadowMap.enabled=!this.soft,this.r.shadowMap.type=Dh,this.cam=new Yt(36,.56,.01,300),this.scene=new Er,this.weather=ld(this);let c=new Tr(this.r),l=new vc;this.scene.environment=c.fromScene(l,.028).texture,l.dispose(),c.dispose(),this.scene.environmentIntensity=.54;let h=new Bs(16770742,3.35),u=new Bs(16764551,2.41);this.sun=h,h.position.set(-3,4,-2),u.position.set(3,1,-4),h.castShadow=!0,h.shadow.mapSize.set(1024,1024),h.shadow.bias=-36e-5,h.shadow.normalBias=.001,this.scene.add(h,h.target,u,new ec(16775663,13874589,1.25)),this.roots={};let f=ln(13027005,.97,.16),d=ln(12420162,.88,.28),m=ln(7960685,.77,.42),_=ln(16777215,.02,.41);_.map=t0("wood"),_.bumpMap=_.map,_.bumpScale=3e-4;let g=ln(16777215,.015,.37);g.map=t0("fruit"),g.bumpMap=g.map,g.bumpScale=32e-5,g.onBeforeCompile=B=>{B.vertexShader=`varying vec3 huskPos;
`+B.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
huskPos=position;`),B.fragmentShader=`varying vec3 huskPos;
`+B.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
    vec3 h=huskPos*100.;
    float theta=atan(h.x,h.z);
    float f=sin(47.*theta+.32*h.y)+.76*sin(155.*theta+.51*h.y)+.36*cos(342.*theta+h.y*.73);
    float mottling=sin(h.x*1.71+sin(h.z*2.1))*cos(h.y*1.26-h.z)*sin(.81*h.y+h.x*1.337);
    float soot=smoothstep(.63,.98,mottling+.08*f);
    diffuseColor.rgb*=vec3(.82,.915,.71)*(.96+.058*f+.14*mottling);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.089,.041,.008),soot*.88);
    diffuseColor.rgb*=1.+vec3(.49,.105,.05)*smoothstep(8.,14.,h.y);
    float edge=h.y+.17*f+.2*mottling+.16*sin(11.*theta+.72*h.y);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.47,.59,.16)*(.9+.08*f),smoothstep(11.6,13.3,edge));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.69,.65,.38),smoothstep(12.96,13.74,edge));
   `)};let p=(B,te,Se,le)=>{let E=ri(this.scene);return E.visible=!1,this.roots[B]={root:E,distance:te,height:Se,aim:le},E};p("bay",1,1,0),p("orchard",1,1,0),p("drive",1,1,0),p("arrival",1,1,0),hd(this);let M=this.pruner=Hd({rod:Wt,wood:_,steel:f});this.bracts=Ud();let y=new Rt({vertexColors:!0,side:xt,roughness:.87}),x=new Rt({roughness:.73,side:xt});x.onBeforeCompile=B=>{B.vertexShader=`varying vec3 cut;
`+B.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
cut=position;`),B.fragmentShader=`varying vec3 cut;
`+B.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    float a=atan(cut.z,cut.x), r=length(cut.xz)*1000.;
    float fibre=sin(43.*a+.22*r)+.65*sin(131.*a+.18*r)+.44*cos(351.*a+.09*r);
    float band=r+1.8*fibre+1.9*cos(9.*a)+1.2*sin(a*16.+r*.13);
    vec3 meat=mix(vec3(.64,.60,.44),vec3(.46,.57,.166),smoothstep(16.,31.,band));
    meat=mix(meat,vec3(.24,.34,.044),smoothstep(28.,42.,band));
    float scar=(1.-smoothstep(9.5,13.5,r+.77*fibre+.67*cos(11.*a)))*smoothstep(6.,10.,r)*(.5+.23*sin(7.*a));
    diffuseColor.rgb=mix(meat,vec3(.138,.052,.016),scar)*(.95+.066*fibre);
   `)},this.makeFruit=(B,te=!0)=>{let Se=ri(B),le=Wi(Se,n.fruit,g);le.castShadow=!0,le.receiveShadow=!0;let E={};for(let b of["fibres","husk","closed","bore","split"]){let V=Wi(Se,n[b],["husk","fibres","closed"].includes(b)?x:y);V.visible=!["bore","split"].includes(b),te&&(V.visible=!1),E[b]=V}if(te)for(let b of["rosette","underside"])Wi(Se,n[b],b==="rosette"?this.bracts:y,0,.133,0);return Se.userData=E,Se};let C=new Zt,w=new Zt,A=[0,1,2].map(()=>{let B=ri(C);return this.makeFruit(B).position.y=-.066,B}),T=fp(w,.101,.026,ln(3353377),0,-.28,.02);T.rotation.y=Ws/2,Wt(w,[-.09,-.28,.02],[.09,-.28,.02],.025,m);for(let B=0;B<12;B++){let te=B*Ws/6;Wt(T,[0,0,0],[.09*Math.cos(te),.09*Math.sin(te),0],.0035,m)}let S=ri(w);Gt(S,.325,.022,.36,.011,m,0,-.075,0);for(let B of[-1,1])Wt(w,[B*.068,-.279,.02],[B*.107,-.085,-.101],.012,m),Gt(S,.013,.136,.48,.006,m,.188*B,-.008,0).rotation.z=-B*.38,Gt(S,.378,.121,.011,.005,m,0,-.011,.205*B).rotation.x=B*.44,Wt(S,[B*.216,.058,-.243],[B*.216,.058,.243],.007,f),Wt(S,[-.218,.058,B*.24],[.218,.058,B*.24],.007,f),Wt(w,[B*.072,-.28,.03],[B*.208,.07,-.71],.017,_),Wt(w,[B*.073,-.277,.03],[B*.13,-.078,.165],.012,m);let v=new Zt;Gt(v,.48,.026,.38,.007,m,0,-.123,0);for(let B of[-1,1])Gt(v,.48,.187,.013,.006,f,0,-.042,B*.182),Gt(v,.014,.187,.37,.006,m,B*.233,-.042,0),Wt(v,[-.235,.055,B*.18],[.235,.055,B*.18],.006,f);Gt(v,.057,.038,.01,.003,m,0,-.019,.194);let P=ln(2437164,.04,.82);for(let B of[-1,1]){Gt(v,.483,.009,.008,.003,P,0,.04,.19*B),Gt(v,.476,.012,.009,.003,f,0,-.099,.19*B),Gt(v,.022,.058,.008,.003,m,B*.163,.017,.194),Wt(v,[B*.148,.038,.204],[B*.177,.038,.204],.005,f),Gt(v,.016,.029,.009,.002,f,B*.163,.012,.201);for(let te of[-1,1])Wt(v,[B*.222,-.121,.174*te],[B*.222,.046,.174*te],.013,m),Wt(v,[B*.163,te*.02,.197],[B*.163,te*.02,.21],.003,f),Wt(v,[B*.23,.014,te*.068],[B*.263,.014,te*.068],.007,m),Wt(v,[B*.263,.014,te*.068],[B*.263,-.046,te*.068],.005,f);Wt(v,[B*.263,-.046,-.068],[B*.263,-.046,.068],.008,_)}Xr(v,.28,pd+5e-4).scale.set(1.08,1.04,1);let F=Rn(7721),Z=[ln(11853803,.32,.12),ln(14546687,.24,.32),ln(13169919,.17,.11)];Z.forEach((B,te)=>{B.transparent=!0,B.opacity=[.68,.63,.37][te],B.depthWrite=te===0,B.side=xt});let q=[],K=[],$=ln(11324882,.08,.31);Gt(v,.45,.078,.347,.008,$,0,-.069,0);let G=[],he=[];for(let B=0;B<4;B++){let te=[],Se=[];for(let le=0;le<2300;le++){let E=F()*.411-.2055,b=F()*.308-.154;if(Fn.some(([Q,me])=>Math.hypot(E-Q,b-me)<.082)||he.some(([Q,me])=>Math.hypot(Q-E,me-b)<.029))continue;he.push([E,b]);let V=1.28+.45*F();for(let Q of[-.01,.019])Se.push([16777215,E,Q,b,V,V*.92,V,F()*6,F()*6,F()*6])}if(Se.length)for(let le=0;le<3;le++)ii(v,n["ice"+B+"_"+le],Z[le],Se);for(let le=0;le<154;le++){let E=(F()-.5)*.402,b=(F()-.5)*.302,V=.96+F()*.93;if(Math.min(...Fn.map(([ue,L])=>Math.hypot(ue-E,L-b)))<.084)continue;let me=.045+.025*F();G.some(([ue,L,N])=>Math.hypot(E-ue,b-N,me-L)<.033)||(G.push([E,me,b]),te.push([16777215,E,me,b,V,V*.96,V*1.08,F()*6,F()*6,F()*6]))}for(let le=0;le<3;le++)q.push(ii(v,n["ice"+B+"_"+le],Z[le],te))}let Me=[];for(let[B,te]of Fn)for(let Se=0;Se<16;Se++){let le=Se*2.4,E=.068*Math.sqrt((Se+.5)/16),b=.83+.29*F();Me.push([16777215,B+E*Math.cos(le),.147+.034*F(),te+E*Math.sin(le),b,b,b,F()*6,F()*6,F()*6])}for(let B=0;B<3;B++){let te=ii(v,n["ice3_"+B],Z[B],Me);te.visible=!1,K.push(te)}let W=[];for(let B of A){let te=[];for(let Se=0;Se<90;Se++){let le=2.4*Se,E=F()*.1-.047,b=.061*Math.sqrt(1-E*E/.0045),V=57e-5+F()**3*.00148;te.push([12968835,b*Math.cos(le),E,b*Math.sin(le),V,V*1.36,V])}W.push(ii(B,new Sn(1,6,4),ln(16777215,.09,.46),te))}function _e(B){v.userData.iceAge=B,W.forEach((te,Se)=>{te.visible=B>.18+.06*Se}),g.roughness=.47-.135*ys(B,.11,.92)}let Ae=()=>{for(let B of A)B.visible=!0;A.forEach(md)};this.carrier={chunks:q,topping:K,trough:S,pad:sp(S,{box:Gt,mat:ln}),tray:w,tyre:T,cold:v,nuts:A,fruitGroup:C,chill:_e,lay:Ae},qd(this,{rod:Wt,wood:_,mat:ln,shadow:Xr,skin:g});let z=p("unfold",3.5,.93,.42);op(this,{box:Gt,metal:m,wood:_,rod:Wt,steel:f,shadow:Xr});let oe=ri(z);this.foldingTable=oe;let ve=Xr(z,.582,-.0281);ve.scale.set(1.23,1.16,1);let fe=[],k=ri(z);Gt(k,.84,.108,.39,.015,m,0,.068,.035),Gt(k,.811,.014,.363,.006,ln(2169107),0,.123,.035);let ie=ri(k,0,.12,-.14);Gt(ie,.84,.045,.38,.01,f,0,.02,.19);let pe=[],Ie=[];for(let B of[-1,1]){let te=ri(oe);pe.push(te);for(let Se=0;Se<8;Se++)Gt(te,.099,.037,.31,.003,_,(Se-3.5)*.102,0,.158*B);for(let Se of[-.28,.28])Wt(te,[Se-.025,0,0],[Se+.025,0,0],.013,d);for(let Se of[-.23,.23]){let le=ri(oe,0,-.361,Se+B*.019);Gt(le,.048,.838,.036,.004,_),Wt(le,[0,0,-.027],[0,0,.027],.012,d),Ie.push([le,B]),fe.push(Xr(z,.078,-.028))}}let j=(fi-.037-.03)/2,ne=.25,I=.79;for(let B=0;B<30;B++){let te=(ne+I)*.5;ki(Ie[0][0].children[0].geometry,iy().setFromAxisAngle(bc(0,0,1),te))>j+.03?ne=te:I=te}let Ue=(ne+I)/2;this.openTable=()=>{pe[1].rotation.x=0,pe[1].position.y=0,Ie.forEach(([B,te])=>{B.rotation.z=te*Ue,B.position.y=j-.743,B.position.z=Math.sign(B.position.z)*.22+te*.019})},this.unfold=B=>{oe.parent!==z&&z.add(oe),ie.rotation.x=-1.82*ys(B,0,.63);let te=ys(B,1.36,2.36),Se=ys(B,2.34,3.01),le=ys(B,.42,1.53);oe.position.y=.153+.89*le-.3*Se,oe.position.z=.178*(1-te),k.position.x=-1.62*ys(B,1.34,2.24),k.position.y=-.044,oe.visible=B>.39,this.aperture=.003,this.setTable(B),this.stageService(B),pe[1].rotation.x=-Ws*(1-te),pe[1].position.y=.038*(1-te),ve.material.opacity=.54+.38*Se;let E=.419,b=.024;Ie.forEach(([V,Q],me)=>{let ue=ys(B,1.57,2.45);V.rotation.z=Q*(Ws/2+(Ue-Ws/2)*ue),V.position.y=-.051+(j-.743+.051)*ue,V.position.z=Math.sign(V.position.z)*(.048+.172*ue)+Q*.019,fe[me].position.set(Q*(E*Math.sin(Ue)-b*Math.cos(Ue)),-.028,V.position.z),fe[me].material.opacity=Se})};let ae=p("taste",.49,.096,.057);this.taste=$d(this,ae,{mat:ln,group:ri,add:Wi,texture:t0}),jd(this,{group:ri,add:Wi,mat:ln,box:Gt,rod:Wt,tor:fp,shadow:Xr,wood:_,steel:f,skin:g,setup:p,coir:y});for(let B of[w,v,oe,k,ae,M,this.roots.bench.root])B.traverse(te=>{!te.isMesh||te.material?.transparent||(te.castShadow=!0,te.receiveShadow=!0)});this.now=performance.now(),this.resize()}resize(){let e=this.canvas.clientWidth,t=this.canvas.clientHeight;if(!e||!t)return;let n=this.soft?146e3:138e4;this.r.setPixelRatio(Math.min(1.8,devicePixelRatio,Math.sqrt(n/(e*t)))),this.r.setSize(e,t,!1),this.cam.aspect=e/t,this.cam.updateProjectionMatrix()}prepare(e){let t=e==="bay",n=e==="orchard",s=e==="drive",r=e==="taste"||e==="bench";this.roots.arrival.root.position.set(0,0,0),e==="orchard"&&this.unloadTruck(),this.mode=e;for(let[c,l]of Object.entries(this.roots))l.root.visible=c===e;if(!t&&!n&&!s){this.dressCurb();let c=this.roots.arrival.root;c.visible=!0,c.position.y=r?-fi:0,e!=="arrival"&&this.park()}this.cam.fov=36,this.cam.near=t?.007:n?.025:.003,this.cam.far=t?308:n?295:s?115:49,this.cam.updateProjectionMatrix(),this.scene.fog=new Ua(16771269,t?.008:n?.018:s?.0071:.027);let o=t?16:n?2.5:r?.57:2.2,a=this.sun;Object.assign(a.shadow.camera,{left:-o,right:o,top:o,bottom:-o,near:.1,far:o*6+10}),a.shadow.camera.updateProjectionMatrix(),a.shadow.normalBias=o*.00135,a.position.set(-o*1.3,o*2.1,-o*.92),a.intensity=t?3:3.28,r&&a.position.set(-1.04,1.35,.46),this.weather.sky.scale.setScalar(this.cam.far*.79)}show(e,t,n=0){this.time=t;let s=performance.now();this.weather.clock.value+=Math.min(.15,(s-this.now)*.001);let r=(s-this.now)*.001;this.now=s;let{height:o,distance:a,aim:c}=this.roots[e];if(this.cam.position.set(0,o,a*Math.max(1,.56/this.cam.aspect)),this.cam.lookAt(0,c,0),this.distance=a,this.aperture=e==="bay"?0:.0025,this[e](t,n),this.dynamics.step(e,t,r),e==="orchard"){let l=this.carrier.tray.parent.position.z;this.sun.target.position.set(0,.64,l),this.sun.position.set(-3.25,5.25,l-2.3)}else if(e==="drive"||e==="arrival"||e==="unfold"){let l=this.truck.position;if(this.sun.target.position.set(l.x,l.y,l.z),this.sun.position.copy(l).add(new D(-3.25,4.61,-2.3)),e==="unfold"){let h=ys(t,1,4);this.sun.target.position.multiplyScalar(1-h),this.sun.position.lerp(new D(-2.86,4.62,-2.024),h)}}else this.sun.target.position.set(0,0,0);this.weather.sky.position.copy(this.cam.position),this.expose?this.expose(this):this.r.render(this.scene,this.cam)}};var Et=i=>document.getElementById(i),St=Et("ask"),oi=Et("overlay"),_n=Et("game"),Xo=Et("models");tp(oi,_n);var Ic=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,Yi=["Morningside","Edgewater","Wynwood","Downtown","Brickell"],n0=["6\u20139 AM","12\u20133 PM","5\u20138 PM"],dp=["Elite Reserve","Single harvest"],ry=["Where in Miami shall we bring your harvest?","Shall we reserve four weekly harvests, or arrange a single delivery?","How many half gallons would you like at each delivery?","Where in Miami shall we meet you?","Which time of day suits you?","Whose name should we put on the delivery?","Would you like the fresh coconut meat as well?","Shall we reserve your harvest?","Your harvest begins.","Your selection is confirmed. No payment was taken."],pp='<span class="arrow">\u27F6</span>',oy=i=>'<svg viewBox="0 0 24 24"><path d="'+i+'"/></svg>',gi=i=>"$"+(i/100).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2}),Yr=i=>String(i).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Zr=0,je=0,Tc=0,qr=!1,pt,i0=[],s0=0,a0=["Home","Gym","Yoga studio"],Xi=0,Ac=0,c0=()=>({destination:0,plan:0,qty:1,zone:1,time:0,name:"",phone:"",address:"",entrance:"",extra:!1,method:0,batch:""}),Ft="address",Zi="review",Pc=Ur,ay={address:"Where shall <i>we meet?</i>",contact:"Who should <i>we text?</i>",entrance:"Where will you <i>enjoy it?</i>"};function mp(){return je===5?{address:"What is the street address?",contact:"May we have your name and mobile for the arrival text?",entrance:"Is this for home, the gym, or your yoga studio?"}[Ft]:je===7?{review:"May we review your selection?",method:"Would you prefer Apple Pay or a card?",confirm:"Shall we complete your reservation?"}[Zi]:ry[je]}var Ge=c0(),mi=0,Ec=0,l0=5e3,Dc=()=>[29999,9999][Ge.plan]*Ge.qty,Go=()=>Dc()+l0*Number(Ge.extra),h0=()=>Ge.qty===1?"1 jar":Ge.qty+" jars",wc=(i,e="next")=>'<button class="main" data-action="'+e+'">'+i+pp+"</button>",vs=(i,e)=>"<small>"+i+"</small><h2>"+e+"</h2>";function Pn(i,e,t,n="",s=0){let r=document.createElement(n?"button":"div");r.className="tag",r.style.left=i+"%",r.style.top=e+"%",n?(r.type="button",r.dataset.action=n,r.dataset.i=s,r.innerHTML=ep(t,n,s)):r.textContent=t,oi.append(r)}function gp(i){if(!qr||!window.speechSynthesis)return;speechSynthesis.cancel();let e=new SpeechSynthesisUtterance(i);e.lang="en-US",e.rate=.88,e.pitch=.95,e.voice=speechSynthesis.getVoices().find(t=>/Samantha|Ava|Serena|Aria/.test(t.name))||null,speechSynthesis.speak(e)}function Lc(){for(let i of oi.querySelectorAll("button.tag")){let e=i.dataset.action;e==="destination"&&i.setAttribute("aria-pressed",String(+i.dataset.i===Ge.destination)),(e==="less"||e==="more")&&(i.disabled=e==="less"?Ge.qty===1:Ge.qty===12)}}function xp(){Et("left").innerHTML=oy(je===0?"M12 2 4 21l8-5 8 5Z":je===8?"M4 5v14M9 12l10-7v14Z":"M19 12H4m7-7-7 7 7 7"),Et("left").setAttribute("aria-label",je===0?"About Source Coco":je===8?"Previous choice":"Back"),Et("where").textContent=je===0?"Miami, FL":je<4?"Homestead":Yi[Ge.zone],Et("progress").innerHTML=Array.from({length:9},(i,e)=>'<b class="'+(e===Math.min(je,8)?"active":"")+'"></b>').join(""),Et("index").textContent=je===8?"Skip":je===9?"Receipt":"Journal"}var cy={open:"Opening",collect:"Collecting",sample:"Pouring the sample",taste:"Taste check",strain:"Straining into glass",full:"Ready to seal",seal:"Sealing",sealed:"Sealed"};function ly(i){let e=je===9,t=mi;mi=Jd(mi,i,e),t===mi&&(Ec+=i);let{n,phase:s,jarFill:r}=Su(mi),o=Et("ritual"),a=n+"-"+s;if(o.dataset.key!==a&&(o.dataset.key=a,o.textContent=(["full","seal","sealed"].includes(s)?"64 fl oz":"Coconut "+(n+1)+" of 3")+" \xB7 "+cy[s]),e){s==="sealed"&&(Ac+=i,pt.destination=Ge.destination,pt.ending=Ac,o.textContent="64 fl oz \xB7 "+a0[Ge.destination]);let l=Ac>=3.58;_n.classList.toggle("preparing",!l),l&&Et("confirmation")&&(Et("confirmation").hidden=!1)}let c=Et("models");c.dataset.phase=s,c.dataset.coconut=String(n+1),c.dataset.fill=r.toFixed(5),c.dataset.time=(mi+Ec).toFixed(3),pt.mode!=="bench"&&pt.prepare("bench"),pt.show("bench",mi,Ec)}function Rc(i){let e=++Tc,t,n=0;function s(r){if(e===Tc){if(document.hidden)t=void 0;else{let o=t===void 0?0:Math.min((r-t)*.001,.22);(!t||o>=(pt.soft?.065:.016))&&(t=r,n+=o,i(n,o))}e===Tc&&requestAnimationFrame(s)}}s(performance.now())}function hy(){pt.cutting=!1;let i=[6,7,9].includes(je);if(_n.dataset.decision=String(je),Et("ritual").hidden=!i,i||delete Et("ritual").dataset.key,pt.zone=Ge.zone,i)return Rc((t,n)=>ly(n));if(je===5&&Ft==="entrance"){let t=St.querySelector("form .main"),n=t.innerHTML;return Xi<Or&&(t.disabled=!0,t.textContent="Setting the table\u2026"),pt.prepare("unfold"),Rc((s,r)=>{Xi+=r,pt.show("unfold",Xi),t.disabled&&Xi>=Or&&(t.disabled=!1,t.innerHTML=n),Xo.dataset.time=Xi.toFixed(2)})}let e=je===0?"bay":je<=4?"orchard":"drive";pt.prepare(e),Rc((t,n)=>{Xo.dataset.time=t.toFixed(2),e==="drive"&&(Pc+=n);let s=je===2?1:0;pt.focus+=(s-pt.focus)*(1-Math.exp(-n*4)),e==="drive"?pt.show(e,Pc):(pt.lot=je===4?gs(Ge.qty).at(-1):gs(1)[0],pt.show(e,je===4?Do+Vi+t:0))})}function _p(){if(oi.innerHTML="",St.className="",xp(),_n.className=je===0?"city":je===1?"plan":je===9?"finish":"steps",je===0)[[64,18],[69,32],[22,29],[61,46],[45,59]].forEach(([e,t],n)=>Pn(e,t,Yi[n],"zone",n)),St.innerHTML="<small>Private harvest &nbsp; \xB7 &nbsp; South Florida</small><h1>Where in <i>Miami?</i></h1><p>Choose your neighborhood to begin.</p>";else if(je===1)_n.className="spatial choose",Pn(27.5,60.5,"Elite Reserve \xB7 $299.99","plan",0),Pn(76,61,"Single \xB7 $99.99","plan",1),St.innerHTML=vs("Your private harvest","Once or <i>weekly?</i>")+'<p>One 64 oz jar per delivery. Elite Reserve sets aside four weekly harvests for athletes and their families.</p><p class="fine">Morning priority \xB7 6\u20139 AM</p>';else if(je===2)Pn(20,17,"Fewer","less"),Pn(80,18,"More","more"),Pn(50,17.5,Ge.qty+" \xD7 64 fl oz"),St.innerHTML=vs(dp[Ge.plan],"How many <i>jars?</i>")+wc("Reserve "+h0()+" \xB7 "+gi(Dc()))+"<p>64 fl oz per jar "+(Ge.plan?"":"each week for 4 weeks")+"</p>";else if(je===4)Pn(23,17,"6\u20139 AM","time",0),Pn(77,19,"12\u20133 PM","time",1),Pn(21.7,68.5,"5\u20138 PM","time",2),St.innerHTML=vs(Yi[Ge.zone]+" \xB7 On ice","What <i>time?</i>")+"<p>"+(Ge.plan?"Choose a delivery window.":"Your morning window has priority.")+"</p>";else if(je===5){St.className="delivery",Ft==="entrance"&&(a0.forEach((t,n)=>Pn([18,48,79][n],n===1?20:17,t,"destination",n)),Lc());let e={address:[["address","Street address \xB7 Building or unit","1200 Sample Ave"]],contact:[["name","Full name","Alex Rivera"],["phone","Mobile for arrival texts","305 555 0100"]],entrance:[["entrance","Handoff instructions \xB7 Optional","Main entrance"]]}[Ft].map(([t,n,s])=>`<label>${n}<input ${t==="entrance"?"":"required"} type="${t==="phone"?"tel":"text"}" data-key="${t}" maxlength="120" value="${Yr(Ge[t])}" placeholder="${s}"></label>`).join("");St.innerHTML=vs(Yi[Ge.zone]+" \xB7 "+n0[Ge.time],ay[Ft])+`<form novalidate autocomplete="off" class="actions"><div class="fields">${e}</div>
    <div class="warning" role="alert">Preview only \xB7 Use sample details</div>
    <button class="main">${Ft==="entrance"?"Confirm handoff":"Continue"} ${pp}</button></form>`}else je===6?(Pn(26,84,"Keep coconut meat \xB7 +"+gi(l0),"yes"),Pn(74,84,"Just the water","no"),St.innerHTML=vs("One addition \xB7 8 oz","Fresh <i>coconut meat?</i>")):je===7?(St.className="payment",oi.insertAdjacentHTML("beforeend",'<div class="invoice">'+yp()+"</div>"),Zi==="review"?St.innerHTML=vs("Your selection","Review <i>your harvest.</i>")+wc("Continue \xB7 "+gi(Go()),"review")+'<button class="alt" data-action="edit">Edit coconut meat</button>':Zi==="method"?(Pn(27,81,"Apple Pay","method",0),Pn(75,81,"Card","method",1),St.innerHTML='<p class="fine">Choose a payment method for this preview.</p>'):St.innerHTML=vs(Ge.method?"Card":"Apple Pay","Confirm <i>your order?</i>")+wc("Place demo order \xB7 "+gi(Go()),"order")+'<p class="fine">No payment, SMS or reservation will be sent.</p>'):je===9&&(St.className="done",St.innerHTML='<div id="confirmation" hidden>'+vs("Preview &nbsp; "+Ge.batch,"Sealed for <i>"+Yr((Ge.name.split(" ")[0]||"you").slice(0,15))+".</i>")+"<p>"+Yi[Ge.zone]+" &nbsp; \xB7 &nbsp; "+n0[Ge.time]+" &nbsp; \xB7 &nbsp; "+gi(Go())+'</p></div><div class="pending">Demo order confirmed \xB7 '+gi(Go())+"</div>"+wc("View confirmation","receipt")+'<button class="alt" data-action="again">Order another</button>');Lc(),je!==8&&hy()}function yp(){return`<div class="summary"><div><span>${Ge.qty} \xD7 ${dp[Ge.plan]}</span><span>${gi(Dc())}</span></div><div><span>${Yi[Ge.zone]} \xB7 ${a0[Ge.destination]} \xB7 ${n0[Ge.time]}</span><span>Courier free</span></div>${Ge.extra?"<div><span>Coconut meat \xB7 8 oz</span><span>"+gi(l0)+"</span></div>":""}<div><span>Total</span><span>${gi(Go())}</span></div></div>`}var Wo=Et("book"),uy=Wo.innerHTML;function u0(i=!1){Wo.innerHTML=i?`<button id="dismiss">Close \xD7</button><small>Preview \xB7 ${Ge.batch}</small><h2>Delivery <i>details.</i></h2>${yp()}<p>${Yr(Ge.name)} \xB7 ${Yr(Ge.address)} \xB7 ${Yr(Ge.entrance||"Main entrance")}<br>${Ge.method?"Card":"Apple Pay"} \xB7 ${h0()} per delivery</p><p>In service, the courier would text ${Yr(Ge.phone)} on arrival. Leave your rinsed jar for the next collection.</p>${Ge.plan?"":"<p>Reply by text to pause, skip a week or change your delivery time or address.</p>"}<p>Demo only. No order, charge or message was sent.</p><button class="main" data-action="again">Order another \u2192</button>`:uy,Et("dismiss").onclick=()=>Wo.close(),Wo.showModal()}function vp(){if(Ic()||!St.childNodes.length)return;let i=document.createElement("div");i.inert=!0,i.setAttribute("aria-hidden","true"),i.className=_n.className+" dismissing",i.dataset.decision=_n.dataset.decision||"";for(let e of[St,oi]){let t=e.cloneNode(!0);t.classList.add("old-"+e.id);let n=e.querySelectorAll("*"),s=t.querySelectorAll("*");for(let[r,o]of[e,...n].entries()){let a=getComputedStyle(o),c=r===0?t:s[r-1];for(let l of["font-size","line-height","bottom","padding","gap","display","opacity","width","height"])c.style.setProperty(l,a.getPropertyValue(l))}for(let r of[t,...t.querySelectorAll("*")])r.removeAttribute("id"),r.removeAttribute("data-action");i.append(t)}_n.append(i),i.animate([{opacity:1},{opacity:0,transform:"translateY(-7px)"}],{duration:210,easing:"ease-in-out"}).onfinish=()=>i.remove()}function Xt(i){vp(),i===0&&(pt.focus=0),i<6&&(mi=0,Ec=0),i!==9&&(Ac=0,pt.ending=0),i<5&&(Xi=0,Ft="address",Pc=Ur),i<7&&(Zi="review"),Tc++,je=i;for(let e of[St,oi])e.getAnimations().forEach(t=>t.cancel());_p(),Ic()||oi.querySelectorAll("button.tag").forEach((t,n)=>{let s={duration:430,delay:54*n,fill:"backwards",easing:"cubic-bezier(.2,.8,.2,1)"};t.animate([{opacity:0,scale:".78",translate:"0 10px"},{opacity:1,scale:"1",translate:"0 0"}],s)}),Ic()||St.animate([{opacity:0,transform:"translateY(13px)"},{opacity:1,transform:"none"}],{duration:460,easing:"ease-out"}),gp(mp())}function qi(i,e){Et("ritual").hidden=!0,Zr=i,s0=je,i0=e,je=8,xp(),bp(0)}function Mp(){Ge.batch="#SC-MIA-"+crypto.getRandomValues(new Uint16Array(1))[0].toString(16).padStart(4,"0").toUpperCase(),Xt(9)}var fy=[["bay",4.65,0,"Miami","Southbound"],["orchard",2.72,-2.72,"Homestead","The grove"]],r0=()=>[...gs(Ge.qty).map(i=>["orchard",i.offset+lc-(i.final?0:.27),-i.offset,"Homestead","The harvest",i]),["orchard",zi,lc,"Homestead","Through the grove"],["orchard",Do-6.5,6.5+Vi,"Homestead","On ice"]],o0=()=>[["drive",Ur,0,Yi[Ge.zone],"From Homestead"]],Cc=()=>[["arrival",qn,0,Yi[Ge.zone],"At the entrance"],["unfold",Or,0,Yi[Ge.zone],"Curbside"]];function bp(i){if(i>=i0.length)return Xt(Zr);let[e,t,n,s,r,o]=i0[i];o&&(pt.lot=o),Zr===1&&(pt.lot=gs(1)[0]),pt.cutting=!!o,vp(),delete _n.dataset.decision,_n.className="journey",St.className="",oi.innerHTML="",St.innerHTML="<small>"+r+"</small>",Ic()||St.animate([{opacity:0},{opacity:1}],{duration:320}),Et("where").textContent=s,pt.zone=Ge.zone,e==="orchard"&&Zr===1&&(pt.focus=0),e==="arrival"&&(pt.approachAt=Pc),pt.mode!==e&&pt.prepare(e),Rc(a=>{if(a>=t)return bp(i+1);if(o){let h="Coconut "+(1+o.start+Math.max(0,Math.min(2+o.extra,Math.floor((a-Br+zr-.427)/zr))))+" of "+o.total;St.firstChild?.textContent!==h&&(St.firstChild.textContent=h)}let c=e==="orchard"&&t===zi?a*(6.5-2.61)/zi:a;pt.show(e,n+c)})}_n.addEventListener("input",i=>{i.target.dataset.key&&(Ge[i.target.dataset.key]=i.target.value)});_n.addEventListener("submit",i=>{i.preventDefault();let e={};Ft==="address"&&Ge.address.trim().length<4&&(e.address="Add the street address or building name."),Ft==="contact"&&(Ge.name.trim().length<2&&(e.name="Enter a name with at least two characters."),(Ge.phone.trim().length<7||Ge.phone.replace(/\D/g,"").length<3)&&(e.phone="Use seven characters with at least three digits."));let t=Object.keys(e)[0];if(t){St.querySelector(".warning").textContent=e[t],St.querySelector("[data-key="+t+"]").focus();return}if(Ft==="address")return Ft="contact",Xt(5);if(Ft==="contact")return Ge.name=Ge.name.trim(),Ft="entrance",Xi=0,qi(5,Cc().slice(0,1));if(Xi>=Or)return Xt(6)});_n.addEventListener("click",i=>{let e=i.target.closest("button[data-action]");if(!e)return;let t=e.dataset.action,n=Number(e.dataset.i);if(t==="destination"){Ge.destination=n,Lc();return}if(t==="zone")return Ge.zone=n,qi(1,fy);if(t==="plan")return Ge.plan=n,Ge.qty=1,Xt(2);if(t==="less"||t==="more"){Ge.qty=Math.min(12,Math.max(1,Ge.qty+(t==="less"?-1:1))),oi.querySelector("div.tag").textContent=Ge.qty+" \xD7 64 fl oz",St.querySelector(".main").firstChild.nodeValue="Reserve "+h0()+" \xB7 "+gi(Dc()),Lc(),i.detail===0&&e.disabled&&oi.querySelector("button:enabled")?.focus();return}if(t==="next"&&je===2)return qi(4,r0());if(t==="time")return Ge.time=n,qi(5,o0());if(t==="yes"||t==="no")return Ge.extra=t==="yes",Xt(7);if(t==="review")return Zi="method",Xt(7);if(t==="edit")return Xt(6);if(t==="method")return Ge.method=n,Zi="confirm",Xt(7);if(t==="order")return Mp();if(t==="receipt")return u0(!0);if(t==="again")return Wo.close(),Ge=c0(),Xt(0);Xt(je+1)});Et("left").onclick=()=>{if(je===0||je===9)return u0(je===9);if(je===8)return s0===5&&Zr===5&&(Ft="contact"),Xt(s0);if(je===4)return Xt(2);if(je===6)return Xi=Or,Ft="entrance",Xt(5);if(je===5&&Ft!=="address")return Ft=Ft==="entrance"?"contact":"address",Xt(5);if(je===7&&Zi!=="review")return Zi=Zi==="confirm"?"method":"review",Xt(7);Xt(je-1)};Et("index").onclick=()=>je===8?Xt(Zr):u0(je===9);Et("sound").onclick=()=>{qr=!qr,Et("sound").setAttribute("aria-pressed",qr),Et("sound").setAttribute("aria-label",qr?"Mute voice":"Enable voice"),qr?gp(mp()):window.speechSynthesis?.cancel()};async function dy(){try{pt=await Sc.load(Xo,_n),new ResizeObserver(()=>pt.resize()).observe(document.body),Et("loading").remove(),_n.hidden=!1,pt.resize();let i=new URLSearchParams(location.search).get("scene");if(["grove","harvest","drive","curbside","taste","transfer","handoff","home","gym","yoga"].includes(i))return Ge={...c0(),zone:4,plan:1,address:"1200 Sample Ave",name:"Alex",phone:"305 555 0100"},i==="harvest"?(Ge.qty=Math.min(12,Math.max(1,Math.floor(Number(new URLSearchParams(location.search).get("qty"))||1))),je=2,pt.focus=1,qi(4,r0())):["home","gym","yoga"].includes(i)?(Ge.destination=["home","gym","yoga"].indexOf(i),mi=ko-2.34,Mp()):i==="handoff"?(Ft="entrance",qi(5,Cc().slice(0,1))):i==="transfer"?(Ft="entrance",pt.lot=gs(1)[0],qi(6,[...r0().slice(-2),...o0(),...Cc()])):i==="taste"?(Ft="entrance",mi=xc,Xt(6)):i==="curbside"?(Ft="entrance",qi(6,Cc())):i==="drive"?qi(5,o0()):Xt(1);_p()}catch(i){console.error(i),_n.hidden=!0;let e=document.createElement("section");e.id="failure",e.innerHTML="<h2>Source <i>Coco</i></h2><p>Open this journey in a browser with WebGL 2 enabled.</p><button>Try again</button>",e.querySelector("button").onclick=()=>location.reload(),Et("loading")?.remove(),document.body.append(e)}}Xo.addEventListener("webglcontextlost",i=>i.preventDefault());Xo.addEventListener("webglcontextrestored",()=>pt?.resize());dy();})();
