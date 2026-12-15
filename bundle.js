(()=>{/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var zp=0,Ru=1,kp=2;var Jf=1,G0=2,Ni=3,yi=0,sn=1,wt=2,ds=0,yr=1,Cu=2,Iu=3,Pu=4,Vp=5,Os=100,Hp=101,Gp=102,Wp=103,Xp=104,qp=200,Yp=201,Zp=202,$p=203,Tl=204,Al=205,Kp=206,jp=207,Jp=208,Qp=209,em=210,tm=211,nm=212,im=213,sm=214,El=0,Rl=1,Cl=2,Sr=3,Il=4,Pl=5,Ll=6,Dl=7,W0=0,rm=1,om=2,ps=0,am=1,cm=2,lm=3,X0=4,hm=5,um=6,fm=7,Lu="attached",dm="detached",Qf=300,wr=301,Tr=302,Nl=303,Ul=304,gc=306,ks=1e3,Fi=1001,wo=1002,vn=1003,q0=1004;var gr=1005;var Cn=1006,xo=1007;var _i=1008;var zi=1009,ed=1010,td=1011,To=1012,Y0=1013,ki=1014,li=1015,qs=1016,Z0=1017,$0=1018,Ar=1020,nd=35902,id=1021,sd=1022,Xn=1023,rd=1024,od=1025,vr=1026,Er=1027,K0=1028,j0=1029,ad=1030,J0=1031;var Q0=1033,Fa=33776,Oa=33777,Ba=33778,za=33779,Fl=35840,Ol=35841,Bl=35842,zl=35843,kl=36196,Vl=37492,Hl=37496,Gl=37808,Wl=37809,Xl=37810,ql=37811,Yl=37812,Zl=37813,$l=37814,Kl=37815,jl=37816,Jl=37817,Ql=37818,e0=37819,t0=37820,n0=37821,ka=36492,i0=36494,s0=36495,cd=36283,r0=36284,o0=36285,a0=36286;var Rr=2300,Cr=2301,Wc=2302,Du=2400,Nu=2401,Uu=2402,pm=2500;var ld=0,xc=1,Vo=2,mm=3200,gm=3201;var eh=0,xm=1,us="",It="srgb",Mn="srgb-linear",_c="linear",At="srgb";var tr=7680;var Fu=519,_m=512,ym=513,vm=514,hd=515,Mm=516,bm=517,Sm=518,wm=519,c0=35044,Ys=35048;var Ou="300 es",Oi=2e3,Va=2001,ms=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bu=1234567,_o=Math.PI/180,Ir=180/Math.PI;function qn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function nn(i,e,t){return Math.max(e,Math.min(t,i))}function th(i,e){return(i%e+e)%e}function Tm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Am(i,e,t){return i!==e?(t-i)/(e-i):0}function yo(i,e,t){return(1-t)*i+t*e}function Em(i,e,t,n){return yo(i,e,1-Math.exp(-t*n))}function Rm(i,e=1){return e-Math.abs(th(i,e*2)-e)}function Cm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Im(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Pm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Lm(i,e){return i+Math.random()*(e-i)}function Dm(i){return i*(.5-Math.random())}function Nm(i){i!==void 0&&(Bu=i);let e=Bu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Um(i){return i*_o}function Fm(i){return i*Ir}function Om(i){return(i&i-1)===0&&i!==0}function Bm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function zm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function km(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*m,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*m,a*l);break;case"ZYZ":i.set(c*m,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ci(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function St(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var qi={DEG2RAD:_o,RAD2DEG:Ir,generateUUID:qn,clamp:nn,euclideanModulo:th,mapLinear:Tm,inverseLerp:Am,lerp:yo,damp:Em,pingpong:Rm,smoothstep:Cm,smootherstep:Im,randInt:Pm,randFloat:Lm,randFloatSpread:Dm,seededRandom:Nm,degToRad:Um,radToDeg:Fm,isPowerOfTwo:Om,ceilPowerOfTwo:Bm,floorPowerOfTwo:zm,setQuaternionFromProperEuler:km,normalize:St,denormalize:ci},De=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ot=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=s[0],p=s[3],g=s[6],v=s[1],y=s[4],_=s[7],R=s[2],S=s[5],A=s[8];return r[0]=o*x+a*v+c*R,r[3]=o*p+a*y+c*S,r[6]=o*g+a*_+c*A,r[1]=l*x+h*v+u*R,r[4]=l*p+h*y+u*S,r[7]=l*g+h*_+u*A,r[2]=f*x+d*v+m*R,r[5]=f*p+d*y+m*S,r[8]=f*g+d*_+m*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,m=t*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(s*l-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Xc.makeScale(e,t)),this}rotate(e){return this.premultiply(Xc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Xc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Xc=new ot;function ud(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ao(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Vm(){let i=Ao("canvas");return i.style.display="block",i}var zu={};function mo(i){i in zu||(zu[i]=!0,console.warn(i))}function Hm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Gm(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Wm(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var pt={enabled:!0,workingColorSpace:Mn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===At&&(i.r=Bi(i.r),i.g=Bi(i.g),i.b=Bi(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===At&&(i.r=Mr(i.r),i.g=Mr(i.g),i.b=Mr(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===us?_c:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Mr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ku=[.64,.33,.3,.6,.15,.06],Vu=[.2126,.7152,.0722],Hu=[.3127,.329],Gu=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wu=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);pt.define({[Mn]:{primaries:ku,whitePoint:Hu,transfer:_c,toXYZ:Gu,fromXYZ:Wu,luminanceCoefficients:Vu,workingColorSpaceConfig:{unpackColorSpace:It},outputColorSpaceConfig:{drawingBufferColorSpace:It}},[It]:{primaries:ku,whitePoint:Hu,transfer:At,toXYZ:Gu,fromXYZ:Wu,luminanceCoefficients:Vu,outputColorSpaceConfig:{drawingBufferColorSpace:It}}});var nr,l0=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{nr===void 0&&(nr=Ao("canvas")),nr.width=e.width,nr.height=e.height;let n=nr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=nr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ao("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Bi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Bi(t[n]/255)*255):t[n]=Bi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Xm=0,Ha=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=qn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(qc(s[o].image)):r.push(qc(s[o]))}else r=qc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function qc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?l0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var qm=0,rn=class i extends ms{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Fi,s=Fi,r=Cn,o=_i,a=Xn,c=zi,l=i.DEFAULT_ANISOTROPY,h=us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=qn(),this.name="",this.source=new Ha(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ks:e.x=e.x-Math.floor(e.x);break;case Fi:e.x=e.x<0?0:1;break;case wo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ks:e.y=e.y-Math.floor(e.y);break;case Fi:e.y=e.y<0?0:1;break;case wo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=Qf;rn.DEFAULT_ANISOTROPY=1;var gt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],x=c[2],p=c[6],g=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+p)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,_=(d+1)/2,R=(g+1)/2,S=(h+f)/4,A=(u+x)/4,T=(m+p)/4;return y>_&&y>R?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=S/n,r=A/n):_>R?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=T/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=A/r,s=T/r),this.set(n,s,r,t),this}let v=Math.sqrt((p-m)*(p-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},h0=class extends ms{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new rn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ha(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},hi=class extends h0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ga=class extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var u0=class extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ut=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=x;return}if(u!==x||c!==f||l!==d||h!==m){let p=1-a,g=c*f+l*d+h*m+u*x,v=g>=0?1:-1,y=1-g*g;if(y>Number.EPSILON){let R=Math.sqrt(y),S=Math.atan2(R,g*v);p=Math.sin(p*S)/R,a=Math.sin(a*S)/R}let _=a*v;if(c=c*p+f*_,l=l*p+d*_,h=h*p+m*_,u=u*p+x*_,p===1-a){let R=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=R,l*=R,h*=R,u*=R}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+h*u+c*d-l*f,e[t+1]=c*m+h*f+l*u-a*d,e[t+2]=l*m+h*d+a*f-c*u,e[t+3]=h*m-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Yc.copy(this).projectOnVector(e),this.sub(Yc)}reflect(e){return this.sub(Yc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yc=new U,Xu=new ut,Yn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ri):ri.fromBufferAttribute(r,o),ri.applyMatrix4(e.matrixWorld),this.expandByPoint(ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),oa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),oa.copy(n.boundingBox)),oa.applyMatrix4(e.matrixWorld),this.union(oa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ri),ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(oo),aa.subVectors(this.max,oo),ir.subVectors(e.a,oo),sr.subVectors(e.b,oo),rr.subVectors(e.c,oo),rs.subVectors(sr,ir),os.subVectors(rr,sr),Is.subVectors(ir,rr);let t=[0,-rs.z,rs.y,0,-os.z,os.y,0,-Is.z,Is.y,rs.z,0,-rs.x,os.z,0,-os.x,Is.z,0,-Is.x,-rs.y,rs.x,0,-os.y,os.x,0,-Is.y,Is.x,0];return!Zc(t,ir,sr,rr,aa)||(t=[1,0,0,0,1,0,0,0,1],!Zc(t,ir,sr,rr,aa))?!1:(ca.crossVectors(rs,os),t=[ca.x,ca.y,ca.z],Zc(t,ir,sr,rr,aa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ri=[new U,new U,new U,new U,new U,new U,new U,new U],ri=new U,oa=new Yn,ir=new U,sr=new U,rr=new U,rs=new U,os=new U,Is=new U,oo=new U,aa=new U,ca=new U,Ps=new U;function Zc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ps.fromArray(i,r);let a=s.x*Math.abs(Ps.x)+s.y*Math.abs(Ps.y)+s.z*Math.abs(Ps.z),c=e.dot(Ps),l=t.dot(Ps),h=n.dot(Ps);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Ym=new Yn,ao=new U,$c=new U,On=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ym.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ao.subVectors(e,this.center);let t=ao.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ao,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($c.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ao.copy(e.center).add($c)),this.expandByPoint(ao.copy(e.center).sub($c))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ci=new U,Kc=new U,la=new U,as=new U,jc=new U,ha=new U,Jc=new U,Pr=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ci.copy(this.origin).addScaledVector(this.direction,t),Ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Kc.copy(e).add(t).multiplyScalar(.5),la.copy(t).sub(e).normalize(),as.copy(this.origin).sub(Kc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(la),a=as.dot(this.direction),c=-as.dot(la),l=as.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*c-a,f=o*a-c,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Kc).addScaledVector(la,f),d}intersectSphere(e,t){Ci.subVectors(e.center,this.origin);let n=Ci.dot(this.direction),s=Ci.dot(Ci)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ci)!==null}intersectTriangle(e,t,n,s,r){jc.subVectors(t,e),ha.subVectors(n,e),Jc.crossVectors(jc,ha);let o=this.direction.dot(Jc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;as.subVectors(this.origin,e);let c=a*this.direction.dot(ha.crossVectors(as,ha));if(c<0)return null;let l=a*this.direction.dot(jc.cross(as));if(l<0||c+l>o)return null;let h=-a*as.dot(Jc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nt=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,f,d,m,x,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,f,d,m,x,p)}set(e,t,n,s,r,o,a,c,l,h,u,f,d,m,x,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/or.setFromMatrixColumn(e,0).length(),r=1/or.setFromMatrixColumn(e,1).length(),o=1/or.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,m=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+m*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=m+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,m=l*h,x=l*u;t[0]=f+x*a,t[4]=m*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,m=l*h,x=l*u;t[0]=f-x*a,t[4]=-o*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,m=a*h,x=a*u;t[0]=c*h,t[4]=m*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=x-f*u,t[8]=m*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+m,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*c,d=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zm,e,$m)}lookAt(e,t,n){let s=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),cs.crossVectors(n,Un),cs.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),cs.crossVectors(n,Un)),cs.normalize(),ua.crossVectors(Un,cs),s[0]=cs.x,s[4]=ua.x,s[8]=Un.x,s[1]=cs.y,s[5]=ua.y,s[9]=Un.y,s[2]=cs.z,s[6]=ua.z,s[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],p=n[10],g=n[14],v=n[3],y=n[7],_=n[11],R=n[15],S=s[0],A=s[4],T=s[8],b=s[12],M=s[1],L=s[5],F=s[9],z=s[13],V=s[2],G=s[6],W=s[10],X=s[14],H=s[3],fe=s[7],k=s[11],N=s[15];return r[0]=o*S+a*M+c*V+l*H,r[4]=o*A+a*L+c*G+l*fe,r[8]=o*T+a*F+c*W+l*k,r[12]=o*b+a*z+c*X+l*N,r[1]=h*S+u*M+f*V+d*H,r[5]=h*A+u*L+f*G+d*fe,r[9]=h*T+u*F+f*W+d*k,r[13]=h*b+u*z+f*X+d*N,r[2]=m*S+x*M+p*V+g*H,r[6]=m*A+x*L+p*G+g*fe,r[10]=m*T+x*F+p*W+g*k,r[14]=m*b+x*z+p*X+g*N,r[3]=v*S+y*M+_*V+R*H,r[7]=v*A+y*L+_*G+R*fe,r[11]=v*T+y*F+_*W+R*k,r[15]=v*b+y*z+_*X+R*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],x=e[7],p=e[11],g=e[15];return m*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+x*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+p*(+t*l*u-t*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+g*(-s*a*h-t*c*u+t*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],x=e[13],p=e[14],g=e[15],v=u*p*l-x*f*l+x*c*d-a*p*d-u*c*g+a*f*g,y=m*f*l-h*p*l-m*c*d+o*p*d+h*c*g-o*f*g,_=h*x*l-m*u*l+m*a*d-o*x*d-h*a*g+o*u*g,R=m*u*c-h*x*c-m*a*f+o*x*f+h*a*p-o*u*p,S=t*v+n*y+s*_+r*R;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/S;return e[0]=v*A,e[1]=(x*f*r-u*p*r-x*s*d+n*p*d+u*s*g-n*f*g)*A,e[2]=(a*p*r-x*c*r+x*s*l-n*p*l-a*s*g+n*c*g)*A,e[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*A,e[4]=y*A,e[5]=(h*p*r-m*f*r+m*s*d-t*p*d-h*s*g+t*f*g)*A,e[6]=(m*c*r-o*p*r-m*s*l+t*p*l+o*s*g-t*c*g)*A,e[7]=(o*f*r-h*c*r+h*s*l-t*f*l-o*s*d+t*c*d)*A,e[8]=_*A,e[9]=(m*u*r-h*x*r-m*n*d+t*x*d+h*n*g-t*u*g)*A,e[10]=(o*x*r-m*a*r+m*n*l-t*x*l-o*n*g+t*a*g)*A,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*d-t*a*d)*A,e[12]=R*A,e[13]=(h*x*s-m*u*s+m*n*f-t*x*f-h*n*p+t*u*p)*A,e[14]=(m*a*s-o*x*s-m*n*c+t*x*c+o*n*p-t*a*p)*A,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*f+t*a*f)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,m=r*u,x=o*h,p=o*u,g=a*u,v=c*l,y=c*h,_=c*u,R=n.x,S=n.y,A=n.z;return s[0]=(1-(x+g))*R,s[1]=(d+_)*R,s[2]=(m-y)*R,s[3]=0,s[4]=(d-_)*S,s[5]=(1-(f+g))*S,s[6]=(p+v)*S,s[7]=0,s[8]=(m+y)*A,s[9]=(p-v)*A,s[10]=(1-(f+x))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=or.set(s[0],s[1],s[2]).length(),o=or.set(s[4],s[5],s[6]).length(),a=or.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],oi.copy(this);let l=1/r,h=1/o,u=1/a;return oi.elements[0]*=l,oi.elements[1]*=l,oi.elements[2]*=l,oi.elements[4]*=h,oi.elements[5]*=h,oi.elements[6]*=h,oi.elements[8]*=u,oi.elements[9]*=u,oi.elements[10]*=u,t.setFromRotationMatrix(oi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Oi){let c=this.elements,l=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),d,m;if(a===Oi)d=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Va)d=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Oi){let c=this.elements,l=1/(t-e),h=1/(n-s),u=1/(o-r),f=(t+e)*l,d=(n+s)*h,m,x;if(a===Oi)m=(o+r)*u,x=-2*u;else if(a===Va)m=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},or=new U,oi=new nt,Zm=new U(0,0,0),$m=new U(1,1,1),cs=new U,ua=new U,Un=new U,qu=new nt,Yu=new ut,fn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(nn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-nn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(nn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-nn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(nn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-nn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return qu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yu.setFromEuler(this),this.setFromQuaternion(Yu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var Wa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Km=0,Zu=new U,ar=new ut,Ii=new nt,fa=new U,co=new U,jm=new U,Jm=new ut,$u=new U(1,0,0),Ku=new U(0,1,0),ju=new U(0,0,1),Ju={type:"added"},Qm={type:"removed"},cr={type:"childadded",child:null},Qc={type:"childremoved",child:null},yt=class i extends ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new fn,n=new ut,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new nt},normalMatrix:{value:new ot}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.multiply(ar),this}rotateOnWorldAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.premultiply(ar),this}rotateX(e){return this.rotateOnAxis($u,e)}rotateY(e){return this.rotateOnAxis(Ku,e)}rotateZ(e){return this.rotateOnAxis(ju,e)}translateOnAxis(e,t){return Zu.copy(e).applyQuaternion(this.quaternion),this.position.add(Zu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($u,e)}translateY(e){return this.translateOnAxis(Ku,e)}translateZ(e){return this.translateOnAxis(ju,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fa.copy(e):fa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),co.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(co,fa,this.up):Ii.lookAt(fa,co,this.up),this.quaternion.setFromRotationMatrix(Ii),s&&(Ii.extractRotation(s.matrixWorld),ar.setFromRotationMatrix(Ii),this.quaternion.premultiply(ar.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ju),cr.child=e,this.dispatchEvent(cr),cr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qm),Qc.child=e,this.dispatchEvent(Qc),Qc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ju),cr.child=e,this.dispatchEvent(cr),cr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(co,e,jm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(co,Jm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};yt.DEFAULT_UP=new U(0,1,0);yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ai=new U,Pi=new U,el=new U,Li=new U,lr=new U,hr=new U,Qu=new U,tl=new U,nl=new U,il=new U,sl=new gt,rl=new gt,ol=new gt,Bs=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ai.subVectors(e,t),s.cross(ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ai.subVectors(s,t),Pi.subVectors(n,t),el.subVectors(e,t);let o=ai.dot(ai),a=ai.dot(Pi),c=ai.dot(el),l=Pi.dot(Pi),h=Pi.dot(el),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,m=(o*h-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Li)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Li.x),c.addScaledVector(o,Li.y),c.addScaledVector(a,Li.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return sl.setScalar(0),rl.setScalar(0),ol.setScalar(0),sl.fromBufferAttribute(e,t),rl.fromBufferAttribute(e,n),ol.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(sl,r.x),o.addScaledVector(rl,r.y),o.addScaledVector(ol,r.z),o}static isFrontFacing(e,t,n,s){return ai.subVectors(n,t),Pi.subVectors(e,t),ai.cross(Pi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ai.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),ai.cross(Pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;lr.subVectors(s,n),hr.subVectors(r,n),tl.subVectors(e,n);let c=lr.dot(tl),l=hr.dot(tl);if(c<=0&&l<=0)return t.copy(n);nl.subVectors(e,s);let h=lr.dot(nl),u=hr.dot(nl);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(lr,o);il.subVectors(e,r);let d=lr.dot(il),m=hr.dot(il);if(m>=0&&d<=m)return t.copy(r);let x=d*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(hr,a);let p=h*m-d*u;if(p<=0&&u-h>=0&&d-m>=0)return Qu.subVectors(r,s),a=(u-h)/(u-h+(d-m)),t.copy(s).addScaledVector(Qu,a);let g=1/(p+x+f);return o=x*g,a=f*g,t.copy(n).addScaledVector(lr,o).addScaledVector(hr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ls={h:0,s:0,l:0},da={h:0,s:0,l:0};function al(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=It){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=pt.workingColorSpace){if(e=th(e,1),t=nn(t,0,1),n=nn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=al(o,r,e+1/3),this.g=al(o,r,e),this.b=al(o,r,e-1/3)}return pt.toWorkingColorSpace(this,s),this}setStyle(e,t=It){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=It){let n=fd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}copyLinearToSRGB(e){return this.r=Mr(e.r),this.g=Mr(e.g),this.b=Mr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=It){return pt.fromWorkingColorSpace(yn.copy(this),e),Math.round(nn(yn.r*255,0,255))*65536+Math.round(nn(yn.g*255,0,255))*256+Math.round(nn(yn.b*255,0,255))}getHexString(e=It){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.fromWorkingColorSpace(yn.copy(this),t);let n=yn.r,s=yn.g,r=yn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=pt.workingColorSpace){return pt.fromWorkingColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=It){pt.fromWorkingColorSpace(yn.copy(this),e);let t=yn.r,n=yn.g,s=yn.b;return e!==It?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ls),this.setHSL(ls.h+e,ls.s+t,ls.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ls),e.getHSL(da);let n=yo(ls.h,da.h,t),s=yo(ls.s,da.s,t),r=yo(ls.l,da.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new Ge;Ge.NAMES=fd;var e1=0,In=class extends ms{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:e1++}),this.uuid=qn(),this.name="",this.blending=yr,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tl,this.blendDst=Al,this.blendEquation=Os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tr,this.stencilZFail=tr,this.stencilZPass=tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==yr&&(n.blending=this.blending),this.side!==yi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Tl&&(n.blendSrc=this.blendSrc),this.blendDst!==Al&&(n.blendDst=this.blendDst),this.blendEquation!==Os&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Sr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==tr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==tr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==tr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Nt=class extends In{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=W0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ht=new U,pa=new De,Dt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=c0,this.updateRanges=[],this.gpuType=li,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)pa.fromBufferAttribute(this,t),pa.applyMatrix3(e),this.setXY(t,pa.x,pa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ci(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=St(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ci(t,this.array)),t}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ci(t,this.array)),t}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ci(t,this.array)),t}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ci(t,this.array)),t}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array),r=St(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==c0&&(e.usage=this.usage),e}};var Xa=class extends Dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var qa=class extends Dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var et=class extends Dt{constructor(e,t,n){super(new Float32Array(e),t,n)}},t1=0,Wn=new nt,cl=new yt,ur=new U,Fn=new Yn,lo=new Yn,tn=new U,vt=class i extends ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:t1++}),this.uuid=qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ud(e)?qa:Xa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ot().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,n){return Wn.makeTranslation(e,t,n),this.applyMatrix4(Wn),this}scale(e,t,n){return Wn.makeScale(e,t,n),this.applyMatrix4(Wn),this}lookAt(e){return cl.lookAt(e),cl.updateMatrix(),this.applyMatrix4(cl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new et(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new On);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];lo.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(Fn.min,lo.min),Fn.expandByPoint(tn),tn.addVectors(Fn.max,lo.max),Fn.expandByPoint(tn)):(Fn.expandByPoint(lo.min),Fn.expandByPoint(lo.max))}Fn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)tn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(tn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)tn.fromBufferAttribute(a,l),c&&(ur.fromBufferAttribute(e,l),tn.add(ur)),s=Math.max(s,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<n.count;T++)a[T]=new U,c[T]=new U;let l=new U,h=new U,u=new U,f=new De,d=new De,m=new De,x=new U,p=new U;function g(T,b,M){l.fromBufferAttribute(n,T),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,T),d.fromBufferAttribute(r,b),m.fromBufferAttribute(r,M),h.sub(l),u.sub(l),d.sub(f),m.sub(f);let L=1/(d.x*m.y-m.x*d.y);isFinite(L)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(L),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(L),a[T].add(x),a[b].add(x),a[M].add(x),c[T].add(p),c[b].add(p),c[M].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let T=0,b=v.length;T<b;++T){let M=v[T],L=M.start,F=M.count;for(let z=L,V=L+F;z<V;z+=3)g(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let y=new U,_=new U,R=new U,S=new U;function A(T){R.fromBufferAttribute(s,T),S.copy(R);let b=a[T];y.copy(b),y.sub(R.multiplyScalar(R.dot(b))).normalize(),_.crossVectors(S,b);let L=_.dot(c[T])<0?-1:1;o.setXYZW(T,y.x,y.y,y.z,L)}for(let T=0,b=v.length;T<b;++T){let M=v[T],L=M.start,F=M.count;for(let z=L,V=L+F;z<V;z+=3)A(e.getX(z+0)),A(e.getX(z+1)),A(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,o=new U,a=new U,c=new U,l=new U,h=new U,u=new U;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),x=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)tn.fromBufferAttribute(e,t),tn.normalize(),e.setXYZ(t,tn.x,tn.y,tn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,m=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let g=0;g<h;g++)f[m++]=l[d++]}return new Dt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ef=new nt,Ls=new Pr,ma=new On,tf=new U,ga=new U,xa=new U,_a=new U,ll=new U,ya=new U,nf=new U,va=new U,ht=class extends yt{constructor(e=new vt,t=new Nt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ya.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(ll.fromBufferAttribute(u,e),o?ya.addScaledVector(ll,h):ya.addScaledVector(ll.sub(t),h))}t.add(ya)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(r),Ls.copy(e.ray).recast(e.near),!(ma.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(ma,tf)===null||Ls.origin.distanceToSquared(tf)>(e.far-e.near)**2))&&(ef.copy(r).invert(),Ls.copy(e.ray).applyMatrix4(ef),!(n.boundingBox!==null&&Ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ls)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let p=f[m],g=o[p.materialIndex],v=Math.max(p.start,d.start),y=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let _=v,R=y;_<R;_+=3){let S=a.getX(_),A=a.getX(_+1),T=a.getX(_+2);s=Ma(this,g,e,n,l,h,u,S,A,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let v=a.getX(p),y=a.getX(p+1),_=a.getX(p+2);s=Ma(this,o,e,n,l,h,u,v,y,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let p=f[m],g=o[p.materialIndex],v=Math.max(p.start,d.start),y=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let _=v,R=y;_<R;_+=3){let S=_,A=_+1,T=_+2;s=Ma(this,g,e,n,l,h,u,S,A,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let v=p,y=p+1,_=p+2;s=Ma(this,o,e,n,l,h,u,v,y,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function n1(i,e,t,n,s,r,o,a){let c;if(e.side===sn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===yi,a),c===null)return null;va.copy(a),va.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(va);return l<t.near||l>t.far?null:{distance:l,point:va.clone(),object:i}}function Ma(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,ga),i.getVertexPosition(c,xa),i.getVertexPosition(l,_a);let h=n1(i,e,t,n,ga,xa,_a,nf);if(h){let u=new U;Bs.getBarycoord(nf,ga,xa,_a,u),s&&(h.uv=Bs.getInterpolatedAttribute(s,a,c,l,u,new De)),r&&(h.uv1=Bs.getInterpolatedAttribute(r,a,c,l,u,new De)),o&&(h.normal=Bs.getInterpolatedAttribute(o,a,c,l,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new U,materialIndex:0};Bs.getNormal(ga,xa,_a,f.normal),h.face=f,h.barycoord=u}return h}var ui=class i extends vt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new et(l,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(u,2));function m(x,p,g,v,y,_,R,S,A,T,b){let M=_/A,L=R/T,F=_/2,z=R/2,V=S/2,G=A+1,W=T+1,X=0,H=0,fe=new U;for(let k=0;k<W;k++){let N=k*L-z;for(let te=0;te<G;te++){let he=te*M-F;fe[x]=he*v,fe[p]=N*y,fe[g]=V,l.push(fe.x,fe.y,fe.z),fe[x]=0,fe[p]=0,fe[g]=S>0?1:-1,h.push(fe.x,fe.y,fe.z),u.push(te/A),u.push(1-k/T),X+=1}}for(let k=0;k<T;k++)for(let N=0;N<A;N++){let te=f+N+G*k,he=f+N+G*(k+1),B=f+(N+1)+G*(k+1),J=f+(N+1)+G*k;c.push(te,he,J),c.push(he,B,J),H+=6}a.addGroup(d,H,b),d+=H,f+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Lr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function An(i){let e={};for(let t=0;t<i.length;t++){let n=Lr(i[t]);for(let s in n)e[s]=n[s]}return e}function i1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function dd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var s1={clone:Lr,merge:An},r1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,o1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wt=class extends In{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=r1,this.fragmentShader=o1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Lr(e.uniforms),this.uniformsGroups=i1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Dr=class extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=Oi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},hs=new U,sf=new De,rf=new De,Zt=class extends Dr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ir*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_o*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ir*2*Math.atan(Math.tan(_o*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hs.x,hs.y).multiplyScalar(-e/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hs.x,hs.y).multiplyScalar(-e/hs.z)}getViewSize(e,t){return this.getViewBounds(e,sf,rf),t.subVectors(rf,sf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_o*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fr=-90,dr=1,f0=class extends yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zt(fr,dr,e,t);s.layers=this.layers,this.add(s);let r=new Zt(fr,dr,e,t);r.layers=this.layers,this.add(r);let o=new Zt(fr,dr,e,t);o.layers=this.layers,this.add(o);let a=new Zt(fr,dr,e,t);a.layers=this.layers,this.add(a);let c=new Zt(fr,dr,e,t);c.layers=this.layers,this.add(c);let l=new Zt(fr,dr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Oi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Va)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ya=class extends rn{constructor(e,t,n,s,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:wr,super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},d0=class extends hi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ya(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Cn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ui(5,5,5),r=new Wt({name:"CubemapFromEquirect",uniforms:Lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:ds});r.uniforms.tEquirect.value=t;let o=new ht(s,r),a=t.minFilter;return t.minFilter===_i&&(t.minFilter=Cn),new f0(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},hl=new U,a1=new U,c1=new ot,Ui=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=hl.subVectors(n,t).cross(a1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(hl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||c1.getNormalMatrix(e),s=this.coplanarPoint(hl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ds=new On,ba=new U,Eo=class{constructor(e=new Ui,t=new Ui,n=new Ui,s=new Ui,r=new Ui,o=new Ui){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Oi){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],m=s[9],x=s[10],p=s[11],g=s[12],v=s[13],y=s[14],_=s[15];if(n[0].setComponents(c-r,f-l,p-d,_-g).normalize(),n[1].setComponents(c+r,f+l,p+d,_+g).normalize(),n[2].setComponents(c+o,f+h,p+m,_+v).normalize(),n[3].setComponents(c-o,f-h,p-m,_-v).normalize(),n[4].setComponents(c-a,f-u,p-x,_-y).normalize(),t===Oi)n[5].setComponents(c+a,f+u,p+x,_+y).normalize();else if(t===Va)n[5].setComponents(a,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ds)}intersectsSprite(e){return Ds.center.set(0,0,0),Ds.radius=.7071067811865476,Ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ds)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ba.x=s.normal.x>0?e.max.x:e.min.x,ba.y=s.normal.y>0?e.max.y:e.min.y,ba.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ba)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function pd(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function l1(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Xt=class i extends vt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],m=[],x=[],p=[];for(let g=0;g<h;g++){let v=g*f-o;for(let y=0;y<l;y++){let _=y*u-r;m.push(_,-v,0),x.push(0,0,1),p.push(y/a),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let v=0;v<a;v++){let y=v+l*g,_=v+l*(g+1),R=v+1+l*(g+1),S=v+1+l*g;d.push(y,_,S),d.push(_,R,S)}this.setIndex(d),this.setAttribute("position",new et(m,3)),this.setAttribute("normal",new et(x,3)),this.setAttribute("uv",new et(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},h1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,u1=`#ifdef USE_ALPHAHASH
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
#endif`,f1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,d1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,p1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,m1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,g1=`#ifdef USE_AOMAP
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
#endif`,x1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_1=`#ifdef USE_BATCHING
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
#endif`,y1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,v1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,M1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,b1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,S1=`#ifdef USE_IRIDESCENCE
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
#endif`,w1=`#ifdef USE_BUMPMAP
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
#endif`,T1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,A1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,E1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,R1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,C1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,I1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,P1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,L1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,D1=`#define PI 3.141592653589793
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
} // validated`,N1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,U1=`vec3 transformedNormal = objectNormal;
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
#endif`,F1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,O1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,B1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,z1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,k1="gl_FragColor = linearToOutputTexel( gl_FragColor );",V1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,H1=`#ifdef USE_ENVMAP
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
#endif`,G1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,W1=`#ifdef USE_ENVMAP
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
#endif`,X1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,q1=`#ifdef USE_ENVMAP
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
#endif`,Y1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Z1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,K1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,j1=`#ifdef USE_GRADIENTMAP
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
}`,J1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Q1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tg=`uniform bool receiveShadow;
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
#endif`,ng=`#ifdef USE_ENVMAP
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
#endif`,ig=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ag=`PhysicalMaterial material;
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
#endif`,cg=`struct PhysicalMaterial {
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
}`,lg=`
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
#endif`,hg=`#if defined( RE_IndirectDiffuse )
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
#endif`,ug=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_g=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yg=`#if defined( USE_POINTS_UV )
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
#endif`,vg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tg=`#ifdef USE_MORPHTARGETS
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
#endif`,Ag=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Eg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Lg=`#ifdef USE_NORMALMAP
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
#endif`,Dg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ng=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ug=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Og=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zg=`float getShadowMask() {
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
}`,$g=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kg=`#ifdef USE_SKINNING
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
#endif`,jg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jg=`#ifdef USE_SKINNING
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
#endif`,Qg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,e2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,t2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,n2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,i2=`#ifdef USE_TRANSMISSION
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
#endif`,s2=`#ifdef USE_TRANSMISSION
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
#endif`,r2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,l2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,h2=`uniform sampler2D t2D;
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
}`,u2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,d2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m2=`#include <common>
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
}`,g2=`#if DEPTH_PACKING == 3200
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
}`,x2=`#define DISTANCE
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
}`,_2=`#define DISTANCE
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
}`,y2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,v2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M2=`uniform float scale;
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
}`,b2=`uniform vec3 diffuse;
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
}`,S2=`#include <common>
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
}`,w2=`uniform vec3 diffuse;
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
}`,T2=`#define LAMBERT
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
}`,A2=`#define LAMBERT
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
}`,E2=`#define MATCAP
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
}`,R2=`#define MATCAP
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
}`,C2=`#define NORMAL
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
}`,I2=`#define NORMAL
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
}`,P2=`#define PHONG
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
}`,L2=`#define PHONG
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
}`,D2=`#define STANDARD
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
}`,N2=`#define STANDARD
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
}`,U2=`#define TOON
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
}`,F2=`#define TOON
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
}`,O2=`uniform float size;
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
}`,B2=`uniform vec3 diffuse;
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
}`,z2=`#include <common>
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
}`,k2=`uniform vec3 color;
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
}`,V2=`uniform float rotation;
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
}`,H2=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:h1,alphahash_pars_fragment:u1,alphamap_fragment:f1,alphamap_pars_fragment:d1,alphatest_fragment:p1,alphatest_pars_fragment:m1,aomap_fragment:g1,aomap_pars_fragment:x1,batching_pars_vertex:_1,batching_vertex:y1,begin_vertex:v1,beginnormal_vertex:M1,bsdfs:b1,iridescence_fragment:S1,bumpmap_pars_fragment:w1,clipping_planes_fragment:T1,clipping_planes_pars_fragment:A1,clipping_planes_pars_vertex:E1,clipping_planes_vertex:R1,color_fragment:C1,color_pars_fragment:I1,color_pars_vertex:P1,color_vertex:L1,common:D1,cube_uv_reflection_fragment:N1,defaultnormal_vertex:U1,displacementmap_pars_vertex:F1,displacementmap_vertex:O1,emissivemap_fragment:B1,emissivemap_pars_fragment:z1,colorspace_fragment:k1,colorspace_pars_fragment:V1,envmap_fragment:H1,envmap_common_pars_fragment:G1,envmap_pars_fragment:W1,envmap_pars_vertex:X1,envmap_physical_pars_fragment:ng,envmap_vertex:q1,fog_vertex:Y1,fog_pars_vertex:Z1,fog_fragment:$1,fog_pars_fragment:K1,gradientmap_pars_fragment:j1,lightmap_pars_fragment:J1,lights_lambert_fragment:Q1,lights_lambert_pars_fragment:eg,lights_pars_begin:tg,lights_toon_fragment:ig,lights_toon_pars_fragment:sg,lights_phong_fragment:rg,lights_phong_pars_fragment:og,lights_physical_fragment:ag,lights_physical_pars_fragment:cg,lights_fragment_begin:lg,lights_fragment_maps:hg,lights_fragment_end:ug,logdepthbuf_fragment:fg,logdepthbuf_pars_fragment:dg,logdepthbuf_pars_vertex:pg,logdepthbuf_vertex:mg,map_fragment:gg,map_pars_fragment:xg,map_particle_fragment:_g,map_particle_pars_fragment:yg,metalnessmap_fragment:vg,metalnessmap_pars_fragment:Mg,morphinstance_vertex:bg,morphcolor_vertex:Sg,morphnormal_vertex:wg,morphtarget_pars_vertex:Tg,morphtarget_vertex:Ag,normal_fragment_begin:Eg,normal_fragment_maps:Rg,normal_pars_fragment:Cg,normal_pars_vertex:Ig,normal_vertex:Pg,normalmap_pars_fragment:Lg,clearcoat_normal_fragment_begin:Dg,clearcoat_normal_fragment_maps:Ng,clearcoat_pars_fragment:Ug,iridescence_pars_fragment:Fg,opaque_fragment:Og,packing:Bg,premultiplied_alpha_fragment:zg,project_vertex:kg,dithering_fragment:Vg,dithering_pars_fragment:Hg,roughnessmap_fragment:Gg,roughnessmap_pars_fragment:Wg,shadowmap_pars_fragment:Xg,shadowmap_pars_vertex:qg,shadowmap_vertex:Yg,shadowmask_pars_fragment:Zg,skinbase_vertex:$g,skinning_pars_vertex:Kg,skinning_vertex:jg,skinnormal_vertex:Jg,specularmap_fragment:Qg,specularmap_pars_fragment:e2,tonemapping_fragment:t2,tonemapping_pars_fragment:n2,transmission_fragment:i2,transmission_pars_fragment:s2,uv_pars_fragment:r2,uv_pars_vertex:o2,uv_vertex:a2,worldpos_vertex:c2,background_vert:l2,background_frag:h2,backgroundCube_vert:u2,backgroundCube_frag:f2,cube_vert:d2,cube_frag:p2,depth_vert:m2,depth_frag:g2,distanceRGBA_vert:x2,distanceRGBA_frag:_2,equirect_vert:y2,equirect_frag:v2,linedashed_vert:M2,linedashed_frag:b2,meshbasic_vert:S2,meshbasic_frag:w2,meshlambert_vert:T2,meshlambert_frag:A2,meshmatcap_vert:E2,meshmatcap_frag:R2,meshnormal_vert:C2,meshnormal_frag:I2,meshphong_vert:P2,meshphong_frag:L2,meshphysical_vert:D2,meshphysical_frag:N2,meshtoon_vert:U2,meshtoon_frag:F2,points_vert:O2,points_frag:B2,shadow_vert:z2,shadow_frag:k2,sprite_vert:V2,sprite_frag:H2},Oe={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},xi={basic:{uniforms:An([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:An([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Ge(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:An([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:An([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:An([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new Ge(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:An([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:An([Oe.points,Oe.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:An([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:An([Oe.common,Oe.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:An([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:An([Oe.sprite,Oe.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:An([Oe.common,Oe.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:An([Oe.lights,Oe.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};xi.physical={uniforms:An([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var Sa={r:0,b:0,g:0},Ns=new fn,G2=new nt;function W2(i,e,t,n,s,r,o){let a=new Ge(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function m(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function x(v){let y=!1,_=m(v);_===null?g(a,c):_&&_.isColor&&(g(_,1),y=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(v,y){let _=m(y);_&&(_.isCubeTexture||_.mapping===gc)?(h===void 0&&(h=new ht(new ui(1,1,1),new Wt({name:"BackgroundCubeMaterial",uniforms:Lr(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ns.copy(y.backgroundRotation),Ns.x*=-1,Ns.y*=-1,Ns.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ns.y*=-1,Ns.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(G2.makeRotationFromEuler(Ns)),h.material.toneMapped=pt.getTransfer(_.colorSpace)!==At,(u!==_||f!==_.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ht(new Xt(2,2),new Wt({name:"BackgroundMaterial",uniforms:Lr(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=pt.getTransfer(_.colorSpace)!==At,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,y){v.getRGB(Sa,dd(i)),n.buffers.color.setClear(Sa.r,Sa.g,Sa.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),c=y,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,g(a,c)},render:x,addToRenderList:p}}function X2(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(M,L,F,z,V){let G=!1,W=u(z,F,L);r!==W&&(r=W,l(r.object)),G=d(M,z,F,V),G&&m(M,z,F,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,_(M,L,F,z),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,L,F){let z=F.wireframe===!0,V=n[M.id];V===void 0&&(V={},n[M.id]=V);let G=V[L.id];G===void 0&&(G={},V[L.id]=G);let W=G[z];return W===void 0&&(W=f(c()),G[z]=W),W}function f(M){let L=[],F=[],z=[];for(let V=0;V<t;V++)L[V]=0,F[V]=0,z[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:z,object:M,attributes:{},index:null}}function d(M,L,F,z){let V=r.attributes,G=L.attributes,W=0,X=F.getAttributes();for(let H in X)if(X[H].location>=0){let k=V[H],N=G[H];if(N===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(N=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(N=M.instanceColor)),k===void 0||k.attribute!==N||N&&k.data!==N.data)return!0;W++}return r.attributesNum!==W||r.index!==z}function m(M,L,F,z){let V={},G=L.attributes,W=0,X=F.getAttributes();for(let H in X)if(X[H].location>=0){let k=G[H];k===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(k=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(k=M.instanceColor));let N={};N.attribute=k,k&&k.data&&(N.data=k.data),V[H]=N,W++}r.attributes=V,r.attributesNum=W,r.index=z}function x(){let M=r.newAttributes;for(let L=0,F=M.length;L<F;L++)M[L]=0}function p(M){g(M,0)}function g(M,L){let F=r.newAttributes,z=r.enabledAttributes,V=r.attributeDivisors;F[M]=1,z[M]===0&&(i.enableVertexAttribArray(M),z[M]=1),V[M]!==L&&(i.vertexAttribDivisor(M,L),V[M]=L)}function v(){let M=r.newAttributes,L=r.enabledAttributes;for(let F=0,z=L.length;F<z;F++)L[F]!==M[F]&&(i.disableVertexAttribArray(F),L[F]=0)}function y(M,L,F,z,V,G,W){W===!0?i.vertexAttribIPointer(M,L,F,V,G):i.vertexAttribPointer(M,L,F,z,V,G)}function _(M,L,F,z){x();let V=z.attributes,G=F.getAttributes(),W=L.defaultAttributeValues;for(let X in G){let H=G[X];if(H.location>=0){let fe=V[X];if(fe===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(fe=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(fe=M.instanceColor)),fe!==void 0){let k=fe.normalized,N=fe.itemSize,te=e.get(fe);if(te===void 0)continue;let he=te.buffer,B=te.type,J=te.bytesPerElement,ae=B===i.INT||B===i.UNSIGNED_INT||fe.gpuType===Y0;if(fe.isInterleavedBufferAttribute){let re=fe.data,Me=re.stride,Q=fe.offset;if(re.isInstancedInterleavedBuffer){for(let de=0;de<H.locationSize;de++)g(H.location+de,re.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let de=0;de<H.locationSize;de++)p(H.location+de);i.bindBuffer(i.ARRAY_BUFFER,he);for(let de=0;de<H.locationSize;de++)y(H.location+de,N/H.locationSize,B,k,Me*J,(Q+N/H.locationSize*de)*J,ae)}else{if(fe.isInstancedBufferAttribute){for(let re=0;re<H.locationSize;re++)g(H.location+re,fe.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let re=0;re<H.locationSize;re++)p(H.location+re);i.bindBuffer(i.ARRAY_BUFFER,he);for(let re=0;re<H.locationSize;re++)y(H.location+re,N/H.locationSize,B,k,N*J,N/H.locationSize*re*J,ae)}}else if(W!==void 0){let k=W[X];if(k!==void 0)switch(k.length){case 2:i.vertexAttrib2fv(H.location,k);break;case 3:i.vertexAttrib3fv(H.location,k);break;case 4:i.vertexAttrib4fv(H.location,k);break;default:i.vertexAttrib1fv(H.location,k)}}}}v()}function R(){T();for(let M in n){let L=n[M];for(let F in L){let z=L[F];for(let V in z)h(z[V].object),delete z[V];delete L[F]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;let L=n[M.id];for(let F in L){let z=L[F];for(let V in z)h(z[V].object),delete z[V];delete L[F]}delete n[M.id]}function A(M){for(let L in n){let F=n[L];if(F[M.id]===void 0)continue;let z=F[M.id];for(let V in z)h(z[V].object),delete z[V];delete F[M.id]}}function T(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:b,dispose:R,releaseStatesOfGeometry:S,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function q2(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Y2(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Xn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let T=A===qs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==zi&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==li&&!T)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=m>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:R,maxSamples:S}}function Z2(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Ui,a=new ot,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):l();else{let v=r?0:n,y=v*4,_=g.clippingState||null;c.value=_,_=h(m,f,y,d);for(let R=0;R!==y;++R)_[R]=t[R];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=c.value,m!==!0||p===null){let g=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let y=0,_=d;y!==x;++y,_+=4)o.copy(u[y]).applyMatrix4(v,a),o.normal.toArray(p,_),p[_+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function $2(i){let e=new WeakMap;function t(o,a){return a===Nl?o.mapping=wr:a===Ul&&(o.mapping=Tr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Nl||a===Ul)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new d0(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Nr=class extends Dr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},xr=4,of=[.125,.215,.35,.446,.526,.582],zs=20,ul=new Nr,af=new Ge,fl=null,dl=0,pl=0,ml=!1,Fs=(1+Math.sqrt(5))/2,pr=1/Fs,cf=[new U(-Fs,pr,0),new U(Fs,pr,0),new U(-pr,0,Fs),new U(pr,0,Fs),new U(0,Fs,-pr),new U(0,Fs,pr),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Ur=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){fl=this._renderer.getRenderTarget(),dl=this._renderer.getActiveCubeFace(),pl=this._renderer.getActiveMipmapLevel(),ml=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(fl,dl,pl),this._renderer.xr.enabled=ml,e.scissorTest=!1,wa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===wr||e.mapping===Tr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),fl=this._renderer.getRenderTarget(),dl=this._renderer.getActiveCubeFace(),pl=this._renderer.getActiveMipmapLevel(),ml=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:qs,format:Xn,colorSpace:Mn,depthBuffer:!1},s=lf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=K2(r)),this._blurMaterial=j2(r,e,t)}return s}_compileMaterial(e){let t=new ht(this._lodPlanes[0],e);this._renderer.compile(t,ul)}_sceneToCubeUV(e,t,n,s){let a=new Zt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(af),h.toneMapping=ps,h.autoClear=!1;let d=new Nt({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),m=new ht(new ui,d),x=!1,p=e.background;p?p.isColor&&(d.color.copy(p),e.background=null,x=!0):(d.color.copy(af),x=!0);for(let g=0;g<6;g++){let v=g%3;v===0?(a.up.set(0,c[g],0),a.lookAt(l[g],0,0)):v===1?(a.up.set(0,0,c[g]),a.lookAt(0,l[g],0)):(a.up.set(0,c[g],0),a.lookAt(0,0,l[g]));let y=this._cubeSize;wa(s,v*y,g>2?y:0,y,y),h.setRenderTarget(s),x&&h.render(m,a),h.render(e,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===wr||e.mapping===Tr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=uf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ht(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;wa(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,ul)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=cf[(s-r-1)%cf.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ht(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*zs-1),x=r/m,p=isFinite(r)?1+Math.floor(h*x):zs;p>zs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${zs}`);let g=[],v=0;for(let A=0;A<zs;++A){let T=A/x,b=Math.exp(-T*T/2);g.push(b),A===0?v+=b:A<p&&(v+=2*b)}for(let A=0;A<g.length;A++)g[A]=g[A]/v;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=g,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=m,f.mipInt.value=y-n;let _=this._sizeLods[s],R=3*_*(s>y-xr?s-y+xr:0),S=4*(this._cubeSize-_);wa(t,R,S,3*_,2*_),c.setRenderTarget(t),c.render(u,ul)}};function K2(i){let e=[],t=[],n=[],s=i,r=i-xr+1+of.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-xr?c=of[o-i+xr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,p=2,g=1,v=new Float32Array(x*m*d),y=new Float32Array(p*m*d),_=new Float32Array(g*m*d);for(let S=0;S<d;S++){let A=S%3*2/3-1,T=S>2?0:-1,b=[A,T,0,A+2/3,T,0,A+2/3,T+1,0,A,T,0,A+2/3,T+1,0,A,T+1,0];v.set(b,x*m*S),y.set(f,p*m*S);let M=[S,S,S,S,S,S];_.set(M,g*m*S)}let R=new vt;R.setAttribute("position",new Dt(v,x)),R.setAttribute("uv",new Dt(y,p)),R.setAttribute("faceIndex",new Dt(_,g)),e.push(R),s>xr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function lf(i,e,t){let n=new hi(i,e,t);return n.texture.mapping=gc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function wa(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function j2(i,e,t){let n=new Float32Array(zs),s=new U(0,1,0);return new Wt({name:"SphericalGaussianBlur",defines:{n:zs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:nh(),fragmentShader:`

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
		`,blending:ds,depthTest:!1,depthWrite:!1})}function hf(){return new Wt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nh(),fragmentShader:`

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
		`,blending:ds,depthTest:!1,depthWrite:!1})}function uf(){return new Wt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ds,depthTest:!1,depthWrite:!1})}function nh(){return`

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
	`}function J2(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Nl||c===Ul,h=c===wr||c===Tr;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Ur(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Ur(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Q2(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&mo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function e3(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);for(let m in f.morphAttributes){let x=f.morphAttributes[m];for(let p=0,g=x.length;p<g;p++)e.remove(x[p])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let m in f)e.update(f[m],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let m in d){let x=d[m];for(let p=0,g=x.length;p<g;p++)e.update(x[p],i.ARRAY_BUFFER)}}function l(u){let f=[],d=u.index,m=u.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let y=0,_=v.length;y<_;y+=3){let R=v[y+0],S=v[y+1],A=v[y+2];f.push(R,S,S,A,A,R)}}else if(m!==void 0){let v=m.array;x=m.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let R=y+0,S=y+1,A=y+2;f.push(R,S,S,A,A,R)}}else return;let p=new(ud(f)?qa:Xa)(f,1);p.version=x;let g=r.get(u);g&&e.remove(g),r.set(u,p)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function t3(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*o,m),t.update(d,n,m))}function h(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let p=0;for(let g=0;g<m;g++)p+=d[g];t.update(p,n,1)}function u(f,d,m,x){if(m===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<f.length;g++)l(f[g]/o,d[g],x[g]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,m);let g=0;for(let v=0;v<m;v++)g+=d[v]*x[v];t.update(g,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function n3(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function i3(i,e,t){let n=new WeakMap,s=new gt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let b=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;d===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,R=1;_>e.maxTextureSize&&(R=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let S=new Float32Array(_*R*4*u),A=new Ga(S,_,R,u);A.type=li,A.needsUpdate=!0;let T=y*4;for(let M=0;M<u;M++){let L=p[M],F=g[M],z=v[M],V=_*R*4*M;for(let G=0;G<L.count;G++){let W=G*T;d===!0&&(s.fromBufferAttribute(L,G),S[V+W+0]=s.x,S[V+W+1]=s.y,S[V+W+2]=s.z,S[V+W+3]=0),m===!0&&(s.fromBufferAttribute(F,G),S[V+W+4]=s.x,S[V+W+5]=s.y,S[V+W+6]=s.z,S[V+W+7]=0),x===!0&&(s.fromBufferAttribute(z,G),S[V+W+8]=s.x,S[V+W+9]=s.y,S[V+W+10]=s.z,S[V+W+11]=z.itemSize===4?s.w:1)}}f={count:u,texture:A,size:new De(_,R)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function s3(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Fr=class extends rn{constructor(e,t,n,s,r,o,a,c,l,h=vr){if(h!==vr&&h!==Er)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===vr&&(n=ki),n===void 0&&h===Er&&(n=Ar),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:vn,this.minFilter=c!==void 0?c:vn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},md=new rn,ff=new Fr(1,1),gd=new Ga,xd=new u0,_d=new Ya,df=[],pf=[],mf=new Float32Array(16),gf=new Float32Array(9),xf=new Float32Array(4);function Gr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=df[s];if(r===void 0&&(r=new Float32Array(s),df[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function $t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function yc(i,e){let t=pf[e];t===void 0&&(t=new Int32Array(e),pf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function r3(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function o3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2fv(this.addr,e),Kt(t,e)}}function a3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;i.uniform3fv(this.addr,e),Kt(t,e)}}function c3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4fv(this.addr,e),Kt(t,e)}}function l3(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if($t(t,n))return;xf.set(n),i.uniformMatrix2fv(this.addr,!1,xf),Kt(t,n)}}function h3(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if($t(t,n))return;gf.set(n),i.uniformMatrix3fv(this.addr,!1,gf),Kt(t,n)}}function u3(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if($t(t,n))return;mf.set(n),i.uniformMatrix4fv(this.addr,!1,mf),Kt(t,n)}}function f3(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function d3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2iv(this.addr,e),Kt(t,e)}}function p3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3iv(this.addr,e),Kt(t,e)}}function m3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4iv(this.addr,e),Kt(t,e)}}function g3(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function x3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2uiv(this.addr,e),Kt(t,e)}}function _3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3uiv(this.addr,e),Kt(t,e)}}function y3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4uiv(this.addr,e),Kt(t,e)}}function v3(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ff.compareFunction=hd,r=ff):r=md,t.setTexture2D(e||r,s)}function M3(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||xd,s)}function b3(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||_d,s)}function S3(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||gd,s)}function w3(i){switch(i){case 5126:return r3;case 35664:return o3;case 35665:return a3;case 35666:return c3;case 35674:return l3;case 35675:return h3;case 35676:return u3;case 5124:case 35670:return f3;case 35667:case 35671:return d3;case 35668:case 35672:return p3;case 35669:case 35673:return m3;case 5125:return g3;case 36294:return x3;case 36295:return _3;case 36296:return y3;case 35678:case 36198:case 36298:case 36306:case 35682:return v3;case 35679:case 36299:case 36307:return M3;case 35680:case 36300:case 36308:case 36293:return b3;case 36289:case 36303:case 36311:case 36292:return S3}}function T3(i,e){i.uniform1fv(this.addr,e)}function A3(i,e){let t=Gr(e,this.size,2);i.uniform2fv(this.addr,t)}function E3(i,e){let t=Gr(e,this.size,3);i.uniform3fv(this.addr,t)}function R3(i,e){let t=Gr(e,this.size,4);i.uniform4fv(this.addr,t)}function C3(i,e){let t=Gr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function I3(i,e){let t=Gr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function P3(i,e){let t=Gr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function L3(i,e){i.uniform1iv(this.addr,e)}function D3(i,e){i.uniform2iv(this.addr,e)}function N3(i,e){i.uniform3iv(this.addr,e)}function U3(i,e){i.uniform4iv(this.addr,e)}function F3(i,e){i.uniform1uiv(this.addr,e)}function O3(i,e){i.uniform2uiv(this.addr,e)}function B3(i,e){i.uniform3uiv(this.addr,e)}function z3(i,e){i.uniform4uiv(this.addr,e)}function k3(i,e,t){let n=this.cache,s=e.length,r=yc(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||md,r[o])}function V3(i,e,t){let n=this.cache,s=e.length,r=yc(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||xd,r[o])}function H3(i,e,t){let n=this.cache,s=e.length,r=yc(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||_d,r[o])}function G3(i,e,t){let n=this.cache,s=e.length,r=yc(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||gd,r[o])}function W3(i){switch(i){case 5126:return T3;case 35664:return A3;case 35665:return E3;case 35666:return R3;case 35674:return C3;case 35675:return I3;case 35676:return P3;case 5124:case 35670:return L3;case 35667:case 35671:return D3;case 35668:case 35672:return N3;case 35669:case 35673:return U3;case 5125:return F3;case 36294:return O3;case 36295:return B3;case 36296:return z3;case 35678:case 36198:case 36298:case 36306:case 35682:return k3;case 35679:case 36299:case 36307:return V3;case 35680:case 36300:case 36308:case 36293:return H3;case 36289:case 36303:case 36311:case 36292:return G3}}var p0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=w3(t.type)}},m0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=W3(t.type)}},g0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},gl=/(\w+)(\])?(\[|\.)?/g;function _f(i,e){i.seq.push(e),i.map[e.id]=e}function X3(i,e,t){let n=i.name,s=n.length;for(gl.lastIndex=0;;){let r=gl.exec(n),o=gl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){_f(t,l===void 0?new p0(a,i,e):new m0(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new g0(a),_f(t,u)),t=u}}}var br=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);X3(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function yf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var q3=37297,Y3=0;function Z3(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var vf=new ot;function $3(i){pt._getMatrix(vf,pt.workingColorSpace,i);let e=`mat3( ${vf.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(i)){case _c:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Mf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Z3(i.getShaderSource(e),o)}else return s}function K3(i,e){let t=$3(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function j3(i,e){let t;switch(e){case am:t="Linear";break;case cm:t="Reinhard";break;case lm:t="Cineon";break;case X0:t="ACESFilmic";break;case um:t="AgX";break;case fm:t="Neutral";break;case hm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ta=new U;function J3(){pt.getLuminanceCoefficients(Ta);let i=Ta.x.toFixed(4),e=Ta.y.toFixed(4),t=Ta.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Q3(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(go).join(`
`)}function ex(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function tx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function go(i){return i!==""}function bf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Sf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var nx=/^[ \t]*#include +<([\w\d./]+)>/gm;function x0(i){return i.replace(nx,sx)}var ix=new Map;function sx(i,e){let t=ct[e];if(t===void 0){let n=ix.get(e);if(n!==void 0)t=ct[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return x0(t)}var rx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wf(i){return i.replace(rx,ox)}function ox(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function ax(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Jf?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===G0?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ni&&(e="SHADOWMAP_TYPE_VSM"),e}function cx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case wr:case Tr:e="ENVMAP_TYPE_CUBE";break;case gc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function lx(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Tr&&(e="ENVMAP_MODE_REFRACTION"),e}function hx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case W0:e="ENVMAP_BLENDING_MULTIPLY";break;case rm:e="ENVMAP_BLENDING_MIX";break;case om:e="ENVMAP_BLENDING_ADD";break}return e}function ux(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function fx(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=ax(t),l=cx(t),h=lx(t),u=hx(t),f=ux(t),d=Q3(t),m=ex(r),x=s.createProgram(),p,g,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(go).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(go).join(`
`),g.length>0&&(g+=`
`)):(p=[Tf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(go).join(`
`),g=[Tf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ps?"#define TONE_MAPPING":"",t.toneMapping!==ps?ct.tonemapping_pars_fragment:"",t.toneMapping!==ps?j3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,K3("linearToOutputTexel",t.outputColorSpace),J3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(go).join(`
`)),o=x0(o),o=bf(o,t),o=Sf(o,t),a=x0(a),a=bf(a,t),a=Sf(a,t),o=wf(o),a=wf(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",t.glslVersion===Ou?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ou?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=v+p+o,_=v+g+a,R=yf(s,s.VERTEX_SHADER,y),S=yf(s,s.FRAGMENT_SHADER,_);s.attachShader(x,R),s.attachShader(x,S),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(L){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(x).trim(),z=s.getShaderInfoLog(R).trim(),V=s.getShaderInfoLog(S).trim(),G=!0,W=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,R,S);else{let X=Mf(s,R,"vertex"),H=Mf(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+F+`
`+X+`
`+H)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(z===""||V==="")&&(W=!1);W&&(L.diagnostics={runnable:G,programLog:F,vertexShader:{log:z,prefix:p},fragmentShader:{log:V,prefix:g}})}s.deleteShader(R),s.deleteShader(S),T=new br(s,x),b=tx(s,x)}let T;this.getUniforms=function(){return T===void 0&&A(this),T};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,q3)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Y3++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=S,this}var dx=0,_0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new y0(e),t.set(e,n)),n}},y0=class{constructor(e){this.id=dx++,this.code=e,this.usedTimes=0}};function px(i,e,t,n,s,r,o){let a=new Wa,c=new _0,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function p(b,M,L,F,z){let V=F.fog,G=z.geometry,W=b.isMeshStandardMaterial?F.environment:null,X=(b.isMeshStandardMaterial?t:e).get(b.envMap||W),H=X&&X.mapping===gc?X.image.height:null,fe=m[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let k=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,N=k!==void 0?k.length:0,te=0;G.morphAttributes.position!==void 0&&(te=1),G.morphAttributes.normal!==void 0&&(te=2),G.morphAttributes.color!==void 0&&(te=3);let he,B,J,ae;if(fe){let Qe=xi[fe];he=Qe.vertexShader,B=Qe.fragmentShader}else he=b.vertexShader,B=b.fragmentShader,c.update(b),J=c.getVertexShaderID(b),ae=c.getFragmentShaderID(b);let re=i.getRenderTarget(),Me=i.state.buffers.depth.getReversed(),Q=z.isInstancedMesh===!0,de=z.isBatchedMesh===!0,Ae=!!b.map,K=!!b.matcap,ne=!!X,P=!!b.aoMap,Ce=!!b.lightMap,_e=!!b.bumpMap,Ie=!!b.normalMap,we=!!b.displacementMap,qe=!!b.emissiveMap,Ne=!!b.metalnessMap,I=!!b.roughnessMap,w=b.anisotropy>0,$=b.clearcoat>0,ce=b.dispersion>0,C=b.iridescence>0,D=b.sheen>0,Z=b.transmission>0,ee=w&&!!b.anisotropyMap,xe=$&&!!b.clearcoatMap,Ve=$&&!!b.clearcoatNormalMap,le=$&&!!b.clearcoatRoughnessMap,Le=C&&!!b.iridescenceMap,j=C&&!!b.iridescenceThicknessMap,ve=D&&!!b.sheenColorMap,pe=D&&!!b.sheenRoughnessMap,Se=!!b.specularMap,Ee=!!b.specularColorMap,Be=!!b.specularIntensityMap,O=Z&&!!b.transmissionMap,be=Z&&!!b.thicknessMap,ie=!!b.gradientMap,ue=!!b.alphaMap,Te=b.alphaTest>0,Re=!!b.alphaHash,Ye=!!b.extensions,rt=ps;b.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(rt=i.toneMapping);let lt={shaderID:fe,shaderType:b.type,shaderName:b.name,vertexShader:he,fragmentShader:B,defines:b.defines,customVertexShaderID:J,customFragmentShaderID:ae,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:de,batchingColor:de&&z._colorsTexture!==null,instancing:Q,instancingColor:Q&&z.instanceColor!==null,instancingMorph:Q&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:re===null?i.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Mn,alphaToCoverage:!!b.alphaToCoverage,map:Ae,matcap:K,envMap:ne,envMapMode:ne&&X.mapping,envMapCubeUVHeight:H,aoMap:P,lightMap:Ce,bumpMap:_e,normalMap:Ie,displacementMap:f&&we,emissiveMap:qe,normalMapObjectSpace:Ie&&b.normalMapType===xm,normalMapTangentSpace:Ie&&b.normalMapType===eh,metalnessMap:Ne,roughnessMap:I,anisotropy:w,anisotropyMap:ee,clearcoat:$,clearcoatMap:xe,clearcoatNormalMap:Ve,clearcoatRoughnessMap:le,dispersion:ce,iridescence:C,iridescenceMap:Le,iridescenceThicknessMap:j,sheen:D,sheenColorMap:ve,sheenRoughnessMap:pe,specularMap:Se,specularColorMap:Ee,specularIntensityMap:Be,transmission:Z,transmissionMap:O,thicknessMap:be,gradientMap:ie,opaque:b.transparent===!1&&b.blending===yr&&b.alphaToCoverage===!1,alphaMap:ue,alphaTest:Te,alphaHash:Re,combine:b.combine,mapUv:Ae&&x(b.map.channel),aoMapUv:P&&x(b.aoMap.channel),lightMapUv:Ce&&x(b.lightMap.channel),bumpMapUv:_e&&x(b.bumpMap.channel),normalMapUv:Ie&&x(b.normalMap.channel),displacementMapUv:we&&x(b.displacementMap.channel),emissiveMapUv:qe&&x(b.emissiveMap.channel),metalnessMapUv:Ne&&x(b.metalnessMap.channel),roughnessMapUv:I&&x(b.roughnessMap.channel),anisotropyMapUv:ee&&x(b.anisotropyMap.channel),clearcoatMapUv:xe&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:Ve&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:j&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:pe&&x(b.sheenRoughnessMap.channel),specularMapUv:Se&&x(b.specularMap.channel),specularColorMapUv:Ee&&x(b.specularColorMap.channel),specularIntensityMapUv:Be&&x(b.specularIntensityMap.channel),transmissionMapUv:O&&x(b.transmissionMap.channel),thicknessMapUv:be&&x(b.thicknessMap.channel),alphaMapUv:ue&&x(b.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Ie||w),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!G.attributes.uv&&(Ae||ue),fog:!!V,useFog:b.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Me,skinning:z.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:te,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:rt,decodeVideoTexture:Ae&&b.map.isVideoTexture===!0&&pt.getTransfer(b.map.colorSpace)===At,decodeVideoTextureEmissive:qe&&b.emissiveMap.isVideoTexture===!0&&pt.getTransfer(b.emissiveMap.colorSpace)===At,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===wt,flipSided:b.side===sn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ye&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&b.extensions.multiDraw===!0||de)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return lt.vertexUv1s=l.has(1),lt.vertexUv2s=l.has(2),lt.vertexUv3s=l.has(3),l.clear(),lt}function g(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let L in b.defines)M.push(L),M.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(v(M,b),y(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function v(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function y(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){let M=m[b.type],L;if(M){let F=xi[M];L=s1.clone(F.uniforms)}else L=b.uniforms;return L}function R(b,M){let L;for(let F=0,z=h.length;F<z;F++){let V=h[F];if(V.cacheKey===M){L=V,++L.usedTimes;break}}return L===void 0&&(L=new fx(i,M,b,r),h.push(L)),L}function S(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function A(b){c.remove(b)}function T(){c.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:_,acquireProgram:R,releaseProgram:S,releaseShaderCache:A,programs:h,dispose:T}}function mx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function gx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Af(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ef(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,m,x,p){let g=i[e];return g===void 0?(g={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:p},i[e]=g):(g.id=u.id,g.object=u,g.geometry=f,g.material=d,g.groupOrder=m,g.renderOrder=u.renderOrder,g.z=x,g.group=p),e++,g}function a(u,f,d,m,x,p){let g=o(u,f,d,m,x,p);d.transmission>0?n.push(g):d.transparent===!0?s.push(g):t.push(g)}function c(u,f,d,m,x,p){let g=o(u,f,d,m,x,p);d.transmission>0?n.unshift(g):d.transparent===!0?s.unshift(g):t.unshift(g)}function l(u,f){t.length>1&&t.sort(u||gx),n.length>1&&n.sort(f||Af),s.length>1&&s.sort(f||Af)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function xx(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Ef,i.set(n,[o])):s>=r.length?(o=new Ef,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function _x(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Ge};break;case"SpotLight":t={position:new U,direction:new U,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function yx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var vx=0;function Mx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function bx(i){let e=new _x,t=yx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);let s=new U,r=new nt,o=new nt;function a(l){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,m=0,x=0,p=0,g=0,v=0,y=0,_=0,R=0,S=0,A=0;l.sort(Mx);for(let b=0,M=l.length;b<M;b++){let L=l[b],F=L.color,z=L.intensity,V=L.distance,G=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=F.r*z,u+=F.g*z,f+=F.b*z;else if(L.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(L.sh.coefficients[W],z);A++}else if(L.isDirectionalLight){let W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,H=t.get(L);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,n.directionalShadow[d]=H,n.directionalShadowMap[d]=G,n.directionalShadowMatrix[d]=L.shadow.matrix,v++}n.directional[d]=W,d++}else if(L.isSpotLight){let W=e.get(L);W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(F).multiplyScalar(z),W.distance=V,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,n.spot[x]=W;let X=L.shadow;if(L.map&&(n.spotLightMap[R]=L.map,R++,X.updateMatrices(L),L.castShadow&&S++),n.spotLightMatrix[x]=X.matrix,L.castShadow){let H=t.get(L);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,n.spotShadow[x]=H,n.spotShadowMap[x]=G,_++}x++}else if(L.isRectAreaLight){let W=e.get(L);W.color.copy(F).multiplyScalar(z),W.halfWidth.set(L.width*.5,0,0),W.halfHeight.set(0,L.height*.5,0),n.rectArea[p]=W,p++}else if(L.isPointLight){let W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),W.distance=L.distance,W.decay=L.decay,L.castShadow){let X=L.shadow,H=t.get(L);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,H.shadowCameraNear=X.camera.near,H.shadowCameraFar=X.camera.far,n.pointShadow[m]=H,n.pointShadowMap[m]=G,n.pointShadowMatrix[m]=L.shadow.matrix,y++}n.point[m]=W,m++}else if(L.isHemisphereLight){let W=e.get(L);W.skyColor.copy(L.color).multiplyScalar(z),W.groundColor.copy(L.groundColor).multiplyScalar(z),n.hemi[g]=W,g++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let T=n.hash;(T.directionalLength!==d||T.pointLength!==m||T.spotLength!==x||T.rectAreaLength!==p||T.hemiLength!==g||T.numDirectionalShadows!==v||T.numPointShadows!==y||T.numSpotShadows!==_||T.numSpotMaps!==R||T.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=p,n.point.length=m,n.hemi.length=g,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+R-S,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=A,T.directionalLength=d,T.pointLength=m,T.spotLength=x,T.rectAreaLength=p,T.hemiLength=g,T.numDirectionalShadows=v,T.numPointShadows=y,T.numSpotShadows=_,T.numSpotMaps=R,T.numLightProbes=A,n.version=vx++)}function c(l,h){let u=0,f=0,d=0,m=0,x=0,p=h.matrixWorldInverse;for(let g=0,v=l.length;g<v;g++){let y=l[g];if(y.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),u++}else if(y.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),d++}else if(y.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(p),x++}}}return{setup:a,setupView:c,state:n}}function Rf(i){let e=new bx(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Sx(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Rf(i),e.set(s,[a])):r>=o.length?(a=new Rf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var v0=class extends In{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=mm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},M0=class extends In{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},wx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tx=`uniform sampler2D shadow_pass;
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
}`;function Ax(i,e,t){let n=new Eo,s=new De,r=new De,o=new gt,a=new v0({depthPacking:gm}),c=new M0,l={},h=t.maxTextureSize,u={[yi]:sn,[sn]:yi,[wt]:wt},f=new Wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:wx,fragmentShader:Tx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new vt;m.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ht(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jf;let g=this.type;this.render=function(S,A,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;let b=i.getRenderTarget(),M=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),F=i.state;F.setBlending(ds),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let z=g!==Ni&&this.type===Ni,V=g===Ni&&this.type!==Ni;for(let G=0,W=S.length;G<W;G++){let X=S[G],H=X.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let fe=H.getFrameExtents();if(s.multiply(fe),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/fe.x),s.x=r.x*fe.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/fe.y),s.y=r.y*fe.y,H.mapSize.y=r.y)),H.map===null||z===!0||V===!0){let N=this.type!==Ni?{minFilter:vn,magFilter:vn}:{};H.map!==null&&H.map.dispose(),H.map=new hi(s.x,s.y,N),H.map.texture.name=X.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let k=H.getViewportCount();for(let N=0;N<k;N++){let te=H.getViewport(N);o.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),F.viewport(o),H.updateMatrices(X,N),n=H.getFrustum(),_(A,T,H.camera,X,this.type)}H.isPointLightShadow!==!0&&this.type===Ni&&v(H,T),H.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(b,M,L)};function v(S,A){let T=e.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new hi(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(A,null,T,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(A,null,T,d,x,null)}function y(S,A,T,b){let M=null,L=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)M=L;else if(M=T.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let F=M.uuid,z=A.uuid,V=l[F];V===void 0&&(V={},l[F]=V);let G=V[z];G===void 0&&(G=M.clone(),V[z]=G,A.addEventListener("dispose",R)),M=G}if(M.visible=A.visible,M.wireframe=A.wireframe,b===Ni?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,T.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let F=i.properties.get(M);F.light=T}return M}function _(S,A,T,b,M){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===Ni)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let z=e.update(S),V=S.material;if(Array.isArray(V)){let G=z.groups;for(let W=0,X=G.length;W<X;W++){let H=G[W],fe=V[H.materialIndex];if(fe&&fe.visible){let k=y(S,fe,b,M);S.onBeforeShadow(i,S,A,T,z,k,H),i.renderBufferDirect(T,null,z,k,S,H),S.onAfterShadow(i,S,A,T,z,k,H)}}}else if(V.visible){let G=y(S,V,b,M);S.onBeforeShadow(i,S,A,T,z,G,null),i.renderBufferDirect(T,null,z,G,S,null),S.onAfterShadow(i,S,A,T,z,G,null)}}let F=S.children;for(let z=0,V=F.length;z<V;z++)_(F[z],A,T,b,M)}function R(S){S.target.removeEventListener("dispose",R);for(let T in l){let b=l[T],M=S.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var Ex={[El]:Rl,[Cl]:Ll,[Il]:Dl,[Sr]:Pl,[Rl]:El,[Ll]:Cl,[Dl]:Il,[Pl]:Sr};function Rx(i,e){function t(){let O=!1,be=new gt,ie=null,ue=new gt(0,0,0,0);return{setMask:function(Te){ie!==Te&&!O&&(i.colorMask(Te,Te,Te,Te),ie=Te)},setLocked:function(Te){O=Te},setClear:function(Te,Re,Ye,rt,lt){lt===!0&&(Te*=rt,Re*=rt,Ye*=rt),be.set(Te,Re,Ye,rt),ue.equals(be)===!1&&(i.clearColor(Te,Re,Ye,rt),ue.copy(be))},reset:function(){O=!1,ie=null,ue.set(-1,0,0,0)}}}function n(){let O=!1,be=!1,ie=null,ue=null,Te=null;return{setReversed:function(Re){if(be!==Re){let Ye=e.get("EXT_clip_control");be?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT);let rt=Te;Te=null,this.setClear(rt)}be=Re},getReversed:function(){return be},setTest:function(Re){Re?re(i.DEPTH_TEST):Me(i.DEPTH_TEST)},setMask:function(Re){ie!==Re&&!O&&(i.depthMask(Re),ie=Re)},setFunc:function(Re){if(be&&(Re=Ex[Re]),ue!==Re){switch(Re){case El:i.depthFunc(i.NEVER);break;case Rl:i.depthFunc(i.ALWAYS);break;case Cl:i.depthFunc(i.LESS);break;case Sr:i.depthFunc(i.LEQUAL);break;case Il:i.depthFunc(i.EQUAL);break;case Pl:i.depthFunc(i.GEQUAL);break;case Ll:i.depthFunc(i.GREATER);break;case Dl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ue=Re}},setLocked:function(Re){O=Re},setClear:function(Re){Te!==Re&&(be&&(Re=1-Re),i.clearDepth(Re),Te=Re)},reset:function(){O=!1,ie=null,ue=null,Te=null,be=!1}}}function s(){let O=!1,be=null,ie=null,ue=null,Te=null,Re=null,Ye=null,rt=null,lt=null;return{setTest:function(Qe){O||(Qe?re(i.STENCIL_TEST):Me(i.STENCIL_TEST))},setMask:function(Qe){be!==Qe&&!O&&(i.stencilMask(Qe),be=Qe)},setFunc:function(Qe,Rt,Lt){(ie!==Qe||ue!==Rt||Te!==Lt)&&(i.stencilFunc(Qe,Rt,Lt),ie=Qe,ue=Rt,Te=Lt)},setOp:function(Qe,Rt,Lt){(Re!==Qe||Ye!==Rt||rt!==Lt)&&(i.stencilOp(Qe,Rt,Lt),Re=Qe,Ye=Rt,rt=Lt)},setLocked:function(Qe){O=Qe},setClear:function(Qe){lt!==Qe&&(i.clearStencil(Qe),lt=Qe)},reset:function(){O=!1,be=null,ie=null,ue=null,Te=null,Re=null,Ye=null,rt=null,lt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,x=!1,p=null,g=null,v=null,y=null,_=null,R=null,S=null,A=new Ge(0,0,0),T=0,b=!1,M=null,L=null,F=null,z=null,V=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,X=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(H)[1]),W=X>=1):H.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),W=X>=2);let fe=null,k={},N=i.getParameter(i.SCISSOR_BOX),te=i.getParameter(i.VIEWPORT),he=new gt().fromArray(N),B=new gt().fromArray(te);function J(O,be,ie,ue){let Te=new Uint8Array(4),Re=i.createTexture();i.bindTexture(O,Re),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ye=0;Ye<ie;Ye++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(be,0,i.RGBA,1,1,ue,0,i.RGBA,i.UNSIGNED_BYTE,Te):i.texImage2D(be+Ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Te);return Re}let ae={};ae[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),ae[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ae[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),re(i.DEPTH_TEST),o.setFunc(Sr),_e(!1),Ie(Ru),re(i.CULL_FACE),P(ds);function re(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function Me(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function Q(O,be){return u[O]!==be?(i.bindFramebuffer(O,be),u[O]=be,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=be),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=be),!0):!1}function de(O,be){let ie=d,ue=!1;if(O){ie=f.get(be),ie===void 0&&(ie=[],f.set(be,ie));let Te=O.textures;if(ie.length!==Te.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let Re=0,Ye=Te.length;Re<Ye;Re++)ie[Re]=i.COLOR_ATTACHMENT0+Re;ie.length=Te.length,ue=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,ue=!0);ue&&i.drawBuffers(ie)}function Ae(O){return m!==O?(i.useProgram(O),m=O,!0):!1}let K={[Os]:i.FUNC_ADD,[Hp]:i.FUNC_SUBTRACT,[Gp]:i.FUNC_REVERSE_SUBTRACT};K[Wp]=i.MIN,K[Xp]=i.MAX;let ne={[qp]:i.ZERO,[Yp]:i.ONE,[Zp]:i.SRC_COLOR,[Tl]:i.SRC_ALPHA,[em]:i.SRC_ALPHA_SATURATE,[Jp]:i.DST_COLOR,[Kp]:i.DST_ALPHA,[$p]:i.ONE_MINUS_SRC_COLOR,[Al]:i.ONE_MINUS_SRC_ALPHA,[Qp]:i.ONE_MINUS_DST_COLOR,[jp]:i.ONE_MINUS_DST_ALPHA,[tm]:i.CONSTANT_COLOR,[nm]:i.ONE_MINUS_CONSTANT_COLOR,[im]:i.CONSTANT_ALPHA,[sm]:i.ONE_MINUS_CONSTANT_ALPHA};function P(O,be,ie,ue,Te,Re,Ye,rt,lt,Qe){if(O===ds){x===!0&&(Me(i.BLEND),x=!1);return}if(x===!1&&(re(i.BLEND),x=!0),O!==Vp){if(O!==p||Qe!==b){if((g!==Os||_!==Os)&&(i.blendEquation(i.FUNC_ADD),g=Os,_=Os),Qe)switch(O){case yr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cu:i.blendFunc(i.ONE,i.ONE);break;case Iu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case yr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cu:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Iu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}v=null,y=null,R=null,S=null,A.set(0,0,0),T=0,p=O,b=Qe}return}Te=Te||be,Re=Re||ie,Ye=Ye||ue,(be!==g||Te!==_)&&(i.blendEquationSeparate(K[be],K[Te]),g=be,_=Te),(ie!==v||ue!==y||Re!==R||Ye!==S)&&(i.blendFuncSeparate(ne[ie],ne[ue],ne[Re],ne[Ye]),v=ie,y=ue,R=Re,S=Ye),(rt.equals(A)===!1||lt!==T)&&(i.blendColor(rt.r,rt.g,rt.b,lt),A.copy(rt),T=lt),p=O,b=!1}function Ce(O,be){O.side===wt?Me(i.CULL_FACE):re(i.CULL_FACE);let ie=O.side===sn;be&&(ie=!ie),_e(ie),O.blending===yr&&O.transparent===!1?P(ds):P(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let ue=O.stencilWrite;a.setTest(ue),ue&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),qe(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):Me(i.SAMPLE_ALPHA_TO_COVERAGE)}function _e(O){M!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),M=O)}function Ie(O){O!==zp?(re(i.CULL_FACE),O!==L&&(O===Ru?i.cullFace(i.BACK):O===kp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Me(i.CULL_FACE),L=O}function we(O){O!==F&&(W&&i.lineWidth(O),F=O)}function qe(O,be,ie){O?(re(i.POLYGON_OFFSET_FILL),(z!==be||V!==ie)&&(i.polygonOffset(be,ie),z=be,V=ie)):Me(i.POLYGON_OFFSET_FILL)}function Ne(O){O?re(i.SCISSOR_TEST):Me(i.SCISSOR_TEST)}function I(O){O===void 0&&(O=i.TEXTURE0+G-1),fe!==O&&(i.activeTexture(O),fe=O)}function w(O,be,ie){ie===void 0&&(fe===null?ie=i.TEXTURE0+G-1:ie=fe);let ue=k[ie];ue===void 0&&(ue={type:void 0,texture:void 0},k[ie]=ue),(ue.type!==O||ue.texture!==be)&&(fe!==ie&&(i.activeTexture(ie),fe=ie),i.bindTexture(O,be||ae[O]),ue.type=O,ue.texture=be)}function $(){let O=k[fe];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function ce(){try{i.compressedTexImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function C(){try{i.compressedTexImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function D(){try{i.texSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Z(){try{i.texSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ee(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function xe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ve(){try{i.texStorage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function le(){try{i.texStorage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Le(){try{i.texImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function j(){try{i.texImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ve(O){he.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),he.copy(O))}function pe(O){B.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),B.copy(O))}function Se(O,be){let ie=l.get(be);ie===void 0&&(ie=new WeakMap,l.set(be,ie));let ue=ie.get(O);ue===void 0&&(ue=i.getUniformBlockIndex(be,O.name),ie.set(O,ue))}function Ee(O,be){let ue=l.get(be).get(O);c.get(be)!==ue&&(i.uniformBlockBinding(be,ue,O.__bindingPointIndex),c.set(be,ue))}function Be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},fe=null,k={},u={},f=new WeakMap,d=[],m=null,x=!1,p=null,g=null,v=null,y=null,_=null,R=null,S=null,A=new Ge(0,0,0),T=0,b=!1,M=null,L=null,F=null,z=null,V=null,he.set(0,0,i.canvas.width,i.canvas.height),B.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:re,disable:Me,bindFramebuffer:Q,drawBuffers:de,useProgram:Ae,setBlending:P,setMaterial:Ce,setFlipSided:_e,setCullFace:Ie,setLineWidth:we,setPolygonOffset:qe,setScissorTest:Ne,activeTexture:I,bindTexture:w,unbindTexture:$,compressedTexImage2D:ce,compressedTexImage3D:C,texImage2D:Le,texImage3D:j,updateUBOMapping:Se,uniformBlockBinding:Ee,texStorage2D:Ve,texStorage3D:le,texSubImage2D:D,texSubImage3D:Z,compressedTexSubImage2D:ee,compressedTexSubImage3D:xe,scissor:ve,viewport:pe,reset:Be}}function Cf(i,e,t,n){let s=Cx(n);switch(t){case id:return i*e;case rd:return i*e;case od:return i*e*2;case K0:return i*e/s.components*s.byteLength;case j0:return i*e/s.components*s.byteLength;case ad:return i*e*2/s.components*s.byteLength;case J0:return i*e*2/s.components*s.byteLength;case sd:return i*e*3/s.components*s.byteLength;case Xn:return i*e*4/s.components*s.byteLength;case Q0:return i*e*4/s.components*s.byteLength;case Fa:case Oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ba:case za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ol:case zl:return Math.max(i,16)*Math.max(e,8)/4;case Fl:case Bl:return Math.max(i,8)*Math.max(e,8)/2;case kl:case Vl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Hl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Xl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ql:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Zl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case $l:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Kl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case jl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case e0:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case t0:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case n0:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ka:case i0:case s0:return Math.ceil(i/4)*Math.ceil(e/4)*16;case cd:case r0:return Math.ceil(i/4)*Math.ceil(e/4)*8;case o0:case a0:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Cx(i){switch(i){case zi:case ed:return{byteLength:1,components:1};case To:case td:case qs:return{byteLength:2,components:1};case Z0:case $0:return{byteLength:2,components:4};case ki:case Y0:case li:return{byteLength:4,components:1};case nd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Ix(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new De,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,w){return d?new OffscreenCanvas(I,w):Ao("canvas")}function x(I,w,$){let ce=1,C=Ne(I);if((C.width>$||C.height>$)&&(ce=$/Math.max(C.width,C.height)),ce<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let D=Math.floor(ce*C.width),Z=Math.floor(ce*C.height);u===void 0&&(u=m(D,Z));let ee=w?m(D,Z):u;return ee.width=D,ee.height=Z,ee.getContext("2d").drawImage(I,0,0,D,Z),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+C.width+"x"+C.height+") to ("+D+"x"+Z+")."),ee}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+C.width+"x"+C.height+")."),I;return I}function p(I){return I.generateMipmaps}function g(I){i.generateMipmap(I)}function v(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(I,w,$,ce,C=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let D=w;if(w===i.RED&&($===i.FLOAT&&(D=i.R32F),$===i.HALF_FLOAT&&(D=i.R16F),$===i.UNSIGNED_BYTE&&(D=i.R8)),w===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(D=i.R8UI),$===i.UNSIGNED_SHORT&&(D=i.R16UI),$===i.UNSIGNED_INT&&(D=i.R32UI),$===i.BYTE&&(D=i.R8I),$===i.SHORT&&(D=i.R16I),$===i.INT&&(D=i.R32I)),w===i.RG&&($===i.FLOAT&&(D=i.RG32F),$===i.HALF_FLOAT&&(D=i.RG16F),$===i.UNSIGNED_BYTE&&(D=i.RG8)),w===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(D=i.RG8UI),$===i.UNSIGNED_SHORT&&(D=i.RG16UI),$===i.UNSIGNED_INT&&(D=i.RG32UI),$===i.BYTE&&(D=i.RG8I),$===i.SHORT&&(D=i.RG16I),$===i.INT&&(D=i.RG32I)),w===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(D=i.RGB8UI),$===i.UNSIGNED_SHORT&&(D=i.RGB16UI),$===i.UNSIGNED_INT&&(D=i.RGB32UI),$===i.BYTE&&(D=i.RGB8I),$===i.SHORT&&(D=i.RGB16I),$===i.INT&&(D=i.RGB32I)),w===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(D=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(D=i.RGBA16UI),$===i.UNSIGNED_INT&&(D=i.RGBA32UI),$===i.BYTE&&(D=i.RGBA8I),$===i.SHORT&&(D=i.RGBA16I),$===i.INT&&(D=i.RGBA32I)),w===i.RGB&&$===i.UNSIGNED_INT_5_9_9_9_REV&&(D=i.RGB9_E5),w===i.RGBA){let Z=C?_c:pt.getTransfer(ce);$===i.FLOAT&&(D=i.RGBA32F),$===i.HALF_FLOAT&&(D=i.RGBA16F),$===i.UNSIGNED_BYTE&&(D=Z===At?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(D=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(D=i.RGB5_A1)}return(D===i.R16F||D===i.R32F||D===i.RG16F||D===i.RG32F||D===i.RGBA16F||D===i.RGBA32F)&&e.get("EXT_color_buffer_float"),D}function _(I,w){let $;return I?w===null||w===ki||w===Ar?$=i.DEPTH24_STENCIL8:w===li?$=i.DEPTH32F_STENCIL8:w===To&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ki||w===Ar?$=i.DEPTH_COMPONENT24:w===li?$=i.DEPTH_COMPONENT32F:w===To&&($=i.DEPTH_COMPONENT16),$}function R(I,w){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==vn&&I.minFilter!==Cn?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function S(I){let w=I.target;w.removeEventListener("dispose",S),T(w),w.isVideoTexture&&h.delete(w)}function A(I){let w=I.target;w.removeEventListener("dispose",A),M(w)}function T(I){let w=n.get(I);if(w.__webglInit===void 0)return;let $=I.source,ce=f.get($);if(ce){let C=ce[w.__cacheKey];C.usedTimes--,C.usedTimes===0&&b(I),Object.keys(ce).length===0&&f.delete($)}n.remove(I)}function b(I){let w=n.get(I);i.deleteTexture(w.__webglTexture);let $=I.source,ce=f.get($);delete ce[w.__cacheKey],o.memory.textures--}function M(I){let w=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(w.__webglFramebuffer[ce]))for(let C=0;C<w.__webglFramebuffer[ce].length;C++)i.deleteFramebuffer(w.__webglFramebuffer[ce][C]);else i.deleteFramebuffer(w.__webglFramebuffer[ce]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ce])}else{if(Array.isArray(w.__webglFramebuffer))for(let ce=0;ce<w.__webglFramebuffer.length;ce++)i.deleteFramebuffer(w.__webglFramebuffer[ce]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ce=0;ce<w.__webglColorRenderbuffer.length;ce++)w.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ce]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let $=I.textures;for(let ce=0,C=$.length;ce<C;ce++){let D=n.get($[ce]);D.__webglTexture&&(i.deleteTexture(D.__webglTexture),o.memory.textures--),n.remove($[ce])}n.remove(I)}let L=0;function F(){L=0}function z(){let I=L;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),L+=1,I}function V(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function G(I,w){let $=n.get(I);if(I.isVideoTexture&&we(I),I.isRenderTargetTexture===!1&&I.version>0&&$.__version!==I.version){let ce=I.image;if(ce===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B($,I,w);return}}t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+w)}function W(I,w){let $=n.get(I);if(I.version>0&&$.__version!==I.version){B($,I,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+w)}function X(I,w){let $=n.get(I);if(I.version>0&&$.__version!==I.version){B($,I,w);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+w)}function H(I,w){let $=n.get(I);if(I.version>0&&$.__version!==I.version){J($,I,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+w)}let fe={[ks]:i.REPEAT,[Fi]:i.CLAMP_TO_EDGE,[wo]:i.MIRRORED_REPEAT},k={[vn]:i.NEAREST,[q0]:i.NEAREST_MIPMAP_NEAREST,[gr]:i.NEAREST_MIPMAP_LINEAR,[Cn]:i.LINEAR,[xo]:i.LINEAR_MIPMAP_NEAREST,[_i]:i.LINEAR_MIPMAP_LINEAR},N={[_m]:i.NEVER,[wm]:i.ALWAYS,[ym]:i.LESS,[hd]:i.LEQUAL,[vm]:i.EQUAL,[Sm]:i.GEQUAL,[Mm]:i.GREATER,[bm]:i.NOTEQUAL};function te(I,w){if(w.type===li&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Cn||w.magFilter===xo||w.magFilter===gr||w.magFilter===_i||w.minFilter===Cn||w.minFilter===xo||w.minFilter===gr||w.minFilter===_i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,fe[w.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,fe[w.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,fe[w.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,k[w.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,k[w.minFilter]),w.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,N[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===vn||w.minFilter!==gr&&w.minFilter!==_i||w.type===li&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function he(I,w){let $=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",S));let ce=w.source,C=f.get(ce);C===void 0&&(C={},f.set(ce,C));let D=V(w);if(D!==I.__cacheKey){C[D]===void 0&&(C[D]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),C[D].usedTimes++;let Z=C[I.__cacheKey];Z!==void 0&&(C[I.__cacheKey].usedTimes--,Z.usedTimes===0&&b(w)),I.__cacheKey=D,I.__webglTexture=C[D].texture}return $}function B(I,w,$){let ce=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ce=i.TEXTURE_3D);let C=he(I,w),D=w.source;t.bindTexture(ce,I.__webglTexture,i.TEXTURE0+$);let Z=n.get(D);if(D.version!==Z.__version||C===!0){t.activeTexture(i.TEXTURE0+$);let ee=pt.getPrimaries(pt.workingColorSpace),xe=w.colorSpace===us?null:pt.getPrimaries(w.colorSpace),Ve=w.colorSpace===us||ee===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let le=x(w.image,!1,s.maxTextureSize);le=qe(w,le);let Le=r.convert(w.format,w.colorSpace),j=r.convert(w.type),ve=y(w.internalFormat,Le,j,w.colorSpace,w.isVideoTexture);te(ce,w);let pe,Se=w.mipmaps,Ee=w.isVideoTexture!==!0,Be=Z.__version===void 0||C===!0,O=D.dataReady,be=R(w,le);if(w.isDepthTexture)ve=_(w.format===Er,w.type),Be&&(Ee?t.texStorage2D(i.TEXTURE_2D,1,ve,le.width,le.height):t.texImage2D(i.TEXTURE_2D,0,ve,le.width,le.height,0,Le,j,null));else if(w.isDataTexture)if(Se.length>0){Ee&&Be&&t.texStorage2D(i.TEXTURE_2D,be,ve,Se[0].width,Se[0].height);for(let ie=0,ue=Se.length;ie<ue;ie++)pe=Se[ie],Ee?O&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,pe.width,pe.height,Le,j,pe.data):t.texImage2D(i.TEXTURE_2D,ie,ve,pe.width,pe.height,0,Le,j,pe.data);w.generateMipmaps=!1}else Ee?(Be&&t.texStorage2D(i.TEXTURE_2D,be,ve,le.width,le.height),O&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,le.width,le.height,Le,j,le.data)):t.texImage2D(i.TEXTURE_2D,0,ve,le.width,le.height,0,Le,j,le.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ee&&Be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,ve,Se[0].width,Se[0].height,le.depth);for(let ie=0,ue=Se.length;ie<ue;ie++)if(pe=Se[ie],w.format!==Xn)if(Le!==null)if(Ee){if(O)if(w.layerUpdates.size>0){let Te=Cf(pe.width,pe.height,w.format,w.type);for(let Re of w.layerUpdates){let Ye=pe.data.subarray(Re*Te/pe.data.BYTES_PER_ELEMENT,(Re+1)*Te/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,Re,pe.width,pe.height,1,Le,Ye)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,pe.width,pe.height,le.depth,Le,pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,ve,pe.width,pe.height,le.depth,0,pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ee?O&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,pe.width,pe.height,le.depth,Le,j,pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,ve,pe.width,pe.height,le.depth,0,Le,j,pe.data)}else{Ee&&Be&&t.texStorage2D(i.TEXTURE_2D,be,ve,Se[0].width,Se[0].height);for(let ie=0,ue=Se.length;ie<ue;ie++)pe=Se[ie],w.format!==Xn?Le!==null?Ee?O&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,pe.width,pe.height,Le,pe.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,ve,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?O&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,pe.width,pe.height,Le,j,pe.data):t.texImage2D(i.TEXTURE_2D,ie,ve,pe.width,pe.height,0,Le,j,pe.data)}else if(w.isDataArrayTexture)if(Ee){if(Be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,ve,le.width,le.height,le.depth),O)if(w.layerUpdates.size>0){let ie=Cf(le.width,le.height,w.format,w.type);for(let ue of w.layerUpdates){let Te=le.data.subarray(ue*ie/le.data.BYTES_PER_ELEMENT,(ue+1)*ie/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ue,le.width,le.height,1,Le,j,Te)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Le,j,le.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ve,le.width,le.height,le.depth,0,Le,j,le.data);else if(w.isData3DTexture)Ee?(Be&&t.texStorage3D(i.TEXTURE_3D,be,ve,le.width,le.height,le.depth),O&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Le,j,le.data)):t.texImage3D(i.TEXTURE_3D,0,ve,le.width,le.height,le.depth,0,Le,j,le.data);else if(w.isFramebufferTexture){if(Be)if(Ee)t.texStorage2D(i.TEXTURE_2D,be,ve,le.width,le.height);else{let ie=le.width,ue=le.height;for(let Te=0;Te<be;Te++)t.texImage2D(i.TEXTURE_2D,Te,ve,ie,ue,0,Le,j,null),ie>>=1,ue>>=1}}else if(Se.length>0){if(Ee&&Be){let ie=Ne(Se[0]);t.texStorage2D(i.TEXTURE_2D,be,ve,ie.width,ie.height)}for(let ie=0,ue=Se.length;ie<ue;ie++)pe=Se[ie],Ee?O&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,Le,j,pe):t.texImage2D(i.TEXTURE_2D,ie,ve,Le,j,pe);w.generateMipmaps=!1}else if(Ee){if(Be){let ie=Ne(le);t.texStorage2D(i.TEXTURE_2D,be,ve,ie.width,ie.height)}O&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Le,j,le)}else t.texImage2D(i.TEXTURE_2D,0,ve,Le,j,le);p(w)&&g(ce),Z.__version=D.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function J(I,w,$){if(w.image.length!==6)return;let ce=he(I,w),C=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+$);let D=n.get(C);if(C.version!==D.__version||ce===!0){t.activeTexture(i.TEXTURE0+$);let Z=pt.getPrimaries(pt.workingColorSpace),ee=w.colorSpace===us?null:pt.getPrimaries(w.colorSpace),xe=w.colorSpace===us||Z===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let Ve=w.isCompressedTexture||w.image[0].isCompressedTexture,le=w.image[0]&&w.image[0].isDataTexture,Le=[];for(let ue=0;ue<6;ue++)!Ve&&!le?Le[ue]=x(w.image[ue],!0,s.maxCubemapSize):Le[ue]=le?w.image[ue].image:w.image[ue],Le[ue]=qe(w,Le[ue]);let j=Le[0],ve=r.convert(w.format,w.colorSpace),pe=r.convert(w.type),Se=y(w.internalFormat,ve,pe,w.colorSpace),Ee=w.isVideoTexture!==!0,Be=D.__version===void 0||ce===!0,O=C.dataReady,be=R(w,j);te(i.TEXTURE_CUBE_MAP,w);let ie;if(Ve){Ee&&Be&&t.texStorage2D(i.TEXTURE_CUBE_MAP,be,Se,j.width,j.height);for(let ue=0;ue<6;ue++){ie=Le[ue].mipmaps;for(let Te=0;Te<ie.length;Te++){let Re=ie[Te];w.format!==Xn?ve!==null?Ee?O&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Te,0,0,Re.width,Re.height,ve,Re.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Te,Se,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Te,0,0,Re.width,Re.height,ve,pe,Re.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Te,Se,Re.width,Re.height,0,ve,pe,Re.data)}}}else{if(ie=w.mipmaps,Ee&&Be){ie.length>0&&be++;let ue=Ne(Le[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,be,Se,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(le){Ee?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Le[ue].width,Le[ue].height,ve,pe,Le[ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Se,Le[ue].width,Le[ue].height,0,ve,pe,Le[ue].data);for(let Te=0;Te<ie.length;Te++){let Ye=ie[Te].image[ue].image;Ee?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Te+1,0,0,Ye.width,Ye.height,ve,pe,Ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Te+1,Se,Ye.width,Ye.height,0,ve,pe,Ye.data)}}else{Ee?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,ve,pe,Le[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Se,ve,pe,Le[ue]);for(let Te=0;Te<ie.length;Te++){let Re=ie[Te];Ee?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Te+1,0,0,ve,pe,Re.image[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Te+1,Se,ve,pe,Re.image[ue])}}}p(w)&&g(i.TEXTURE_CUBE_MAP),D.__version=C.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function ae(I,w,$,ce,C,D){let Z=r.convert($.format,$.colorSpace),ee=r.convert($.type),xe=y($.internalFormat,Z,ee,$.colorSpace),Ve=n.get(w),le=n.get($);if(le.__renderTarget=w,!Ve.__hasExternalTextures){let Le=Math.max(1,w.width>>D),j=Math.max(1,w.height>>D);C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?t.texImage3D(C,D,xe,Le,j,w.depth,0,Z,ee,null):t.texImage2D(C,D,xe,Le,j,0,Z,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),Ie(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,C,le.__webglTexture,0,_e(w)):(C===i.TEXTURE_2D||C>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&C<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,C,le.__webglTexture,D),t.bindFramebuffer(i.FRAMEBUFFER,null)}function re(I,w,$){if(i.bindRenderbuffer(i.RENDERBUFFER,I),w.depthBuffer){let ce=w.depthTexture,C=ce&&ce.isDepthTexture?ce.type:null,D=_(w.stencilBuffer,C),Z=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=_e(w);Ie(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee,D,w.width,w.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,D,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,D,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,I)}else{let ce=w.textures;for(let C=0;C<ce.length;C++){let D=ce[C],Z=r.convert(D.format,D.colorSpace),ee=r.convert(D.type),xe=y(D.internalFormat,Z,ee,D.colorSpace),Ve=_e(w);$&&Ie(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve,xe,w.width,w.height):Ie(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ve,xe,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,xe,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Me(I,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ce=n.get(w.depthTexture);ce.__renderTarget=w,(!ce.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),G(w.depthTexture,0);let C=ce.__webglTexture,D=_e(w);if(w.depthTexture.format===vr)Ie(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,C,0,D):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,C,0);else if(w.depthTexture.format===Er)Ie(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,C,0,D):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,C,0);else throw new Error("Unknown depthTexture format")}function Q(I){let w=n.get(I),$=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let ce=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ce){let C=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ce.removeEventListener("dispose",C)};ce.addEventListener("dispose",C),w.__depthDisposeCallback=C}w.__boundDepthTexture=ce}if(I.depthTexture&&!w.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");Me(w.__webglFramebuffer,I)}else if($){w.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ce]),w.__webglDepthbuffer[ce]===void 0)w.__webglDepthbuffer[ce]=i.createRenderbuffer(),re(w.__webglDepthbuffer[ce],I,!1);else{let C=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,D=w.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,D),i.framebufferRenderbuffer(i.FRAMEBUFFER,C,i.RENDERBUFFER,D)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),re(w.__webglDepthbuffer,I,!1);else{let ce=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,C=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,C),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,C)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function de(I,w,$){let ce=n.get(I);w!==void 0&&ae(ce.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&Q(I)}function Ae(I){let w=I.texture,$=n.get(I),ce=n.get(w);I.addEventListener("dispose",A);let C=I.textures,D=I.isWebGLCubeRenderTarget===!0,Z=C.length>1;if(Z||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=w.version,o.memory.textures++),D){$.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(w.mipmaps&&w.mipmaps.length>0){$.__webglFramebuffer[ee]=[];for(let xe=0;xe<w.mipmaps.length;xe++)$.__webglFramebuffer[ee][xe]=i.createFramebuffer()}else $.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){$.__webglFramebuffer=[];for(let ee=0;ee<w.mipmaps.length;ee++)$.__webglFramebuffer[ee]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Z)for(let ee=0,xe=C.length;ee<xe;ee++){let Ve=n.get(C[ee]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&Ie(I)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let ee=0;ee<C.length;ee++){let xe=C[ee];$.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[ee]);let Ve=r.convert(xe.format,xe.colorSpace),le=r.convert(xe.type),Le=y(xe.internalFormat,Ve,le,xe.colorSpace,I.isXRRenderTarget===!0),j=_e(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,Le,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,$.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),re($.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(D){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),te(i.TEXTURE_CUBE_MAP,w);for(let ee=0;ee<6;ee++)if(w.mipmaps&&w.mipmaps.length>0)for(let xe=0;xe<w.mipmaps.length;xe++)ae($.__webglFramebuffer[ee][xe],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,xe);else ae($.__webglFramebuffer[ee],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);p(w)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Z){for(let ee=0,xe=C.length;ee<xe;ee++){let Ve=C[ee],le=n.get(Ve);t.bindTexture(i.TEXTURE_2D,le.__webglTexture),te(i.TEXTURE_2D,Ve),ae($.__webglFramebuffer,I,Ve,i.COLOR_ATTACHMENT0+ee,i.TEXTURE_2D,0),p(Ve)&&g(i.TEXTURE_2D)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ee=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,ce.__webglTexture),te(ee,w),w.mipmaps&&w.mipmaps.length>0)for(let xe=0;xe<w.mipmaps.length;xe++)ae($.__webglFramebuffer[xe],I,w,i.COLOR_ATTACHMENT0,ee,xe);else ae($.__webglFramebuffer,I,w,i.COLOR_ATTACHMENT0,ee,0);p(w)&&g(ee),t.unbindTexture()}I.depthBuffer&&Q(I)}function K(I){let w=I.textures;for(let $=0,ce=w.length;$<ce;$++){let C=w[$];if(p(C)){let D=v(I),Z=n.get(C).__webglTexture;t.bindTexture(D,Z),g(D),t.unbindTexture()}}}let ne=[],P=[];function Ce(I){if(I.samples>0){if(Ie(I)===!1){let w=I.textures,$=I.width,ce=I.height,C=i.COLOR_BUFFER_BIT,D=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=n.get(I),ee=w.length>1;if(ee)for(let xe=0;xe<w.length;xe++)t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Z.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Z.__webglFramebuffer);for(let xe=0;xe<w.length;xe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(C|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(C|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Z.__webglColorRenderbuffer[xe]);let Ve=n.get(w[xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ve,0)}i.blitFramebuffer(0,0,$,ce,0,0,$,ce,C,i.NEAREST),c===!0&&(ne.length=0,P.length=0,ne.push(i.COLOR_ATTACHMENT0+xe),I.depthBuffer&&I.resolveDepthBuffer===!1&&(ne.push(D),P.push(D),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ne))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let xe=0;xe<w.length;xe++){t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,Z.__webglColorRenderbuffer[xe]);let Ve=n.get(w[xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,Ve,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Z.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let w=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function _e(I){return Math.min(s.maxSamples,I.samples)}function Ie(I){let w=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function we(I){let w=o.render.frame;h.get(I)!==w&&(h.set(I,w),I.update())}function qe(I,w){let $=I.colorSpace,ce=I.format,C=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||$!==Mn&&$!==us&&(pt.getTransfer($)===At?(ce!==Xn||C!==zi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),w}function Ne(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=F,this.setTexture2D=G,this.setTexture2DArray=W,this.setTexture3D=X,this.setTextureCube=H,this.rebindTextures=de,this.setupRenderTarget=Ae,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=Q,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=Ie}function Px(i,e){function t(n,s=us){let r,o=pt.getTransfer(s);if(n===zi)return i.UNSIGNED_BYTE;if(n===Z0)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$0)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ed)return i.BYTE;if(n===td)return i.SHORT;if(n===To)return i.UNSIGNED_SHORT;if(n===Y0)return i.INT;if(n===ki)return i.UNSIGNED_INT;if(n===li)return i.FLOAT;if(n===qs)return i.HALF_FLOAT;if(n===id)return i.ALPHA;if(n===sd)return i.RGB;if(n===Xn)return i.RGBA;if(n===rd)return i.LUMINANCE;if(n===od)return i.LUMINANCE_ALPHA;if(n===vr)return i.DEPTH_COMPONENT;if(n===Er)return i.DEPTH_STENCIL;if(n===K0)return i.RED;if(n===j0)return i.RED_INTEGER;if(n===ad)return i.RG;if(n===J0)return i.RG_INTEGER;if(n===Q0)return i.RGBA_INTEGER;if(n===Fa||n===Oa||n===Ba||n===za)if(o===At)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fl||n===Ol||n===Bl||n===zl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===kl||n===Vl||n===Hl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===kl||n===Vl)return o===At?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Hl)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Gl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===$l||n===Kl||n===jl||n===Jl||n===Ql||n===e0||n===t0||n===n0)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Gl)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wl)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xl)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ql)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Yl)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Zl)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$l)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Kl)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jl)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Jl)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ql)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===e0)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===t0)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===n0)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ka||n===i0||n===s0)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ka)return o===At?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===i0)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===s0)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cd||n===r0||n===o0||n===a0)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ka)return r.COMPRESSED_RED_RGTC1_EXT;if(n===r0)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===o0)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===a0)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ar?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var b0=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Gt=class extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lx={type:"move"},vo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),g=this._getHandJoint(l,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Lx)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Gt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Dx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Nx=`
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

}`,S0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new rn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Wt({vertexShader:Dx,fragmentShader:Nx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new Xt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},w0=class extends ms{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null,x=new S0,p=t.getContextAttributes(),g=null,v=null,y=[],_=[],R=new De,S=null,A=new Zt;A.viewport=new gt;let T=new Zt;T.viewport=new gt;let b=[A,T],M=new b0,L=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let J=y[B];return J===void 0&&(J=new vo,y[B]=J),J.getTargetRaySpace()},this.getControllerGrip=function(B){let J=y[B];return J===void 0&&(J=new vo,y[B]=J),J.getGripSpace()},this.getHand=function(B){let J=y[B];return J===void 0&&(J=new vo,y[B]=J),J.getHandSpace()};function z(B){let J=_.indexOf(B.inputSource);if(J===-1)return;let ae=y[J];ae!==void 0&&(ae.update(B.inputSource,B.frame,l||o),ae.dispatchEvent({type:B.type,data:B.inputSource}))}function V(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",G);for(let B=0;B<y.length;B++){let J=_[B];J!==null&&(_[B]=null,y[B].disconnect(J))}L=null,F=null,x.reset(),e.setRenderTarget(g),d=null,f=null,u=null,s=null,v=null,he.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",V),s.addEventListener("inputsourceschange",G),p.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(R),s.renderState.layers===void 0){let J={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,J),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new hi(d.framebufferWidth,d.framebufferHeight,{format:Xn,type:zi,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let J=null,ae=null,re=null;p.depth&&(re=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=p.stencil?Er:vr,ae=p.stencil?Ar:ki);let Me={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(Me),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new hi(f.textureWidth,f.textureHeight,{format:Xn,type:zi,depthTexture:new Fr(f.textureWidth,f.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),he.setContext(s),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function G(B){for(let J=0;J<B.removed.length;J++){let ae=B.removed[J],re=_.indexOf(ae);re>=0&&(_[re]=null,y[re].disconnect(ae))}for(let J=0;J<B.added.length;J++){let ae=B.added[J],re=_.indexOf(ae);if(re===-1){for(let Q=0;Q<y.length;Q++)if(Q>=_.length){_.push(ae),re=Q;break}else if(_[Q]===null){_[Q]=ae,re=Q;break}if(re===-1)break}let Me=y[re];Me&&Me.connect(ae)}}let W=new U,X=new U;function H(B,J,ae){W.setFromMatrixPosition(J.matrixWorld),X.setFromMatrixPosition(ae.matrixWorld);let re=W.distanceTo(X),Me=J.projectionMatrix.elements,Q=ae.projectionMatrix.elements,de=Me[14]/(Me[10]-1),Ae=Me[14]/(Me[10]+1),K=(Me[9]+1)/Me[5],ne=(Me[9]-1)/Me[5],P=(Me[8]-1)/Me[0],Ce=(Q[8]+1)/Q[0],_e=de*P,Ie=de*Ce,we=re/(-P+Ce),qe=we*-P;if(J.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(qe),B.translateZ(we),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),Me[10]===-1)B.projectionMatrix.copy(J.projectionMatrix),B.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let Ne=de+we,I=Ae+we,w=_e-qe,$=Ie+(re-qe),ce=K*Ae/I*Ne,C=ne*Ae/I*Ne;B.projectionMatrix.makePerspective(w,$,ce,C,Ne,I),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function fe(B,J){J===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(J.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let J=B.near,ae=B.far;x.texture!==null&&(x.depthNear>0&&(J=x.depthNear),x.depthFar>0&&(ae=x.depthFar)),M.near=T.near=A.near=J,M.far=T.far=A.far=ae,(L!==M.near||F!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),L=M.near,F=M.far),A.layers.mask=B.layers.mask|2,T.layers.mask=B.layers.mask|4,M.layers.mask=A.layers.mask|T.layers.mask;let re=B.parent,Me=M.cameras;fe(M,re);for(let Q=0;Q<Me.length;Q++)fe(Me[Q],re);Me.length===2?H(M,A,T):M.projectionMatrix.copy(A.projectionMatrix),k(B,M,re)};function k(B,J,ae){ae===null?B.matrix.copy(J.matrixWorld):(B.matrix.copy(ae.matrixWorld),B.matrix.invert(),B.matrix.multiply(J.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(J.projectionMatrix),B.projectionMatrixInverse.copy(J.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Ir*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(B){c=B,f!==null&&(f.fixedFoveation=B),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=B)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let N=null;function te(B,J){if(h=J.getViewerPose(l||o),m=J,h!==null){let ae=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let re=!1;ae.length!==M.cameras.length&&(M.cameras.length=0,re=!0);for(let Q=0;Q<ae.length;Q++){let de=ae[Q],Ae=null;if(d!==null)Ae=d.getViewport(de);else{let ne=u.getViewSubImage(f,de);Ae=ne.viewport,Q===0&&(e.setRenderTargetTextures(v,ne.colorTexture,f.ignoreDepthValues?void 0:ne.depthStencilTexture),e.setRenderTarget(v))}let K=b[Q];K===void 0&&(K=new Zt,K.layers.enable(Q),K.viewport=new gt,b[Q]=K),K.matrix.fromArray(de.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(de.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),Q===0&&(M.matrix.copy(K.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),re===!0&&M.cameras.push(K)}let Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")){let Q=u.getDepthInformation(ae[0]);Q&&Q.isValid&&Q.texture&&x.init(e,Q,s.renderState)}}for(let ae=0;ae<y.length;ae++){let re=_[ae],Me=y[ae];re!==null&&Me!==void 0&&Me.update(re,J,l||o)}N&&N(B,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),m=null}let he=new pd;he.setAnimationLoop(te),this.setAnimationLoop=function(B){N=B},this.dispose=function(){}}},Us=new fn,Ux=new nt;function Fx(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,dd(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,v,y,_){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(p,g):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&d(p,g,_)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?c(p,g,v,y):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===sn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===sn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let v=e.get(g),y=v.envMap,_=v.envMapRotation;y&&(p.envMap.value=y,Us.copy(_),Us.x*=-1,Us.y*=-1,Us.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Us.y*=-1,Us.z*=-1),p.envMapRotation.value.setFromMatrix4(Ux.makeRotationFromEuler(Us)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,v,y){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=y*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,v){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===sn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let v=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ox(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,y){let _=y.program;n.uniformBlockBinding(v,_)}function l(v,y){let _=s[v.id];_===void 0&&(m(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",p));let R=y.program;n.updateUBOMapping(v,R);let S=e.render.frame;r[v.id]!==S&&(f(v),r[v.id]=S)}function h(v){let y=u();v.__bindingPointIndex=y;let _=i.createBuffer(),R=v.__size,S=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,R,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let y=s[v.id],_=v.uniforms,R=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,A=_.length;S<A;S++){let T=Array.isArray(_[S])?_[S]:[_[S]];for(let b=0,M=T.length;b<M;b++){let L=T[b];if(d(L,S,b,R)===!0){let F=L.__offset,z=Array.isArray(L.value)?L.value:[L.value],V=0;for(let G=0;G<z.length;G++){let W=z[G],X=x(W);typeof W=="number"||typeof W=="boolean"?(L.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,F+V,L.__data)):W.isMatrix3?(L.__data[0]=W.elements[0],L.__data[1]=W.elements[1],L.__data[2]=W.elements[2],L.__data[3]=0,L.__data[4]=W.elements[3],L.__data[5]=W.elements[4],L.__data[6]=W.elements[5],L.__data[7]=0,L.__data[8]=W.elements[6],L.__data[9]=W.elements[7],L.__data[10]=W.elements[8],L.__data[11]=0):(W.toArray(L.__data,V),V+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,y,_,R){let S=v.value,A=y+"_"+_;if(R[A]===void 0)return typeof S=="number"||typeof S=="boolean"?R[A]=S:R[A]=S.clone(),!0;{let T=R[A];if(typeof S=="number"||typeof S=="boolean"){if(T!==S)return R[A]=S,!0}else if(T.equals(S)===!1)return T.copy(S),!0}return!1}function m(v){let y=v.uniforms,_=0,R=16;for(let A=0,T=y.length;A<T;A++){let b=Array.isArray(y[A])?y[A]:[y[A]];for(let M=0,L=b.length;M<L;M++){let F=b[M],z=Array.isArray(F.value)?F.value:[F.value];for(let V=0,G=z.length;V<G;V++){let W=z[V],X=x(W),H=_%R,fe=H%X.boundary,k=H+fe;_+=fe,k!==0&&R-k<X.storage&&(_+=R-k),F.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=_,_+=X.storage}}}let S=_%R;return S>0&&(_+=R-S),v.__size=_,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function p(v){let y=v.target;y.removeEventListener("dispose",p);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:g}}var Za=class{constructor(e={}){let{canvas:t=Vm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),p=null,g=null,v=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=It,this.toneMapping=ps,this.toneMappingExposure=1;let _=this,R=!1,S=0,A=0,T=null,b=-1,M=null,L=new gt,F=new gt,z=null,V=new Ge(0),G=0,W=t.width,X=t.height,H=1,fe=null,k=null,N=new gt(0,0,W,X),te=new gt(0,0,W,X),he=!1,B=new Eo,J=!1,ae=!1,re=new nt,Me=new nt,Q=new U,de=new gt,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},K=!1;function ne(){return T===null?H:1}let P=n;function Ce(E,q){return t.getContext(E,q)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",Re,!1),P===null){let q="webgl2";if(P=Ce(q,E),P===null)throw Ce(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let _e,Ie,we,qe,Ne,I,w,$,ce,C,D,Z,ee,xe,Ve,le,Le,j,ve,pe,Se,Ee,Be,O;function be(){_e=new Q2(P),_e.init(),Ee=new Px(P,_e),Ie=new Y2(P,_e,e,Ee),we=new Rx(P,_e),Ie.reverseDepthBuffer&&f&&we.buffers.depth.setReversed(!0),qe=new n3(P),Ne=new mx,I=new Ix(P,_e,we,Ne,Ie,Ee,qe),w=new $2(_),$=new J2(_),ce=new l1(P),Be=new X2(P,ce),C=new e3(P,ce,qe,Be),D=new s3(P,C,ce,qe),ve=new i3(P,Ie,I),le=new Z2(Ne),Z=new px(_,w,$,_e,Ie,Be,le),ee=new Fx(_,Ne),xe=new xx,Ve=new Sx(_e),j=new W2(_,w,$,we,D,d,c),Le=new Ax(_,D,Ie),O=new Ox(P,qe,Ie,we),pe=new q2(P,_e,qe),Se=new t3(P,_e,qe),qe.programs=Z.programs,_.capabilities=Ie,_.extensions=_e,_.properties=Ne,_.renderLists=xe,_.shadowMap=Le,_.state=we,_.info=qe}be();let ie=new w0(_,P);this.xr=ie,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let E=_e.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=_e.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(E){E!==void 0&&(H=E,this.setSize(W,X,!1))},this.getSize=function(E){return E.set(W,X)},this.setSize=function(E,q,se=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=E,X=q,t.width=Math.floor(E*H),t.height=Math.floor(q*H),se===!0&&(t.style.width=E+"px",t.style.height=q+"px"),this.setViewport(0,0,E,q)},this.getDrawingBufferSize=function(E){return E.set(W*H,X*H).floor()},this.setDrawingBufferSize=function(E,q,se){W=E,X=q,H=se,t.width=Math.floor(E*se),t.height=Math.floor(q*se),this.setViewport(0,0,E,q)},this.getCurrentViewport=function(E){return E.copy(L)},this.getViewport=function(E){return E.copy(N)},this.setViewport=function(E,q,se,oe){E.isVector4?N.set(E.x,E.y,E.z,E.w):N.set(E,q,se,oe),we.viewport(L.copy(N).multiplyScalar(H).round())},this.getScissor=function(E){return E.copy(te)},this.setScissor=function(E,q,se,oe){E.isVector4?te.set(E.x,E.y,E.z,E.w):te.set(E,q,se,oe),we.scissor(F.copy(te).multiplyScalar(H).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(E){we.setScissorTest(he=E)},this.setOpaqueSort=function(E){fe=E},this.setTransparentSort=function(E){k=E},this.getClearColor=function(E){return E.copy(j.getClearColor())},this.setClearColor=function(){j.setClearColor.apply(j,arguments)},this.getClearAlpha=function(){return j.getClearAlpha()},this.setClearAlpha=function(){j.setClearAlpha.apply(j,arguments)},this.clear=function(E=!0,q=!0,se=!0){let oe=0;if(E){let Y=!1;if(T!==null){let Pe=T.texture.format;Y=Pe===Q0||Pe===J0||Pe===j0}if(Y){let Pe=T.texture.type,ze=Pe===zi||Pe===ki||Pe===To||Pe===Ar||Pe===Z0||Pe===$0,Ze=j.getClearColor(),$e=j.getClearAlpha(),tt=Ze.r,Fe=Ze.g,Ue=Ze.b;ze?(m[0]=tt,m[1]=Fe,m[2]=Ue,m[3]=$e,P.clearBufferuiv(P.COLOR,0,m)):(x[0]=tt,x[1]=Fe,x[2]=Ue,x[3]=$e,P.clearBufferiv(P.COLOR,0,x))}else oe|=P.COLOR_BUFFER_BIT}q&&(oe|=P.DEPTH_BUFFER_BIT),se&&(oe|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),xe.dispose(),Ve.dispose(),Ne.dispose(),w.dispose(),$.dispose(),D.dispose(),Be.dispose(),O.dispose(),Z.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",an),ie.removeEventListener("sessionend",wn),Vt.stop()};function ue(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Te(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let E=qe.autoReset,q=Le.enabled,se=Le.autoUpdate,oe=Le.needsUpdate,Y=Le.type;be(),qe.autoReset=E,Le.enabled=q,Le.autoUpdate=se,Le.needsUpdate=oe,Le.type=Y}function Re(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ye(E){let q=E.target;q.removeEventListener("dispose",Ye),rt(q)}function rt(E){lt(E),Ne.remove(E)}function lt(E){let q=Ne.get(E).programs;q!==void 0&&(q.forEach(function(se){Z.releaseProgram(se)}),E.isShaderMaterial&&Z.releaseShaderCache(E))}this.renderBufferDirect=function(E,q,se,oe,Y,Pe){q===null&&(q=Ae);let ze=Y.isMesh&&Y.matrixWorld.determinant()<0,Ze=ro(E,q,se,oe,Y);we.setMaterial(oe,ze);let $e=se.index,tt=1;if(oe.wireframe===!0){if($e=C.getWireframeAttribute(se),$e===void 0)return;tt=2}let Fe=se.drawRange,Ue=se.attributes.position,He=Fe.start*tt,it=(Fe.start+Fe.count)*tt;Pe!==null&&(He=Math.max(He,Pe.start*tt),it=Math.min(it,(Pe.start+Pe.count)*tt)),$e!==null?(He=Math.max(He,0),it=Math.min(it,$e.count)):Ue!=null&&(He=Math.max(He,0),it=Math.min(it,Ue.count));let xt=it-He;if(xt<0||xt===1/0)return;Be.setup(Y,oe,Ze,se,$e);let hn,mt=pe;if($e!==null&&(hn=ce.get($e),mt=Se,mt.setIndex(hn)),Y.isMesh)oe.wireframe===!0?(we.setLineWidth(oe.wireframeLinewidth*ne()),mt.setMode(P.LINES)):mt.setMode(P.TRIANGLES);else if(Y.isLine){let Ke=oe.linewidth;Ke===void 0&&(Ke=1),we.setLineWidth(Ke*ne()),Y.isLineSegments?mt.setMode(P.LINES):Y.isLineLoop?mt.setMode(P.LINE_LOOP):mt.setMode(P.LINE_STRIP)}else Y.isPoints?mt.setMode(P.POINTS):Y.isSprite&&mt.setMode(P.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)mt.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(_e.get("WEBGL_multi_draw"))mt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Ke=Y._multiDrawStarts,un=Y._multiDrawCounts,dt=Y._multiDrawCount,Bt=$e?ce.get($e).bytesPerElement:1,Gn=Ne.get(oe).currentProgram.getUniforms();for(let mn=0;mn<dt;mn++)Gn.setValue(P,"_gl_DrawID",mn),mt.render(Ke[mn]/Bt,un[mn])}else if(Y.isInstancedMesh)mt.renderInstances(He,xt,Y.count);else if(se.isInstancedBufferGeometry){let Ke=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,un=Math.min(se.instanceCount,Ke);mt.renderInstances(He,xt,un)}else mt.render(He,xt)};function Qe(E,q,se){E.transparent===!0&&E.side===wt&&E.forceSinglePass===!1?(E.side=sn,E.needsUpdate=!0,ln(E,q,se),E.side=yi,E.needsUpdate=!0,ln(E,q,se),E.side=wt):ln(E,q,se)}this.compile=function(E,q,se=null){se===null&&(se=E),g=Ve.get(se),g.init(q),y.push(g),se.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(g.pushLight(Y),Y.castShadow&&g.pushShadow(Y))}),E!==se&&E.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(g.pushLight(Y),Y.castShadow&&g.pushShadow(Y))}),g.setupLights();let oe=new Set;return E.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Pe=Y.material;if(Pe)if(Array.isArray(Pe))for(let ze=0;ze<Pe.length;ze++){let Ze=Pe[ze];Qe(Ze,se,Y),oe.add(Ze)}else Qe(Pe,se,Y),oe.add(Pe)}),y.pop(),g=null,oe},this.compileAsync=function(E,q,se=null){let oe=this.compile(E,q,se);return new Promise(Y=>{function Pe(){if(oe.forEach(function(ze){Ne.get(ze).currentProgram.isReady()&&oe.delete(ze)}),oe.size===0){Y(E);return}setTimeout(Pe,10)}_e.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Rt=null;function Lt(E){Rt&&Rt(E)}function an(){Vt.stop()}function wn(){Vt.start()}let Vt=new pd;Vt.setAnimationLoop(Lt),typeof self<"u"&&Vt.setContext(self),this.setAnimationLoop=function(E){Rt=E,ie.setAnimationLoop(E),E===null?Vt.stop():Vt.start()},ie.addEventListener("sessionstart",an),ie.addEventListener("sessionend",wn),this.render=function(E,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(q),q=ie.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,q,T),g=Ve.get(E,y.length),g.init(q),y.push(g),Me.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),B.setFromProjectionMatrix(Me),ae=this.localClippingEnabled,J=le.init(this.clippingPlanes,ae),p=xe.get(E,v.length),p.init(),v.push(p),ie.enabled===!0&&ie.isPresenting===!0){let Pe=_.xr.getDepthSensingMesh();Pe!==null&&ni(Pe,q,-1/0,_.sortObjects)}ni(E,q,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(fe,k),K=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,K&&j.addToRenderList(p,E),this.info.render.frame++,J===!0&&le.beginShadows();let se=g.state.shadowsArray;Le.render(se,E,q),J===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();let oe=p.opaque,Y=p.transmissive;if(g.setupLights(),q.isArrayCamera){let Pe=q.cameras;if(Y.length>0)for(let ze=0,Ze=Pe.length;ze<Ze;ze++){let $e=Pe[ze];Ot(oe,Y,E,$e)}K&&j.render(E);for(let ze=0,Ze=Pe.length;ze<Ze;ze++){let $e=Pe[ze];Nn(p,E,$e,$e.viewport)}}else Y.length>0&&Ot(oe,Y,E,q),K&&j.render(E),Nn(p,E,q);T!==null&&(I.updateMultisampleRenderTarget(T),I.updateRenderTargetMipmap(T)),E.isScene===!0&&E.onAfterRender(_,E,q),Be.resetDefaultState(),b=-1,M=null,y.pop(),y.length>0?(g=y[y.length-1],J===!0&&le.setGlobalState(_.clippingPlanes,g.state.camera)):g=null,v.pop(),v.length>0?p=v[v.length-1]:p=null};function ni(E,q,se,oe){if(E.visible===!1)return;if(E.layers.test(q.layers)){if(E.isGroup)se=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(q);else if(E.isLight)g.pushLight(E),E.castShadow&&g.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||B.intersectsSprite(E)){oe&&de.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Me);let ze=D.update(E),Ze=E.material;Ze.visible&&p.push(E,ze,Ze,se,de.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||B.intersectsObject(E))){let ze=D.update(E),Ze=E.material;if(oe&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),de.copy(E.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),de.copy(ze.boundingSphere.center)),de.applyMatrix4(E.matrixWorld).applyMatrix4(Me)),Array.isArray(Ze)){let $e=ze.groups;for(let tt=0,Fe=$e.length;tt<Fe;tt++){let Ue=$e[tt],He=Ze[Ue.materialIndex];He&&He.visible&&p.push(E,ze,He,se,de.z,Ue)}}else Ze.visible&&p.push(E,ze,Ze,se,de.z,null)}}let Pe=E.children;for(let ze=0,Ze=Pe.length;ze<Ze;ze++)ni(Pe[ze],q,se,oe)}function Nn(E,q,se,oe){let Y=E.opaque,Pe=E.transmissive,ze=E.transparent;g.setupLightsView(se),J===!0&&le.setGlobalState(_.clippingPlanes,se),oe&&we.viewport(L.copy(oe)),Y.length>0&&cn(Y,q,se),Pe.length>0&&cn(Pe,q,se),ze.length>0&&cn(ze,q,se),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function Ot(E,q,se,oe){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[oe.id]===void 0&&(g.state.transmissionRenderTarget[oe.id]=new hi(1,1,{generateMipmaps:!0,type:_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float")?qs:zi,minFilter:_i,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pt.workingColorSpace}));let Pe=g.state.transmissionRenderTarget[oe.id],ze=oe.viewport||L;Pe.setSize(ze.z,ze.w);let Ze=_.getRenderTarget();_.setRenderTarget(Pe),_.getClearColor(V),G=_.getClearAlpha(),G<1&&_.setClearColor(16777215,.5),_.clear(),K&&j.render(se);let $e=_.toneMapping;_.toneMapping=ps;let tt=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),g.setupLightsView(oe),J===!0&&le.setGlobalState(_.clippingPlanes,oe),cn(E,se,oe),I.updateMultisampleRenderTarget(Pe),I.updateRenderTargetMipmap(Pe),_e.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let Ue=0,He=q.length;Ue<He;Ue++){let it=q[Ue],xt=it.object,hn=it.geometry,mt=it.material,Ke=it.group;if(mt.side===wt&&xt.layers.test(oe.layers)){let un=mt.side;mt.side=sn,mt.needsUpdate=!0,ii(xt,se,oe,hn,mt,Ke),mt.side=un,mt.needsUpdate=!0,Fe=!0}}Fe===!0&&(I.updateMultisampleRenderTarget(Pe),I.updateRenderTargetMipmap(Pe))}_.setRenderTarget(Ze),_.setClearColor(V,G),tt!==void 0&&(oe.viewport=tt),_.toneMapping=$e}function cn(E,q,se){let oe=q.isScene===!0?q.overrideMaterial:null;for(let Y=0,Pe=E.length;Y<Pe;Y++){let ze=E[Y],Ze=ze.object,$e=ze.geometry,tt=oe===null?ze.material:oe,Fe=ze.group;Ze.layers.test(se.layers)&&ii(Ze,q,se,$e,tt,Fe)}}function ii(E,q,se,oe,Y,Pe){E.onBeforeRender(_,q,se,oe,Y,Pe),E.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Y.onBeforeRender(_,q,se,oe,E,Pe),Y.transparent===!0&&Y.side===wt&&Y.forceSinglePass===!1?(Y.side=sn,Y.needsUpdate=!0,_.renderBufferDirect(se,q,oe,Y,E,Pe),Y.side=yi,Y.needsUpdate=!0,_.renderBufferDirect(se,q,oe,Y,E,Pe),Y.side=wt):_.renderBufferDirect(se,q,oe,Y,E,Pe),E.onAfterRender(_,q,se,oe,Y,Pe)}function ln(E,q,se){q.isScene!==!0&&(q=Ae);let oe=Ne.get(E),Y=g.state.lights,Pe=g.state.shadowsArray,ze=Y.state.version,Ze=Z.getParameters(E,Y.state,Pe,q,se),$e=Z.getProgramCacheKey(Ze),tt=oe.programs;oe.environment=E.isMeshStandardMaterial?q.environment:null,oe.fog=q.fog,oe.envMap=(E.isMeshStandardMaterial?$:w).get(E.envMap||oe.environment),oe.envMapRotation=oe.environment!==null&&E.envMap===null?q.environmentRotation:E.envMapRotation,tt===void 0&&(E.addEventListener("dispose",Ye),tt=new Map,oe.programs=tt);let Fe=tt.get($e);if(Fe!==void 0){if(oe.currentProgram===Fe&&oe.lightsStateVersion===ze)return Hn(E,Ze),Fe}else Ze.uniforms=Z.getUniforms(E),E.onBeforeCompile(Ze,_),Fe=Z.acquireProgram(Ze,$e),tt.set($e,Fe),oe.uniforms=Ze.uniforms;let Ue=oe.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ue.clippingPlanes=le.uniform),Hn(E,Ze),oe.needsLights=Ei(E),oe.lightsStateVersion=ze,oe.needsLights&&(Ue.ambientLightColor.value=Y.state.ambient,Ue.lightProbe.value=Y.state.probe,Ue.directionalLights.value=Y.state.directional,Ue.directionalLightShadows.value=Y.state.directionalShadow,Ue.spotLights.value=Y.state.spot,Ue.spotLightShadows.value=Y.state.spotShadow,Ue.rectAreaLights.value=Y.state.rectArea,Ue.ltc_1.value=Y.state.rectAreaLTC1,Ue.ltc_2.value=Y.state.rectAreaLTC2,Ue.pointLights.value=Y.state.point,Ue.pointLightShadows.value=Y.state.pointShadow,Ue.hemisphereLights.value=Y.state.hemi,Ue.directionalShadowMap.value=Y.state.directionalShadowMap,Ue.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ue.spotShadowMap.value=Y.state.spotShadowMap,Ue.spotLightMatrix.value=Y.state.spotLightMatrix,Ue.spotLightMap.value=Y.state.spotLightMap,Ue.pointShadowMap.value=Y.state.pointShadowMap,Ue.pointShadowMatrix.value=Y.state.pointShadowMatrix),oe.currentProgram=Fe,oe.uniformsList=null,Fe}function si(E){if(E.uniformsList===null){let q=E.currentProgram.getUniforms();E.uniformsList=br.seqWithValue(q.seq,E.uniforms)}return E.uniformsList}function Hn(E,q){let se=Ne.get(E);se.outputColorSpace=q.outputColorSpace,se.batching=q.batching,se.batchingColor=q.batchingColor,se.instancing=q.instancing,se.instancingColor=q.instancingColor,se.instancingMorph=q.instancingMorph,se.skinning=q.skinning,se.morphTargets=q.morphTargets,se.morphNormals=q.morphNormals,se.morphColors=q.morphColors,se.morphTargetsCount=q.morphTargetsCount,se.numClippingPlanes=q.numClippingPlanes,se.numIntersection=q.numClipIntersection,se.vertexAlphas=q.vertexAlphas,se.vertexTangents=q.vertexTangents,se.toneMapping=q.toneMapping}function ro(E,q,se,oe,Y){q.isScene!==!0&&(q=Ae),I.resetTextureUnits();let Pe=q.fog,ze=oe.isMeshStandardMaterial?q.environment:null,Ze=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Mn,$e=(oe.isMeshStandardMaterial?$:w).get(oe.envMap||ze),tt=oe.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,Fe=!!se.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),Ue=!!se.morphAttributes.position,He=!!se.morphAttributes.normal,it=!!se.morphAttributes.color,xt=ps;oe.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(xt=_.toneMapping);let hn=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,mt=hn!==void 0?hn.length:0,Ke=Ne.get(oe),un=g.state.lights;if(J===!0&&(ae===!0||E!==M)){let en=E===M&&oe.id===b;le.setState(oe,E,en)}let dt=!1;oe.version===Ke.__version?(Ke.needsLights&&Ke.lightsStateVersion!==un.state.version||Ke.outputColorSpace!==Ze||Y.isBatchedMesh&&Ke.batching===!1||!Y.isBatchedMesh&&Ke.batching===!0||Y.isBatchedMesh&&Ke.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Ke.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Ke.instancing===!1||!Y.isInstancedMesh&&Ke.instancing===!0||Y.isSkinnedMesh&&Ke.skinning===!1||!Y.isSkinnedMesh&&Ke.skinning===!0||Y.isInstancedMesh&&Ke.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ke.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ke.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ke.instancingMorph===!1&&Y.morphTexture!==null||Ke.envMap!==$e||oe.fog===!0&&Ke.fog!==Pe||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==le.numPlanes||Ke.numIntersection!==le.numIntersection)||Ke.vertexAlphas!==tt||Ke.vertexTangents!==Fe||Ke.morphTargets!==Ue||Ke.morphNormals!==He||Ke.morphColors!==it||Ke.toneMapping!==xt||Ke.morphTargetsCount!==mt)&&(dt=!0):(dt=!0,Ke.__version=oe.version);let Bt=Ke.currentProgram;dt===!0&&(Bt=ln(oe,q,Y));let Gn=!1,mn=!1,Cs=!1,bt=Bt.getUniforms(),gn=Ke.uniforms;if(we.useProgram(Bt.program)&&(Gn=!0,mn=!0,Cs=!0),oe.id!==b&&(b=oe.id,mn=!0),Gn||M!==E){we.buffers.depth.getReversed()?(re.copy(E.projectionMatrix),Gm(re),Wm(re),bt.setValue(P,"projectionMatrix",re)):bt.setValue(P,"projectionMatrix",E.projectionMatrix),bt.setValue(P,"viewMatrix",E.matrixWorldInverse);let Rn=bt.map.cameraPosition;Rn!==void 0&&Rn.setValue(P,Q.setFromMatrixPosition(E.matrixWorld)),Ie.logarithmicDepthBuffer&&bt.setValue(P,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&bt.setValue(P,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,mn=!0,Cs=!0)}if(Y.isSkinnedMesh){bt.setOptional(P,Y,"bindMatrix"),bt.setOptional(P,Y,"bindMatrixInverse");let en=Y.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),bt.setValue(P,"boneTexture",en.boneTexture,I))}Y.isBatchedMesh&&(bt.setOptional(P,Y,"batchingTexture"),bt.setValue(P,"batchingTexture",Y._matricesTexture,I),bt.setOptional(P,Y,"batchingIdTexture"),bt.setValue(P,"batchingIdTexture",Y._indirectTexture,I),bt.setOptional(P,Y,"batchingColorTexture"),Y._colorsTexture!==null&&bt.setValue(P,"batchingColorTexture",Y._colorsTexture,I));let xn=se.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&ve.update(Y,se,Bt),(mn||Ke.receiveShadow!==Y.receiveShadow)&&(Ke.receiveShadow=Y.receiveShadow,bt.setValue(P,"receiveShadow",Y.receiveShadow)),oe.isMeshGouraudMaterial&&oe.envMap!==null&&(gn.envMap.value=$e,gn.flipEnvMap.value=$e.isCubeTexture&&$e.isRenderTargetTexture===!1?-1:1),oe.isMeshStandardMaterial&&oe.envMap===null&&q.environment!==null&&(gn.envMapIntensity.value=q.environmentIntensity),mn&&(bt.setValue(P,"toneMappingExposure",_.toneMappingExposure),Ke.needsLights&&gi(gn,Cs),Pe&&oe.fog===!0&&ee.refreshFogUniforms(gn,Pe),ee.refreshMaterialUniforms(gn,oe,H,X,g.state.transmissionRenderTarget[E.id]),br.upload(P,si(Ke),gn,I)),oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(br.upload(P,si(Ke),gn,I),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&bt.setValue(P,"center",Y.center),bt.setValue(P,"modelViewMatrix",Y.modelViewMatrix),bt.setValue(P,"normalMatrix",Y.normalMatrix),bt.setValue(P,"modelMatrix",Y.matrixWorld),oe.isShaderMaterial||oe.isRawShaderMaterial){let en=oe.uniformsGroups;for(let Rn=0,ss=en.length;Rn<ss;Rn++){let Eu=en[Rn];O.update(Eu,Bt),O.bind(Eu,Bt)}}return Bt}function gi(E,q){E.ambientLightColor.needsUpdate=q,E.lightProbe.needsUpdate=q,E.directionalLights.needsUpdate=q,E.directionalLightShadows.needsUpdate=q,E.pointLights.needsUpdate=q,E.pointLightShadows.needsUpdate=q,E.spotLights.needsUpdate=q,E.spotLightShadows.needsUpdate=q,E.rectAreaLights.needsUpdate=q,E.hemisphereLights.needsUpdate=q}function Ei(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(E,q,se){Ne.get(E.texture).__webglTexture=q,Ne.get(E.depthTexture).__webglTexture=se;let oe=Ne.get(E);oe.__hasExternalTextures=!0,oe.__autoAllocateDepthBuffer=se===void 0,oe.__autoAllocateDepthBuffer||_e.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),oe.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,q){let se=Ne.get(E);se.__webglFramebuffer=q,se.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(E,q=0,se=0){T=E,S=q,A=se;let oe=!0,Y=null,Pe=!1,ze=!1;if(E){let $e=Ne.get(E);if($e.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(P.FRAMEBUFFER,null),oe=!1;else if($e.__webglFramebuffer===void 0)I.setupRenderTarget(E);else if($e.__hasExternalTextures)I.rebindTextures(E,Ne.get(E.texture).__webglTexture,Ne.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ue=E.depthTexture;if($e.__boundDepthTexture!==Ue){if(Ue!==null&&Ne.has(Ue)&&(E.width!==Ue.image.width||E.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(E)}}let tt=E.texture;(tt.isData3DTexture||tt.isDataArrayTexture||tt.isCompressedArrayTexture)&&(ze=!0);let Fe=Ne.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Fe[q])?Y=Fe[q][se]:Y=Fe[q],Pe=!0):E.samples>0&&I.useMultisampledRTT(E)===!1?Y=Ne.get(E).__webglMultisampledFramebuffer:Array.isArray(Fe)?Y=Fe[se]:Y=Fe,L.copy(E.viewport),F.copy(E.scissor),z=E.scissorTest}else L.copy(N).multiplyScalar(H).floor(),F.copy(te).multiplyScalar(H).floor(),z=he;if(we.bindFramebuffer(P.FRAMEBUFFER,Y)&&oe&&we.drawBuffers(E,Y),we.viewport(L),we.scissor(F),we.setScissorTest(z),Pe){let $e=Ne.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+q,$e.__webglTexture,se)}else if(ze){let $e=Ne.get(E.texture),tt=q||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,$e.__webglTexture,se||0,tt)}b=-1},this.readRenderTargetPixels=function(E,q,se,oe,Y,Pe,ze){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ze=Ne.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ze!==void 0&&(Ze=Ze[ze]),Ze){we.bindFramebuffer(P.FRAMEBUFFER,Ze);try{let $e=E.texture,tt=$e.format,Fe=$e.type;if(!Ie.textureFormatReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ie.textureTypeReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=E.width-oe&&se>=0&&se<=E.height-Y&&P.readPixels(q,se,oe,Y,Ee.convert(tt),Ee.convert(Fe),Pe)}finally{let $e=T!==null?Ne.get(T).__webglFramebuffer:null;we.bindFramebuffer(P.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(E,q,se,oe,Y,Pe,ze){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ze=Ne.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ze!==void 0&&(Ze=Ze[ze]),Ze){let $e=E.texture,tt=$e.format,Fe=$e.type;if(!Ie.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ie.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=E.width-oe&&se>=0&&se<=E.height-Y){we.bindFramebuffer(P.FRAMEBUFFER,Ze);let Ue=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ue),P.bufferData(P.PIXEL_PACK_BUFFER,Pe.byteLength,P.STREAM_READ),P.readPixels(q,se,oe,Y,Ee.convert(tt),Ee.convert(Fe),0);let He=T!==null?Ne.get(T).__webglFramebuffer:null;we.bindFramebuffer(P.FRAMEBUFFER,He);let it=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Hm(P,it,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ue),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Pe),P.deleteBuffer(Ue),P.deleteSync(it),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,q=null,se=0){E.isTexture!==!0&&(mo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,E=arguments[1]);let oe=Math.pow(2,-se),Y=Math.floor(E.image.width*oe),Pe=Math.floor(E.image.height*oe),ze=q!==null?q.x:0,Ze=q!==null?q.y:0;I.setTexture2D(E,0),P.copyTexSubImage2D(P.TEXTURE_2D,se,0,0,ze,Ze,Y,Pe),we.unbindTexture()},this.copyTextureToTexture=function(E,q,se=null,oe=null,Y=0){E.isTexture!==!0&&(mo("WebGLRenderer: copyTextureToTexture function signature has changed."),oe=arguments[0]||null,E=arguments[1],q=arguments[2],Y=arguments[3]||0,se=null);let Pe,ze,Ze,$e,tt,Fe,Ue,He,it,xt=E.isCompressedTexture?E.mipmaps[Y]:E.image;se!==null?(Pe=se.max.x-se.min.x,ze=se.max.y-se.min.y,Ze=se.isBox3?se.max.z-se.min.z:1,$e=se.min.x,tt=se.min.y,Fe=se.isBox3?se.min.z:0):(Pe=xt.width,ze=xt.height,Ze=xt.depth||1,$e=0,tt=0,Fe=0),oe!==null?(Ue=oe.x,He=oe.y,it=oe.z):(Ue=0,He=0,it=0);let hn=Ee.convert(q.format),mt=Ee.convert(q.type),Ke;q.isData3DTexture?(I.setTexture3D(q,0),Ke=P.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(I.setTexture2DArray(q,0),Ke=P.TEXTURE_2D_ARRAY):(I.setTexture2D(q,0),Ke=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,q.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,q.unpackAlignment);let un=P.getParameter(P.UNPACK_ROW_LENGTH),dt=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Bt=P.getParameter(P.UNPACK_SKIP_PIXELS),Gn=P.getParameter(P.UNPACK_SKIP_ROWS),mn=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,xt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,xt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,$e),P.pixelStorei(P.UNPACK_SKIP_ROWS,tt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Fe);let Cs=E.isDataArrayTexture||E.isData3DTexture,bt=q.isDataArrayTexture||q.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let gn=Ne.get(E),xn=Ne.get(q),en=Ne.get(gn.__renderTarget),Rn=Ne.get(xn.__renderTarget);we.bindFramebuffer(P.READ_FRAMEBUFFER,en.__webglFramebuffer),we.bindFramebuffer(P.DRAW_FRAMEBUFFER,Rn.__webglFramebuffer);for(let ss=0;ss<Ze;ss++)Cs&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ne.get(E).__webglTexture,Y,Fe+ss),E.isDepthTexture?(bt&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ne.get(q).__webglTexture,Y,it+ss),P.blitFramebuffer($e,tt,Pe,ze,Ue,He,Pe,ze,P.DEPTH_BUFFER_BIT,P.NEAREST)):bt?P.copyTexSubImage3D(Ke,Y,Ue,He,it+ss,$e,tt,Pe,ze):P.copyTexSubImage2D(Ke,Y,Ue,He,it+ss,$e,tt,Pe,ze);we.bindFramebuffer(P.READ_FRAMEBUFFER,null),we.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else bt?E.isDataTexture||E.isData3DTexture?P.texSubImage3D(Ke,Y,Ue,He,it,Pe,ze,Ze,hn,mt,xt.data):q.isCompressedArrayTexture?P.compressedTexSubImage3D(Ke,Y,Ue,He,it,Pe,ze,Ze,hn,xt.data):P.texSubImage3D(Ke,Y,Ue,He,it,Pe,ze,Ze,hn,mt,xt):E.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Y,Ue,He,Pe,ze,hn,mt,xt.data):E.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Y,Ue,He,xt.width,xt.height,hn,xt.data):P.texSubImage2D(P.TEXTURE_2D,Y,Ue,He,Pe,ze,hn,mt,xt);P.pixelStorei(P.UNPACK_ROW_LENGTH,un),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,dt),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Bt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Gn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,mn),Y===0&&q.generateMipmaps&&P.generateMipmap(Ke),we.unbindTexture()},this.copyTextureToTexture3D=function(E,q,se=null,oe=null,Y=0){return E.isTexture!==!0&&(mo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),se=arguments[0]||null,oe=arguments[1]||null,E=arguments[2],q=arguments[3],Y=arguments[4]||0),mo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,q,se,oe,Y)},this.initRenderTarget=function(E){Ne.get(E).__webglFramebuffer===void 0&&I.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?I.setTextureCube(E,0):E.isData3DTexture?I.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?I.setTexture2DArray(E,0):I.setTexture2D(E,0),we.unbindTexture()},this.resetState=function(){S=0,A=0,T=null,we.reset(),Be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}},Ro=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ge(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Or=class extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Co=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=c0,this.updateRanges=[],this.version=0,this.uuid=qn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Tn=new U,Io=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ci(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=St(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ci(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ci(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ci(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ci(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array),s=St(s,this.array),r=St(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Dt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var If=new U,Pf=new gt,Lf=new gt,Bx=new U,Df=new nt,Aa=new U,xl=new On,Nf=new nt,_l=new Pr,$a=class extends ht{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Lu,this.bindMatrix=new nt,this.bindMatrixInverse=new nt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Yn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Aa),this.boundingBox.expandByPoint(Aa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new On),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Aa),this.boundingSphere.expandByPoint(Aa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xl.copy(this.boundingSphere),xl.applyMatrix4(s),e.ray.intersectsSphere(xl)!==!1&&(Nf.copy(s).invert(),_l.copy(e.ray).applyMatrix4(Nf),!(this.boundingBox!==null&&_l.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,_l)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new gt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Lu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===dm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Pf.fromBufferAttribute(s.attributes.skinIndex,e),Lf.fromBufferAttribute(s.attributes.skinWeight,e),If.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Lf.getComponent(r);if(o!==0){let a=Pf.getComponent(r);Df.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Bx.copy(If).applyMatrix4(Df),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Po=class extends yt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ka=class extends rn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=vn,h=vn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Uf=new nt,zx=new nt,ja=class i{constructor(e=[],t=[]){this.uuid=qn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new nt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new nt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:zx;Uf.multiplyMatrices(a,t[r]),Uf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ka(t,e,e,Xn,li);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Po),this.bones.push(o),this.boneInverses.push(new nt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Vs=class extends Dt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},mr=new nt,Ff=new nt,Ea=[],Of=new Yn,kx=new nt,ho=new ht,uo=new On,Bn=class extends ht{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,kx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mr),Of.copy(e.boundingBox).applyMatrix4(mr),this.boundingBox.union(Of)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new On),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mr),uo.copy(e.boundingSphere).applyMatrix4(mr),this.boundingSphere.union(uo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ho.geometry=this.geometry,ho.material=this.material,ho.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uo.copy(this.boundingSphere),uo.applyMatrix4(n),e.ray.intersectsSphere(uo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,mr),Ff.multiplyMatrices(n,mr),ho.matrixWorld=Ff,ho.raycast(e,Ea);for(let o=0,a=Ea.length;o<a;o++){let c=Ea[o];c.instanceId=r,c.object=this,t.push(c)}Ea.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Vs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ka(new Float32Array(s*this.count),s,this.count,K0,li));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Hs=class extends In{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ja=new U,Qa=new U,Bf=new nt,fo=new Pr,Ra=new On,yl=new U,zf=new U,Br=class extends yt{constructor(e=new vt,t=new Hs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ja.fromBufferAttribute(t,s-1),Qa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ja.distanceTo(Qa);e.setAttribute("lineDistance",new et(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(s),Ra.radius+=r,e.ray.intersectsSphere(Ra)===!1)return;Bf.copy(s).invert(),fo.copy(e.ray).applyMatrix4(Bf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,p=m-1;x<p;x+=l){let g=h.getX(x),v=h.getX(x+1),y=Ca(this,e,fo,c,g,v);y&&t.push(y)}if(this.isLineLoop){let x=h.getX(m-1),p=h.getX(d),g=Ca(this,e,fo,c,x,p);g&&t.push(g)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=d,p=m-1;x<p;x+=l){let g=Ca(this,e,fo,c,x,x+1);g&&t.push(g)}if(this.isLineLoop){let x=Ca(this,e,fo,c,m-1,d);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ca(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(Ja.fromBufferAttribute(o,s),Qa.fromBufferAttribute(o,r),t.distanceSqToSegment(Ja,Qa,yl,zf)>n)return;yl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(yl);if(!(c<e.near||c>e.far))return{distance:c,point:zf.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var kf=new U,Vf=new U,zr=class extends Br{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)kf.fromBufferAttribute(t,s),Vf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+kf.distanceTo(Vf);e.setAttribute("lineDistance",new et(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ec=class extends Br{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Lo=class extends In{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Hf=new nt,T0=new Pr,Ia=new On,Pa=new U,tc=class extends yt{constructor(e=new vt,t=new Lo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ia.copy(n.boundingSphere),Ia.applyMatrix4(s),Ia.radius+=r,e.ray.intersectsSphere(Ia)===!1)return;Hf.copy(s).invert(),T0.copy(e.ray).applyMatrix4(Hf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,x=d;m<x;m++){let p=l.getX(m);Pa.fromBufferAttribute(u,p),Gf(Pa,p,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,x=d;m<x;m++)Pa.fromBufferAttribute(u,m),Gf(Pa,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Gf(i,e,t,n,s,r,o){let a=T0.distanceSqToPoint(i);if(a<t){let c=new U;T0.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var fi=class extends rn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new De:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new U,s=[],r=[],o=[],a=new U,c=new nt;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new U)}r[0]=new U,o[0]=new U;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(nn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(nn(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Do=class extends Zn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new De){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},A0=class extends Do{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ih(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var La=new U,vl=new ih,Ml=new ih,bl=new ih,Vi=class extends Zn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(La.subVectors(s[0],s[1]).add(s[0]),l=La);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(La.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=La),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),vl.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,x,p),Ml.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,x,p),bl.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,x,p)}else this.curveType==="catmullrom"&&(vl.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Ml.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),bl.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(vl.calc(c),Ml.calc(c),bl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Wf(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function Vx(i,e){let t=1-i;return t*t*e}function Hx(i,e){return 2*(1-i)*i*e}function Gx(i,e){return i*i*e}function Mo(i,e,t,n){return Vx(i,e)+Hx(i,t)+Gx(i,n)}function Wx(i,e){let t=1-i;return t*t*t*e}function Xx(i,e){let t=1-i;return 3*t*t*i*e}function qx(i,e){return 3*(1-i)*i*i*e}function Yx(i,e){return i*i*i*e}function bo(i,e,t,n,s){return Wx(i,e)+Xx(i,t)+qx(i,n)+Yx(i,s)}var nc=class extends Zn{constructor(e=new De,t=new De,n=new De,s=new De){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new De){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(bo(e,s.x,r.x,o.x,a.x),bo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},No=class extends Zn{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(bo(e,s.x,r.x,o.x,a.x),bo(e,s.y,r.y,o.y,a.y),bo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ic=class extends Zn{constructor(e=new De,t=new De){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new De){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new De){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},E0=class extends Zn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sc=class extends Zn{constructor(e=new De,t=new De,n=new De){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new De){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Mo(e,s.x,r.x,o.x),Mo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rc=class extends Zn{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Mo(e,s.x,r.x,o.x),Mo(e,s.y,r.y,o.y),Mo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oc=class extends Zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new De){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Wf(a,c.x,l.x,h.x,u.x),Wf(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new De().fromArray(s))}return this}},ac=Object.freeze({__proto__:null,ArcCurve:A0,CatmullRomCurve3:Vi,CubicBezierCurve:nc,CubicBezierCurve3:No,EllipseCurve:Do,LineCurve:ic,LineCurve3:E0,QuadraticBezierCurve:sc,QuadraticBezierCurve3:rc,SplineCurve:oc}),R0=class extends Zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ac[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ac[s.type]().fromJSON(s))}return this}},cc=class extends R0{constructor(e){super(),this.type="Path",this.currentPoint=new De,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ic(this.currentPoint.clone(),new De(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new sc(this.currentPoint.clone(),new De(e,t),new De(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new nc(this.currentPoint.clone(),new De(e,t),new De(n,s),new De(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new oc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new Do(e,t,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var lc=class i extends vt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new U,h=new De;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new et(o,3)),this.setAttribute("normal",new et(a,3)),this.setAttribute("uv",new et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},qt=class i extends vt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],p=n/2,g=0;v(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new et(u,3)),this.setAttribute("normal",new et(f,3)),this.setAttribute("uv",new et(d,2));function v(){let _=new U,R=new U,S=0,A=(t-e)/n;for(let T=0;T<=r;T++){let b=[],M=T/r,L=M*(t-e)+e;for(let F=0;F<=s;F++){let z=F/s,V=z*c+a,G=Math.sin(V),W=Math.cos(V);R.x=L*G,R.y=-M*n+p,R.z=L*W,u.push(R.x,R.y,R.z),_.set(G,A,W).normalize(),f.push(_.x,_.y,_.z),d.push(z,1-M),b.push(m++)}x.push(b)}for(let T=0;T<s;T++)for(let b=0;b<r;b++){let M=x[b][T],L=x[b+1][T],F=x[b+1][T+1],z=x[b][T+1];(e>0||b!==0)&&(h.push(M,L,z),S+=3),(t>0||b!==r-1)&&(h.push(L,F,z),S+=3)}l.addGroup(g,S,0),g+=S}function y(_){let R=m,S=new De,A=new U,T=0,b=_===!0?e:t,M=_===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,p*M,0),f.push(0,M,0),d.push(.5,.5),m++;let L=m;for(let F=0;F<=s;F++){let V=F/s*c+a,G=Math.cos(V),W=Math.sin(V);A.x=b*W,A.y=p*M,A.z=b*G,u.push(A.x,A.y,A.z),f.push(0,M,0),S.x=G*.5+.5,S.y=W*.5*M+.5,d.push(S.x,S.y),m++}for(let F=0;F<s;F++){let z=R+F,V=L+F;_===!0?h.push(V,V+1,z):h.push(V+1,V,z),T+=3}l.addGroup(g,T,_===!0?1:2),g+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var C0=class i extends vt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new et(r,3)),this.setAttribute("normal",new et(r.slice(),3)),this.setAttribute("uv",new et(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let y=new U,_=new U,R=new U;for(let S=0;S<t.length;S+=3)d(t[S+0],y),d(t[S+1],_),d(t[S+2],R),c(y,_,R,v)}function c(v,y,_,R){let S=R+1,A=[];for(let T=0;T<=S;T++){A[T]=[];let b=v.clone().lerp(_,T/S),M=y.clone().lerp(_,T/S),L=S-T;for(let F=0;F<=L;F++)F===0&&T===S?A[T][F]=b:A[T][F]=b.clone().lerp(M,F/L)}for(let T=0;T<S;T++)for(let b=0;b<2*(S-T)-1;b++){let M=Math.floor(b/2);b%2===0?(f(A[T][M+1]),f(A[T+1][M]),f(A[T][M])):(f(A[T][M+1]),f(A[T+1][M+1]),f(A[T+1][M]))}}function l(v){let y=new U;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(v),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){let v=new U;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let _=p(v)/2/Math.PI+.5,R=g(v)/Math.PI+.5;o.push(_,1-R)}m(),u()}function u(){for(let v=0;v<o.length;v+=6){let y=o[v+0],_=o[v+2],R=o[v+4],S=Math.max(y,_,R),A=Math.min(y,_,R);S>.9&&A<.1&&(y<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),R<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,y){let _=v*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function m(){let v=new U,y=new U,_=new U,R=new U,S=new De,A=new De,T=new De;for(let b=0,M=0;b<r.length;b+=9,M+=6){v.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),S.set(o[M+0],o[M+1]),A.set(o[M+2],o[M+3]),T.set(o[M+4],o[M+5]),R.copy(v).add(y).add(_).divideScalar(3);let L=p(R);x(S,M+0,v,L),x(A,M+2,y,L),x(T,M+4,_,L)}}function x(v,y,_,R){R<0&&v.x===1&&(o[y]=v.x-1),_.x===0&&_.z===0&&(o[y]=R/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Uo=class extends cc{constructor(e){super(e),this.uuid=qn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new cc().fromJSON(s))}return this}},Zx={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=yd(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,f,d;if(n&&(r=Qx(i,e,r,t)),i.length>80*t){a=l=i[0],c=h=i[1];for(let m=t;m<s;m+=t)u=i[m],f=i[m+1],u<a&&(a=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return Fo(r,o,t,a,c,d,0),o}};function yd(i,e,t,n,s){let r,o;if(s===h_(i,e,t,n)>0)for(r=e;r<t;r+=n)o=Xf(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=Xf(r,i[r],i[r+1],o);return o&&vc(o,o.next)&&(Bo(o),o=o.next),o}function Gs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(vc(t,t.next)||Ut(t.prev,t,t.next)===0)){if(Bo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Fo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&s_(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?Kx(i,n,s,r):$x(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),Bo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=jx(Gs(i),e,t),Fo(i,e,t,n,s,r,2)):o===2&&Jx(i,e,t,n,s,r):Fo(Gs(i),e,t,n,s,r,1);break}}}function $x(i){let e=i.prev,t=i,n=i.next;if(Ut(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,f=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l,m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&_r(s,a,r,c,o,l,m.x,m.y)&&Ut(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Kx(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Ut(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,m=h<u?h<f?h:f:u<f?u:f,x=a>c?a>l?a:l:c>l?c:l,p=h>u?h>f?h:f:u>f?u:f,g=I0(d,m,e,t,n),v=I0(x,p,e,t,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=g&&_&&_.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=p&&y!==s&&y!==o&&_r(a,h,c,u,l,f,y.x,y.y)&&Ut(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=d&&_.x<=x&&_.y>=m&&_.y<=p&&_!==s&&_!==o&&_r(a,h,c,u,l,f,_.x,_.y)&&Ut(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=g;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=p&&y!==s&&y!==o&&_r(a,h,c,u,l,f,y.x,y.y)&&Ut(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=p&&_!==s&&_!==o&&_r(a,h,c,u,l,f,_.x,_.y)&&Ut(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function jx(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!vc(s,r)&&vd(s,n,n.next,r)&&Oo(s,r)&&Oo(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Bo(n),Bo(n.next),n=i=r),n=n.next}while(n!==i);return Gs(n)}function Jx(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&a_(o,a)){let c=Md(o,a);o=Gs(o,o.next),c=Gs(c,c.next),Fo(o,e,t,n,s,r,0),Fo(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Qx(i,e,t,n){let s=[],r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=yd(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(o_(l));for(s.sort(e_),r=0;r<s.length;r++)t=t_(s[r],t);return t}function e_(i,e){return i.x-e.x}function t_(i,e){let t=n_(i,e);if(!t)return e;let n=Md(t,i);return Gs(n,n.next),Gs(t,t.next)}function n_(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&_r(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),Oo(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&i_(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function i_(i,e){return Ut(i.prev,i,e.prev)<0&&Ut(e.next,i,i.next)<0}function s_(i,e,t,n){let s=i;do s.z===0&&(s.z=I0(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,r_(s)}function r_(i){let e,t,n,s,r,o,a,c,l=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,l*=2}while(o>1);return i}function I0(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function o_(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function _r(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function a_(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!c_(i,e)&&(Oo(i,e)&&Oo(e,i)&&l_(i,e)&&(Ut(i.prev,i,e.prev)||Ut(i,e.prev,e))||vc(i,e)&&Ut(i.prev,i,i.next)>0&&Ut(e.prev,e,e.next)>0)}function Ut(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function vc(i,e){return i.x===e.x&&i.y===e.y}function vd(i,e,t,n){let s=Na(Ut(i,e,t)),r=Na(Ut(i,e,n)),o=Na(Ut(t,n,i)),a=Na(Ut(t,n,e));return!!(s!==r&&o!==a||s===0&&Da(i,t,e)||r===0&&Da(i,n,e)||o===0&&Da(t,i,n)||a===0&&Da(t,e,n))}function Da(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Na(i){return i>0?1:i<0?-1:0}function c_(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&vd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Oo(i,e){return Ut(i.prev,i,i.next)<0?Ut(i,e,i.next)>=0&&Ut(i,i.prev,e)>=0:Ut(i,e,i.prev)<0||Ut(i,i.next,e)<0}function l_(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Md(i,e){let t=new P0(i.i,i.x,i.y),n=new P0(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Xf(i,e,t,n){let s=new P0(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Bo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function P0(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function h_(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var So=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];qf(e),Yf(n,e);let o=e.length;t.forEach(qf);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Yf(n,t[c]);let a=Zx.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function qf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Yf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var hc=class i extends vt{constructor(e=new Uo([new De(.5,.5),new De(-.5,.5),new De(-.5,-.5),new De(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new et(s,3)),this.setAttribute("uv",new et(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:u_,y,_=!1,R,S,A,T;g&&(y=g.getSpacedPoints(h),_=!0,f=!1,R=g.computeFrenetFrames(h,!1),S=new U,A=new U,T=new U),f||(p=0,d=0,m=0,x=0);let b=a.extractPoints(l),M=b.shape,L=b.holes;if(!So.isClockWise(M)){M=M.reverse();for(let K=0,ne=L.length;K<ne;K++){let P=L[K];So.isClockWise(P)&&(L[K]=P.reverse())}}let z=So.triangulateShape(M,L),V=M;for(let K=0,ne=L.length;K<ne;K++){let P=L[K];M=M.concat(P)}function G(K,ne,P){return ne||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(ne,P)}let W=M.length,X=z.length;function H(K,ne,P){let Ce,_e,Ie,we=K.x-ne.x,qe=K.y-ne.y,Ne=P.x-K.x,I=P.y-K.y,w=we*we+qe*qe,$=we*I-qe*Ne;if(Math.abs($)>Number.EPSILON){let ce=Math.sqrt(w),C=Math.sqrt(Ne*Ne+I*I),D=ne.x-qe/ce,Z=ne.y+we/ce,ee=P.x-I/C,xe=P.y+Ne/C,Ve=((ee-D)*I-(xe-Z)*Ne)/(we*I-qe*Ne);Ce=D+we*Ve-K.x,_e=Z+qe*Ve-K.y;let le=Ce*Ce+_e*_e;if(le<=2)return new De(Ce,_e);Ie=Math.sqrt(le/2)}else{let ce=!1;we>Number.EPSILON?Ne>Number.EPSILON&&(ce=!0):we<-Number.EPSILON?Ne<-Number.EPSILON&&(ce=!0):Math.sign(qe)===Math.sign(I)&&(ce=!0),ce?(Ce=-qe,_e=we,Ie=Math.sqrt(w)):(Ce=we,_e=qe,Ie=Math.sqrt(w/2))}return new De(Ce/Ie,_e/Ie)}let fe=[];for(let K=0,ne=V.length,P=ne-1,Ce=K+1;K<ne;K++,P++,Ce++)P===ne&&(P=0),Ce===ne&&(Ce=0),fe[K]=H(V[K],V[P],V[Ce]);let k=[],N,te=fe.concat();for(let K=0,ne=L.length;K<ne;K++){let P=L[K];N=[];for(let Ce=0,_e=P.length,Ie=_e-1,we=Ce+1;Ce<_e;Ce++,Ie++,we++)Ie===_e&&(Ie=0),we===_e&&(we=0),N[Ce]=H(P[Ce],P[Ie],P[we]);k.push(N),te=te.concat(N)}for(let K=0;K<p;K++){let ne=K/p,P=d*Math.cos(ne*Math.PI/2),Ce=m*Math.sin(ne*Math.PI/2)+x;for(let _e=0,Ie=V.length;_e<Ie;_e++){let we=G(V[_e],fe[_e],Ce);re(we.x,we.y,-P)}for(let _e=0,Ie=L.length;_e<Ie;_e++){let we=L[_e];N=k[_e];for(let qe=0,Ne=we.length;qe<Ne;qe++){let I=G(we[qe],N[qe],Ce);re(I.x,I.y,-P)}}}let he=m+x;for(let K=0;K<W;K++){let ne=f?G(M[K],te[K],he):M[K];_?(A.copy(R.normals[0]).multiplyScalar(ne.x),S.copy(R.binormals[0]).multiplyScalar(ne.y),T.copy(y[0]).add(A).add(S),re(T.x,T.y,T.z)):re(ne.x,ne.y,0)}for(let K=1;K<=h;K++)for(let ne=0;ne<W;ne++){let P=f?G(M[ne],te[ne],he):M[ne];_?(A.copy(R.normals[K]).multiplyScalar(P.x),S.copy(R.binormals[K]).multiplyScalar(P.y),T.copy(y[K]).add(A).add(S),re(T.x,T.y,T.z)):re(P.x,P.y,u/h*K)}for(let K=p-1;K>=0;K--){let ne=K/p,P=d*Math.cos(ne*Math.PI/2),Ce=m*Math.sin(ne*Math.PI/2)+x;for(let _e=0,Ie=V.length;_e<Ie;_e++){let we=G(V[_e],fe[_e],Ce);re(we.x,we.y,u+P)}for(let _e=0,Ie=L.length;_e<Ie;_e++){let we=L[_e];N=k[_e];for(let qe=0,Ne=we.length;qe<Ne;qe++){let I=G(we[qe],N[qe],Ce);_?re(I.x,I.y+y[h-1].y,y[h-1].x+P):re(I.x,I.y,u+P)}}}B(),J();function B(){let K=s.length/3;if(f){let ne=0,P=W*ne;for(let Ce=0;Ce<X;Ce++){let _e=z[Ce];Me(_e[2]+P,_e[1]+P,_e[0]+P)}ne=h+p*2,P=W*ne;for(let Ce=0;Ce<X;Ce++){let _e=z[Ce];Me(_e[0]+P,_e[1]+P,_e[2]+P)}}else{for(let ne=0;ne<X;ne++){let P=z[ne];Me(P[2],P[1],P[0])}for(let ne=0;ne<X;ne++){let P=z[ne];Me(P[0]+W*h,P[1]+W*h,P[2]+W*h)}}n.addGroup(K,s.length/3-K,0)}function J(){let K=s.length/3,ne=0;ae(V,ne),ne+=V.length;for(let P=0,Ce=L.length;P<Ce;P++){let _e=L[P];ae(_e,ne),ne+=_e.length}n.addGroup(K,s.length/3-K,1)}function ae(K,ne){let P=K.length;for(;--P>=0;){let Ce=P,_e=P-1;_e<0&&(_e=K.length-1);for(let Ie=0,we=h+p*2;Ie<we;Ie++){let qe=W*Ie,Ne=W*(Ie+1),I=ne+Ce+qe,w=ne+_e+qe,$=ne+_e+Ne,ce=ne+Ce+Ne;Q(I,w,$,ce)}}}function re(K,ne,P){c.push(K),c.push(ne),c.push(P)}function Me(K,ne,P){de(K),de(ne),de(P);let Ce=s.length/3,_e=v.generateTopUV(n,s,Ce-3,Ce-2,Ce-1);Ae(_e[0]),Ae(_e[1]),Ae(_e[2])}function Q(K,ne,P,Ce){de(K),de(ne),de(Ce),de(ne),de(P),de(Ce);let _e=s.length/3,Ie=v.generateSideWallUV(n,s,_e-6,_e-3,_e-2,_e-1);Ae(Ie[0]),Ae(Ie[1]),Ae(Ie[3]),Ae(Ie[1]),Ae(Ie[2]),Ae(Ie[3])}function de(K){s.push(c[K*3+0]),s.push(c[K*3+1]),s.push(c[K*3+2])}function Ae(K){r.push(K.x),r.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return f_(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ac[s.type]().fromJSON(s)),new i(n,e.options)}},u_={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new De(r,o),new De(a,c),new De(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],m=e[s*3+2],x=e[r*3],p=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new De(o,1-c),new De(l,1-u),new De(f,1-m),new De(x,1-g)]:[new De(a,1-c),new De(h,1-u),new De(d,1-m),new De(p,1-g)]}};function f_(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ws=class i extends C0{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var dn=class i extends vt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new U,f=new U,d=[],m=[],x=[],p=[];for(let g=0;g<=n;g++){let v=[],y=g/n,_=0;g===0&&o===0?_=.5/t:g===n&&c===Math.PI&&(_=-.5/t);for(let R=0;R<=t;R++){let S=R/t;u.x=-e*Math.cos(s+S*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(s+S*r)*Math.sin(o+y*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),p.push(S+_,1-y),v.push(l++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let y=h[g][v+1],_=h[g][v],R=h[g+1][v],S=h[g+1][v+1];(g!==0||o>0)&&d.push(y,_,S),(g!==n-1||c<Math.PI)&&d.push(_,R,S)}this.setIndex(d),this.setAttribute("position",new et(m,3)),this.setAttribute("normal",new et(x,3)),this.setAttribute("uv",new et(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var gs=class i extends vt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new U,u=new U,f=new U;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){let x=m/s*r,p=d/n*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(x),u.y=(e+t*Math.cos(p))*Math.sin(x),u.z=t*Math.sin(p),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(m/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){let x=(s+1)*d+m-1,p=(s+1)*(d-1)+m-1,g=(s+1)*(d-1)+m,v=(s+1)*d+m;o.push(x,p,v),o.push(p,g,v)}this.setIndex(o),this.setAttribute("position",new et(a,3)),this.setAttribute("normal",new et(c,3)),this.setAttribute("uv",new et(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var kr=class i extends vt{constructor(e=new rc(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,c=new U,l=new De,h=new U,u=[],f=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new et(u,3)),this.setAttribute("normal",new et(f,3)),this.setAttribute("uv",new et(d,2));function x(){for(let y=0;y<t;y++)p(y);p(r===!1?t:0),v(),g()}function p(y){h=e.getPointAt(y/t,h);let _=o.normals[y],R=o.binormals[y];for(let S=0;S<=s;S++){let A=S/s*Math.PI*2,T=Math.sin(A),b=-Math.cos(A);c.x=b*_.x+T*R.x,c.y=b*_.y+T*R.y,c.z=b*_.z+T*R.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function g(){for(let y=1;y<=t;y++)for(let _=1;_<=s;_++){let R=(s+1)*(y-1)+(_-1),S=(s+1)*y+(_-1),A=(s+1)*y+_,T=(s+1)*(y-1)+_;m.push(R,S,T),m.push(S,A,T)}}function v(){for(let y=0;y<=t;y++)for(let _=0;_<=s;_++)l.x=y/t,l.y=_/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ac[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Mt=class extends In{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eh,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},zn=class extends Mt{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new De(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return nn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var $n=class extends In{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eh,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=W0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Ua(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function d_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function p_(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Zf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function bd(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var xs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},L0=class extends xs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Du,endingEnd:Du}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Nu:r=e,a=2*t-n;break;case Uu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Nu:o=e,c=2*n-t;break;case Uu:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),x=m*m,p=x*m,g=-f*p+2*f*x-f*m,v=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*m+1,y=(-1-d)*p+(1.5+d)*x+.5*m,_=d*p-d*x;for(let R=0;R!==a;++R)r[R]=g*o[h+R]+v*o[l+R]+y*o[c+R]+_*o[u+R];return r}},D0=class extends xs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},N0=class extends xs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Kn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ua(t,this.TimeBufferType),this.values=Ua(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ua(e.times,Array),values:Ua(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new N0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new D0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new L0(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Rr:t=this.InterpolantFactoryMethodDiscrete;break;case Cr:t=this.InterpolantFactoryMethodLinear;break;case Wc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rr;case this.InterpolantFactoryMethodLinear:return Cr;case this.InterpolantFactoryMethodSmooth:return Wc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&d_(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Wc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let x=t[u+m];if(x!==t[f+m]||x!==t[d+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=Cr;var _s=class extends Kn{constructor(e,t,n){super(e,t,n)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=Rr;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var uc=class extends Kn{};uc.prototype.ValueTypeName="color";var Hi=class extends Kn{};Hi.prototype.ValueTypeName="number";var U0=class extends xs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)ut.slerpFlat(r,0,o,l-a,o,l,c);return r}},Gi=class extends Kn{InterpolantFactoryMethodLinear(e){return new U0(this.times,this.values,this.getValueSize(),e)}};Gi.prototype.ValueTypeName="quaternion";Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends Kn{constructor(e,t,n){super(e,t,n)}};ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=Rr;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends Kn{};Wi.prototype.ValueTypeName="vector";var fc=class{constructor(e="",t=-1,n=[],s=pm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=qn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(g_(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Kn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=p_(c);c=Zf(c,1,h),l=Zf(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Hi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,m,x){if(d.length!==0){let p=[],g=[];bd(d,p,g,m),p.length!==0&&x.push(new u(f,p,g))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let x=0;x<f[m].morphTargets.length;x++)d[f[m].morphTargets[x]]=-1;for(let x in d){let p=[],g=[];for(let v=0;v!==f[m].morphTargets.length;++v){let y=f[m];p.push(y.time),g.push(y.morphTarget===x?1:0)}s.push(new Hi(".morphTargetInfluence["+x+"]",p,g))}c=d.length*o}else{let d=".bones["+t[u].name+"]";n(Wi,d+".position",f,"pos",s),n(Gi,d+".quaternion",f,"rot",s),n(Wi,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function m_(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Hi;case"vector":case"vector2":case"vector3":case"vector4":return Wi;case"color":return uc;case"quaternion":return Gi;case"bool":case"boolean":return _s;case"string":return ys}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function g_(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=m_(i.type);if(i.times===void 0){let t=[],n=[];bd(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var fs={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},F0=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},x_=new F0,Xi=class{constructor(e){this.manager=e!==void 0?e:x_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Xi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Di={},O0=class extends Error{constructor(e,t){super(e),this.response=t}},zo=class extends Xi{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=fs.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Di[e]!==void 0){Di[e].push({onLoad:t,onProgress:n,onError:s});return}Di[e]=[],Di[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Di[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,x=0,p=new ReadableStream({start(g){v();function v(){u.read().then(({done:y,value:_})=>{if(y)g.close();else{x+=_.byteLength;let R=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let S=0,A=h.length;S<A;S++){let T=h[S];T.onProgress&&T.onProgress(R)}g.enqueue(_),v()}},y=>{g.error(y)})}}});return new Response(p)}else throw new O0(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{fs.add(e,l);let h=Di[e];delete Di[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Di[e];if(h===void 0)throw this.manager.itemError(e),l;delete Di[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var B0=class extends Xi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=fs.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Ao("img");function c(){h(),fs.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var Vr=class extends Xi{constructor(e){super(e)}load(e,t,n,s){let r=new rn,o=new B0(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Hr=class extends yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},dc=class extends Hr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Sl=new nt,$f=new U,Kf=new U,ko=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Eo,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;$f.setFromMatrixPosition(e.matrixWorld),t.position.copy($f),Kf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Kf),t.updateMatrixWorld(),Sl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Sl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},z0=class extends ko{constructor(){super(new Zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Ir*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},pc=class extends Hr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new z0}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},jf=new nt,po=new U,wl=new U,k0=class extends ko{constructor(){super(new Zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new De(4,2),this._viewportCount=6,this._viewports=[new gt(2,1,1,1),new gt(0,1,1,1),new gt(3,1,1,1),new gt(1,1,1,1),new gt(3,0,1,1),new gt(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),po.setFromMatrixPosition(e.matrixWorld),n.position.copy(po),wl.copy(n.position),wl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(wl),n.updateMatrixWorld(),s.makeTranslation(-po.x,-po.y,-po.z),jf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jf)}},vs=class extends Hr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new k0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},V0=class extends ko{constructor(){super(new Nr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xs=class extends Hr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new V0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ms=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var mc=class extends Xi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=fs.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return fs.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),fs.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});fs.add(e,c),r.manager.itemStart(e)}};var sh="\\[\\]\\.:\\/",__=new RegExp("["+sh+"]","g"),rh="[^"+sh+"]",y_="[^"+sh.replace("\\.","")+"]",v_=/((?:WC+[\/:])*)/.source.replace("WC",rh),M_=/(WCOD+)?/.source.replace("WCOD",y_),b_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rh),S_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rh),w_=new RegExp("^"+v_+M_+b_+S_+"$"),T_=["material","materials","bones","map"],H0=class{constructor(e,t,n){let s=n||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ct=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(__,"")}static parseTrackName(e){let t=w_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);T_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=H0;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fy=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var ye=(i=0,e=0,t=0)=>new U(i,e,t),{sin:ge,cos:je,PI:We,sqrt:Oy}=Math,Et=(i,e,t)=>i+(e-i)*t;function me(i,e=0,t=1){let n=qi.clamp((i-e)/(t-e),0,1);return n*n*n*(10+n*(-15+6*n))}function Yt(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}function at(i,e=0,t=0,n=0){let s=new Gt;return i.add(s),s.position.set(e,t,n),s}function _t(i,e,t,n=0,s=0,r=0){let o=new ht(e,t);return i.add(o),o.position.set(n,s,r),o}function zt(i,e=.7,t=0){return new Mt({color:i,roughness:e,metalness:t})}var Sd=new ui,A_=new Ws(1,0),E_=new qt(1,1,1,12),oh=new $n;function bs(i,e,t,n,s=!1){if(!n.length)return;let r=new Bn(e,t,n.length),o=new yt;return n.forEach(([a,c,l,h,u,f,d,m=0,x=0,p=0],g)=>{o.position.set(c,l,h),o.scale.set(u,f,d),o.rotation.set(x,m,p,"YXZ"),o.updateMatrix(),r.setMatrixAt(g,o.matrix),r.setColorAt(g,new Ge(a))}),i.add(r),r.castShadow=s,r.receiveShadow=!0,r}function jt(i){let e=[],t=[],n=[],s=[];return{block:(...r)=>e.push(r),ball:(...r)=>t.push(r),cylinder:(...r)=>n.push(r),shine:(...r)=>s.push(r),finish(r=!1){bs(i,Sd,oh,e,r),bs(i,A_,oh,t,r),bs(i,E_,oh,n,r),bs(i,Sd,new Nt,s)}}}var ah=`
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
}`;function wd(i){let e={value:0},t=_t(i.scene,new dn(1,32,18),new Wt({depthWrite:!1,side:sn,uniforms:{clock:e},vertexShader:`varying vec3 ray;
    void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 ray;
    uniform float clock;
    ${ah}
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
    }`}));return t.renderOrder=-20,{clock:e,sky:t}}function Td(i){let e=i.roots.bay.root,t=i.props.aerial;t.anisotropy=Math.min(4,i.r.capabilities.getMaxAnisotropy());let n={clock:i.weather.clock,photo:{value:t},county:{value:i.props.route},groves:{value:i.props.farm}},s=`
    float bank(vec2 p,float t){
      vec2 offset=vec2(.068*t,.029*t);
      vec2 base=(p+offset)*.36;
      float broad=fbm(base+.31*noise(base*1.74));
      float detail=fbm(3.*base-vec2(.017*t,0.));
      return broad*.65+detail*.35;
    }
  `,r=_t(e,new Xt(150,150),new Wt({uniforms:n,vertexShader:`varying vec2 pos;
      void main(){
        vec4 world=modelMatrix*vec4(position,1.);
        pos=world.xz;
        gl_Position=projectionMatrix*viewMatrix*world;
      }`,fragmentShader:`uniform sampler2D photo,county,groves;
      uniform float clock;
      varying vec2 pos;
      ${ah}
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
      }`}));r.rotation.x=-We/2;for(let[o,a,c]of[[.31,7.6,4],[.67,3.9,3],[1.05,3.55,3.1],[2.2,1,0],[5.25,.78,9]]){let l=_t(e,new Xt(120,120),new Wt({uniforms:{...n,scale:{value:a},seed:{value:c},level:{value:o}},transparent:!0,depthWrite:!1,side:wt,vertexShader:`varying vec2 pos;
        void main(){
          vec4 world=modelMatrix*vec4(position,1.);
          pos=world.xz;
          gl_Position=projectionMatrix*viewMatrix*world;
        }`,fragmentShader:`varying vec2 pos; uniform float level,clock,scale,seed;
        ${ah}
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
        }`}),0,o,0);l.rotation.x=-We/2}i.bay=o=>{let a=i.weather.clock.value,c=i.cam,l=me(c.aspect,.64,1.67),h=3.95-2.18*l+.19*ge(a*.235),u=.74-1.25*l+.13*je(a*.29),f=Math.min(24.1,20.2/c.aspect/.65)+.21*ge(a*.47),[d,m]=[[3.88,-4.43],[3.13,-2.29],[2.29,-1.87],[3.25,1.61],[3,2.84]][i.zone],x=me(o,0,1.12),p=me(o,.54,4.65),g=ye(h,f+2.45*x,u);new No(g,ye(d,f+3,m),ye(-28.12,7.6,31.85),ye(-28.12,.18,31.85)).getPoint(p,c.position),c.rotation.set(-We/2,0,0)}}var Pn={x:1.01,cart:8.1,ground:-.407},Wr=1.12,fh=6.35,Ad=2.48,Ed=7.2,Rd=2.45,Zs=10.8,jn=6.2,R_=Wr,lh=Wr+fh,Cd=i=>-We*.5*me(i,R_,lh),Ho=[{x:Pn.x,z:Pn.cart-.72-Wr}];for(let i=1;i<=512;i++){let e=Ho[i-1],t=fh/512,n=Cd(Wr+(i-.5)*t);Ho.push({x:e.x-ge(n)*t,z:e.z-je(n)*t})}var hh=Ho.at(-1),Xr=hh.z;function dh(i){if(i<=Wr)return{x:Pn.x,z:Pn.cart-.72-i,yaw:0};if(i>=lh)return{x:hh.x+i-lh,z:hh.z,yaw:-We/2};let e=(i-Wr)*512/fh,t=Math.min(511,Math.floor(e)),n=Ho[t],s=Ho[t+1];return{x:n.x+(s.x-n.x)*(e-t),z:n.z+(s.z-n.z)*(e-t),yaw:Cd(i)}}var uh=(i,e)=>{let t=Math.max(0,Math.min(1,i/e));return e*t**4*(2.5-3*t+t*t)+Math.max(0,i-e)};function C_(i){return Ad*uh(i-.25,1.85)+(Ed-Ad)*uh(i-4.35,3.25)}function ch(i){let e=Math.min(jn,Math.max(0,i));return Ed*(e-uh(e-1.8,jn-1.8))}function ph(i,e=0){let t=C_(i)+ch(e),n=dh(t),s=me(e,.18,4.54);n.z-=4.4*s;let r=Math.min(jn,e+.001),o=4.4*(me(r,.18,4.54)-s);return o>0&&(n.yaw+=Math.atan2(o,ch(r)-ch(e))),{...n,distance:t}}var mh={full:[[[-.165,.05205,-.139,.1667786,-.0637683,.2795993,.9433678],[-.165,.0512729,-.139,.1667786,-.0637683,.2795993,.9433678],[-.165,.0489631,-.139,.1667786,-.0637683,.2795993,.9433678],[-.165,.0451204,-.139,.1667786,-.0637683,.2795993,.9433678],[-.165,.0397449,-.139,.1667786,-.0637683,.2795993,.9433678],[-.165,.0328366,-.139,.1667786,-.0637683,.2795993,.9433678],[-.165,.0243955,-.139,.1667786,-.0637683,.2795993,.9433678],[-.165,.0144216,-.139,.1667786,-.0637683,.2795993,.9433678],[-.1649824,.0134537,-.1390241,.1659306,-.0636311,.2790734,.9436823],[-.1649575,.0131357,-.1390586,.1649858,-.0634766,.2784958,.9440289],[-.1649406,.0128883,-.1390889,.1639096,-.063269,.2779985,.9443768],[-.1649271,.0128366,-.1391184,.1627913,-.0630354,.2775767,.9447098],[-.1649153,.0127867,-.1391489,.1616346,-.0627792,.277216,.9450314],[-.1649049,.0127378,-.1391807,.1604252,-.0624984,.2769065,.9453468],[-.1648955,.0126889,-.1392143,.1591474,-.0621904,.2766381,.9456616],[-.1648869,.0126393,-.13925,.1577867,-.0618529,.2764031,.9459804],[-.1648789,.0125881,-.1392882,.1563282,-.0614831,.2761934,.9463079],[-.1648712,.0125345,-.1393292,.1547576,-.0610787,.2760009,.9466484],[-.1648635,.0124777,-.1393734,.1530581,-.060636,.2758187,.9470062],[-.1648584,.0124219,-.139421,.1512228,-.060137,.2757381,.9473562],[-.1648592,.0123739,-.1394722,.1492513,-.0595573,.2758962,.9476594],[-.1648646,.0123302,-.1395276,.1471232,-.0589014,.2762371,.9479339],[-.1648727,.0122871,-.1395875,.1448186,-.058175,.2766966,.9481995],[-.1648789,.0122373,-.13965,.1424036,-.057429,.2770861,.9484969],[-.1648767,.0121716,-.1397109,.1400129,-.056745,.2771433,.9488773],[-.1648665,.0120901,-.1397712,.1376172,-.0561116,.2768831,.9493413],[-.1648496,.0119958,-.1398312,.1351956,-.0555139,.2763536,.9498785],[-.1648364,.0119171,-.1398884,.132873,-.0549227,.2759577,.9503555],[-.1648293,.0118532,-.139943,.1306553,-.0543236,.2757995,.9507433],[-.164828,.0118023,-.1399961,.1284986,-.0537067,.2758667,.9510528],[-.1648314,.0117615,-.140049,.1263514,-.0530637,.2761256,.9513014],[-.1648361,.0117218,-.1401034,.1241336,-.0523923,.2764434,.9515382],[-.1648418,.0116813,-.1401604,.1218007,-.0516814,.276807,.9517729],[-.1648486,.0116397,-.1402209,.1193162,-.0509192,.2772261,.9520067],[-.1648569,.0115966,-.1402858,.1166423,-.0500934,.2777127,.9522399],[-.1648666,.0115511,-.140356,.1137365,-.049191,.2782745,.9524744],[-.1648733,.0114927,-.1404317,.1105874,-.0482336,.2787121,.9527663],[-.1648729,.0114128,-.1405125,.1071914,-.047242,.2788663,.9531589],[-.1648669,.0113212,-.1405992,.1035079,-.0461965,.2787903,.9536394],[-.1648553,.0112101,-.1406928,.0994799,-.0450792,.2784888,.9542095],[-.1648395,.0110792,-.1407946,.0950419,-.0438648,.2780066,.9548588],[-.1648201,.0109286,-.1409058,.0901233,-.0425282,.2773791,.9555784],[-.1647984,.0107593,-.1410267,.0846933,-.0410557,.2766464,.9563516],[-.1647771,.010582,-.1411526,.0789436,-.0394894,.2759244,.9571177],[-.1647567,.0104048,-.1412845,.0728293,-.0378154,.2752268,.9578707],[-.1647369,.0102305,-.141424,.066254,-.0360067,.2745541,.9586105],[-.164718,.0100524,-.1415727,.0591206,-.0340359,.2739088,.9593333],[-.164694,.0098497,-.1417298,.0514226,-.0319207,.2730042,.960107],[-.1646624,.0096127,-.1418958,.043096,-.0296514,.2716908,.9609618],[-.1646276,.0093515,-.1420712,.0340627,-.027192,.270178,.9618234],[-.1645938,.0090979,-.1422565,.0242487,-.0245117,.2686562,.9626188],[-.1645603,.0088222,-.1424532,.0135085,-.0215718,.2670897,.9633356],[-.1645268,.0085191,-.142662,.0016797,-.018329,.2654408,.9639515],[-.1644949,.0083382,-.1428634,-.0100362,-.0151135,.2637954,.964408],[-.1644671,.0084442,-.1430322,-.0198157,-.0124248,.2623304,.9646946],[-.1644431,.0085327,-.1431708,-.0277233,-.01025,.2610556,.9648712],[-.1644214,.0086065,-.1432783,-.0337946,-.0085751,.2598916,.9650083],[-.1644002,.0086447,-.1433558,-.0381493,-.0073633,.258738,.9651659],[-.1643799,.0086541,-.143406,-.0409671,-.0065655,.2576261,.9653535],[-.1643613,.0086376,-.1434315,-.0423999,-.0061404,.2565898,.9655704],[-.1643447,.0085986,-.1434345,-.0425754,-.0060542,.2556603,.9658098],[-.1643306,.0085414,-.1434158,-.0415228,-.0062987,.2548546,.966067],[-.1643192,.0084651,-.1433758,-.039234,-.0068754,.2541873,.9663345],[-.1643102,.0083708,-.1433168,-.0358245,-.0077516,.2536363,.966605],[-.1643025,.0082584,-.1432414,-.0314101,-.0088941,.2531476,.9668768],[-.1642945,.008129,-.1431551,-.0262807,-.0102227,.2526201,.9671546],[-.1642859,.0079949,-.1430593,-.0204982,-.0117204,.2520356,.9674299],[-.1642768,.0078539,-.142955,-.0140849,-.0133809,.251388,.9676914],[-.1642675,.0077029,-.1428457,-.0072474,-.0151505,.2507046,.967918],[-.1642563,.0076914,-.1427678,-.0023399,-.0164215,.2499193,.9681246],[-.1642429,.0076983,-.1427264,2583e-7,-.0170942,.2490305,.9683447],[-.1642281,.0076661,-.1427161,8886e-7,-.0172611,.2480779,.968586],[-.1642122,.0076014,-.1427319,-1389e-7,-.0170038,.2470846,.9688447],[-.1641957,.00751,-.1427689,-.0025405,-.0163961,.2460583,.969113],[-.164179,.0074126,-.1428095,-.0052048,-.015721,.2450144,.9693781],[-.1641636,.0073786,-.1428214,-.0060041,-.0155174,.2440182,.9696279],[-.164149,.0073356,-.142822,-.0060613,-.0155009,.2430469,.9698718],[-.1641345,.0072932,-.1428228,-.0061269,-.0154823,.2420845,.9701123],[-.1641203,.0072513,-.1428235,-.0061927,-.0154636,.2411347,.9703488],[-.1641065,.0072102,-.1428242,-.006257,-.0154454,.2402014,.9705801],[-.164093,.0071698,-.1428249,-.0063159,-.0154285,.2392873,.9708058],[-.16408,.0071303,-.1428255,-.0063747,-.0154117,.2383948,.9710252],[-.1640674,.007092,-.1428262,-.0064337,-.0153949,.237526,.9712379],[-.1640552,.0070547,-.1428268,-.0064927,-.0153781,.2366823,.9714437],[-.1640435,.0070186,-.1428274,-.0065515,-.0153614,.2358635,.9716427],[-.1640322,.0069834,-.1428279,-.0065961,-.0153483,.235071,.9718347],[-.1640213,.0069489,-.142828,-.006617,-.0153409,.2343038,.9720199],[-.1640109,.0069151,-.1428278,-.0066164,-.0153389,.2335614,.9721986],[-.1640009,.0068822,-.1428274,-.0065969,-.0153414,.2328432,.9723709],[-.1639912,.0068499,-.1428267,-.0065609,-.0153479,.2321476,.9725374],[-.1639834,.0068237,-.1428261,-.0065229,-.0153557,.2315857,.9726714],[-.1639783,.006806,-.1428255,-.0064905,-.0153625,.2312087,.9727613],[-.1639739,.0067909,-.1428249,-.0064559,-.01537,.2308913,.9728368],[-.1639698,.0067767,-.1428244,-.0064196,-.0153779,.2305934,.9729075],[-.1639659,.0067628,-.1428238,-.0063823,-.0153861,.2303024,.9729766],[-.163962,.0067491,-.1428232,-.0063439,-.0153947,.2300157,.9730445],[-.1639581,.0067355,-.1428226,-.0063043,-.0154035,.2297328,.9731115],[-.1639543,.006722,-.142822,-.006264,-.0154125,.2294524,.9731777],[-.1639505,.0067087,-.1428214,-.0062227,-.0154216,.2291744,.9732434],[-.1639468,.0066955,-.1428207,-.0061796,-.0154313,.2289019,.9733076],[-.1639433,.0066826,-.14282,-.0061342,-.0154414,.2286369,.97337],[-.1639398,.0066701,-.1428194,-.0060886,-.0154516,.2283798,.9734305],[-.1639365,.0066581,-.1428187,-.0060434,-.0154617,.2281326,.9734886],[-.1639333,.0066465,-.142818,-.0059989,-.0154718,.2278947,.9735444],[-.1639303,.0066352,-.1428174,-.005955,-.0154816,.2276653,.9735982],[-.1639273,.0066244,-.1428168,-.0059119,-.0154913,.227443,.9736503],[-.1639244,.0066138,-.1428162,-.0058698,-.0155009,.2272278,.9737006],[-.1639217,.0066036,-.1428156,-.0058287,-.0155101,.2270193,.9737493],[-.163919,.0065936,-.142815,-.0057886,-.0155191,.2268152,.973797],[-.1639163,.0065838,-.1428144,-.0057495,-.0155279,.2266162,.9738434],[-.1639138,.0065743,-.1428139,-.0057117,-.0155365,.2264217,.9738887],[-.1639113,.006565,-.1428133,-.0056747,-.0155448,.2262324,.9739328],[-.1639089,.0065559,-.1428128,-.0056388,-.0155529,.2260468,.973976]],[[-.052,.0713491,-.175,-.2719492,.1893932,-.2330993,.9142421],[-.052,.070572,-.175,-.2719492,.1893932,-.2330993,.9142421],[-.052,.0682622,-.175,-.2719492,.1893932,-.2330993,.9142421],[-.052,.0644195,-.175,-.2719492,.1893932,-.2330993,.9142421],[-.052,.059044,-.175,-.2719492,.1893932,-.2330993,.9142421],[-.052,.0521357,-.175,-.2719492,.1893932,-.2330993,.9142421],[-.052,.0436946,-.175,-.2719492,.1893932,-.2330993,.9142421],[-.052,.0337206,-.175,-.2719492,.1893932,-.2330993,.9142421],[-.052,.0222139,-.175,-.2719492,.1893932,-.2330993,.9142421],[-.0520604,.016685,-.1750689,-.2741593,.1884272,-.2318451,.9141005],[-.0521977,.0172979,-.1752258,-.2783409,.1865952,-.2294728,.9138112],[-.0523482,.0165326,-.1753956,-.2822907,.1848443,-.2271761,.9135292],[-.0525021,.0165735,-.1755378,-.2870314,.1825671,-.2237417,.9133576],[-.0526763,.0166108,-.1756854,-.2920461,.1800555,-.2197586,.9132335],[-.0528581,.0166817,-.1758343,-.2971098,.1774695,-.2155695,.9131047],[-.0530457,.0167533,-.1759893,-.3023402,.1747935,-.2112545,.9129125],[-.0532414,.0168263,-.1761524,-.3078001,.1719913,-.2067678,.9126474],[-.0534491,.0168875,-.1763133,-.3132098,.169096,-.2019573,.912425],[-.0536575,.0169842,-.1764744,-.318594,.1662007,-.1971271,.9121492],[-.0538665,.0170912,-.1766359,-.323943,.1633034,-.1922964,.9118197],[-.0540839,.0171781,-.1767914,-.329114,.1603644,-.1872419,.9115415],[-.0543113,.0172569,-.1769435,-.3342088,.1573516,-.1818996,.9112945],[-.054542,.0173397,-.1770919,-.3391851,.1543396,-.1764511,.9110422],[-.0547785,.0174302,-.1772391,-.3440862,.151276,-.1708931,.9107776],[-.0550239,.0175114,-.1773871,-.3490066,.1481232,-.16512,.9104885],[-.0552833,.0175807,-.1775369,-.3539869,.1448245,-.1590014,.9101855],[-.0555637,.0176266,-.1776847,-.3589585,.1413211,-.1523373,.9099288],[-.05587,.0176408,-.1778279,-.3638813,.1375644,-.1449787,.9097514],[-.0561968,.0176237,-.1779652,-.368687,.1336127,-.1370627,.9096326],[-.0565463,.017616,-.1780981,-.3734265,.1294237,-.1285283,.9095508],[-.0569242,.0175934,-.1782268,-.3781162,.1249257,-.1192327,.9095083],[-.0573238,.0175423,-.1783353,-.3823214,.1202414,-.109258,.9096346],[-.0577444,.0174659,-.1784241,-.3860505,.1153526,-.0986149,.9099088],[-.058191,.0173195,-.1784914,-.3892639,.1101823,-.087127,.9103529],[-.0586642,.0171612,-.1785265,-.3916676,.1047321,-.0747271,.9110673],[-.0591567,.0169754,-.1785406,-.3935177,.09902,-.0615805,.9118919],[-.0596619,.0168016,-.1785474,-.3951356,.0930966,-.047942,.9126349],[-.0601657,.0166702,-.1785533,-.3966551,.0871211,-.0341924,.9131842],[-.0606745,.016554,-.17856,-.3981328,.0810185,-.0201794,.9135202],[-.0611884,.0164765,-.178554,-.3991804,.074806,-.0059289,.9137965],[-.0617001,.0163781,-.1785211,-.3993776,.068572,.0083646,.9141802],[-.0622018,.0163144,-.178461,-.3987013,.0624097,.0225304,.9146774],[-.0626898,.0162293,-.1783753,-.3971794,.0563536,.0364173,.915285],[-.0631579,.0161197,-.1782657,-.3948455,.0504695,.0498489,.9160048],[-.0636055,.0159762,-.1781262,-.391514,.0447148,.0628814,.9169315],[-.0640028,.0160035,-.1779741,-.3876741,.0395485,.0744722,.9179317],[-.0643413,.0159605,-.1778158,-.3835097,.0350572,.0844087,.919003],[-.0646251,.0158682,-.1776538,-.3791208,.0312001,.0927855,.9201549],[-.0648588,.0157697,-.1774954,-.3747234,.027931,.0997383,.921333],[-.0650528,.0156471,-.1773458,-.3704916,.0251386,.1055645,.9224751],[-.0652043,.0155195,-.1772077,-.3665144,.0228652,.1101643,.9235844],[-.0653073,.0154004,-.1770833,-.3628681,.0211987,.1133335,.9246799],[-.0653683,.0152722,-.1769796,-.3597774,.0200919,.1152453,.9256755],[-.0653921,.0151514,-.1768988,-.3573264,.0195028,.1160242,.9265398],[-.0653812,.0150344,-.1768381,-.3554513,.019399,.1157263,.9273002],[-.0653372,.014913,-.1767955,-.3540992,.0197578,.1143863,.927976],[-.0652614,.0147852,-.1767693,-.3532258,.0205642,.1120232,.9285793],[-.0651546,.0146488,-.1767581,-.3527937,.0218105,.1086402,.929117],[-.0650235,.0144906,-.176751,-.3524612,.0233786,.1044441,.929686],[-.064877,.0142959,-.176735,-.35182,.0251217,.0997047,.9304035],[-.0647162,.0140793,-.1767184,-.3511257,.0270616,.0944313,.9311612],[-.0645425,.0138936,-.1767084,-.350616,.0292139,.0886395,.9318573],[-.0643548,.0137045,-.1767043,-.3502696,.0315925,.082283,.9324927],[-.0641527,.0135063,-.1767056,-.3500687,.0342094,.0753203,.933064],[-.063937,.0133087,-.1767169,-.3501745,.0370695,.0677595,.9334947],[-.0637096,.013123,-.1767428,-.3507603,.0401624,.0596523,.9337001],[-.0634742,.0129068,-.1767617,-.3510574,.0433913,.0511531,.9339483],[-.0632333,.0126933,-.1767721,-.3510061,.0467283,.042328,.9342481],[-.063024,.0125962,-.1767573,-.3500572,.0496116,.0346179,.9347729],[-.0628774,.0125778,-.176732,-.3488208,.0516199,.0292179,.9353105],[-.0627873,.0125269,-.1767007,-.3474653,.052837,.0259271,.9358439],[-.0627453,.0124501,-.1766647,-.3460237,.0533849,.0244285,.9363872],[-.0627425,.0123563,-.1766267,-.3445778,.0533862,.0244037,.9369208],[-.0627712,.0122507,-.1765878,-.3431579,.0529448,.0255828,.9374354],[-.0628246,.0121366,-.176549,-.3417757,.0521494,.0277284,.9379238],[-.0628967,.012016,-.1765105,-.3404286,.0510788,.0306271,.9383823],[-.0629801,.0118803,-.1764683,-.3389397,.0498301,.0340046,.938872],[-.0630702,.0118018,-.1764223,-.3372896,.0484638,.0376953,.9393967],[-.0631329,.0117852,-.176386,-.3359917,.0475043,.0402004,.9398068],[-.0631491,.0117612,-.1763677,-.3353071,.0472367,.0408399,.9400373],[-.063149,.0117398,-.1763581,-.3349172,.0472216,.0408575,.9401761],[-.063149,.0117249,-.1763514,-.334646,.0472103,.0408726,.9402727],[-.0631492,.0117124,-.1763457,-.3344148,.0471973,.0408952,.9403546],[-.0631491,.0117002,-.1763402,-.3341915,.0471886,.0409073,.9404339],[-.0631488,.0116882,-.1763349,-.3339777,.047184,.040908,.94051],[-.0631482,.0116765,-.17633,-.3337728,.0471844,.040899,.9405832],[-.0631474,.0116651,-.1763252,-.3335769,.0471873,.0408804,.9406533],[-.0631465,.011654,-.1763207,-.3333903,.0471931,.0408534,.9407203],[-.0631453,.0116433,-.1763165,-.3332123,.0472025,.0408187,.9407844],[-.063144,.0116328,-.1763124,-.3330422,.0472145,.0407768,.9408459],[-.0631426,.0116226,-.1763085,-.3328796,.0472285,.0407284,.9409048],[-.063141,.0116126,-.1763048,-.332724,.0472448,.040674,.9409614],[-.0631393,.0116029,-.1763013,-.3325744,.0472632,.040614,.941016],[-.0631375,.0115934,-.176298,-.332431,.0472836,.040549,.9410684],[-.0631356,.0115842,-.1762948,-.332294,.0473056,.0404793,.9411187],[-.0631333,.0115729,-.1762909,-.3321261,.0473322,.0403964,.9411802],[-.0631307,.0115597,-.1762862,-.3319282,.047362,.040302,.9412525],[-.063128,.0115461,-.1762815,-.3317258,.0473932,.0402028,.9413266],[-.0631252,.0115326,-.1762768,-.3315267,.0474253,.0401005,.9413994],[-.0631224,.0115194,-.1762723,-.3313324,.0474583,.039996,.9414706],[-.0631196,.0115065,-.1762679,-.3311441,.0474922,.0398899,.9415396],[-.0631168,.0114938,-.1762637,-.3309622,.0475261,.0397826,.9416065],[-.0631139,.0114817,-.1762596,-.3307879,.04756,.0396756,.9416705],[-.0631112,.01147,-.1762558,-.3306218,.0475938,.0395693,.9417316],[-.0631084,.0114587,-.1762521,-.3304632,.0476278,.0394641,.9417899],[-.0631057,.0114479,-.1762486,-.330312,.0476616,.0393599,.9418457],[-.063103,.0114375,-.1762453,-.3301673,.0476954,.0392568,.9418989],[-.0631003,.0114274,-.1762421,-.3300285,.0477291,.0391549,.9419501],[-.0630977,.0114176,-.1762391,-.3298951,.0477616,.0390539,.9419994],[-.0630952,.0114083,-.1762362,-.3297675,.0477937,.0389547,.9420466],[-.0630928,.0113992,-.1762334,-.3296448,.0478248,.0388578,.9420919],[-.0630903,.0113905,-.1762308,-.3295273,.0478557,.0387634,.9421353],[-.063088,.0113821,-.1762282,-.3294145,.0478852,.0386712,.9421771]],[[.065,.0692157,-.175,.2735633,-.1535794,-.3551524,.8805926],[.065,.0684386,-.175,.2735633,-.1535794,-.3551524,.8805926],[.065,.0661288,-.175,.2735633,-.1535794,-.3551524,.8805926],[.065,.0622861,-.175,.2735633,-.1535794,-.3551524,.8805926],[.065,.0569106,-.175,.2735633,-.1535794,-.3551524,.8805926],[.065,.0500023,-.175,.2735633,-.1535794,-.3551524,.8805926],[.065,.0415612,-.175,.2735633,-.1535794,-.3551524,.8805926],[.065,.0315873,-.175,.2735633,-.1535794,-.3551524,.8805926],[.0650002,.0232163,-.1749996,.2735697,-.1535778,-.3551573,.8805889],[.0650015,.0232666,-.1749991,.2735742,-.1535828,-.3551826,.8805764],[.0650029,.0232169,-.1750013,.2735279,-.1536079,-.3552006,.8805792],[.0650061,.0232131,-.1750072,.2734054,-.153672,-.3552416,.8805895],[.0650117,.0232096,-.175015,.273238,-.1537652,-.3553224,.8805926],[.0650184,.0232047,-.1750253,.2730218,-.1538831,-.3554159,.8806013],[.0650243,.0231957,-.1750385,.2727505,-.1540195,-.3554837,.8806342],[.0650297,.0231825,-.1750549,.2724215,-.1541767,-.3555308,.8806896],[.0650347,.0231654,-.1750745,.2720319,-.1543568,-.3555612,.8807661],[.0650396,.0231442,-.1750975,.2715779,-.1545626,-.3555789,.880863],[.0650452,.0231241,-.17512,.2711295,-.1547684,-.3556078,.8809533],[.0650515,.0231091,-.1751388,.2707486,-.1549512,-.3556671,.8810144],[.0650586,.0230978,-.175155,.270415,-.155118,-.3557488,.8810545],[.0650664,.0230891,-.1751695,.2701115,-.1552756,-.3558486,.8810795],[.0650748,.0230823,-.1751829,.2698267,-.1554285,-.3559639,.8810931],[.0650838,.023077,-.1751956,.2695527,-.1555799,-.356094,.8810978],[.0650936,.0230727,-.1752081,.2692831,-.1557324,-.3562376,.8810952],[.0651041,.0230692,-.1752204,.2690113,-.1558893,-.3563967,.8810862],[.0651157,.0230667,-.175233,.2687317,-.1560546,-.3565763,.8810697],[.0651287,.023065,-.1752461,.2684374,-.156232,-.3567814,.8810449],[.0651434,.0230642,-.1752598,.2681243,-.1564246,-.3570172,.8810105],[.06516,.0230644,-.1752744,.2677888,-.1566342,-.3572845,.8809668],[.0651783,.0230651,-.17529,.2674274,-.1568622,-.3575824,.8809152],[.0651984,.0230664,-.1753067,.267039,-.1571092,-.3579116,.8808554],[.0652204,.0230682,-.1753247,.2666206,-.1573765,-.3582722,.8807878],[.0652444,.0230705,-.1753439,.2661705,-.1576654,-.3586661,.880712],[.0652705,.0230733,-.1753644,.265688,-.1579765,-.3590948,.8806272],[.0652987,.023077,-.175386,.2651763,-.1583086,-.3595608,.8805317],[.0653292,.0230817,-.1754086,.2646385,-.1586611,-.3600663,.8804234],[.065362,.0230879,-.175432,.2640779,-.1590328,-.3606136,.8803008],[.0653973,.0230958,-.1754561,.2634954,-.1594239,-.3612052,.880162],[.0654352,.0231054,-.1754808,.2628922,-.1598343,-.3618432,.8800058],[.0654757,.0231193,-.175506,.2622686,-.1602644,-.362531,.8798306],[.0655192,.0231364,-.1755317,.2616249,-.1607147,-.3632711,.8796347],[.0655657,.0231561,-.1755581,.2609606,-.161186,-.3640667,.879417],[.0656155,.0231786,-.175585,.2602741,-.1616796,-.3649217,.8791754],[.065669,.0232038,-.1756127,.2595579,-.1622003,-.3658427,.8789083],[.0657266,.0232315,-.1756421,.2587989,-.1627555,-.3668347,.8786161],[.0657869,.0232574,-.1756751,.2579598,-.1633541,-.3678623,.8783221],[.0658503,.0232812,-.1757126,.2570243,-.1640051,-.3689315,.8780265],[.0659179,.0233035,-.175755,.2559809,-.1647177,-.3700626,.8777218],[.0659911,.0233251,-.1758028,.2548167,-.1655023,-.3712767,.8774002],[.0660706,.0233465,-.1758562,.2535225,-.1663659,-.3725886,.8770556],[.0661418,.0233622,-.1759065,.2523184,-.1671566,-.3737499,.8767583],[.0661982,.0233706,-.1759496,.2513026,-.1678087,-.3746569,.8765385],[.0662428,.0233728,-.1759875,.2504288,-.1683542,-.3753605,.8763828],[.0662787,.0233694,-.1760221,.2496471,-.1688264,-.3759097,.8762796],[.066308,.0233613,-.176055,.2489225,-.1692488,-.3763424,.8762185],[.0663325,.0233491,-.176087,.2482301,-.169639,-.3766869,.8761914],[.0663534,.0233331,-.1761189,.2475523,-.1700091,-.3769648,.876192],[.0663718,.0233142,-.1761511,.2468779,-.1703683,-.3771934,.8762141],[.0663883,.0232926,-.1761838,.2461997,-.1707219,-.3773849,.8762537],[.0664034,.0232703,-.1762171,.2455142,-.1710733,-.3775482,.8763071],[.0664176,.0232477,-.176251,.2448207,-.1714246,-.37769,.8763713],[.0664309,.0232239,-.1762854,.2441202,-.1717757,-.3778151,.8764441],[.0664436,.0231988,-.1763202,.2434141,-.1721268,-.3779263,.8765237],[.0664557,.023175,-.1763551,.2427057,-.1724766,-.3780259,.8766084],[.0664673,.0231514,-.1763901,.2419965,-.1728247,-.3781155,.8766972],[.0664784,.0231272,-.176425,.2412897,-.1731698,-.3781957,.8767893],[.066489,.0231026,-.1764597,.2405878,-.173511,-.3782666,.8768842],[.0664991,.0230777,-.1764941,.2398936,-.1738468,-.3783292,.8769809],[.0665092,.0230543,-.1765269,.2392277,-.17417,-.3783957,.87707],[.0665201,.0230361,-.1765557,.2386366,-.1744642,-.3784961,.8771292],[.0665315,.0230219,-.176581,.2381082,-.1747328,-.3786182,.8771666],[.0665431,.0230105,-.1766038,.2376282,-.1749809,-.3787519,.8771896],[.0665544,.023001,-.1766246,.2371862,-.1752121,-.3788904,.8772033],[.0665655,.0229927,-.1766439,.2367739,-.1754294,-.3790291,.8772113],[.0665763,.0229853,-.176662,.236385,-.1756353,-.3791659,.8772158],[.0665867,.0229784,-.1766792,.236015,-.1758319,-.3792998,.8772182],[.0665968,.0229719,-.1766957,.2356599,-.1760207,-.37943,.8772195],[.0666065,.0229657,-.1767116,.2353174,-.176203,-.3795561,.8772203],[.066616,.0229597,-.176727,.2349858,-.1763794,-.379678,.877221],[.0666251,.0229538,-.1767419,.2346634,-.1765507,-.3797959,.8772218],[.066634,.0229479,-.1767564,.2343498,-.1767171,-.3799095,.8772228],[.0666425,.0229422,-.1767706,.2340442,-.1768791,-.3800194,.8772242],[.0666509,.0229365,-.1767844,.2337468,-.1770368,-.3801259,.8772256],[.0666589,.022931,-.1767978,.233457,-.1771902,-.3802285,.8772274],[.0666667,.0229255,-.1768109,.2331747,-.1773395,-.3803276,.8772293],[.0666743,.0229201,-.1768237,.2328999,-.1774847,-.3804232,.8772315],[.0666816,.0229148,-.1768362,.2326323,-.177626,-.3805161,.8772336],[.0666888,.0229096,-.1768483,.2323718,-.1777635,-.3806062,.8772357],[.0666957,.0229046,-.1768601,.2321183,-.1778973,-.3806937,.8772377],[.0667024,.0228996,-.1768715,.2318714,-.1780274,-.3807787,.8772397],[.066709,.0228948,-.1768827,.2316306,-.1781542,-.380861,.8772419],[.0667154,.02289,-.1768936,.2313958,-.1782778,-.3809413,.8772438],[.0667216,.0228854,-.1769042,.2311672,-.1783983,-.3810191,.8772459],[.0667276,.0228808,-.1769146,.2309438,-.1785157,-.3810943,.8772482],[.0667335,.0228763,-.1769247,.2307258,-.1786304,-.3811677,.8772503],[.0667392,.0228719,-.1769346,.230513,-.1787423,-.3812393,.8772523],[.0667447,.0228676,-.1769443,.2303047,-.1788518,-.3813089,.8772544],[.0667502,.0228634,-.1769538,.2301008,-.1789589,-.3813769,.8772566],[.0667555,.0228592,-.1769631,.2299011,-.1790641,-.3814431,.8772587],[.0667608,.022855,-.1769722,.2297051,-.179167,-.3815077,.8772609],[.0667659,.0228509,-.1769812,.2295124,-.1792682,-.3815708,.8772632],[.0667709,.0228469,-.17699,.2293233,-.1793675,-.3816326,.8772655],[.0667758,.0228429,-.1769986,.2291374,-.1794649,-.3816929,.8772679],[.0667806,.022839,-.1770072,.2289546,-.1795609,-.3817523,.8772702],[.0667854,.0228351,-.1770155,.2287747,-.1796552,-.381811,.8772722],[.0667901,.0228313,-.1770237,.2285975,-.1797482,-.3818683,.8772744],[.0667947,.0228275,-.1770319,.2284225,-.1798401,-.3819247,.8772767],[.0667992,.0228238,-.1770399,.2282497,-.1799306,-.3819803,.8772788],[.0668036,.0228201,-.1770479,.2280795,-.1800199,-.3820353,.8772808],[.0668081,.0228164,-.1770557,.2279113,-.180108,-.3820894,.8772829],[.0668125,.0228128,-.1770634,.2277452,-.1801952,-.3821431,.8772848],[.0668168,.0228092,-.177071,.2275804,-.1802816,-.3821962,.8772866]]],opened:[[[-.132891,.0017148,.103566,.074109,0,0,.99725],[-.1332946,.003582,.1035435,.0666055,.0073039,.100677,.9926603],[-.1341804,.0066029,.103491,.0585434,.0144144,.1986867,.9782068],[-.1359684,.0107052,.1033782,.050043,.0212711,.2931973,.9545044],[-.1390058,.0160199,.1031799,.0412095,.0278182,.3834408,.9222262],[-.1432324,.0242824,.1028321,.030711,.0348752,.4720438,.8803495],[-.1491126,.0351891,.1022264,.018274,.0424873,.5557498,.8300621],[-.1569538,.0471282,.1013349,.0052602,.0500083,.6313742,.7738463],[-.1666106,.0593476,.1001001,-.0082104,.0575858,.6982709,.7134663],[-.177777,.0716461,.0984928,-.0218207,.0652429,.7557776,.6512046],[-.1901221,.0832475,.0965971,-.0349965,.0725836,.8046641,.5882369],[-.2033145,.0938034,.0944902,-.0473196,.0793584,.8454021,.5260783],[-.216988,.10326,.0921904,-.0588808,.0857645,.8789578,.4654146],[-.2308583,.1115669,.0897005,-.0696763,.0919655,.9061048,.4070156],[-.244789,.1185529,.0870764,-.0797339,.0978962,.9279414,.3506904],[-.258744,.1241444,.0843361,-.0891677,.1036123,.9453761,.2959353],[-.2724572,.1289588,.081448,-.0980001,.1094038,.9587634,.2433096],[-.2858822,.132708,.0785147,-.1061814,.1149571,.9686713,.192838],[-.2992031,.1349497,.0755716,-.1138548,.120155,.9757233,.1434012],[-.3124791,.1357929,.0726038,-.1211447,.1250963,.9801924,.0943287],[-.3257039,.13622,.069686,-.1280733,.1295525,.9822177,.0454053],[-.3387869,.1358902,.0668973,-.1345933,.1332884,.981891,-.0029834],[-.3513671,.1360345,.0643394,-.1405663,.1361415,.9794145,-.0495378],[-.3635418,.1354758,.0618931,-.1460592,.1385127,.974961,-.0945102],[-.3754336,.1339317,.0595033,-.1511686,.1405667,.9685994,-.1385798],[-.3870874,.1315129,.0571308,-.1559317,.1424389,.9603242,-.1821373],[-.3985778,.1282415,.0546856,-.1603345,.1444299,.949986,-.2257422],[-.409854,.1243434,.0519682,-.1641212,.147333,.9374198,-.2694463],[-.4209411,.119481,.0490614,-.1673698,.150877,.9224485,-.3135479],[-.4319021,.1142415,.0459799,-.1700918,.1549905,.904763,-.3584002],[-.4426187,.1084325,.0428447,-.172274,.1593262,.8843217,-.4036236],[-.4530327,.1028378,.0396962,-.1738728,.163794,.8609377,-.4491393],[-.4630439,.0959239,.0365693,-.1748094,.1683584,.8345133,-.4946563],[-.472565,.0883029,.0335208,-.1750633,.1728864,.804933,-.5399501],[-.4814919,.0796271,.0306238,-.1747697,.1771765,.7720449,-.5848169],[-.489726,.0696211,.0279425,-.1740159,.1810344,.7352951,-.6295125],[-.4971434,.0581708,.0255144,-.1728303,.1843653,.6939762,-.674193],[-.5036268,.0453368,.0233763,-.1711747,.1870723,.6483203,-.7179025],[-.5090681,.0311894,.0215569,-.1690035,.1890817,.5990368,-.7595004],[-.5135243,.0159463,.0200466,-.1661985,.1903045,.54785,-.7975103],[-.5170796,-258e-6,.0188226,-.1627772,.1907506,.4953076,-.831738],[-.519821,-.0173172,.017859,-.1587845,.1904555,.4417029,-.862214],[-.5218405,-.035141,.0171278,-.1542638,.189455,.3873132,-.8889871],[-.5232348,-.0536549,.0165997,-.1492592,.187787,.332401,-.9121225],[-.5241007,-.0727995,.0162448,-.1438144,.185491,.2772111,-.9316998],[-.5245336,-.0925297,.0160334,-.1379712,.1826048,.2219715,-.9478123],[-.5246302,-.112814,.0159362,-.1317703,.1791673,.1668934,-.9605635],[-.5244806,-.133633,.0159249,-.1252512,.1752173,.1121721,-.9700662],[-.5241715,-.1549782,.0159723,-.1184528,.170793,.0579866,-.9764407],[-.5237845,-.176851,.0160531,-.1114118,.1659325,.0045002,-.9798131],[-.5233955,-.1992614,.0161434,-.104164,.1606731,-.048139,-.9803146],[-.5230717,-.2222266,.0162218,-.0967427,.1550512,-.0997978,-.9780799],[-.5228733,-.2457697,.0162686,-.0891803,.1491027,-.1503571,-.9732461],[-.5228537,-.2699189,.0162664,-.0815068,.1428609,-.1997107,-.9659519],[-.5230621,-.2947059,.0162,-.073751,.1363588,-.2477667,-.9563361],[-.5235376,-.3201655,.0160564,-.0659399,.1296277,-.2944445,-.9445375],[-.524313,-.3463339,.0158246,-.0580982,.1226982,-.3396748,-.9306937],[-.5254154,-.3732487,.0154959,-.0502496,.115599,-.3833995,-.9149408],[-.5268644,-.4009475,.0150632,-.0424159,.1083576,-.4255708,-.8974123],[-.5286759,-.4294676,.0145215,-.0346171,.1010003,-.4661501,-.8782396],[-.5308576,-.458845,.0138674,-.0268718,.0935512,-.505107,-.8575506],[-.5334132,-.4891143,.0130991,-.0191969,.0860338,-.5424215,-.8354691],[-.5363418,-.5203083,.0122162,-.0116082,.0784696,-.5780803,-.8121152],[-.5396401,-.5524574,.0112198,-.0041197,.0708794,-.6120759,-.7876055],[-.5432981,-.5855893,.0101119,.0032559,.063282,-.6444069,-.7620528],[-.5473055,-.6197299,.0088956,.0105071,.0556948,-.6750788,-.7355652],[-.5516482,-.6549017,.0075749,.0176236,.0481344,-.7041023,-.708246],[-.5563094,-.6911237,.0061544,.0245965,.0406159,-.7314939,-.6801926],[-.5612708,-.7284129,.0046397,.0314177,.0331534,-.7572714,-.6515012],[-.5665125,-.7667829,.0030364,.0380806,.0257595,-.7814587,-.622261],[-.5720133,-.8062446,.0013508,.0445789,.0184458,-.8040828,-.5925567],[-.577752,-.8468056,-4105e-7,.050908,.011223,-.8251734,-.5624689]],[[-.132891,.0017148,.103566,.074109,0,0,.99725],[-.1332583,.0032898,.1035176,.0595978,.0069686,.0961107,.9935604],[-.1340292,.0059624,.1034134,.0447554,.0137577,.1897444,.9807165],[-.1355792,.0095996,.1031979,.0297493,.0203143,.2801717,.9592738],[-.1381951,.0143983,.1028272,.0146704,.0266257,.3669328,.9297506],[-.1417618,.0218595,.1022543,-.0023229,.0336318,.4546911,.890011],[-.1469729,.0323453,.1013334,-.0205475,.0409343,.5370572,.8423015],[-.1540552,.0437961,.1000118,-.0387532,.0481207,.6118778,.7885356],[-.1628998,.0557508,.0982712,-.0565933,.0551617,.6784215,.7304099],[-.173261,.0677996,.0961317,-.0736249,.061957,.7361788,.6699116],[-.1847457,.0794968,.0936269,-.0896647,.0685634,.7851293,.6089593],[-.1971481,.0900018,.090813,-.1045301,.074839,.8262834,.5483871],[-.2099986,.0996578,.0877689,-.1181382,.0808314,.86018,.4894895],[-.2231393,.1081335,.0845358,-.1306185,.0865793,.8880736,.432167],[-.2363233,.1154397,.081162,-.14199,.0921141,.9105865,.3770758],[-.2494834,.1214915,.0776487,-.1524507,.0975756,.9286399,.3238296],[-.2624981,.1264607,.0740218,-.1620585,.1030019,.9428025,.2724904],[-.2750815,.1308133,.0703745,-.1707274,.1082963,.953424,.2238455],[-.2875275,.1337249,.0667205,-.1786796,.1132848,.9612871,.1765428],[-.2998873,.1353303,.0630397,-.1860642,.1180787,.9667255,.129921],[-.3122348,.135763,.0593055,-.1929937,.1227693,.9699137,.083359],[-.3244694,.1362949,.0557131,-.199382,.1267472,.9709748,.0372826],[-.336555,.1360847,.0522648,-.2052594,.1300492,.9699937,-.0082476],[-.3481759,.1362463,.0491068,-.2104981,.1324043,.9671962,-.0518767],[-.3594739,.1355808,.0460849,-.2152143,.134279,.9626915,-.0942179],[-.3705344,.1341631,.0431528,-.2194876,.1357929,.9565273,-.1357981],[-.3814001,.1319467,.0402571,-.2233441,.1371139,.948681,-.1769792],[-.3920214,.1294194,.0371607,-.2265951,.139147,.939059,-.2178554],[-.4023938,.1259893,.0339082,-.2292253,.1417693,.9276456,-.258517],[-.4125835,.1215211,.0305151,-.2311814,.1449156,.9142771,-.2994194],[-.4227331,.1165814,.0269158,-.2325505,.1487267,.8984607,-.3414222],[-.4327393,.1112435,.0231946,-.2332333,.1530088,.8801371,-.3841213],[-.4425356,.105334,.0193976,-.23314,.1576875,.85916,-.427346],[-.452039,.0997791,.0156041,-.2322489,.1625683,.8354354,-.4708289],[-.4611654,.092862,.0118767,-.230528,.1675232,.8088697,-.5143177],[-.4698584,.0853968,.0082719,-.2279656,.1724146,.7792169,-.5577868],[-.477996,.0769812,.0048545,-.2247146,.1771089,.7463711,-.6008877],[-.4855147,.0674339,.0016868,-.2208835,.1813964,.7099259,-.64367],[-.4923086,.0566548,-.0011837,-.2166381,.1850894,.669177,-.6863032],[-.4981885,.0444775,-.0036922,-.2117897,.188109,.6236877,-.7285422],[-.5030193,.0309731,-.0058039,-.2063478,.1904033,.5731834,-.7698233],[-.506869,.0164044,-.0075304,-.2001534,.1918506,.5206693,-.8074872],[-.5098311,9117e-7,-.0089029,-.1932346,.1924848,.4668543,-.8412236],[-.5119975,-.0153968,-.0099551,-.185657,.1923419,.4120447,-.8710657],[-.5134665,-.0324307,-.0107235,-.1774855,.1914594,.3565265,-.8970681],[-.5143386,-.0501164,-.0112457,-.1687824,.1898761,.3005699,-.9193027],[-.5147152,-.0683966,-.0115602,-.1596092,.1876321,.2444271,-.9378563],[-.5146966,-.0872291,-.0117052,-.150025,.1847682,.1883313,-.9528298],[-.5143809,-.1065859,-.0117181,-.1400868,.1813243,.1324995,-.9643345],[-.5138615,-.126452,-.0116352,-.1298492,.1773411,.0771307,-.9724918],[-.5132257,-.1468236,-.0114907,-.1193636,.1728587,.0224073,-.9774303],[-.5125543,-.1677072,-.0113169,-.1086798,.1679171,-.031505,-.9792855],[-.5119255,-.1891183,-.0111435,-.0978445,.1625551,-.0844566,-.978197],[-.5114059,-.2110793,-.0109975,-.0869016,.156811,-.1363135,-.9743086],[-.511056,-.233619,-.0109033,-.0758922,.1507226,-.1869565,-.9677657],[-.5109289,-.2567708,-.0108823,-.0648552,.1443253,-.2362802,-.9587157],[-.5110697,-.2805717,-.0109531,-.0538261,.1376537,-.2841935,-.9473057],[-.5115163,-.3050611,-.0111312,-.0428384,.130741,-.3306175,-.9336829],[-.5122986,-.3302802,-.0114298,-.0319225,.1236193,-.3754849,-.9179926],[-.5134404,-.3562704,-.0118589,-.0211065,.1163189,-.4187407,-.900378],[-.5149595,-.3830734,-.0124266,-.0104159,.1088689,-.4603397,-.8809804],[-.5168667,-.4107298,-.013138,1258e-7,.101297,-.5002456,-.859938],[-.519168,-.4392785,-.0139964,.0104977,.0936287,-.5384338,-.8373843],[-.5218628,-.4687565,-.0150032,.0206809,.0858889,-.5748873,-.8134495],[-.5249462,-.4991987,-.0161577,.0306586,.0781002,-.6095958,-.7882597],[-.5284119,-.5306367,-.0174575,.0404161,.0702849,-.6425567,-.7619367],[-.5322467,-.5631004,-.0188993,.0499401,.0624624,-.6737726,-.7345985],[-.5364372,-.5966158,-.0204779,.0592196,.0546514,-.703254,-.7063569],[-.540965,-.6312053,-.0221877,.068245,.0468693,-.7310168,-.6773186],[-.5458107,-.6668882,-.0240215,.0770084,.0391322,-.7570794,-.6475871],[-.5509529,-.7036812,-.025972,.085503,.0314547,-.7814664,-.6172603],[-.5563698,-.7415971,-.0280309,.0937237,.0238501,-.8042055,-.5864304],[-.5620381,-.780646,-.0301898,.1016661,.0163308,-.825329,-.5551841],[-.5679327,-.8208343,-.0324398,.1093278,.0089079,-.8448706,-.5236046],[-.5740292,-.8621662,-.0347717,.1167069,.0015915,-.8628665,-.4917707]],[[-.132891,.0017148,.103566,.074109,0,0,.99725],[-.1333205,.0038235,.1035751,.074315,.0074594,.1027613,.9918981],[-.1342867,.007098,.1035913,.0737337,.0147186,.202763,.976337],[-.1362312,.0114815,.1036167,.0724205,.0217134,.2991229,.9512147],[-.1395147,.0172029,.1036529,.070424,.0283848,.3910271,.9172418],[-.1441132,.0259982,.1036307,.0666553,.0354917,.4802794,.8738588],[-.1504186,.0372237,.1034808,.0607725,.0430528,.5644179,.8221226],[-.158738,.0493841,.1031997,.0537414,.0504947,.6403332,.7645493],[-.1689162,.0618477,.1027452,.0457996,.0578064,.7072636,.7030926],[-.1805895,.0741095,.1020643,.0371462,.0650883,.7648537,.6398301],[-.1934465,.0855449,.101182,.0282436,.0721048,.8135794,.576274],[-.2070836,.0960627,.1001071,.0193434,.0788428,.8541503,.5136507],[-.2212752,.1053618,.0988767,.0105569,.08526,.88788,.4519829],[-.2356202,.113516,.0974542,.0020206,.0915347,.9149944,.3929412],[-.2500456,.1203111,.0959192,-.0062015,.0974872,.9368593,.3357863],[-.2644145,.1258332,.0942526,-.0141356,.1032949,.9541671,.2805272],[-.2785918,.1301896,.0923896,-.021882,.1092945,.9674482,.2272001],[-.2925028,.1336131,.0904499,-.0292591,.1150795,.9772243,.1758785],[-.3063072,.1355524,.0885145,-.0363587,.120431,.9840836,.1255143],[-.320069,.1360505,.0865746,-.0432805,.125439,.9882817,.0754398],[-.3337369,.1363262,.0847472,-.0500113,.1297221,.9899566,.0256344],[-.3471954,.1358792,.0830565,-.0565077,.1332254,.9891948,-.0234887],[-.360069,.1358587,.0815209,-.0626052,.1359792,.9862138,-.070516],[-.3725602,.1348996,.0800275,-.0683996,.1383756,.9811684,-.1161128],[-.3847688,.1329373,.0785441,-.0739694,.1405385,.974105,-.1609251],[-.3967404,.1300174,.0770351,-.0793413,.142605,.9649881,-.2053458],[-.408538,.1259464,.0754999,-.0845708,.1445742,.9536785,-.2498867],[-.4202707,.121493,.0736205,-.0893913,.1476302,.9397123,-.2952209],[-.4317918,.1164515,.071604,-.0938989,.1510728,.9231257,-.3408795],[-.4431038,.1107909,.0694787,-.0980802,.1548215,.903669,-.3870309],[-.4540889,.1052633,.0672992,-.1018956,.1587336,.8812838,-.4333126],[-.4647157,.0985027,.0650706,-.1052905,.1628433,.8556378,-.4798751],[-.4748268,.0909671,.0628774,-.1082637,.1668886,.8268666,-.5260408],[-.4843208,.0822314,.0607794,-.1108713,.1707061,.7947036,-.5718508],[-.4931184,.0721333,.0588189,-.1131651,.1741695,.7587423,-.6173887],[-.5010676,.0605023,.0570385,-.115255,.1771612,.7181926,-.6629704],[-.5080152,.0473487,.0554701,-.1171774,.1795787,.6728097,-.7080593],[-.5139037,.0328878,.0541312,-.1186833,.1812878,.6245634,-.750313],[-.5187951,.0173083,.0530118,-.1196884,.1822413,.5745824,-.7888713],[-.522765,7322e-7,.0520961,-.1202114,.1824702,.5231706,-.8237393],[-.5258967,-.0167342,.0513663,-.1202735,.1820082,.4706141,-.8549443],[-.528279,-.0349994,.0508033,-.1198957,.1808895,.4171862,-.8825303],[-.5300042,-.0539871,.0503869,-.1191005,.1791502,.3631434,-.9065579],[-.5311682,-.0736354,.0500963,-.1179115,.176827,.3087297,-.9271004],[-.5318657,-.0938963,.0499114,-.1163515,.173956,.2541706,-.9442452],[-.5321897,-.1147348,.0498116,-.1144438,.1705738,.1996737,-.9580906],[-.5322313,-.1361276,.0497772,-.1122122,.1667173,.1454343,-.9687428],[-.5320749,-.1580624,.0497894,-.1096795,.1624222,.0916303,-.9763163],[-.5318035,-.1805365,.0498302,-.1068691,.1577241,.0384253,-.980931],[-.531493,-.2035555,.049883,-.1038034,.1526586,-.0140321,-.9827122],[-.5312103,-.2271324,.0499327,-.1005042,.1472586,-.0656077,-.9817889],[-.5310212,-.2512864,.0499652,-.0969932,.1415576,-.116181,-.9782923],[-.5309808,-.2760414,.0499682,-.093291,.1355866,-.1656443,-.9723554],[-.5311369,-.3014255,.0499307,-.089418,.1293768,-.2139031,-.9641118],[-.5315321,-.32747,.0498433,-.0853933,.1229575,-.260874,-.953695],[-.5322024,-.3542078,.0496979,-.0812356,.1163565,-.3064859,-.9412377],[-.5331774,-.3816735,.049488,-.0769629,.109601,-.3506773,-.9268709],[-.5344797,-.4099021,.0492083,-.072592,.1027163,-.3933962,-.9107245],[-.5361261,-.4389284,.0488549,-.068139,.0957267,-.4346029,-.8929243],[-.5381281,-.4687867,.0484249,-.0636189,.0886549,-.474261,-.8735957],[-.5404927,-.4995098,.0479168,-.0590461,.0815221,-.5123486,-.8528579],[-.5432217,-.5311293,.0473298,-.0544344,.0743488,-.5488479,-.830828],[-.5463139,-.5636748,.0466641,-.0497965,.0671538,-.5837458,-.8076209],[-.5497622,-.5971732,.0459209,-.0451444,.0599546,-.6170419,-.7833433],[-.5535585,-.6316489,.0451019,-.040489,.0527675,-.6487351,-.7581023],[-.5576907,-.6671256,.0442094,-.0358408,.0456076,-.6788321,-.7319988],[-.5621452,-.7036217,.0432466,-.0312093,.0384892,-.7073446,-.70513],[-.5669054,-.7411548,.0422167,-.0266032,.0314248,-.7342885,-.6775877],[-.5719526,-.7797387,.0411236,-.022031,.0244264,-.7596843,-.6494597],[-.5772688,-.8193855,.0399714,-.0174999,.0175047,-.7835549,-.6208293],[-.5828338,-.8601034,.0387644,-.0130168,.0106695,-.8059268,-.5917759]]]};var Jt=9.81,gh=-.064,Ss=-.136,kn=.7615,vi=.136+.764*.86,P_=6.53+2.81+2.4+2.64+.46,Vn=1.86,Zi=Vn+9.43,Ks=i=>P_+.8*(i?.extra||0),qr=1.18,xh=[[-.088,-.04,-.27,.58,-.79],[.078,-.056,.61,2.22,.38],[.009,.078,-.66,4.38,-.32]];function $i(i,e,t=0){let n=i.attributes.position,s=ye(0,1,0).applyQuaternion(e.clone().invert()),r=1/0;for(let o=0;o<n.count;o++)r=Math.min(r,s.x*n.getX(o)+s.y*(n.getY(o)-t)+s.z*n.getZ(o));return-r}var js=gh+.082,$s=.0125;function Id(i,e,t){let n=t+$s,s=Math.sqrt(2*(e-n)/Jt);if(i<s)return{y:e-.5*Jt*Math.max(0,i)**2,contact:0};let r=s*Jt,o=.027,a=2*o/r,c=i-s;if(c<a)return{y:n-r*c*(1-.5*c/a),contact:1};let l=c-a,h=(o-$s)*Math.exp(-14*l)*(Math.cos(26*l)+14/26*Math.sin(26*l));return{y:t-h*(1-me(l,.26,.49)),contact:2}}var L_=new ut;function Mc(i,e,t,n,s=!1){let r=(s?mh.opened:mh.full)[e],o=Math.min(Math.max(0,t*80),r.length-1),a=Math.floor(o),c=r[a],l=r[a+1]||c,h=o-a;i.quaternion.fromArray(c,3).normalize().slerp(L_.fromArray(l,3).normalize(),h);let u=i.position.set(Et(c[0],l[0],h),Et(c[1],l[1],h),Et(c[2],l[2],h)),f=i.quaternion;if(s&&u.x+.061*2*(f.x*f.y-f.z*f.w)<-.407)return;let d=$i(n,i.quaternion);u.y=t>(s?.05:.26)?d:Math.max(d,u.y)}var Yi=6.58,Yr=1.57,Js=qr+2*Yr,bc=Js+1.06,ws=bc-2.61,Sc=[...xh,[-.149,.148,.68,1,-.73],[-.026,.216,-.52,2.14,.78],[.126,.18,-.71,-1.5,-.11],[.154,-.174,.61,.48,.62],[.006,-.195,.37,.72,-.71],[-.15,-.174,-.62,1,-.52]];function Ki(i){let e=[];for(let t=0;t<i;t+=3){let n=Math.min(3,i-t),s=(n-1)*3;e.push({start:3*t,extra:s,total:i*3,final:t+n===i,offset:s*Yr})}return e}function Pd(i){return(i===6?[5,3,4,7,8,6,2,0,1]:i===3?[5,3,4,1,0,2]:[2,0,1]).map((t,n)=>({id:t,time:qr+(n-i)*Yr}))}function Ld(i){let t=8.1/(Yi-1.36),n=s=>{let r=Math.max(0,s/1.36);return t*1.36*r**4*(2.5+r*(-3+r))};return i<1.36?n(i):i>Yi-1.36?8.1-n(Yi-i):t*(i-.5*1.36)}var Zr=-.464,Qs=.325,Ts=.387,_h=.458;function D_(i){let e=Math.ceil((i?.total||3)/9);return e===1?[[0,_h]]:[[.259,-.018],[-.259,-.018],[.259,_h],[-.259,_h]].slice(4-e)}var di=2.4,N_=[0,2,1,8,7,6,3,4,5],Go=(i,e)=>e===6&&i>=3?i:N_.indexOf(i),Wo=(i,e)=>Math.floor(Go(i,e)/3),Xo=i=>di*(1+(i?.extra||0)/3);async function Dd(){let i=await fetch("assets/pack.bin");if(!i.ok)throw Error("Packing tracks unavailable");let e=await new Response(i.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();return U_(new Int16Array(e))}function U_(i){let[e,t,n,s,r]=i,o=i.subarray(5,5+r),a=[],c=r+5;for(let f=0;f<n+s*3;f++){let d=i[c++],m=i[c++],x=c+d*7;for(let p=0;p<m;p++){let g=Math.ceil(o[p]*.00432),v=x+p*3;i[v]=Math.max(-956+g,Math.min(956-g,i[v])),i[v+1]=Math.max(-472+g,i[v+1]),i[v+2]=Math.max(-868+g,Math.min(868-g,i[v+2]))}a.push({count:d,chips:m,fruit:c,xyz:x}),c=x+m*3}if(c!==i.length||t!==e*di)throw Error("Invalid packing track");let l=(f,d,m=-1)=>{let x=m<0?0:n+(d/3-1)*s,p=m<0?t*d/3-1:s-1,g=Math.max(0,Math.min(p,(m<0?f:m)*e)),v=a[x+Math.floor(g)],y=a[x+Math.ceil(g)];return{a:v,b:y,u:g%1}},h=new ut;function u(f,d,{a:m,b:x,u:p}){let g=m.fruit+d*7,v=x.fruit+d*7,y=R=>(i[g+R]+p*(i[v+R]-i[g+R]))/3e4;f.position.set(y(0),y(1),y(2));let _=(R,S)=>R.set(i[S+3],i[S+4],i[S+5],i[S+6]).normalize();_(f.quaternion,g).slerp(_(h,v),p)}return{sample:l,fruit:u,radii:o,data:i}}function F_(i,e){let t=Yt(3872),n=new Bn(new Ws(1,0),new Mt({roughness:.335,metalness:.045,flatShading:!1,envMapIntensity:1.02}),e.radii.length);n.frustumCulled=!1,n.receiveShadow=!0,n.material.onBeforeCompile=o=>{o.vertexShader=o.vertexShader.replace("#include <color_vertex>",`
     #include <color_vertex>
     vColor.xyz*=mix(vec3(.41,.6,.70),vec3(1.),smoothstep(-.118,.035,instanceMatrix[3].y));
   `)},n.instanceMatrix.setUsage(Ys);let s=new yt;for(let o=0;o<e.radii.length;o++)s.scale.setScalar(e.radii[o]*108e-8),s.rotation.set(t()*6,t()*6,t()*6),s.updateMatrix(),n.setMatrixAt(o,s.matrix),n.setColorAt(o,new Ge([0x98b7bd,0x8baeb6,0xbbd2d3,0xd7e5e4,0xb1cfd2][Math.floor(t()*5)]));n.count=0,i.add(n);let r=null;return o=>{if(!o){n.count=0,r=null;return}let{a,b:c,u:l}=o;if(r===a&&!l)return;r=l?null:a;let{data:h}=e,u=n.instanceMatrix.array;n.count=a.chips;for(let f=0;f<n.count;f++){let d=a.xyz+f*3,m=c.xyz+f*3;for(let x=0;x<3;x++)u[f*16+12+x]=(h[d+x]+(h[m+x]-h[d+x])*l)*25e-5}n.instanceMatrix.needsUpdate=!0}}function Nd(i,e,t,n){let s=document.createElement("canvas");s.width=1024,s.height=192;let r=s.getContext("2d");r.fillStyle="#15352c",r.fillRect(0,0,1024,192),r.strokeStyle="#d1b687",r.lineWidth=5,r.strokeRect(12,12,1e3,168),r.fillStyle="#fff0d5",r.textAlign="center",r.textBaseline="middle",r.font=e==="Source Coco"?"italic 140px Georgia,serif":"bold 71px Arial,sans-serif",r.fillText(e,512,103);let o=new fi(s);o.anisotropy=4,o.colorSpace=It,_t(i,new Xt(t,t*192/1024),new Mt({map:o,roughness:.46,metalness:.32}),0,.0235,n).rotation.x=-We/2}function Ud(i,{box:e,rod:t,metal:n,steel:s,mat:r,shadow:o}){let a=new Gt,c=at(a),l=r(11846333,.76,.3),h=r(4412244,.86,.34);e(a,.502,.016,.458,.005,n,0,Ss+.008,0),e(a,.478,.002,.434,8e-4,l,0,-.119,0);let u=Array.from({length:9},()=>o(a,.083,-.1176)),f=F_(a,i),d=new yt,m=x=>{f(x);for(let p=0;p<u.length;p++){let g=u[p];g.visible=!!x&&p<x.a.count,g.visible&&(i.fruit(d,p,x),g.position.x=d.position.x,g.position.z=d.position.z,g.material.opacity=.84*(1-me(d.position.y,-.049,.123)))}};for(let x of[-1,1]){e(a,.502,.317,.012,.004,l,0,.0355,x*.223),e(a,.012,.317,.434,.004,l,x*.245,.0355,0),t(a,[-.245,.19,x*.223],[.245,.19,x*.223],.0055,s),t(a,[x*.245,.19,-.221],[x*.245,.19,.221],.0055,s),e(a,.492,.019,.006,.002,h,0,-.102,x*.231),e(a,.008,.014,.422,.002,h,x*.253,-.102,0);for(let p of[-.156,.156])e(a,.046,.026,.058,.003,h,x*.232,-.123,p),e(a,.012,.037,.036,.002,s,x*.25,-.105,p),t(a,[x*.244,-.103,p],[x*.258,-.103,p],.007,n);for(let p of[-.162,.162])e(a,.036,.067,.006,.002,n,p,.16,.232*x),e(a,.022,.043,.005,.002,s,p,.155,.237*x),t(a,[p-.017,.171,x*.239],[p+.017,.171,x*.239],.004,h),e(c,.027,.023,.005,.002,s,p,-.009,.234*x);for(let p=-2;p<=2;p++)e(a,.007,.176,.005,.002,s,p*.055,.009,x*.231);for(let p of[-1,1])e(a,.019,.304,.018,.005,n,p*.241,.032,x*.222)}e(c,.506,.021,.462,.008,l,0,.0105,0),e(c,.487,.002,.442,.001,n,0,.022,0),Nd(c,"Source Coco",.241,.007);for(let x of[-1,1]){for(let p=0;p<3;p++)e(c,.408,.006,.014,.003,l,0,.024,x*(.132+p*.027));e(c,.042,.004,.149,.002,h,x*.19,.024,0);for(let p of[-.054,.054])t(c,[x*.19,.025,p],[x*.19,.044,p],.006,s);t(c,[x*.19,.044,-.054],[x*.19,.044,.054],.007,s)}return c.position.y=.196,{cold:a,lid:c,ice:m}}function Fd(i,e){let{box:t,metal:n,steel:s,rod:r,mat:o}=e,{cold:a,lid:c,ice:l}=i.carrier,h=i.truck,u=at(h);u.add(a);let f=[],d=at(h),m=at(u);m.visible=!1;let x=at(m);x.rotation.x=.705,t(x,.164,.006,.365,.003,s,0,-.003,-.182);for(let b of[-1,1])t(x,.005,.072,.37,.002,n,b*.081,.034,-.182),r(x,[b*.081,.068,.001],[b*.081,.068,-.367],.004,s);t(x,.16,.073,.005,.002,n,0,.035,-.365),r(x,[0,.027,-.365],[0,.027,-.704],.015,s);let p=new Bn(new Ws(1,0),o(12640747,.19,.21),420);x.add(p);let g=new yt,v=Yt(114);for(let b=0;b<420;b++){let M=Math.floor(b/136);g.position.set((b%8-3.5)*.018+.005*(v()-.5),.01+M*.017+.008*v(),-.009-Math.floor(b%136/8)*.019+.006*(v()-.5)),p.setColorAt(b,new Ge().setScalar(.58+.42*v())),g.rotation.set(v()*6,v()*6,v()*6),g.scale.setScalar(.009+v()*.002),g.updateMatrix(),p.setMatrixAt(b,g.matrix)}i.scoop=(b,M)=>{let L=Math.floor(b/di),F=b-L*di;if(m.visible=b>=0&&b<M&&F>.07&&F<1.78,!m.visible)return;let z=me(F,.07,.51),V=me(F,1.27,1.78);m.position.set(-.15+.3*Math.min(1,Math.max(0,(F-.5)/.767)),.333+.69*(1-z+V),(L-1)*.114-.034-.53*(1-z+V)),x.rotation.x=.68*z+.091*me(F,.52,1.26)-.68*V,p.count=Math.floor(410*(1-me(F,.57,1.29))),p.position.z=F*1.13%.019,p.rotation.z=.024*ge(F*34)};let y=o(3426627,.68,.4);for(let b of[-1,1])t(d,.032,.022,.423,.004,y,b*.478,-.125,Zr),t(d,.024,.048,.088,.005,s,b*.479,-.094,Zr);let _=at(h,0,Ss,Zr),R=at(_,0,Qs,-Ts/2);t(_,.918,.016,Ts,.005,n,0,.008,0);let S=at(_);for(let b of[-1,1]){t(_,.918,Qs,.013,.004,n,0,Qs/2,b*(Ts/2-.0065)),t(_,.017,Qs,Ts-.026,.004,n,.45*b,Qs/2,0),t(_,.91,.012,.006,.002,s,0,Qs-.008,b*.195);for(let M of[-.317,.317])t(_,.04,.063,.008,.002,s,M,.293,b*.197),t(_,.023,.037,.006,.002,y,M,.291,b*.203);r(_,[b*.451,.162,-.063],[b*.451,.162,.063],.008,s);for(let M=0;M<3;M++)t(R,.77,.007,.012,.003,s,0,.025,Ts/2+b*(.107+M*.024));t(S,.008,.121,.343,.003,s,b*.217,.077,0),t(_,.019,.012,.347,.002,s,b*.423,.144,0)}t(R,.916,.022,Ts,.006,A(),0,.011,Ts/2);function A(){return o(10596266,.76,.27)}Nd(R,"TABLE   /   TOOLS",.315,Ts/2);let T="";return i.configureCargo=b=>{m.visible=!1;let M=D_(b),L=(b?.start||0)/9,[F,z]=M[L];if(u.position.set(F,0,z),T!==M.length)for(T=M.length;f.length<M.length-1;){let V=at(h);for(let G of a.children)if(!G.isInstancedMesh&&!G.material?.transparent){let W=G.clone(!0);G===c&&(W.position.set(0,.196,0),W.rotation.set(0,0,0)),V.add(W)}f.push(V)}f.forEach((V,G)=>{V.visible=G<L,V.visible&&V.position.set(M[G][0],0,M[G][1])}),_.parent!==h&&h.add(_),_.position.set(0,Ss,Zr),_.rotation.set(0,0,0),R.rotation.x=0},i.packLid=(amount,stowed=false)=>{
 const carry=me(amount,.18,.78),up=me(amount,0,.32),down=me(amount,.68,.965)
 const base=stowed?Ss+.232:Ss+Qs+.030
 const h=base+(.463-base)*up-(.463-.196)*down
 const tap=.0016*ge(We*me(amount,.965,1))
 c.position.set(-u.position.x*(1-carry),h+tap,((stowed?-.585:-.49)-u.position.z)*(1-carry))
 c.rotation.set(.129*ge(We*carry)+(stowed?We/2*(1-me(amount,.24,.49)):0),.041*ge(We*carry),-.061*ge(We*carry))
},i.packIce=l,i.gear={gear:_,cover:R,toolBed:S},u}var vh=6.53,qo=2.81;function Od(i,e,t,n,s,r,o,a,c,l=0){let h=me(r,0,1.07),u=me(r,.43,a-.51),f=me(r,a-.82,a),d=4*u*(1-u);i.position.lerpVectors(e,t,u),i.position.y=Et(e.y,o,h)+(t.y-o)*f,i.position.z+=.039*d,i.position.x+=l*d,i.quaternion.slerpQuaternions(n,s,u),i.rotateZ(c*d)}function Bd(i,e,t,n,s,r,o,a){let c=t-qo,l=t-Wo(e,a)*di;if(l<=0)return;let h=Go(e,a),u=ye(n+r.x,s+vi,r.z-.72),f=i.position.clone(),d=i.quaternion.clone();if(o.fruit(i,h,o.sample(Math.max(Wo(e,a)*di,c),a)),i.position.add(u),l<qo){let m=i.position.clone(),x=i.quaternion.clone();Od(i,f,m,d,x,l,.914+.014*(e%3),qo,.057,.026*(h%3-1))}}function Yo(i,e,t,n,s,r=0){let o=i.cam,a=e.reduce((f,d)=>f.add(d),ye()).multiplyScalar(1/e.length);a.y+=r;let c=ye(ge(t)*je(n),ge(n),je(t)*je(n)),l=ye(je(t),0,-ge(t)),h=Math.tan(o.fov*Math.PI/360),u=s/(2*h*Math.min(1,o.aspect));for(let f of e){let d=f.clone().sub(a);u=Math.max(u,d.dot(c)+.072+(Math.abs(d.dot(l))+.078)/(h*o.aspect*.86))}return o.position.copy(a).addScaledVector(c,u),o.lookAt(a),i.distance=u,a}var wc=[0,2,1],yh=2.91;function zd(i,e,t,n){if(t<0)return 0;let s=i.position.clone(),r=i.quaternion.clone(),o=t-yh;Mc(i,e,o,n);let a=i.position.clone().add(ye(0,.066,0).applyQuaternion(i.quaternion));a.y+=kn,Od(i,s,a,r,i.quaternion.clone(),t,1.186+.008*e,yh,-.105);let c=me(t,.43,yh-.51),l=c*Math.PI*.5,h=(e-1)*.172;return i.position.x+=h*(ge(l)-c),i.position.z+=h*(je(l)-(1-c)),me(o,-.46,.12)}var kd={"0":[[-.317943,.171283,-.93251],[-.735156,.139115,.66347],[-.253867,.850998,-.459732]],"1":[[-.786363,.610038,.097399],[.695953,.24445,.675199],[-.166899,.969589,-.179003]],"2":[[-.674751,.628051,-.387637],[-.057473,-.151515,.986783],[.626752,.763891,.153795]],"3":[[-.119776,.938159,-.324826],[.525566,-.100049,.844849],[.618823,.726427,-.298935]],"4":[[-.13096,.837507,-.530501],[-.009846,.183931,.98289],[.816075,.569508,-.098399]],"5":[[-.189319,.918138,.34811],[.339425,-.68933,.640011],[.856958,.507153,.091752]],"6":[[-.563003,.822877,-.076816],[.673493,.161624,.721308],[.091063,.95023,-.297945]],"7":[[.05141,.695176,-.716999],[.77282,.064027,.631388],[-.456643,.747003,.483181]],"8":[[.09871,.570014,-.815684],[.583151,.282851,.761531],[-.661132,.709975,.242568]],"9":[[.532019,.526171,-.6634],[.533319,-.103119,.839605],[-.111982,.975201,.190903]],"10":[[-.664614,.502548,-.552932],[-.114459,.36416,.924276],[.4371,.853954,-.282324]],"11":[[.01773,.783721,.62086],[.823828,-.436444,.361695],[.556328,.500238,-.663522]],"12":[[.039454,.713102,-.699949],[.724975,.22438,.651203],[-.610348,.647427,.456414]],"13":[[-.046297,.809281,-.585594],[.360486,.20253,.910512],[-.787312,.589518,.18058]],"14":[[-.69936,.577345,-.421389],[-.116578,.341266,.932709],[.664444,.724801,-.182148]],"15":[[-.005073,.83897,-.544155],[.700008,.005059,.714117],[-.571963,.602733,.556392]],"16":[[-.007385,.647187,-.762296],[.88687,.080767,.454905],[-.181064,.966601,.181379]],"17":[[-.347817,.83222,-.431779],[.039695,.259132,.965026],[.476434,.844025,-.246238]],"18":[[.334474,.596808,-.729347],[.676559,-.021624,.736071],[-.54376,.659386,.519168]],"19":[[.086418,.942095,-.32402],[.459989,-.005745,.887906],[-.738198,.553227,.386011]],"20":[[-.011832,.898919,-.437955],[.656274,-.086163,.749586],[-.594391,.5529,.583953]],"21":[[-.462161,.831988,-.306926],[.445048,.13635,.885065],[.619074,.667287,-.414096]],"22":[[.139046,.780288,-.609768],[.714164,-.025187,.699525],[-.539462,.617,.572968]],"23":[[-.117359,.989351,-.086091],[.739638,.079087,.668342],[-.514887,.705997,.486271]],"24":[[-.193165,.891299,-.410211],[.644382,.167867,.746052],[-.632668,.665036,.396811]],"25":[[.303147,.802241,.514306],[.679438,-.216377,.701103],[-.25128,.829129,.499404]],"26":[[-.36315,.896362,.254278],[.494097,-.387508,.778271],[.42409,.888876,.17334]],"27":[[.319121,.939766,.122484],[.661568,-.104245,.742604],[-.548129,.60858,.573746]],"28":[[.144913,.988921,.032165],[.68061,-.107607,.7247],[-.596738,.492455,.633555]],"29":[[.285708,.941591,.178263],[.688732,-.088804,.719557],[-.595763,.496275,.631489]],"30":[[-.0037,.858685,-.51249],[.540153,.029038,.841066],[-.719753,.533842,.443812]],"31":[[.006693,.680502,-.732716],[.778186,.056074,.625526],[-.42502,.780295,.458799]],"32":[[.121492,.753672,-.645924],[.569353,.036379,.821288],[-.580206,.725531,.370088]],"33":[[.011334,.839008,-.544001],[.65206,.017878,.757956],[-.642526,.543722,.539932]],"34":[[.005618,.588054,-.808802],[.778144,.150268,.609846],[-.440507,.822687,.35936]],"35":[[-.003313,.62412,-.781322],[.766313,.188759,.614113],[-.534397,.717868,.44619]],"36":[[.303511,.951109,-.057208],[.669289,-.123237,.73271],[-.57761,.533994,.617428]],"37":[[-.013473,.712094,-.701955],[.797755,-.022386,.602566],[-.26982,.880427,.389931]],"38":[[-.304164,.907015,-.291219],[.104901,.041149,.993631],[.541049,.835972,-.09174]],"39":[[-.005885,.648194,-.761452],[.718931,.142551,.680306],[-.617943,.579209,.531661]],"40":[[589e-6,.726277,-.687402],[.552344,.147211,.820515],[-.701699,.613484,.362294]]};var As=Object.fromEntries(Object.entries(kd).map(([i,[e,t,n]])=>{let s=ye(...t).normalize(),r=ye(...n).normalize(),o=s.clone().cross(r).normalize(),a=new ut().setFromRotationMatrix(new nt().makeBasis(s,r,o));return[i,{d:ye(...e).normalize(),X:s,Y:r,Z:o,rotation:a}]})),B_=new Set([1,7,13,37,16,34,23,25]),$r=i=>B_.has(i),bh=i=>$r(i)?.019:.0185+.011*(.5+.5*Math.cos(i*19.35+1.08)),Tc=(i,e)=>.067*i+bh(e),Zo=960,Vd=-.6,Gd=i=>me(i,-.399,-.34)*(1-.72*me(i,-.269,-.223)+.72*me(i,-.215,-.166))*(1-me(i,-.012,.002)),Wd=i=>Gd(i)*(1-1.72*me(i,-.283,-.249)+1.72*me(i,-.197,-.161)+.08*ge(214*i));function Xd(i,e,t){let n=2*Math.PI*i,s=[],r=0,o=0;for(let a=0;a<=1.2*Zo;a++){let c=Vd+a/Zo;o+=(n*n*(t(c)-r)-2*e*n*o)/Zo,r+=o/Zo,s.push(r)}return a=>{let c=(a-Vd)*Zo,l=Math.floor(c);return l<0||l+1>=s.length?0:s[l]+(s[l+1]-s[l])*(c-l)}}var z_=2e11*.024*.0015**3/12,Hd=Xd(16,.21,i=>1.19*.219**3/(3*z_)*Wd(i)),k_=Xd(9.2,.34,i=>.0023*Wd(i)),qd=i=>.003-.0022*me(i,-.39,-.272)-.004*me(i,-.2,.04),V_=qd(0),Sh=i=>qd(i)-V_-.003;function wh(i){let e=Math.max(0,(.118-i)/.219);return e<1?.5*e*e*(3-e):1+1.5*(e-1)}var Mh=i=>.046+.031*me(i,-.39,-.261)-.029*me(i,-.263,-.188)+.055*me(i,-.191,.038),H_=i=>-.011*(i/.13)**2;function Yd(i){let e=me(i,.025,.427),n=1-me(i,-.849,-.43)+e,s=Mh(i)*(1-n)+.51*n,r=(Sh(i)-H_(Mh(i)))*(1-n)+.029*n+.015*(1-me(i,-.49,-.397));return{x:s,y:r,z:-Hd(i)*wh(-Mh(i)),bend:Hd(i),away:n}}function Th(i,e,t,n){let{d:s,X:r,Y:o}=As[e],a=r.clone().multiplyScalar(k_(n)).addScaledVector(o,-.0015*Gd(n));return a.addScaledVector(s,-a.dot(s)),s.clone().multiplyScalar(Tc(t,e)).add(a).setLength(Tc(t,e)).add(i)}function Zd(i,e,t,n){let s=Th(i,e,t,0).sub(i).normalize();return new ut().setFromUnitVectors(As[e].d,s).multiply(n)}function $o(i,e=!1){let t=i.clone(),n=t.attributes.position;for(let s=0;s<n.count;s++){let r=n.getX(s),o=n.getY(s),a=n.getZ(s),c=Math.hypot(r,a),l=Math.max(0,Math.min(1,(c-.014)/.006)),h=e?-.007*(c/.035)**2:4e-4+6e-4*l,u=e?h:h+.0015*l;n.setY(s,Math.max(u,o+h+(e?.004:.006)*l))}return t.computeVertexNormals(),t}function $d(i,e,t){let n=Yt(412);for(let s of[-1,1])for(let r=0;r<48;r++){let o=[],a=2*We*(r+.4*n())/48,c=.71+.05*n();for(let l=0;l<=27;l++){let h=l/27,u=i.getPointAt(c+.236*h),f=a+s*2.35*h,d=.093+.008*ge(h*We)+.0017*s*je(48*f)+.0014*n();o.push(u.add(ye(je(f)*d,0,ge(f)*d)))}t(e,o,.0013+.0017*n(),.0012,[9987118,12751180,7553568,9988406][r%4],32,.56,4)}}function Kd(i,e,t){if(t<0)return 0;let n=3e3,s=.23,r=Math.sqrt(n/(.48+Math.max(0,i-e))),o=r*Math.sqrt(1-s*s);return e*9.81/n*(1-Math.exp(-s*r*t)*(je(o*t)+s*r/o*ge(o*t)))}function Jd(id=0,green=new Ge(0x899637)){let i=new Mt({roughness:.71,side:wt});return i.onBeforeCompile=e=>{e.uniforms.husk={value:green};e.uniforms.ripeness={value:[.27,.68,.19,.49,.91,.38,.56,.14,.77][id%9]};e.vertexShader=`varying vec3 bract;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
bract=position;`),e.fragmentShader=`uniform vec3 husk;uniform float ripeness;varying vec3 bract;
`+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
     float a=atan(bract.z,bract.x), r=length(bract.xz);
     float veins=.5+.27*sin(81.*a+390.*r)+.16*sin(177.*a-210.*r)+.07*sin(a*363.);
     float layer=sin(a*3.+bract.y*262.);
float edge=r*27.-bract.y*10.+.115*layer+.07*sin(6.*a+3.*ripeness)+.11*veins;
float dry=smoothstep(.62,1.09,edge+.72*ripeness);
vec3 alive=mix(husk,vec3(.39,.31,.036),.43*smoothstep(.004,.031,r));
vec3 old=mix(vec3(.23,.087,.022),vec3(.084,.025,.004),smoothstep(.71,1.1,edge));
diffuseColor.rgb=mix(alive,old,dry)*(.68+.54*veins)*(.66+.34*smoothstep(.0,.006,bract.y));`)},i}function Ah(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new vt,l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Qd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let m=Qd(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function Qd(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Dt(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<t;m++){let x=h.getComponent(f,m);a.setComponent(f+u,m,x)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Eh(i,e){if(e===ld)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Vo||e===xc){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Vo)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var ep=[[-.09656,1.304004,-.060394,1],[.001746,1.22582,.066569,1],[.010345,1.244323,-.128304,1],[.106655,1.31604,-.078042,1],[-.138693,1.438663,-.110731,1],[.062598,1.339499,.04995,1],[-.050385,1.400177,.028335,1],[.08201,1.446368,-.021838,1],[-.055223,1.548287,-.022414,.7],[.219704,1.414224,-.134578,1.09],[.180935,1.270751,-.190799,1.08],[.32167,1.201682,-.110988,1.15],[.407984,1.349986,-.140579,1.11],[.444316,1.296299,-.294876,1],[.361904,1.201501,-.252385,1.02],[-.412527,1.235319,-.385833,1.02],[-.531828,1.256247,-.331093,1.02],[-.476079,1.368596,-.226551,1.02],[-.343371,1.304334,-.252974,1.02],[-.359479,1.468012,-.236699,1.02],[-.310454,1.492308,-.360401,1.02],[-.63648,1.457708,-.323063,1.02],[-.507803,1.56518,-.303239,1.02],[-.125748,1.650384,-.137794,.72],[-.164226,1.712277,-.075156,.72],[-.074626,1.715422,-.18427,.72],[-.167305,1.663966,-.259483,.72],[-.032069,1.772319,-.273617,.72],[-.123407,1.802089,-.135898,.72],[-.055864,1.831044,-.19504,.72],[.526733,1.529339,-.220991,1],[.666085,1.611532,-.225763,1],[.618373,1.419904,-.239434,1],[.757712,1.52383,-.327378,1],[.639659,1.239042,-.400058,1],[.708841,1.216829,-.292327,1],[.145263,1.496631,-.243959,.95],[-.049235,1.418586,-.205457,.95],[.058221,1.418925,-.305987,.95],[-.348806,1.268337,-.49289,.95],[.293377,1.361919,-.325489,.95]];var np=ep.map(([i,e,t,n],id)=>[i,e-([36,9,12,40,13,10,14,11].includes(id)?0.214:0),t,n*(1-.15*me(e,1.335,1.58))]),Rh=[1,0,2,3,4,5,6,7,8,10,11,14,13,12,9,40,37,38,18,15,16,17,21,19,20,22,39,34,35,32,30,33,31,23,26,24];var Ac=ye(0,-.47,Math.sqrt(1-.47**2)),Ih=ye(0,1.352,-.06);function W_(i,e,t){let n=(1.75-t)/1200;return ye((i-572)*n,Ac.z*(381-e)*n,.47*(381-e)*n).addScaledVector(Ac,t).add(Ih)}function Ph(i){let e=ye(...np[i]),t=As[i].d,n=Math.asin(t.z),s=Math.atan2(-t.x,t.y);return[e.x,e.y,e.z,n,(i*2.399+We)%(2*We)-We,s]}function pi(i,e,t,n,s,r=12,o=.06,a=7){let c=new Vi(e),l=c.computeFrenetFrames(r,!1),h=[],u=[],f=[],d=new Ge(s);for(let x=0;x<=r;x++){let p=c.getPointAt(x/r),g=x/r,v=Et(1,o,g)*(.98+.05*ge(g*17));for(let y=0;y<a;y++){let _=y*2*We/a;h.push(...p.clone().addScaledVector(l.normals[x],t*je(_)*v).addScaledVector(l.binormals[x],n*ge(_)*v).toArray());let R=(.52+.55*Math.sqrt(g))*(.74+.27*je(_*2)+.05*ge(y*7.6));if(u.push(...d.clone().multiplyScalar(R).toArray()),x>0){let S=(x-1)*a+y,A=(x-1)*a+(y+1)%a;f.push(S,A,S+a,S+a,A,A+a)}}}let m=new vt;return m.setAttribute("position",new et(h,3)),m.setAttribute("color",new et(u,3)),m.setIndex(f),m.computeVertexNormals(),i.push(m),c}function X_(i){let e=[],t=Yt(6031),n=ye(.025,1.601,-.464),s=ye(.035,1.363,-.439),r=[[[555,474,-.26],[429,621,-.21],[323,835,-.13],[202,1161,-.08]],[[656,458,-.24],[728,617,-.19],[811,845,-.14],[934,1170,-.08]],[[694,432,-.32],[943,566,-.18],[1213,743,.02],[1412,994,.14]],[[383,513,-.54],[124,638,-.29],[-186,825,-.25],[-460,981,-.12]],[[506,328,-.39],[289,258,-.39],[105,266,-.32],[-183,307,-.21]],[[694,335,-.39],[928,94,-.17],[1087,-30,-.02],[1396,-177,.16]],[[670,284,-.31],[691,26,-.26],[654,-242,-.09],[558,-519,.09]],[[512,287,-.54],[283,89,-.44],[114,-69,-.41],[-20,-276,-.13]],[[737,402,-.45],[945,417,-.34],[1222,458,-.29],[1419,545,-.25]]];for(let[o,a]of r.entries()){let c=[o<4?s:n,...a.map(h=>W_(...h))],l=pi(e,c,.046,o<4?.022:.031,[14732098,14859569,14859057,10392888,8684590,11056437,13488461,7833386,9872420][o],36,.15,14);for(let h=0;h<40;h++){let u=o<2?.68+.31*h/40:.49+.5*h/40;if(o===4&&u<.45)continue;let f=l.getPoint(u);for(let d of[-1,1]){let m=(.22+.24*t())*d,x=o===0&&d===1||o===1&&d===-1,p=x?m*.34:o<2?m:m*.32,g=o===4?-Math.abs(m)*.5:x?-.32:o<2?-.085:m*.67,v=(o<2?.41:.54)*(.72+.55*t()),y=f.clone().add(ye(p,-v,g)),_=f.clone().add(ye(p*.67,-v*.16,g*.54));pi(e,[f,_,y],.017,.0038,[8293170,10198329,5076773,11117113][h%4],6,.03,4)}}}for(let o=0;o<34;o++){let a=o*2.4,c=je(a),l=ge(a);if(l>.42)continue;let h=1.19+.32*t(),u=ye(.031+.139*c,h,-.47+.134*l),f=ye(.029+c*(.24+.23*t()),h+.17+.45*t(),-.48+l*.27),d=u.clone().lerp(f,.52).add(ye(.066*c,.075,.03*l));pi(e,[u,d,f],.047,.013,[8868910,5910554,11302468,5584158][o%4],10,.03,9);for(let m=0;m<5;m++){let x=d.clone().add(ye(.055*(t()-.5),.023*t(),.03*t()));pi(e,[u,x,x.clone().add(ye(.06*c,-.07-t()*.18,.025*l))],.0016,.001,11240020,6,.06,4)}}return e}var q_=[[[26,1610,-447],[39,1663.6,-338],[50,1684.2,-233],[46,1660.8,-139],[26,1582.4,-87],[13,1474,-62],[0,1359,-44],[-7,1231,-30],[-10,1094,-21]],[[16,1419.46,-463],[235,1356,-378],[345,1312,-236],[362,1227,-110],[340,1126,-38],[296,983,-22],[274,862,-18]],[[-25,1562,-462],[-225,1640,-474],[-376,1606,-433],[-451,1517,-366],[-461,1391,-314],[-438,1232,-268],[-420,1099,-229]],[[-23,1721,-456],[-95,1843,-391],[-161,1913,-285],[-216,1869,-201],[-235,1751,-151],[-224,1611,-142],[-212,1513,-140]],[[52,1597,-464],[317,1702,-411],[477,1694,-349],[572,1613,-335],[605,1487,-332],[604,1318,-298],[615,1081,-255]]],Ch=[[[5,1],[8,7,3],[4,6],[38,37,2,0]],[[36,9,12],[40,13],[10,14,11]],[[20,19,18],[39,15,16],[22,17,21]],[[26,23,24],[27,29,28,25]],[[30,31,33],[32,34,35]]],Y_=Ch.flatMap((i,e)=>i.map(t=>({i:e,ids:t}))),tp=i=>Y_.find(e=>e.ids.includes(i)).i;function Z_(i,e,t,n,s){let r=n.clone().sub(t).normalize(),o=n.clone().sub(e.center).normalize(),a=r.clone().addScaledVector(o,-o.dot(r)).normalize(),c=ye().crossVectors(o,a).normalize(),l=.108+.106*s(),h=.042+.071*s(),u=6.28*s(),f=[],d=-1/0;for(let m=0;m<30;m++){let x=(m%2?1:-1)*Math.ceil(m/2)*.206,p=a.clone().applyAxisAngle(o,x).addScaledVector(o,.23).normalize(),g=[n.clone()];for(let y=1;y<=18;y++){let _=y/18,R=n.clone().addScaledVector(p,l*_);if(R.y-=h*_*_,R.addScaledVector(c,.0035*_*ge(u+19*_)+.0017*_*ge(42*_)),i.some(S=>R.distanceToSquared(S.center)<(.071*S.size+.005)**2||R.distanceToSquared(S.cut)<.012**2))break;g.push(R)}let v=g.length-1.2*Math.abs(x)+p.dot(r);if(v>d&&(f=g,d=v),m>4&&f.length===19)break}return f}function $_(i,e,t,n){if(e.length<3)return;let s=Math.max(1,Math.floor(.28*e.length)),r=e.slice(0,s+1);r.length===2&&r.splice(1,0,e[0].clone().lerp(e[1],.5)),pi(i,r,.0045,.0039,t%3?9741122:9929268,9,.58,7);let o=e.slice(s);if(!(o.length<3)){pi(i,o,.00255,.00229,t%3?8672304:10123069,18,.19,6);for(let a=2;a<e.length-1;a+=2){let c=e[a],l=e[a+1].clone().sub(e[a-1]).normalize(),h=l.clone().cross(ye(.3,1,.6)).normalize().multiplyScalar(a%4?1:-1),u=(.0037-.0019*a/e.length)*(.9+.26*n()),f=c.clone().addScaledVector(h,u*.62).addScaledVector(l,.0018),d=f.clone().addScaledVector(h,u*.82).addScaledVector(l,.0014);pi(i,[c,f,d],u,u*.84,a%4?11571281:6567708,4,.51,5)}}}
// The bract curves open over the axil, independent of the stem's deflection.
function cocoSpathe(parts,path){
 const left=[],right=[],xyz=[],rgb=[],index=[]
 for(let j=0;j<=24;j++){
   const t=j/24,p=path[j]
   const w=.003+.052*Math.pow(Math.sin(Math.PI*(.14+.86*t)),.76)
   for(let k=0;k<=14;k++){
     const u=k/7-1
     const v=p.clone().add(ye(w*u,.027+.035*(1-u*u)*Math.sin(Math.PI*t)+.018*t,-.005*u*u))
     if(k===0)left.push(v)
     if(k===14)right.push(v)
     xyz.push(...v.toArray())
     rgb.push(...new Ge([0xa87946,0xc49c6d,0xac7f52,0x815b38][k%4]).multiplyScalar(.56+.39*t).toArray())
     if(j*k){const a=j*15+k;index.push(a-16,a-1,a,a-16,a,a-15)}
   }
 }
 const g=new vt
 g.setAttribute('position',new et(xyz,3));g.setAttribute('color',new et(rgb,3))
 g.setIndex(index);g.computeVertexNormals();parts.push(g)
 for(const edge of [left,right])pi(parts,edge,.004,.003,0xb2824b,24,.15,6)
}
// The first 35 percent of the loaded peduncle belongs to the palm.
// Branching begins below the shoulder. The freed pedicels remain in place.
function K_(parts,members,farm){
 const result=[],rng=Yt(289)
 for(const [i,row] of q_.entries()){
   const path=new Vi(row.map(pt=>ye(...pt).multiplyScalar(.001))).getSpacedPoints(60)
   const skin=[0xb7ae4a,0xb49f49,0x848135,0x9da146,0xa79239][i]
   const root=path[0]
   const shelf=[root.clone().add(ye(0,-.118,-.008)),root.clone().add(ye(.004,-.044,.057)),path[10].clone().add(ye(.003,-.056,0)),path[15].clone().add(ye(.003,-.018,0))]
   pi(parts,shelf,.071,.034,0x80813b,20,.13,14)
   cocoSpathe(parts,path)
   const shaft=[],twigs=[],segments=[],spikes=[]
   pi(shaft,path,.026,.021,skin,60,.048,16)
   const geo=shaft[0],p=geo.attributes.position,shade=geo.attributes.color
   for(let k=0;k<p.count;k++){
     const row=Math.floor(k/16),t=row/60
     const anchor=path[row]
     const spread=1+.98*(1-me(t,0,.17))
     p.setX(k,anchor.x+(p.getX(k)-anchor.x)*spread)
     const lum=.95+.18*Math.sin(k*7*Math.PI/8)
     shade.setXYZ(k,shade.getX(k)*lum,shade.getY(k)*lum*(1-.42*me(t,.65,1)),shade.getZ(k)*lum)
   }
   geo.computeVertexNormals()
   const original=p.array.slice()
   let last=0
   function flex(lift){
     if(last===lift)return
     last=lift
     for(let k=0;k<p.count;k++)p.setY(k,original[k*3+1]+lift*me(Math.floor(k/16),0,23))
     p.needsUpdate=true
   }
   const stalk=_t(farm,geo,new $n({vertexColors:true,side:wt}))
   stalk.name='Arching peduncle '+i
   for(const ids of Ch[i]){
     const candidates=path.slice(23,50)
     for(const id of ids){
       const fruit=members[id],end=fruit.fork
       let best=Infinity,base,mid
       const delta=ye(),dir=ye()
       function penalty(a,b){
         dir.subVectors(b,a)
         const inv=1/Math.max(1e-9,dir.lengthSq())
         let cost=0
         for(const m of members){
           delta.subVectors(m.center,a)
           const d=delta.addScaledVector(dir,-qi.clamp(delta.dot(dir)*inv,0,1)).length()
           cost+=Math.max(0,.067*m.size+.006-d)*150
         }
         return cost
       }
       for(const start of candidates){
         const cost=start.distanceTo(end)+.57*Math.abs(start.y-end.y-.04)+penalty(start,end)
         if(cost<best){base=start;mid=start.clone().lerp(end,.5);best=cost}
       }
       if(best>.28){
         for(const start of candidates)for(let k=0;k<26;k++){
           const a=k*2.4,r=.036+.003*k
           const bend=start.clone().lerp(end,.5).add(ye(je(a)*r,.025+.052*ge(k*1.8),ge(a)*r))
           const cost=start.distanceTo(bend)+bend.distanceTo(end)+penalty(start,bend)+penalty(bend,end)
           if(cost<best){base=start;mid=bend;best=cost}
         }
       }
       const line=pi(twigs,[base,mid,end],.0071,.0062,skin,12,.54,8).getSpacedPoints(8)
       candidates.push(...line.slice(2,7));segments.push(line)
       const spike=Z_(members,fruit,mid,end,rng)
       $_(twigs,spike,id,rng);spikes.push(spike)
     }
   }
   const branch=_t(farm,Ah(twigs),new $n({vertexColors:true,side:wt}))
   branch.name='Flowering laterals '+i
   result.push({stalk,branch,path,segments,spikes,flex})
   twigs.forEach(g=>g.dispose())
 }
 return result
}
function j_(i){let e=bh(i),t=i*2.39996,n=new qt(.003+45e-5*ge(t),.0046+5e-4*je(t),e,21,6),s=n.attributes.position,r=n.attributes.normal,o=[];for(let a=0;a<s.count;a++){let c=s.getX(a),l=s.getZ(a),h=s.getY(a)/e+.5,u=Math.atan2(l,c),f=ge(7*u+t+.4*h),d=1+.046*f+.025*je(4*u-t),m=(c*je(t)+l*ge(t))*.37+35e-5*ge(u*8+t);s.setXYZ(a,c*d+.0017*je(t)*ge(We*h),h*e+h**5*m,l*d+.0017*ge(t)*ge(We*h));let x=r.getY(a)>.9?new Ge(15783582):new Ge([9082424,7557930,9738053,7764006,9806650][i%5]);o.push(...x.multiplyScalar((.69+.35*h)*(1+.18*f)).toArray())}return n.setAttribute("color",new et(o,3)),n.computeVertexNormals(),n}function J_(i){let e=2.399*i+.31,t=.946+.052*je(e),n=.968+.032*ge(e*2.37),s=new dn(1,40,32),r=s.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o),c=r.getY(o),l=r.getZ(o),h=Math.atan2(l,a),u=Math.sqrt(Math.max(0,1-c*c)),f=je(3*h+.21*c+e),d=.061*(1+.053*c+.067*f*u+.015*ge(2*h)+.005*ge(7*h+c))*(1-.215*me(-c,.38,1)),m=c*.067-.006*Math.exp(-u*u*30)*(c<0?1:0),x=.0023*u**2*ge(c*2+e);r.setXYZ(o,a*d*t+x,m*(c<0?n:1),l*d*(.958+.04*ge(e)))}return s.computeVertexNormals(),s}function Q_(i){let e=Array.from({length:7},()=>new gt(0,0,0,0)),t=i*2.399,n=new Ge([0x859e37,0xb0ac47,0x94a538,0x809732,0xb8ab43,0x9c9c2c,0x91a038][i%7]);return new Wt({uniforms:{chill:{value:0},nearFruit:{value:e},tone:{value:n},seed:{value:t}},vertexShader:`varying vec3 vP,vW,vN;
   void main(){vP=position;vW=(modelMatrix*vec4(position,1.)).xyz;vN=mat3(modelMatrix)*normal;
   gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,fragmentShader:`varying vec3 vP,vW,vN;
   uniform vec4 nearFruit[7];uniform vec3 tone;uniform float seed,chill;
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
    vec3 c=tone*(.71+.18*fiber+.105*grain+.38*patches+.1*scuff-.31*seam);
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
    vec3 key=vec3(1.,.92,.66)*shade*(1.61*light*c*(1.-chill*.064)+(.18+.13*chill)*gloss*(.65+patches+.44*fiber));
    vec3 fill=vec3(.41,.49,.45)*c*(.86+.28*N.y);
    vec3 result=(key+fill+vec3(.029,.049,.006)*pow(1.-max(dot(V,N),0.),3.))*oc;
    gl_FragColor=vec4(result,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`})}function Lh(i,e){return e.map((t,n)=>({...t,fruit:Rh[i.start+n]}))}
// Scalloped abscission socket, facing down the severed joint.
function cocoSocket(){
 const xyz=[],tint=[],idx=[]
 const rings=[[.00001,-.001,0x59331b],[.0021,-.0003,0x774329],[.0033,.001,0xd9ae77],[.0057,.0017,0x906333],[.0061,-.0009,0x684321],[.0038,-.0048,0x70612e]]
 for(const [j,[radius,height,shade]] of rings.entries()){
   for(let k=0;k<20;k++){
     const a=k*We/10, r=radius*(1+.073*ge(5*a))
     xyz.push(r*je(a),height+.00025*je(a*5),r*ge(a))
     tint.push(...new Ge(shade).multiplyScalar(1+.11*ge(9*a)).toArray())
     if(j){const b=j*20+k,c=j*20+(k+1)%20;idx.push(b-20,c-20,b,b,c-20,c)}
   }
 }
 const g=new vt;g.setAttribute("position",new et(xyz,3));g.setAttribute("color",new et(tint,3))
 g.setIndex(idx);g.computeVertexNormals()
 return g
}
function ip(i,e,t,n){const socketModel=cocoSocket(),socketMat=new $n({side:wt,vertexColors:true});let s=X_(e);$d(n,s,pi);let r=$o(i.art.originalCap,!0),o=new Mt({vertexColors:!0,roughness:.76}),a=i.bracts,c=zt(8753465),l=zt(13877124),h=np.map(([v,y,_,R],S)=>{let[,,,A,T,b]=Ph(S),M=ye(v,y,_),L=tp(S),F=new ut().setFromEuler(new fn(A,T,b,"ZXY")),z=at(e,v,y,_),V=ye(0,Tc(R,S)/R,0),G=V.clone().multiplyScalar(R).applyQuaternion(F).add(M),{d:W,Z:X}=As[S],H=X.clone().multiplyScalar(Math.sign(W.dot(X))),fe=G.clone().addScaledVector(H,.009).addScaledVector(W,.003),k=t.rod(e,fe.toArray(),G.toArray(),.004,c,.003),N=_t(e,socketModel,socketMat),te=_t(z,J_(S),Q_(S)),he=_t(z,r,Jd(S,te.material.uniforms.tone.value),0,.067,0);he.scale.set(.665+.02*ge(S),.514+.025*je(S),.66+.021*je(S)),he.rotation.y=S*2.399;let B=_t(z,j_(S),o,0,.067,0);B.scale.setScalar(1/R);let J=t.rod(z,[0,.075,0],[0,.077,0],.0035,l);return z.scale.setScalar(R),{calyx:he,mass:1.25*R**3,release:Zd(M,S,R,F),socket:G.clone(),pivot:z,n:S,center:M,size:R,rest:F,family:L,cut:G,local:V,fork:fe,tie:k,slice:N,stub:B,tip:J,length:fe.distanceTo(G),surface:te}}),u=K_(s,h,e,i),f=u.map((v,y)=>h.filter(_=>_.family===y).reduce((_,R)=>_+R.mass,0));function d(v,y,_){let R=f.slice(),S=f.map(()=>0),A=(T,b)=>{let M=h[T],L=M.family;S[L]+=Kd(R[L],M.mass,b),R[L]-=M.mass};for(let T of Rh.slice(0,v.start))A(T,12);for(let T of y)T.time<=_&&A(T.fruit,_-T.time);return S}let m=Ah(s);s.forEach(v=>v.dispose());let x=_t(e,m,new $n({vertexColors:!0,side:wt}));x.receiveShadow=!0;for(let v of h)v.neighbors=h.filter(y=>y!==v).sort((y,_)=>v.center.distanceToSquared(y.center)-v.center.distanceToSquared(_.center)).slice(0,7);let p=ye(0,1,0);function g(v,y,_,R,S){let A=Lh(v,y),T=d(v,A,R);u.forEach(({flex,branch},j)=>{flex(T[j]);branch.position.y=T[j]});let b=[],M=new Set(Rh.slice(0,v.start)),L=0;for(let F of h){let{pivot:z,n:V,local:G,tie:W,size:X,rest:H}=F,fe=ye(0,T[F.family],0),k=F.center.clone().add(fe),N=F.fork.clone().add(fe),te=F.cut.clone().add(fe),he=A.find(ne=>ne.fruit===V),B=M.has(V),J=he?R-he.time:10,ae=B||he&&Sh(J)<=-.003,{Z:re,d:Me}=As[V];z.visible=!B,ae||L++;let Q=0;for(let ne of A){if(tp(ne.fruit)!==F.family)continue;let P=.24*te.distanceTo(h[ne.fruit].cut),Ce=Math.max(0,R-ne.time-P);Q+=.064*ge(14*Ce)*Math.exp(-3.25*Ce)}let de=(.012*ge(1.73*S+F.family)+.005*ge(4.3*S+V*.3)+Q)*(he?1-me(J,-.61,-.413):1),Ae=te.clone().sub(N).applyAxisAngle(ye(1,0,0),de).add(N);if((B||he&&J>=-.413)&&Ae.copy(Th(k,V,X,Math.min(0,J))),F.socket.copy(Ae),ae){let ne=B?3:J,P=.0011*me(ne,0,.07)+.0016*ge(38*ne)*Math.exp(-9*ne);Ae.addScaledVector(Me,P),Ae.addScaledVector(re,.0024*ge(23*ne)*Math.exp(-6*ne)+.001*me(ne,0,.15))}if(!B&&ae){let ne=_[he.id];ne.getWorldPosition(z.position),ne.getWorldQuaternion(z.quaternion)}else z.quaternion.copy(H).premultiply(new ut().setFromUnitVectors(Me,Ae.clone().sub(k).normalize())),z.position.copy(Ae).sub(G.clone().multiplyScalar(X).applyQuaternion(z.quaternion));let K=Ae.clone().sub(N);W.position.lerpVectors(N,Ae,.5),W.scale.y=K.length()/F.length,W.quaternion.setFromUnitVectors(p,K.normalize()),F.slice.visible=ae,F.slice.position.copy(Ae),F.slice.quaternion.copy(W.quaternion),F.stub.visible=!ae||!$r(V),F.tip.visible=ae&&$r(V),he&&(b[he.id]=Ae)}for(let F of h){let z=F.surface.material.uniforms.nearFruit.value;F.neighbors.forEach((V,G)=>{let W=V.pivot.position;z[G].set(W.x,W.y,W.z,V.pivot.visible?.062*V.size:0)})}return i.canvas.dataset.attached=String(L),{endpoints:b,events:A}}return{members:h,update:g,groups:u,displacement:d}}function rp({rod:i,steel:e,wood:t}){let n=new Gt,s=zt(7832193,.47,.84),r=zt(9542297,.32,.92),o=zt(13226703,.28,.93),a=new Uo;a.moveTo(-.14,-.013),a.bezierCurveTo(-.153,.013,-.012,.04,.115,.028),a.lineTo(.153,.019),a.lineTo(.154,-.031),a.lineTo(.128,-.026),a.lineTo(.118,-.01);let c=A=>.004-.011*(A/.13)**2;for(let A=0;A<46;A++){let T=.118-A*.0054;a.lineTo(T,c(T)),a.lineTo(T-.0046,c(T)-.004)}a.lineTo(-.137,-.021),a.closePath();let l=_t(n,new hc(a,{depth:.0015,bevelEnabled:!1}),s);l.position.z=-75e-5;let h=[];for(let A=0;A<46;A++){let T=.118-A*.0054;h.push(T,c(T),79e-5,T-.0046,c(T)-.004,79e-5,T+.001,c(T)+.001,79e-5)}let u=new vt;u.setAttribute("position",new et(h,3)),u.computeVertexNormals(),o.side=wt;let f=_t(n,u,o),d=ye(.8,-.6,0),m=ye(.138,.002,0),x=at(n),p=(A,T,b,M,L=b)=>i(x,m.clone().addScaledVector(d,A).toArray(),m.clone().addScaledVector(d,T).toArray(),b,M,L),g=_t(x,new qt(.017,.0146,1.847,20,24),t);g.position.copy(m).addScaledVector(d,.9765),g.quaternion.setFromUnitVectors(ye(0,1,0),d);let v=g.geometry.attributes.position,y=Float32Array.from({length:v.count},(A,T)=>v.getZ(T)),_=Float32Array.from({length:v.count},(A,T)=>{let b=Math.max(0,(v.getY(T)+.907)/1.83);return 16*b*b*(1-b)*(1-b)});v.setUsage(Ys),p(-.011,.056,.02,r,.016),p(.048,.068,.017,e,.016),p(.003,.009,.0205,e);for(let[A,T]of[[.129,.011],[.147,-.003]])i(n,[A,T,-.017],[A,T,.017],.0044,e);let R=[l,f].map(({geometry:A})=>{let T=A.attributes.position,b=T.array.slice(),M=Float32Array.from({length:T.count},(L,F)=>wh(T.getX(F)));return T.setUsage(Ys),A.computeBoundingSphere(),A.boundingSphere.radius+=.014,{g:A,a:T,rest:b,weight:M}}),S=NaN;return n.userData.flex=A=>{if(A!==S){S=A;for(let T=0;T<v.count;T++)v.setZ(T,y[T]-.52*A*_[T]);v.needsUpdate=!0,g.geometry.computeVertexNormals();for(let{g:T,a:b,rest:M,weight:L}of R){for(let F=0;F<b.count;F++)b.setZ(F,M[3*F+2]+L[F]*A);b.needsUpdate=!0,T.computeVertexNormals()}}},n}function sp(i,e){let t=As[i.n],n=Yd(e);return{p:i.socket.clone().addScaledVector(t.X,n.x).addScaledVector(t.Y,n.y).addScaledVector(t.Z,n.z),q:t.rotation,bend:n.bend}}function op(i,e,t,n){let s=t.findIndex(u=>n-u.time<.427),r=s<0,o=r?t.length-1:s,a=t[o],c=n-a.time,l=e[a.fruit],h=sp(l,c);if(i.visible=!0,i.position.copy(h.p),i.quaternion.copy(h.q),o===0&&c<-.849)i.position.z+=.48*(1-me(c,-1.18,-.849));else if(o>0&&c<-.849){let u=t[o-1],f=me(n,u.time+.427,a.time-.849),d=sp(e[u.fruit],.427);i.position.lerpVectors(d.p,h.p,f),i.position.z+=.07*ge(We*f),i.quaternion.slerpQuaternions(d.q,h.q,f)}else r&&(i.position.z+=.48*me(c,.427,.77));i.userData.flex(h.bend)}function ap(i,e){let t=Yt(e),n=[],s=[];function r(c,l,h,u){n.push(...c,...l,...h),s.push(...u,...u,...u)}let o=i?25:14;for(let c=0;c<o;c++){let x=function(y,_=0,R=0){let S=y*u*(1-.26*y*y*(1-l)),A=u*y*(f-d*y**1.52)-R,T=_+m*u*y*y;return[S*je(h)-T*ge(h),A,S*ge(h)+T*je(h)]},l=c/(o-1),h=c*2.39996+.16*t()+.96+(i&&c===0?-.52:0)+(i&&c===8?.43:0),u=(2.64-1.48*l**4)*(.94+.18*t()),f=.51+l*1.31+.18*t(),d=1.037-l*.43+t()*.15,m=.075*(t()-.5),p=i?65:14,g=new Ge([7505717,10132292,5863474,6325298,8688947,5271075][c%6]);c<2&&g.set(c===0?9398324:9862197);let v=new Ge(c<=2?11962182:10988884);for(let y=0;y<p;y++){let _=y/p,R=(y+1)/p,S=x(_,.047*(1-_)**2+.002),A=x(_,-.047*(1-_)**2-.002),T=x(R,.047*(1-R)**2+.002),b=x(R,-.047*(1-R)**2-.002),M=v.clone().multiplyScalar(.53+_*.4).toArray();if(r(S,A,T,M),r(A,b,T,M),i){let L=x(_,0,.031*(1-_)),F=x(R,0,.031*(1-R));r(S,L,T,M),r(L,F,T,M),r(L,A,F,M),r(F,A,b,M)}if(!(_<.126+.016*(c%3)))for(let L of[-1,1]){if(t()<.03)continue;let F=L*(.024+.49*ge(We*_)**.64)*(.81+.26*t()),z=_+(.024+.084*t()+.063*_)*(.93-.64*_*_),V=(.37+.63*t()+.28*(1-l))*Math.abs(F),G=(.57+.4*t())/p,W=g.clone().multiplyScalar((.54+.42*_)*(.76+.44*t())),X=x(z,F,V),H=x(_),fe=x(_+G);if(!i){let B=x(Et(_,z,.62),F*.64,V*.22);r(H,fe,B,W.toArray()),r(H,B,X,W.multiplyScalar(.8).toArray());continue}let k=H,N=fe,te=x(_+G*.49,0,-.005),he=t()*.12;for(let B of[.37,.72,1]){let J=Et(_,z,B)+B*(1-B)*he,ae=V*B*B-.044*ge(B*We),re=G*(1-B*B),Me=x(J,F*B,ae),Q=x(J+re,F*B,ae),de=x(J+re*.46,F*B,ae-.006*(1-B)),Ae=W.clone().multiplyScalar(.63+.58*B).toArray(),K=Ae.map(ne=>ne*.61);r(k,te,Me,Ae),r(te,de,Me,Ae),r(te,N,de,K),r(N,Q,de,K),k=Me,N=Q,te=de}}}}let a=new vt;return a.setAttribute("position",new et(n,3)),a.setAttribute("color",new et(s,3)),a.computeVertexNormals(),a}var cp=new $n({side:wt,vertexColors:!0}),ey=ap(!1,45);function Kr(i,e){let t=jt(i),n=[];for(let[s,r,o,a,c,l]of e){let h=a*.065*ge(l);t.cylinder(7491888,s+h/2,r+a/2,o,a*.024,a,a*.024,0,0,-h/a),t.cylinder(7431457,s+h,r+a-.11*c,o,.137*c,.41*c,.137*c),n.push([16777215,s+h,r+a,o,c,c,c,l])}return t.finish(),bs(i,ey,cp,n)}function lp(i,e){let{rod:t,mat:n}=e,s=i.roots.orchard.root,r=Yt(701),o=Pn.ground,a=jt(s),c=[];a.block(6584641,-67,o-.08,0,192,.15,330),a.block(9992276,0,o-.01,0,2.45,.02,135);for(let N of[-.56,.56])a.block(11768682,N,o,.005,.29,.008,135);for(let N=0;N<850;N++){let te=r()*5-2.5,he=r()*30-12;a.ball(N%4?9528116:15716e3,te,o+.005,he,.01+r()*.03,.005,.02+r()*.07,r()*We)}for(let N=-8;N<=8;N++)for(let te=-5;te<=5;te++){if(!te&&(!N||N===2||N===3))continue;let he=te*5.15-1.21+(r()-.5)*.32,B=N*5-.72+(r()-.5)*.36;if(te>0&&Math.abs(B-Xr)<3.7||te>0&&te<3&&N===2)continue;let J=3.55+r()*3;c.push([he,o,B,J,1.1+r()*.54,r()*We*2]);for(let ae=0;ae<7;ae++){let re=.45+r()*.58,Me=he+r()*2-1,Q=B+r()*4-2;Math.abs(Me)<1.05+re*.78&&Q>-.7&&Q<10.2||a.ball([4808487,6846757,2704412,4612909][ae%4],Me,o+.24,Q,re*.78,re*.69,re)}}for(let N=0;N<460;N++){let te=(N%2?1:-1)*(1.23+r()*1.3),he=r()*24-10;te>0&&he>Xr-2.1&&he<8.8||a.ball(N%5?5466660:9350188,te,o+.08,he,.078,.15+r()*.32,.088,r()*6,r()*.87,r()*1.25)}for(let N=0;N<8;N++){let te=-13-N*6;a.block(12239196,te,o,42,5.9,.01,58);for(let he=0;he<5;he++)a.block(5533737,te-2+he,o+.12,42,.72,.24,58)}for(let N of[-1,1]){for(let[te,he]of N<0?[[0,48]]:[[-12,24],[17,14]])a.block(8938038,1.97*N,.02,te,.065,.075,he),a.block(10844486,1.97*N,.4,te,.065,.072,he);for(let te=-10;te<=10;te++)(N<0||te<=0||te>=5)&&a.block(8411958,1.97*N,.1,te*2,.094,1.02,.094)}for(let N=0;N<5;N++)for(let te of[-1,1])a.block(6371613,te*1.86,1.24,11.2+N*1.25,.12,3.3,.12);for(let N of[-1,1])a.block(8869673,N*1.1,3.03,13.5,2.4,.15,6,0,0,-.32*N);for(let N=0;N<40;N++)a.block(9527597,0,2.64,10.5+N*.15,4.16,.08,.047);a.finish();let l=Kr(s,c),h=new Vi([ye(-1.21,o,-.72),ye(-.89,.23,-.655),ye(-.39,.85,-.59),ye(-.028,1.34,-.49),ye(.035,1.766,-.438)]),u=new kr(h,210,.08,32,!1),f=u.attributes.position,d=[];for(let N=0;N<f.count;N++){let te=Math.floor(N/33)/210,he=N%33*2*We/32,B=te*37+ge(te*14)*.22+.12*ge(he*3+te*67)+.03*ge(he*5),J=Math.pow(.5+.5*je(B*We*2),3),ae=.8+.13*r()+.07*ge(he*4+B),re=ye().fromBufferAttribute(u.attributes.normal,N),Me=ye().fromBufferAttribute(f,N).addScaledVector(re,.009*J+.004*ae);f.setXYZ(N,Me.x,Me.y,Me.z),d.push(...new Ge(10057802).multiplyScalar(ae*(.74+.34*J)).toArray())}u.setAttribute("color",new et(d,3)),u.computeVertexNormals(),_t(s,u,new Mt({vertexColors:!0,roughness:.92}));let m=_t(s,ap(!0,6),cp,.032,1.768,-.447);m.castShadow=!0;let x=ip(i,s,e,h);i.tree={...x,curve:h};let p=[],g=[],v=i.carrier.nuts.slice();for(let N=3;N<9;N++){let te=at(i.carrier.tray);i.makeFruit(te).position.y=-.066,v.push(te)}let y=i.carrier;i.crop=v;let{tray:_,fruitGroup:R,tyre:S,pad:A}=y;A.configure(Sc);let T=at(s);T.add(_,R);let b=e.shadow(s,.32,o+.009);b.scale.set(1.28,1.66,1);let M=e.shadow(s,.105,o+.01);M.scale.set(.57,1.4,1);let L=Pn.cart,F=Pn.x,z=v.map(()=>{let N=e.shadow(_,.104,js+.0013);return N.scale.y=1.28,N}),V=(N,te)=>$i(N.surface.geometry,te)*N.size,G=Sc.map(N=>new ut().setFromEuler(new fn(...N.slice(2),"ZXY"))),W=[],X=[],H=[];function fe(N,te){v.forEach((he,B)=>{if(he.visible=!1,z[B].visible=Number.isFinite(H[B]),!z[B].visible)return;let J=N-H[B],ae=g[B],re=W[B],[Me,,Q]=p[B],[de,Ae,K,ne,P]=Sc[B],Ce=0,_e=Id(J,ae,re),Ie=me(J,0,.55),we=Math.max(0,J-Math.sqrt(2*(ae-re)/Jt)),qe=.13*ge(we*29)*Math.exp(-9*we)*(1-me(we,.22,.47)),Ne=Math.min(1,Math.max(0,J)/Math.sqrt(2*(ae-re)/Jt));he.position.set(Et(Me+Ce,de,Ne),_e.y,Et(Q,Ae,Ne)),he.quaternion.copy(X[B].release).slerp(G[B],Ie),he.rotateX(qe),he.rotateZ(qe*je(B*2)),_e.contact&&(he.position.y+=V(X[B],he.quaternion)+js-$s-re),Bd(he,B,N-ws-vh,F,o,i.tail.position,y.pack,3+i.lot.extra),A.press(B,he.position.y-re);let I=z[B];I.position.x=he.position.x+.024,I.position.z=he.position.z+.012,I.material.opacity=1-me(he.position.y,re,.154)})}let k=_t(s,new Xt(1880,1880),new Wt({uniforms:{tile:{value:i.props.farm},blend:{value:1}},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 v; uniform sampler2D tile; uniform float blend;
     void main(){vec3 c=pow(texture2D(tile,v).rgb,vec3(2.17))*1.42;
       gl_FragColor=vec4(c+vec3(.012,.024,.023),blend);}`}),0,12,0);k.rotation.x=-We/2,k.renderOrder=40,i.orchard=N=>{let te=i.weather.clock.value,he=N===0&&!i.cutting,B=N<0&&!i.cutting,J=i.lot??=Ki(1)[0],ae=Pd(J.extra);H=[];let re=Lh(J,ae);for(let{time:ve,id:pe,fruit:Se}of re){H[pe]=ve;let Ee=x.members[Se];g[pe]=Ee.center.y+x.displacement(J,re,ve)[Ee.family],X[pe]!==x.members[Se]&&(X[pe]=x.members[Se],p[pe]=Ph(Se),W[pe]=js-$s+V(X[pe],G[pe]))}(he||B)&&(N=Math.min(N,-J.offset));let Me=N-ws,Q=Ld((Me-2.61)*Yi/(6.5-2.61)),de=Q/L,Ae=.0037*ge(We*de)*ge(145*de);T.position.set(0,0,Q),b.position.z=Q,M.position.z=Q+.02,T.add(R,_),y.trough.scale.set(J.extra?1.28:1,1,J.extra?1.55:1),A.resize(J.extra>0),_.position.set(0,0,0);let K=H.reduce((ve,pe)=>{let Se=N-pe-.5;return ve+(Se>0?.011*ge(30*Se)*Math.exp(-10*Se):0)},0);_.rotation.z=K+Ae,S.rotation.set(Q/.127,We/2,0,"XYZ"),i.parkTruck(s,F,o+vi,L-.72),R.position.set(0,0,0),fe(N,te),A.update();let ne=Me-vh-qo,P=Xo(J),lidTime=(ne-P)/2.64,Ce=me(lidTime,.17,1.1);i.packIce(ne>=0?y.pack.sample(ne,3+J.extra):null),i.packLid(lidTime),i.scoop(ne,P),y.chill(ne);
for(const member of x.members)member.surface.material.uniforms.chill.value=0
for(const {id,fruit} of re)x.members[fruit].surface.material.uniforms.chill.value=me(ne-Wo(id,3+J.extra)*di,.49,1.75)
let _e=Math.max(0,N-qr);m.rotation.x=.016*ge(te*2)+.006*ge(te*5)+.042*ge(_e*16)*Math.exp(-3*_e),m.rotation.y=.024*ge(te*.71),l.position.x=.013*ge(te*1.5);let{endpoints:Ie,events:we}=x.update(J,ae,v,N,te);i.loadManifest=we.map(({id:ve,fruit:pe})=>({id:ve,member:x.members[pe]})),i.loadReady=Me>=Ks(J)-.01;let qe=i.pruner;s.add(qe);let Ne=N+J.offset,I=me(Ne,0,J.offset+Js+.02),w=J.start%2?-1:1,$=we.find(ve=>ve.fruit===0),ce=$?N-$.time:0,C=$?me(ce,-1.37,-.5)-me(ce,.24,1.19):0,D=Et(-.44-.16*ge(We*I)+w*.13*je(We*I),-1.24,C);!B&&!he&&N<Js+.77?op(qe,x.members,we,N):qe.visible=!1;let Z=i.cam;i.aperture=N>Js+.3?.006:.008;let ee=Math.max(1,.535/Z.aspect),xe=he?i.focus:B?0:1,Ve=(1.92-.24*xe)*Math.max(1,.45/Z.aspect),le=.038*ge(te*.53)*(B?me(N,-.42,0):1),Le=.018*je(te*.71),j=Ih.clone().add(ye(.035,-.056+.019*xe,-.036));if(Z.position.copy(j).addScaledVector(ye(0.7062868715161813,-0.258,0.6590256862398347).normalize(),Ve).add(ye(le,Le,0)),k.visible=B&&N<-1.35,i.scene.fog.density=B?.018-.013*me(-N,1,2.5):.018,B){let ve=1-me(N,-2.72,0),pe=me(ve,.48,.99);Z.position.add(ye(0,190.5*ve**5,2.16*ve+4.5*ve*ve)),Z.position.x=Et(Z.position.x,j.x,pe),Z.position.z=Et(Z.position.z,j.z+1e-5,pe),j.add(ye(0,-.26*ve,0)),k.material.uniforms.blend.value=me(Z.position.y,29,124)}else if(!he){let ve=me(Ne,0,.89),pe=Ie[ae[0].id].clone();for(let Be=1;Be<ae.length;Be++){let O=ae[Be];pe.lerp(Ie[O.id],me(N,O.time-1.33,O.time-.49))}let Se=.923*ee;pe.y-=.042,j.lerp(pe,ve);let Ee=ye(Se*ge(D),-.309+.065*C+.026*ge(te*1.17),Se*je(D)).add(pe);if(Z.position.lerp(Ee,ve),Z.position.z+=.166*ge(We*ve),N>Js){let Be=N-Js,O=me(Be,0,.49),be=me(Be,.318,.67),ie=v[ae.at(-1).id].position.clone(),ue=ye(0,.062,0),Te=ie.clone().lerp(ue,be);j.lerp(Te,me(Be,0,.15));let Re=ye(-.23,.994,1.08*ee),Ye=ye(.18,1.179+(J.extra?.31:0),(1.046+(J.extra?.23:0))*ee);Z.position.lerp(Re,O).lerp(Ye,be);let rt=me(Be,.91,2.19),lt=ge(We*de),Qe=me(Me,6.19,9.27),Rt=me(Me,8.45,9.34),an=i.tail.getWorldPosition(ye()).add(ye(0,.055+.105*Ce+.046*me(ne,-.55,.45)*(1-Ce),0)),wn=v.slice(0,3+J.extra).map(ln=>ln.position.clone().add(ye(0,0,Q)).lerp(an,Rt));if(ne>0&&J.extra){let ln=Math.floor(ne/di)+1;if(ln<=J.extra/3){let si=me(ne%di,0,.58)*(1-me(ne%di,1.04,2.14));wn.length=0;for(let Hn=0;Hn<v.length;Hn++)Wo(Hn,3+J.extra)===ln&&wn.push(an.clone().lerp(v[Hn].position.clone().add(ye(0,0,Q)),si))}}const wide=me(lidTime,-.32,.11)*(1-me(lidTime,.52,1.14))
if(wide){
 const middle=i.truck.localToWorld(ye(i.tail.position.x*.48,.167,(i.tail.position.z-.49)*.5))
 middle.lerp(y.lid.getWorldPosition(ye()),.35)
 for(const point of wn)point.lerp(middle,wide)
}
let Vt=Z.position.clone(),ni=-.39*lt+.665*Qe+.026*ge(te*.85)-.38*Qe*(1-Ce),Nn=.44+.22*lt+.12*ge(We*Qe)+.669*Qe-.359*Ce,Ot=Yo(i,wn,ni,Nn-.17*wide,.454+.061*lt+.32*Qe+.05*Ce+.44*wide),cn=Z.position.clone();Z.position.copy(Vt).lerp(cn,rt),j.lerp(Ot,rt),i.loadYaw=ni;let ii=Math.max(0,Be-.5);Z.position.y+=.005*ge(ii*53)*Math.exp(-14*ii)}}Z.lookAt(j),i.distance=Z.position.distanceTo(j),B&&(i.aperture*=me(N,-2.2,-.2))}}function hp(i,e,{box:t,mat:n,rod:s,tor:r,shadow:o,wood:a,steel:c},l,h,u,f){let m=at(e,u+1.82,0,f-.32),x=[0,1,2].map(()=>at(m)),[p,g,v]=x,y=n(11635806,.67,.38),_=n(15195332,0,.48),R=n(2173737,.28,.61),S=n(2368549,0,.9),A=n(8432790,0,.77),T=n(12552536,0,.83),b=new Nt({color:16773068}),M=new Nt({color:15400959}),L=o(m,.142,5e-4),F=n(12241861,.32,.19);t(p,1.46,.014,.74,.005,F,0,-.007,-.16),t(p,1.46,.023,.015,.004,c,0,-.014,.208),t(p,1.48,1,.025,.01,c,0,.14,-.53),t(p,1.46,.013,.73,.005,F,0,.361,-.17);for(let X=-16;X<=16;X++)t(p,.003,.64,.007,.001,F,X*.039,.08,-.515);for(let X=0;X<5;X++)t(p,.245,.007,.012,.003,R,0,.239+.013*X,-.495);for(let X of[-1,1]){t(p,.029,.96,.74,.01,c,X*.426,.12,-.175),t(p,.017,.349,.026,.005,M,X*.403,.172,-.185),s(p,[X*.211,0,-.314],[X*.211,.204,-.314],.053,_,.051),s(p,[X*.211,.204,-.314],[X*.211,.242,-.314],.051,_,.024),s(p,[X*.211,.242,-.314],[X*.211,.269,-.314],.024,y);for(let H=0;H<3;H++)s(p,[X*.23,H*.097,-.08],[X*.23,H*.097+.096,-.08],.055,c)}t(p,.72,.009,.014,.003,M,0,.34,-.425);let z=new vs(13302527,.32,.87);z.position.set(.1,.325,-.17),p.add(z);let V=Yt(372);for(let X of[g,v]){let H=jt(X);H.block(16049087,0,1.1,-6,13,5,.08);for(let fe=-22;fe<23;fe++){let k=.51+V()**3*2.1;H.block([9282715,14208694,12433059][(fe+24)%3],.285*fe,k/2,-5.6,.28,k,.21)}for(let fe=-12;fe<=12;fe++)H.block(11307352,fe*.26,1,-1.45,.019,2.06,.031),H.block(15654080,fe*.26+.009,1,-1.428,.004,2,.01),fe%3===0&&H.block(13676672,fe*.26,1,-1.36,.057,2,.069);for(let fe=0;fe<6;fe++)H.block(6969407,0,.04+.44*fe,-1.45,6,.013,.02);H.finish(),Kr(X,[[-.76,-.7,-2.42,2.28,.91,1],[.71,-.58,-2.5,2.11,1,3],[.11,-.7,-3.1,2.6,1.1,1]])}for(let X=-6;X<=6;X++)t(v,.125,.024,2.42,.001,a,X*.126,-.012,-.503);t(v,.58,.006,1.68,.003,A,.393,.003,-.52),s(v,[.103,.062,-.238],[.683,.062,-.238],.056,A);for(let X of[.015,.023,.031,.039,.047,.054])r(v,X,.0013,n(5272933),.102,.062,-.238).rotation.y=We/2;for(let X=0;X<2;X++)t(v,.185,.071,.109,.008,T,-.202,.0355+.071*X,-.065).rotation.y=.08-.17*X;for(let X=0;X<11;X++)t(v,.016,1.85,.06,.002,a,-.39-X*.024,.925,-.77);for(let X=-2;X<=2;X++)for(let H=-3;H<=1;H++)t(g,.378,.033,.378,.002,S,.38*X,-.0165,H*.38);let G=at(g,.338,0,-.515);G.rotation.y=.34,t(G,.32,.084,1.24,.029,R,0,.377,0),t(G,.175,.075,1.13,.008,c,0,.299,0);for(let X of[-1,1])t(G,.081,.238,.079,.009,R,0,.152,.419*X),t(G,.371,.046,.094,.01,c,0,.023,.419*X);for(let X=0;X<3;X++){let H=at(g,-.225-X*.094,.069,-.073-X*.275);H.rotation.y=.95,s(H,[-.127,0,0],[.127,0,0],.015,c);for(let fe of[-1,1]){let k=new ht(new qt(.079,.079,.081,6),S);k.rotation.z=We/2,k.position.x=fe*.114,H.add(k),s(H,[fe*.153,0,0],[fe*.156,0,0],.032,R)}}for(let X of x)X.traverse(H=>{H.isMesh&&(H.receiveShadow=!0)});m.visible=!1;let W=(X,H,fe,k)=>{let N=me(X,.55,2.81),he=.133*(me(X,0,.68)-me(X,2.52,3.49)),B=1.82*N,J=f-.32*N;if(l.position.set(u+B,he,J),h.position.set(u+B,he+k-.0129,J),m.position.z=f-.32-.96*(1-me(X,2.38,3.26)),m.visible=X>.55,x.forEach((K,ne)=>K.visible=ne===i.destination),!X)return;i.roots.arrival.root.visible=N<.76,fe.material.opacity=1-me(he,0,.045),L.material.opacity=N*(1-me(he,0,.126));let ae=ge(.67*H),re=me(X,0,1.1),Me=ye(l.position.x,he+Et(.086,.061,re),J),Q=Et(.776,.735,re)*Math.max(1,.54/i.cam.aspect),de=.158-.071*re,Ae=.009*ae+.158*ge(We*N);i.cam.position.copy(Me).add(ye(Q*ge(Ae)*je(de),Q*ge(de),Q*je(Ae)*je(de))),i.cam.lookAt(Me),i.distance=Q-.052,i.aperture=.009};return W.landing=m,W.reset=()=>{m.visible=!1,i.roots.arrival.root.visible=!0},W}var Ec=Math.sqrt(88.72059/73.8249),Dh=ye(.129,.086,-.016),up=new ut().setFromRotationMatrix(new nt().makeBasis(ye(0,0,-1),ye(1,0,0),ye(0,-1,0))),ty=[[[53,60,-26.3],[-.53,-.27,.12],[-.32,.26,1],-.16,.59,1.015,3.84,4.19],[[57,42,-30.7],[-.47,-.23,.21],[-.28,.36,1.05],-.1,.55,1.04,3.78,4.12],[[75,33,-24],[.17,1.12,1.8],[.54,1.98,2.9],-.06,.28,.94,3.65,4.29],[[85,26,-10],[.32,1.28,1.94],[.69,2.1,2.96],-.04,.23,.85,3.58,4.32]];function ny(i){let e=i.geometry.attributes.position,t=ye();for(let n=0;n<e.count;n++){t.fromBufferAttribute(e,n);let s=t.y+.363*t.x;if(s<.074)continue;let r=s>.082,o=r?1.92:1.3;t.x=.055+(t.x-.055)*o,t.y+=r?.39:.072,t.z=.01+(t.z-.01)*o-(r?.126:.02),e.setXYZ(n,t.x,t.y,t.z)}e.needsUpdate=!0,i.geometry.computeVertexNormals()}function iy(i,e){ny(i);let t=i.skeleton.bones,n=t.map(c=>({p:c.position.clone().sub(t[0].position).applyQuaternion(up),q:up.clone().multiply(c.quaternion)})),s=n.slice(1).map(({p:c},l)=>c.clone().sub(n[l].p)),r=s.map(c=>c.length());s.forEach(c=>c.normalize());function o(c,l){l.normalize();let h=t[c];h.quaternion.setFromUnitVectors(s[c],l).multiply(n[c].q),t[c+1].position.copy(h.position).addScaledVector(l,r[c])}function a(c){t[c].quaternion.copy(t[c-1].quaternion)}return(c,l)=>{t[0].position.copy(Dh),t[0].quaternion.copy(n[0].q);for(let[u,[f,d,m,x,p,g,v,y]]of ty.entries()){let _=6+u*5,R=me(c,p,g)-me(c,v,y),S=(1-R)*ge(c*3.6+l+u*.7),A=u<2?0:.065*R*ge((c-1.1)*3.3+u*.48+l),T=t[_].position.set(...f).multiplyScalar(.001);T.z-=(1-R)*(u<2?.006:.002),T.y+=.002*S;let b=t[_-1];b.position.copy(Dh).lerp(T,.35),b.quaternion.setFromUnitVectors(s[_-1],T.clone().sub(Dh).normalize()).multiply(n[_-1].q);for(let M=0;M<3;M++){let L=Et(d[M],m[M],R)+.035*S+A;o(_+M,ye(-je(L),x+.06*S+(u===1?-.12:0)*(1-R)+A*.5,ge(L)))}a(_+3)}let h=1-me(c,.58,1)+me(c,3.76,4.15);if(t[1].position.set(.078,.076,.00588),o(1,ye(-26+6*h,-15+5*h,20+12*h)),o(2,ye(-28+5*h,-12+6*h,9+14*h)),o(3,ye(-14,-6,-3+6*h)),a(4),e){let u=t[3].position.clone().sub(t[4].position).normalize();e.quaternion.setFromUnitVectors(ye(1,0,0),u),e.position.copy(t[4].position).add(ye(.006,.001,.0114).applyQuaternion(e.quaternion))}}}function sy(i,e,t){let n=me(i,1.11,1.99)-me(i,2.9,3.75),s=1-me(i,0,.93)+me(i,3.99,4.6),r=4*n*(1-n),o=n*(.418+.007*e),a=Math.max(0,1-((i-3.763)/.013)**2);return{x:(.173+.014*e)*n-.036*r,y:o+82e-5*a,z:.06*n+.015*r,twist:.18*n+.045*r*(e-1),roll:.026*r+.71*(me(i,2,2.4)-me(i,2.58,2.88)),reach:s*(.32*Math.max(1,t)+.03),hover:.065*s+.012*4*s*(1-s),yaw:s*(.24+.025*e),pitch:.145*s}}function fp(i,e,{mat:t,group:n,add:s,texture:r}){let o=n(e),a=n(o),c=t(12617578,0,.55);c.map=r("skin"),c.bumpMap=c.map,c.bumpScale=125e-6;let l=s(a,new dn(.006,28,14),t(15313561,0,.39));l.scale.set(1.06,.9,.22);let h=i.props.right;a.add(h);let u;return h.traverse(f=>{f.isSkinnedMesh&&(f.material=c,f.frustumCulled=!1,u=iy(f,l))}),(f,d,m,x)=>{let p=sy(f,d,i.cam.aspect);u(f,d),o.position.set(p.x,p.y,p.z),o.rotation.set(0,p.twist,p.roll,"YXZ"),a.position.set(p.reach,p.hover,p.reach*.12),a.rotation.set(0,p.yaw,p.pitch),m.position.copy(e.position).add(o.position),m.quaternion.copy(o.quaternion),x.material.opacity=1-me(p.y,0,.046)}}var{PI:on,sin:Qt,cos:ji,sqrt:Ko}=Math,pn=(...i)=>new U(...i),Mi=(i,e,t)=>i+(e-i)*t,Xe=(i,e,t)=>{let n=Math.max(0,Math.min(1,(i-e)/(t-e)));return n*n*n*(10+n*(-15+6*n))},ry=i=>16*i*i*(1-i)*(1-i),Cc=10.32,jr=Cc+2.8,jo=jr+4.6,Rc=jo+6.04,Uh=3*Rc,Jo=Uh+2.1;function Fh(i){let e=Math.max(0,Math.min(i,Jo)),t=Math.min(2,Math.floor(e/Rc)),n=e-t*Rc,s=n-Cc,r=n-jo,o=e-Uh,a=Xe(s,.92,2.09)*(1-Xe(n,jr+2.08,jr+2.81)),c=Xe(r,2.07,4.42),l=(t+c)/3,h=Xe(n,4.93,7.34)-.1*Xe(s,.86,2.09)-.9*Xe(r,1.78,4.34),u=e>=Jo?"sealed":o>0?"seal":o===0?"full":r>=0?"strain":n>=jr?"taste":s>=0?"sample":n>=4.15?"collect":"open";return{n:t,a:n,b:s,u:r,e:o,phase:u,inCup:a,jarFill:l,inPitcher:h}}function pp(i,e,t){return Math.min(t?Jo:Uh,i+Math.max(0,e))}function oy(i,e){let t=e<0,n=t?.104*(Xe(i,0,.39)-Xe(i,2.5,2.79)):.308*(Xe(e,.1,.84)-Xe(e,5.18,6.01)),s=t?Xe(i,.39,.86)-Xe(i,2.09,2.5):Xe(e,1.1,1.78)-Xe(e,4.34,5.02),r=on*(1-Xe(e,.84,1.34)+Xe(e,4.7,5.18)),o=s*(.71+.32*(t?Xe(i,.86,2.09):Xe(e,1.78,4.34)));return{tilt:s,height:n,yaw:r,angle:o}}var Nh=[[3,14],[4.5,16],[12,17.2],[32,19],[52,20.6],[62.5,21.8],[65.4,22.2],[66.5,23.2]];function dp(i){let e=Math.max(3,Math.min(i*1e3,66.5));for(let t=1;t<Nh.length;t++){let[n,s]=Nh[t-1],[r,o]=Nh[t];if(e<=r)return .001*Ec*Mi(s,o,(e-n)/(r-n))}}function ay(){let i=new qt(1,1,1,48,14),e=i.attributes.position,t=e.clone();function n(s,r){let o=-Math.tan(r),a=.0033+.052*s;for(let c=0;c<e.count;c++){let l=t.getX(c),h=t.getZ(c),u=t.getY(c)+.5,f=a;for(let m=0;m<4;m++)f=qi.clamp(a+l*o*(dp(f)-65e-5),.0033,.064);f=Mi(.0033,f,u);let d=dp(f)-65e-5;e.setXYZ(c,l*d,f,h*d)}return e.needsUpdate=!0,i.computeVertexNormals(),a}return{geo:i,set:n}}function cy(i,e,t=Math.random){let n=t(),s=i%3,r=(e?-.16:-.333)+s*(e?.045:.078)+(t()-.5)*.012,o=(e?.19:.233)+n*(e?.049:.042),a=(e?.71:.89)+t()*.26,c=pn(t()-.5,t()-.5,t()-.5).normalize(),l=(8+t()*6)*(t()<.5?1:-1),h=new ut().setFromEuler(new fn(e?on/2:t()<.47?on:0,t()*6.28,0,"YXZ")),u=(e?.21:.26)+.075*t();return(f,d)=>{if(d<=0)return;let m=f.position,x=f.quaternion,p=M=>Math.max(...f.children.filter(L=>L.visible).map(L=>$i(L.geometry,M,-L.position.y))),g=(a+Ko(a*a+2*Jt*(m.y-p(h))))/Jt,v=Jt*g-a,y=Math.max(0,d-g),_=v*u,R=y;R>2*_/Jt&&(R-=2*_/Jt,_*=u);let S=Math.max(0,R*(_-.5*Jt*R)),A=.07,T=(Math.min(d,g)+A*(1-Math.exp(-y/A)))/(g+A);m.x=Mi(m.x,r,T),m.z=Mi(m.z,o,T),x.premultiply(new ut().setFromAxisAngle(c,l*(Math.min(d,g)+.08*(1-Math.exp(-y/.08))))),x.slerp(h,Xe(d,g-.068,g+.168)),y>0&&x.multiply(new ut().setFromAxisAngle(c,.21*Qt(y*36)*Math.exp(-12*y)));let b=p(x);m.y=d<g?Math.max(b,m.y+d*(a-.5*Jt*d)):b+S}}function mp(i,e){let{group:t,add:n,mat:s,box:r,rod:o,tor:a,shadow:c,wood:l,steel:h,coir:u,setup:f}=e,d=f("bench",.72,.29,.14);function m(j,ve,pe){let Se=i.props[j];Se.traverse(Ee=>{Ee.isMesh&&pe(Ee)}),ve.add(Se)}let x=i.foldingTable,p=t(i.roots.unfold.root,0,kn,0),g=new Mt({color:12576226,metalness:.45,roughness:.07,transparent:!0,opacity:.7,depthWrite:!1}),v=new Mt({color:10931921,metalness:.62,roughness:.075,transparent:!0,opacity:.39,depthWrite:!0});v.onBeforeCompile=j=>{j.fragmentShader=j.fragmentShader.replace("#include <opaque_fragment>",`
   float rim=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
   float strip=exp(-pow(abs(normal.x-.55)*21.,2.))+.68*exp(-pow(abs(normal.x+.66)*18.,2.));
   outgoingLight+=vec3(1.,.96,.8)*(strip*.96+rim*rim*.83);
   diffuseColor.a=clamp(.19+rim*.9+.39*strip,0.,1.);
   #include <opaque_fragment>`)};let y=1.39,_=1.39,R=.267,S=.055,A=.1675*_,T=t(d,R,0,S),b=t(T),M=t(d);b.scale.set(y,_,y),m("ball_jar",b,j=>{if(/knurl|lid/.test(j.name)){let ve=j.clone();ve.material=h,ve.position.y-=.1546,M.add(ve),j.visible=!1}else j.name==="coco_water"?j.visible=!1:(j.material=v,j.renderOrder=4)}),M.scale.set(y,1,y);let L=document.createElement("canvas");L.width=768,L.height=512;let F=L.getContext("2d");F.textAlign="center";for(let j=0;j<2;j++)F.fillStyle=j?"#ffffebed":"#102616ed",F.font="italic 285px serif",F.fillText("Ball",380,305-8*j),F.font="500 36px sans-serif",F.fillText("W I D E   M O U T H",380,414-6*j);let z=new fi(L);z.colorSpace=It;let V=n(T,new qt(.06615,.06615,.094,48,1,!0,-.97,1.94),new Nt({map:z,transparent:!0,depthWrite:!1}),0,.11,0);V.renderOrder=5,V.material.polygonOffset=!0,V.material.polygonOffsetFactor=-1,V.material.polygonOffsetUnits=-3;let G=Ko(.001892705892/(.18*32*Qt(on/32))),W=n(T,new qt(G,G,1,64),new Mt({color:14411977,transparent:!0,opacity:.66,metalness:.15,roughness:.18,depthWrite:!1})),X=a(T,G,.00135,g);X.rotation.x=on/2;let H=new Bn(new dn(86e-5,7,5),g,62);T.add(H),H.frustumCulled=!1,H.renderOrder=3;let fe=new Bn(new dn(.0011,7,5),v,180),k=new yt;for(let j=0;j<180;j++){let ve=j*2.399;k.position.set(.0654*ji(ve),.033+.134*(j*.3271%1),.0654*Qt(ve)),k.scale.setScalar(.39+1.15*Qt(j*2.17)**8),k.updateMatrix(),fe.setMatrixAt(j,k.matrix)}fe.renderOrder=6,T.add(fe);let N=(j,ve,pe)=>{let Se=c(d,pe,4e-4);return Se.position.set(j,4e-4,ve),Se},te=N(R+.012,S,.136),he=t(d);for(let j=0;j<2;j++)a(he,.066,.002,h,0,j*.003+.002,0).rotation.x=on/2;for(let j of[-1,1])o(he,[.064,.003,.009*j],[.201,.017,.009*j],.0021,h);n(he,new gs(.009,.0021,8,24,on),h,.201,.017,0).rotation.set(on/2,0,-on/2),o(he,[-.077,.002,0],[-.063,.002,0],.002,h);let B=[];for(let j=-26;j<=26;j++){let ve=j*.00243,pe=Ko(.064**2-ve*ve);for(let Se=0;Se<26;Se++)for(let Ee=0;Ee<2;Ee++)for(let Be=Se;Be<=Se+1;Be++){let O=pe*(Be/13-1),be=.003-.026*(1-(ve*ve+O*O)/.064**2);B.push(Ee?ve:O,be,Ee?O:ve)}}let J=new vt;J.setAttribute("position",new et(B,3)),he.add(new zr(J,new Hs({color:10920083,transparent:!0,opacity:.74})));let ae=t(d),re=t(d,-.012,0,.191);m("pitcher",ae,j=>j.material=h),m("tasting_cup",re,j=>j.material=h),i.props.tasting_cup.scale.set(Ec,1,Ec);let Me=ay(),Q=n(re,Me.geo,g);Q.frustumCulled=!1;let de=n(ae,new qt(.038,.038,1,44),g),Ae=Array.from({length:de.geometry.attributes.position.count},(j,ve)=>de.geometry.attributes.position.getY(ve)>0);de.frustumCulled=!1;let K=N(.099,S,.104),ne=N(-.012,.191,.047),P=t(d);m("furador_de_coco",P,j=>j.material=h);let Ce=s(14138505,0,.59),_e=N(.104,.225,.102);_e.rotation.order="YXZ",_e.rotation.y=-.48,_e.scale.y=.16;let Ie=[0,1,2].map(()=>{let j=i.makeFruit(d,!1),ve=t(d);for(let Se of["rosette","underside"])n(ve,i.art[Se],Se==="rosette"?i.bracts:u);let pe=t(d);return n(pe,new qt(.0093,.0074,.046,24),Ce,0,.023,0),{g:j,cap:ve,plug:pe,capShade:N(0,0,.047),plugShade:N(0,0,.034),shadow:N(0,0,.119)}});for(let j of[!0,!1]){let ve=[0,1,2];for(let pe of Ie){let Se=ve.splice(Math.floor(Math.random()*ve.length),1)[0];pe[j?"flick":"pop"]=cy(Se,j)}}let we=pn(.079,0,.057),qe=new ut;function Ne(j,ve,pe){let Se=i.tracks[ve],Ee=qi.clamp(pe-44,0,Se.length-1),Be=Math.floor(Ee),O=Se[Be],be=Se[Be+1]||O;j.position.set(...O.slice(0,3)).lerp(pn(...be.slice(0,3)),Ee-Be).add(we),j.quaternion.fromArray(O,3).slerp(qe.fromArray(be,3),Ee-Be)}function I(j){return j<.85?44:j<4.85?44+116*(j-.85)/4:j<7.34?160+54*(j-4.85)/2.49:Math.min(236,214+(j-7.34)*27)}let w=i.roots.taste.root;d.add(w),w.position.copy(re.position);function $(){let pe=new vt,Se=new Dt(new Float32Array(385*3),3);Se.setUsage(Ys),pe.setAttribute("position",Se);let Ee=[];for(let be=0;be<34;be++)for(let ie=0;ie<11;ie++){let ue=be*11+ie,Te=be*11+(ie+1)%11;Ee.push(ue,Te,ue+11,Te,Te+11,ue+11)}pe.setIndex(Ee);let Be=n(d,pe,ce);Be.renderOrder=2,Be.frustumCulled=!1;let O=n(d,new dn(1,12,9),ce);return O.renderOrder=2,(be,ie,ue,Te,Re,Ye)=>{if(Be.visible=O.visible=!1,Re<ue||Re>=Te)return;let rt=.19,lt=be.y-ie.y,Qe=(Ko(rt*rt+2*Jt*Math.max(1e-4,lt))-rt)/Jt,Rt=(ie.x-be.x)/Qe,Lt=(ie.z-be.z)/Qe,an=Math.hypot(Rt,Lt,rt),wn=Math.min(Re-ue,Qe),Vt=Math.max(0,Re-Te+Qe),ni=Ot=>pn(be.x+Rt*Ot,be.y-rt*Ot-.5*Jt*Ot*Ot,be.z+Lt*Ot),Nn=pn(-Lt,0,Rt);if(Nn.lengthSq()<1e-8&&Nn.set(1,0,0),Nn.normalize(),Be.visible=wn>Vt+1e-4,!!Be.visible){for(let Ot=0;Ot<=34;Ot++){let cn=Mi(Vt,wn,Ot/34),ii=ni(cn),ln=Math.hypot(Rt,Lt,rt+Jt*cn),si=pn(Rt,-rt-Jt*cn,Lt).normalize().cross(Nn),Hn=Re-cn,ro=(.16+.84*Xe(Hn,ue,ue+.122))*(1-.92*Xe(Hn,Te-Qe-.24,Te-Qe)),gi=Ye*Ko(an/ln)*ro*(1+.043*Qt(93*cn-22*Re)+.018*Qt(177*cn-32*Re));for(let Ei=0;Ei<11;Ei++){let E=2*on*Ei/11,q=gi*ji(E),se=gi*Qt(E);Se.setXYZ(Ot*11+Ei,ii.x+Nn.x*q+si.x*se,ii.y+si.y*se,ii.z+Nn.z*q+si.z*se)}}if(Se.needsUpdate=!0,pe.computeVertexNormals(),Vt>0){O.visible=!0,O.position.copy(ni(Vt));let Ot=.00112*Qt(on*Vt/Qe)**.39;O.scale.set(Ot,Ot*1.6,Ot)}}}}let ce=s(11790824,.29,.073);ce.transparent=!0,ce.opacity=.82,ce.depthWrite=!1,ce.side=wt,ce.onBeforeCompile=j=>{j.fragmentShader=j.fragmentShader.replace("#include <opaque_fragment>",`
    float edge=pow(1.-abs(dot(normal,normalize(vViewPosition))),1.6);
    float glint=exp(-pow(abs(normal.x+.34)*7.5,2.))+.58*exp(-pow(abs(normal.x-.74)*10.,2.));
    outgoingLight=outgoingLight*.38+vec3(.85,.94,1.)*(.57*edge+.8*glint);
    diffuseColor.a=.48+.35*edge+.14*glint;
    #include <opaque_fragment>`)};let C=$(),D=$(),Z=[0,1].map(()=>{let j=a(T,1,.011,g);return j.rotation.x=on/2,j.renderOrder=3,j}),ee=new Bn(new dn(.00115,7,6),g,12);ee.frustumCulled=!1,ee.renderOrder=3,T.add(ee);function xe(j,ve,pe,Se,Ee,Be){let O=Se*Math.max(1,.54/i.cam.aspect);i.cam.position.set(j+.011*Qt(Be*.61),ve+O*Qt(Ee)+.004*ji(Be*.95),pe+O*ji(Ee)),i.cam.lookAt(j,ve,pe),i.distance=O,i.aperture=.014}let Ve=[];P.traverse(j=>{j.isMesh&&Ve.push(j)});function le(j){Ne(P,"opener",j);let ve=1-Xe(j,46,53)+Xe(j,121,135);if(P.position.x+=.071*ve,P.position.z+=.018*ve,ve>.97){let pe=0;for(let Se of Ve){let Ee=P.quaternion.clone().multiply(Se.quaternion);pe=Math.max(pe,$i(Se.geometry,Ee)-Se.position.clone().applyQuaternion(P.quaternion).y)}P.position.y=pe+Math.max(0,P.position.y-.0056)}_e.material.opacity=1-Xe(P.position.y,0,.054)}i.stageService=(j,ve=0,pe=0)=>{p.position.y=kn+ve;let Se=[[T,te,R,S,6.65,.324,.083,.119],[ae,K,.087,S,7.19,.034,.07,.078],[re,ne,-.012,.191,7.73,-.306,.017,-.083],[P,_e,.068,.207,8.27,-.328,.038,.051]];for(let[Ee,Be,O,be,ie,ue,Te,Re]of Se){let Ye=j-ie,rt=Xe(Ye,.33,.93),lt=Xe(Ye,0,.485),Qe=Xe(Ye,.86,1.16),Rt=1-Qe;if(Ee.parent!==p&&p.add(Ee,Be),Ee.visible=j>=0,Be.visible=Rt<1,Ee===P)le(44);else if(Ee.position.set(O,0,be),Ee.rotation.set(0,Ee===ae?on:0,0),Ee===ae&&(de.visible=!1),Ee===re&&(Q.visible=!1),Ee===T){W.visible=X.visible=H.visible=ee.visible=!1;for(let Vt of Z)Vt.visible=!1}let Lt=i.gear.gear.position,an=Ee.position;an.x+=(Lt.x+ue-an.x)*(1-rt),an.z+=(Lt.z+Re-an.z)*(1-rt)+.085*Qt(on*rt);let wn=Lt.y+Te-kn;an.y=wn+(.31-wn)*lt+(an.y-.31)*Qe+pe,(Ee===T||Ee===ae)&&Ee.rotateX(-on/2*(1-Xe(Ye,.18,.49))),Be.material.opacity=(1-Xe(Rt,0,.29))*(1-.95*Xe(pe,0,.124))}};let Le=hp(i,d,e,T,M,R,S);i.serviceProps={jar:T,pitcher:ae,cup:re,lid:M,sieve:he,nuts:Ie,tool:P,top:x,landing:Le.landing},i.bench=(j,ve=0)=>{if(x.parent!==d&&(d.add(x),x.position.set(0,-.0185,0),x.visible=!0,i.openTable()),p.children.length>0){d.add(...p.children.slice());for(let Fe of[T,ae,re,P,te,K,ne,_e])Fe.visible=!0;T.position.set(R,0,S),re.position.set(-.012,0,.191),te.material.opacity=ne.material.opacity=1}let{n:pe,a:Se,b:Ee,u:Be,e:O,jarFill:be,inCup:ie,inPitcher:ue}=Fh(j);T.position.set(R,0,S),te.material.opacity=1;let Te=j+ve,Re=-.133,Ye,rt=I(Se);le(rt);for(let[Fe,Ue]of Ie.entries()){let{g:He,cap:it,plug:xt,capShade:hn,plugShade:mt,shadow:Ke}=Ue,un=i.rideCargo?.find(xn=>xn.id===wc[Fe])?.member??i.tree.members[Fe];if(Ue.identity!==un.n){Ue.identity=un.n,Ue.stem&&Ue.stem.removeFromParent(),Ue.stem=n(it,un.stub.geometry,un.stub.material,0,.004,0),Ue.stem.visible=!$r(un.n),it.children[0].material=un.calyx.material,it.children[0].rotation.y=un.calyx.rotation.y;let xn=He.children[0];if(!xn.userData.unique){let Rn=xn.material;xn.material=Rn.clone(),xn.material.onBeforeCompile=Rn.onBeforeCompile,xn.userData.unique=!0}let en=un.surface.material.uniforms.tone.value;xn.material.color.setRGB(.8+.72*en.r,.81+.61*en.g,.74+7.1*en.b)}let dt=j-Fe*Rc,Bt=I(dt),Gn=dt<8.91?Xe(dt,0,.85):0,mn=dt>=8.91,Cs=dt-8.91;if(Mc(He,Fe,mn?Cs:2,i.art.fruit,mn),Gn>0){let xn=He.position.clone(),en=He.quaternion.clone();if(Ne(He,"fruit",Bt),He.position.lerp(xn,1-Gn),He.quaternion.slerp(en,1-Gn),He.position.y+=.133*ry(Gn),He.position.y<.042){let Rn=$i(i.art.fruit,He.quaternion);Gn===1&&Bt<142?He.position.y=Rn:He.position.y=Math.max(Rn,He.position.y)}}pe===Fe&&(Ye=He.localToWorld(pn(0,.133,0)));let bt=pn(0,.048,0).applyQuaternion(He.quaternion).add(He.position);Ke.position.set(bt.x+.018,42e-5,bt.z+.006),He.visible=He.position.y>-.74,Ke.visible=He.visible,Ke.material.opacity=(1-Xe(He.position.y,.031,.136))*Xe(bt.x,-.408,-.312);let gn=Bt>=102;He.userData.closed.visible=!gn,He.userData.bore.visible=He.userData.split.visible=gn,Bt<=54?(it.position.copy(He.localToWorld(pn(0,.133,0))),it.quaternion.copy(He.quaternion)):(Ne(it,"cap",Math.min(59,Bt)),it.position.y+=.008*Xe(Bt,54,58),Ue.pop(it,(Bt-59)/30)),hn.position.set(it.position.x,5e-4,it.position.z),hn.material.opacity=1-Xe(it.position.y,.018,.089),xt.visible=gn,mt.visible=gn,gn&&(Ne(xt,"plug",Math.min(117,Bt)),Ue.flick(xt,(Bt-117)/30),mt.position.set(xt.position.x+.008,4e-4,xt.position.z-.016),mt.material.opacity=1-Xe(xt.position.y,.009,.056))}w.visible=Se>=jr&&Se<jo,re.position.copy(w.position),re.quaternion.identity(),ne.material.opacity=1,w.visible&&i.taste(Se-jr,pe,re,ne),W.visible=X.visible=H.visible=be>0;let lt=.18*be,Qe=be>.01?.006*ue*Qt(5.4*j)*Qt(on*be):0;W.rotation.z=Qe,X.rotation.y=Qe,W.renderOrder=1,W.scale.y=lt,W.position.y=.011+lt*.5,X.position.y=.011+lt;for(let Fe=0;Fe<62;Fe++){let Ue=(Fe*.489+Te*(.29+.12*ji(Fe)))%1;k.position.set(.041*Qt(Fe*8)+.003*ji(Te*3+Fe),.011+Ue*lt,.035*ji(17*Fe)),k.scale.setScalar((.45+.9*Qt(Fe)**2)*Qt(on*Ue)),k.updateMatrix(),H.setMatrixAt(Fe,k.matrix)}H.instanceMatrix.needsUpdate=!0;let Rt=Xe(Be,2.03,2.29)-Xe(Be,4.41,4.92);if(Z.forEach((Fe,Ue)=>{let He=(Be*2.65+Ue*.5)%1;Fe.visible=Rt>0,Fe.position.y=.0117+lt,Fe.scale.setScalar(.006+.036*He)}),ee.visible=Rt>0,ee.visible){for(let Fe=0;Fe<12;Fe++){let Ue=.41+.28*Qt(Fe*39)**2,He=(j+Fe*.317)%(Ue*.42),it=Math.max(0,Ue*He-4.905*He*He);k.position.set(He*.11*Qt(Fe*26),.011+lt+it,He*.11*ji(Fe*26)),k.scale.set(1,1+Ue*1.6,1).multiplyScalar(it>0?Rt:0),k.updateMatrix(),ee.setMatrixAt(Fe,k.matrix)}ee.instanceMatrix.needsUpdate=!0}let Lt=Xe(j,jo,jo+1.11)-Xe(O,-.9,-.02);he.visible=Lt>0,he.position.set(R+.34*(1-Lt),A+.086*(1-Xe(Lt,.65,1)),S),he.rotation.y=-.31*Lt;let an=.83*Xe(O,.83,1.58)+.17*Xe(O,1.55,1.88);M.position.set(R+.29*(1-Xe(O,0,.69)),A-.0129+.012*(1-an)+.083*(1-Xe(O,.5,.83)),S),M.rotation.y=-3*on*an,M.visible=O>=0,T.rotation.y=-.015*Xe(O,1.79,1.89)*(1-Xe(O,1.89,2.1));let wn=Be<0,{tilt:Vt,height:ni,yaw:Nn,angle:Ot}=oy(Ee,Be);ae.rotation.set(0,Nn,-Ot,"YXZ");let cn=pn(.061,.1445,0).applyQuaternion(ae.quaternion),ii=wn?pn(.015,.157,.191):pn(R-.038,A+.12,S);ae.position.set(.087,ni,S).lerp(ii.sub(cn),Vt),K.material.opacity=1-Xe(ae.position.y,0,.085),de.scale.y=Math.max(.001,.11*ue),de.position.y=.005+de.scale.y*.5,de.visible=ue>.001;let ln=de.geometry.attributes.position,si=-Math.tan(ae.rotation.z),Hn=Math.min(.134-.037*si,de.scale.y);for(let Fe=0;Fe<ln.count;Fe++){let Ue=ln.getX(Fe),He=ln.getZ(Fe),it=Math.max(0,Hn+Ue*si+Vt*.0018*Qt(11*j+He*48));ln.setY(Fe,Ae[Fe]?it/de.scale.y-.5:-.5)}ln.needsUpdate=!0,de.geometry.computeVertexNormals();let ro=ie>.001?Me.set(ie,re.rotation.z):.0033;Q.visible=ie>.001,Ee<0?C(Ye,pn(.087,de.scale.y+.005,S),4.85,7.34,Se,.00368):wn?C(ae.position.clone().add(cn),pn(-.012,ro,.191),.86,2.09,Ee,.003):C(ae.position.clone().add(cn),pn(R,A+.002,S),1.78,4.34,Be,.0032),D(pn(R,A-.021,S),pn(R,.011+lt,S),1.9,4.42,Be,.0027);let gi=Xe(Se,0,1.22)-Xe(Se,3.72,4.87),Ei=Xe(Se,8.18,9.02)-Xe(Se,9.87,10.32),E=1-Xe(Se,0,1.21)+Xe(Se,7.51,8.98)-.72*Ei,q=Xe(rt,89,111)-Xe(rt,118,135),se=Xe(Se,8.93,9.42)-Xe(Se,9.55,10.32),oe=[Mi(.008,Re,gi)-.158*Ei-.182*se,Mi(.176,.14,gi)+.032*q-.078*Xe(Se,8.18,9.02),.055+.043*gi,1.13-.62*gi+.5*E+.19*(1-Xe(Se,0,1.21)),.21+.35*gi-.16*q],Y=Xe(Ee,2.1,2.95),Pe=[-.01-.002*Y,.103-.046*Y,.151+.04*Y,.74-.26*Y,.56-.44*Y],ze=Xe(Be,4.4,6.04),Ze=[R-.049*(1-ze),.207-.044*ze-.077*Xe(O,0,2),S,1.25-.32*ze-.154*Xe(O,0,2),.16+.028*ji(Te*.66)],$e=[.008,.176,.055,1.82,.21],tt=oe.map((Fe,Ue)=>{let He=Mi(Fe,Pe[Ue],Xe(Ee,-.48,.27)),it=Mi(He,Ze[Ue],Xe(Be,-.37,.64));return pe===2?it:Mi(it,$e[Ue],Xe(Be,5.06,6.04))});xe(...tt,Te),O>=2.1-1e-6?Le(i.ending||0,Te,te,A):Le.reset()}}var gp={destination:["M3 11l9-8 9 8v10h-7v-7h-4v7H3z","M2 10v4M5 6v12M8 8v8M16 8v8M19 6v12M22 10v4M8 12h8","M12 20Q2 19 2 9Q12 9 12 20Q22 19 22 9Q12 9 12 20ZM8 10L12 3L16 10"],less:["M4 12h16"],more:["M4 12h16M12 4v16"],method:["M12 22C3 20 5 7 8 7Q10 7 12 8Q16 6 18 8Q14 12 19 16Q17 21 15 21ZM12 6Q12 2 16 2Q16 5 12 6Z","M3 5H21V19H3ZM3 10H21M6 15H9"],plan:["M3 19h18M5 15l-1-9 5 5 3-8 3 8 5-5-1 9z","M12 21C3 20 4 13 7 9l5-6 5 6c4 5 3 11-5 12ZM9 16q1 2 3 2"],time:["M2 17h20M5 20h14M6 14a6 6 0 0112 0M2 11h1M5 5l2 2M12 2v3M19 5l-2 2M21 11h1","M17 12a5 5 0 11-10 0 5 5 0 0110 0M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1 1M18 18l1 1M5 19l1-1M18 6l1-1","M21 14A9 9 0 1110 3a8 8 0 0011 11Z"],yes:["M4 12h16M12 4v16"],no:["M12 21C3 20 4 13 7 9l5-6 5 6c4 5 3 11-5 12ZM9 16q1 2 3 2"]};function xp(i,e,t){let[n,s]=i.split(" \xB7 ");return e==="zone"?`<span class="legend">${n}</span><i class="glint"></i>`:`<span class="fob"><svg viewBox="0 0 24 24"><path d="${gp[e][t]||gp[e][0]}"/></svg></span><span class="legend">${n}${s?"<b>"+s+"</b>":""}</span><i class="glint"></i>`}function _p(i,e){let t=0,n=0,s=0,r=0,o=[],a=0,c=0,l=matchMedia("(prefers-reduced-motion: reduce)"),h=l.matches;l.addEventListener("change",()=>{h=l.matches,t=n=s=r=0,u()});function u(){o=[...i.querySelectorAll("button.tag")].map((m,x)=>({b:m,j:x,side:Math.sign(parseFloat(m.style.left)-50),depth:1+.19*(x%3)})),!c&&o.length&&(c=1,requestAnimationFrame(f))}function f(m){if(!o.length||!e.isConnected){c=0;return}if(m-a<30&&!h){requestAnimationFrame(f);return}a=m;let x=e.clientWidth,p=h?.35:m*.001;s+=(t-s)*.12,r+=(n-r)*.12;for(let{b:g,j:v,side:y,depth:_}of o){let R=g.matches(":hover,:focus-visible"),S=g.matches(":active"),A=Math.cos(p*1.18+2*v),T=Math.sin(p*1.25+v*2),b=(A*.003+s*.005)*x*_,M=(T*.009+r*.003)*x*_,L=R?0:-y*14+s*7+A*2,F=R?0:6-r*6+T*3,z=S?-9:R?22:4+7*_;g.style.transform=`translate(-50%,-50%) perspective(${x*1.7}px) translate3d(${b}px,${M}px,${z}px) rotateY(${L}deg) rotateX(${F}deg) rotateZ(${-y*2+A*.65}deg)`,g.style.setProperty("--spark",47+37*A+s*13+"%")}h?c=0:requestAnimationFrame(f)}new MutationObserver(u).observe(i,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["aria-pressed"]}),new ResizeObserver(u).observe(e),document.fonts.ready.then(u);function d(m){let x=e.getBoundingClientRect();t=((m.clientX-x.left)/x.width-.5)*2,n=((m.clientY-x.top)/x.height-.5)*2}e.addEventListener("pointermove",d),e.addEventListener("pointerdown",d),e.addEventListener("pointerleave",()=>t=n=0)}async function yp(){let i=new URL("assets/rapier.mjs",document.baseURI),{default:e}=await import(i.href);return await e.init(),e}var Oh=ye(0,1,0);function ly(i,e=ye(1,1,1),t=ye()){let n=i.attributes.position,s=new Float32Array(n.count*3);for(let r=0;r<n.count;r++)s[3*r]=n.getX(r)*e.x+t.x,s[3*r+1]=n.getY(r)*e.y+t.y,s[3*r+2]=n.getZ(r)*e.z+t.z;return s}function vp(i,e){let t=new i.World({x:0,y:-9.81,z:0}),n=i.ColliderDesc,s=i.RigidBodyDesc;t.lengthUnit=.13,t.timestep=1/120,t.numSolverIterations=7,t.maxCcdSubsteps=5;let{tray:r,trough:o,nuts:a}=e.carrier,{curve:c,groups:l,members:h}=e.tree,u=e.serviceProps,f=[],d={},m=(k,N,te)=>n.convexHull(ly(k,N,te));function x(k,N,te,he=.54,B=.08){return d[k]=(d[k]||0)+1,t.createCollider(te.setFriction(he).setRestitution(B),N)}function p(k,N,te=null){let he=t.createRigidBody(s.kinematicPositionBased().setCcdEnabled(!0));he.setEnabled(!1);let B={body:he,node:k,mode:N,locate:te,p:ye(),q:new ut,active:!1};return f.push(B),he}function g(k,N,te,he,B){let J=he.clone().sub(te);if(J.length()<1e-4)return;let ae=te.clone().lerp(he,.5);x(k,N,n.capsule(J.length()*.5,B).setTranslation(...ae.toArray()).setRotation(new ut().setFromUnitVectors(Oh,J.normalize())))}let v=p(e.roots.orchard.root,"orchard");for(let k=0;k<16;k++){let N=c.getPointAt(k/16),te=c.getPointAt((k+1)/16);g("trunk",v,N,te,.089),k>10&&g("sheath",v,N,te,.104)}for(let{path,branch:N,segments:te,spikes:he}of l){let re=p(N,"orchard");for(let j=0;j<60;j+=4)g("rachis",j<12?v:re,path[j],path[j+4],.024*(1-(j+2)/60)+.001);for(let Me of he)for(let Q=1;Q<Me.length;Q+=5)g("spike",re,Me[Q-1],Me[Math.min(Q+4,Me.length-1)],Q===1?.0038:.0019);for(let Me of te)for(let Q=1;Q<Me.length;Q+=2)g("branch",re,Me[Q-1],Me[Math.min(Q+1,Me.length-1)],.007)}for(let k of h){let N=p(k.pivot,"orchard"),te=ye(1,1,1).multiplyScalar(k.size);x("husk",N,m(k.surface.geometry,te)),x("calyx",N,m(k.calyx.geometry,k.calyx.scale.clone().multiplyScalar(k.size),k.calyx.position.clone().multiplyScalar(k.size))),g("pedicel",N,ye(0,.067*k.size,0),k.local.clone().multiplyScalar(k.size),.003),x("pedicel",p(k.tie,"orchard"),n.cylinder(k.length*.5,.0035))}let y=p(e.pruner,"orchard");for(let k of e.pruner.children)k.isMesh&&k.geometry.type!=="BufferGeometry"&&x("pruner",y,m(k.geometry.clone().applyQuaternion(k.quaternion),k.scale,k.position));for(let k of o.children.filter(N=>N.isMesh&&N.geometry.isBufferGeometry&&N.geometry.type==="BoxGeometry"))x("basin",p(k,"orchard"),m(k.geometry),.6,.1);x("cushion",p(r,"orchard"),n.cuboid(.16,.04,.185).setTranslation(0,-.022,0),.71,.05);let _=p(u.top,"bench unfold");x("table",_,n.cuboid(.407,.0185,.314),.56,.1);for(let[k,N,te]of[["jar","ball_jar",u.jar],["pitcher","pitcher",u.pitcher],["cup","tasting_cup",u.cup],["opener","furador_de_coco",u.tool]]){let he=p(te,"bench unfold");e.props[N].traverse(B=>{if(!B.isMesh||k==="jar"&&B.name!=="jar_glass")return;let J=k==="jar"?ye(1.39,1.39,1.39):e.props[N].scale;x(k,he,m(B.geometry.clone().applyQuaternion(B.quaternion),J,B.position),.46,.065)})}let R=p(u.lid,"bench");x("lid",R,n.cylinder(.00145,.0564).setTranslation(0,.01435,0));for(let k=0;k<32;k++){let N=k*Math.PI/16;x("lid",R,n.cuboid(.0057,.00645,94e-5).setRotation(new ut().setFromAxisAngle(Oh,N)).setTranslation(.05924*ge(N),.00645,.05924*Math.cos(N)))}x("sieve",p(u.sieve,"bench"),n.cylinder(.002,.068).setTranslation(0,.002,0));for(let{g:k,cap:N,plug:te}of u.nuts)x("husk",p(k,"bench"),m(e.art.fruit)),x("calyx",p(N,"bench"),m(e.art.rosette)),x("plug",p(te,"bench"),n.cylinder(.023,.0094).setTranslation(0,.023,0));let S=p(u.landing,"bench");x("destination",S,n.cuboid(.73,.014,.35).setTranslation(0,-.014,-.14));for(let k of a){let N=p(k,"drive arrival unfold");x("husk",N,m(e.art.fruit,void 0,ye(0,-.066,0))),x("calyx",N,m(e.art.rosette,void 0,ye(0,.067,0)))}let A=k=>f.find(N=>N.node===k).body.collider(0).shape,T=[u.cup,u.pitcher,u.jar].map(k=>({node:k,shell:A(k)})),b=A(u.tool),M=ye(),L=null;function F(k){let N=u.tool;for(let{node:te,shell:he}of T){if(te.position.distanceTo(N.position)>.35)continue;if(!k&&L&&N.position.distanceToSquared(L)<.04){let J=N.position.clone().sub(L);if(J.lengthSq()>1e-8){let ae=b.castShape(L,N.quaternion,J,he,te.position,te.quaternion,M,3e-4,1,!1);ae&&ae.time_of_impact>0&&N.position.copy(L).addScaledVector(J,ae.time_of_impact)}}let B=b.contactShape(N.position,N.quaternion,he,te.position,te.quaternion,3e-4);B&&B.distance<0&&N.position.addScaledVector(B.normal1,B.distance-3e-4)}L=N.position.clone()}let z=u.nuts.map(({g:k,cap:N})=>({g:k,cap:N,hull:A(k),petal:A(N)}));function V(){for(let{g:k,cap:N,hull:te,petal:he}of z){if(k.position.distanceTo(N.position)>.176)continue;let B=Oh.clone().applyQuaternion(k.quaternion);if(!(B.dot(N.position.clone().sub(k.position))<.099))for(let J=0;J<4;J++){let ae=te.contactShape(k.position,k.quaternion,he,N.position,N.quaternion,12e-5);if(!ae||ae.distance>=8e-5)break;N.position.addScaledVector(B,(12e-5-ae.distance)/Math.max(.4,B.dot(ae.normal1)))}}}let G=t.timestep,W=0,X="",H=0;function fe(k,N,te){let he=k!==X||N<H||Math.abs(N-H)>.45;k==="bench"&&(V(),F(he)),X=k,H=N;let J=k==="arrival"||k==="drive"||k==="unfold"||k==="orchard"&&N>8.6;if(!J&&k!=="orchard"&&k!=="bench")return;for(let re of f){let{node:Me,body:Q,p:de,q:Ae,locate:K}=re,ne=re.mode.includes(k)&&(Me.visible||K&&k==="orchard")&&(!K||J);ne!==re.active&&Q.setEnabled(ne),ne&&(Me.getWorldPosition(de),Me.getWorldQuaternion(Ae),K&&K(de,Ae),(he||!re.active)&&(Q.setTranslation(de,!0),Q.setRotation(Ae,!0))),re.active=ne}W+=Math.min(.083,Math.max(0,te));let ae=Math.max(he?1:0,Math.floor(W/G));W=Math.max(0,W-ae*G);for(let re=0;re<ae;re++){for(let{body:Me,p:Q,q:de,active:Ae}of f)if(Ae){let K=1/(ae-re),ne=Me.translation(),P=Me.rotation();Me.setNextKinematicTranslation(ye(ne.x,ne.y,ne.z).lerp(Q,K)),Me.setNextKinematicRotation(new ut(P.x,P.y,P.z,P.w).slerp(de,K))}t.step()}}return{step:fe,counts:d,world:t,paths:f}}function Mp(i,{box:e,mat:t}){let n=t(13086075,0,.93);n.onBeforeCompile=v=>{v.vertexShader=`varying vec3 flax;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
flax=position;`),v.fragmentShader=`varying vec3 flax;
`+v.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
    vec2 thread=flax.xz*5350.;
    vec2 weave=sin(thread+.25*sin(thread.yx));
    diffuseColor.rgb*=.98+.05*weave.x+.052*weave.y+.03*sin(490.*flax.z);
  `)},e(i,.339,.049,.374,.011,n,0,gh+.0245,0);let s=45,r=new Xt(.341,.375,s,s);r.rotateX(-We/2);let o=r.attributes.position,a=[],c=[];for(let v=0;v<o.count;v++){let y=o.getX(v),_=o.getZ(v),R=Math.max(Math.abs(y/.1705),Math.abs(_/.1875));a.push(js-.038*R**12-.002*ge(137*y+17*_)*je(102*_)*R**2)}let l=_t(i,r,n);l.receiveShadow=!0;let h=[];for(let v=0;v<64;v++){let y=v*We/32,_=R=>Math.sign(R)*Math.abs(R)**.22;h.push(ye(.169*_(je(y)),js-.028,.186*_(ge(y))))}let u=new Vi(h,!0);_t(i,new kr(u,112,.0031,6,!0),t(12095316));let f=Array(9).fill(0),d=!0,m=xh,x=null,p=new Dt(new Float32Array(o.count*3).fill(1),3);n.vertexColors=!0,r.setAttribute("color",p);let g=i.children.find(v=>v.material===n&&v!==l);return g.material=t(13086075,0,.93),{configure(v){m=v},resize(v){if(x===v)return;x=v;let y=x?1.28:1,_=x?1.55:1;c.length=0;for(let R=0;R<o.count;R++){let S=o.getX(R)*y,A=o.getZ(R)*_;c.push(m.slice(0,x?9:3).map(([T,b])=>Math.exp(-((S-T)**2+(A-b)**2)/.0028)))}d=!0},press(v,y){let _=Math.min(.028,Math.max(0,$s-y));Math.abs(f[v]-_)>1e-5&&(d=!0),f[v]=_},update(){if(d){for(let v=0;v<o.count;v++){let y=c[v],_=0;for(let S=0;S<y.length;S++)_=Math.max(_,y[S]*f[S]);o.setY(v,a[v]-_);let R=Math.max(.12,1-_*78);p.setXYZ(v,R,R,R)}p.needsUpdate=o.needsUpdate=!0,r.computeVertexNormals(),d=!1}}}}function bp(i){if(!i.extensions.has("EXT_color_buffer_float"))return null;let t=new hi(1,1,{type:qs,depthTexture:new Fr(1,1,ki)}),n=new De,s={film:{value:t.texture},depthMap:{value:t.depthTexture},planes:{value:new De},focus:{value:1},aperture:{value:0},size:{value:n},time:{value:0}},r=new ht(new Xt(2,2),new Wt({uniforms:s,depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 coord;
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
    }`}));r.frustumCulled=!1;let o=new Dr;return function(c){i.getDrawingBufferSize(n),t.setSize(n.x,n.y),s.planes.value.set(c.cam.near,c.cam.far),s.focus.value=c.distance,s.aperture.value=c.aperture,s.time.value=c.weather.clock.value,i.setRenderTarget(t),i.render(c.scene,c.cam),i.setRenderTarget(null),i.render(r,o)}}function Bh(i,e,t,n){let s=at(i,e,-.89,t),r=jt(s);r.block(n,0,.35,0,1.67,.48,3.9),r.block(2441286,0,.81,-.21,1.48,.55,2.25),r.block(n,0,1.1,-.21,1.51,.084,2.26);for(let o of[-1,1]){r.shine(16740953,o*.57,.42,1.96,.42,.12,.036),r.shine(16772012,o*.57,.42,-1.96,.42,.12,.036);for(let a of[-1,1])r.cylinder(1384227,o*.769,.275,a*1.16,.27,.19,.27,0,0,We/2)}return r.finish(),s}
// HA9 kei flatbed. Metres from the contact plane, nose -2.530, tail .865.
function buildActy(truck,{wood,steel,metal,shadow}){
 const frame=at(truck,0,-vi,0),tyres=[],batches=new Map(),deck=vi+Ss
 const paint=zt(0xf3f0de,.37,.26),green=zt(0x164437,.38,.31),black=zt(0x141f20,.76)
 const glass=zt(0x284852,.23,.43),orange=zt(0xff8732,.27),red=zt(0xc72a16,.23),light=zt(0xfff2ce,.19,.32),gold=zt(0xffc441)
 const {sin,cos,PI}=Math
 function part(mat,g,x,y,z,rx=0,ry=0,rz=0){
   if(g.index)g=g.toNonIndexed()
   g.rotateX(rx);g.rotateY(ry);g.rotateZ(rz);g.translate(x,y,z)
   if(!batches.has(mat))batches.set(mat,[])
   batches.get(mat).push(g)
 }
 function box(mat,x,y,z,w,h,d,r=0,...rot){
   part(mat,r?new Dc(w,h,d,1,r):new ui(w,h,d),x,y,z,...rot)
 }
 function bar(mat,a,b,r){
   const dir=ye(...b).sub(ye(...a)),p=ye(...a).addScaledVector(dir,.5)
   const g=new qt(r,r,dir.length(),10)
   g.applyQuaternion(new ut().setFromUnitVectors(ye(0,1,0),dir.normalize()))
   part(mat,g,p.x,p.y,p.z)
 }
 function type(text,w,x,y,z,yaw=0){
   const c=document.createElement('canvas');c.width=768;c.height=144
   const ctx=c.getContext('2d')
   ctx.font=text==='Source Coco'?'italic 135px Georgia':'bold italic 120px Arial'
   ctx.textAlign='center';ctx.fillStyle='#153a33';ctx.fillText(text,384,117,735)
   const map=new fi(c);map.colorSpace=It;map.anisotropy=4
   _t(frame,new Xt(w,w*144/768),new Mt({map,transparent:true,depthWrite:false,roughness:.56}),x,y,z).rotation.y=yaw
 }
 // Recessed rails occupy channels between actual planks.
 box(green,0,deck-.069,-.111,1.412,.054,1.888,.008)
 box(wood,0,deck-.021,-.111,.746,.042,1.886,.004)
 for(const s of [-1,1]){
   box(wood,s*.572,deck-.021,-.111,.216,.042,1.886,.004)
   box(metal,s*.4185,deck-.022,-.111,.086,.04,1.886,.004)
   for(let j=0;j<11;j++)box(black,s*.4185,deck-.0014,-.94+j*.166,.022,.001,.068)
   box(green,s*.425,.443,-.822,.105,.211,2.975,.012)
   box(paint,s*.708,deck+.117,-.111,.05,.306,1.887,.008)
   for(const y of [deck+.003,deck+.209,deck+.269])box(paint,s*.729,y,-.111,.017,.026,1.88,.005)
   box(green,s*.708,deck+.278,-.111,.059,.022,1.895,.005)
   for(const z of [-.965,-.46,.17,.733]){
     box(metal,s*.728,.585,z,.016,.064,.082,.003)
     bar(steel,[s*.735,.614,z-.054],[s*.735,.614,z+.054],.011)
     bar(metal,[s*.733,.862,z],[s*.743,.903,z],.006)
   }
   type('Source Coco',.68,s*.735,.774,-.122,s*PI/2)
   const axle=s===1?.228:-1.672
   bar(black,[-.625,.266,axle],[.625,.266,axle],.052)
   box(black,s*.61,.264,.541,.208,.308,.016,.007)
   box(steel,s*.61,.386,.564,.194,.044,.025)
 }
 box(paint,0,.775,.849,1.455,.296,.032,.008)
 box(green,0,.93,.849,1.457,.021,.033,.005)
 box(paint,0,.475,.78,1.426,.19,.107,.014)
 box(metal,0,.634,.852,1.391,.017,.02)
 for(const s of [-1,1]){
   box(black,s*.511,.471,.838,.329,.119,.019,.009)
   for(let j=-1;j<=1;j++)box([light,red,orange][j+1],s*(.511+.101*j),.471,.85,.093,.091,.019,.009)
   box(steel,s*.572,.88,.872,.161,.032,.019,.004)
   for(const x of [.19,.56])bar(metal,[s*x-.045,.61,.844],[s*x+.045,.61,.844],.014)
 }
 type('H ACTY',.325,.416,.746,.867)
 box(gold,0,.461,.847,.31,.143,.016,.008)
 type('SC • 064',.261,0,.463,.857)
 // Raked cab-over, pressed apron, headlamps and rear load guard.
 box(paint,0,.97,-1.808,1.454,.325,1.411,.049)
 box(paint,0,.611,-2.268,1.463,.434,.483,.041)
 box(paint,0,.612,-1.233,1.45,.427,.24,.026)
 box(paint,0,.369,-2.28,1.474,.117,.50,.03)
 box(black,0,.542,-2.511,.709,.241,.016,.01)
 for(let i=0;i<3;i++)box(paint,0,.459+.079*i,-2.521,.722,.015,.012)
 for(const x of [-.173,0,.173])box(metal,x,.541,-2.521,.009,.23,.014)
 box(gold,.38,.532,-2.517,.28,.143,.015,.006)
 box(paint,0,.765,-2.502,.835,.148,.025,.019)
 box(steel,0,.816,-2.514,.107,.096,.015,.012)
 type('H',.372,0,.816,-2.524,PI)
 box(green,0,1.684,-1.722,1.475,.122,1.225,.058)
 box(glass,0,1.355,-2.404,1.343,.631,.029,.014,.34)
 box(paint,0,1.356,-1.14,1.416,.597,.057,.027)
 box(black,0,1.367,-1.108,1.159,.476,.026,.013)
 box(glass,0,1.367,-1.092,1.108,.433,.014,.007)
 for(const y of [1.107,1.685])bar(paint,[-.67,y,-1.06],[.67,y,-1.06],.021)
 for(const s of [-1,1]){
   // Sheet metal follows the tyre opening instead of a solid cab box.
   for(let j=0;j<28;j++){
     const z=(j-13.5)*.0385,low=.266+Math.sqrt(Math.max(.013,.366**2-z*z))
     box(paint,s*.714,(.834+low)*.5,-1.672+z,.02,.834-low,.0385)
   }
   for(let j=0;j<12;j++){
     const arc=j=>[s*.723,.266+.387*sin(.319+j*(PI-.638)/12),-1.672-.387*cos(.319+j*(PI-.638)/12)]
     bar(paint,arc(j),arc(j+1),.014)
   }
   box(black,s*.547,.846,-2.504,.33,.199,.021,.01)
   box(light,s*.514,.848,-2.518,.242,.165,.024,.012)
   box(orange,s*.674,.848,-2.519,.061,.165,.022,.01)
   box(black,s*.693,1.38,-1.731,.031,.562,1.095,.015)
   box(glass,s*.711,1.381,-1.736,.012,.506,1.032,.006)
   box(paint,s*.691,1.371,-1.181,.072,.581,.123,.023)
   box(paint,s*.683,1.35,-2.39,.083,.63,.117,.03,.34)
   box(glass,s*.701,1.363,-2.281,.024,.516,.088)
   box(paint,s*.67,1.379,-1.06,.041,.611,.041,.016)
   box(paint,s*.223,1.398,-1.06,.029,.563,.029,.011)
   box(black,s*.727,1.003,-1.254,.026,.141,.056,.013)
   box(black,s*.73,.998,-1.166,.007,.364,.009)
   box(green,s*.728,.915,-1.731,.008,.022,1.118)
   bar(black,[s*.707,1.114,-2.231],[s*.817,1.227,-2.227],.016)
   box(black,s*.821,1.297,-2.225,.135,.176,.079,.032)
   box(metal,s*.821,1.297,-2.181,.115,.159,.011,.005)
   bar(black,[s*.31-.238,1.098,-2.516],[s*.31+.219,1.125,-2.505],.009)
 }
 for(const [mat,parts] of batches){
   const obj=_t(frame,Ah(parts),mat)
   obj.castShadow=obj.receiveShadow=true
   parts.forEach(g=>g.dispose())
 }
 const shade=shadow(truck,1.14,-vi+.006)
 shade.scale.set(1.02,2.49,1);shade.position.z=-.826
 const rubber=zt(0x191d1f,.9)
 for(const s of [-1,1])for(const z of [.228,-1.672]){
   const swivel=at(frame,s*.632,.266,z),hub=at(swivel)
   const contact=shadow(truck,.263,-vi+.009)
   contact.scale.set(.49,1.32,1)
   contact.position.set(s*.632,-vi+.009,z)
   const axial=(r,w,x,mat,y=0,d=0)=>{
     _t(hub,new qt(r,r,w,32),mat,x*s,y,d).rotation.z=PI/2
   }
   axial(.266,.144,0,rubber);axial(.164,.019,.075,metal);axial(.072,.024,.092,steel)
   for(let j=0;j<10;j++)axial(.018,.006,.085,black,.121*sin(j*PI/5),.121*cos(j*PI/5))
   tyres.push({swivel,hub,front:z<0})
 }
 return tyres
}

// Single-surface glazing, filtered into the distance rather than stacked
// window boxes. Architectural textures are drawn at runtime.
function scGlass(index){
 const c=document.createElement('canvas')
 c.width=512;c.height=1024
 const g=c.getContext('2d'),rand=Yt(145+index)
 const panel=['#467983','#649495','#788d9a','#508086'][index]
 const sky=g.createLinearGradient(0,0,115,1024)
 sky.addColorStop(0,'#aacdd0');sky.addColorStop(.31,panel)
 sky.addColorStop(.79,'#385762');sky.addColorStop(1,'#c79f79')
 g.fillStyle=sky;g.fillRect(0,0,512,1024)
 for(let i=0;i<12;i++){
   g.fillStyle='rgba(24,49,55,.18)';g.fillRect(rand()*512,280+rand()*520,rand()*87+28,755)
 }
 for(let row=0;row<16;row++){
   const y=row*64
   for(let j=0;j<8;j++){
     const x=j*64,r=rand()
     g.fillStyle=r<.13?'rgba(255,216,153,.55)':r<.42?'rgba(33,60,66,.29)':'rgba(225,254,252,.09)'
     g.fillRect(x,y,64,64)
     if(rand()<.38){
       g.fillStyle='rgba(244,237,217,.35)';g.fillRect(x,y,64,rand()*31+9)
     }
     g.fillStyle='rgba(23,48,50,.8)';g.fillRect(x,y,4,64)
     g.fillStyle='rgba(223,255,247,.42)';g.fillRect(x+4,y,2,64)
   }
   g.fillStyle='#274955';g.fillRect(0,y,512,6)
   g.fillStyle='rgba(249,242,214,.71)';g.fillRect(0,y+59,512,5)
   if(index!==2){
     g.fillStyle='rgba(33,83,96,.57)';g.fillRect(0,y+40,512,19)
     g.fillStyle='#cae0d7';g.fillRect(0,y+39,512,2)
   }
 }
 const map=new fi(c);map.colorSpace=It;map.anisotropy=4
 return new Nt({map})
}
function scLaunch(parent,style){
 const boat=at(parent),trim=jt(boat)
 const ivory=zt(0xfff8e5,.31,.11),navy=zt(style?0x163749:0x245355,.24,.19)
 const smoked=zt(0x305866,.165,.29)
 function band(a,b,mat){
   const pos=[],idx=[]
   for(const [y,w,front,back] of [a,b]){
     for(let i=0;i<32;i++){
       const t=i*We/16,k=je(t)
       pos.push(w*ge(t)*(1+.28*k),y,k>0?back*k:front*k)
     }
   }
   for(let j=0;j<32;j++){
     const next=(j+1)%32
     idx.push(j,next,j+32,j+32,next,next+32)
   }
   const geo=new vt
   geo.setAttribute('position',new et(pos,3));geo.setIndex(idx);geo.computeVertexNormals()
   _t(boat,geo,mat)
 }
 const rings=[[-.31,1.16,4.43,4.3],[.21,1.36,5.17,4.65],[.28,1.387,5.28,4.69],[.89,1.49,5.72,4.78],[.96,1.502,5.8,4.8],[1.02,1.48,5.72,4.75],[1.08,0,0,0]]
 rings.slice(1).forEach((r,i)=>band(rings[i],r,[navy,ivory,ivory,navy,ivory,ivory][i]))
 const cabin=[[1.025,1.27,3.39,3.13],[1.35,1.237,2.87,2.87],[2.09,1.053,1.49,2.18],[2.18,1.16,1.63,2.34],[2.24,0,0,0]]
 cabin.slice(1).forEach((r,i)=>band(cabin[i],r,i===1?smoked:ivory))
 for(const side of [-1,1]){
   for(const z of [-.88,.83])trim.block(0xece7d7,side*(1.08+.14*z),1.717,z,.11,.78,.101,0,.24,side*.28)
   for(let j=-2;j<=2;j++)trim.cylinder(0xd2dfd7,side*1.39,1.26,j*.89,.022,.466,.022)
   trim.block(0xf7eacd,side*1.39,1.49,0,.046,.038,3.68)
   for(let j=-1;j<=1;j++)trim.ball(0x162732,side*(1.436+j*.053),.63,j*.61,.069,.097,.157)
 }
 trim.cylinder(0xf7eed9,0,2.55,.46,.066,.78,.11)
 trim.cylinder(0xe6eae1,0,2.96,.46,.319,.19,.319)
 trim.cylinder(0x506868,0,3.25,1.18,.012,2.15,.036)
 trim.shine(0xffdfad,0,4.33,1.18,.064,.09,.064)
 trim.finish()
 return boat
}
function scBay(skyline,clock){
 const rng=Yt(473),mats=[0,1,2,3].map(scGlass)
 const city=jt(skyline),blocks=at(skyline),ledges=jt(blocks)
 const towers=mats.map(()=>[]),trees=[]
 for(let i=-12;i<=12;i++){
   const parcel=(i+20)%10
   if(parcel===5||parcel===9)continue
   const w=6.3+1.52*ge(parcel*4.3),d=6.35+.97*je(1.71*parcel)
   const x=-37-3.3*je(4.12*parcel),z=i*8.4,h=9.4+18*(.52+.46*je(parcel*7))
   towers[parcel%4].push([0xffffff,x,h/2-1,z,w,h,d])
   const trim=parcel%2?0xffefd7:0xcbd4ca
   ledges.block(trim,x,h-.9,z,w+.56,.20,d+.56)
   ledges.block(0x869398,x,h-.41,z,w*.62,.78,d*.49)
   for(let k=1;k<16;k+=parcel%4===2?4:2)ledges.block(trim,x,h*k/16-1,z,w+.43,.118,d+.43)
   for(const s of [-1,1])ledges.block(trim,x+w*.5+.066,h*.5-1,z+s*(d*.5-.28),.13,h,.25)
   ledges.block(0x30484b,x,.12,z,w+.85,2.24,d+.86)
   ledges.block(trim,x,1.26,z,w+1.24,.19,d+1.05)
   for(let j=-2;j<=2;j++)ledges.block(trim,x+w/2+.51,.25,z+j*d*.222,.18,2.1,.18)
   if(parcel%2)trees.push([-29.88,-.62,z+1.77,3.8+.51*je(parcel),.84,parcel])
 }
 for(let i=-7;i<8;i++){
   const h=4+rng()**1.6*32
   city.block(0x72918c,i*7.1,h*.5-.98,-86,6.3,h,6.47)
 }
 towers.forEach((items,i)=>bs(blocks,new ui,mats[i],items))
 ledges.finish();Kr(blocks,trees)
 city.block(0xab926d,-29,-.83,-12,.77,.45,153)
 for(let j=-18;j<=12;j++){
   city.cylinder(0x78553f,-28.14,-.44,4*j,.113,1.37,.14)
   city.cylinder(0xffebd4,-28.14,.31,4*j,.129,.14,.129)
 }
 city.finish()
 const bay=_t(skyline,new Xt(89,195),new Wt({
   uniforms:{clock,shift:{value:0}},
   vertexShader:`varying vec2 p; void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`varying vec2 p; uniform float clock,shift;
   void main(){
     vec2 v=p+vec2(0.,shift);
     float ripple=sin(v.x*9.+v.y*1.48+clock*1.66)+.5*sin(17.*v.x-3.1*v.y-clock*1.24);
     vec3 water=mix(vec3(.018,.22,.24),vec3(.074,.47,.45),.48+.22*ripple+.13*sin(v.y*.51+ripple));
     gl_FragColor=vec4(water+vec3(.97,.77,.48)*smoothstep(1.25,1.51,ripple),1.);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
   }`
 }),-56,-1.004,-19)
 bay.rotation.x=-We*.5
 const boats=[scLaunch(skyline,0),scLaunch(skyline,1)]
 return offset=>{
   const time=clock.value
   blocks.position.z=(offset*.31+42)%84-42
   bay.material.uniforms.shift.value=offset
   boats.forEach((boat,j)=>{
     boat.position.set(-18.1-j*5.8,-1.004+.047*ge(time*1.37+j),(offset*.63+32*j+35)%64-46)
     boat.rotation.set(.018*je(1.83*time+j),j?We-.19:.16,.022*ge(time*1.47))
   })
 }
}
function Sp(i,e){let{box:t,metal:n,wood:s,rod:r,steel:o}=e,{cold:a,fruitGroup:c,chill:l,pack:h}=i.carrier,u=i.roots.drive.root,f=i.truck=at(u),d=i.roots.orchard.root,m=at(u,44,Pn.ground+.9,Xr);m.rotation.y=-We/2;let x=at(m),p=jt(d),g=[],v=[],y=[],_=new Ge(10056010),R=new Ge(6052177);for(let C=0;C<=138;C++){let D=dh(C*.235),Z=me(C,37,122);for(let ee of[-1,1]){let xe=ee*(1.61+1.6*Z);g.push(D.x+xe*je(D.yaw),Pn.ground+.0015,D.z-xe*ge(D.yaw)),v.push(..._.clone().lerp(R,me(C,65,105)).multiplyScalar(1+.019*ge(C*57+ee)).toArray()),C>24&&p.block(C<89?13084795:16309669,D.x+xe*je(D.yaw),Pn.ground+.003,D.z-xe*ge(D.yaw),.074,.01,.43,D.yaw)}}for(let C=0;C<276;C+=2)y.push(C,C+1,C+2,C+1,C+3,C+2);let S=new vt;S.setAttribute("position",new et(g,3)),S.setAttribute("color",new et(v,3)),S.setIndex(y),S.computeVertexNormals(),_t(d,S,new $n({vertexColors:!0,side:wt})).receiveShadow=!0;for(let C of[-1,1])for(let D=0;D<11;D++){let Z=6.2+D*2.18,ee=Xr+C*3.61;p.block(8741441,Z,.14,ee,.11,1.06,.11);for(let xe of[.05,.45])p.block(10648916,Z+1.09,xe,ee,2.19,.092,.06)}p.finish();let A=Yt(8113),T=jt(x),b=[],M=66;T.block(5132620,0,-.975,-54,22,.15,150);for(let C=-2;C<23;C++){let D=-C*6;T.block(16772285,1.82,-.895,D,.093,.011,3.3),T.block(16304262,-1.8,-.891,D,.095,.016,6.04);for(let Z of[-1,1]){let ee=(C+11)%11,xe=6+21*(.5+.5*ge(ee*641.1+Z*3)),Ve=[11761749,16177324,12234160,12175810,13214320][(ee+1+Z)%5];if(T.block(13874832,Z*(Z<0?10.7:7.3),-.84,D,4.2,.29,5.998),Z<0){T.block(5662567,-8.57,-.56,D,.32,.35,5.999),T.block(12306106,-8.57,-.034,D,.064,.091,5.999);for(let le=-2;le<=2;le++)T.block(6647651,-8.57,-.26,D+le*1.2,.042,.56,.059);ee%2===0&&(T.cylinder(4281170,-9.43,1.44,D,.05,4.29,.05),T.shine(16772553,-9.43,3.61,D,.19,.32,.19)),ee%3!==1&&b.push([-9.41,-.7,D,3.33+1.15*je(ee*3.71),1.12,ee]);continue}T.block(Ve,Z*12,xe/2-.71,D,6.2,xe,5.98),T.block(3367011,Z*8.84,xe/2-.7,D,.18,xe*.89,5.18);for(let le=1;le<xe/2;le++){for(let Le of[-1,0,1])T.block(1786955,Z*8.71,2*le-.008,D+1.76*Le,.086,1.37,1.63),T.block(7574680,Z*8.64,2*le-.14,D+1.76*Le,.06,1.02,.68);T.block(3494229,Z*8.29,2*le-.282,D,.057,.67,5.64),T.block(15456442,Z*8.29,2*le+.066,D,.061,.044,5.77),T.block(15586478,Z*8.77,2*le-.7,D,.87,.18,5.96),T.block(6371618,Z*8.85,2*le-.96,D,.43,.08,5.4)}T.block(14066792,Z*8.39,2.1,D,1.3,.17,5.99),T.block(7813666,Z*8.66,.65,D+.37,.81,2.76,.28);for(let le=-2;le<=2;le++)T.block(1588547,Z*8.51,1,D+le*1.05,.06,2.28,.97),T.block(15387555,Z*8.46,1,D+.52+le*1.05,.09,2.31,.078),le%2===0&&T.shine(16767647,Z*8.419,1.79,D+le*1.05,.03,.026,.63);T.block(5599543,Z*6.52,-.25,D,1.1,.92,5.8);for(let le=0;le<6;le++)T.ball(4350779,Z*6.62,.16,D+le-2.5,.64,.45,.7);b.push([Z*5.97,-.69,D,4.4+1.54*ge(ee*8+Z),1.29,ee+Z]),ee%2===0&&(T.cylinder(3355945,Z*5.39,1.33,D+2,.052,4.15,.052),T.shine(16768416,Z*5.39,3.55,D+2,.26,.41,.26))}}T.finish(),Kr(x,b);const L=at(m),sail=scBay(L,i.weather.clock);let V=[Bh(m,2.7,-27,13158067),Bh(m,3.5,-8,7680036),Bh(m,3.65,-36,15647895)];const X=-.03,he=buildActy(f,e),k=i.tail=Fd(i,e);i.parkTruck=(C,D,Z,ee)=>{i.configureCargo(i.lot),f.parent!==C&&C.add(f),f.position.set(D,Z,ee),f.rotation.set(0,0,0),a.parent!==k&&k.add(a),a.position.set(0,0,0)};let ae=[];i.unloadTruck=()=>{for(let{member:C,node:D,id:Z}of ae)d.add(C.pivot),Z<3?D.children[0].visible=!0:D.removeFromParent();ae=[],i.loadReady=!1};function re(){ae.length||(i.loadReady||i.orchard(Ks(i.lot??{extra:0})+ws),f.updateWorldMatrix(!0,!0),k.add(c),c.position.set(0,0,0),ae=i.loadManifest.map(({id:C,member:D})=>{let Z=C<3?i.crop[C]:at(k);return Z.position.copy(k.worldToLocal(D.pivot.getWorldPosition(ye()))),Z.quaternion.copy(D.pivot.quaternion),C<3&&(Z.visible=!0,Z.children[0].visible=!1),Z.add(D.pivot),D.pivot.position.set(0,0,0),D.pivot.quaternion.identity(),{id:C,node:Z,member:D,rest:Z.position.clone(),rotation:Z.quaternion.clone()}}),i.rideCargo=ae)}function Me(C=-1){re(),c.parent!==k&&k.add(c),c.position.set(0,0,0);let D=ae.length,Z=h.sample(Xo(i.lot),D,C),ee=h.sample(Xo(i.lot),D);i.packIce(Z),i.packLid(C>=0?0:1,C>=0),l(2);for(let{node:xe,id:Ve}of ae){let le=Go(Ve,D);C>=0&&le>=3?h.fruit(xe,le-3,Z):h.fruit(xe,le,ee),xe.visible=!0}for(let{member:xe}of ae){let Ve=xe.surface.material.uniforms.nearFruit.value;for(let Le of Ve)Le.w=0;let le=0;for(let Le of ae)if(Le.member!==xe&&le<Ve.length){let j=Le.node.getWorldPosition(ye());Ve[le++].set(j.x,j.y,j.z,.062*Le.member.size)}}}let Q=()=>i.carrier.nuts.map(C=>C.getWorldPosition(ye()));function de(C,D=0){re();let Z=ph(C,D),ee=C+D,xe=i.weather.clock.value,Ve=me(C,1.2,6.7),le=me(D,.24,jn),Le=me(D,3.7,jn);d.visible=Z.x<109,u.visible=!0;let j=Math.max(0,Z.x-44);x.position.z=-M*Math.floor(j/M),L.position.z=-j,sail(j),V.forEach((Te,Re)=>Te.position.z=-j+(Re===0?-59+ee*12%75:-13-Re*12+5*ge(.51*ee+Re))),i.parkTruck(u,Z.x,Pn.ground+vi,Z.z),f.rotation.y=Z.yaw;for(let{hub:Te,swivel:Re,front:Ye}of he)Te.rotation.x=-Z.distance/(.266),Re.rotation.y=Ye?-.56*ge(We*me(Z.distance,.26,8.1)):0;let ve=me(C,.03,.88)*(1-Le);Me();let pe=me(C,.24,2.37)-me(C,4.02,6.79),Se=me(D,2.62,jn),Ee=Z.yaw+Et(i.loadYaw??.665,1.073,Ve)+(.18+.69*ge(We*me(C,1.8,4.65)))*pe+Ve*(1-le)*(.041*ge(xe*.77)+.047*ge(ee*.43))-3.35*me(D,jn-3.4,jn+1.36),Be=Et(.75,.264,Ve)+.33*Se-.31*pe*(1-Ve);i.cam.fov=36+13*Ve*(1-Se)+(41-10*Ve)*pe,i.cam.updateProjectionMatrix();let be=[k.getWorldPosition(ye()).add(ye(0,.151,0))],ie=ye(-ge(Z.yaw),0,-je(Z.yaw));for(let Te of be)Te.addScaledVector(ie,(k.position.z+.87)*pe);let ue=ve*(.0026*ge(ee*17)+.0012*ge(ee*37));Yo(i,be,Ee,Be,.824-.082*Ve+3.94*pe+.14*Se,ue),i.cam.rotateZ(ve*(.0077*ge(ee*2.57)+.031*pe+.015*ge(.76*xe))),i.aperture=Et(.006,.00135,Ve)+.00145*Se,i.scene.fog.density=Et(.018,.0071,Ve)+.0199*Se}i.drive=C=>de(C);let Ae=i.roots.arrival.root,K=jt(Ae);K.block(10652523,0,-.238,-1,24,.42,8.3);for(let C=-12;C<=12;C++)K.block(7693911,C,-.025,-1,.009,.012,8.3),C>=-5&&C<=3&&K.block(7693911,0,-.025,C,24,.012,.009);let ne=zt(2112573,.23,.49),P=zt(13802343,.27,.52),Ce=zt(15655118),_e=[14793610,9549238,13005136,12361860,5718330],Ie=at(Ae,0,0,-4.4);for(let C of[-1,1]){t(Ie,9,12,4,.019,Ce,C*6.4,5.95,-1.81),t(Ie,1.94,3.94,.12,.012,ne,C*.98,1.97,0),r(Ie,[.13*C,1,.151],[.13*C,2.05,.151],.02,P);for(let D=0;D<6;D++)t(Ie,.028,3.85,.045,.004,P,C*(.02+.38*D),1.91,.083);for(let D=0;D<3;D++){let Z=C*(2.16+D*2.5);K.cylinder(10778441,Z,2,-3.31,.278,4,.278),K.cylinder(16305801,Z,.19,-3.31,.34,.4,.34);for(let ee=0;ee<16;ee++){let xe=2*We*ee/16;K.cylinder(15581575,Z+.282*je(xe),2,-3.31+.282*ge(xe),.021,4,.021)}K.shine(16768929,Z+.43*C,1.8,-4.13,.089,1.3,.072)}for(let D=0;D<6;D++)K.block(4612198,C*4.89,4.9+D*1.63,-4.14,5.7,1.33,.112);for(let D=0;D<9;D++)K.block(15913638,C*(2.3+.74*D),7.62,-4.08,.069,7.3,.158);for(let[D,Z]of[[1.48,-3.08],[3,-2.6],[4.1,-2.34]]){K.cylinder(12288336,D*C,.33,Z,.311,.7,.311);for(let ee=0;ee<28;ee++){let xe=2.4*ee;K.ball(ee%3?3229479:6979635,D*C+.201*je(xe),.91+A()*.28,Z+.201*ge(xe),.114,.37+A()*.36,.053,xe,0,-.77*A())}}}t(Ie,5.6,.32,2.8,.033,P,0,3.86,.77),t(Ie,4.1,9,2,.03,Ce,0,8.34,-.89),K.shine(16765834,0,3.684,-2.56,5.24,.022,.073);for(let C=0;C<9;C++)K.shine(16771776,C*.59-2.36,3.674,-3.52,.12,.036,.12);for(let C=0;C<5;C++)K.block(16307614,0,4.65+C*.35,-4.17,3.7,.037,.18);K.block(6905680,0,-.045,6.3,68,.058,6.6);for(let C of[3.14,9.52])K.block(14402721,0,.012,C,62,.104,.18);for(let C=-7;C<=7;C++){let D=3.6*C,Z=12.4+.56*je(2.2*C);K.block(4609367,D,5.02,Z,3.62,10.1,1.7);for(let ee=0;ee<4;ee++)K.block(14862755,D,2.85*ee+.11,Z-.9,3.66,.22,1.14),K.block(11568480,D-1.63,2.85*ee+1.47,Z-.95,.19,2.82,.57),K.block(8558741,D,2.85*ee+1.55,Z-.89,3,2.56,.03),K.block(5464413,D,2.85*ee+1.55,Z-.94,.045,2.6,.06);K.block(11437665,D,.22,10.27,3.52,.5,1.18);for(let ee=0;ee<12;ee++)K.ball(ee%3?4940597:8623432,D+(ee-5.5)*.29,.61+A()*.27,10.25+A()*.17,.4,.49,.45,0,0,A())}K.finish();for(let C of[-1,1])for(let[D,Z,ee]of[[1.48,-3.08,.52],[3,-2.6,.54],[4.1,-2.34,.58],[2.16,-3.31,.74]])e.shadow(Ae,ee,-.028).position.set(D*C,-.028,Z);Kr(Ae,[[-3.42,0,-2.61,4.37,1.1,1],[3.51,0,-2.64,5,1.1,2],[6.1,0,-2,6,1.5,1],[-7.2,0,-2.53,4.4,1.1,1],[-6.8,0,5.73,6.2,1.41,2],[2.38,0,2.7,4.3,1.21,2],[-12,0,9.9,6.4,1.44,1]]);let we=jt(Ie);for(let C of[-1,1]){for(let D=0;D<9;D++)we.block(12024904,C*(1.98+D*.087),1.87,.19,.041,3.72,.12);for(let D=0;D<5;D++)we.shine(16768674,C*(.4+.265*D),3.31-.13*D,.081,.045,.045,.01);we.shine(16638901,C*1.907,1.81,.197,.028,3.53,.023),we.block(12554581,C*.974,.148,.091,1.915,.211,.048),we.block(8940874,C*.973,3.01,.103,1.896,.065,.08),we.block(13149800,C*.972,3.65,.125,1.91,.072,.08)}we.finish();let qe=Array.from({length:5},()=>at(Ie));_t(qe[0],new gs(1.96,.13,10,54,We),Ce,0,1.79,.18);for(let C=0;C<11;C++)t(qe[1],5.4,.053,.07,.004,o,0,4.19+.22*C,.29);for(let C=0;C<12;C++)t(qe[2],.33,.33,.28,.004,zt([11877668,16032582,3493957][C%3]),.39*(C-5.5),4.65+.41*ge(C),.39).rotation.z=We/4;for(let C=0;C<4;C++)t(qe[3],4.8-C*.79,.27,.24,.01,P,0,4.23+C*.42,.44);for(let C=-9;C<10;C++)t(qe[4],.061,6.08,.22,.005,P,C*.23,7.03,.34);i.dressCurb=()=>{Ce.color.set(_e[i.zone]),ne.color.set([3758165,4354435,8601385,4610902,1848369][i.zone]),qe.forEach((C,D)=>C.visible=D===i.zone)};let Ne=.88,I=-.963,w=X+vi,$=()=>{k.rotation.z=0,k.position.y=0};i.arrival=C=>{let D=i.approachAt??Zs,Z=ph(D,jn);Ae.position.set(Z.x-Ne-.48,Pn.ground-X,Z.z-I),de(D,C)};let ce=[0,1,2].map(()=>e.shadow(i.roots.unfold.root,.119,kn+65e-5));i.setTable=(C,D=0,Z=0)=>{re(),$(),i.parkTruck(Ae,Ne+.48,w,I),f.rotation.y=-We/2,Me(C-3.02),i.packLid(1-(C-.74)/1.67,!0),i.roots.unfold.root.add(c),c.position.y=D+Z;for(let[Te,Re]of wc.entries()){let Ye=i.carrier.nuts[Re];Ye.position.applyQuaternion(f.quaternion).add(k.position.clone().applyQuaternion(f.quaternion)).add(f.position),Ye.quaternion.premultiply(f.quaternion);let rt=zd(Ye,Te,C-3.02,i.art.fruit),lt=ce[Te];lt.position.x=Ye.position.x+.018,lt.position.z=Ye.position.z+.009,lt.visible=rt>0,lt.position.y=kn+65e-5+D,lt.material.opacity=rt*(1-.95*me(Z,0,.124))}let ee=me(C,3.06,6.47),xe=me(C,-Vn,-Vn+.78)*(1-me(C,.89,2.89)),Ve=k.getWorldPosition(ye()).add(ye(0,.151,0)),le=me(C,-Vn+.42,-Vn+1.42),Le=ye(1.82*(1-le),.824+.605*me(C,-Vn,-Vn+.52)-1.259*me(C,-Vn+1.33,0)+.68*me(C,.45,1.27),I*(1-le)),j=Q().map(Te=>Te.lerp(Ve,1-me(C,2,3.21)).lerp(Le,xe)),ve=1.073-We/2-3.35*me(3.4,0,4.76),pe=me(C,-Vn,-.99),Se=Et(ve,-1.02,pe)+.93*ee,Ee=Yo(i,j,Se,.594+.43*pe-.55*ee+.115*ge(ee*We),.882+.52*xe-.279*ee),Be=me(C,7.2,9.43),O=ye(.008,kn+.176,.055),be=Math.max(0,C-9.43);O.x+=.004*ge(.81*be),O.y+=.002*ge(1.13*be),O.y+=D+Z*.39;let ie=.21-.066*i.turn.lift,ue=(1.82+.109*i.turn.lift)*Math.max(1,.54/i.cam.aspect);i.cam.position.lerp(O.clone().add(ye(0,ge(ie)*ue,je(ie)*ue)),Be),Ee.lerp(O,Be),i.cam.lookAt(Ee),i.distance=i.cam.position.distanceTo(Ee)},i.park=()=>{i.mode==="unfold"&&re(),$(),i.parkTruck(Ae,Ne+.48,w,I),f.rotation.y=-We/2,i.packLid(1)}}var Jr=2*We/3;function hy(){let i,e,t,n,s;function r(c=0){t=c,i=c===2?Jr:-c*Jr,s=e=0,n=null}r();function o(c){if(t===c)return;t=c;let l=-c*Jr-i,h=Math.atan2(ge(l),je(l));if(Math.abs(h)<1e-7&&!e)return r(c);let u=.64*(1-e),f=Math.abs(h)<1e-7?0:1.68*Math.sqrt(Math.abs(h)/Jr);n={start:i,arc:h,from:e,up:u,sweep:f,end:u+f+.61},s=0}function a(c){if(!n)return;s+=c;let{start:l,arc:h,from:u,up:f,sweep:d,end:m}=n;if(s>=m)return r(t);let x=d?me(s,f,f+d):1;i=l+h*x,e=(f?u+(1-u)*me(s,0,f):1)*(1-me(s,f+d,m))}return{choose:o,advance:a,reset:r,get angle(){return i},get lift(){return e},get busy(){return!!n},get place(){return t}}}function uy(i,{box:e,rod:t,tor:n,mat:s,steel:r}){let o=at(i),a=jt(i),c=jt(o),l=2437422,h=11570007,u=s(1515294,.06,.55),f=s(13081175,.64,.34);a.block(2175278,0,1.76,-2.77,9.6,3.6,.1),a.block(3225143,0,-.035,-2.04,6,.025,2.2);for(let d=-10;d<=10;d++){let m=.425*d;a.block(4412752,m,1.44,-2.71,.412,2.82,.023),a.block(2503474,m,1.09,-2.68,.42,.011,.025),d%4===0&&a.shine(16768941,m+.201,1.4,-2.68,.016,2.8,.031)}for(let d of[-1,1]){for(let m=0;m<14;m++)a.block(m%3?8610375:9923398,d*(1.04+m*.058),1.51,-2.57,.037,3.02,.22);for(let m of[-1.49,-2.25]){let x=d*.541;c.block(l,x,1.085,m,.065,2.21,.065);for(let p=0;p<26;p++)c.cylinder(726549,x,.26+p*.069,m+.033,.009,.004,.009,0,We/2);c.block(h,x,2.11,m,.069,.025,.069)}c.block(l,d*.541,2.16,-1.87,.064,.07,.84),c.block(l,d*.541,.022,-1.78,.081,.085,1.28),c.block(l,d*.541,1.045,-1.406,.056,.032,.17);for(let m=0;m<2;m++){let x=d*(.69+m*.077);t(o,[x-.036,1.08,-1.39],[x+.036,1.08,-1.39],.222,u),t(o,[x-.038,1.08,-1.39],[x+.038,1.08,-1.39],.054,f);for(let p of[.16,.208])n(o,p,.004,f,x-d*.037,1.08,-1.39).rotation.y=We/2}for(let m of[.53,.85]){a.block(l,d*2.22,m,-1.91,2.21,.065,.41);for(let x=0;x<7;x++){let p=d*(1.34+x*.3);a.cylinder(12102816,p,m+.11,-1.91,.019,.34,.019,0,We/2);for(let g of[-1.78,-2.04])a.cylinder(1449242,p,m+.11,g,.095,.096,.095,0,We/2)}}for(let m of[1.32,3.17])a.block(l,d*m,.41,-1.91,.082,.86,.13)}c.block(l,0,2.16,-1.49,1.08,.061,.061),c.shine(16772546,0,2.12,-1.49,1.04,.01,.038),t(o,[-1.07,1.08,-1.39],[1.07,1.08,-1.39],.017,r);for(let d of[-1,1]){t(o,[d*.641,1.08,-1.39],[d*1.07,1.08,-1.39],.025,r);for(let m of[.17,.41,.825])c.cylinder(h,d*m,1.08,-1.39,.027,.016,.027,0,0,We/2)}e(o,.317,.767,.082,.035,u,.015,.772,-1.683).rotation.x=-.41,e(o,.331,.071,.372,.031,u,.015,.417,-1.303),c.block(l,.015,.17,-1.5,.083,.385,.09),c.block(l,.015,.023,-1.5,.63,.09,.1),t(o,[.015,.12,-1.52],[.015,.848,-1.794],.028,r),a.finish(),c.finish(),o.rotation.y=-.61,o.position.set(.45+1.58*ge(o.rotation.y),0,-1.44+1.58*je(o.rotation.y))}function fy(i,{box:e,rod:t,tor:n,mat:s}){let r=jt(i),o=12028510;r.block(14663059,0,1.74,-2.77,9.6,3.55,.1);for(let d=-28;d<=28;d++)r.block(d%3?13145698:o,.13*d,-.034,-2,.128,.026,2.42);for(let d of[-1,1]){for(let m=0;m<24;m++)r.block(m%2?11696715:13013592,d*(1.07+m*.061),1.48,-2.676,.038,3,.09);r.shine(16768671,d*1.025,1.48,-2.66,.019,3,.025)}let a=s(12289874,.58,.34),c=s(5472631,0,.8),l=s(12749139,0,.81),h=new Nt({color:16770996});n(i,.825,.018,h,0,1.41,-2.677),n(i,.793,.021,a,0,1.41,-2.662),_t(i,new lc(.788,96),s(11848382,.47,.22),0,1.41,-2.66);for(let d of[-1,1]){let m=d*.901,x=d>0?1.66:1.96;r.cylinder(5520679,m,(3.6+x)/2,-1.85,.006,3.6-x,.006),r.cylinder(10844231,m,x+.118,-1.85,.044,.054,.044),_t(i,new dn(.124,24,16),h,m,x,-1.85)}let u=[c,s(13809554),s(9021848)];for(let d of[.02,.295,.57,.845,1.12])r.block(o,.493,d,-2.012,.697,.033,.694);for(let d of[.16,.826])r.block(9462078,d,.57,-2.012,.032,1.14,.694);for(let d=0;d<12;d++){let m=.284+d%3*.209,x=.133+Math.floor(d/3)*.275;t(i,[m,x,-2.311],[m,x,-1.635],.096,u[(d+Math.floor(d/3))%3]);for(let p of[.018,.043,.066,.089])n(i,p,.003,l,m,x,-1.632);r.cylinder(4799282,m,x,-1.632,.018,.004,.018,0,We/2)}for(let d=0;d<2;d++)e(i,.24,.082,.146,.012,l,.465,1.178+d*.083,-1.795).rotation.y=.14-d*.25;for(let d=-2;d<3;d++)e(i,.61,.006,1.76,.003,c,-.24+d*1.24,-.018,-1.643),t(i,[-.544+d*1.24,.043,-.869],[.064+d*1.24,.043,-.869],.063,c);let f=Yt(159);t(i,[-.76,-.018,-1.92],[-.76,.475,-1.92],.16,s(12678984),.21);for(let d=0;d<23;d++){let m=f()*We*2,x=.25+f()*.84,p=-.76+.56*ge(m)*ge(x),g=-1.92+.56*je(m)*ge(x),v=1.49-.56*x+f()*.29;t(i,[-.76,.44,-1.92],[p,v,g],.006,c),r.ball(d%2?4350531:6587224,p,v,g,.095,.38,.035,m+.66,x)}r.finish()}function dy(i,e,t){let{mat:n,rod:s,box:r}=t,o=at(i,0,.049,-3.1);e?fy(o,t):uy(o,t);let a=e?9726014:2108718,c=e?14796453:5595742,l=n(e?12353867:13873013,.78,.28),h=at(i,.365,0,-3.18),u=jt(h);u.block(c,0,1.17,-.049,.036,2.39,.12),u.block(a,0,2.4,-.05,6.88,.15,.16),u.block(c,0,2.72,-.16,10.65,.53,.4),u.block(a,0,2.45,.285,4.82,.073,.72),u.shine(16767636,0,2.405,.55,4.7,.009,.023),u.block(12102039,0,-.02,-1.37,7.2,.075,2.8),u.block(13483174,0,-.005,.091,2.06,.047,.143),u.block(4406833,0,-.023,.49,1.52,.012,.62);for(let y=-17;y<=17;y++)u.block(7101764,y*.042,-.016,.49,.005,.003,.606);for(let y=0;y<4;y++)u.block(y%2?13546892:13876116,-.365,-.034,1.058+y*.392,4.29,.032,.384);for(let y of[-1,1]){let _=y>0?5.13:5.86;u.block(c,y*(3.34+_)*.5,1.232,-.085,_-3.34,2.53,.21)}let f=new Mt({color:e?6395285:5866646,transparent:!0,opacity:.61,metalness:.56,roughness:.09,depthWrite:!1,envMapIntensity:1.32}),d=_t(h,new Xt(6.8,2.34),f,0,1.18,-.046);d.renderOrder=1;let m=Yt(e?1546:422);for(let y of[-1,1]){let _=y*.126;u.block(a,y*.447,.091,-.035,.884,.16,.092),u.block(a,y*.028,1.18,-.024,.044,2.34,.067);for(let S of[.891,1.84,2.69,3.32])u.block(a,y*S,1.18,-.033,.071,2.34,.13),u.block(12099187,y*S,1.18,.035,.013,2.34,.008);s(h,[_,.458,.062],[_,1.199,.062],.019,l);for(let S of[.542,1.115])s(h,[_,S,-.046],[_,S,.062],.012,l);for(let S of[.215,1.1,2.09])u.block(12427395,.84*y,S,.012,.096,.15,.03);u.block(c,y*2.65,1.19,.02,.811,2.46,.335);for(let S=-4;S<5;S++)u.block(a,y*2.65+S*.088,1.18,.196,.019,2.39,.023);let R=y*1.422;r(h,1.015,.496,.47,.021,n(c),R,.22,.344),u.block(4667941,R,.469,.344,.98,.009,.435);for(let S=0;S<29;S++)u.ball(S%3?6387511:3558441,R+m()*.87-.435,.54+m()*.132,.33+m()*.23-.118,.111,.16,.099,0,.13,S*.91);for(let S=0;S<25;S++){let A=R+.35*(m()-.5),T=.47+m()*.52,b=m()*We*2,M=.18+m()*.83;u.ball([3103030,7442503,5467700][S%3],A+ge(b)*M*.37,.49+T*.49,.371+je(b)*.132,.062,T*.59,.021,b+.72,M)}}u.finish();let x=document.createElement("canvas");x.width=1536,x.height=272;let p=x.getContext("2d");p.fillStyle=e?"#274b40":"#152722",p.fillRect(0,0,x.width,x.height),p.strokeStyle="#c8a678",p.lineWidth=5,p.strokeRect(16,16,1504,240),p.fillStyle="#fff3d3",p.textBaseline="middle",p.textAlign="center",p.font=e?"142px Georgia,serif":"bold 134px Arial,sans-serif",p.fillText(e?"Y O G A   S T U D I O":"G Y M",768,146);let g=new fi(x);g.colorSpace=It,g.anisotropy=4;let v=e?.607:.447;r(h,v+.009,v*.177+.009,.031,.003,l,-.492,.903,.029),_t(h,new Xt(v,v*.177),new Nt({map:g}),-.492,.903,.045)}function wp(i,e){let t=i.roots.arrival.root,n=at(t);n.add(...t.children.filter(o=>o!==n));let s=[at(n),at(n)];s[0].rotation.y=Jr,s[1].rotation.y=-Jr,s.forEach((o,a)=>dy(o,a===1,e));let r=i.turn=hy();i.placeScene=o=>{let a=o?r.angle:0;n.rotation.y=a,s.forEach(c=>c.visible=o&&je(a+c.rotation.y)>-.5+1e-6),o&&(i.truck.position.x+=6*me(1-je(a),0,.22))},i.placeScene(!1)}var Ic=class extends Xi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Xh(t)}),this.register(function(t){return new qh(t)}),this.register(function(t){return new tu(t)}),this.register(function(t){return new nu(t)}),this.register(function(t){return new iu(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new Kh(t)}),this.register(function(t){return new jh(t)}),this.register(function(t){return new Wh(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new Yh(t)}),this.register(function(t){return new eu(t)}),this.register(function(t){return new Qh(t)}),this.register(function(t){return new Hh(t)}),this.register(function(t){return new su(t)}),this.register(function(t){return new ru(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Ms.extractUrlBase(e);o=Ms.resolveURL(l,this.path)}else o=Ms.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new zo(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Cp){try{o[ft.KHR_BINARY_GLTF]=new ou(e)}catch(u){s&&s(u);return}r=JSON.parse(o[ft.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new du(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case ft.KHR_MATERIALS_UNLIT:o[u]=new Gh;break;case ft.KHR_DRACO_MESH_COMPRESSION:o[u]=new au(r,this.dracoLoader);break;case ft.KHR_TEXTURE_TRANSFORM:o[u]=new cu;break;case ft.KHR_MESH_QUANTIZATION:o[u]=new lu;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function py(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var ft={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Hh=class{constructor(e){this.parser=e,this.name=ft.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Ge(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Mn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Xs(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new vs(h),l.distance=u;break;case"spot":l=new pc(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Ji(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Gh=class{constructor(){this.name=ft.KHR_MATERIALS_UNLIT}getMaterialType(){return Nt}extendParams(e,t,n){let s=[];e.color=new Ge(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Mn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,It))}return Promise.all(s)}},Wh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Xh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new De(a,a)}return Promise.all(r)}},qh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Yh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Zh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ge(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Mn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,It)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},$h=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Kh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ge().setRGB(a[0],a[1],a[2],Mn),Promise.all(r)}},jh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Jh=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ge().setRGB(a[0],a[1],a[2],Mn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,It)),Promise.all(r)}},Qh=class{constructor(e){this.parser=e,this.name=ft.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},eu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},tu=class{constructor(e){this.parser=e,this.name=ft.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},nu=class{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},iu=class{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},su=class{constructor(e){this.name=ft.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},ru=class{constructor(e){this.name=ft.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Jn.TRIANGLES&&l.mode!==Jn.TRIANGLE_STRIP&&l.mode!==Jn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let m of u){let x=new nt,p=new U,g=new ut,v=new U(1,1,1),y=new Bn(m.geometry,m.material,f);for(let _=0;_<f;_++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,_),c.SCALE&&v.fromBufferAttribute(c.SCALE,_),y.setMatrixAt(_,x.compose(p,g,v));for(let _ in c)if(_==="_COLOR_0"){let R=c[_];y.instanceColor=new Vs(R.array,R.itemSize,R.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&m.geometry.setAttribute(_,c[_]);yt.prototype.copy.call(y,m),this.parser.assignFinalMaterial(y),d.push(y)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Cp="glTF",Qo=12,Tp={JSON:1313821514,BIN:5130562},ou=class{constructor(e){this.name=ft.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Qo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Cp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Qo,r=new DataView(e,Qo),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Tp.JSON){let l=new Uint8Array(e,Qo+o,a);this.content=n.decode(l)}else if(c===Tp.BIN){let l=Qo+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},au=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ft.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=uu[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=uu[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Qr[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let m in d.attributes){let x=d.attributes[m],p=c[m];p!==void 0&&(x.normalized=p)}u(d)},a,l,Mn,f)})})}},cu=class{constructor(){this.name=ft.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},lu=class{constructor(){this.name=ft.KHR_MESH_QUANTIZATION}},Pc=class extends xs{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,m=e*l,x=m-l,p=-2*d+3*f,g=d-f,v=1-p,y=g-f+u;for(let _=0;_!==a;_++){let R=o[x+_+a],S=o[x+_+c]*h,A=o[m+_+a],T=o[m+_]*h;r[_]=v*R+y*S+p*A+g*T}return r}},my=new ut,hu=class extends Pc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return my.fromArray(r).normalize().toArray(r),r}},Jn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Qr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ap={9728:vn,9729:Cn,9984:q0,9985:xo,9986:gr,9987:_i},Ep={33071:Fi,33648:wo,10497:ks},zh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},uu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Es={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},gy={CUBICSPLINE:void 0,LINEAR:Cr,STEP:Rr},kh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function xy(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Mt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:yi})),i.DefaultMaterial}function er(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ji(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function _y(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function yy(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function vy(i){let e,t=i.extensions&&i.extensions[ft.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Vh(t.attributes):e=i.indices+":"+Vh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Vh(i.targets[n]);return e}function Vh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function fu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function My(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var by=new nt,du=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new py,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Vr(this.options.manager):this.textureLoader=new mc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new zo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return er(r,a,s),Ji(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ft.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Ms.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=zh[s.type],a=Qr[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Dt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=zh[s.type],l=Qr[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,x,p;if(d&&d!==u){let g=Math.floor(f/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,y=t.cache.get(v);y||(x=new l(a,g*d,s.count*d/h),y=new Co(x,d/h),t.cache.add(v,y)),p=new Io(y,c,f%d/h,m)}else a===null?x=new l(s.count*c):x=new l(a,f,s.count*c),p=new Dt(x,c,m);if(s.sparse!==void 0){let g=zh.SCALAR,v=Qr[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,R=new v(o[1],y,s.sparse.count*g),S=new l(o[2],_,s.sparse.count*c);a!==null&&(p=new Dt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let A=0,T=R.length;A<T;A++){let b=R[A];if(p.setX(b,S[A*c]),c>=2&&p.setY(b,S[A*c+1]),c>=3&&p.setZ(b,S[A*c+2]),c>=4&&p.setW(b,S[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=m}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Ap[f.magFilter]||Cn,h.minFilter=Ap[f.minFilter]||_i,h.wrapS=Ep[f.wrapS]||ks,h.wrapT=Ep[f.wrapT]||ks,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==vn&&h.minFilter!==Cn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(x){let p=new rn(x);p.needsUpdate=!0,f(p)}),t.load(Ms.resolveURL(u,r.path),m,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),Ji(u,o),u.userData.mimeType=o.mimeType||My(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ft.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ft.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[ft.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Lo,In.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Hs,In.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Mt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[ft.KHR_MATERIALS_UNLIT]){let u=s[ft.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Ge(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Mn),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,It)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=wt);let h=r.alphaMode||kh.OPAQUE;if(h===kh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===kh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Nt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new De(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Nt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Nt){let u=r.emissiveFactor;a.emissive=new Ge().setRGB(u[0],u[1],u[2],Mn)}return r.emissiveTexture!==void 0&&o!==Nt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,It)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Ji(u,r),t.associations.set(u,{materials:e}),r.extensions&&er(s,u,r),u})}createUniqueName(e){let t=Ct.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[ft.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Rp(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=vy(l),u=s[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[ft.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Rp(new vt,l,t),s[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?xy(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,m=h.length;d<m;d++){let x=h[d],p=o[d],g,v=l[d];if(p.mode===Jn.TRIANGLES||p.mode===Jn.TRIANGLE_STRIP||p.mode===Jn.TRIANGLE_FAN||p.mode===void 0)g=r.isSkinnedMesh===!0?new $a(x,v):new ht(x,v),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),p.mode===Jn.TRIANGLE_STRIP?g.geometry=Eh(g.geometry,xc):p.mode===Jn.TRIANGLE_FAN&&(g.geometry=Eh(g.geometry,Vo));else if(p.mode===Jn.LINES)g=new zr(x,v);else if(p.mode===Jn.LINE_STRIP)g=new Br(x,v);else if(p.mode===Jn.LINE_LOOP)g=new ec(x,v);else if(p.mode===Jn.POINTS)g=new tc(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(g.geometry.morphAttributes).length>0&&yy(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Ji(g,r),p.extensions&&er(s,g,p),t.assignFinalMaterial(g),u.push(g)}for(let d=0,m=u.length;d<m;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&er(s,u[0],r),u[0];let f=new Gt;r.extensions&&er(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Zt(qi.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Nr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ji(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let f=new nt;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ja(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],m=s.samplers[d.sampler],x=d.target,p=x.node,g=s.parameters!==void 0?s.parameters[m.input]:m.input,v=s.parameters!==void 0?s.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",v)),l.push(m),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],m=u[2],x=u[3],p=u[4],g=[];for(let v=0,y=f.length;v<y;v++){let _=f[v],R=d[v],S=m[v],A=x[v],T=p[v];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();let b=n._createAnimationTracks(_,R,S,A,T);if(b)for(let M=0;M<b.length;M++)g.push(b[M])}return new fc(r,void 0,g)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,by)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Po:l.length>1?h=new Gt:l.length===1?h=l[0]:h=new yt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Ji(h,r),r.extensions&&er(n,h,r),r.matrix!==void 0){let u=new nt;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Gt;n.name&&(r.name=s.createUniqueName(n.name)),Ji(r,n),n.extensions&&er(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof In||f instanceof rn)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];Es[r.path]===Es.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(Es[r.path]){case Es.weights:l=Hi;break;case Es.rotation:l=Gi;break;case Es.position:case Es.scale:l=Wi;break;default:n.itemSize===1?l=Hi:l=Wi;break}let h=s.interpolation!==void 0?gy[s.interpolation]:Cr,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let m=new l(c[f]+"."+Es[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=fu(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Gi?hu:Pc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Sy(i,e,t){let n=e.attributes,s=new Yn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new U(c[0],c[1],c[2]),new U(l[0],l[1],l[2])),a.normalized){let h=fu(Qr[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new U,c=new U;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let x=fu(Qr[f.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new On;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Rp(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=uu[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return pt.workingColorSpace!==Mn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${pt.workingColorSpace}" not supported.`),Ji(i,e),Sy(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?_y(i,e.targets,t):i})}var Lc=class extends Or{constructor(){super();let e=new ui;e.deleteAttribute("uv");let t=new Mt({side:sn}),n=new Mt,s=new vs(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ht(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new ht(e,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new ht(e,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let c=new ht(e,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new ht(e,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let h=new ht(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new ht(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let f=new ht(e,eo(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);let d=new ht(e,eo(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);let m=new ht(e,eo(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let x=new ht(e,eo(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let p=new ht(e,eo(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let g=new ht(e,eo(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function eo(i){let e=new Nt;return e.color.setScalar(i),e}var ea=new U;function Qn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;ea.copy(e),ea[n]=0,ea.normalize();let l=.5*o/(o+a),h=1-ea.angleTo(i)/c;return Math.sign(ea[t])===1?h*l:a/(o+a)+l+l*(1-h)}var Dc=class extends ui{constructor(e=1,t=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new U,c=new U,l=new U(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,d=h.length/6,m=new U,x=.5/s;for(let p=0,g=0;p<h.length;p+=3,g+=2)switch(a.fromArray(h,p),c.copy(a),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),h[p+0]=l.x*Math.sign(a.x)+c.x*r,h[p+1]=l.y*Math.sign(a.y)+c.y*r,h[p+2]=l.z*Math.sign(a.z)+c.z*r,u[p+0]=c.x,u[p+1]=c.y,u[p+2]=c.z,Math.floor(p/d)){case 0:m.set(1,0,0),f[g+0]=Qn(m,c,"z","y",r,n),f[g+1]=1-Qn(m,c,"y","z",r,t);break;case 1:m.set(-1,0,0),f[g+0]=1-Qn(m,c,"z","y",r,n),f[g+1]=1-Qn(m,c,"y","z",r,t);break;case 2:m.set(0,1,0),f[g+0]=1-Qn(m,c,"x","z",r,e),f[g+1]=Qn(m,c,"z","x",r,n);break;case 3:m.set(0,-1,0),f[g+0]=1-Qn(m,c,"x","z",r,e),f[g+1]=1-Qn(m,c,"z","x",r,n);break;case 4:m.set(0,0,1),f[g+0]=1-Qn(m,c,"x","y",r,e),f[g+1]=1-Qn(m,c,"y","x",r,t);break;case 5:m.set(0,0,-1),f[g+0]=Qn(m,c,"x","y",r,e),f[g+1]=1-Qn(m,c,"y","x",r,t);break}}};var es=Math.PI,ta=(...i)=>new U(...i),wy=()=>new ut,Ty=i=>i<=0?0:i>=1?1:i*i*i*(10+i*(-15+6*i)),ei=(i,e,t)=>Ty((i-e)/(t-e)),Ln=(i,e=0,t=.6)=>new Mt({color:i,metalness:e,roughness:t});function Qi(i,...e){let t=new Gt;return i.add(t),e.length&&t.position.set(...e),t}function ts(i,e,t,...n){let s=new ht(e,t);return i.add(s),n.length&&s.position.set(...n),s}function bi(i,e,t,n,s,r,...o){return ts(i,new Dc(e,t,n,2,s),r,...o)}function En(i,e,t,n,s,r=n){let o=ta(...e),a=ta(...t),c=ts(i,new qt(r,n,o.distanceTo(a),24),s);return c.position.copy(o).lerp(a,.5),c.quaternion.setFromUnitVectors(ta(0,1,0),a.sub(o).normalize()),c}function pu(i,e,t,n,...s){return ts(i,new gs(e,t,10,64),n,...s)}function mu(i){let e=document.createElement("canvas");e.width=e.height=768;let t=e.getContext("2d"),n=137,s=()=>(n=1664525*n+1013904223>>>0)/4294967296;t.fillStyle=i==="wood"?"#925631":i==="fruit"?"#759122":"#f6e1d4",t.fillRect(0,0,768,768);for(let o=0;o<3e4;o++){let a=s()*768,c=s()*768;t.fillStyle=s()>.48?"#542b13":"#fffccb",t.globalAlpha=s()*.22,i==="wood"&&t.fillRect(a,c,s()*166,1),i==="fruit"&&t.fillRect(a,c,s()*47,1),i==="skin"&&t.fillRect(a,c,2,2)}if(i==="fruit")for(let o=0;o<1700;o++){let a=s()*768,c=s()*768,l=.3+2.4*s()**5;t.fillStyle="#42210c",t.globalAlpha=s()*.85,t.beginPath(),t.ellipse(a,c,l*.86,l*1.05,s()*2,0,es*2),t.fill()}if(i==="fruit")for(let o=0;o<59;o++){let a=s()*768,c=s()*768;t.strokeStyle=o%2?"#461d0b":"#5d3517",t.globalAlpha=.14+s()*.51,t.lineWidth=.48+s()*1.63,t.beginPath(),t.moveTo(a,c);for(let l=1;l<16;l++)t.lineTo(a+l*s()*.44,c+l*(1+s()*.24));t.stroke()}let r=new fi(e);return r.colorSpace=It,r}function to(i,e,t){let n=document.createElement("canvas");n.width=n.height=128;let s=n.getContext("2d"),r=s.createRadialGradient(64,64,10,64,64,64);r.addColorStop(0,"#160e0af2"),r.addColorStop(.43,"#26140390"),r.addColorStop(1,"#150f0800"),s.fillStyle=r,s.fillRect(0,0,128,128);let o=ts(i,new Xt(e*2,e*1.3),new Nt({map:new fi(n),transparent:!0,depthWrite:!1}),0,t,0);return o.rotation.x=-es/2,o}var Nc=class i{static async load(e,t){let n=yp(),s=new Ic,r=["film","pitcher","furador_de_coco","tasting_cup","ball_jar","right"],[o,a,c,l,h,...u]=await Promise.all([Dd(),fetch("assets/motion.json").then(x=>x.json()),...["miami-aerial","route","farm"].map(x=>new Vr().loadAsync("assets/"+x+".jpg")),...r.map(x=>s.loadAsync("assets/"+x+".glb"))]),f={};u[0].scene.traverse(x=>{x.isMesh&&(f[x.name]=x.geometry)}),f.originalCap=f.rosette,f.rosette=$o(f.rosette),f.underside=$o(f.underside);let d=Object.fromEntries(r.map((x,p)=>[x,u[p].scene])),m=new i(e,t,f,a,{...d,aerial:c,route:l,farm:h,pack:o});return m.dynamics=vp(await n,m),m}constructor(e,t,n,s,r){this.art=n,this.tracks=s,this.props=r,this.zone=0,this.focus=0,this.game=t,this.canvas=e,this.r=new Za({canvas:e,antialias:!1,powerPreference:"high-performance"});let o=this.r.getContext(),a=o.getExtension("WEBGL_debug_renderer_info");this.soft=!!(a&&/swiftshader|llvmpipe/i.test(o.getParameter(a.UNMASKED_RENDERER_WEBGL))),this.r.toneMapping=X0,this.r.toneMappingExposure=.99,this.expose=bp(this.r),this.r.shadowMap.enabled=!this.soft,this.r.shadowMap.type=G0,this.cam=new Zt(36,.56,.01,300),this.scene=new Or,this.weather=wd(this);let c=new Ur(this.r),l=new Lc;this.scene.environment=c.fromScene(l,.028).texture,l.dispose(),c.dispose(),this.scene.environmentIntensity=.54;let h=new Xs(16770742,3.35),u=new Xs(16764551,2.41);this.sun=h,h.position.set(-3,4,-2),u.position.set(3,1,-4),h.castShadow=!0,h.shadow.mapSize.set(1024,1024),h.shadow.bias=-36e-5,h.shadow.normalBias=.001,this.scene.add(h,h.target,u,new dc(16775663,13874589,1.25)),this.roots={};let f=Ln(13027005,.97,.16),d=Ln(12420162,.88,.28),m=Ln(7960685,.77,.42),x=Ln(16777215,.02,.41);x.map=mu("wood"),x.bumpMap=x.map,x.bumpScale=3e-4;let p=Ln(16777215,.015,.37);p.map=mu("fruit"),p.bumpMap=p.map,p.bumpScale=32e-5,p.onBeforeCompile=Q=>{Q.vertexShader=`varying vec3 huskPos;
`+Q.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
huskPos=position;`),Q.fragmentShader=`varying vec3 huskPos;
`+Q.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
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
   `)};let g=(Q,de,Ae,K)=>{let ne=Qi(this.scene);return ne.visible=!1,this.roots[Q]={root:ne,distance:de,height:Ae,aim:K},ne};g("bay",1,1,0),g("orchard",1,1,0),g("drive",1,1,0),g("arrival",1,1,0),Td(this);let v=this.pruner=rp({rod:En,wood:x,steel:f});this.bracts=Jd();let y=new Mt({vertexColors:!0,side:wt,roughness:.87}),_=new Mt({roughness:.73,side:wt});_.onBeforeCompile=Q=>{Q.vertexShader=`varying vec3 cut;
`+Q.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
cut=position;`),Q.fragmentShader=`varying vec3 cut;
`+Q.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    float a=atan(cut.z,cut.x), r=length(cut.xz)*1000.;
    float fibre=sin(43.*a+.22*r)+.65*sin(131.*a+.18*r)+.44*cos(351.*a+.09*r);
    float band=r+1.8*fibre+1.9*cos(9.*a)+1.2*sin(a*16.+r*.13);
    vec3 meat=mix(vec3(.64,.60,.44),vec3(.46,.57,.166),smoothstep(16.,31.,band));
    meat=mix(meat,vec3(.24,.34,.044),smoothstep(28.,42.,band));
    float scar=(1.-smoothstep(9.5,13.5,r+.77*fibre+.67*cos(11.*a)))*smoothstep(6.,10.,r)*(.5+.23*sin(7.*a));
    diffuseColor.rgb=mix(meat,vec3(.138,.052,.016),scar)*(.95+.066*fibre);
   `)},this.makeFruit=(Q,de=!0)=>{let Ae=Qi(Q),K=ts(Ae,n.fruit,p);K.castShadow=!0,K.receiveShadow=!0;let ne={};for(let P of["fibres","husk","closed","bore","split"]){let Ce=ts(Ae,n[P],["husk","fibres","closed"].includes(P)?_:y);Ce.visible=!["bore","split"].includes(P),de&&(Ce.visible=!1),ne[P]=Ce}if(de)for(let P of["rosette","underside"])ts(Ae,n[P],P==="rosette"?this.bracts:y,0,.133,0);return Ae.userData=ne,Ae};let R=new Gt,S=new Gt,A=[0,1,2].map(()=>{let Q=Qi(R);return this.makeFruit(Q).position.y=-.066,Q}),T=pu(S,.101,.026,Ln(3353377),0,-.28,.02);T.rotation.y=es/2,En(S,[-.09,-.28,.02],[.09,-.28,.02],.025,m);for(let Q=0;Q<12;Q++){let de=Q*es/6;En(T,[0,0,0],[.09*Math.cos(de),.09*Math.sin(de),0],.0035,m)}let b=Qi(S);bi(b,.325,.022,.36,.011,m,0,-.075,0);for(let Q of[-1,1])En(S,[Q*.068,-.279,.02],[Q*.107,-.085,-.101],.012,m),bi(b,.013,.136,.48,.006,m,.188*Q,-.008,0).rotation.z=-Q*.38,bi(b,.378,.121,.011,.005,m,0,-.011,.205*Q).rotation.x=Q*.44,En(b,[Q*.216,.058,-.243],[Q*.216,.058,.243],.007,f),En(b,[-.218,.058,Q*.24],[.218,.058,Q*.24],.007,f),En(S,[Q*.072,-.28,.03],[Q*.208,.07,-.71],.017,x),En(S,[Q*.073,-.277,.03],[Q*.13,-.078,.165],.012,m);let{cold:M,lid:L,ice:F}=Ud(r.pack,{box:bi,rod:En,metal:m,steel:f,mat:Ln,shadow:to});function G(Q){p.roughness=.47-.112*ei(Q,.11,.92)}this.carrier={pack:r.pack,lid:L,ice:F,trough:b,pad:Mp(b,{box:bi,mat:Ln}),tray:S,tyre:T,cold:M,nuts:A,fruitGroup:R,chill:G},lp(this,{rod:En,wood:x,mat:Ln,shadow:to,skin:p});let W=g("unfold",3.5,.93,.42);Sp(this,{box:bi,metal:m,wood:x,rod:En,steel:f,shadow:to,mat:Ln}),wp(this,{box:bi,rod:En,tor:pu,mat:Ln,steel:f});let X=Qi(W);this.foldingTable=X;let H=to(W,.582,-.0281);H.scale.set(1.23,1.16,1);let fe=[],{gear:k,cover:N}=this.gear,te=[],he=[];for(let Q of[-1,1]){let de=Qi(X);te.push(de);for(let Ae=0;Ae<8;Ae++)bi(de,.099,.037,.31,.003,x,(Ae-3.5)*.102,0,.158*Q);for(let Ae of[-.28,.28])En(de,[Ae-.025,0,0],[Ae+.025,0,0],.013,d);for(let Ae of[-.23,.23]){let K=Qi(X,0,-.361,Ae+Q*.019);bi(K,.048,.838,.036,.004,x),En(K,[0,0,-.027],[0,0,.027],.012,d),he.push([K,Q]),fe.push(to(W,.078,-.028))}}let B=(kn-.037-.03)/2,J=.25,ae=.79;for(let Q=0;Q<30;Q++){let de=(J+ae)*.5;$i(he[0][0].children[0].geometry,wy().setFromAxisAngle(ta(0,0,1),de))>B+.03?J=de:ae=de}let re=(J+ae)/2;this.openTable=()=>{te[1].rotation.x=0,te[1].position.y=0,he.forEach(([Q,de])=>{Q.rotation.z=de*re,Q.position.y=B-.743,Q.position.z=Math.sign(Q.position.z)*.22+de*.019})},this.unfold=Q=>{let de=Q-Vn;X.parent!==W&&W.add(X);let Ae=ei(de,1.36,2.36),K=ei(de,2.34,3.01),ne=ei(de,.42,1.53),P=this.turn.lift,Ce=.126*P,_e=.161*P;this.aperture=.00135,this.setTable(de,Ce,_e),W.add(k);let Ie=ta(0,Ss,Zr).applyQuaternion(this.truck.quaternion).add(this.truck.position),we=ei(Q,.42,1.42),qe=ei(de,1.34,2.24),Ne=1.231;k.position.set(Ie.x*(1-we)-1.17*qe,Ie.y+(Ne-Ie.y)*ei(Q,0,.52)-(Ne+.028)*ei(Q,1.33,Vn),Ie.z*(1-we)+.075*Math.sin(es*we)),k.rotation.y=-es/2*(1-ei(Q,.62,1.53)),N.rotation.x=-1.79*ei(de,0,.63),X.position.y=.234+.809*ne-.3*K+Ce,X.position.z=.154*(1-Ae),X.visible=de>=0,this.stageService(de,Ce,_e),this.placeScene(!0),te[1].rotation.x=-es*(1-Ae),te[1].position.y=.038*(1-Ae),H.material.opacity=(.54+.38*K)*(1-.7*P);let I=.419,w=.024;he.forEach(([$,ce],C)=>{let D=ei(de,1.57,2.45);$.rotation.z=ce*(es/2+(re-es/2)*D),$.position.y=-.051+(B-.743+.051)*D,$.position.z=Math.sign($.position.z)*(.048+.172*D)+ce*.019,fe[C].position.set(ce*(I*Math.sin(re)-w*Math.cos(re)),-.028,$.position.z),fe[C].material.opacity=K*(1-P)})};let Me=g("taste",.49,.096,.057);this.taste=fp(this,Me,{mat:Ln,group:Qi,add:ts,texture:mu}),mp(this,{group:Qi,add:ts,mat:Ln,box:bi,rod:En,tor:pu,shadow:to,wood:x,steel:f,skin:p,setup:g,coir:y});for(let Q of[S,M,X,k,Me,v,this.roots.bench.root])Q.traverse(de=>{!de.isMesh||de.material?.transparent||(de.castShadow=!0,de.receiveShadow=!0)});this.now=performance.now(),this.resize()}resize(){let e=this.canvas.clientWidth,t=this.canvas.clientHeight;if(!e||!t)return;let n=this.soft?146e3:138e4;this.r.setPixelRatio(Math.min(1.8,devicePixelRatio,Math.sqrt(n/(e*t)))),this.r.setSize(e,t,!1),this.cam.aspect=e/t,this.cam.updateProjectionMatrix()}prepare(e){let t=e==="bay",n=e==="orchard",s=e==="drive",r=e==="taste"||e==="bench";this.roots.arrival.root.position.set(0,0,0),e==="orchard"&&this.unloadTruck(),this.scene.fog??=new Ro(16771269,.018),this.mode=e;for(let[c,l]of Object.entries(this.roots))l.root.visible=c===e;if(!t&&!n&&!s){this.dressCurb();let c=this.roots.arrival.root;c.visible=!0,c.position.y=r?-kn:0,e!=="arrival"&&this.park()}e==="bench"&&this.turn.reset(this.destination||0),this.placeScene(e==="bench"),this.cam.fov=36,this.cam.near=t?.007:n?.025:s||e==="arrival"?.125:.013,this.cam.far=t?308:n?295:s?115:49,this.cam.updateProjectionMatrix(),this.scene.fog=new Ro(16771269,t?.008:n?.018:s?.0071:.027);let o=t?16:n?2.5:r?.57:2.2,a=this.sun;Object.assign(a.shadow.camera,{left:-o,right:o,top:o,bottom:-o,near:.1,far:o*6+10}),a.shadow.camera.updateProjectionMatrix(),a.shadow.normalBias=o*.00135,a.position.set(-o*1.3,o*2.1,-o*.92),a.intensity=t?3:3.28,r&&a.position.set(-1.04,1.35,.46),this.weather.sky.scale.setScalar(this.cam.far*.79)}show(e,t,n=0){this.time=t;let s=performance.now();this.weather.clock.value+=Math.min(.15,(s-this.now)*.001);let r=(s-this.now)*.001;this.now=s;let{height:o,distance:a,aim:c}=this.roots[e];if(this.cam.position.set(0,o,a*Math.max(1,.56/this.cam.aspect)),this.cam.lookAt(0,c,0),this.distance=a,this.aperture=e==="bay"?0:.0025,this[e](t,n),this.dynamics.step(e,t,r),e==="orchard"){let l=this.carrier.tray.parent.position.z;this.sun.target.position.set(0,.64,l),this.sun.position.set(-3.25,5.25,l-2.3)}else if(e==="drive"||e==="arrival"||e==="unfold"){let l=this.truck.position;if(this.sun.target.position.set(l.x,l.y,l.z),this.sun.position.copy(l).add(new U(-3.25,4.61,-2.3)),e==="unfold"){let h=ei(t,1,4);this.sun.target.position.multiplyScalar(1-h),this.sun.position.lerp(new U(-2.86,4.62,-2.024),h)}}else this.sun.target.position.set(0,0,0);this.weather.sky.position.copy(this.cam.position),this.expose?this.expose(this):this.r.render(this.scene,this.cam)}};var Pt=i=>document.getElementById(i),Tt=Pt("ask"),mi=Pt("overlay"),Sn=Pt("game"),sa=Pt("models");_p(mi,Sn);var ra=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,Ai=["Morningside","Edgewater","Wynwood","Downtown","Brickell"],gu=["6\u20139 AM","12\u20133 PM","5\u20138 PM"],Ip=["Elite Reserve","Single harvest"],Ay=["Where in Miami shall we bring your harvest?","Shall we reserve four weekly harvests, or arrange a single delivery?","How many half gallons would you like at each delivery?","Where in Miami shall we meet you?","Which time of day suits you?","Whose name should we put on the delivery?","Would you like the fresh coconut meat as well?","Shall we reserve your harvest?","Your harvest begins.","Your selection is confirmed. No payment was taken."],Mu='<span class="arrow">\u27F6</span>',Ey=i=>'<svg viewBox="0 0 24 24"><path d="'+i+'"/></svg>',wi=i=>"$"+(i/100).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2}),io=i=>String(i).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),so=0,Je=0,Fc=0,no=!1,st,xu=[],_u=0,bu=["Home","Gym","Yoga studio"],ti=0,Oc=0,Su=()=>({destination:0,plan:0,qty:1,zone:1,time:0,name:"",phone:"",address:"",entrance:"",extra:!1,method:0,batch:""}),Ft="address",is="review",ns=Zs,Ry={address:"Where shall <i>we meet?</i>",contact:"Who should <i>we text?</i>",entrance:"Where will you <i>enjoy it?</i>"};function Pp(){return Je===5?{address:"What is the street address?",contact:"May we have your name and mobile for the arrival text?",entrance:"Is this for home, the gym, or your yoga studio?"}[Ft]:Je===7?{review:"May we review your selection?",method:"Would you prefer Apple Pay or a card?",confirm:"Shall we complete your reservation?"}[is]:Ay[Je]}var ke=Su(),Si=0,Bc=0,wu=5e3,Gc=()=>[29999,9999][ke.plan]*ke.qty,na=()=>Gc()+wu*Number(ke.extra),Tu=()=>ke.qty===1?"1 jar":ke.qty+" jars",Uc=(i,e="next")=>'<button class="main" data-action="'+e+'">'+i+Mu+"</button>",Rs=(i,e)=>"<small>"+i+"</small><h2>"+e+"</h2>";function Dn(i,e,t,n="",s=0){let r=document.createElement(n?"button":"div");r.className="tag",r.style.left=i+"%",r.style.top=e+"%",n?(r.type="button",r.dataset.action=n,r.dataset.i=s,r.innerHTML=xp(t,n,s)):r.textContent=t,mi.append(r)}function Lp(i){if(!no||!window.speechSynthesis)return;speechSynthesis.cancel();let e=new SpeechSynthesisUtterance(i);e.lang="en-US",e.rate=.88,e.pitch=.95,e.voice=speechSynthesis.getVoices().find(t=>/Samantha|Ava|Serena|Aria/.test(t.name))||null,speechSynthesis.speak(e)}function Hc(){for(let i of mi.querySelectorAll("button.tag")){let e=i.dataset.action;e==="destination"&&i.setAttribute("aria-pressed",String(+i.dataset.i===ke.destination)),(e==="less"||e==="more")&&(i.disabled=e==="less"?ke.qty===1:ke.qty===12)}}function Dp(){Pt("left").innerHTML=Ey(Je===0?"M12 2 4 21l8-5 8 5Z":Je===8?"M4 5v14M9 12l10-7v14Z":"M19 12H4m7-7-7 7 7 7"),Pt("left").setAttribute("aria-label",Je===0?"About Source Coco":Je===8?"Previous choice":"Back"),Pt("where").textContent=Je===0?"Miami, FL":Je<4?"Homestead":Ai[ke.zone],Pt("progress").innerHTML=Array.from({length:9},(i,e)=>'<b class="'+(e===Math.min(Je,8)?"active":"")+'"></b>').join(""),Pt("index").textContent=Je===8?"Skip":Je===9?"Receipt":"Journal"}var Cy={open:"Opening",collect:"Collecting",sample:"Pouring the sample",taste:"Taste check",strain:"Straining into glass",full:"Ready to seal",seal:"Sealing",sealed:"Sealed"};function Iy(i){let e=Je===9,t=Si;Si=pp(Si,i,e),t===Si&&(Bc+=i);let{n,phase:s,jarFill:r}=Fh(Si),o=Pt("ritual"),a=n+"-"+s;if(o.dataset.key!==a&&(o.dataset.key=a,o.textContent=(["full","seal","sealed"].includes(s)?"64 fl oz":"Coconut "+(n+1)+" of 3")+" \xB7 "+Cy[s]),e){s==="sealed"&&(Oc+=i,st.destination=ke.destination,st.ending=Oc,o.textContent="64 fl oz \xB7 "+bu[ke.destination]);let l=Oc>=3.58;Sn.classList.toggle("preparing",!l),l&&Pt("confirmation")&&(Pt("confirmation").hidden=!1)}let c=Pt("models");c.dataset.phase=s,c.dataset.coconut=String(n+1),c.dataset.fill=r.toFixed(5),c.dataset.time=(Si+Bc).toFixed(3),st.mode!=="bench"&&st.prepare("bench"),st.show("bench",Si,Bc)}function zc(i){let e=++Fc,t,n=0;function s(r){if(e===Fc){if(document.hidden)t=void 0;else{let o=t===void 0?0:Math.min((r-t)*.001,.22);(!t||o>=(st.soft?.065:.016))&&(t=r,n+=o,i(n,o))}e===Fc&&requestAnimationFrame(s)}}s(performance.now())}function yu(){let i=Tt.querySelector("form .main"),e=ti<Zi?"Setting the table\u2026":st.turn.busy?["Returning home\u2026","Moving to the gym\u2026","Moving to the studio\u2026"][ke.destination]:"";i.dataset.status!==e&&(i.dataset.status=e,i.disabled=!!e,e?i.textContent=e:i.innerHTML="Confirm handoff "+Mu)}function Py(){st.cutting=!1;let i=[6,7,9].includes(Je);if(Sn.dataset.decision=String(Je),Pt("ritual").hidden=!i,i||delete Pt("ritual").dataset.key,st.zone=ke.zone,i)return st.destination=ke.destination,zc((t,n)=>Iy(n));if(Je===5&&Ft==="entrance")return st.turn.reset(ti>=Zi?ke.destination:0),st.turn.choose(ke.destination),yu(),st.prepare("unfold"),zc((t,n)=>{ti+=n,ti>=Zi&&(ra()?st.turn.reset(ke.destination):st.turn.advance(Math.min(n,ti-Zi))),st.show("unfold",ti),yu(),sa.dataset.time=ti.toFixed(2)});let e=Je===0?"bay":Je<=4?"orchard":"drive";st.prepare(e),zc((t,n)=>{sa.dataset.time=t.toFixed(2),e==="drive"&&(ns+=n);let s=Je===2?1:0;st.focus+=(s-st.focus)*(1-Math.exp(-n*4)),e==="drive"?st.show(e,ns):(st.lot=Je===4?Ki(ke.qty).at(-1):Ki(1)[0],st.show(e,Je===4?Ks(st.lot)+ws+t:0))})}function Np(){if(mi.innerHTML="",Tt.className="",Dp(),Sn.className=Je===0?"city":Je===1?"plan":Je===9?"finish":"steps",Je===0)[[64,18],[69,32],[22,29],[61,46],[45,59]].forEach(([e,t],n)=>Dn(e,t,Ai[n],"zone",n)),Tt.innerHTML="<small>Private harvest &nbsp; \xB7 &nbsp; South Florida</small><h1>Where in <i>Miami?</i></h1><p>Choose your neighborhood to begin.</p>";else if(Je===1)Sn.className="spatial choose",Dn(27.5,60.5,"Elite Reserve \xB7 $299.99","plan",0),Dn(76,61,"Single \xB7 $99.99","plan",1),Tt.innerHTML=Rs("Your private harvest","Once or <i>weekly?</i>")+'<p>One 64 oz jar per delivery. Elite Reserve sets aside four weekly harvests for athletes and their families.</p><p class="fine">Morning priority \xB7 6\u20139 AM</p>';else if(Je===2)Dn(20,17,"Fewer","less"),Dn(80,18,"More","more"),Dn(50,17.5,ke.qty+" \xD7 64 fl oz"),Tt.innerHTML=Rs(Ip[ke.plan],"How many <i>jars?</i>")+Uc("Reserve "+Tu()+" \xB7 "+wi(Gc()))+"<p>64 fl oz per jar "+(ke.plan?"":"each week for 4 weeks")+"</p>";else if(Je===4)Dn(23,17,"6\u20139 AM","time",0),Dn(77,19,"12\u20133 PM","time",1),Dn(21.7,68.5,"5\u20138 PM","time",2),Tt.innerHTML=Rs(Ai[ke.zone]+" \xB7 On ice","What <i>time?</i>")+"<p>"+(ke.plan?"Choose a delivery window.":"Your morning window has priority.")+"</p>";else if(Je===5){Tt.className="delivery",Ft==="entrance"&&(bu.forEach((t,n)=>Dn([18,48,79][n],n===1?20:17,t,"destination",n)),Hc());let e={address:[["address","Street address \xB7 Building or unit","1200 Sample Ave"]],contact:[["name","Full name","Alex Rivera"],["phone","Mobile for arrival texts","305 555 0100"]],entrance:[["entrance","Handoff instructions \xB7 Optional","Main entrance"]]}[Ft].map(([t,n,s])=>`<label>${n}<input ${t==="entrance"?"":"required"} type="${t==="phone"?"tel":"text"}" data-key="${t}" maxlength="120" value="${io(ke[t])}" placeholder="${s}"></label>`).join("");Tt.innerHTML=Rs(Ai[ke.zone]+" \xB7 "+gu[ke.time],Ry[Ft])+`<form novalidate autocomplete="off" class="actions"><div class="fields">${e}</div>
    <div class="warning" role="alert">Preview only \xB7 Use sample details</div>
    <button class="main">${Ft==="entrance"?"Confirm handoff":"Continue"} ${Mu}</button></form>`}else Je===6?(Dn(26,84,"Keep coconut meat \xB7 +"+wi(wu),"yes"),Dn(74,84,"Just the water","no"),Tt.innerHTML=Rs("One addition \xB7 8 oz","Fresh <i>coconut meat?</i>")):Je===7?(Tt.className="payment",mi.insertAdjacentHTML("beforeend",'<div class="invoice">'+Up()+"</div>"),is==="review"?Tt.innerHTML=Rs("Your selection","Review <i>your harvest.</i>")+Uc("Continue \xB7 "+wi(na()),"review")+'<button class="alt" data-action="edit">Edit coconut meat</button>':is==="method"?(Dn(27,81,"Apple Pay","method",0),Dn(75,81,"Card","method",1),Tt.innerHTML='<p class="fine">Choose a payment method for this preview.</p>'):Tt.innerHTML=Rs(ke.method?"Card":"Apple Pay","Confirm <i>your order?</i>")+Uc("Place demo order \xB7 "+wi(na()),"order")+'<p class="fine">No payment, SMS or reservation will be sent.</p>'):Je===9&&(Tt.className="done",Tt.innerHTML='<div id="confirmation" hidden>'+Rs("Preview &nbsp; "+ke.batch,"Sealed for <i>"+io((ke.name.split(" ")[0]||"you").slice(0,15))+".</i>")+"<p>"+Ai[ke.zone]+" &nbsp; \xB7 &nbsp; "+gu[ke.time]+" &nbsp; \xB7 &nbsp; "+wi(na())+'</p></div><div class="pending">Demo order confirmed \xB7 '+wi(na())+"</div>"+Uc("View confirmation","receipt")+'<button class="alt" data-action="again">Order another</button>');Hc(),Je!==8&&Py()}function Up(){return`<div class="summary"><div><span>${ke.qty} \xD7 ${Ip[ke.plan]}</span><span>${wi(Gc())}</span></div><div><span>${Ai[ke.zone]} \xB7 ${bu[ke.destination]} \xB7 ${gu[ke.time]}</span><span>Courier free</span></div>${ke.extra?"<div><span>Coconut meat \xB7 8 oz</span><span>"+wi(wu)+"</span></div>":""}<div><span>Total</span><span>${wi(na())}</span></div></div>`}var ia=Pt("book"),Ly=ia.innerHTML;function Au(i=!1){ia.innerHTML=i?`<button id="dismiss">Close \xD7</button><small>Preview \xB7 ${ke.batch}</small><h2>Delivery <i>details.</i></h2>${Up()}<p>${io(ke.name)} \xB7 ${io(ke.address)} \xB7 ${io(ke.entrance||"Main entrance")}<br>${ke.method?"Card":"Apple Pay"} \xB7 ${Tu()} per delivery</p><p>In service, the courier would text ${io(ke.phone)} on arrival. Leave your rinsed jar for the next collection.</p>${ke.plan?"":"<p>Reply by text to pause, skip a week or change your delivery time or address.</p>"}<p>Demo only. No order, charge or message was sent.</p><button class="main" data-action="again">Order another \u2192</button>`:Ly,Pt("dismiss").onclick=()=>ia.close(),ia.showModal()}function Fp(){if(ra()||!Tt.childNodes.length)return;let i=document.createElement("div");i.inert=!0,i.setAttribute("aria-hidden","true"),i.className=Sn.className+" dismissing",i.dataset.decision=Sn.dataset.decision||"";for(let e of[Tt,mi]){let t=e.cloneNode(!0);t.classList.add("old-"+e.id);let n=e.querySelectorAll("*"),s=t.querySelectorAll("*");for(let[r,o]of[e,...n].entries()){let a=getComputedStyle(o),c=r===0?t:s[r-1];for(let l of["font-size","line-height","bottom","padding","gap","display","opacity","width","height"])c.style.setProperty(l,a.getPropertyValue(l))}for(let r of[t,...t.querySelectorAll("*")])r.removeAttribute("id"),r.removeAttribute("data-action");i.append(t)}Sn.append(i),i.animate([{opacity:1},{opacity:0,transform:"translateY(-7px)"}],{duration:210,easing:"ease-in-out"}).onfinish=()=>i.remove()}function kt(i){Fp(),i===0&&(st.focus=0),i<6&&(Si=0,Bc=0),i!==9&&(Oc=0,st.ending=0),i<5&&(ti=0,Ft="address",ns=Zs),i<7&&(is="review"),Fc++,Je=i;for(let e of[Tt,mi])e.getAnimations().forEach(t=>t.cancel());Np(),ra()||mi.querySelectorAll("button.tag").forEach((t,n)=>{let s={duration:430,delay:54*n,fill:"backwards",easing:"cubic-bezier(.2,.8,.2,1)"};t.animate([{opacity:0,scale:".78",translate:"0 10px"},{opacity:1,scale:"1",translate:"0 0"}],s)}),ra()||Tt.animate([{opacity:0,transform:"translateY(13px)"},{opacity:1,transform:"none"}],{duration:460,easing:"ease-out"}),Lp(Pp())}function Ti(i,e){Pt("ritual").hidden=!0,so=i,_u=Je,xu=e,Je=8,Dp(),Bp(0)}function Op(){ke.batch="#SC-MIA-"+crypto.getRandomValues(new Uint16Array(1))[0].toString(16).padStart(4,"0").toUpperCase(),kt(9)}var Dy=[["bay",4.65,0,"Miami","Southbound"],["orchard",2.72,-2.72,"Homestead","The grove"]],kc=()=>Ki(ke.qty).flatMap(i=>[["orchard",i.offset+bc,-i.offset,"Homestead","The harvest",i],["orchard",Yi,bc,"Homestead","Through the grove"],["orchard",Ks(i)-6.5,6.5+ws,"Homestead","On ice"]]);function vu(i=Rd){return ns=i,[["drive",i,0,Ai[ke.zone],"From Homestead"]]}function Ny(){let i=ns;ns=Math.max(Zs,i);let e=Vc().slice(0,1);return i<ns&&e.unshift(["drive",ns-i,i,Ai[ke.zone],"En route"]),Ti(5,e)}var Vc=()=>[["arrival",jn,0,Ai[ke.zone],"At the entrance"],["unfold",Zi,0,Ai[ke.zone],"Curbside"]];function Bp(i){if(i>=xu.length)return kt(so);let[e,t,n,s,r,o]=xu[i];o&&(st.lot=o),so===1&&(st.lot=Ki(1)[0]),st.cutting=!!o,Fp(),delete Sn.dataset.decision,Sn.className="journey",Tt.className="",mi.innerHTML="",Tt.innerHTML="<small>"+r+"</small>",ra()||Tt.animate([{opacity:0},{opacity:1}],{duration:320}),Pt("where").textContent=s,st.zone=ke.zone,e==="orchard"&&so===1&&(st.focus=0),e==="arrival"&&(st.approachAt=ns),st.mode!==e&&st.prepare(e),zc(a=>{if(a>=t)return e==="orchard"&&r==="On ice"&&st.show(e,n+t),Bp(i+1);if(e==="orchard"&&r==="On ice"){let l=a-2.84,h=st.lot.extra+3,u=l<0?"Into the cooler":l>=.8*h?"Securing the lid":l%2.4<.49?"Into the cooler":"Pebble ice";Tt.firstChild?.textContent!==u&&(Tt.firstChild.textContent=u)}if(o){let h="Coconut "+(1+o.start+Math.max(0,Math.min(2+o.extra,Math.floor((a-qr+Yr-.427)/Yr))))+" of "+o.total;Tt.firstChild?.textContent!==h&&(Tt.firstChild.textContent=h)}let c=e==="orchard"&&t===Yi?a*(6.5-2.61)/Yi:a;st.show(e,n+c)})}Sn.addEventListener("input",i=>{i.target.dataset.key&&(ke[i.target.dataset.key]=i.target.value)});Sn.addEventListener("submit",i=>{i.preventDefault();let e={};Ft==="address"&&ke.address.trim().length<4&&(e.address="Add the street address or building name."),Ft==="contact"&&(ke.name.trim().length<2&&(e.name="Enter a name with at least two characters."),(ke.phone.trim().length<7||ke.phone.replace(/\D/g,"").length<3)&&(e.phone="Use seven characters with at least three digits."));let t=Object.keys(e)[0];if(t){Tt.querySelector(".warning").textContent=e[t],Tt.querySelector("[data-key="+t+"]").focus();return}if(Ft==="address")return Ft="contact",kt(5);if(Ft==="contact")return ke.name=ke.name.trim(),Ft="entrance",ti=0,Ny();if(ti>=Zi&&!st.turn.busy)return kt(6)});Sn.addEventListener("click",i=>{let e=i.target.closest("button[data-action]");if(!e)return;let t=e.dataset.action,n=Number(e.dataset.i);if(t==="destination"){ke.destination=n,st.turn.choose(n),yu(),Hc();return}if(t==="zone")return ke.zone=n,Ti(1,Dy);if(t==="plan")return ke.plan=n,ke.qty=1,kt(2);if(t==="less"||t==="more"){ke.qty=Math.min(12,Math.max(1,ke.qty+(t==="less"?-1:1))),mi.querySelector("div.tag").textContent=ke.qty+" \xD7 64 fl oz",Tt.querySelector(".main").firstChild.nodeValue="Reserve "+Tu()+" \xB7 "+wi(Gc()),Hc(),i.detail===0&&e.disabled&&mi.querySelector("button:enabled")?.focus();return}if(t==="next"&&Je===2)return Ti(4,kc());if(t==="time")return ke.time=n,Ti(5,vu());if(t==="yes"||t==="no")return ke.extra=t==="yes",kt(7);if(t==="review")return is="method",kt(7);if(t==="edit")return kt(6);if(t==="method")return ke.method=n,is="confirm",kt(7);if(t==="order")return Op();if(t==="receipt")return Au(!0);if(t==="again")return ia.close(),ke=Su(),kt(0);kt(Je+1)});Pt("left").onclick=()=>{if(Je===0||Je===9)return Au(Je===9);if(Je===8)return _u===5&&so===5&&(Ft="contact"),kt(_u);if(Je===4)return kt(2);if(Je===6)return ti=Zi,Ft="entrance",kt(5);if(Je===5&&Ft!=="address")return Ft=Ft==="entrance"?"contact":"address",kt(5);if(Je===7&&is!=="review")return is=is==="confirm"?"method":"review",kt(7);kt(Je-1)};Pt("index").onclick=()=>Je===8?kt(so):Au(Je===9);Pt("sound").onclick=()=>{no=!no,Pt("sound").setAttribute("aria-pressed",no),Pt("sound").setAttribute("aria-label",no?"Mute voice":"Enable voice"),no?Lp(Pp()):window.speechSynthesis?.cancel()};async function Uy(){try{st=await Nc.load(sa,Sn),new ResizeObserver(()=>st.resize()).observe(document.body),Pt("loading").remove(),Sn.hidden=!1,st.resize();let i=new URLSearchParams(location.search).get("scene");if(["grove","harvest","packing","drive","curbside","taste","transfer","handoff","places","home","gym","yoga"].includes(i))return ke={...Su(),zone:4,plan:1,address:"1200 Sample Ave",name:"Alex",phone:"305 555 0100"},i==="packing"?(ke.qty=Math.min(12,Math.max(1,Math.floor(Number(new URLSearchParams(location.search).get("qty"))||3))),st.lot=Ki(ke.qty).at(-1),Ti(4,kc().slice(-1))):i==="harvest"?(ke.qty=Math.min(12,Math.max(1,Math.floor(Number(new URLSearchParams(location.search).get("qty"))||1))),Je=2,st.focus=1,Ti(4,kc())):["home","gym","yoga"].includes(i)?(ke.destination=["home","gym","yoga"].indexOf(i),Si=Jo-2.34,Op()):i==="places"?(Ft="entrance",ti=Zi,kt(5)):i==="handoff"?(Ft="entrance",Ti(5,Vc().slice(0,1))):i==="transfer"?(Ft="entrance",st.lot=Ki(1)[0],Ti(6,[...kc().slice(-2),...vu(Zs),...Vc()])):i==="taste"?(Ft="entrance",Si=Cc,kt(6)):i==="curbside"?(Ft="entrance",Ti(6,Vc())):i==="drive"?Ti(5,vu()):kt(1);Np()}catch(i){console.error(i),Sn.hidden=!0;let e=document.createElement("section");e.id="failure",e.innerHTML="<h2>Source <i>Coco</i></h2><p>Open this journey in a browser with WebGL 2 enabled.</p><button>Try again</button>",e.querySelector("button").onclick=()=>location.reload(),Pt("loading")?.remove(),document.body.append(e)}}sa.addEventListener("webglcontextlost",i=>i.preventDefault());sa.addEventListener("webglcontextrestored",()=>st?.resize());Uy();})();
