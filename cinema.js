(()=>{var yp=0,tu=1,vp=2;var Tf=1,wl=2,wi=3,kn=0,ln=1,vt=2,ts=0,cr=1,nu=2,iu=3,su=4,bp=5,Ts=100,Mp=101,Sp=102,wp=103,Tp=104,Ap=200,Ep=201,Rp=202,Cp=203,oc=204,ac=205,Ip=206,Pp=207,Lp=208,Dp=209,Np=210,Up=211,Fp=212,Op=213,Bp=214,cc=0,lc=1,hc=2,fr=3,uc=4,fc=5,dc=6,pc=7,Tl=0,zp=1,kp=2,ns=0,Vp=1,Hp=2,Gp=3,Al=4,Wp=5,Xp=6,qp=7,ru="attached",Yp="detached",Af=300,dr=301,pr=302,mc=303,gc=304,t0=306,_n=1e3,ii=1001,ho=1002,hn=1003,El=1004;var rr=1005;var kt=1006,io=1007;var si=1008;var Ci=1009,Ef=1010,Rf=1011,uo=1012,Rl=1013,Ii=1014,mn=1015,Wn=1016,Cl=1017,Il=1018,mr=1020,Cf=35902,If=1021,Pf=1022,Bn=1023,Lf=1024,Df=1025,lr=1026,gr=1027,Pl=1028,Ll=1029,Nf=1030,Dl=1031;var Nl=1033,va=33776,ba=33777,Ma=33778,Sa=33779,xc=35840,_c=35841,yc=35842,vc=35843,bc=36196,Mc=37492,Sc=37496,wc=37808,Tc=37809,Ac=37810,Ec=37811,Rc=37812,Cc=37813,Ic=37814,Pc=37815,Lc=37816,Dc=37817,Nc=37818,Uc=37819,Fc=37820,Oc=37821,wa=36492,Bc=36494,zc=36495,Uf=36283,kc=36284,Vc=36285,Hc=36286;var xr=2300,_r=2301,T0=2302,ou=2400,au=2401,cu=2402,Zp=2500;var Ff=0,n0=1,Eo=2,Kp=3200,jp=3201;var Ul=0,Jp=1,Qi="",gt="srgb",sn="srgb-linear",i0="linear",St="srgb";var Ws=7680;var lu=519,$p=512,Qp=513,e1=514,Of=515,t1=516,n1=517,i1=518,s1=519,Gc=35044,Ns=35048;var hu="300 es",Ei=2e3,Ta=2001,is=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],uu=1234567,so=Math.PI/180,yr=180/Math.PI;function zn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function zt(i,e,t){return Math.max(e,Math.min(t,i))}function Fl(i,e){return(i%e+e)%e}function r1(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function o1(i,e,t){return i!==e?(t-i)/(e-i):0}function ro(i,e,t){return(1-t)*i+t*e}function a1(i,e,t,n){return ro(i,e,1-Math.exp(-t*n))}function c1(i,e=1){return e-Math.abs(Fl(i,e*2)-e)}function l1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function h1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function u1(i,e){return i+Math.floor(Math.random()*(e-i+1))}function f1(i,e){return i+Math.random()*(e-i)}function d1(i){return i*(.5-Math.random())}function p1(i){i!==void 0&&(uu=i);let e=uu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function m1(i){return i*so}function g1(i){return i*yr}function x1(i){return(i&i-1)===0&&i!==0}function _1(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function y1(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function v1(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ni(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Mt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ni={DEG2RAD:so,RAD2DEG:yr,generateUUID:zn,clamp:zt,euclideanModulo:Fl,mapLinear:r1,inverseLerp:o1,lerp:ro,damp:a1,pingpong:c1,smoothstep:l1,smootherstep:h1,randInt:u1,randFloat:f1,randFloatSpread:d1,seededRandom:p1,degToRad:m1,radToDeg:g1,isPowerOfTwo:x1,ceilPowerOfTwo:_1,floorPowerOfTwo:y1,setQuaternionFromProperEuler:v1,normalize:Mt,denormalize:ni},Re=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},st=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],v=s[1],y=s[4],_=s[7],C=s[2],E=s[5],T=s[8];return r[0]=o*x+a*v+c*C,r[3]=o*m+a*y+c*E,r[6]=o*p+a*_+c*T,r[1]=l*x+h*v+u*C,r[4]=l*m+h*y+u*E,r[7]=l*p+h*_+u*T,r[2]=f*x+d*v+g*C,r[5]=f*m+d*y+g*E,r[8]=f*p+d*_+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*l-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(A0.makeScale(e,t)),this}rotate(e){return this.premultiply(A0.makeRotation(-e)),this}translate(e,t){return this.premultiply(A0.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},A0=new st;function Bf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function fo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function b1(){let i=fo("canvas");return i.style.display="block",i}var fu={};function to(i){i in fu||(fu[i]=!0,console.warn(i))}function M1(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function S1(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function w1(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var dt={enabled:!0,workingColorSpace:sn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===St&&(i.r=Ri(i.r),i.g=Ri(i.g),i.b=Ri(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===St&&(i.r=hr(i.r),i.g=hr(i.g),i.b=hr(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Qi?i0:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var du=[.64,.33,.3,.6,.15,.06],pu=[.2126,.7152,.0722],mu=[.3127,.329],gu=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xu=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);dt.define({[sn]:{primaries:du,whitePoint:mu,transfer:i0,toXYZ:gu,fromXYZ:xu,luminanceCoefficients:pu,workingColorSpaceConfig:{unpackColorSpace:gt},outputColorSpaceConfig:{drawingBufferColorSpace:gt}},[gt]:{primaries:du,whitePoint:mu,transfer:St,toXYZ:gu,fromXYZ:xu,luminanceCoefficients:pu,outputColorSpaceConfig:{drawingBufferColorSpace:gt}}});var Xs,Wc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Xs===void 0&&(Xs=fo("canvas")),Xs.width=e.width,Xs.height=e.height;let n=Xs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Xs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ri(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ri(t[n]/255)*255):t[n]=Ri(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},T1=0,Aa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:T1++}),this.uuid=zn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(E0(s[o].image)):r.push(E0(s[o]))}else r=E0(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function E0(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var A1=0,nn=class i extends is{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ii,s=ii,r=kt,o=si,a=Bn,c=Ci,l=i.DEFAULT_ANISOTROPY,h=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:A1++}),this.uuid=zn(),this.name="",this.source=new Aa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Af)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _n:e.x=e.x-Math.floor(e.x);break;case ii:e.x=e.x<0?0:1;break;case ho:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _n:e.y=e.y-Math.floor(e.y);break;case ii:e.y=e.y<0?0:1;break;case ho:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Af;nn.DEFAULT_ANISOTROPY=1;var _t=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,_=(d+1)/2,C=(p+1)/2,E=(h+f)/4,T=(u+x)/4,A=(g+m)/4;return y>_&&y>C?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=E/n,r=T/n):_>C?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=E/s,r=A/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=T/r,s=A/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xc=class extends is{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new nn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Aa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ri=class extends Xc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ea=class extends nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var qc=class extends nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var at=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let m=1-a,p=c*f+l*d+h*g+u*x,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let C=Math.sqrt(y),E=Math.atan2(C,p*v);m=Math.sin(m*E)/C,a=Math.sin(a*E)/C}let _=a*v;if(c=c*m+f*_,l=l*m+d*_,h=h*m+g*_,u=u*m+x*_,m===1-a){let C=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=C,l*=C,h*=C,u*=C}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-a*d,e[t+2]=l*g+h*d+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(zt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_u.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_u.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return R0.copy(this).projectOnVector(e),this.sub(R0)}reflect(e){return this.sub(R0.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},R0=new U,_u=new at,Vn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Qn):Qn.fromBufferAttribute(r,o),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wo.copy(n.boundingBox)),Wo.applyMatrix4(e.matrixWorld),this.union(Wo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Yr),Xo.subVectors(this.max,Yr),qs.subVectors(e.a,Yr),Ys.subVectors(e.b,Yr),Zs.subVectors(e.c,Yr),Yi.subVectors(Ys,qs),Zi.subVectors(Zs,Ys),_s.subVectors(qs,Zs);let t=[0,-Yi.z,Yi.y,0,-Zi.z,Zi.y,0,-_s.z,_s.y,Yi.z,0,-Yi.x,Zi.z,0,-Zi.x,_s.z,0,-_s.x,-Yi.y,Yi.x,0,-Zi.y,Zi.x,0,-_s.y,_s.x,0];return!C0(t,qs,Ys,Zs,Xo)||(t=[1,0,0,0,1,0,0,0,1],!C0(t,qs,Ys,Zs,Xo))?!1:(qo.crossVectors(Yi,Zi),t=[qo.x,qo.y,qo.z],C0(t,qs,Ys,Zs,Xo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},_i=[new U,new U,new U,new U,new U,new U,new U,new U],Qn=new U,Wo=new Vn,qs=new U,Ys=new U,Zs=new U,Yi=new U,Zi=new U,_s=new U,Yr=new U,Xo=new U,qo=new U,ys=new U;function C0(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ys.fromArray(i,r);let a=s.x*Math.abs(ys.x)+s.y*Math.abs(ys.y)+s.z*Math.abs(ys.z),c=e.dot(ys),l=t.dot(ys),h=n.dot(ys);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var E1=new Vn,Zr=new U,I0=new U,Tn=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):E1.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zr.subVectors(e,this.center);let t=Zr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Zr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(I0.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zr.copy(e.center).add(I0)),this.expandByPoint(Zr.copy(e.center).sub(I0))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},yi=new U,P0=new U,Yo=new U,Ki=new U,L0=new U,Zo=new U,D0=new U,vr=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yi.copy(this.origin).addScaledVector(this.direction,t),yi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){P0.copy(e).add(t).multiplyScalar(.5),Yo.copy(t).sub(e).normalize(),Ki.copy(this.origin).sub(P0);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Yo),a=Ki.dot(this.direction),c=-Ki.dot(Yo),l=Ki.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(P0).addScaledVector(Yo,f),d}intersectSphere(e,t){yi.subVectors(e.center,this.origin);let n=yi.dot(this.direction),s=yi.dot(yi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,yi)!==null}intersectTriangle(e,t,n,s,r){L0.subVectors(t,e),Zo.subVectors(n,e),D0.crossVectors(L0,Zo);let o=this.direction.dot(D0),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ki.subVectors(this.origin,e);let c=a*this.direction.dot(Zo.crossVectors(Ki,Zo));if(c<0)return null;let l=a*this.direction.dot(L0.cross(Ki));if(l<0||c+l>o)return null;let h=-a*Ki.dot(D0);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$e=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,f,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,f,d,g,x,m)}set(e,t,n,s,r,o,a,c,l,h,u,f,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ks.setFromMatrixColumn(e,0).length(),r=1/Ks.setFromMatrixColumn(e,1).length(),o=1/Ks.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f-x*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(R1,e,C1)}lookAt(e,t,n){let s=this.elements;return Sn.subVectors(e,t),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),ji.crossVectors(n,Sn),ji.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),ji.crossVectors(n,Sn)),ji.normalize(),Ko.crossVectors(Sn,ji),s[0]=ji.x,s[4]=Ko.x,s[8]=Sn.x,s[1]=ji.y,s[5]=Ko.y,s[9]=Sn.y,s[2]=ji.z,s[6]=Ko.z,s[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],v=n[3],y=n[7],_=n[11],C=n[15],E=s[0],T=s[4],A=s[8],S=s[12],b=s[1],P=s[5],F=s[9],L=s[13],N=s[2],V=s[6],z=s[10],W=s[14],G=s[3],te=s[7],le=s[11],Me=s[15];return r[0]=o*E+a*b+c*N+l*G,r[4]=o*T+a*P+c*V+l*te,r[8]=o*A+a*F+c*z+l*le,r[12]=o*S+a*L+c*W+l*Me,r[1]=h*E+u*b+f*N+d*G,r[5]=h*T+u*P+f*V+d*te,r[9]=h*A+u*F+f*z+d*le,r[13]=h*S+u*L+f*W+d*Me,r[2]=g*E+x*b+m*N+p*G,r[6]=g*T+x*P+m*V+p*te,r[10]=g*A+x*F+m*z+p*le,r[14]=g*S+x*L+m*W+p*Me,r[3]=v*E+y*b+_*N+C*G,r[7]=v*T+y*P+_*V+C*te,r[11]=v*A+y*F+_*z+C*le,r[15]=v*S+y*L+_*W+C*Me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+x*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+t*l*u-t*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-t*c*u+t*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],v=u*m*l-x*f*l+x*c*d-a*m*d-u*c*p+a*f*p,y=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,_=h*x*l-g*u*l+g*a*d-o*x*d-h*a*p+o*u*p,C=g*u*c-h*x*c-g*a*f+o*x*f+h*a*m-o*u*m,E=t*v+n*y+s*_+r*C;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/E;return e[0]=v*T,e[1]=(x*f*r-u*m*r-x*s*d+n*m*d+u*s*p-n*f*p)*T,e[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*p+n*c*p)*T,e[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*T,e[4]=y*T,e[5]=(h*m*r-g*f*r+g*s*d-t*m*d-h*s*p+t*f*p)*T,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*T,e[7]=(o*f*r-h*c*r+h*s*l-t*f*l-o*s*d+t*c*d)*T,e[8]=_*T,e[9]=(g*u*r-h*x*r-g*n*d+t*x*d+h*n*p-t*u*p)*T,e[10]=(o*x*r-g*a*r+g*n*l-t*x*l-o*n*p+t*a*p)*T,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*d-t*a*d)*T,e[12]=C*T,e[13]=(h*x*s-g*u*s+g*n*f-t*x*f-h*n*m+t*u*m)*T,e[14]=(g*a*s-o*x*s-g*n*c+t*x*c+o*n*m-t*a*m)*T,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*f+t*a*f)*T,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,v=c*l,y=c*h,_=c*u,C=n.x,E=n.y,T=n.z;return s[0]=(1-(x+p))*C,s[1]=(d+_)*C,s[2]=(g-y)*C,s[3]=0,s[4]=(d-_)*E,s[5]=(1-(f+p))*E,s[6]=(m+v)*E,s[7]=0,s[8]=(g+y)*T,s[9]=(m-v)*T,s[10]=(1-(f+x))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ks.set(s[0],s[1],s[2]).length(),o=Ks.set(s[4],s[5],s[6]).length(),a=Ks.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ei.copy(this);let l=1/r,h=1/o,u=1/a;return ei.elements[0]*=l,ei.elements[1]*=l,ei.elements[2]*=l,ei.elements[4]*=h,ei.elements[5]*=h,ei.elements[6]*=h,ei.elements[8]*=u,ei.elements[9]*=u,ei.elements[10]*=u,t.setFromRotationMatrix(ei),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Ei){let c=this.elements,l=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),d,g;if(a===Ei)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ta)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Ei){let c=this.elements,l=1/(t-e),h=1/(n-s),u=1/(o-r),f=(t+e)*l,d=(n+s)*h,g,x;if(a===Ei)g=(o+r)*u,x=-2*u;else if(a===Ta)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ks=new U,ei=new $e,R1=new U(0,0,0),C1=new U(1,1,1),ji=new U,Ko=new U,Sn=new U,yu=new $e,vu=new at,Ft=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(zt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-zt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(zt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vu.setFromEuler(this),this.setFromQuaternion(vu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ft.DEFAULT_ORDER="XYZ";var Ra=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},I1=0,bu=new U,js=new at,vi=new $e,jo=new U,Kr=new U,P1=new U,L1=new at,Mu=new U(1,0,0),Su=new U(0,1,0),wu=new U(0,0,1),Tu={type:"added"},D1={type:"removed"},Js={type:"childadded",child:null},N0={type:"childremoved",child:null},bt=class i extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:I1++}),this.uuid=zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new Ft,n=new at,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $e},normalMatrix:{value:new st}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.multiply(js),this}rotateOnWorldAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.premultiply(js),this}rotateX(e){return this.rotateOnAxis(Mu,e)}rotateY(e){return this.rotateOnAxis(Su,e)}rotateZ(e){return this.rotateOnAxis(wu,e)}translateOnAxis(e,t){return bu.copy(e).applyQuaternion(this.quaternion),this.position.add(bu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mu,e)}translateY(e){return this.translateOnAxis(Su,e)}translateZ(e){return this.translateOnAxis(wu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?jo.copy(e):jo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(Kr,jo,this.up):vi.lookAt(jo,Kr,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),js.setFromRotationMatrix(vi),this.quaternion.premultiply(js.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tu),Js.child=e,this.dispatchEvent(Js),Js.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(D1),N0.child=e,this.dispatchEvent(N0),N0.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tu),Js.child=e,this.dispatchEvent(Js),Js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,e,P1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,L1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};bt.DEFAULT_UP=new U(0,1,0);bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ti=new U,bi=new U,U0=new U,Mi=new U,$s=new U,Qs=new U,Au=new U,F0=new U,O0=new U,B0=new U,z0=new _t,k0=new _t,V0=new _t,As=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ti.subVectors(e,t),s.cross(ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ti.subVectors(s,t),bi.subVectors(n,t),U0.subVectors(e,t);let o=ti.dot(ti),a=ti.dot(bi),c=ti.dot(U0),l=bi.dot(bi),h=bi.dot(U0),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Mi.x),c.addScaledVector(o,Mi.y),c.addScaledVector(a,Mi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return z0.setScalar(0),k0.setScalar(0),V0.setScalar(0),z0.fromBufferAttribute(e,t),k0.fromBufferAttribute(e,n),V0.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(z0,r.x),o.addScaledVector(k0,r.y),o.addScaledVector(V0,r.z),o}static isFrontFacing(e,t,n,s){return ti.subVectors(n,t),bi.subVectors(e,t),ti.cross(bi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ti.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),ti.cross(bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;$s.subVectors(s,n),Qs.subVectors(r,n),F0.subVectors(e,n);let c=$s.dot(F0),l=Qs.dot(F0);if(c<=0&&l<=0)return t.copy(n);O0.subVectors(e,s);let h=$s.dot(O0),u=Qs.dot(O0);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector($s,o);B0.subVectors(e,r);let d=$s.dot(B0),g=Qs.dot(B0);if(g>=0&&d<=g)return t.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Qs,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Au.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(Au,a);let p=1/(m+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector($s,o).addScaledVector(Qs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},Jo={h:0,s:0,l:0};function H0(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=dt.workingColorSpace){if(e=Fl(e,1),t=zt(t,0,1),n=zt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=H0(o,r,e+1/3),this.g=H0(o,r,e),this.b=H0(o,r,e-1/3)}return dt.toWorkingColorSpace(this,s),this}setStyle(e,t=gt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gt){let n=zf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}copyLinearToSRGB(e){return this.r=hr(e.r),this.g=hr(e.g),this.b=hr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gt){return dt.fromWorkingColorSpace(cn.copy(this),e),Math.round(zt(cn.r*255,0,255))*65536+Math.round(zt(cn.g*255,0,255))*256+Math.round(zt(cn.b*255,0,255))}getHexString(e=gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.fromWorkingColorSpace(cn.copy(this),t);let n=cn.r,s=cn.g,r=cn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.fromWorkingColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=gt){dt.fromWorkingColorSpace(cn.copy(this),e);let t=cn.r,n=cn.g,s=cn.b;return e!==gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ji),this.setHSL(Ji.h+e,Ji.s+t,Ji.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ji),e.getHSL(Jo);let n=ro(Ji.h,Jo.h,t),s=ro(Ji.s,Jo.s,t),r=ro(Ji.l,Jo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new ke;ke.NAMES=zf;var N1=0,yn=class extends is{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:N1++}),this.uuid=zn(),this.name="",this.blending=cr,this.side=kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oc,this.blendDst=ac,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ws,this.stencilZFail=Ws,this.stencilZPass=Ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==cr&&(n.blending=this.blending),this.side!==kn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==oc&&(n.blendSrc=this.blendSrc),this.blendDst!==ac&&(n.blendDst=this.blendDst),this.blendEquation!==Ts&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==fr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==lu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ws&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ws&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ws&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ht=class extends yn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ft,this.combine=Tl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ai=U1();function U1(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function F1(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=zt(i,-65504,65504),Ai.floatView[0]=i;let e=Ai.uint32View[0],t=e>>23&511;return Ai.baseTable[t]+((e&8388607)>>Ai.shiftTable[t])}function O1(i){let e=i>>10;return Ai.uint32View[0]=Ai.mantissaTable[Ai.offsetTable[e]+(i&1023)]+Ai.exponentTable[e],Ai.floatView[0]}var Ro={toHalfFloat:F1,fromHalfFloat:O1},Bt=new U,$o=new Re,Pt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Gc,this.updateRanges=[],this.gpuType=mn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)$o.fromBufferAttribute(this,t),$o.applyMatrix3(e),this.setXY(t,$o.x,$o.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ni(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ni(t,this.array)),t}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ni(t,this.array)),t}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ni(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ni(t,this.array)),t}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array),r=Mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Gc&&(e.usage=this.usage),e}};var Ca=class extends Pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ia=class extends Pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Xe=class extends Pt{constructor(e,t,n){super(new Float32Array(e),t,n)}},B1=0,On=new $e,G0=new bt,er=new U,wn=new Vn,jr=new Vn,tn=new U,ct=class i extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:B1++}),this.uuid=zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bf(e)?Ia:Ca)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,n){return On.makeTranslation(e,t,n),this.applyMatrix4(On),this}scale(e,t,n){return On.makeScale(e,t,n),this.applyMatrix4(On),this}lookAt(e){return G0.lookAt(e),G0.updateMatrix(),this.applyMatrix4(G0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(er).negate(),this.translate(er.x,er.y,er.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xe(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];jr.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(wn.min,jr.min),wn.expandByPoint(tn),tn.addVectors(wn.max,jr.max),wn.expandByPoint(tn)):(wn.expandByPoint(jr.min),wn.expandByPoint(jr.max))}wn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)tn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(tn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)tn.fromBufferAttribute(a,l),c&&(er.fromBufferAttribute(e,l),tn.add(er)),s=Math.max(s,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new U,c[A]=new U;let l=new U,h=new U,u=new U,f=new Re,d=new Re,g=new Re,x=new U,m=new U;function p(A,S,b){l.fromBufferAttribute(n,A),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,b),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(P),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(P),a[A].add(x),a[S].add(x),a[b].add(x),c[A].add(m),c[S].add(m),c[b].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let A=0,S=v.length;A<S;++A){let b=v[A],P=b.start,F=b.count;for(let L=P,N=P+F;L<N;L+=3)p(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let y=new U,_=new U,C=new U,E=new U;function T(A){C.fromBufferAttribute(s,A),E.copy(C);let S=a[A];y.copy(S),y.sub(C.multiplyScalar(C.dot(S))).normalize(),_.crossVectors(E,S);let P=_.dot(c[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,P)}for(let A=0,S=v.length;A<S;++A){let b=v[A],P=b.start,F=b.count;for(let L=P,N=P+F;L<N;L+=3)T(e.getX(L+0)),T(e.getX(L+1)),T(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,o=new U,a=new U,c=new U,l=new U,h=new U,u=new U;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)tn.fromBufferAttribute(e,t),tn.normalize(),e.setXYZ(t,tn.x,tn.y,tn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new Pt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Eu=new $e,vs=new vr,Qo=new Tn,Ru=new U,ea=new U,ta=new U,na=new U,W0=new U,ia=new U,Cu=new U,sa=new U,Tt=class extends bt{constructor(e=new ct,t=new Ht){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ia.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(W0.fromBufferAttribute(u,e),o?ia.addScaledVector(W0,h):ia.addScaledVector(W0.sub(t),h))}t.add(ia)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qo.copy(n.boundingSphere),Qo.applyMatrix4(r),vs.copy(e.ray).recast(e.near),!(Qo.containsPoint(vs.origin)===!1&&(vs.intersectSphere(Qo,Ru)===null||vs.origin.distanceToSquared(Ru)>(e.far-e.near)**2))&&(Eu.copy(r).invert(),vs.copy(e.ray).applyMatrix4(Eu),!(n.boundingBox!==null&&vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,vs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,C=y;_<C;_+=3){let E=a.getX(_),T=a.getX(_+1),A=a.getX(_+2);s=ra(this,p,e,n,l,h,u,E,T,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);s=ra(this,o,e,n,l,h,u,v,y,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,C=y;_<C;_+=3){let E=_,T=_+1,A=_+2;s=ra(this,p,e,n,l,h,u,E,T,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=m,y=m+1,_=m+2;s=ra(this,o,e,n,l,h,u,v,y,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function z1(i,e,t,n,s,r,o,a){let c;if(e.side===ln?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===kn,a),c===null)return null;sa.copy(a),sa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(sa);return l<t.near||l>t.far?null:{distance:l,point:sa.clone(),object:i}}function ra(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,ea),i.getVertexPosition(c,ta),i.getVertexPosition(l,na);let h=z1(i,e,t,n,ea,ta,na,Cu);if(h){let u=new U;As.getBarycoord(Cu,ea,ta,na,u),s&&(h.uv=As.getInterpolatedAttribute(s,a,c,l,u,new Re)),r&&(h.uv1=As.getInterpolatedAttribute(r,a,c,l,u,new Re)),o&&(h.normal=As.getInterpolatedAttribute(o,a,c,l,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new U,materialIndex:0};As.getNormal(ea,ta,na,f.normal),h.face=f,h.barycoord=u}return h}var An=class i extends ct{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(u,2));function g(x,m,p,v,y,_,C,E,T,A,S){let b=_/T,P=C/A,F=_/2,L=C/2,N=E/2,V=T+1,z=A+1,W=0,G=0,te=new U;for(let le=0;le<z;le++){let Me=le*P-L;for(let J=0;J<V;J++){let se=J*b-F;te[x]=se*v,te[m]=Me*y,te[p]=N,l.push(te.x,te.y,te.z),te[x]=0,te[m]=0,te[p]=E>0?1:-1,h.push(te.x,te.y,te.z),u.push(J/T),u.push(1-le/A),W+=1}}for(let le=0;le<A;le++)for(let Me=0;Me<T;Me++){let J=f+Me+V*le,se=f+Me+V*(le+1),H=f+(Me+1)+V*(le+1),j=f+(Me+1)+V*le;c.push(J,se,j),c.push(se,H,j),G+=6}a.addGroup(d,G,S),d+=G,f+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function br(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function pn(i){let e={};for(let t=0;t<i.length;t++){let n=br(i[t]);for(let s in n)e[s]=n[s]}return e}function k1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function kf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var V1={clone:br,merge:pn},H1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,G1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gt=class extends yn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=H1,this.fragmentShader=G1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=br(e.uniforms),this.uniformsGroups=k1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Mr=class extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=Ei}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},$i=new U,Iu=new Re,Pu=new Re,Kt=class extends Mr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=yr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(so*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yr*2*Math.atan(Math.tan(so*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($i.x,$i.y).multiplyScalar(-e/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($i.x,$i.y).multiplyScalar(-e/$i.z)}getViewSize(e,t){return this.getViewBounds(e,Iu,Pu),t.subVectors(Pu,Iu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(so*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},tr=-90,nr=1,Yc=class extends bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kt(tr,nr,e,t);s.layers=this.layers,this.add(s);let r=new Kt(tr,nr,e,t);r.layers=this.layers,this.add(r);let o=new Kt(tr,nr,e,t);o.layers=this.layers,this.add(o);let a=new Kt(tr,nr,e,t);a.layers=this.layers,this.add(a);let c=new Kt(tr,nr,e,t);c.layers=this.layers,this.add(c);let l=new Kt(tr,nr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ta)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Pa=class extends nn{constructor(e,t,n,s,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:dr,super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Zc=class extends ri{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Pa(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:kt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new An(5,5,5),r=new Gt({name:"CubemapFromEquirect",uniforms:br(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:ts});r.uniforms.tEquirect.value=t;let o=new Tt(s,r),a=t.minFilter;return t.minFilter===si&&(t.minFilter=kt),new Yc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},X0=new U,W1=new U,X1=new st,Ti=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=X0.subVectors(n,t).cross(W1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(X0),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||X1.getNormalMatrix(e),s=this.coplanarPoint(X0).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},bs=new Tn,oa=new U,po=class{constructor(e=new Ti,t=new Ti,n=new Ti,s=new Ti,r=new Ti,o=new Ti){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ei){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],x=s[10],m=s[11],p=s[12],v=s[13],y=s[14],_=s[15];if(n[0].setComponents(c-r,f-l,m-d,_-p).normalize(),n[1].setComponents(c+r,f+l,m+d,_+p).normalize(),n[2].setComponents(c+o,f+h,m+g,_+v).normalize(),n[3].setComponents(c-o,f-h,m-g,_-v).normalize(),n[4].setComponents(c-a,f-u,m-x,_-y).normalize(),t===Ei)n[5].setComponents(c+a,f+u,m+x,_+y).normalize();else if(t===Ta)n[5].setComponents(a,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(e){return bs.center.set(0,0,0),bs.radius=.7071067811865476,bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(oa.x=s.normal.x>0?e.max.x:e.min.x,oa.y=s.normal.y>0?e.max.y:e.min.y,oa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(oa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Vf(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function q1(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Et=class i extends ct{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let v=p*f-o;for(let y=0;y<l;y++){let _=y*u-r;g.push(_,-v,0),x.push(0,0,1),m.push(y/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){let y=v+l*p,_=v+l*(p+1),C=v+1+l*(p+1),E=v+1+l*p;d.push(y,_,E),d.push(_,C,E)}this.setIndex(d),this.setAttribute("position",new Xe(g,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Y1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Z1=`#ifdef USE_ALPHAHASH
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
#endif`,K1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,j1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,J1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Q1=`#ifdef USE_AOMAP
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
#endif`,em=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tm=`#ifdef USE_BATCHING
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
#endif`,nm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,im=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,om=`#ifdef USE_IRIDESCENCE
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
#endif`,am=`#ifdef USE_BUMPMAP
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
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,dm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,pm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,mm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,gm=`#define PI 3.141592653589793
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
} // validated`,xm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_m=`vec3 transformedNormal = objectNormal;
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
#endif`,ym=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sm="gl_FragColor = linearToOutputTexel( gl_FragColor );",wm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tm=`#ifdef USE_ENVMAP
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
#endif`,Am=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Em=`#ifdef USE_ENVMAP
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
#endif`,Rm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Im=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nm=`#ifdef USE_GRADIENTMAP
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
}`,Um=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bm=`uniform bool receiveShadow;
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
#endif`,zm=`#ifdef USE_ENVMAP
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
#endif`,km=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wm=`PhysicalMaterial material;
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
#endif`,Xm=`struct PhysicalMaterial {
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
}`,qm=`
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
#endif`,Ym=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Km=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$m=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,e2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,t2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,n2=`#if defined( USE_POINTS_UV )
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
#endif`,i2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,s2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,r2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,o2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,a2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c2=`#ifdef USE_MORPHTARGETS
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
#endif`,l2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,u2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,f2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,m2=`#ifdef USE_NORMALMAP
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
#endif`,g2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,x2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,y2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,v2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,b2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,M2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,S2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,w2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,T2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,A2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,E2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,R2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,P2=`float getShadowMask() {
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
}`,L2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,D2=`#ifdef USE_SKINNING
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
#endif`,N2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,U2=`#ifdef USE_SKINNING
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
#endif`,F2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,O2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,B2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,z2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,k2=`#ifdef USE_TRANSMISSION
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
#endif`,V2=`#ifdef USE_TRANSMISSION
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
#endif`,H2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,q2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Y2=`uniform sampler2D t2D;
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
}`,Z2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,j2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$2=`#include <common>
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
}`,Q2=`#if DEPTH_PACKING == 3200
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
}`,e3=`#define DISTANCE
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
}`,t3=`#define DISTANCE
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
}`,n3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,i3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s3=`uniform float scale;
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
}`,r3=`uniform vec3 diffuse;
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
}`,o3=`#include <common>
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
}`,a3=`uniform vec3 diffuse;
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
}`,c3=`#define LAMBERT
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
}`,l3=`#define LAMBERT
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
}`,h3=`#define MATCAP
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
}`,u3=`#define MATCAP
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
}`,f3=`#define NORMAL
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
}`,d3=`#define NORMAL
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
}`,p3=`#define PHONG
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
}`,m3=`#define PHONG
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
}`,g3=`#define STANDARD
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
}`,x3=`#define STANDARD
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
}`,_3=`#define TOON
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
}`,y3=`#define TOON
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
}`,v3=`uniform float size;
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
}`,b3=`uniform vec3 diffuse;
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
}`,M3=`#include <common>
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
}`,S3=`uniform vec3 color;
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
}`,w3=`uniform float rotation;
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
}`,T3=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:Y1,alphahash_pars_fragment:Z1,alphamap_fragment:K1,alphamap_pars_fragment:j1,alphatest_fragment:J1,alphatest_pars_fragment:$1,aomap_fragment:Q1,aomap_pars_fragment:em,batching_pars_vertex:tm,batching_vertex:nm,begin_vertex:im,beginnormal_vertex:sm,bsdfs:rm,iridescence_fragment:om,bumpmap_pars_fragment:am,clipping_planes_fragment:cm,clipping_planes_pars_fragment:lm,clipping_planes_pars_vertex:hm,clipping_planes_vertex:um,color_fragment:fm,color_pars_fragment:dm,color_pars_vertex:pm,color_vertex:mm,common:gm,cube_uv_reflection_fragment:xm,defaultnormal_vertex:_m,displacementmap_pars_vertex:ym,displacementmap_vertex:vm,emissivemap_fragment:bm,emissivemap_pars_fragment:Mm,colorspace_fragment:Sm,colorspace_pars_fragment:wm,envmap_fragment:Tm,envmap_common_pars_fragment:Am,envmap_pars_fragment:Em,envmap_pars_vertex:Rm,envmap_physical_pars_fragment:zm,envmap_vertex:Cm,fog_vertex:Im,fog_pars_vertex:Pm,fog_fragment:Lm,fog_pars_fragment:Dm,gradientmap_pars_fragment:Nm,lightmap_pars_fragment:Um,lights_lambert_fragment:Fm,lights_lambert_pars_fragment:Om,lights_pars_begin:Bm,lights_toon_fragment:km,lights_toon_pars_fragment:Vm,lights_phong_fragment:Hm,lights_phong_pars_fragment:Gm,lights_physical_fragment:Wm,lights_physical_pars_fragment:Xm,lights_fragment_begin:qm,lights_fragment_maps:Ym,lights_fragment_end:Zm,logdepthbuf_fragment:Km,logdepthbuf_pars_fragment:jm,logdepthbuf_pars_vertex:Jm,logdepthbuf_vertex:$m,map_fragment:Qm,map_pars_fragment:e2,map_particle_fragment:t2,map_particle_pars_fragment:n2,metalnessmap_fragment:i2,metalnessmap_pars_fragment:s2,morphinstance_vertex:r2,morphcolor_vertex:o2,morphnormal_vertex:a2,morphtarget_pars_vertex:c2,morphtarget_vertex:l2,normal_fragment_begin:h2,normal_fragment_maps:u2,normal_pars_fragment:f2,normal_pars_vertex:d2,normal_vertex:p2,normalmap_pars_fragment:m2,clearcoat_normal_fragment_begin:g2,clearcoat_normal_fragment_maps:x2,clearcoat_pars_fragment:_2,iridescence_pars_fragment:y2,opaque_fragment:v2,packing:b2,premultiplied_alpha_fragment:M2,project_vertex:S2,dithering_fragment:w2,dithering_pars_fragment:T2,roughnessmap_fragment:A2,roughnessmap_pars_fragment:E2,shadowmap_pars_fragment:R2,shadowmap_pars_vertex:C2,shadowmap_vertex:I2,shadowmask_pars_fragment:P2,skinbase_vertex:L2,skinning_pars_vertex:D2,skinning_vertex:N2,skinnormal_vertex:U2,specularmap_fragment:F2,specularmap_pars_fragment:O2,tonemapping_fragment:B2,tonemapping_pars_fragment:z2,transmission_fragment:k2,transmission_pars_fragment:V2,uv_pars_fragment:H2,uv_pars_vertex:G2,uv_vertex:W2,worldpos_vertex:X2,background_vert:q2,background_frag:Y2,backgroundCube_vert:Z2,backgroundCube_frag:K2,cube_vert:j2,cube_frag:J2,depth_vert:$2,depth_frag:Q2,distanceRGBA_vert:e3,distanceRGBA_frag:t3,equirect_vert:n3,equirect_frag:i3,linedashed_vert:s3,linedashed_frag:r3,meshbasic_vert:o3,meshbasic_frag:a3,meshlambert_vert:c3,meshlambert_frag:l3,meshmatcap_vert:h3,meshmatcap_frag:u3,meshnormal_vert:f3,meshnormal_frag:d3,meshphong_vert:p3,meshphong_frag:m3,meshphysical_vert:g3,meshphysical_frag:x3,meshtoon_vert:_3,meshtoon_frag:y3,points_vert:v3,points_frag:b3,shadow_vert:M3,shadow_frag:S3,sprite_vert:w3,sprite_frag:T3},ze={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},ci={basic:{uniforms:pn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:pn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new ke(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:pn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:pn([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:pn([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new ke(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:pn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:pn([ze.points,ze.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:pn([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:pn([ze.common,ze.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:pn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:pn([ze.sprite,ze.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:pn([ze.common,ze.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:pn([ze.lights,ze.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};ci.physical={uniforms:pn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var aa={r:0,b:0,g:0},Ms=new Ft,A3=new $e;function E3(i,e,t,n,s,r,o){let a=new ke(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function x(v){let y=!1,_=g(v);_===null?p(a,c):_&&_.isColor&&(p(_,1),y=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,y){let _=g(y);_&&(_.isCubeTexture||_.mapping===t0)?(h===void 0&&(h=new Tt(new An(1,1,1),new Gt({name:"BackgroundCubeMaterial",uniforms:br(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ms.copy(y.backgroundRotation),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(A3.makeRotationFromEuler(Ms)),h.material.toneMapped=dt.getTransfer(_.colorSpace)!==St,(u!==_||f!==_.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Tt(new Et(2,2),new Gt({name:"BackgroundMaterial",uniforms:br(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=dt.getTransfer(_.colorSpace)!==St,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,y){v.getRGB(aa,kf(i)),n.buffers.color.setClear(aa.r,aa.g,aa.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:x,addToRenderList:m}}function R3(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(b,P,F,L,N){let V=!1,z=u(L,F,P);r!==z&&(r=z,l(r.object)),V=d(b,L,F,N),V&&g(b,L,F,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,_(b,P,F,L),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,P,F){let L=F.wireframe===!0,N=n[b.id];N===void 0&&(N={},n[b.id]=N);let V=N[P.id];V===void 0&&(V={},N[P.id]=V);let z=V[L];return z===void 0&&(z=f(c()),V[L]=z),z}function f(b){let P=[],F=[],L=[];for(let N=0;N<t;N++)P[N]=0,F[N]=0,L[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:L,object:b,attributes:{},index:null}}function d(b,P,F,L){let N=r.attributes,V=P.attributes,z=0,W=F.getAttributes();for(let G in W)if(W[G].location>=0){let le=N[G],Me=V[G];if(Me===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(Me=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(Me=b.instanceColor)),le===void 0||le.attribute!==Me||Me&&le.data!==Me.data)return!0;z++}return r.attributesNum!==z||r.index!==L}function g(b,P,F,L){let N={},V=P.attributes,z=0,W=F.getAttributes();for(let G in W)if(W[G].location>=0){let le=V[G];le===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(le=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(le=b.instanceColor));let Me={};Me.attribute=le,le&&le.data&&(Me.data=le.data),N[G]=Me,z++}r.attributes=N,r.attributesNum=z,r.index=L}function x(){let b=r.newAttributes;for(let P=0,F=b.length;P<F;P++)b[P]=0}function m(b){p(b,0)}function p(b,P){let F=r.newAttributes,L=r.enabledAttributes,N=r.attributeDivisors;F[b]=1,L[b]===0&&(i.enableVertexAttribArray(b),L[b]=1),N[b]!==P&&(i.vertexAttribDivisor(b,P),N[b]=P)}function v(){let b=r.newAttributes,P=r.enabledAttributes;for(let F=0,L=P.length;F<L;F++)P[F]!==b[F]&&(i.disableVertexAttribArray(F),P[F]=0)}function y(b,P,F,L,N,V,z){z===!0?i.vertexAttribIPointer(b,P,F,N,V):i.vertexAttribPointer(b,P,F,L,N,V)}function _(b,P,F,L){x();let N=L.attributes,V=F.getAttributes(),z=P.defaultAttributeValues;for(let W in V){let G=V[W];if(G.location>=0){let te=N[W];if(te===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(te=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(te=b.instanceColor)),te!==void 0){let le=te.normalized,Me=te.itemSize,J=e.get(te);if(J===void 0)continue;let se=J.buffer,H=J.type,j=J.bytesPerElement,K=H===i.INT||H===i.UNSIGNED_INT||te.gpuType===Rl;if(te.isInterleavedBufferAttribute){let q=te.data,pe=q.stride,Ee=te.offset;if(q.isInstancedInterleavedBuffer){for(let Te=0;Te<G.locationSize;Te++)p(G.location+Te,q.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Te=0;Te<G.locationSize;Te++)m(G.location+Te);i.bindBuffer(i.ARRAY_BUFFER,se);for(let Te=0;Te<G.locationSize;Te++)y(G.location+Te,Me/G.locationSize,H,le,pe*j,(Ee+Me/G.locationSize*Te)*j,K)}else{if(te.isInstancedBufferAttribute){for(let q=0;q<G.locationSize;q++)p(G.location+q,te.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let q=0;q<G.locationSize;q++)m(G.location+q);i.bindBuffer(i.ARRAY_BUFFER,se);for(let q=0;q<G.locationSize;q++)y(G.location+q,Me/G.locationSize,H,le,Me*j,Me/G.locationSize*q*j,K)}}else if(z!==void 0){let le=z[W];if(le!==void 0)switch(le.length){case 2:i.vertexAttrib2fv(G.location,le);break;case 3:i.vertexAttrib3fv(G.location,le);break;case 4:i.vertexAttrib4fv(G.location,le);break;default:i.vertexAttrib1fv(G.location,le)}}}}v()}function C(){A();for(let b in n){let P=n[b];for(let F in P){let L=P[F];for(let N in L)h(L[N].object),delete L[N];delete P[F]}delete n[b]}}function E(b){if(n[b.id]===void 0)return;let P=n[b.id];for(let F in P){let L=P[F];for(let N in L)h(L[N].object),delete L[N];delete P[F]}delete n[b.id]}function T(b){for(let P in n){let F=n[P];if(F[b.id]===void 0)continue;let L=F[b.id];for(let N in L)h(L[N].object),delete L[N];delete F[b.id]}}function A(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:S,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function C3(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function I3(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Bn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let A=T===Wn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Ci&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==mn&&!A)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:C,maxSamples:E}}function P3(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Ti,a=new st,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let v=r?0:n,y=v*4,_=p.clippingState||null;c.value=_,_=h(g,f,y,d);for(let C=0;C!==y;++C)_[C]=t[C];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,_=d;y!==x;++y,_+=4)o.copy(u[y]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function L3(i){let e=new WeakMap;function t(o,a){return a===mc?o.mapping=dr:a===gc&&(o.mapping=pr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===mc||a===gc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Zc(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Sr=class extends Mr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},or=4,Lu=[.125,.215,.35,.446,.526,.582],Es=20,q0=new Sr,Du=new ke,Y0=null,Z0=0,K0=0,j0=!1,ws=(1+Math.sqrt(5))/2,ir=1/ws,Nu=[new U(-ws,ir,0),new U(ws,ir,0),new U(-ir,0,ws),new U(ir,0,ws),new U(0,ws,-ir),new U(0,ws,ir),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],wr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Y0=this._renderer.getRenderTarget(),Z0=this._renderer.getActiveCubeFace(),K0=this._renderer.getActiveMipmapLevel(),j0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ou(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Y0,Z0,K0),this._renderer.xr.enabled=j0,e.scissorTest=!1,ca(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===dr||e.mapping===pr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Y0=this._renderer.getRenderTarget(),Z0=this._renderer.getActiveCubeFace(),K0=this._renderer.getActiveMipmapLevel(),j0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:kt,minFilter:kt,generateMipmaps:!1,type:Wn,format:Bn,colorSpace:sn,depthBuffer:!1},s=Uu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Uu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=D3(r)),this._blurMaterial=N3(r,e,t)}return s}_compileMaterial(e){let t=new Tt(this._lodPlanes[0],e);this._renderer.compile(t,q0)}_sceneToCubeUV(e,t,n,s){let a=new Kt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Du),h.toneMapping=ns,h.autoClear=!1;let d=new Ht({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),g=new Tt(new An,d),x=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,x=!0):(d.color.copy(Du),x=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):v===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let y=this._cubeSize;ca(s,v*y,p>2?y:0,y,y),h.setRenderTarget(s),x&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===dr||e.mapping===pr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ou()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Tt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;ca(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,q0)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Nu[(s-r-1)%Nu.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Tt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Es-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Es;m>Es&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Es}`);let p=[],v=0;for(let T=0;T<Es;++T){let A=T/x,S=Math.exp(-A*A/2);p.push(S),T===0?v+=S:T<m&&(v+=2*S)}for(let T=0;T<p.length;T++)p[T]=p[T]/v;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;let _=this._sizeLods[s],C=3*_*(s>y-or?s-y+or:0),E=4*(this._cubeSize-_);ca(t,C,E,3*_,2*_),c.setRenderTarget(t),c.render(u,q0)}};function D3(i){let e=[],t=[],n=[],s=i,r=i-or+1+Lu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-or?c=Lu[o-i+or-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*d),y=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let E=0;E<d;E++){let T=E%3*2/3-1,A=E>2?0:-1,S=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];v.set(S,x*g*E),y.set(f,m*g*E);let b=[E,E,E,E,E,E];_.set(b,p*g*E)}let C=new ct;C.setAttribute("position",new Pt(v,x)),C.setAttribute("uv",new Pt(y,m)),C.setAttribute("faceIndex",new Pt(_,p)),e.push(C),s>or&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Uu(i,e,t){let n=new ri(i,e,t);return n.texture.mapping=t0,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ca(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function N3(i,e,t){let n=new Float32Array(Es),s=new U(0,1,0);return new Gt({name:"SphericalGaussianBlur",defines:{n:Es,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ol(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function Fu(){return new Gt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ol(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function Ou(){return new Gt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ol(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ts,depthTest:!1,depthWrite:!1})}function Ol(){return`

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
	`}function U3(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===mc||c===gc,h=c===dr||c===pr;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new wr(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new wr(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function F3(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&to("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function O3(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)e.remove(x[m])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let x=d[g];for(let m=0,p=x.length;m<p;m++)e.update(x[m],i.ARRAY_BUFFER)}}function l(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let y=0,_=v.length;y<_;y+=3){let C=v[y+0],E=v[y+1],T=v[y+2];f.push(C,E,E,T,T,C)}}else if(g!==void 0){let v=g.array;x=g.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let C=y+0,E=y+1,T=y+2;f.push(C,E,E,T,T,C)}}else return;let m=new(Bf(f)?Ia:Ca)(f,1);m.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function B3(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=d[v]*x[v];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function z3(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function k3(i,e,t){let n=new WeakMap,s=new _t;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let S=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,C=1;_>e.maxTextureSize&&(C=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let E=new Float32Array(_*C*4*u),T=new Ea(E,_,C,u);T.type=mn,T.needsUpdate=!0;let A=y*4;for(let b=0;b<u;b++){let P=m[b],F=p[b],L=v[b],N=_*C*4*b;for(let V=0;V<P.count;V++){let z=V*A;d===!0&&(s.fromBufferAttribute(P,V),E[N+z+0]=s.x,E[N+z+1]=s.y,E[N+z+2]=s.z,E[N+z+3]=0),g===!0&&(s.fromBufferAttribute(F,V),E[N+z+4]=s.x,E[N+z+5]=s.y,E[N+z+6]=s.z,E[N+z+7]=0),x===!0&&(s.fromBufferAttribute(L,V),E[N+z+8]=s.x,E[N+z+9]=s.y,E[N+z+10]=s.z,E[N+z+11]=L.itemSize===4?s.w:1)}}f={count:u,texture:T,size:new Re(_,C)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function V3(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Tr=class extends nn{constructor(e,t,n,s,r,o,a,c,l,h=lr){if(h!==lr&&h!==gr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===lr&&(n=Ii),n===void 0&&h===gr&&(n=mr),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:hn,this.minFilter=c!==void 0?c:hn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Hf=new nn,Bu=new Tr(1,1),Gf=new Ea,Wf=new qc,Xf=new Pa,zu=[],ku=[],Vu=new Float32Array(16),Hu=new Float32Array(9),Gu=new Float32Array(4);function Lr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=zu[s];if(r===void 0&&(r=new Float32Array(s),zu[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function s0(i,e){let t=ku[e];t===void 0&&(t=new Int32Array(e),ku[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function H3(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function G3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2fv(this.addr,e),Jt(t,e)}}function W3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;i.uniform3fv(this.addr,e),Jt(t,e)}}function X3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4fv(this.addr,e),Jt(t,e)}}function q3(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(jt(t,n))return;Gu.set(n),i.uniformMatrix2fv(this.addr,!1,Gu),Jt(t,n)}}function Y3(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(jt(t,n))return;Hu.set(n),i.uniformMatrix3fv(this.addr,!1,Hu),Jt(t,n)}}function Z3(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(jt(t,n))return;Vu.set(n),i.uniformMatrix4fv(this.addr,!1,Vu),Jt(t,n)}}function K3(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function j3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2iv(this.addr,e),Jt(t,e)}}function J3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3iv(this.addr,e),Jt(t,e)}}function $3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4iv(this.addr,e),Jt(t,e)}}function Q3(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2uiv(this.addr,e),Jt(t,e)}}function tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3uiv(this.addr,e),Jt(t,e)}}function ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4uiv(this.addr,e),Jt(t,e)}}function ig(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Bu.compareFunction=Of,r=Bu):r=Hf,t.setTexture2D(e||r,s)}function sg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Wf,s)}function rg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Xf,s)}function og(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Gf,s)}function ag(i){switch(i){case 5126:return H3;case 35664:return G3;case 35665:return W3;case 35666:return X3;case 35674:return q3;case 35675:return Y3;case 35676:return Z3;case 5124:case 35670:return K3;case 35667:case 35671:return j3;case 35668:case 35672:return J3;case 35669:case 35673:return $3;case 5125:return Q3;case 36294:return eg;case 36295:return tg;case 36296:return ng;case 35678:case 36198:case 36298:case 36306:case 35682:return ig;case 35679:case 36299:case 36307:return sg;case 35680:case 36300:case 36308:case 36293:return rg;case 36289:case 36303:case 36311:case 36292:return og}}function cg(i,e){i.uniform1fv(this.addr,e)}function lg(i,e){let t=Lr(e,this.size,2);i.uniform2fv(this.addr,t)}function hg(i,e){let t=Lr(e,this.size,3);i.uniform3fv(this.addr,t)}function ug(i,e){let t=Lr(e,this.size,4);i.uniform4fv(this.addr,t)}function fg(i,e){let t=Lr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function dg(i,e){let t=Lr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function pg(i,e){let t=Lr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function mg(i,e){i.uniform1iv(this.addr,e)}function gg(i,e){i.uniform2iv(this.addr,e)}function xg(i,e){i.uniform3iv(this.addr,e)}function _g(i,e){i.uniform4iv(this.addr,e)}function yg(i,e){i.uniform1uiv(this.addr,e)}function vg(i,e){i.uniform2uiv(this.addr,e)}function bg(i,e){i.uniform3uiv(this.addr,e)}function Mg(i,e){i.uniform4uiv(this.addr,e)}function Sg(i,e,t){let n=this.cache,s=e.length,r=s0(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Hf,r[o])}function wg(i,e,t){let n=this.cache,s=e.length,r=s0(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Wf,r[o])}function Tg(i,e,t){let n=this.cache,s=e.length,r=s0(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Xf,r[o])}function Ag(i,e,t){let n=this.cache,s=e.length,r=s0(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Gf,r[o])}function Eg(i){switch(i){case 5126:return cg;case 35664:return lg;case 35665:return hg;case 35666:return ug;case 35674:return fg;case 35675:return dg;case 35676:return pg;case 5124:case 35670:return mg;case 35667:case 35671:return gg;case 35668:case 35672:return xg;case 35669:case 35673:return _g;case 5125:return yg;case 36294:return vg;case 36295:return bg;case 36296:return Mg;case 35678:case 36198:case 36298:case 36306:case 35682:return Sg;case 35679:case 36299:case 36307:return wg;case 35680:case 36300:case 36308:case 36293:return Tg;case 36289:case 36303:case 36311:case 36292:return Ag}}var Kc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ag(t.type)}},jc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Eg(t.type)}},Jc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},J0=/(\w+)(\])?(\[|\.)?/g;function Wu(i,e){i.seq.push(e),i.map[e.id]=e}function Rg(i,e,t){let n=i.name,s=n.length;for(J0.lastIndex=0;;){let r=J0.exec(n),o=J0.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Wu(t,l===void 0?new Kc(a,i,e):new jc(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Jc(a),Wu(t,u)),t=u}}}var ur=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Rg(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Xu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Cg=37297,Ig=0;function Pg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var qu=new st;function Lg(i){dt._getMatrix(qu,dt.workingColorSpace,i);let e=`mat3( ${qu.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case i0:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Yu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Pg(i.getShaderSource(e),o)}else return s}function Dg(i,e){let t=Lg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ng(i,e){let t;switch(e){case Vp:t="Linear";break;case Hp:t="Reinhard";break;case Gp:t="Cineon";break;case Al:t="ACESFilmic";break;case Xp:t="AgX";break;case qp:t="Neutral";break;case Wp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var la=new U;function Ug(){dt.getLuminanceCoefficients(la);let i=la.x.toFixed(4),e=la.y.toFixed(4),t=la.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(no).join(`
`)}function Og(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Bg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function no(i){return i!==""}function Zu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ku(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var zg=/^[ \t]*#include +<([\w\d./]+)>/gm;function $c(i){return i.replace(zg,Vg)}var kg=new Map;function Vg(i,e){let t=nt[e];if(t===void 0){let n=kg.get(e);if(n!==void 0)t=nt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return $c(t)}var Hg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ju(i){return i.replace(Hg,Gg)}function Gg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ju(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Wg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Tf?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===wl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===wi&&(e="SHADOWMAP_TYPE_VSM"),e}function Xg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case dr:case pr:e="ENVMAP_TYPE_CUBE";break;case t0:e="ENVMAP_TYPE_CUBE_UV";break}return e}function qg(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===pr&&(e="ENVMAP_MODE_REFRACTION"),e}function Yg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Tl:e="ENVMAP_BLENDING_MULTIPLY";break;case zp:e="ENVMAP_BLENDING_MIX";break;case kp:e="ENVMAP_BLENDING_ADD";break}return e}function Zg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Kg(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Wg(t),l=Xg(t),h=qg(t),u=Yg(t),f=Zg(t),d=Fg(t),g=Og(r),x=s.createProgram(),m,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(no).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(no).join(`
`),p.length>0&&(p+=`
`)):(m=[Ju(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(no).join(`
`),p=[Ju(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ns?"#define TONE_MAPPING":"",t.toneMapping!==ns?nt.tonemapping_pars_fragment:"",t.toneMapping!==ns?Ng("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,Dg("linearToOutputTexel",t.outputColorSpace),Ug(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(no).join(`
`)),o=$c(o),o=Zu(o,t),o=Ku(o,t),a=$c(a),a=Zu(a,t),a=Ku(a,t),o=ju(o),a=ju(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===hu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=v+m+o,_=v+p+a,C=Xu(s,s.VERTEX_SHADER,y),E=Xu(s,s.FRAGMENT_SHADER,_);s.attachShader(x,C),s.attachShader(x,E),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(P){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(x).trim(),L=s.getShaderInfoLog(C).trim(),N=s.getShaderInfoLog(E).trim(),V=!0,z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,C,E);else{let W=Yu(s,C,"vertex"),G=Yu(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+F+`
`+W+`
`+G)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(L===""||N==="")&&(z=!1);z&&(P.diagnostics={runnable:V,programLog:F,vertexShader:{log:L,prefix:m},fragmentShader:{log:N,prefix:p}})}s.deleteShader(C),s.deleteShader(E),A=new ur(s,x),S=Bg(s,x)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,Cg)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ig++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=E,this}var jg=0,Qc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new el(e),t.set(e,n)),n}},el=class{constructor(e){this.id=jg++,this.code=e,this.usedTimes=0}};function Jg(i,e,t,n,s,r,o){let a=new Ra,c=new Qc,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,b,P,F,L){let N=F.fog,V=L.geometry,z=S.isMeshStandardMaterial?F.environment:null,W=(S.isMeshStandardMaterial?t:e).get(S.envMap||z),G=W&&W.mapping===t0?W.image.height:null,te=g[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let le=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Me=le!==void 0?le.length:0,J=0;V.morphAttributes.position!==void 0&&(J=1),V.morphAttributes.normal!==void 0&&(J=2),V.morphAttributes.color!==void 0&&(J=3);let se,H,j,K;if(te){let Ze=ci[te];se=Ze.vertexShader,H=Ze.fragmentShader}else se=S.vertexShader,H=S.fragmentShader,c.update(S),j=c.getVertexShaderID(S),K=c.getFragmentShaderID(S);let q=i.getRenderTarget(),pe=i.state.buffers.depth.getReversed(),Ee=L.isInstancedMesh===!0,Te=L.isBatchedMesh===!0,Be=!!S.map,ne=!!S.matcap,O=!!W,R=!!S.aoMap,fe=!!S.lightMap,Q=!!S.bumpMap,xe=!!S.normalMap,_e=!!S.displacementMap,Ne=!!S.emissiveMap,we=!!S.metalnessMap,w=!!S.roughnessMap,M=S.anisotropy>0,D=S.clearcoat>0,X=S.dispersion>0,ie=S.iridescence>0,ee=S.sheen>0,Z=S.transmission>0,he=M&&!!S.anisotropyMap,ge=D&&!!S.clearcoatMap,Ie=D&&!!S.clearcoatNormalMap,re=D&&!!S.clearcoatRoughnessMap,ve=ie&&!!S.iridescenceMap,Ae=ie&&!!S.iridescenceThicknessMap,Fe=ee&&!!S.sheenColorMap,Le=ee&&!!S.sheenRoughnessMap,Ye=!!S.specularMap,Ge=!!S.specularColorMap,tt=!!S.specularIntensityMap,k=Z&&!!S.transmissionMap,Se=Z&&!!S.thicknessMap,$=!!S.gradientMap,de=!!S.alphaMap,Pe=S.alphaTest>0,De=!!S.alphaHash,Ke=!!S.extensions,pt=ns;S.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(pt=i.toneMapping);let lt={shaderID:te,shaderType:S.type,shaderName:S.name,vertexShader:se,fragmentShader:H,defines:S.defines,customVertexShaderID:j,customFragmentShaderID:K,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Te,batchingColor:Te&&L._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&L.instanceColor!==null,instancingMorph:Ee&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:q===null?i.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:sn,alphaToCoverage:!!S.alphaToCoverage,map:Be,matcap:ne,envMap:O,envMapMode:O&&W.mapping,envMapCubeUVHeight:G,aoMap:R,lightMap:fe,bumpMap:Q,normalMap:xe,displacementMap:f&&_e,emissiveMap:Ne,normalMapObjectSpace:xe&&S.normalMapType===Jp,normalMapTangentSpace:xe&&S.normalMapType===Ul,metalnessMap:we,roughnessMap:w,anisotropy:M,anisotropyMap:he,clearcoat:D,clearcoatMap:ge,clearcoatNormalMap:Ie,clearcoatRoughnessMap:re,dispersion:X,iridescence:ie,iridescenceMap:ve,iridescenceThicknessMap:Ae,sheen:ee,sheenColorMap:Fe,sheenRoughnessMap:Le,specularMap:Ye,specularColorMap:Ge,specularIntensityMap:tt,transmission:Z,transmissionMap:k,thicknessMap:Se,gradientMap:$,opaque:S.transparent===!1&&S.blending===cr&&S.alphaToCoverage===!1,alphaMap:de,alphaTest:Pe,alphaHash:De,combine:S.combine,mapUv:Be&&x(S.map.channel),aoMapUv:R&&x(S.aoMap.channel),lightMapUv:fe&&x(S.lightMap.channel),bumpMapUv:Q&&x(S.bumpMap.channel),normalMapUv:xe&&x(S.normalMap.channel),displacementMapUv:_e&&x(S.displacementMap.channel),emissiveMapUv:Ne&&x(S.emissiveMap.channel),metalnessMapUv:we&&x(S.metalnessMap.channel),roughnessMapUv:w&&x(S.roughnessMap.channel),anisotropyMapUv:he&&x(S.anisotropyMap.channel),clearcoatMapUv:ge&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Ie&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Le&&x(S.sheenRoughnessMap.channel),specularMapUv:Ye&&x(S.specularMap.channel),specularColorMapUv:Ge&&x(S.specularColorMap.channel),specularIntensityMapUv:tt&&x(S.specularIntensityMap.channel),transmissionMapUv:k&&x(S.transmissionMap.channel),thicknessMapUv:Se&&x(S.thicknessMap.channel),alphaMapUv:de&&x(S.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(xe||M),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!V.attributes.uv&&(Be||de),fog:!!N,useFog:S.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:pe,skinning:L.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:J,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:pt,decodeVideoTexture:Be&&S.map.isVideoTexture===!0&&dt.getTransfer(S.map.colorSpace)===St,decodeVideoTextureEmissive:Ne&&S.emissiveMap.isVideoTexture===!0&&dt.getTransfer(S.emissiveMap.colorSpace)===St,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===vt,flipSided:S.side===ln,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ke&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&S.extensions.multiDraw===!0||Te)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return lt.vertexUv1s=l.has(1),lt.vertexUv2s=l.has(2),lt.vertexUv3s=l.has(3),l.clear(),lt}function p(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let P in S.defines)b.push(P),b.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(v(b,S),y(b,S),b.push(i.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function v(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function y(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let b=g[S.type],P;if(b){let F=ci[b];P=V1.clone(F.uniforms)}else P=S.uniforms;return P}function C(S,b){let P;for(let F=0,L=h.length;F<L;F++){let N=h[F];if(N.cacheKey===b){P=N,++P.usedTimes;break}}return P===void 0&&(P=new Kg(i,b,S,r),h.push(P)),P}function E(S){if(--S.usedTimes===0){let b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function T(S){c.remove(S)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:C,releaseProgram:E,releaseShaderCache:T,programs:h,dispose:A}}function $g(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Qg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function $u(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Qu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,g,x,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||Qg),n.length>1&&n.sort(f||$u),s.length>1&&s.sort(f||$u)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function e4(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Qu,i.set(n,[o])):s>=r.length?(o=new Qu,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function t4(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new ke};break;case"SpotLight":t={position:new U,direction:new U,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function n4(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var i4=0;function s4(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function r4(i){let e=new t4,t=n4(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);let s=new U,r=new $e,o=new $e;function a(l){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,v=0,y=0,_=0,C=0,E=0,T=0;l.sort(s4);for(let S=0,b=l.length;S<b;S++){let P=l[S],F=P.color,L=P.intensity,N=P.distance,V=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=F.r*L,u+=F.g*L,f+=F.b*L;else if(P.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(P.sh.coefficients[z],L);T++}else if(P.isDirectionalLight){let z=e.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,G=t.get(P);G.shadowIntensity=W.intensity,G.shadowBias=W.bias,G.shadowNormalBias=W.normalBias,G.shadowRadius=W.radius,G.shadowMapSize=W.mapSize,n.directionalShadow[d]=G,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=P.shadow.matrix,v++}n.directional[d]=z,d++}else if(P.isSpotLight){let z=e.get(P);z.position.setFromMatrixPosition(P.matrixWorld),z.color.copy(F).multiplyScalar(L),z.distance=N,z.coneCos=Math.cos(P.angle),z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),z.decay=P.decay,n.spot[x]=z;let W=P.shadow;if(P.map&&(n.spotLightMap[C]=P.map,C++,W.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[x]=W.matrix,P.castShadow){let G=t.get(P);G.shadowIntensity=W.intensity,G.shadowBias=W.bias,G.shadowNormalBias=W.normalBias,G.shadowRadius=W.radius,G.shadowMapSize=W.mapSize,n.spotShadow[x]=G,n.spotShadowMap[x]=V,_++}x++}else if(P.isRectAreaLight){let z=e.get(P);z.color.copy(F).multiplyScalar(L),z.halfWidth.set(P.width*.5,0,0),z.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=z,m++}else if(P.isPointLight){let z=e.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),z.distance=P.distance,z.decay=P.decay,P.castShadow){let W=P.shadow,G=t.get(P);G.shadowIntensity=W.intensity,G.shadowBias=W.bias,G.shadowNormalBias=W.normalBias,G.shadowRadius=W.radius,G.shadowMapSize=W.mapSize,G.shadowCameraNear=W.camera.near,G.shadowCameraFar=W.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=P.shadow.matrix,y++}n.point[g]=z,g++}else if(P.isHemisphereLight){let z=e.get(P);z.skyColor.copy(P.color).multiplyScalar(L),z.groundColor.copy(P.groundColor).multiplyScalar(L),n.hemi[p]=z,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ze.LTC_FLOAT_1,n.rectAreaLTC2=ze.LTC_FLOAT_2):(n.rectAreaLTC1=ze.LTC_HALF_1,n.rectAreaLTC2=ze.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let A=n.hash;(A.directionalLength!==d||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==v||A.numPointShadows!==y||A.numSpotShadows!==_||A.numSpotMaps!==C||A.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+C-E,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,A.directionalLength=d,A.pointLength=g,A.spotLength=x,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=v,A.numPointShadows=y,A.numSpotShadows=_,A.numSpotMaps=C,A.numLightProbes=T,n.version=i4++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){let y=l[p];if(y.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(y.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function ef(i){let e=new r4(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function o4(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new ef(i),e.set(s,[a])):r>=o.length?(a=new ef(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var tl=class extends yn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Kp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},nl=class extends yn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},a4=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c4=`uniform sampler2D shadow_pass;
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
}`;function l4(i,e,t){let n=new po,s=new Re,r=new Re,o=new _t,a=new tl({depthPacking:jp}),c=new nl,l={},h=t.maxTextureSize,u={[kn]:ln,[ln]:kn,[vt]:vt},f=new Gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:a4,fragmentShader:c4}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new ct;g.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Tt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tf;let p=this.type;this.render=function(E,T,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let S=i.getRenderTarget(),b=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),F=i.state;F.setBlending(ts),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let L=p!==wi&&this.type===wi,N=p===wi&&this.type!==wi;for(let V=0,z=E.length;V<z;V++){let W=E[V],G=W.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let te=G.getFrameExtents();if(s.multiply(te),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/te.x),s.x=r.x*te.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/te.y),s.y=r.y*te.y,G.mapSize.y=r.y)),G.map===null||L===!0||N===!0){let Me=this.type!==wi?{minFilter:hn,magFilter:hn}:{};G.map!==null&&G.map.dispose(),G.map=new ri(s.x,s.y,Me),G.map.texture.name=W.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();let le=G.getViewportCount();for(let Me=0;Me<le;Me++){let J=G.getViewport(Me);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),F.viewport(o),G.updateMatrices(W,Me),n=G.getFrustum(),_(T,A,G.camera,W,this.type)}G.isPointLightShadow!==!0&&this.type===wi&&v(G,A),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,b,P)};function v(E,T){let A=e.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ri(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(T,null,A,f,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(T,null,A,d,x,null)}function y(E,T,A,S){let b=null,P=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)b=P;else if(b=A.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let F=b.uuid,L=T.uuid,N=l[F];N===void 0&&(N={},l[F]=N);let V=N[L];V===void 0&&(V=b.clone(),N[L]=V,T.addEventListener("dispose",C)),b=V}if(b.visible=T.visible,b.wireframe=T.wireframe,S===wi?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:u[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,A.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let F=i.properties.get(b);F.light=A}return b}function _(E,T,A,S,b){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===wi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);let L=e.update(E),N=E.material;if(Array.isArray(N)){let V=L.groups;for(let z=0,W=V.length;z<W;z++){let G=V[z],te=N[G.materialIndex];if(te&&te.visible){let le=y(E,te,S,b);E.onBeforeShadow(i,E,T,A,L,le,G),i.renderBufferDirect(A,null,L,le,E,G),E.onAfterShadow(i,E,T,A,L,le,G)}}}else if(N.visible){let V=y(E,N,S,b);E.onBeforeShadow(i,E,T,A,L,V,null),i.renderBufferDirect(A,null,L,V,E,null),E.onAfterShadow(i,E,T,A,L,V,null)}}let F=E.children;for(let L=0,N=F.length;L<N;L++)_(F[L],T,A,S,b)}function C(E){E.target.removeEventListener("dispose",C);for(let A in l){let S=l[A],b=E.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var h4={[cc]:lc,[hc]:dc,[uc]:pc,[fr]:fc,[lc]:cc,[dc]:hc,[pc]:uc,[fc]:fr};function u4(i,e){function t(){let k=!1,Se=new _t,$=null,de=new _t(0,0,0,0);return{setMask:function(Pe){$!==Pe&&!k&&(i.colorMask(Pe,Pe,Pe,Pe),$=Pe)},setLocked:function(Pe){k=Pe},setClear:function(Pe,De,Ke,pt,lt){lt===!0&&(Pe*=pt,De*=pt,Ke*=pt),Se.set(Pe,De,Ke,pt),de.equals(Se)===!1&&(i.clearColor(Pe,De,Ke,pt),de.copy(Se))},reset:function(){k=!1,$=null,de.set(-1,0,0,0)}}}function n(){let k=!1,Se=!1,$=null,de=null,Pe=null;return{setReversed:function(De){if(Se!==De){let Ke=e.get("EXT_clip_control");Se?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT);let pt=Pe;Pe=null,this.setClear(pt)}Se=De},getReversed:function(){return Se},setTest:function(De){De?q(i.DEPTH_TEST):pe(i.DEPTH_TEST)},setMask:function(De){$!==De&&!k&&(i.depthMask(De),$=De)},setFunc:function(De){if(Se&&(De=h4[De]),de!==De){switch(De){case cc:i.depthFunc(i.NEVER);break;case lc:i.depthFunc(i.ALWAYS);break;case hc:i.depthFunc(i.LESS);break;case fr:i.depthFunc(i.LEQUAL);break;case uc:i.depthFunc(i.EQUAL);break;case fc:i.depthFunc(i.GEQUAL);break;case dc:i.depthFunc(i.GREATER);break;case pc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}de=De}},setLocked:function(De){k=De},setClear:function(De){Pe!==De&&(Se&&(De=1-De),i.clearDepth(De),Pe=De)},reset:function(){k=!1,$=null,de=null,Pe=null,Se=!1}}}function s(){let k=!1,Se=null,$=null,de=null,Pe=null,De=null,Ke=null,pt=null,lt=null;return{setTest:function(Ze){k||(Ze?q(i.STENCIL_TEST):pe(i.STENCIL_TEST))},setMask:function(Ze){Se!==Ze&&!k&&(i.stencilMask(Ze),Se=Ze)},setFunc:function(Ze,et,ot){($!==Ze||de!==et||Pe!==ot)&&(i.stencilFunc(Ze,et,ot),$=Ze,de=et,Pe=ot)},setOp:function(Ze,et,ot){(De!==Ze||Ke!==et||pt!==ot)&&(i.stencilOp(Ze,et,ot),De=Ze,Ke=et,pt=ot)},setLocked:function(Ze){k=Ze},setClear:function(Ze){lt!==Ze&&(i.clearStencil(Ze),lt=Ze)},reset:function(){k=!1,Se=null,$=null,de=null,Pe=null,De=null,Ke=null,pt=null,lt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,y=null,_=null,C=null,E=null,T=new ke(0,0,0),A=0,S=!1,b=null,P=null,F=null,L=null,N=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,W=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(G)[1]),z=W>=1):G.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),z=W>=2);let te=null,le={},Me=i.getParameter(i.SCISSOR_BOX),J=i.getParameter(i.VIEWPORT),se=new _t().fromArray(Me),H=new _t().fromArray(J);function j(k,Se,$,de){let Pe=new Uint8Array(4),De=i.createTexture();i.bindTexture(k,De),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ke=0;Ke<$;Ke++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(Se,0,i.RGBA,1,1,de,0,i.RGBA,i.UNSIGNED_BYTE,Pe):i.texImage2D(Se+Ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pe);return De}let K={};K[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(i.DEPTH_TEST),o.setFunc(fr),Q(!1),xe(tu),q(i.CULL_FACE),R(ts);function q(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function pe(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function Ee(k,Se){return u[k]!==Se?(i.bindFramebuffer(k,Se),u[k]=Se,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Se),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Se),!0):!1}function Te(k,Se){let $=d,de=!1;if(k){$=f.get(Se),$===void 0&&($=[],f.set(Se,$));let Pe=k.textures;if($.length!==Pe.length||$[0]!==i.COLOR_ATTACHMENT0){for(let De=0,Ke=Pe.length;De<Ke;De++)$[De]=i.COLOR_ATTACHMENT0+De;$.length=Pe.length,de=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,de=!0);de&&i.drawBuffers($)}function Be(k){return g!==k?(i.useProgram(k),g=k,!0):!1}let ne={[Ts]:i.FUNC_ADD,[Mp]:i.FUNC_SUBTRACT,[Sp]:i.FUNC_REVERSE_SUBTRACT};ne[wp]=i.MIN,ne[Tp]=i.MAX;let O={[Ap]:i.ZERO,[Ep]:i.ONE,[Rp]:i.SRC_COLOR,[oc]:i.SRC_ALPHA,[Np]:i.SRC_ALPHA_SATURATE,[Lp]:i.DST_COLOR,[Ip]:i.DST_ALPHA,[Cp]:i.ONE_MINUS_SRC_COLOR,[ac]:i.ONE_MINUS_SRC_ALPHA,[Dp]:i.ONE_MINUS_DST_COLOR,[Pp]:i.ONE_MINUS_DST_ALPHA,[Up]:i.CONSTANT_COLOR,[Fp]:i.ONE_MINUS_CONSTANT_COLOR,[Op]:i.CONSTANT_ALPHA,[Bp]:i.ONE_MINUS_CONSTANT_ALPHA};function R(k,Se,$,de,Pe,De,Ke,pt,lt,Ze){if(k===ts){x===!0&&(pe(i.BLEND),x=!1);return}if(x===!1&&(q(i.BLEND),x=!0),k!==bp){if(k!==m||Ze!==S){if((p!==Ts||_!==Ts)&&(i.blendEquation(i.FUNC_ADD),p=Ts,_=Ts),Ze)switch(k){case cr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nu:i.blendFunc(i.ONE,i.ONE);break;case iu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case su:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nu:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case iu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case su:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}v=null,y=null,C=null,E=null,T.set(0,0,0),A=0,m=k,S=Ze}return}Pe=Pe||Se,De=De||$,Ke=Ke||de,(Se!==p||Pe!==_)&&(i.blendEquationSeparate(ne[Se],ne[Pe]),p=Se,_=Pe),($!==v||de!==y||De!==C||Ke!==E)&&(i.blendFuncSeparate(O[$],O[de],O[De],O[Ke]),v=$,y=de,C=De,E=Ke),(pt.equals(T)===!1||lt!==A)&&(i.blendColor(pt.r,pt.g,pt.b,lt),T.copy(pt),A=lt),m=k,S=!1}function fe(k,Se){k.side===vt?pe(i.CULL_FACE):q(i.CULL_FACE);let $=k.side===ln;Se&&($=!$),Q($),k.blending===cr&&k.transparent===!1?R(ts):R(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let de=k.stencilWrite;a.setTest(de),de&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Ne(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Q(k){b!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),b=k)}function xe(k){k!==yp?(q(i.CULL_FACE),k!==P&&(k===tu?i.cullFace(i.BACK):k===vp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pe(i.CULL_FACE),P=k}function _e(k){k!==F&&(z&&i.lineWidth(k),F=k)}function Ne(k,Se,$){k?(q(i.POLYGON_OFFSET_FILL),(L!==Se||N!==$)&&(i.polygonOffset(Se,$),L=Se,N=$)):pe(i.POLYGON_OFFSET_FILL)}function we(k){k?q(i.SCISSOR_TEST):pe(i.SCISSOR_TEST)}function w(k){k===void 0&&(k=i.TEXTURE0+V-1),te!==k&&(i.activeTexture(k),te=k)}function M(k,Se,$){$===void 0&&(te===null?$=i.TEXTURE0+V-1:$=te);let de=le[$];de===void 0&&(de={type:void 0,texture:void 0},le[$]=de),(de.type!==k||de.texture!==Se)&&(te!==$&&(i.activeTexture($),te=$),i.bindTexture(k,Se||K[k]),de.type=k,de.texture=Se)}function D(){let k=le[te];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function X(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ie(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ee(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Z(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function he(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ge(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ie(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function re(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ve(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ae(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Fe(k){se.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),se.copy(k))}function Le(k){H.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),H.copy(k))}function Ye(k,Se){let $=l.get(Se);$===void 0&&($=new WeakMap,l.set(Se,$));let de=$.get(k);de===void 0&&(de=i.getUniformBlockIndex(Se,k.name),$.set(k,de))}function Ge(k,Se){let de=l.get(Se).get(k);c.get(Se)!==de&&(i.uniformBlockBinding(Se,de,k.__bindingPointIndex),c.set(Se,de))}function tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},te=null,le={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,y=null,_=null,C=null,E=null,T=new ke(0,0,0),A=0,S=!1,b=null,P=null,F=null,L=null,N=null,se.set(0,0,i.canvas.width,i.canvas.height),H.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:q,disable:pe,bindFramebuffer:Ee,drawBuffers:Te,useProgram:Be,setBlending:R,setMaterial:fe,setFlipSided:Q,setCullFace:xe,setLineWidth:_e,setPolygonOffset:Ne,setScissorTest:we,activeTexture:w,bindTexture:M,unbindTexture:D,compressedTexImage2D:X,compressedTexImage3D:ie,texImage2D:ve,texImage3D:Ae,updateUBOMapping:Ye,uniformBlockBinding:Ge,texStorage2D:Ie,texStorage3D:re,texSubImage2D:ee,texSubImage3D:Z,compressedTexSubImage2D:he,compressedTexSubImage3D:ge,scissor:Fe,viewport:Le,reset:tt}}function tf(i,e,t,n){let s=f4(n);switch(t){case If:return i*e;case Lf:return i*e;case Df:return i*e*2;case Pl:return i*e/s.components*s.byteLength;case Ll:return i*e/s.components*s.byteLength;case Nf:return i*e*2/s.components*s.byteLength;case Dl:return i*e*2/s.components*s.byteLength;case Pf:return i*e*3/s.components*s.byteLength;case Bn:return i*e*4/s.components*s.byteLength;case Nl:return i*e*4/s.components*s.byteLength;case va:case ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ma:case Sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _c:case vc:return Math.max(i,16)*Math.max(e,8)/4;case xc:case yc:return Math.max(i,8)*Math.max(e,8)/2;case bc:case Mc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ac:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ec:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Rc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Cc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ic:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Pc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Fc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Oc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case wa:case Bc:case zc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Uf:case kc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Vc:case Hc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function f4(i){switch(i){case Ci:case Ef:return{byteLength:1,components:1};case uo:case Rf:case Wn:return{byteLength:2,components:1};case Cl:case Il:return{byteLength:2,components:4};case Ii:case Rl:case mn:return{byteLength:4,components:1};case Cf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function d4(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Re,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,M){return d?new OffscreenCanvas(w,M):fo("canvas")}function x(w,M,D){let X=1,ie=we(w);if((ie.width>D||ie.height>D)&&(X=D/Math.max(ie.width,ie.height)),X<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let ee=Math.floor(X*ie.width),Z=Math.floor(X*ie.height);u===void 0&&(u=g(ee,Z));let he=M?g(ee,Z):u;return he.width=ee,he.height=Z,he.getContext("2d").drawImage(w,0,0,ee,Z),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+ee+"x"+Z+")."),he}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),w;return w}function m(w){return w.generateMipmaps}function p(w){i.generateMipmap(w)}function v(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(w,M,D,X,ie=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ee=M;if(M===i.RED&&(D===i.FLOAT&&(ee=i.R32F),D===i.HALF_FLOAT&&(ee=i.R16F),D===i.UNSIGNED_BYTE&&(ee=i.R8)),M===i.RED_INTEGER&&(D===i.UNSIGNED_BYTE&&(ee=i.R8UI),D===i.UNSIGNED_SHORT&&(ee=i.R16UI),D===i.UNSIGNED_INT&&(ee=i.R32UI),D===i.BYTE&&(ee=i.R8I),D===i.SHORT&&(ee=i.R16I),D===i.INT&&(ee=i.R32I)),M===i.RG&&(D===i.FLOAT&&(ee=i.RG32F),D===i.HALF_FLOAT&&(ee=i.RG16F),D===i.UNSIGNED_BYTE&&(ee=i.RG8)),M===i.RG_INTEGER&&(D===i.UNSIGNED_BYTE&&(ee=i.RG8UI),D===i.UNSIGNED_SHORT&&(ee=i.RG16UI),D===i.UNSIGNED_INT&&(ee=i.RG32UI),D===i.BYTE&&(ee=i.RG8I),D===i.SHORT&&(ee=i.RG16I),D===i.INT&&(ee=i.RG32I)),M===i.RGB_INTEGER&&(D===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),D===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),D===i.UNSIGNED_INT&&(ee=i.RGB32UI),D===i.BYTE&&(ee=i.RGB8I),D===i.SHORT&&(ee=i.RGB16I),D===i.INT&&(ee=i.RGB32I)),M===i.RGBA_INTEGER&&(D===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),D===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),D===i.UNSIGNED_INT&&(ee=i.RGBA32UI),D===i.BYTE&&(ee=i.RGBA8I),D===i.SHORT&&(ee=i.RGBA16I),D===i.INT&&(ee=i.RGBA32I)),M===i.RGB&&D===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),M===i.RGBA){let Z=ie?i0:dt.getTransfer(X);D===i.FLOAT&&(ee=i.RGBA32F),D===i.HALF_FLOAT&&(ee=i.RGBA16F),D===i.UNSIGNED_BYTE&&(ee=Z===St?i.SRGB8_ALPHA8:i.RGBA8),D===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),D===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function _(w,M){let D;return w?M===null||M===Ii||M===mr?D=i.DEPTH24_STENCIL8:M===mn?D=i.DEPTH32F_STENCIL8:M===uo&&(D=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ii||M===mr?D=i.DEPTH_COMPONENT24:M===mn?D=i.DEPTH_COMPONENT32F:M===uo&&(D=i.DEPTH_COMPONENT16),D}function C(w,M){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==hn&&w.minFilter!==kt?Math.log2(Math.max(M.width,M.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?M.mipmaps.length:1}function E(w){let M=w.target;M.removeEventListener("dispose",E),A(M),M.isVideoTexture&&h.delete(M)}function T(w){let M=w.target;M.removeEventListener("dispose",T),b(M)}function A(w){let M=n.get(w);if(M.__webglInit===void 0)return;let D=w.source,X=f.get(D);if(X){let ie=X[M.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&S(w),Object.keys(X).length===0&&f.delete(D)}n.remove(w)}function S(w){let M=n.get(w);i.deleteTexture(M.__webglTexture);let D=w.source,X=f.get(D);delete X[M.__cacheKey],o.memory.textures--}function b(w){let M=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(M.__webglFramebuffer[X]))for(let ie=0;ie<M.__webglFramebuffer[X].length;ie++)i.deleteFramebuffer(M.__webglFramebuffer[X][ie]);else i.deleteFramebuffer(M.__webglFramebuffer[X]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[X])}else{if(Array.isArray(M.__webglFramebuffer))for(let X=0;X<M.__webglFramebuffer.length;X++)i.deleteFramebuffer(M.__webglFramebuffer[X]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let X=0;X<M.__webglColorRenderbuffer.length;X++)M.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[X]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let D=w.textures;for(let X=0,ie=D.length;X<ie;X++){let ee=n.get(D[X]);ee.__webglTexture&&(i.deleteTexture(ee.__webglTexture),o.memory.textures--),n.remove(D[X])}n.remove(w)}let P=0;function F(){P=0}function L(){let w=P;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),P+=1,w}function N(w){let M=[];return M.push(w.wrapS),M.push(w.wrapT),M.push(w.wrapR||0),M.push(w.magFilter),M.push(w.minFilter),M.push(w.anisotropy),M.push(w.internalFormat),M.push(w.format),M.push(w.type),M.push(w.generateMipmaps),M.push(w.premultiplyAlpha),M.push(w.flipY),M.push(w.unpackAlignment),M.push(w.colorSpace),M.join()}function V(w,M){let D=n.get(w);if(w.isVideoTexture&&_e(w),w.isRenderTargetTexture===!1&&w.version>0&&D.__version!==w.version){let X=w.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(D,w,M);return}}t.bindTexture(i.TEXTURE_2D,D.__webglTexture,i.TEXTURE0+M)}function z(w,M){let D=n.get(w);if(w.version>0&&D.__version!==w.version){H(D,w,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,D.__webglTexture,i.TEXTURE0+M)}function W(w,M){let D=n.get(w);if(w.version>0&&D.__version!==w.version){H(D,w,M);return}t.bindTexture(i.TEXTURE_3D,D.__webglTexture,i.TEXTURE0+M)}function G(w,M){let D=n.get(w);if(w.version>0&&D.__version!==w.version){j(D,w,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+M)}let te={[_n]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[ho]:i.MIRRORED_REPEAT},le={[hn]:i.NEAREST,[El]:i.NEAREST_MIPMAP_NEAREST,[rr]:i.NEAREST_MIPMAP_LINEAR,[kt]:i.LINEAR,[io]:i.LINEAR_MIPMAP_NEAREST,[si]:i.LINEAR_MIPMAP_LINEAR},Me={[$p]:i.NEVER,[s1]:i.ALWAYS,[Qp]:i.LESS,[Of]:i.LEQUAL,[e1]:i.EQUAL,[i1]:i.GEQUAL,[t1]:i.GREATER,[n1]:i.NOTEQUAL};function J(w,M){if(M.type===mn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===kt||M.magFilter===io||M.magFilter===rr||M.magFilter===si||M.minFilter===kt||M.minFilter===io||M.minFilter===rr||M.minFilter===si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,te[M.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,te[M.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,te[M.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,le[M.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,le[M.minFilter]),M.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Me[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===hn||M.minFilter!==rr&&M.minFilter!==si||M.type===mn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let D=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function se(w,M){let D=!1;w.__webglInit===void 0&&(w.__webglInit=!0,M.addEventListener("dispose",E));let X=M.source,ie=f.get(X);ie===void 0&&(ie={},f.set(X,ie));let ee=N(M);if(ee!==w.__cacheKey){ie[ee]===void 0&&(ie[ee]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,D=!0),ie[ee].usedTimes++;let Z=ie[w.__cacheKey];Z!==void 0&&(ie[w.__cacheKey].usedTimes--,Z.usedTimes===0&&S(M)),w.__cacheKey=ee,w.__webglTexture=ie[ee].texture}return D}function H(w,M,D){let X=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(X=i.TEXTURE_3D);let ie=se(w,M),ee=M.source;t.bindTexture(X,w.__webglTexture,i.TEXTURE0+D);let Z=n.get(ee);if(ee.version!==Z.__version||ie===!0){t.activeTexture(i.TEXTURE0+D);let he=dt.getPrimaries(dt.workingColorSpace),ge=M.colorSpace===Qi?null:dt.getPrimaries(M.colorSpace),Ie=M.colorSpace===Qi||he===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let re=x(M.image,!1,s.maxTextureSize);re=Ne(M,re);let ve=r.convert(M.format,M.colorSpace),Ae=r.convert(M.type),Fe=y(M.internalFormat,ve,Ae,M.colorSpace,M.isVideoTexture);J(X,M);let Le,Ye=M.mipmaps,Ge=M.isVideoTexture!==!0,tt=Z.__version===void 0||ie===!0,k=ee.dataReady,Se=C(M,re);if(M.isDepthTexture)Fe=_(M.format===gr,M.type),tt&&(Ge?t.texStorage2D(i.TEXTURE_2D,1,Fe,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,Fe,re.width,re.height,0,ve,Ae,null));else if(M.isDataTexture)if(Ye.length>0){Ge&&tt&&t.texStorage2D(i.TEXTURE_2D,Se,Fe,Ye[0].width,Ye[0].height);for(let $=0,de=Ye.length;$<de;$++)Le=Ye[$],Ge?k&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,Le.width,Le.height,ve,Ae,Le.data):t.texImage2D(i.TEXTURE_2D,$,Fe,Le.width,Le.height,0,ve,Ae,Le.data);M.generateMipmaps=!1}else Ge?(tt&&t.texStorage2D(i.TEXTURE_2D,Se,Fe,re.width,re.height),k&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,re.width,re.height,ve,Ae,re.data)):t.texImage2D(i.TEXTURE_2D,0,Fe,re.width,re.height,0,ve,Ae,re.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ge&&tt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Se,Fe,Ye[0].width,Ye[0].height,re.depth);for(let $=0,de=Ye.length;$<de;$++)if(Le=Ye[$],M.format!==Bn)if(ve!==null)if(Ge){if(k)if(M.layerUpdates.size>0){let Pe=tf(Le.width,Le.height,M.format,M.type);for(let De of M.layerUpdates){let Ke=Le.data.subarray(De*Pe/Le.data.BYTES_PER_ELEMENT,(De+1)*Pe/Le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,De,Le.width,Le.height,1,ve,Ke)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,Le.width,Le.height,re.depth,ve,Le.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,Fe,Le.width,Le.height,re.depth,0,Le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ge?k&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,Le.width,Le.height,re.depth,ve,Ae,Le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,$,Fe,Le.width,Le.height,re.depth,0,ve,Ae,Le.data)}else{Ge&&tt&&t.texStorage2D(i.TEXTURE_2D,Se,Fe,Ye[0].width,Ye[0].height);for(let $=0,de=Ye.length;$<de;$++)Le=Ye[$],M.format!==Bn?ve!==null?Ge?k&&t.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,Le.width,Le.height,ve,Le.data):t.compressedTexImage2D(i.TEXTURE_2D,$,Fe,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ge?k&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,Le.width,Le.height,ve,Ae,Le.data):t.texImage2D(i.TEXTURE_2D,$,Fe,Le.width,Le.height,0,ve,Ae,Le.data)}else if(M.isDataArrayTexture)if(Ge){if(tt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Se,Fe,re.width,re.height,re.depth),k)if(M.layerUpdates.size>0){let $=tf(re.width,re.height,M.format,M.type);for(let de of M.layerUpdates){let Pe=re.data.subarray(de*$/re.data.BYTES_PER_ELEMENT,(de+1)*$/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,de,re.width,re.height,1,ve,Ae,Pe)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,ve,Ae,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Fe,re.width,re.height,re.depth,0,ve,Ae,re.data);else if(M.isData3DTexture)Ge?(tt&&t.texStorage3D(i.TEXTURE_3D,Se,Fe,re.width,re.height,re.depth),k&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,ve,Ae,re.data)):t.texImage3D(i.TEXTURE_3D,0,Fe,re.width,re.height,re.depth,0,ve,Ae,re.data);else if(M.isFramebufferTexture){if(tt)if(Ge)t.texStorage2D(i.TEXTURE_2D,Se,Fe,re.width,re.height);else{let $=re.width,de=re.height;for(let Pe=0;Pe<Se;Pe++)t.texImage2D(i.TEXTURE_2D,Pe,Fe,$,de,0,ve,Ae,null),$>>=1,de>>=1}}else if(Ye.length>0){if(Ge&&tt){let $=we(Ye[0]);t.texStorage2D(i.TEXTURE_2D,Se,Fe,$.width,$.height)}for(let $=0,de=Ye.length;$<de;$++)Le=Ye[$],Ge?k&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,ve,Ae,Le):t.texImage2D(i.TEXTURE_2D,$,Fe,ve,Ae,Le);M.generateMipmaps=!1}else if(Ge){if(tt){let $=we(re);t.texStorage2D(i.TEXTURE_2D,Se,Fe,$.width,$.height)}k&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,Ae,re)}else t.texImage2D(i.TEXTURE_2D,0,Fe,ve,Ae,re);m(M)&&p(X),Z.__version=ee.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function j(w,M,D){if(M.image.length!==6)return;let X=se(w,M),ie=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+D);let ee=n.get(ie);if(ie.version!==ee.__version||X===!0){t.activeTexture(i.TEXTURE0+D);let Z=dt.getPrimaries(dt.workingColorSpace),he=M.colorSpace===Qi?null:dt.getPrimaries(M.colorSpace),ge=M.colorSpace===Qi||Z===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let Ie=M.isCompressedTexture||M.image[0].isCompressedTexture,re=M.image[0]&&M.image[0].isDataTexture,ve=[];for(let de=0;de<6;de++)!Ie&&!re?ve[de]=x(M.image[de],!0,s.maxCubemapSize):ve[de]=re?M.image[de].image:M.image[de],ve[de]=Ne(M,ve[de]);let Ae=ve[0],Fe=r.convert(M.format,M.colorSpace),Le=r.convert(M.type),Ye=y(M.internalFormat,Fe,Le,M.colorSpace),Ge=M.isVideoTexture!==!0,tt=ee.__version===void 0||X===!0,k=ie.dataReady,Se=C(M,Ae);J(i.TEXTURE_CUBE_MAP,M);let $;if(Ie){Ge&&tt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Se,Ye,Ae.width,Ae.height);for(let de=0;de<6;de++){$=ve[de].mipmaps;for(let Pe=0;Pe<$.length;Pe++){let De=$[Pe];M.format!==Bn?Fe!==null?Ge?k&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Pe,0,0,De.width,De.height,Fe,De.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Pe,Ye,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Pe,0,0,De.width,De.height,Fe,Le,De.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Pe,Ye,De.width,De.height,0,Fe,Le,De.data)}}}else{if($=M.mipmaps,Ge&&tt){$.length>0&&Se++;let de=we(ve[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Se,Ye,de.width,de.height)}for(let de=0;de<6;de++)if(re){Ge?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,ve[de].width,ve[de].height,Fe,Le,ve[de].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Ye,ve[de].width,ve[de].height,0,Fe,Le,ve[de].data);for(let Pe=0;Pe<$.length;Pe++){let Ke=$[Pe].image[de].image;Ge?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Pe+1,0,0,Ke.width,Ke.height,Fe,Le,Ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Pe+1,Ye,Ke.width,Ke.height,0,Fe,Le,Ke.data)}}else{Ge?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Fe,Le,ve[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Ye,Fe,Le,ve[de]);for(let Pe=0;Pe<$.length;Pe++){let De=$[Pe];Ge?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Pe+1,0,0,Fe,Le,De.image[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Pe+1,Ye,Fe,Le,De.image[de])}}}m(M)&&p(i.TEXTURE_CUBE_MAP),ee.__version=ie.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function K(w,M,D,X,ie,ee){let Z=r.convert(D.format,D.colorSpace),he=r.convert(D.type),ge=y(D.internalFormat,Z,he,D.colorSpace),Ie=n.get(M),re=n.get(D);if(re.__renderTarget=M,!Ie.__hasExternalTextures){let ve=Math.max(1,M.width>>ee),Ae=Math.max(1,M.height>>ee);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,ee,ge,ve,Ae,M.depth,0,Z,he,null):t.texImage2D(ie,ee,ge,ve,Ae,0,Z,he,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),xe(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,ie,re.__webglTexture,0,Q(M)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,ie,re.__webglTexture,ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function q(w,M,D){if(i.bindRenderbuffer(i.RENDERBUFFER,w),M.depthBuffer){let X=M.depthTexture,ie=X&&X.isDepthTexture?X.type:null,ee=_(M.stencilBuffer,ie),Z=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=Q(M);xe(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he,ee,M.width,M.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,he,ee,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ee,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,w)}else{let X=M.textures;for(let ie=0;ie<X.length;ie++){let ee=X[ie],Z=r.convert(ee.format,ee.colorSpace),he=r.convert(ee.type),ge=y(ee.internalFormat,Z,he,ee.colorSpace),Ie=Q(M);D&&xe(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie,ge,M.width,M.height):xe(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie,ge,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ge,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pe(w,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=n.get(M.depthTexture);X.__renderTarget=M,(!X.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),V(M.depthTexture,0);let ie=X.__webglTexture,ee=Q(M);if(M.depthTexture.format===lr)xe(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0);else if(M.depthTexture.format===gr)xe(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function Ee(w){let M=n.get(w),D=w.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==w.depthTexture){let X=w.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),X){let ie=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,X.removeEventListener("dispose",ie)};X.addEventListener("dispose",ie),M.__depthDisposeCallback=ie}M.__boundDepthTexture=X}if(w.depthTexture&&!M.__autoAllocateDepthBuffer){if(D)throw new Error("target.depthTexture not supported in Cube render targets");pe(M.__webglFramebuffer,w)}else if(D){M.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[X]),M.__webglDepthbuffer[X]===void 0)M.__webglDepthbuffer[X]=i.createRenderbuffer(),q(M.__webglDepthbuffer[X],w,!1);else{let ie=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=M.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,ee)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),q(M.__webglDepthbuffer,w,!1);else{let X=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,ie)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Te(w,M,D){let X=n.get(w);M!==void 0&&K(X.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),D!==void 0&&Ee(w)}function Be(w){let M=w.texture,D=n.get(w),X=n.get(M);w.addEventListener("dispose",T);let ie=w.textures,ee=w.isWebGLCubeRenderTarget===!0,Z=ie.length>1;if(Z||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=M.version,o.memory.textures++),ee){D.__webglFramebuffer=[];for(let he=0;he<6;he++)if(M.mipmaps&&M.mipmaps.length>0){D.__webglFramebuffer[he]=[];for(let ge=0;ge<M.mipmaps.length;ge++)D.__webglFramebuffer[he][ge]=i.createFramebuffer()}else D.__webglFramebuffer[he]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){D.__webglFramebuffer=[];for(let he=0;he<M.mipmaps.length;he++)D.__webglFramebuffer[he]=i.createFramebuffer()}else D.__webglFramebuffer=i.createFramebuffer();if(Z)for(let he=0,ge=ie.length;he<ge;he++){let Ie=n.get(ie[he]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&xe(w)===!1){D.__webglMultisampledFramebuffer=i.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let he=0;he<ie.length;he++){let ge=ie[he];D.__webglColorRenderbuffer[he]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,D.__webglColorRenderbuffer[he]);let Ie=r.convert(ge.format,ge.colorSpace),re=r.convert(ge.type),ve=y(ge.internalFormat,Ie,re,ge.colorSpace,w.isXRRenderTarget===!0),Ae=Q(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,ve,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,D.__webglColorRenderbuffer[he])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(D.__webglDepthRenderbuffer=i.createRenderbuffer(),q(D.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ee){t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),J(i.TEXTURE_CUBE_MAP,M);for(let he=0;he<6;he++)if(M.mipmaps&&M.mipmaps.length>0)for(let ge=0;ge<M.mipmaps.length;ge++)K(D.__webglFramebuffer[he][ge],w,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,ge);else K(D.__webglFramebuffer[he],w,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);m(M)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Z){for(let he=0,ge=ie.length;he<ge;he++){let Ie=ie[he],re=n.get(Ie);t.bindTexture(i.TEXTURE_2D,re.__webglTexture),J(i.TEXTURE_2D,Ie),K(D.__webglFramebuffer,w,Ie,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,0),m(Ie)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let he=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(he=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,X.__webglTexture),J(he,M),M.mipmaps&&M.mipmaps.length>0)for(let ge=0;ge<M.mipmaps.length;ge++)K(D.__webglFramebuffer[ge],w,M,i.COLOR_ATTACHMENT0,he,ge);else K(D.__webglFramebuffer,w,M,i.COLOR_ATTACHMENT0,he,0);m(M)&&p(he),t.unbindTexture()}w.depthBuffer&&Ee(w)}function ne(w){let M=w.textures;for(let D=0,X=M.length;D<X;D++){let ie=M[D];if(m(ie)){let ee=v(w),Z=n.get(ie).__webglTexture;t.bindTexture(ee,Z),p(ee),t.unbindTexture()}}}let O=[],R=[];function fe(w){if(w.samples>0){if(xe(w)===!1){let M=w.textures,D=w.width,X=w.height,ie=i.COLOR_BUFFER_BIT,ee=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=n.get(w),he=M.length>1;if(he)for(let ge=0;ge<M.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Z.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Z.__webglFramebuffer);for(let ge=0;ge<M.length;ge++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),he){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Z.__webglColorRenderbuffer[ge]);let Ie=n.get(M[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ie,0)}i.blitFramebuffer(0,0,D,X,0,0,D,X,ie,i.NEAREST),c===!0&&(O.length=0,R.length=0,O.push(i.COLOR_ATTACHMENT0+ge),w.depthBuffer&&w.resolveDepthBuffer===!1&&(O.push(ee),R.push(ee),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,R)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,O))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),he)for(let ge=0;ge<M.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,Z.__webglColorRenderbuffer[ge]);let Ie=n.get(M[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,Ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Z.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){let M=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Q(w){return Math.min(s.maxSamples,w.samples)}function xe(w){let M=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function _e(w){let M=o.render.frame;h.get(w)!==M&&(h.set(w,M),w.update())}function Ne(w,M){let D=w.colorSpace,X=w.format,ie=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||D!==sn&&D!==Qi&&(dt.getTransfer(D)===St?(X!==Bn||ie!==Ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",D)),M}function we(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=F,this.setTexture2D=V,this.setTexture2DArray=z,this.setTexture3D=W,this.setTextureCube=G,this.rebindTextures=Te,this.setupRenderTarget=Be,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=K,this.useMultisampledRTT=xe}function p4(i,e){function t(n,s=Qi){let r,o=dt.getTransfer(s);if(n===Ci)return i.UNSIGNED_BYTE;if(n===Cl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Il)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Cf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ef)return i.BYTE;if(n===Rf)return i.SHORT;if(n===uo)return i.UNSIGNED_SHORT;if(n===Rl)return i.INT;if(n===Ii)return i.UNSIGNED_INT;if(n===mn)return i.FLOAT;if(n===Wn)return i.HALF_FLOAT;if(n===If)return i.ALPHA;if(n===Pf)return i.RGB;if(n===Bn)return i.RGBA;if(n===Lf)return i.LUMINANCE;if(n===Df)return i.LUMINANCE_ALPHA;if(n===lr)return i.DEPTH_COMPONENT;if(n===gr)return i.DEPTH_STENCIL;if(n===Pl)return i.RED;if(n===Ll)return i.RED_INTEGER;if(n===Nf)return i.RG;if(n===Dl)return i.RG_INTEGER;if(n===Nl)return i.RGBA_INTEGER;if(n===va||n===ba||n===Ma||n===Sa)if(o===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xc||n===_c||n===yc||n===vc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_c)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bc||n===Mc||n===Sc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bc||n===Mc)return o===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===wc||n===Tc||n===Ac||n===Ec||n===Rc||n===Cc||n===Ic||n===Pc||n===Lc||n===Dc||n===Nc||n===Uc||n===Fc||n===Oc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Tc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ac)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ec)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Rc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Cc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ic)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Lc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Dc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Nc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Uc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Oc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wa||n===Bc||n===zc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===wa)return o===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Uf||n===kc||n===Vc||n===Hc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===wa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===kc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===mr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var il=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Vt=class extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},m4={type:"move"},oo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(m4)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Vt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},g4=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,x4=`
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

}`,sl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new nn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Gt({vertexShader:g4,fragmentShader:x4,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tt(new Et(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rl=class extends is{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,x=new sl,m=t.getContextAttributes(),p=null,v=null,y=[],_=[],C=new Re,E=null,T=new Kt;T.viewport=new _t;let A=new Kt;A.viewport=new _t;let S=[T,A],b=new il,P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let j=y[H];return j===void 0&&(j=new oo,y[H]=j),j.getTargetRaySpace()},this.getControllerGrip=function(H){let j=y[H];return j===void 0&&(j=new oo,y[H]=j),j.getGripSpace()},this.getHand=function(H){let j=y[H];return j===void 0&&(j=new oo,y[H]=j),j.getHandSpace()};function L(H){let j=_.indexOf(H.inputSource);if(j===-1)return;let K=y[j];K!==void 0&&(K.update(H.inputSource,H.frame,l||o),K.dispatchEvent({type:H.type,data:H.inputSource}))}function N(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",V);for(let H=0;H<y.length;H++){let j=_[H];j!==null&&(_[H]=null,y[H].disconnect(j))}P=null,F=null,x.reset(),e.setRenderTarget(p),d=null,f=null,u=null,s=null,v=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",N),s.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(C),s.renderState.layers===void 0){let j={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,j),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new ri(d.framebufferWidth,d.framebufferHeight,{format:Bn,type:Ci,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let j=null,K=null,q=null;m.depth&&(q=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,j=m.stencil?gr:lr,K=m.stencil?mr:Ii);let pe={colorFormat:t.RGBA8,depthFormat:q,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(pe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new ri(f.textureWidth,f.textureHeight,{format:Bn,type:Ci,depthTexture:new Tr(f.textureWidth,f.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),se.setContext(s),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function V(H){for(let j=0;j<H.removed.length;j++){let K=H.removed[j],q=_.indexOf(K);q>=0&&(_[q]=null,y[q].disconnect(K))}for(let j=0;j<H.added.length;j++){let K=H.added[j],q=_.indexOf(K);if(q===-1){for(let Ee=0;Ee<y.length;Ee++)if(Ee>=_.length){_.push(K),q=Ee;break}else if(_[Ee]===null){_[Ee]=K,q=Ee;break}if(q===-1)break}let pe=y[q];pe&&pe.connect(K)}}let z=new U,W=new U;function G(H,j,K){z.setFromMatrixPosition(j.matrixWorld),W.setFromMatrixPosition(K.matrixWorld);let q=z.distanceTo(W),pe=j.projectionMatrix.elements,Ee=K.projectionMatrix.elements,Te=pe[14]/(pe[10]-1),Be=pe[14]/(pe[10]+1),ne=(pe[9]+1)/pe[5],O=(pe[9]-1)/pe[5],R=(pe[8]-1)/pe[0],fe=(Ee[8]+1)/Ee[0],Q=Te*R,xe=Te*fe,_e=q/(-R+fe),Ne=_e*-R;if(j.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(Ne),H.translateZ(_e),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),pe[10]===-1)H.projectionMatrix.copy(j.projectionMatrix),H.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let we=Te+_e,w=Be+_e,M=Q-Ne,D=xe+(q-Ne),X=ne*Be/w*we,ie=O*Be/w*we;H.projectionMatrix.makePerspective(M,D,X,ie,we,w),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function te(H,j){j===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(j.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let j=H.near,K=H.far;x.texture!==null&&(x.depthNear>0&&(j=x.depthNear),x.depthFar>0&&(K=x.depthFar)),b.near=A.near=T.near=j,b.far=A.far=T.far=K,(P!==b.near||F!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),P=b.near,F=b.far),T.layers.mask=H.layers.mask|2,A.layers.mask=H.layers.mask|4,b.layers.mask=T.layers.mask|A.layers.mask;let q=H.parent,pe=b.cameras;te(b,q);for(let Ee=0;Ee<pe.length;Ee++)te(pe[Ee],q);pe.length===2?G(b,T,A):b.projectionMatrix.copy(T.projectionMatrix),le(H,b,q)};function le(H,j,K){K===null?H.matrix.copy(j.matrixWorld):(H.matrix.copy(K.matrixWorld),H.matrix.invert(),H.matrix.multiply(j.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(j.projectionMatrix),H.projectionMatrixInverse.copy(j.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=yr*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(H){c=H,f!==null&&(f.fixedFoveation=H),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=H)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let Me=null;function J(H,j){if(h=j.getViewerPose(l||o),g=j,h!==null){let K=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let q=!1;K.length!==b.cameras.length&&(b.cameras.length=0,q=!0);for(let Ee=0;Ee<K.length;Ee++){let Te=K[Ee],Be=null;if(d!==null)Be=d.getViewport(Te);else{let O=u.getViewSubImage(f,Te);Be=O.viewport,Ee===0&&(e.setRenderTargetTextures(v,O.colorTexture,f.ignoreDepthValues?void 0:O.depthStencilTexture),e.setRenderTarget(v))}let ne=S[Ee];ne===void 0&&(ne=new Kt,ne.layers.enable(Ee),ne.viewport=new _t,S[Ee]=ne),ne.matrix.fromArray(Te.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Te.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(Be.x,Be.y,Be.width,Be.height),Ee===0&&(b.matrix.copy(ne.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),q===!0&&b.cameras.push(ne)}let pe=s.enabledFeatures;if(pe&&pe.includes("depth-sensing")){let Ee=u.getDepthInformation(K[0]);Ee&&Ee.isValid&&Ee.texture&&x.init(e,Ee,s.renderState)}}for(let K=0;K<y.length;K++){let q=_[K],pe=y[K];q!==null&&pe!==void 0&&pe.update(q,j,l||o)}Me&&Me(H,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}let se=new Vf;se.setAnimationLoop(J),this.setAnimationLoop=function(H){Me=H},this.dispose=function(){}}},Ss=new Ft,_4=new $e;function y4(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,kf(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,v,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ln&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ln&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),y=v.envMap,_=v.envMapRotation;y&&(m.envMap.value=y,Ss.copy(_),Ss.x*=-1,Ss.y*=-1,Ss.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ss.y*=-1,Ss.z*=-1),m.envMapRotation.value.setFromMatrix4(_4.makeRotationFromEuler(Ss)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ln&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function v4(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,y){let _=y.program;n.uniformBlockBinding(v,_)}function l(v,y){let _=s[v.id];_===void 0&&(g(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",m));let C=y.program;n.updateUBOMapping(v,C);let E=e.render.frame;r[v.id]!==E&&(f(v),r[v.id]=E)}function h(v){let y=u();v.__bindingPointIndex=y;let _=i.createBuffer(),C=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,C,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let y=s[v.id],_=v.uniforms,C=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let E=0,T=_.length;E<T;E++){let A=Array.isArray(_[E])?_[E]:[_[E]];for(let S=0,b=A.length;S<b;S++){let P=A[S];if(d(P,E,S,C)===!0){let F=P.__offset,L=Array.isArray(P.value)?P.value:[P.value],N=0;for(let V=0;V<L.length;V++){let z=L[V],W=x(z);typeof z=="number"||typeof z=="boolean"?(P.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,F+N,P.__data)):z.isMatrix3?(P.__data[0]=z.elements[0],P.__data[1]=z.elements[1],P.__data[2]=z.elements[2],P.__data[3]=0,P.__data[4]=z.elements[3],P.__data[5]=z.elements[4],P.__data[6]=z.elements[5],P.__data[7]=0,P.__data[8]=z.elements[6],P.__data[9]=z.elements[7],P.__data[10]=z.elements[8],P.__data[11]=0):(z.toArray(P.__data,N),N+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,y,_,C){let E=v.value,T=y+"_"+_;if(C[T]===void 0)return typeof E=="number"||typeof E=="boolean"?C[T]=E:C[T]=E.clone(),!0;{let A=C[T];if(typeof E=="number"||typeof E=="boolean"){if(A!==E)return C[T]=E,!0}else if(A.equals(E)===!1)return A.copy(E),!0}return!1}function g(v){let y=v.uniforms,_=0,C=16;for(let T=0,A=y.length;T<A;T++){let S=Array.isArray(y[T])?y[T]:[y[T]];for(let b=0,P=S.length;b<P;b++){let F=S[b],L=Array.isArray(F.value)?F.value:[F.value];for(let N=0,V=L.length;N<V;N++){let z=L[N],W=x(z),G=_%C,te=G%W.boundary,le=G+te;_+=te,le!==0&&C-le<W.storage&&(_+=C-le),F.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=_,_+=W.storage}}}let E=_%C;return E>0&&(_+=C-E),v.__size=_,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){let y=v.target;y.removeEventListener("dispose",m);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var La=class{constructor(e={}){let{canvas:t=b1(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,v=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=gt,this.toneMapping=ns,this.toneMappingExposure=1;let _=this,C=!1,E=0,T=0,A=null,S=-1,b=null,P=new _t,F=new _t,L=null,N=new ke(0),V=0,z=t.width,W=t.height,G=1,te=null,le=null,Me=new _t(0,0,z,W),J=new _t(0,0,z,W),se=!1,H=new po,j=!1,K=!1,q=new $e,pe=new $e,Ee=new U,Te=new _t,Be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ne=!1;function O(){return A===null?G:1}let R=n;function fe(I,Y){return t.getContext(I,Y)}try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",De,!1),R===null){let Y="webgl2";if(R=fe(Y,I),R===null)throw fe(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let Q,xe,_e,Ne,we,w,M,D,X,ie,ee,Z,he,ge,Ie,re,ve,Ae,Fe,Le,Ye,Ge,tt,k;function Se(){Q=new F3(R),Q.init(),Ge=new p4(R,Q),xe=new I3(R,Q,e,Ge),_e=new u4(R,Q),xe.reverseDepthBuffer&&f&&_e.buffers.depth.setReversed(!0),Ne=new z3(R),we=new $g,w=new d4(R,Q,_e,we,xe,Ge,Ne),M=new L3(_),D=new U3(_),X=new q1(R),tt=new R3(R,X),ie=new O3(R,X,Ne,tt),ee=new V3(R,ie,X,Ne),Fe=new k3(R,xe,w),re=new P3(we),Z=new Jg(_,M,D,Q,xe,tt,re),he=new y4(_,we),ge=new e4,Ie=new o4(Q),Ae=new E3(_,M,D,_e,ee,d,c),ve=new l4(_,ee,xe),k=new v4(R,Ne,xe,_e),Le=new C3(R,Q,Ne),Ye=new B3(R,Q,Ne),Ne.programs=Z.programs,_.capabilities=xe,_.extensions=Q,_.properties=we,_.renderLists=ge,_.shadowMap=ve,_.state=_e,_.info=Ne}Se();let $=new rl(_,R);this.xr=$,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let I=Q.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Q.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(I){I!==void 0&&(G=I,this.setSize(z,W,!1))},this.getSize=function(I){return I.set(z,W)},this.setSize=function(I,Y,oe=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=I,W=Y,t.width=Math.floor(I*G),t.height=Math.floor(Y*G),oe===!0&&(t.style.width=I+"px",t.style.height=Y+"px"),this.setViewport(0,0,I,Y)},this.getDrawingBufferSize=function(I){return I.set(z*G,W*G).floor()},this.setDrawingBufferSize=function(I,Y,oe){z=I,W=Y,G=oe,t.width=Math.floor(I*oe),t.height=Math.floor(Y*oe),this.setViewport(0,0,I,Y)},this.getCurrentViewport=function(I){return I.copy(P)},this.getViewport=function(I){return I.copy(Me)},this.setViewport=function(I,Y,oe,ae){I.isVector4?Me.set(I.x,I.y,I.z,I.w):Me.set(I,Y,oe,ae),_e.viewport(P.copy(Me).multiplyScalar(G).round())},this.getScissor=function(I){return I.copy(J)},this.setScissor=function(I,Y,oe,ae){I.isVector4?J.set(I.x,I.y,I.z,I.w):J.set(I,Y,oe,ae),_e.scissor(F.copy(J).multiplyScalar(G).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(I){_e.setScissorTest(se=I)},this.setOpaqueSort=function(I){te=I},this.setTransparentSort=function(I){le=I},this.getClearColor=function(I){return I.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor.apply(Ae,arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha.apply(Ae,arguments)},this.clear=function(I=!0,Y=!0,oe=!0){let ae=0;if(I){let B=!1;if(A!==null){let ye=A.texture.format;B=ye===Nl||ye===Dl||ye===Ll}if(B){let ye=A.texture.type,be=ye===Ci||ye===Ii||ye===uo||ye===mr||ye===Cl||ye===Il,Ue=Ae.getClearColor(),Ve=Ae.getClearAlpha(),je=Ue.r,Je=Ue.g,He=Ue.b;be?(g[0]=je,g[1]=Je,g[2]=He,g[3]=Ve,R.clearBufferuiv(R.COLOR,0,g)):(x[0]=je,x[1]=Je,x[2]=He,x[3]=Ve,R.clearBufferiv(R.COLOR,0,x))}else ae|=R.COLOR_BUFFER_BIT}Y&&(ae|=R.DEPTH_BUFFER_BIT),oe&&(ae|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",De,!1),ge.dispose(),Ie.dispose(),we.dispose(),M.dispose(),D.dispose(),ee.dispose(),tt.dispose(),k.dispose(),Z.dispose(),$.dispose(),$.removeEventListener("sessionstart",Yt),$.removeEventListener("sessionend",Ut),Dt.stop()};function de(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let I=Ne.autoReset,Y=ve.enabled,oe=ve.autoUpdate,ae=ve.needsUpdate,B=ve.type;Se(),Ne.autoReset=I,ve.enabled=Y,ve.autoUpdate=oe,ve.needsUpdate=ae,ve.type=B}function De(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Ke(I){let Y=I.target;Y.removeEventListener("dispose",Ke),pt(Y)}function pt(I){lt(I),we.remove(I)}function lt(I){let Y=we.get(I).programs;Y!==void 0&&(Y.forEach(function(oe){Z.releaseProgram(oe)}),I.isShaderMaterial&&Z.releaseShaderCache(I))}this.renderBufferDirect=function(I,Y,oe,ae,B,ye){Y===null&&(Y=Be);let be=B.isMesh&&B.matrixWorld.determinant()<0,Ue=oi(I,Y,oe,ae,B);_e.setMaterial(ae,be);let Ve=oe.index,je=1;if(ae.wireframe===!0){if(Ve=ie.getWireframeAttribute(oe),Ve===void 0)return;je=2}let Je=oe.drawRange,He=oe.attributes.position,it=Je.start*je,yt=(Je.start+Je.count)*je;ye!==null&&(it=Math.max(it,ye.start*je),yt=Math.min(yt,(ye.start+ye.count)*je)),Ve!==null?(it=Math.max(it,0),yt=Math.min(yt,Ve.count)):He!=null&&(it=Math.max(it,0),yt=Math.min(yt,He.count));let mt=yt-it;if(mt<0||mt===1/0)return;tt.setup(B,ae,Ue,oe,Ve);let Ot,xt=Le;if(Ve!==null&&(Ot=X.get(Ve),xt=Ye,xt.setIndex(Ot)),B.isMesh)ae.wireframe===!0?(_e.setLineWidth(ae.wireframeLinewidth*O()),xt.setMode(R.LINES)):xt.setMode(R.TRIANGLES);else if(B.isLine){let qe=ae.linewidth;qe===void 0&&(qe=1),_e.setLineWidth(qe*O()),B.isLineSegments?xt.setMode(R.LINES):B.isLineLoop?xt.setMode(R.LINE_LOOP):xt.setMode(R.LINE_STRIP)}else B.isPoints?xt.setMode(R.POINTS):B.isSprite&&xt.setMode(R.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)xt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))xt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let qe=B._multiDrawStarts,Nn=B._multiDrawCounts,ft=B._multiDrawCount,Nt=Ve?X.get(Ve).bytesPerElement:1,Un=we.get(ae).currentProgram.getUniforms();for(let Zt=0;Zt<ft;Zt++)Un.setValue(R,"_gl_DrawID",Zt),xt.render(qe[Zt]/Nt,Nn[Zt])}else if(B.isInstancedMesh)xt.renderInstances(it,mt,B.count);else if(oe.isInstancedBufferGeometry){let qe=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,Nn=Math.min(oe.instanceCount,qe);xt.renderInstances(it,mt,Nn)}else xt.render(it,mt)};function Ze(I,Y,oe){I.transparent===!0&&I.side===vt&&I.forceSinglePass===!1?(I.side=ln,I.needsUpdate=!0,fn(I,Y,oe),I.side=kn,I.needsUpdate=!0,fn(I,Y,oe),I.side=vt):fn(I,Y,oe)}this.compile=function(I,Y,oe=null){oe===null&&(oe=I),p=Ie.get(oe),p.init(Y),y.push(p),oe.traverseVisible(function(B){B.isLight&&B.layers.test(Y.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),I!==oe&&I.traverseVisible(function(B){B.isLight&&B.layers.test(Y.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let ae=new Set;return I.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ye=B.material;if(ye)if(Array.isArray(ye))for(let be=0;be<ye.length;be++){let Ue=ye[be];Ze(Ue,oe,B),ae.add(Ue)}else Ze(ye,oe,B),ae.add(ye)}),y.pop(),p=null,ae},this.compileAsync=function(I,Y,oe=null){let ae=this.compile(I,Y,oe);return new Promise(B=>{function ye(){if(ae.forEach(function(be){we.get(be).currentProgram.isReady()&&ae.delete(be)}),ae.size===0){B(I);return}setTimeout(ye,10)}Q.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let et=null;function ot(I){et&&et(I)}function Yt(){Dt.stop()}function Ut(){Dt.start()}let Dt=new Vf;Dt.setAnimationLoop(ot),typeof self<"u"&&Dt.setContext(self),this.setAnimationLoop=function(I){et=I,$.setAnimationLoop(I),I===null?Dt.stop():Dt.start()},$.addEventListener("sessionstart",Yt),$.addEventListener("sessionend",Ut),this.render=function(I,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(Y),Y=$.getCamera()),I.isScene===!0&&I.onBeforeRender(_,I,Y,A),p=Ie.get(I,y.length),p.init(Y),y.push(p),pe.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),H.setFromProjectionMatrix(pe),K=this.localClippingEnabled,j=re.init(this.clippingPlanes,K),m=ge.get(I,v.length),m.init(),v.push(m),$.enabled===!0&&$.isPresenting===!0){let ye=_.xr.getDepthSensingMesh();ye!==null&&un(ye,Y,-1/0,_.sortObjects)}un(I,Y,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(te,le),ne=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,ne&&Ae.addToRenderList(m,I),this.info.render.frame++,j===!0&&re.beginShadows();let oe=p.state.shadowsArray;ve.render(oe,I,Y),j===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();let ae=m.opaque,B=m.transmissive;if(p.setupLights(),Y.isArrayCamera){let ye=Y.cameras;if(B.length>0)for(let be=0,Ue=ye.length;be<Ue;be++){let Ve=ye[be];xi(ae,B,I,Ve)}ne&&Ae.render(I);for(let be=0,Ue=ye.length;be<Ue;be++){let Ve=ye[be];Mn(m,I,Ve,Ve.viewport)}}else B.length>0&&xi(ae,B,I,Y),ne&&Ae.render(I),Mn(m,I,Y);A!==null&&(w.updateMultisampleRenderTarget(A),w.updateRenderTargetMipmap(A)),I.isScene===!0&&I.onAfterRender(_,I,Y),tt.resetDefaultState(),S=-1,b=null,y.pop(),y.length>0?(p=y[y.length-1],j===!0&&re.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function un(I,Y,oe,ae){if(I.visible===!1)return;if(I.layers.test(Y.layers)){if(I.isGroup)oe=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Y);else if(I.isLight)p.pushLight(I),I.castShadow&&p.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||H.intersectsSprite(I)){ae&&Te.setFromMatrixPosition(I.matrixWorld).applyMatrix4(pe);let be=ee.update(I),Ue=I.material;Ue.visible&&m.push(I,be,Ue,oe,Te.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||H.intersectsObject(I))){let be=ee.update(I),Ue=I.material;if(ae&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Te.copy(I.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Te.copy(be.boundingSphere.center)),Te.applyMatrix4(I.matrixWorld).applyMatrix4(pe)),Array.isArray(Ue)){let Ve=be.groups;for(let je=0,Je=Ve.length;je<Je;je++){let He=Ve[je],it=Ue[He.materialIndex];it&&it.visible&&m.push(I,be,it,oe,Te.z,He)}}else Ue.visible&&m.push(I,be,Ue,oe,Te.z,null)}}let ye=I.children;for(let be=0,Ue=ye.length;be<Ue;be++)un(ye[be],Y,oe,ae)}function Mn(I,Y,oe,ae){let B=I.opaque,ye=I.transmissive,be=I.transparent;p.setupLightsView(oe),j===!0&&re.setGlobalState(_.clippingPlanes,oe),ae&&_e.viewport(P.copy(ae)),B.length>0&&Jn(B,Y,oe),ye.length>0&&Jn(ye,Y,oe),be.length>0&&Jn(be,Y,oe),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function xi(I,Y,oe,ae){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ae.id]===void 0&&(p.state.transmissionRenderTarget[ae.id]=new ri(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?Wn:Ci,minFilter:si,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));let ye=p.state.transmissionRenderTarget[ae.id],be=ae.viewport||P;ye.setSize(be.z,be.w);let Ue=_.getRenderTarget();_.setRenderTarget(ye),_.getClearColor(N),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),ne&&Ae.render(oe);let Ve=_.toneMapping;_.toneMapping=ns;let je=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),p.setupLightsView(ae),j===!0&&re.setGlobalState(_.clippingPlanes,ae),Jn(I,oe,ae),w.updateMultisampleRenderTarget(ye),w.updateRenderTargetMipmap(ye),Q.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let He=0,it=Y.length;He<it;He++){let yt=Y[He],mt=yt.object,Ot=yt.geometry,xt=yt.material,qe=yt.group;if(xt.side===vt&&mt.layers.test(ae.layers)){let Nn=xt.side;xt.side=ln,xt.needsUpdate=!0,$n(mt,oe,ae,Ot,xt,qe),xt.side=Nn,xt.needsUpdate=!0,Je=!0}}Je===!0&&(w.updateMultisampleRenderTarget(ye),w.updateRenderTargetMipmap(ye))}_.setRenderTarget(Ue),_.setClearColor(N,V),je!==void 0&&(ae.viewport=je),_.toneMapping=Ve}function Jn(I,Y,oe){let ae=Y.isScene===!0?Y.overrideMaterial:null;for(let B=0,ye=I.length;B<ye;B++){let be=I[B],Ue=be.object,Ve=be.geometry,je=ae===null?be.material:ae,Je=be.group;Ue.layers.test(oe.layers)&&$n(Ue,Y,oe,Ve,je,Je)}}function $n(I,Y,oe,ae,B,ye){I.onBeforeRender(_,Y,oe,ae,B,ye),I.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),B.onBeforeRender(_,Y,oe,ae,I,ye),B.transparent===!0&&B.side===vt&&B.forceSinglePass===!1?(B.side=ln,B.needsUpdate=!0,_.renderBufferDirect(oe,Y,ae,B,I,ye),B.side=kn,B.needsUpdate=!0,_.renderBufferDirect(oe,Y,ae,B,I,ye),B.side=vt):_.renderBufferDirect(oe,Y,ae,B,I,ye),I.onAfterRender(_,Y,oe,ae,B,ye)}function fn(I,Y,oe){Y.isScene!==!0&&(Y=Be);let ae=we.get(I),B=p.state.lights,ye=p.state.shadowsArray,be=B.state.version,Ue=Z.getParameters(I,B.state,ye,Y,oe),Ve=Z.getProgramCacheKey(Ue),je=ae.programs;ae.environment=I.isMeshStandardMaterial?Y.environment:null,ae.fog=Y.fog,ae.envMap=(I.isMeshStandardMaterial?D:M).get(I.envMap||ae.environment),ae.envMapRotation=ae.environment!==null&&I.envMap===null?Y.environmentRotation:I.envMapRotation,je===void 0&&(I.addEventListener("dispose",Ke),je=new Map,ae.programs=je);let Je=je.get(Ve);if(Je!==void 0){if(ae.currentProgram===Je&&ae.lightsStateVersion===be)return Dn(I,Ue),Je}else Ue.uniforms=Z.getUniforms(I),I.onBeforeCompile(Ue,_),Je=Z.acquireProgram(Ue,Ve),je.set(Ve,Je),ae.uniforms=Ue.uniforms;let He=ae.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(He.clippingPlanes=re.uniform),Dn(I,Ue),ae.needsLights=Wi(I),ae.lightsStateVersion=be,ae.needsLights&&(He.ambientLightColor.value=B.state.ambient,He.lightProbe.value=B.state.probe,He.directionalLights.value=B.state.directional,He.directionalLightShadows.value=B.state.directionalShadow,He.spotLights.value=B.state.spot,He.spotLightShadows.value=B.state.spotShadow,He.rectAreaLights.value=B.state.rectArea,He.ltc_1.value=B.state.rectAreaLTC1,He.ltc_2.value=B.state.rectAreaLTC2,He.pointLights.value=B.state.point,He.pointLightShadows.value=B.state.pointShadow,He.hemisphereLights.value=B.state.hemi,He.directionalShadowMap.value=B.state.directionalShadowMap,He.directionalShadowMatrix.value=B.state.directionalShadowMatrix,He.spotShadowMap.value=B.state.spotShadowMap,He.spotLightMatrix.value=B.state.spotLightMatrix,He.spotLightMap.value=B.state.spotLightMap,He.pointShadowMap.value=B.state.pointShadowMap,He.pointShadowMatrix.value=B.state.pointShadowMatrix),ae.currentProgram=Je,ae.uniformsList=null,Je}function xn(I){if(I.uniformsList===null){let Y=I.currentProgram.getUniforms();I.uniformsList=ur.seqWithValue(Y.seq,I.uniforms)}return I.uniformsList}function Dn(I,Y){let oe=we.get(I);oe.outputColorSpace=Y.outputColorSpace,oe.batching=Y.batching,oe.batchingColor=Y.batchingColor,oe.instancing=Y.instancing,oe.instancingColor=Y.instancingColor,oe.instancingMorph=Y.instancingMorph,oe.skinning=Y.skinning,oe.morphTargets=Y.morphTargets,oe.morphNormals=Y.morphNormals,oe.morphColors=Y.morphColors,oe.morphTargetsCount=Y.morphTargetsCount,oe.numClippingPlanes=Y.numClippingPlanes,oe.numIntersection=Y.numClipIntersection,oe.vertexAlphas=Y.vertexAlphas,oe.vertexTangents=Y.vertexTangents,oe.toneMapping=Y.toneMapping}function oi(I,Y,oe,ae,B){Y.isScene!==!0&&(Y=Be),w.resetTextureUnits();let ye=Y.fog,be=ae.isMeshStandardMaterial?Y.environment:null,Ue=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:sn,Ve=(ae.isMeshStandardMaterial?D:M).get(ae.envMap||be),je=ae.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,Je=!!oe.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),He=!!oe.morphAttributes.position,it=!!oe.morphAttributes.normal,yt=!!oe.morphAttributes.color,mt=ns;ae.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(mt=_.toneMapping);let Ot=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,xt=Ot!==void 0?Ot.length:0,qe=we.get(ae),Nn=p.state.lights;if(j===!0&&(K===!0||I!==b)){let Fn=I===b&&ae.id===S;re.setState(ae,I,Fn)}let ft=!1;ae.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==Nn.state.version||qe.outputColorSpace!==Ue||B.isBatchedMesh&&qe.batching===!1||!B.isBatchedMesh&&qe.batching===!0||B.isBatchedMesh&&qe.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&qe.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&qe.instancing===!1||!B.isInstancedMesh&&qe.instancing===!0||B.isSkinnedMesh&&qe.skinning===!1||!B.isSkinnedMesh&&qe.skinning===!0||B.isInstancedMesh&&qe.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&qe.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&qe.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&qe.instancingMorph===!1&&B.morphTexture!==null||qe.envMap!==Ve||ae.fog===!0&&qe.fog!==ye||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==re.numPlanes||qe.numIntersection!==re.numIntersection)||qe.vertexAlphas!==je||qe.vertexTangents!==Je||qe.morphTargets!==He||qe.morphNormals!==it||qe.morphColors!==yt||qe.toneMapping!==mt||qe.morphTargetsCount!==xt)&&(ft=!0):(ft=!0,qe.__version=ae.version);let Nt=qe.currentProgram;ft===!0&&(Nt=fn(ae,Y,B));let Un=!1,Zt=!1,Xr=!1,At=Nt.getUniforms(),ai=qe.uniforms;if(_e.useProgram(Nt.program)&&(Un=!0,Zt=!0,Xr=!0),ae.id!==S&&(S=ae.id,Zt=!0),Un||b!==I){_e.buffers.depth.getReversed()?(q.copy(I.projectionMatrix),S1(q),w1(q),At.setValue(R,"projectionMatrix",q)):At.setValue(R,"projectionMatrix",I.projectionMatrix),At.setValue(R,"viewMatrix",I.matrixWorldInverse);let Xi=At.map.cameraPosition;Xi!==void 0&&Xi.setValue(R,Ee.setFromMatrixPosition(I.matrixWorld)),xe.logarithmicDepthBuffer&&At.setValue(R,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&At.setValue(R,"isOrthographic",I.isOrthographicCamera===!0),b!==I&&(b=I,Zt=!0,Xr=!0)}if(B.isSkinnedMesh){At.setOptional(R,B,"bindMatrix"),At.setOptional(R,B,"bindMatrixInverse");let Fn=B.skeleton;Fn&&(Fn.boneTexture===null&&Fn.computeBoneTexture(),At.setValue(R,"boneTexture",Fn.boneTexture,w))}B.isBatchedMesh&&(At.setOptional(R,B,"batchingTexture"),At.setValue(R,"batchingTexture",B._matricesTexture,w),At.setOptional(R,B,"batchingIdTexture"),At.setValue(R,"batchingIdTexture",B._indirectTexture,w),At.setOptional(R,B,"batchingColorTexture"),B._colorsTexture!==null&&At.setValue(R,"batchingColorTexture",B._colorsTexture,w));let qr=oe.morphAttributes;if((qr.position!==void 0||qr.normal!==void 0||qr.color!==void 0)&&Fe.update(B,oe,Nt),(Zt||qe.receiveShadow!==B.receiveShadow)&&(qe.receiveShadow=B.receiveShadow,At.setValue(R,"receiveShadow",B.receiveShadow)),ae.isMeshGouraudMaterial&&ae.envMap!==null&&(ai.envMap.value=Ve,ai.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),ae.isMeshStandardMaterial&&ae.envMap===null&&Y.environment!==null&&(ai.envMapIntensity.value=Y.environmentIntensity),Zt&&(At.setValue(R,"toneMappingExposure",_.toneMappingExposure),qe.needsLights&&Wr(ai,Xr),ye&&ae.fog===!0&&he.refreshFogUniforms(ai,ye),he.refreshMaterialUniforms(ai,ae,G,W,p.state.transmissionRenderTarget[I.id]),ur.upload(R,xn(qe),ai,w)),ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(ur.upload(R,xn(qe),ai,w),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&At.setValue(R,"center",B.center),At.setValue(R,"modelViewMatrix",B.modelViewMatrix),At.setValue(R,"normalMatrix",B.normalMatrix),At.setValue(R,"modelMatrix",B.matrixWorld),ae.isShaderMaterial||ae.isRawShaderMaterial){let Fn=ae.uniformsGroups;for(let Xi=0,qi=Fn.length;Xi<qi;Xi++){let eu=Fn[Xi];k.update(eu,Nt),k.bind(eu,Nt)}}return Nt}function Wr(I,Y){I.ambientLightColor.needsUpdate=Y,I.lightProbe.needsUpdate=Y,I.directionalLights.needsUpdate=Y,I.directionalLightShadows.needsUpdate=Y,I.pointLights.needsUpdate=Y,I.pointLightShadows.needsUpdate=Y,I.spotLights.needsUpdate=Y,I.spotLightShadows.needsUpdate=Y,I.rectAreaLights.needsUpdate=Y,I.hemisphereLights.needsUpdate=Y}function Wi(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(I,Y,oe){we.get(I.texture).__webglTexture=Y,we.get(I.depthTexture).__webglTexture=oe;let ae=we.get(I);ae.__hasExternalTextures=!0,ae.__autoAllocateDepthBuffer=oe===void 0,ae.__autoAllocateDepthBuffer||Q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ae.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,Y){let oe=we.get(I);oe.__webglFramebuffer=Y,oe.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(I,Y=0,oe=0){A=I,E=Y,T=oe;let ae=!0,B=null,ye=!1,be=!1;if(I){let Ve=we.get(I);if(Ve.__useDefaultFramebuffer!==void 0)_e.bindFramebuffer(R.FRAMEBUFFER,null),ae=!1;else if(Ve.__webglFramebuffer===void 0)w.setupRenderTarget(I);else if(Ve.__hasExternalTextures)w.rebindTextures(I,we.get(I.texture).__webglTexture,we.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let He=I.depthTexture;if(Ve.__boundDepthTexture!==He){if(He!==null&&we.has(He)&&(I.width!==He.image.width||I.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(I)}}let je=I.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(be=!0);let Je=we.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Je[Y])?B=Je[Y][oe]:B=Je[Y],ye=!0):I.samples>0&&w.useMultisampledRTT(I)===!1?B=we.get(I).__webglMultisampledFramebuffer:Array.isArray(Je)?B=Je[oe]:B=Je,P.copy(I.viewport),F.copy(I.scissor),L=I.scissorTest}else P.copy(Me).multiplyScalar(G).floor(),F.copy(J).multiplyScalar(G).floor(),L=se;if(_e.bindFramebuffer(R.FRAMEBUFFER,B)&&ae&&_e.drawBuffers(I,B),_e.viewport(P),_e.scissor(F),_e.setScissorTest(L),ye){let Ve=we.get(I.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ve.__webglTexture,oe)}else if(be){let Ve=we.get(I.texture),je=Y||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ve.__webglTexture,oe||0,je)}S=-1},this.readRenderTargetPixels=function(I,Y,oe,ae,B,ye,be){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=we.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&be!==void 0&&(Ue=Ue[be]),Ue){_e.bindFramebuffer(R.FRAMEBUFFER,Ue);try{let Ve=I.texture,je=Ve.format,Je=Ve.type;if(!xe.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xe.textureTypeReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=I.width-ae&&oe>=0&&oe<=I.height-B&&R.readPixels(Y,oe,ae,B,Ge.convert(je),Ge.convert(Je),ye)}finally{let Ve=A!==null?we.get(A).__webglFramebuffer:null;_e.bindFramebuffer(R.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(I,Y,oe,ae,B,ye,be){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=we.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&be!==void 0&&(Ue=Ue[be]),Ue){let Ve=I.texture,je=Ve.format,Je=Ve.type;if(!xe.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xe.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=I.width-ae&&oe>=0&&oe<=I.height-B){_e.bindFramebuffer(R.FRAMEBUFFER,Ue);let He=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,He),R.bufferData(R.PIXEL_PACK_BUFFER,ye.byteLength,R.STREAM_READ),R.readPixels(Y,oe,ae,B,Ge.convert(je),Ge.convert(Je),0);let it=A!==null?we.get(A).__webglFramebuffer:null;_e.bindFramebuffer(R.FRAMEBUFFER,it);let yt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await M1(R,yt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,He),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,ye),R.deleteBuffer(He),R.deleteSync(yt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,Y=null,oe=0){I.isTexture!==!0&&(to("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,I=arguments[1]);let ae=Math.pow(2,-oe),B=Math.floor(I.image.width*ae),ye=Math.floor(I.image.height*ae),be=Y!==null?Y.x:0,Ue=Y!==null?Y.y:0;w.setTexture2D(I,0),R.copyTexSubImage2D(R.TEXTURE_2D,oe,0,0,be,Ue,B,ye),_e.unbindTexture()},this.copyTextureToTexture=function(I,Y,oe=null,ae=null,B=0){I.isTexture!==!0&&(to("WebGLRenderer: copyTextureToTexture function signature has changed."),ae=arguments[0]||null,I=arguments[1],Y=arguments[2],B=arguments[3]||0,oe=null);let ye,be,Ue,Ve,je,Je,He,it,yt,mt=I.isCompressedTexture?I.mipmaps[B]:I.image;oe!==null?(ye=oe.max.x-oe.min.x,be=oe.max.y-oe.min.y,Ue=oe.isBox3?oe.max.z-oe.min.z:1,Ve=oe.min.x,je=oe.min.y,Je=oe.isBox3?oe.min.z:0):(ye=mt.width,be=mt.height,Ue=mt.depth||1,Ve=0,je=0,Je=0),ae!==null?(He=ae.x,it=ae.y,yt=ae.z):(He=0,it=0,yt=0);let Ot=Ge.convert(Y.format),xt=Ge.convert(Y.type),qe;Y.isData3DTexture?(w.setTexture3D(Y,0),qe=R.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(w.setTexture2DArray(Y,0),qe=R.TEXTURE_2D_ARRAY):(w.setTexture2D(Y,0),qe=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,Y.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,Y.unpackAlignment);let Nn=R.getParameter(R.UNPACK_ROW_LENGTH),ft=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Nt=R.getParameter(R.UNPACK_SKIP_PIXELS),Un=R.getParameter(R.UNPACK_SKIP_ROWS),Zt=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,mt.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,mt.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ve),R.pixelStorei(R.UNPACK_SKIP_ROWS,je),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Je);let Xr=I.isDataArrayTexture||I.isData3DTexture,At=Y.isDataArrayTexture||Y.isData3DTexture;if(I.isRenderTargetTexture||I.isDepthTexture){let ai=we.get(I),qr=we.get(Y),Fn=we.get(ai.__renderTarget),Xi=we.get(qr.__renderTarget);_e.bindFramebuffer(R.READ_FRAMEBUFFER,Fn.__webglFramebuffer),_e.bindFramebuffer(R.DRAW_FRAMEBUFFER,Xi.__webglFramebuffer);for(let qi=0;qi<Ue;qi++)Xr&&R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,we.get(I).__webglTexture,B,Je+qi),I.isDepthTexture?(At&&R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,we.get(Y).__webglTexture,B,yt+qi),R.blitFramebuffer(Ve,je,ye,be,He,it,ye,be,R.DEPTH_BUFFER_BIT,R.NEAREST)):At?R.copyTexSubImage3D(qe,B,He,it,yt+qi,Ve,je,ye,be):R.copyTexSubImage2D(qe,B,He,it,yt+qi,Ve,je,ye,be);_e.bindFramebuffer(R.READ_FRAMEBUFFER,null),_e.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else At?I.isDataTexture||I.isData3DTexture?R.texSubImage3D(qe,B,He,it,yt,ye,be,Ue,Ot,xt,mt.data):Y.isCompressedArrayTexture?R.compressedTexSubImage3D(qe,B,He,it,yt,ye,be,Ue,Ot,mt.data):R.texSubImage3D(qe,B,He,it,yt,ye,be,Ue,Ot,xt,mt):I.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,B,He,it,ye,be,Ot,xt,mt.data):I.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,B,He,it,mt.width,mt.height,Ot,mt.data):R.texSubImage2D(R.TEXTURE_2D,B,He,it,ye,be,Ot,xt,mt);R.pixelStorei(R.UNPACK_ROW_LENGTH,Nn),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ft),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Nt),R.pixelStorei(R.UNPACK_SKIP_ROWS,Un),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Zt),B===0&&Y.generateMipmaps&&R.generateMipmap(qe),_e.unbindTexture()},this.copyTextureToTexture3D=function(I,Y,oe=null,ae=null,B=0){return I.isTexture!==!0&&(to("WebGLRenderer: copyTextureToTexture3D function signature has changed."),oe=arguments[0]||null,ae=arguments[1]||null,I=arguments[2],Y=arguments[3],B=arguments[4]||0),to('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,Y,oe,ae,B)},this.initRenderTarget=function(I){we.get(I).__webglFramebuffer===void 0&&w.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?w.setTextureCube(I,0):I.isData3DTexture?w.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?w.setTexture2DArray(I,0):w.setTexture2D(I,0),_e.unbindTexture()},this.resetState=function(){E=0,T=0,A=null,_e.reset(),tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}},mo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ke(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Da=class extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ft,this.environmentIntensity=1,this.environmentRotation=new Ft,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},go=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Gc,this.updateRanges=[],this.version=0,this.uuid=zn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},dn=new U,xo=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ni(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ni(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ni(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ni(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ni(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array),r=Mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Pt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var nf=new U,sf=new _t,rf=new _t,b4=new U,of=new $e,ha=new U,$0=new Tn,af=new $e,Q0=new vr,Na=class extends Tt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ru,this.bindMatrix=new $e,this.bindMatrixInverse=new $e,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Vn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ha),this.boundingBox.expandByPoint(ha)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Tn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ha),this.boundingSphere.expandByPoint(ha)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$0.copy(this.boundingSphere),$0.applyMatrix4(s),e.ray.intersectsSphere($0)!==!1&&(af.copy(s).invert(),Q0.copy(e.ray).applyMatrix4(af),!(this.boundingBox!==null&&Q0.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Q0)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new _t,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ru?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Yp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;sf.fromBufferAttribute(s.attributes.skinIndex,e),rf.fromBufferAttribute(s.attributes.skinWeight,e),nf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=rf.getComponent(r);if(o!==0){let a=sf.getComponent(r);of.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(b4.copy(nf).applyMatrix4(of),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},_o=class extends bt{constructor(){super(),this.isBone=!0,this.type="Bone"}},yo=class extends nn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=hn,h=hn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},cf=new $e,M4=new $e,Ua=class i{constructor(e=[],t=[]){this.uuid=zn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new $e)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new $e;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:M4;cf.multiplyMatrices(a,t[r]),cf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new yo(t,e,e,Bn,mn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new _o),this.bones.push(o),this.boneInverses.push(new $e().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Rs=class extends Pt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},sr=new $e,lf=new $e,ua=[],hf=new Vn,S4=new $e,Jr=new Tt,$r=new Tn,gn=class extends Tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Rs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,S4)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sr),hf.copy(e.boundingBox).applyMatrix4(sr),this.boundingBox.union(hf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sr),$r.copy(e.boundingSphere).applyMatrix4(sr),this.boundingSphere.union($r)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Jr.geometry=this.geometry,Jr.material=this.material,Jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$r.copy(this.boundingSphere),$r.applyMatrix4(n),e.ray.intersectsSphere($r)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,sr),lf.multiplyMatrices(n,sr),Jr.matrixWorld=lf,Jr.raycast(e,ua);for(let o=0,a=ua.length;o<a;o++){let c=ua[o];c.instanceId=r,c.object=this,t.push(c)}ua.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Rs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new yo(new Float32Array(s*this.count),s,this.count,Pl,mn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Cs=class extends yn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Fa=new U,Oa=new U,uf=new $e,Qr=new vr,fa=new Tn,ec=new U,ff=new U,Ar=class extends bt{constructor(e=new ct,t=new Cs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Fa.fromBufferAttribute(t,s-1),Oa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Fa.distanceTo(Oa);e.setAttribute("lineDistance",new Xe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fa.copy(n.boundingSphere),fa.applyMatrix4(s),fa.radius+=r,e.ray.intersectsSphere(fa)===!1)return;uf.copy(s).invert(),Qr.copy(e.ray).applyMatrix4(uf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=h.getX(x),v=h.getX(x+1),y=da(this,e,Qr,c,p,v);y&&t.push(y)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(d),p=da(this,e,Qr,c,x,m);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=da(this,e,Qr,c,x,x+1);p&&t.push(p)}if(this.isLineLoop){let x=da(this,e,Qr,c,g-1,d);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function da(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(Fa.fromBufferAttribute(o,s),Oa.fromBufferAttribute(o,r),t.distanceSqToSegment(Fa,Oa,ec,ff)>n)return;ec.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ec);if(!(c<e.near||c>e.far))return{distance:c,point:ff.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var df=new U,pf=new U,Er=class extends Ar{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)df.fromBufferAttribute(t,s),pf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+df.distanceTo(pf);e.setAttribute("lineDistance",new Xe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ba=class extends Ar{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},vo=class extends yn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},mf=new $e,ol=new vr,pa=new Tn,ma=new U,za=class extends bt{constructor(e=new ct,t=new vo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(s),pa.radius+=r,e.ray.intersectsSphere(pa)===!1)return;mf.copy(s).invert(),ol.copy(e.ray).applyMatrix4(mf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let m=l.getX(g);ma.fromBufferAttribute(u,m),gf(ma,m,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)ma.fromBufferAttribute(u,g),gf(ma,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function gf(i,e,t,n,s,r,o){let a=ol.distanceSqToPoint(i);if(a<t){let c=new U;ol.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var En=class extends nn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Re:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new U,s=[],r=[],o=[],a=new U,c=new $e;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new U)}r[0]=new U,o[0]=new U;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(zt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(zt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},bo=class extends Hn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Re){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},al=class extends bo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Bl(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var ga=new U,tc=new Bl,nc=new Bl,ic=new Bl,vn=class extends Hn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(ga.subVectors(s[0],s[1]).add(s[0]),l=ga);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ga.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ga),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),tc.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,m),nc.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,m),ic.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(tc.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),nc.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),ic.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(tc.calc(c),nc.calc(c),ic.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function xf(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function w4(i,e){let t=1-i;return t*t*e}function T4(i,e){return 2*(1-i)*i*e}function A4(i,e){return i*i*e}function ao(i,e,t,n){return w4(i,e)+T4(i,t)+A4(i,n)}function E4(i,e){let t=1-i;return t*t*t*e}function R4(i,e){let t=1-i;return 3*t*t*i*e}function C4(i,e){return 3*(1-i)*i*i*e}function I4(i,e){return i*i*i*e}function co(i,e,t,n,s){return E4(i,e)+R4(i,t)+C4(i,n)+I4(i,s)}var ka=class extends Hn{constructor(e=new Re,t=new Re,n=new Re,s=new Re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Re){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(co(e,s.x,r.x,o.x,a.x),co(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Mo=class extends Hn{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(co(e,s.x,r.x,o.x,a.x),co(e,s.y,r.y,o.y,a.y),co(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Va=class extends Hn{constructor(e=new Re,t=new Re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cl=class extends Hn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ha=class extends Hn{constructor(e=new Re,t=new Re,n=new Re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Re){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ao(e,s.x,r.x,o.x),ao(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ga=class extends Hn{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ao(e,s.x,r.x,o.x),ao(e,s.y,r.y,o.y),ao(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wa=class extends Hn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Re){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(xf(a,c.x,l.x,h.x,u.x),xf(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Re().fromArray(s))}return this}},Xa=Object.freeze({__proto__:null,ArcCurve:al,CatmullRomCurve3:vn,CubicBezierCurve:ka,CubicBezierCurve3:Mo,EllipseCurve:bo,LineCurve:Va,LineCurve3:cl,QuadraticBezierCurve:Ha,QuadraticBezierCurve3:Ga,SplineCurve:Wa}),ll=class extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Xa[s.type]().fromJSON(s))}return this}},qa=class extends ll{constructor(e){super(),this.type="Path",this.currentPoint=new Re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Va(this.currentPoint.clone(),new Re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ha(this.currentPoint.clone(),new Re(e,t),new Re(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new ka(this.currentPoint.clone(),new Re(e,t),new Re(n,s),new Re(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Wa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new bo(e,t,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ya=class i extends ct{constructor(e=[new Re(0,-.5),new Re(.5,0),new Re(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=zt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new U,f=new Re,d=new U,g=new U,x=new U,m=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(g)}for(let v=0;v<=t;v++){let y=n+v*h*s,_=Math.sin(y),C=Math.cos(y);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*_,u.y=e[E].y,u.z=e[E].x*C,o.push(u.x,u.y,u.z),f.x=v/t,f.y=E/(e.length-1),a.push(f.x,f.y);let T=c[3*E+0]*_,A=c[3*E+1],S=c[3*E+0]*C;l.push(T,A,S)}}for(let v=0;v<t;v++)for(let y=0;y<e.length-1;y++){let _=y+v*e.length,C=_,E=_+e.length,T=_+e.length+1,A=_+1;r.push(C,E,A),r.push(T,A,E)}this.setIndex(r),this.setAttribute("position",new Xe(o,3)),this.setAttribute("uv",new Xe(a,2)),this.setAttribute("normal",new Xe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Za=class i extends ct{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new U,h=new Re;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Xe(o,3)),this.setAttribute("normal",new Xe(a,3)),this.setAttribute("uv",new Xe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},$t=class i extends ct{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=n/2,p=0;v(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Xe(u,3)),this.setAttribute("normal",new Xe(f,3)),this.setAttribute("uv",new Xe(d,2));function v(){let _=new U,C=new U,E=0,T=(t-e)/n;for(let A=0;A<=r;A++){let S=[],b=A/r,P=b*(t-e)+e;for(let F=0;F<=s;F++){let L=F/s,N=L*c+a,V=Math.sin(N),z=Math.cos(N);C.x=P*V,C.y=-b*n+m,C.z=P*z,u.push(C.x,C.y,C.z),_.set(V,T,z).normalize(),f.push(_.x,_.y,_.z),d.push(L,1-b),S.push(g++)}x.push(S)}for(let A=0;A<s;A++)for(let S=0;S<r;S++){let b=x[S][A],P=x[S+1][A],F=x[S+1][A+1],L=x[S][A+1];(e>0||S!==0)&&(h.push(b,P,L),E+=3),(t>0||S!==r-1)&&(h.push(P,F,L),E+=3)}l.addGroup(p,E,0),p+=E}function y(_){let C=g,E=new Re,T=new U,A=0,S=_===!0?e:t,b=_===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),g++;let P=g;for(let F=0;F<=s;F++){let N=F/s*c+a,V=Math.cos(N),z=Math.sin(N);T.x=S*z,T.y=m*b,T.z=S*V,u.push(T.x,T.y,T.z),f.push(0,b,0),E.x=V*.5+.5,E.y=z*.5*b+.5,d.push(E.x,E.y),g++}for(let F=0;F<s;F++){let L=C+F,N=P+F;_===!0?h.push(N,N+1,L):h.push(N+1,N,L),A+=3}l.addGroup(p,A,_===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var hl=class i extends ct{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Xe(r,3)),this.setAttribute("normal",new Xe(r.slice(),3)),this.setAttribute("uv",new Xe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let y=new U,_=new U,C=new U;for(let E=0;E<t.length;E+=3)d(t[E+0],y),d(t[E+1],_),d(t[E+2],C),c(y,_,C,v)}function c(v,y,_,C){let E=C+1,T=[];for(let A=0;A<=E;A++){T[A]=[];let S=v.clone().lerp(_,A/E),b=y.clone().lerp(_,A/E),P=E-A;for(let F=0;F<=P;F++)F===0&&A===E?T[A][F]=S:T[A][F]=S.clone().lerp(b,F/P)}for(let A=0;A<E;A++)for(let S=0;S<2*(E-A)-1;S++){let b=Math.floor(S/2);S%2===0?(f(T[A][b+1]),f(T[A+1][b]),f(T[A][b])):(f(T[A][b+1]),f(T[A+1][b+1]),f(T[A+1][b]))}}function l(v){let y=new U;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(v),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){let v=new U;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let _=m(v)/2/Math.PI+.5,C=p(v)/Math.PI+.5;o.push(_,1-C)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){let y=o[v+0],_=o[v+2],C=o[v+4],E=Math.max(y,_,C),T=Math.min(y,_,C);E>.9&&T<.1&&(y<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),C<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,y){let _=v*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function g(){let v=new U,y=new U,_=new U,C=new U,E=new Re,T=new Re,A=new Re;for(let S=0,b=0;S<r.length;S+=9,b+=6){v.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),E.set(o[b+0],o[b+1]),T.set(o[b+2],o[b+3]),A.set(o[b+4],o[b+5]),C.copy(v).add(y).add(_).divideScalar(3);let P=m(C);x(E,b+0,v,P),x(T,b+2,y,P),x(A,b+4,_,P)}}function x(v,y,_,C){C<0&&v.x===1&&(o[y]=v.x-1),_.x===0&&_.z===0&&(o[y]=C/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Is=class extends qa{constructor(e){super(e),this.uuid=zn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new qa().fromJSON(s))}return this}},P4={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=qf(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,f,d;if(n&&(r=F4(i,e,r,t)),i.length>80*t){a=l=i[0],c=h=i[1];for(let g=t;g<s;g+=t)u=i[g],f=i[g+1],u<a&&(a=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return So(r,o,t,a,c,d,0),o}};function qf(i,e,t,n,s){let r,o;if(s===Y4(i,e,t,n)>0)for(r=e;r<t;r+=n)o=_f(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=_f(r,i[r],i[r+1],o);return o&&r0(o,o.next)&&(To(o),o=o.next),o}function Ps(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(r0(t,t.next)||Lt(t.prev,t,t.next)===0)){if(To(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function So(i,e,t,n,s,r,o){if(!i)return;!o&&r&&V4(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?D4(i,n,s,r):L4(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),To(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=N4(Ps(i),e,t),So(i,e,t,n,s,r,2)):o===2&&U4(i,e,t,n,s,r):So(Ps(i),e,t,n,s,r,1);break}}}function L4(i){let e=i.prev,t=i,n=i.next;if(Lt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,f=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&ar(s,a,r,c,o,l,g.x,g.y)&&Lt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function D4(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Lt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,g=h<u?h<f?h:f:u<f?u:f,x=a>c?a>l?a:l:c>l?c:l,m=h>u?h>f?h:f:u>f?u:f,p=ul(d,g,e,t,n),v=ul(x,m,e,t,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=p&&_&&_.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&ar(a,h,c,u,l,f,y.x,y.y)&&Lt(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&ar(a,h,c,u,l,f,_.x,_.y)&&Lt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&ar(a,h,c,u,l,f,y.x,y.y)&&Lt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&ar(a,h,c,u,l,f,_.x,_.y)&&Lt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function N4(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!r0(s,r)&&Yf(s,n,n.next,r)&&wo(s,r)&&wo(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),To(n),To(n.next),n=i=r),n=n.next}while(n!==i);return Ps(n)}function U4(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&W4(o,a)){let c=Zf(o,a);o=Ps(o,o.next),c=Ps(c,c.next),So(o,e,t,n,s,r,0),So(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function F4(i,e,t,n){let s=[],r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=qf(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(G4(l));for(s.sort(O4),r=0;r<s.length;r++)t=B4(s[r],t);return t}function O4(i,e){return i.x-e.x}function B4(i,e){let t=z4(i,e);if(!t)return e;let n=Zf(t,i);return Ps(n,n.next),Ps(t,t.next)}function z4(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&ar(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),wo(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&k4(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function k4(i,e){return Lt(i.prev,i,e.prev)<0&&Lt(e.next,i,i.next)<0}function V4(i,e,t,n){let s=i;do s.z===0&&(s.z=ul(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,H4(s)}function H4(i){let e,t,n,s,r,o,a,c,l=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,l*=2}while(o>1);return i}function ul(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function G4(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ar(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function W4(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!X4(i,e)&&(wo(i,e)&&wo(e,i)&&q4(i,e)&&(Lt(i.prev,i,e.prev)||Lt(i,e.prev,e))||r0(i,e)&&Lt(i.prev,i,i.next)>0&&Lt(e.prev,e,e.next)>0)}function Lt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function r0(i,e){return i.x===e.x&&i.y===e.y}function Yf(i,e,t,n){let s=_a(Lt(i,e,t)),r=_a(Lt(i,e,n)),o=_a(Lt(t,n,i)),a=_a(Lt(t,n,e));return!!(s!==r&&o!==a||s===0&&xa(i,t,e)||r===0&&xa(i,n,e)||o===0&&xa(t,i,n)||a===0&&xa(t,e,n))}function xa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function _a(i){return i>0?1:i<0?-1:0}function X4(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Yf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function wo(i,e){return Lt(i.prev,i,i.next)<0?Lt(i,e,i.next)>=0&&Lt(i,i.prev,e)>=0:Lt(i,e,i.prev)<0||Lt(i,i.next,e)<0}function q4(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Zf(i,e){let t=new fl(i.i,i.x,i.y),n=new fl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function _f(i,e,t,n){let s=new fl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function To(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function fl(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Y4(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var lo=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];yf(e),vf(n,e);let o=e.length;t.forEach(yf);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,vf(n,t[c]);let a=P4.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function yf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function vf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Rr=class i extends ct{constructor(e=new Is([new Re(.5,.5),new Re(-.5,.5),new Re(-.5,-.5),new Re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Xe(s,3)),this.setAttribute("uv",new Xe(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Z4,y,_=!1,C,E,T,A;p&&(y=p.getSpacedPoints(h),_=!0,f=!1,C=p.computeFrenetFrames(h,!1),E=new U,T=new U,A=new U),f||(m=0,d=0,g=0,x=0);let S=a.extractPoints(l),b=S.shape,P=S.holes;if(!lo.isClockWise(b)){b=b.reverse();for(let ne=0,O=P.length;ne<O;ne++){let R=P[ne];lo.isClockWise(R)&&(P[ne]=R.reverse())}}let L=lo.triangulateShape(b,P),N=b;for(let ne=0,O=P.length;ne<O;ne++){let R=P[ne];b=b.concat(R)}function V(ne,O,R){return O||console.error("THREE.ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(O,R)}let z=b.length,W=L.length;function G(ne,O,R){let fe,Q,xe,_e=ne.x-O.x,Ne=ne.y-O.y,we=R.x-ne.x,w=R.y-ne.y,M=_e*_e+Ne*Ne,D=_e*w-Ne*we;if(Math.abs(D)>Number.EPSILON){let X=Math.sqrt(M),ie=Math.sqrt(we*we+w*w),ee=O.x-Ne/X,Z=O.y+_e/X,he=R.x-w/ie,ge=R.y+we/ie,Ie=((he-ee)*w-(ge-Z)*we)/(_e*w-Ne*we);fe=ee+_e*Ie-ne.x,Q=Z+Ne*Ie-ne.y;let re=fe*fe+Q*Q;if(re<=2)return new Re(fe,Q);xe=Math.sqrt(re/2)}else{let X=!1;_e>Number.EPSILON?we>Number.EPSILON&&(X=!0):_e<-Number.EPSILON?we<-Number.EPSILON&&(X=!0):Math.sign(Ne)===Math.sign(w)&&(X=!0),X?(fe=-Ne,Q=_e,xe=Math.sqrt(M)):(fe=_e,Q=Ne,xe=Math.sqrt(M/2))}return new Re(fe/xe,Q/xe)}let te=[];for(let ne=0,O=N.length,R=O-1,fe=ne+1;ne<O;ne++,R++,fe++)R===O&&(R=0),fe===O&&(fe=0),te[ne]=G(N[ne],N[R],N[fe]);let le=[],Me,J=te.concat();for(let ne=0,O=P.length;ne<O;ne++){let R=P[ne];Me=[];for(let fe=0,Q=R.length,xe=Q-1,_e=fe+1;fe<Q;fe++,xe++,_e++)xe===Q&&(xe=0),_e===Q&&(_e=0),Me[fe]=G(R[fe],R[xe],R[_e]);le.push(Me),J=J.concat(Me)}for(let ne=0;ne<m;ne++){let O=ne/m,R=d*Math.cos(O*Math.PI/2),fe=g*Math.sin(O*Math.PI/2)+x;for(let Q=0,xe=N.length;Q<xe;Q++){let _e=V(N[Q],te[Q],fe);q(_e.x,_e.y,-R)}for(let Q=0,xe=P.length;Q<xe;Q++){let _e=P[Q];Me=le[Q];for(let Ne=0,we=_e.length;Ne<we;Ne++){let w=V(_e[Ne],Me[Ne],fe);q(w.x,w.y,-R)}}}let se=g+x;for(let ne=0;ne<z;ne++){let O=f?V(b[ne],J[ne],se):b[ne];_?(T.copy(C.normals[0]).multiplyScalar(O.x),E.copy(C.binormals[0]).multiplyScalar(O.y),A.copy(y[0]).add(T).add(E),q(A.x,A.y,A.z)):q(O.x,O.y,0)}for(let ne=1;ne<=h;ne++)for(let O=0;O<z;O++){let R=f?V(b[O],J[O],se):b[O];_?(T.copy(C.normals[ne]).multiplyScalar(R.x),E.copy(C.binormals[ne]).multiplyScalar(R.y),A.copy(y[ne]).add(T).add(E),q(A.x,A.y,A.z)):q(R.x,R.y,u/h*ne)}for(let ne=m-1;ne>=0;ne--){let O=ne/m,R=d*Math.cos(O*Math.PI/2),fe=g*Math.sin(O*Math.PI/2)+x;for(let Q=0,xe=N.length;Q<xe;Q++){let _e=V(N[Q],te[Q],fe);q(_e.x,_e.y,u+R)}for(let Q=0,xe=P.length;Q<xe;Q++){let _e=P[Q];Me=le[Q];for(let Ne=0,we=_e.length;Ne<we;Ne++){let w=V(_e[Ne],Me[Ne],fe);_?q(w.x,w.y+y[h-1].y,y[h-1].x+R):q(w.x,w.y,u+R)}}}H(),j();function H(){let ne=s.length/3;if(f){let O=0,R=z*O;for(let fe=0;fe<W;fe++){let Q=L[fe];pe(Q[2]+R,Q[1]+R,Q[0]+R)}O=h+m*2,R=z*O;for(let fe=0;fe<W;fe++){let Q=L[fe];pe(Q[0]+R,Q[1]+R,Q[2]+R)}}else{for(let O=0;O<W;O++){let R=L[O];pe(R[2],R[1],R[0])}for(let O=0;O<W;O++){let R=L[O];pe(R[0]+z*h,R[1]+z*h,R[2]+z*h)}}n.addGroup(ne,s.length/3-ne,0)}function j(){let ne=s.length/3,O=0;K(N,O),O+=N.length;for(let R=0,fe=P.length;R<fe;R++){let Q=P[R];K(Q,O),O+=Q.length}n.addGroup(ne,s.length/3-ne,1)}function K(ne,O){let R=ne.length;for(;--R>=0;){let fe=R,Q=R-1;Q<0&&(Q=ne.length-1);for(let xe=0,_e=h+m*2;xe<_e;xe++){let Ne=z*xe,we=z*(xe+1),w=O+fe+Ne,M=O+Q+Ne,D=O+Q+we,X=O+fe+we;Ee(w,M,D,X)}}}function q(ne,O,R){c.push(ne),c.push(O),c.push(R)}function pe(ne,O,R){Te(ne),Te(O),Te(R);let fe=s.length/3,Q=v.generateTopUV(n,s,fe-3,fe-2,fe-1);Be(Q[0]),Be(Q[1]),Be(Q[2])}function Ee(ne,O,R,fe){Te(ne),Te(O),Te(fe),Te(O),Te(R),Te(fe);let Q=s.length/3,xe=v.generateSideWallUV(n,s,Q-6,Q-3,Q-2,Q-1);Be(xe[0]),Be(xe[1]),Be(xe[3]),Be(xe[1]),Be(xe[2]),Be(xe[3])}function Te(ne){s.push(c[ne*3+0]),s.push(c[ne*3+1]),s.push(c[ne*3+2])}function Be(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return K4(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Xa[s.type]().fromJSON(s)),new i(n,e.options)}},Z4={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new Re(r,o),new Re(a,c),new Re(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Re(o,1-c),new Re(l,1-u),new Re(f,1-g),new Re(x,1-p)]:[new Re(a,1-c),new Re(h,1-u),new Re(d,1-g),new Re(m,1-p)]}};function K4(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ls=class i extends hl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Rn=class i extends ct{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new U,f=new U,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let v=[],y=p/n,_=0;p===0&&o===0?_=.5/t:p===n&&c===Math.PI&&(_=-.5/t);for(let C=0;C<=t;C++){let E=C/t;u.x=-e*Math.cos(s+E*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(s+E*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(E+_,1-y),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let y=h[p][v+1],_=h[p][v],C=h[p+1][v],E=h[p+1][v+1];(p!==0||o>0)&&d.push(y,_,E),(p!==n-1||c<Math.PI)&&d.push(_,C,E)}this.setIndex(d),this.setAttribute("position",new Xe(g,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var li=class i extends ct{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new U,u=new U,f=new U;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let x=g/s*r,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,v=(s+1)*d+g;o.push(x,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new Xe(a,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var hi=class i extends ct{constructor(e=new Ga(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,c=new U,l=new Re,h=new U,u=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Xe(u,3)),this.setAttribute("normal",new Xe(f,3)),this.setAttribute("uv",new Xe(d,2));function x(){for(let y=0;y<t;y++)m(y);m(r===!1?t:0),v(),p()}function m(y){h=e.getPointAt(y/t,h);let _=o.normals[y],C=o.binormals[y];for(let E=0;E<=s;E++){let T=E/s*Math.PI*2,A=Math.sin(T),S=-Math.cos(T);c.x=S*_.x+A*C.x,c.y=S*_.y+A*C.y,c.z=S*_.z+A*C.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let _=1;_<=s;_++){let C=(s+1)*(y-1)+(_-1),E=(s+1)*y+(_-1),T=(s+1)*y+_,A=(s+1)*(y-1)+_;g.push(C,E,A),g.push(E,T,A)}}function v(){for(let y=0;y<=t;y++)for(let _=0;_<=s;_++)l.x=y/t,l.y=_/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Xa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var ht=class extends yn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ul,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ft,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Wt=class extends ht{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Re(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return zt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Cn=class extends yn{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ul,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ft,this.combine=Tl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function ya(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function j4(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function J4(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function bf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function Kf(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var ss=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},dl=class extends ss{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ou,endingEnd:ou}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case au:r=e,a=2*t-n;break;case cu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case au:o=e,c=2*n-t;break;case cu:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,y=(-1-d)*m+(1.5+d)*x+.5*g,_=d*m-d*x;for(let C=0;C!==a;++C)r[C]=p*o[h+C]+v*o[l+C]+y*o[c+C]+_*o[u+C];return r}},pl=class extends ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},ml=class extends ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Gn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ya(t,this.TimeBufferType),this.values=ya(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ya(e.times,Array),values:ya(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new dl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case xr:t=this.InterpolantFactoryMethodDiscrete;break;case _r:t=this.InterpolantFactoryMethodLinear;break;case T0:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xr;case this.InterpolantFactoryMethodLinear:return _r;case this.InterpolantFactoryMethodSmooth:return T0}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&j4(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===T0,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=_r;var rs=class extends Gn{constructor(e,t,n){super(e,t,n)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=xr;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ka=class extends Gn{};Ka.prototype.ValueTypeName="color";var Pi=class extends Gn{};Pi.prototype.ValueTypeName="number";var gl=class extends ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)at.slerpFlat(r,0,o,l-a,o,l,c);return r}},Li=class extends Gn{InterpolantFactoryMethodLinear(e){return new gl(this.times,this.values,this.getValueSize(),e)}};Li.prototype.ValueTypeName="quaternion";Li.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends Gn{constructor(e,t,n){super(e,t,n)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=xr;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends Gn{};Di.prototype.ValueTypeName="vector";var ja=class{constructor(e="",t=-1,n=[],s=Zp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=zn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Q4(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Gn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=J4(c);c=bf(c,1,h),l=bf(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Pi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,g,x){if(d.length!==0){let m=[],p=[];Kf(d,m,p,g),m.length!==0&&x.push(new u(f,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)d[f[g].morphTargets[x]]=-1;for(let x in d){let m=[],p=[];for(let v=0;v!==f[g].morphTargets.length;++v){let y=f[g];m.push(y.time),p.push(y.morphTarget===x?1:0)}s.push(new Pi(".morphTargetInfluence["+x+"]",m,p))}c=d.length*o}else{let d=".bones["+t[u].name+"]";n(Di,d+".position",f,"pos",s),n(Li,d+".quaternion",f,"rot",s),n(Di,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function $4(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Pi;case"vector":case"vector2":case"vector3":case"vector4":return Di;case"color":return Ka;case"quaternion":return Li;case"bool":case"boolean":return rs;case"string":return os}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Q4(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=$4(i.type);if(i.times===void 0){let t=[],n=[];Kf(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var es={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},xl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},ex=new xl,ui=class{constructor(e){this.manager=e!==void 0?e:ex,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ui.DEFAULT_MATERIAL_NAME="__DEFAULT";var Si={},_l=class extends Error{constructor(e,t){super(e),this.response=t}},Cr=class extends ui{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=es.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Si[e]!==void 0){Si[e].push({onLoad:t,onProgress:n,onError:s});return}Si[e]=[],Si[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Si[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,x=0,m=new ReadableStream({start(p){v();function v(){u.read().then(({done:y,value:_})=>{if(y)p.close();else{x+=_.byteLength;let C=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let E=0,T=h.length;E<T;E++){let A=h[E];A.onProgress&&A.onProgress(C)}p.enqueue(_),v()}},y=>{p.error(y)})}}});return new Response(m)}else throw new _l(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{es.add(e,l);let h=Si[e];delete Si[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Si[e];if(h===void 0)throw this.manager.itemError(e),l;delete Si[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var yl=class extends ui{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=es.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=fo("img");function c(){h(),es.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var Ja=class extends ui{constructor(e){super(e)}load(e,t,n,s){let r=this,o=new yo,a=new Cr(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(c){let l;try{l=r.parse(c)}catch(h){if(s!==void 0)s(h);else{console.error(h);return}}l.image!==void 0?o.image=l.image:l.data!==void 0&&(o.image.width=l.width,o.image.height=l.height,o.image.data=l.data),o.wrapS=l.wrapS!==void 0?l.wrapS:ii,o.wrapT=l.wrapT!==void 0?l.wrapT:ii,o.magFilter=l.magFilter!==void 0?l.magFilter:kt,o.minFilter=l.minFilter!==void 0?l.minFilter:kt,o.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(o.colorSpace=l.colorSpace),l.flipY!==void 0&&(o.flipY=l.flipY),l.format!==void 0&&(o.format=l.format),l.type!==void 0&&(o.type=l.type),l.mipmaps!==void 0&&(o.mipmaps=l.mipmaps,o.minFilter=si),l.mipmapCount===1&&(o.minFilter=kt),l.generateMipmaps!==void 0&&(o.generateMipmaps=l.generateMipmaps),o.needsUpdate=!0,t&&t(o,l)},n,s),o}},as=class extends ui{constructor(e){super(e)}load(e,t,n,s){let r=new nn,o=new yl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ir=class extends bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},$a=class extends Ir{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},sc=new $e,Mf=new U,Sf=new U,Ao=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new po,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Mf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Mf),Sf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sf),t.updateMatrixWorld(),sc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(sc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},vl=class extends Ao{constructor(){super(new Kt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=yr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Qa=class extends Ir{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new vl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},wf=new $e,eo=new U,rc=new U,bl=class extends Ao{constructor(){super(new Kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Re(4,2),this._viewportCount=6,this._viewports=[new _t(2,1,1,1),new _t(0,1,1,1),new _t(3,1,1,1),new _t(1,1,1,1),new _t(3,0,1,1),new _t(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),eo.setFromMatrixPosition(e.matrixWorld),n.position.copy(eo),rc.copy(n.position),rc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(rc),n.updateMatrixWorld(),s.makeTranslation(-eo.x,-eo.y,-eo.z),wf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wf)}},Pr=class extends Ir{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new bl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ml=class extends Ao{constructor(){super(new Sr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ds=class extends Ir{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.shadow=new Ml}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var cs=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var e0=class extends ui{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=es.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return es.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),es.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});es.add(e,c),r.manager.itemStart(e)}};var zl="\\[\\]\\.:\\/",tx=new RegExp("["+zl+"]","g"),kl="[^"+zl+"]",nx="[^"+zl.replace("\\.","")+"]",ix=/((?:WC+[\/:])*)/.source.replace("WC",kl),sx=/(WCOD+)?/.source.replace("WCOD",nx),rx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kl),ox=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kl),ax=new RegExp("^"+ix+sx+rx+ox+"$"),cx=["material","materials","bones","map"],Sl=class{constructor(e,t,n){let s=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(tx,"")}static parseTrackName(e){let t=ax.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);cx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=Sl;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var y5=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function jf(i,e,t){for(let n of[e,t])n.wrapS=n.wrapT=_n,n.anisotropy=8;e.colorSpace=gt,i.color.setRGB(1.19,1.2,1.35),i.map=e,i.normalMap=i.roughnessMap=t,i.normalScale.set(1.02,1.02),i.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
     float y=dot(diffuseColor.rgb,vec3(.22,.70,.08));
     diffuseColor.rgb=mix(vec3(y),diffuseColor.rgb,.55);
     diffuseColor.rgb*=1.06+1.08*(y-.086);
    `).replace("#include <normal_fragment_maps>",nt.normal_fragment_maps.replace("mapN.xy *=","mapN.z=sqrt(max(.0001,1.-dot(mapN.xy,mapN.xy)));mapN.xy *=")).replace("#include <roughnessmap_fragment>","float roughnessFactor=roughness*(.62+.76*texture2D(roughnessMap,vRoughnessMapUv).b);")}}function Jf(i,e,t){let{position:n,uv:s}=i.geometry.attributes;for(let r=0;r<n.count;r++)s.setXY(r,.5+(n.getX(r)+.102*(e-3.5)+.3*n.getY(r))/.71,.5+(n.getZ(r)+.158*t+.65*n.getY(r))/.71+.31*Math.sin(4.2*e))}function Vl(i,e,t,n){i.customProgramCacheKey=()=>e,i.onBeforeCompile=s=>{let r=`varying vec3 surfaceP;
`;s.vertexShader=r+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
surfaceP=position;`),s.fragmentShader=r+`
 float lattice(vec3 a){
    a=fract(a*vec3(.1031,.103,.0973));a+=dot(a,a.yxz+33.33);
    return fract((a.x+a.y)*a.z);
 }
 float pores(vec3 p){
   vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
   vec2 v=vec2(0.);
   for(int k=0;k<2;k++){
    vec3 r=i+vec3(0.,0.,float(k));
    v[k]=mix(mix(lattice(r),lattice(r+vec3(1,0,0)),f.x),mix(lattice(r+vec3(0,1,0)),lattice(r+vec3(1,1,0)),f.x),f.y);
   }
   return mix(v.x,v.y,f.z);
 }
 `+s.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
vec3 mm=surfaceP*1000.;
`+e).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+t).replace("#include <opaque_fragment>",n+`
#include <opaque_fragment>`)}}function o0(i){Vl(i,`
  float band=mm.y+.031*sin(mm.x*.86)+.02*cos(mm.z*.53);
  float aa=1.-smoothstep(.15,.85,fwidth(band));
  float lines=aa*(pores(vec3(band*4.2,mm.xz*.024))-.5)+.39*(pores(vec3(band*.94,mm.xz*.012))-.5);
  diffuseColor.rgb*=.96+.24*lines;`,"roughnessFactor=.208+.128*lines;",`
   float softbox=exp(-pow(abs(normal.x-.32)*8.,2.))+.7*exp(-pow(abs(normal.x+.71)*13.,2.));
   outgoingLight+=vec3(.81,.89,.93)*softbox*(.21+lines*.05);
  `)}function Hl(i,e){let t=e.concrete_floor_02,n=e.asphalt_02;for(let r of[t,n])r.wrapS=r.wrapT=_n,r.anisotropy=6;let s=new ht({roughness:.72});s.onBeforeCompile=r=>{Object.assign(r.uniforms,{mineral:{value:t},asphalt:{value:n}});let o=`varying vec3 civicP;varying vec3 civicN;
`;r.vertexShader=o+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   civicP=(instanceMatrix*vec4(position,1.)).xyz;
   civicN=normalize(mat3(instanceMatrix)*normal);`),r.fragmentShader=o+`uniform sampler2D mineral,asphalt;
`+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    vec3 nrm=abs(civicN);
    vec2 q=nrm.y>.6?civicP.xz:nrm.z>.6?civicP.xy:civicP.zy;
    vec3 tint=diffuseColor.rgb;
    float road=1.-smoothstep(.045,.091,tint.g);
    road*=step(.93,nrm.y)*step(civicP.y,.015);
    float glazing=smoothstep(.01,.06,tint.g-tint.r)*step(.78,1.-nrm.y)*step(tint.r,tint.b);
    float rock=texture2D(mineral,q*.49).g;
    float grain=texture2D(mineral,q*1.25+vec2(.18,.27)).r;
    float grit=texture2D(asphalt,q*.235).r;
    float target=mix(.47+.92*rock+.39*grain,.18+2.43*grit,road);
    diffuseColor.rgb*=mix(vec3(target),vec3(.56,.74,.8)*(.77+.36*rock),glazing);
   `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
     roughnessFactor=mix(.5+.29*grain,.115+.049*rock,glazing);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
     metalnessFactor=glazing*.56;`)},i.traverse(r=>{r.isInstancedMesh&&r.geometry.type==="BoxGeometry"&&r.material.isMeshLambertMaterial&&(r.material=s)})}function Gl(i,e,t){let n=new Wt({color:i,roughness:t,metalness:.19,clearcoat:e,clearcoatRoughness:.125,envMapIntensity:1.18});return Vl(n,`
 float speck=pores(mm*1.63);
 float skin=pores(mm*.075);
 float roadFilm=(1.-smoothstep(280.,800.,mm.y+65.*skin))*(.06+.11*speck);
 diffuseColor.rgb*=(1.+.032*(skin-.5)+.018*(speck-.5))*(1.-roadFilm);
 `,"roughnessFactor+=.08*(speck-.5)+roadFilm;",""),n}function Ui(i){Vl(i,`
  vec2 grainCoord=vec2(mm.x+.17*mm.z,mm.y+.81*mm.z);
  float pix=max(.001,fwidth(grainCoord.y));
  float brush=pores(vec3(grainCoord*vec2(.016,1.1),.5))-.5;
  float change=pores(mm*.033)-.5;
  brush*=1.-smoothstep(.4,2.4,pix);
  diffuseColor.rgb*=.99+.112*brush+.055*change;`,"roughnessFactor=clamp(roughnessFactor+.157*brush+.086*change,.16,.66);","")}var me=(i=0,e=0,t=0)=>new U(i,e,t),{sin:ce,cos:Oe,PI:Ce,sqrt:b5}=Math,Rt=(i,e,t)=>i+(e-i)*t;function ue(i,e=0,t=1){let n=Ni.clamp((i-e)/(t-e),0,1);return n*n*n*(10+n*(-15+6*n))}function Ct(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}function Qe(i,e=0,t=0,n=0){let s=new Vt;return i.add(s),s.position.set(e,t,n),s}function rt(i,e,t,n=0,s=0,r=0){let o=new Tt(e,t);return i.add(o),o.position.set(n,s,r),o}function It(i,e=.7,t=0){return new ht({color:i,roughness:e,metalness:t})}var $f=new An,lx=new Ls(1,0),hx=new $t(1,1,1,12),Wl=new Cn;function Us(i,e,t,n,s=!1){if(!n.length)return;let r=new gn(e,t,n.length),o=new bt;return n.forEach(([a,c,l,h,u,f,d,g=0,x=0,m=0],p)=>{o.position.set(c,l,h),o.scale.set(u,f,d),o.rotation.set(x,g,m,"YXZ"),o.updateMatrix(),r.setMatrixAt(p,o.matrix),r.setColorAt(p,new ke(a))}),i.add(r),r.castShadow=s,r.receiveShadow=!0,r}function qt(i){let e=[],t=[],n=[],s=[];return{block:(...r)=>e.push(r),ball:(...r)=>t.push(r),cylinder:(...r)=>n.push(r),shine:(...r)=>s.push(r),finish(r=!1){Us(i,$f,Wl,e,r),Us(i,lx,Wl,t,r),Us(i,hx,Wl,n,r),Us(i,$f,new Ht,s)}}}var Xl=`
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
}`;function Qf(i){let e={value:0},t=rt(i.scene,new Rn(1,32,18),new Gt({depthWrite:!1,side:ln,uniforms:{clock:e},vertexShader:`varying vec3 ray;
    void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 ray;
    uniform float clock;
    ${Xl}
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
    }`}));return t.renderOrder=-20,{clock:e,sky:t}}function ed(i){let e=i.roots.bay.root,t=i.props.aerial;t.anisotropy=Math.min(4,i.r.capabilities.getMaxAnisotropy());let n={clock:i.weather.clock,photo:{value:t},county:{value:i.props.route},...Object.fromEntries(["dadeland","redland","nursery","orchard","field","groves","close"].map(o=>[o,{value:i.props.terrain[o]}]))},s=`
    float bank(vec2 p,float t){
      vec2 offset=vec2(.068*t,.029*t);
      vec2 base=(p+offset)*.36;
      float broad=fbm(base+.31*noise(base*1.74));
      float detail=fbm(3.*base-vec2(.017*t,0.));
      return broad*.65+detail*.35;
    }
  `,r=rt(e,new Et(150,150),new Gt({uniforms:n,vertexShader:`varying vec2 pos;
      void main(){
        vec4 world=modelMatrix*vec4(position,1.);
        pos=world.xz;
        gl_Position=projectionMatrix*viewMatrix*world;
      }`,fragmentShader:`uniform sampler2D photo,county,dadeland,redland,nursery,orchard,field,groves,close;
      uniform float clock;
      varying vec2 pos;
      ${Xl}
      ${s}
      // Scene coordinates are Mercator kilometres. Lock every registered
      // crop to the ground, feathering its border and filtering its mip chain.
      vec3 survey(vec3 base,sampler2D tile,vec2 p,float span,float top){
        vec2 q=p/span;
        float w=(1.-smoothstep(.355,.492,max(abs(q.x),abs(q.y))))*
          (1.-smoothstep(top*.63,top,cameraPosition.y));
        return mix(base,texture2D(tile,.5+q).rgb,w);
      }
      void main(){
        vec2 u=vec2(.5)+pos/vec2(25.716,-19.903);
        // County imagery blended over matching EPSG:3857 coordinates.
        vec2 r=.5+(pos-vec2(-14.193235,15.877792))/vec2(56.,-63.);
        vec2 g=(pos-vec2(-28.119971,31.850009))*vec2(1.,-1.);
        float city=1.-smoothstep(.38,.482,max(abs(u.x-.5),abs(u.y-.5)));

        vec3 rgb=mix(texture2D(county,r).rgb,texture2D(photo,u).rgb,city);
        rgb=survey(rgb,dadeland,g-20.4,28.6,31.);
        rgb=survey(rgb,redland,g-8.1,15.7,23.);
        rgb=survey(rgb,nursery,g-3.1,7.9,15.);
        rgb=survey(rgb,orchard,g-1.,3.5,8.);
        rgb=survey(rgb,field,g-.26,1.33,4.1);
        rgb=survey(rgb,groves,g,.48,1.9);
        rgb=survey(rgb,close,g,.16,.84);
        float coast=smoothstep(.018,.09,rgb.g-rgb.r)*smoothstep(.05,.24,rgb.b);
        float marine=smoothstep(1.,4.,pos.x);
        rgb=mix(rgb*vec3(1.12,1.03,.895),rgb*vec3(.43,1.49,1.74),marine*coast);
        rgb+=vec3(0.,.085,.119)*marine*coast;
        float shade=smoothstep(.52,.68,bank(pos+vec2(-.42,.49),clock));
        vec3 light=pow(rgb,vec3(2.17))*1.42;
        light*=1.-.36*shade*smoothstep(.18,.6,cameraPosition.y);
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
      }`}));r.rotation.x=-Ce/2;for(let[o,a,c]of[[.31,7.6,4],[.67,3.9,3],[1.05,3.55,3.1],[2.2,1,0],[5.25,.78,9]]){let l=rt(e,new Et(120,120),new Gt({uniforms:{...n,scale:{value:a},seed:{value:c},level:{value:o}},transparent:!0,depthWrite:!1,side:vt,vertexShader:`varying vec2 pos;
        void main(){
          vec4 world=modelMatrix*vec4(position,1.);
          pos=world.xz;
          gl_Position=projectionMatrix*viewMatrix*world;
        }`,fragmentShader:`varying vec2 pos; uniform float level,clock,scale,seed;
        ${Xl}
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
        }`}),0,o,0);l.rotation.x=-Ce/2}i.bay=o=>{let a=i.weather.clock.value,c=i.cam,l=ue(c.aspect,.64,1.67),h=3.95-2.18*l+.19*ce(a*.235),u=.74-1.25*l+.13*Oe(a*.29),f=Math.min(24.1,20.2/c.aspect/.65)+.21*ce(a*.47),[d,g]=[[3.88,-4.43],[3.13,-2.29],[2.29,-1.87],[3.25,1.61],[3,2.84]][i.zone],x=ue(o,0,1.12),m=ue(o,.54,4.65),p=me(h,f+2.45*x,u);new Mo(p,me(d,f+3,g),me(-28.12,7.6,31.85),me(-28.119971,.18,31.850009)).getPoint(m,c.position),c.rotation.set(-Ce/2,0,0)}}var{cos:a0,sin:hs,PI:ql}=Math,ls=-.27,Fi=.242,ux=.137;function Yl(i,e,t,n,s,r=112){let o=a=>Math.sign(a)*Math.abs(a)**s;return Array.from({length:r},(a,c)=>{let l=2*ql*c/r;return me(i*o(a0(l))*(1-.054*hs(l)),e,t*o(hs(l))+n)})}function fx(){let i=[[.156,-.069,.185,0,.36],[.171,-.069,.197,0,.36],[.18,-.065,.205,.002,.36],[.184,-.056,.21,.004,.36],[.204,.013,.253,.022,.4],[.222,.069,.289,.041,.45],[.228,.076,.295,.042,.45],[.231,.077,.299,.042,.45],[.231,.081,.299,.042,.45],[.223,.081,.29,.042,.45],[.218,.076,.285,.04,.45],[.2,.016,.249,.022,.4],[.179,-.052,.205,.003,.36],[.175,-.06,.201,.001,.36],[.168,-.064,.193,0,.36],[.154,-.064,.185,0,.36]],e=[],t=[],n=[],s=112;i.forEach(([o,a,c,l,h],u)=>{Yl(o,a,c,l,h,s).forEach((d,g)=>{e.push(d.x,d.y,d.z);let x=.97+.029*hs(g*3.25+u*.04),m=u>10?.31+.65*ue(a,-.055,.063):.9;n.push(x*m,x*m,x*m);let p=u*s+g,v=u*s+(g+1)%s;u&&t.push(p-s,p,v,v,v-s,p-s),g>0&&g<s-1&&(u||t.push(0,p,v),u===i.length-1&&t.push(u*s,v,p))})});let r=new ct;return r.setAttribute("position",new Xe(e,3)),r.setAttribute("color",new Xe(n,3)),r.setIndex(t),r.computeVertexNormals(),r}function td(i,{add:e,box:t,tor:n,rod:s,mat:r,wood:o,steel:a,group:c}){let l=c(i),h=r(9674135,.78,.4);h.vertexColors=!0,Ui(h);let u=r(2374194,.61,.39),f=r(12305340,.86,.31);o0(f);let d=r(2170649,.01,.86),g=(m,p,v,y=!1,_=i)=>e(_,new hi(new vn(m,y),y?144:36,p,10,y),v);e(l,fx(),h).name="pressed basin",g(Yl(.226,.079,.294,.042,.45),.0055,f,!0,l),g(Yl(.205,.018,.257,.024,.4),.0026,f,!0,l);let x=n(i,.103,.034,d,0,ls,Fi);x.rotation.y=ql/2;for(let m of[-1,1])n(x,.091,.008,u,0,0,.018*m),n(x,.071,.005,f,0,0,.012*m),n(x,.105,.0012,d,0,0,.0335*m);for(let m=0;m<10;m++){let p=m*.2*ql;s(x,[0,0,0],[.088*a0(p),.088*hs(p),0],.0042,u)}s(i,[-.085,ls,Fi],[.085,ls,Fi],.015,a);for(let m of[-1,1]){let p=(C,E,T)=>me(m*C,E,T);g([p(.053,ls,Fi),p(.067,-.155,.18),p(.083,-.093,.115),p(.115,-.091,-.176),p(.133,-.082,-.228),p(.181,.041,-.542),p(.203,.085,-.698)],.014,u);let v=p(.181,.041,-.542),y=p(.022,.044,-.156),_=C=>v.clone().addScaledVector(y,C).toArray();s(i,_(0),_(1.08),.017,o,.019),s(i,_(-.048),_(.045),.018,f),s(i,_(1.01),_(1.065),.0197,f),g([p(.094,-.092,.038),p(.138,-.36,-.072),p(.146,-.395,-.096),p(.164,-.395,-.197),p(.162,-.353,-.23),p(.156,-.3,-.238),p(.133,-.082,-.228)],.0108,u),t(i,.034,.013,.358,.004,o,m*.099,-.074,0);for(let C of[-.142,.012]){let E=.204*(1-.054*(C-.022)/.253)*(1-Math.abs((C-.022)/.253)**5)**.2;s(l,[m*(E-.005),.013,C],[m*(E+.005),.013,C],.0068,f)}s(i,p(.056,ls,Fi).toArray(),p(.078,ls,Fi).toArray(),.021,u)}return s(i,[-.156,-.3,-.238],[.156,-.3,-.238],.008,u),{trough:l,tyre:x}}function nd(i,e,t){let s=ue(e,-.27,.42)*(1-ue(e,t-.54,t))*(.092+.005*hs(16*i)+.0024*hs(37*i)),r=ls*(1-a0(s))+Fi*hs(s),o=i+Fi*(1-a0(s))-ls*hs(s);return{y:r,z:o,pitch:s,axleZ:Fi,spin:i/ux-s}}async function sd(){let i=new URL("assets/rapier.mjs",document.baseURI),{default:e}=await import(i.href);return await e.init(),e}var Zl=me(0,1,0);function id(i,e=me(1,1,1),t=me()){let n=i.attributes.position,s=new Float32Array(n.count*3);for(let r=0;r<n.count;r++)s[3*r]=n.getX(r)*e.x+t.x,s[3*r+1]=n.getY(r)*e.y+t.y,s[3*r+2]=n.getZ(r)*e.z+t.z;return s}function rd(i,e){let t=new i.World({x:0,y:-9.81,z:0}),n=i.ColliderDesc,s=i.RigidBodyDesc;t.lengthUnit=.13,t.timestep=1/120,t.numSolverIterations=7,t.maxCcdSubsteps=5;let{tray:r,trough:o,nuts:a}=e.carrier,{curve:c,groups:l,members:h}=e.tree,u=e.serviceProps,f=[],d={},g=(J,se,H)=>n.convexHull(id(J,se,H));function x(J,se,H,j=.54,K=.08){return d[J]=(d[J]||0)+1,t.createCollider(H.setFriction(j).setRestitution(K),se)}function m(J,se,H=null){let j=t.createRigidBody(s.kinematicPositionBased().setCcdEnabled(!0));j.setEnabled(!1);let K={body:j,node:J,mode:se,locate:H,p:me(),q:new at,active:!1};return f.push(K),j}function p(J,se,H,j,K){let q=j.clone().sub(H);if(q.length()<1e-4)return;let pe=H.clone().lerp(j,.5);x(J,se,n.capsule(q.length()*.5,K).setTranslation(...pe.toArray()).setRotation(new at().setFromUnitVectors(Zl,q.normalize())))}let v=m(e.roots.orchard.root,"orchard");for(let J=0;J<16;J++){let se=c.getPointAt(J/16),H=c.getPointAt((J+1)/16);p("trunk",v,se,H,.089),J>10&&p("sheath",v,se,H,.104)}for(let{branch:J,segments:se,spikes:H,path:j}of l){let K=m(J,"orchard");for(let q=0;q<60;q+=4)p("rachis",q<12?v:K,j[q],j[q+4],.024*(1-(q+2)/60)+.001);for(let q of H)for(let pe=1;pe<q.length;pe+=5)p("spike",K,q[pe-1],q[Math.min(pe+4,q.length-1)],pe===1?.0038:.0019);for(let q of se)for(let pe=1;pe<q.length;pe+=2)p("branch",K,q[pe-1],q[Math.min(pe+1,q.length-1)],.007)}for(let J of h){let se=m(J.pivot,"orchard"),H=me(1,1,1).multiplyScalar(J.size);x("husk",se,g(J.surface.geometry,H)),x("calyx",se,g(J.calyx.geometry,J.calyx.scale.clone().multiplyScalar(J.size),J.calyx.position.clone().multiplyScalar(J.size))),p("pedicel",se,me(0,.067*J.size,0),J.local.clone().multiplyScalar(J.size),.003),x("pedicel",m(J.tie,"orchard"),n.cylinder(J.length*.5,.0035))}let y=m(e.pruner,"orchard");for(let J of e.pruner.children)J.isMesh&&J.geometry.type!=="BufferGeometry"&&x("pruner",y,g(J.geometry.clone().applyQuaternion(J.quaternion),J.scale,J.position));let _=o.getObjectByName("pressed basin").geometry,C=[!1,!0].map(J=>{let se=J?1.28:1,H=J?1.55:1,j=m(r,"orchard"),K=x("basin",j,n.trimesh(id(_,me(se,1,H)),new Uint32Array(_.index.array)),.6,.1),q=x("cushion",j,n.cuboid(.16*se,.04,.185*H).setTranslation(0,-.022,0),.71,.05);return{shell:K,pad:q,large:J}}),E=m(u.top,"bench unfold");x("table",E,n.cuboid(.407,.0185,.314),.56,.1);for(let[J,se,H]of[["jar","ball_jar",u.jar],["pitcher","pitcher",u.pitcher],["cup","tasting_cup",u.cup],["opener","furador_de_coco",u.tool]]){let j=m(H,"bench unfold");e.props[se].traverse(K=>{if(!K.isMesh||J==="jar"&&K.name!=="jar_glass")return;let q=J==="jar"?me(1,1,1):e.props[se].scale;x(J,j,g(K.geometry.clone().applyQuaternion(K.quaternion),q,K.position),.46,.065)})}let T=m(u.lid,"bench");x("lid",T,n.cylinder(75e-5,.046).setTranslation(0,.01997,0));for(let J=0;J<32;J++){let se=J*Math.PI/16;x("lid",T,n.cuboid(.00455,.0104,94e-5).setRotation(new at().setFromAxisAngle(Zl,se)).setTranslation(.0479*ce(se),.0104,.0479*Math.cos(se)))}x("sieve",m(u.sieve,"bench"),n.cylinder(.002,.0465).setTranslation(0,.002,0));for(let{g:J,cap:se,plug:H}of u.nuts)x("husk",m(J,"bench"),g(e.art.fruit)),x("calyx",m(se,"bench"),g(e.art.rosette)),x("plug",m(H,"bench"),n.cylinder(.023,.0094).setTranslation(0,.023,0));let A=m(u.landing,"bench");x("destination",A,n.cuboid(.73,.014,.35).setTranslation(0,-.014,-.14));for(let J of a){let se=m(J,"drive arrival unfold");x("husk",se,g(e.art.fruit,void 0,me(0,-.066,0))),x("calyx",se,g(e.art.rosette,void 0,me(0,.067,0)))}let S=J=>f.find(se=>se.node===J).body.collider(0).shape,b=[u.cup,u.pitcher,u.jar].map(J=>({node:J,shell:S(J)})),P=S(u.tool),F=me(),L=null;function N(J){let se=u.tool;for(let{node:H,shell:j}of b){if(H.position.distanceTo(se.position)>.35)continue;if(!J&&L&&se.position.distanceToSquared(L)<.04){let q=se.position.clone().sub(L);if(q.lengthSq()>1e-8){let pe=P.castShape(L,se.quaternion,q,j,H.position,H.quaternion,F,3e-4,1,!1);pe&&pe.time_of_impact>0&&se.position.copy(L).addScaledVector(q,pe.time_of_impact)}}let K=P.contactShape(se.position,se.quaternion,j,H.position,H.quaternion,3e-4);K&&K.distance<0&&se.position.addScaledVector(K.normal1,K.distance-3e-4)}L=se.position.clone()}let V=u.nuts.map(({g:J,cap:se})=>({g:J,cap:se,hull:S(J),petal:S(se)}));function z(){for(let{g:J,cap:se,hull:H,petal:j}of V){if(J.position.distanceTo(se.position)>.176)continue;let K=Zl.clone().applyQuaternion(J.quaternion);if(!(K.dot(se.position.clone().sub(J.position))<.099))for(let q=0;q<4;q++){let pe=H.contactShape(J.position,J.quaternion,j,se.position,se.quaternion,12e-5);if(!pe||pe.distance>=8e-5)break;se.position.addScaledVector(K,(12e-5-pe.distance)/Math.max(.4,K.dot(pe.normal1)))}}}let W=t.timestep,G=0,te="",le=0;function Me(J,se,H){let j=J!==te||se<le||Math.abs(se-le)>.45;J==="bench"&&(z(),N(j)),te=J,le=se;let q=J==="arrival"||J==="drive"||J==="unfold"||J==="orchard"&&se>8.6;if(!q&&J!=="orchard"&&J!=="bench")return;if(J==="orchard")for(let{shell:Ee,pad:Te,large:Be}of C){let ne=Be===o.scale.x>1;Ee.setEnabled(ne),Te.setEnabled(ne)}for(let Ee of f){let{node:Te,body:Be,p:ne,q:O,locate:R}=Ee,fe=Ee.mode.includes(J)&&(Te.visible||R&&J==="orchard")&&(!R||q);fe!==Ee.active&&Be.setEnabled(fe),fe&&(Te.getWorldPosition(ne),Te.getWorldQuaternion(O),R&&R(ne,O),(j||!Ee.active)&&(Be.setTranslation(ne,!0),Be.setRotation(O,!0))),Ee.active=fe}G+=Math.min(.083,Math.max(0,H));let pe=Math.max(j?1:0,Math.floor(G/W));G=Math.max(0,G-pe*W);for(let Ee=0;Ee<pe;Ee++){for(let{body:Te,p:Be,q:ne,active:O}of f)if(O){let R=1/(pe-Ee),fe=Te.translation(),Q=Te.rotation();Te.setNextKinematicTranslation(me(fe.x,fe.y,fe.z).lerp(Be,R)),Te.setNextKinematicRotation(new at(Q.x,Q.y,Q.z,Q.w).slerp(ne,R))}t.step()}}return{step:Me,counts:d,world:t,paths:f}}function Co(i,e=!1){let t=i.clone(),n=t.attributes.position;for(let s=0;s<n.count;s++){let r=n.getX(s),o=n.getY(s),a=n.getZ(s),c=Math.hypot(r,a),l=Math.max(0,Math.min(1,(c-.014)/.006)),h=e?-.007*(c/.035)**2:4e-4+6e-4*l,u=e?h:h+.0015*l;n.setY(s,Math.max(u,o+h+(e?.004:.006)*l))}return t.computeVertexNormals(),t}function od(i,e,t){let n=Ct(412);for(let s of[-1,1])for(let r=0;r<48;r++){let o=[],a=2*Ce*(r+.4*n())/48,c=.71+.05*n();for(let l=0;l<=27;l++){let h=l/27,u=i.getPointAt(c+.236*h),f=a+s*2.35*h,d=.093+.008*ce(h*Ce)+.0017*s*Oe(48*f)+.0014*n();o.push(u.add(me(Oe(f)*d,0,ce(f)*d)))}t(e,o,.0013+.0017*n(),.0012,[9987118,12751180,7553568,9988406][r%4],32,.56,4)}}function ad(i,e,t){if(t<0)return 0;let n=3e3,s=.23,r=Math.sqrt(n/(.48+Math.max(0,i-e))),o=r*Math.sqrt(1-s*s);return e*9.81/n*(1-Math.exp(-s*r*t)*(Oe(o*t)+s*r/o*ce(o*t)))}function c0(i=0,e=new ke(9016887)){let t=new ht({roughness:.71,side:vt});return t.onBeforeCompile=n=>{n.uniforms.husk={value:e},n.uniforms.ripeness={value:[.27,.68,.19,.49,.91,.38,.56,.14,.77][i%9]},n.vertexShader=`varying vec3 bract;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
bract=position;`),n.fragmentShader=`uniform float ripeness;uniform vec3 husk;varying vec3 bract;
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
     float a=atan(bract.z,bract.x), r=length(bract.xz);
     float veins=.5+.27*sin(81.*a+390.*r)+.16*sin(177.*a-210.*r)+.07*sin(a*363.);
     float layer=sin(a*3.+bract.y*262.);
     float edge=r*27.-bract.y*10.+.115*layer+.07*sin(6.*a+3.*ripeness)+.11*veins;
     float dry=smoothstep(.62,1.09,edge+.72*ripeness);
     vec3 alive=mix(husk,vec3(.39,.31,.036),.43*smoothstep(.004,.031,r));
     vec3 old=mix(vec3(.23,.087,.022),vec3(.084,.025,.004),smoothstep(.71,1.1,edge));
     diffuseColor.rgb=mix(alive,old,dry)*(.68+.54*veins)*(.66+.34*smoothstep(.0,.006,bract.y));
   `)},t}var cd={"0":[[-.317943,.171283,-.93251],[-.735156,.139115,.66347],[-.253867,.850998,-.459732]],"1":[[-.786363,.610038,.097399],[.695953,.24445,.675199],[-.166899,.969589,-.179003]],"2":[[-.674751,.628051,-.387637],[-.057473,-.151515,.986783],[.626752,.763891,.153795]],"3":[[-.119776,.938159,-.324826],[.525566,-.100049,.844849],[.618823,.726427,-.298935]],"4":[[-.13096,.837507,-.530501],[-.009846,.183931,.98289],[.816075,.569508,-.098399]],"5":[[-.189319,.918138,.34811],[.339425,-.68933,.640011],[.856958,.507153,.091752]],"6":[[-.563003,.822877,-.076816],[.673493,.161624,.721308],[.091063,.95023,-.297945]],"7":[[.05141,.695176,-.716999],[.77282,.064027,.631388],[-.456643,.747003,.483181]],"8":[[.09871,.570014,-.815684],[.583151,.282851,.761531],[-.661132,.709975,.242568]],"9":[[.532019,.526171,-.6634],[.533319,-.103119,.839605],[-.111982,.975201,.190903]],"10":[[-.664614,.502548,-.552932],[-.114459,.36416,.924276],[.4371,.853954,-.282324]],"11":[[.01773,.783721,.62086],[.823828,-.436444,.361695],[.556328,.500238,-.663522]],"12":[[.039454,.713102,-.699949],[.724975,.22438,.651203],[-.610348,.647427,.456414]],"13":[[-.046297,.809281,-.585594],[.360486,.20253,.910512],[-.787312,.589518,.18058]],"14":[[-.69936,.577345,-.421389],[-.116578,.341266,.932709],[.664444,.724801,-.182148]],"15":[[-.005073,.83897,-.544155],[.700008,.005059,.714117],[-.571963,.602733,.556392]],"16":[[-.007385,.647187,-.762296],[.88687,.080767,.454905],[-.181064,.966601,.181379]],"17":[[-.347817,.83222,-.431779],[.039695,.259132,.965026],[.476434,.844025,-.246238]],"18":[[.334474,.596808,-.729347],[.676559,-.021624,.736071],[-.54376,.659386,.519168]],"19":[[.086418,.942095,-.32402],[.459989,-.005745,.887906],[-.738198,.553227,.386011]],"20":[[-.011832,.898919,-.437955],[.656274,-.086163,.749586],[-.594391,.5529,.583953]],"21":[[-.462161,.831988,-.306926],[.445048,.13635,.885065],[.619074,.667287,-.414096]],"22":[[.139046,.780288,-.609768],[.714164,-.025187,.699525],[-.539462,.617,.572968]],"23":[[-.117359,.989351,-.086091],[.739638,.079087,.668342],[-.514887,.705997,.486271]],"24":[[-.193165,.891299,-.410211],[.644382,.167867,.746052],[-.632668,.665036,.396811]],"25":[[.303147,.802241,.514306],[.679438,-.216377,.701103],[-.25128,.829129,.499404]],"26":[[-.36315,.896362,.254278],[.494097,-.387508,.778271],[.42409,.888876,.17334]],"27":[[.319121,.939766,.122484],[.661568,-.104245,.742604],[-.548129,.60858,.573746]],"28":[[.144913,.988921,.032165],[.68061,-.107607,.7247],[-.596738,.492455,.633555]],"29":[[.285708,.941591,.178263],[.688732,-.088804,.719557],[-.595763,.496275,.631489]],"30":[[-.0037,.858685,-.51249],[.540153,.029038,.841066],[-.719753,.533842,.443812]],"31":[[.006693,.680502,-.732716],[.778186,.056074,.625526],[-.42502,.780295,.458799]],"32":[[.121492,.753672,-.645924],[.569353,.036379,.821288],[-.580206,.725531,.370088]],"33":[[.011334,.839008,-.544001],[.65206,.017878,.757956],[-.642526,.543722,.539932]],"34":[[.005618,.588054,-.808802],[.778144,.150268,.609846],[-.440507,.822687,.35936]],"35":[[-.003313,.62412,-.781322],[.766313,.188759,.614113],[-.534397,.717868,.44619]],"36":[[.303511,.951109,-.057208],[.669289,-.123237,.73271],[-.57761,.533994,.617428]],"37":[[-.013473,.712094,-.701955],[.797755,-.022386,.602566],[-.26982,.880427,.389931]],"38":[[-.304164,.907015,-.291219],[.104901,.041149,.993631],[.541049,.835972,-.09174]],"39":[[-.005885,.648194,-.761452],[.718931,.142551,.680306],[-.617943,.579209,.531661]],"40":[[589e-6,.726277,-.687402],[.552344,.147211,.820515],[-.701699,.613484,.362294]]};var us=Object.fromEntries(Object.entries(cd).map(([i,[e,t,n]])=>{let s=me(...t).normalize(),r=me(...n).normalize(),o=s.clone().cross(r).normalize(),a=new at().setFromRotationMatrix(new $e().makeBasis(s,r,o));return[i,{d:me(...e).normalize(),X:s,Y:r,Z:o,rotation:a}]})),px=new Set([1,7,13,37,16,34,23,25]),Dr=i=>px.has(i),jl=i=>Dr(i)?.019:.0185+.011*(.5+.5*Math.cos(i*19.35+1.08)),l0=(i,e)=>.067*i+jl(e),Io=960,ld=-.6,ud=i=>ue(i,-.399,-.34)*(1-.72*ue(i,-.269,-.223)+.72*ue(i,-.215,-.166))*(1-ue(i,-.012,.002)),fd=i=>ud(i)*(1-1.72*ue(i,-.283,-.249)+1.72*ue(i,-.197,-.161)+.08*ce(214*i));function dd(i,e,t){let n=2*Math.PI*i,s=[],r=0,o=0;for(let a=0;a<=1.2*Io;a++){let c=ld+a/Io;o+=(n*n*(t(c)-r)-2*e*n*o)/Io,r+=o/Io,s.push(r)}return a=>{let c=(a-ld)*Io,l=Math.floor(c);return l<0||l+1>=s.length?0:s[l]+(s[l+1]-s[l])*(c-l)}}var mx=2e11*.024*.0015**3/12,hd=dd(16,.21,i=>1.19*.219**3/(3*mx)*fd(i)),gx=dd(9.2,.34,i=>.0023*fd(i)),pd=i=>.003-.0022*ue(i,-.39,-.272)-.004*ue(i,-.2,.04),xx=pd(0),Jl=i=>pd(i)-xx-.003;function $l(i){let e=Math.max(0,(.118-i)/.219);return e<1?.5*e*e*(3-e):1+1.5*(e-1)}var Kl=i=>.046+.031*ue(i,-.39,-.261)-.029*ue(i,-.263,-.188)+.055*ue(i,-.191,.038),_x=i=>-.011*(i/.13)**2;function md(i){let e=ue(i,.025,.427),n=1-ue(i,-.849,-.43)+e,s=Kl(i)*(1-n)+.51*n,r=(Jl(i)-_x(Kl(i)))*(1-n)+.029*n+.015*(1-ue(i,-.49,-.397));return{x:s,y:r,z:-hd(i)*$l(-Kl(i)),bend:hd(i),away:n}}function Ql(i,e,t,n){let{d:s,X:r,Y:o}=us[e],a=r.clone().multiplyScalar(gx(n)).addScaledVector(o,-.0015*ud(n));return a.addScaledVector(s,-a.dot(s)),s.clone().multiplyScalar(l0(t,e)).add(a).setLength(l0(t,e)).add(i)}function gd(i,e,t,n){let s=Ql(i,e,t,0).sub(i).normalize();return new at().setFromUnitVectors(us[e].d,s).multiply(n)}function _d({rod:i,steel:e,wood:t}){let n=new Vt,s=It(7832193,.47,.84),r=It(9542297,.32,.92),o=It(13226703,.28,.93),a=new Is;a.moveTo(-.14,-.013),a.bezierCurveTo(-.153,.013,-.012,.04,.115,.028),a.lineTo(.153,.019),a.lineTo(.154,-.031),a.lineTo(.128,-.026),a.lineTo(.118,-.01);let c=T=>.004-.011*(T/.13)**2;for(let T=0;T<46;T++){let A=.118-T*.0054;a.lineTo(A,c(A)),a.lineTo(A-.0046,c(A)-.004)}a.lineTo(-.137,-.021),a.closePath();let l=rt(n,new Rr(a,{depth:.0015,bevelEnabled:!1}),s);l.position.z=-75e-5;let h=[];for(let T=0;T<46;T++){let A=.118-T*.0054;h.push(A,c(A),79e-5,A-.0046,c(A)-.004,79e-5,A+.001,c(A)+.001,79e-5)}let u=new ct;u.setAttribute("position",new Xe(h,3)),u.computeVertexNormals(),o.side=vt;let f=rt(n,u,o),d=me(.8,-.6,0),g=me(.138,.002,0),x=Qe(n),m=(T,A,S,b,P=S)=>i(x,g.clone().addScaledVector(d,T).toArray(),g.clone().addScaledVector(d,A).toArray(),S,b,P),p=rt(x,new $t(.017,.0146,1.847,20,24),t);p.position.copy(g).addScaledVector(d,.9765),p.quaternion.setFromUnitVectors(me(0,1,0),d);let v=p.geometry.attributes.position,y=Float32Array.from({length:v.count},(T,A)=>v.getZ(A)),_=Float32Array.from({length:v.count},(T,A)=>{let S=Math.max(0,(v.getY(A)+.907)/1.83);return 16*S*S*(1-S)*(1-S)});v.setUsage(Ns),m(-.011,.056,.02,r,.016),m(.048,.068,.017,e,.016),m(.003,.009,.0205,e);for(let[T,A]of[[.129,.011],[.147,-.003]])i(n,[T,A,-.017],[T,A,.017],.0044,e);let C=[l,f].map(({geometry:T})=>{let A=T.attributes.position,S=A.array.slice(),b=Float32Array.from({length:A.count},(P,F)=>$l(A.getX(F)));return A.setUsage(Ns),T.computeBoundingSphere(),T.boundingSphere.radius+=.014,{g:T,a:A,rest:S,weight:b}}),E=NaN;return n.userData.flex=T=>{if(T!==E){E=T;for(let A=0;A<v.count;A++)v.setZ(A,y[A]-.52*T*_[A]);v.needsUpdate=!0,p.geometry.computeVertexNormals();for(let{g:A,a:S,rest:b,weight:P}of C){for(let F=0;F<S.count;F++)S.setZ(F,b[3*F+2]+P[F]*T);S.needsUpdate=!0,A.computeVertexNormals()}}},n}function xd(i,e){let t=us[i.n],n=md(e);return{p:i.socket.clone().addScaledVector(t.X,n.x).addScaledVector(t.Y,n.y).addScaledVector(t.Z,n.z),q:t.rotation,bend:n.bend}}function yd(i,e,t,n){let s=t.findIndex(u=>n-u.time<.427),r=s<0,o=r?t.length-1:s,a=t[o],c=n-a.time,l=e[a.fruit],h=xd(l,c);if(i.visible=!0,i.position.copy(h.p),i.quaternion.copy(h.q),o===0&&c<-.849)i.position.z+=.48*(1-ue(c,-1.18,-.849));else if(o>0&&c<-.849){let u=t[o-1],f=ue(n,u.time+.427,a.time-.849),d=xd(e[u.fruit],.427);i.position.lerpVectors(d.p,h.p,f),i.position.z+=.07*ce(Ce*f),i.quaternion.slerpQuaternions(d.q,h.q,f)}else r&&(i.position.z+=.48*ue(c,.427,.77));i.userData.flex(h.bend)}var vd={full:[[[-.165,.05205,-.139,.1667786,-.0637683,.2795993,.9433678],[-.165,.0512729,-.139,.1667786,-.0637683,.2795993,.9433678],[-.165,.0489631,-.139,.1667786,-.0637683,.2795993,.9433678],[-.165,.0451204,-.139,.1667786,-.0637683,.2795993,.9433678],[-.165,.0397449,-.139,.1667786,-.0637683,.2795993,.9433678],[-.165,.0328366,-.139,.1667786,-.0637683,.2795993,.9433678],[-.165,.0243955,-.139,.1667786,-.0637683,.2795993,.9433678],[-.165,.0144216,-.139,.1667786,-.0637683,.2795993,.9433678],[-.1649824,.0134537,-.1390241,.1659306,-.0636311,.2790734,.9436823],[-.1649575,.0131357,-.1390586,.1649858,-.0634766,.2784958,.9440289],[-.1649406,.0128883,-.1390889,.1639096,-.063269,.2779985,.9443768],[-.1649271,.0128366,-.1391184,.1627913,-.0630354,.2775767,.9447098],[-.1649153,.0127867,-.1391489,.1616346,-.0627792,.277216,.9450314],[-.1649049,.0127378,-.1391807,.1604252,-.0624984,.2769065,.9453468],[-.1648955,.0126889,-.1392143,.1591474,-.0621904,.2766381,.9456616],[-.1648869,.0126393,-.13925,.1577867,-.0618529,.2764031,.9459804],[-.1648789,.0125881,-.1392882,.1563282,-.0614831,.2761934,.9463079],[-.1648712,.0125345,-.1393292,.1547576,-.0610787,.2760009,.9466484],[-.1648635,.0124777,-.1393734,.1530581,-.060636,.2758187,.9470062],[-.1648584,.0124219,-.139421,.1512228,-.060137,.2757381,.9473562],[-.1648592,.0123739,-.1394722,.1492513,-.0595573,.2758962,.9476594],[-.1648646,.0123302,-.1395276,.1471232,-.0589014,.2762371,.9479339],[-.1648727,.0122871,-.1395875,.1448186,-.058175,.2766966,.9481995],[-.1648789,.0122373,-.13965,.1424036,-.057429,.2770861,.9484969],[-.1648767,.0121716,-.1397109,.1400129,-.056745,.2771433,.9488773],[-.1648665,.0120901,-.1397712,.1376172,-.0561116,.2768831,.9493413],[-.1648496,.0119958,-.1398312,.1351956,-.0555139,.2763536,.9498785],[-.1648364,.0119171,-.1398884,.132873,-.0549227,.2759577,.9503555],[-.1648293,.0118532,-.139943,.1306553,-.0543236,.2757995,.9507433],[-.164828,.0118023,-.1399961,.1284986,-.0537067,.2758667,.9510528],[-.1648314,.0117615,-.140049,.1263514,-.0530637,.2761256,.9513014],[-.1648361,.0117218,-.1401034,.1241336,-.0523923,.2764434,.9515382],[-.1648418,.0116813,-.1401604,.1218007,-.0516814,.276807,.9517729],[-.1648486,.0116397,-.1402209,.1193162,-.0509192,.2772261,.9520067],[-.1648569,.0115966,-.1402858,.1166423,-.0500934,.2777127,.9522399],[-.1648666,.0115511,-.140356,.1137365,-.049191,.2782745,.9524744],[-.1648733,.0114927,-.1404317,.1105874,-.0482336,.2787121,.9527663],[-.1648729,.0114128,-.1405125,.1071914,-.047242,.2788663,.9531589],[-.1648669,.0113212,-.1405992,.1035079,-.0461965,.2787903,.9536394],[-.1648553,.0112101,-.1406928,.0994799,-.0450792,.2784888,.9542095],[-.1648395,.0110792,-.1407946,.0950419,-.0438648,.2780066,.9548588],[-.1648201,.0109286,-.1409058,.0901233,-.0425282,.2773791,.9555784],[-.1647984,.0107593,-.1410267,.0846933,-.0410557,.2766464,.9563516],[-.1647771,.010582,-.1411526,.0789436,-.0394894,.2759244,.9571177],[-.1647567,.0104048,-.1412845,.0728293,-.0378154,.2752268,.9578707],[-.1647369,.0102305,-.141424,.066254,-.0360067,.2745541,.9586105],[-.164718,.0100524,-.1415727,.0591206,-.0340359,.2739088,.9593333],[-.164694,.0098497,-.1417298,.0514226,-.0319207,.2730042,.960107],[-.1646624,.0096127,-.1418958,.043096,-.0296514,.2716908,.9609618],[-.1646276,.0093515,-.1420712,.0340627,-.027192,.270178,.9618234],[-.1645938,.0090979,-.1422565,.0242487,-.0245117,.2686562,.9626188],[-.1645603,.0088222,-.1424532,.0135085,-.0215718,.2670897,.9633356],[-.1645268,.0085191,-.142662,.0016797,-.018329,.2654408,.9639515],[-.1644949,.0083382,-.1428634,-.0100362,-.0151135,.2637954,.964408],[-.1644671,.0084442,-.1430322,-.0198157,-.0124248,.2623304,.9646946],[-.1644431,.0085327,-.1431708,-.0277233,-.01025,.2610556,.9648712],[-.1644214,.0086065,-.1432783,-.0337946,-.0085751,.2598916,.9650083],[-.1644002,.0086447,-.1433558,-.0381493,-.0073633,.258738,.9651659],[-.1643799,.0086541,-.143406,-.0409671,-.0065655,.2576261,.9653535],[-.1643613,.0086376,-.1434315,-.0423999,-.0061404,.2565898,.9655704],[-.1643447,.0085986,-.1434345,-.0425754,-.0060542,.2556603,.9658098],[-.1643306,.0085414,-.1434158,-.0415228,-.0062987,.2548546,.966067],[-.1643192,.0084651,-.1433758,-.039234,-.0068754,.2541873,.9663345],[-.1643102,.0083708,-.1433168,-.0358245,-.0077516,.2536363,.966605],[-.1643025,.0082584,-.1432414,-.0314101,-.0088941,.2531476,.9668768],[-.1642945,.008129,-.1431551,-.0262807,-.0102227,.2526201,.9671546],[-.1642859,.0079949,-.1430593,-.0204982,-.0117204,.2520356,.9674299],[-.1642768,.0078539,-.142955,-.0140849,-.0133809,.251388,.9676914],[-.1642675,.0077029,-.1428457,-.0072474,-.0151505,.2507046,.967918],[-.1642563,.0076914,-.1427678,-.0023399,-.0164215,.2499193,.9681246],[-.1642429,.0076983,-.1427264,2583e-7,-.0170942,.2490305,.9683447],[-.1642281,.0076661,-.1427161,8886e-7,-.0172611,.2480779,.968586],[-.1642122,.0076014,-.1427319,-1389e-7,-.0170038,.2470846,.9688447],[-.1641957,.00751,-.1427689,-.0025405,-.0163961,.2460583,.969113],[-.164179,.0074126,-.1428095,-.0052048,-.015721,.2450144,.9693781],[-.1641636,.0073786,-.1428214,-.0060041,-.0155174,.2440182,.9696279],[-.164149,.0073356,-.142822,-.0060613,-.0155009,.2430469,.9698718],[-.1641345,.0072932,-.1428228,-.0061269,-.0154823,.2420845,.9701123],[-.1641203,.0072513,-.1428235,-.0061927,-.0154636,.2411347,.9703488],[-.1641065,.0072102,-.1428242,-.006257,-.0154454,.2402014,.9705801],[-.164093,.0071698,-.1428249,-.0063159,-.0154285,.2392873,.9708058],[-.16408,.0071303,-.1428255,-.0063747,-.0154117,.2383948,.9710252],[-.1640674,.007092,-.1428262,-.0064337,-.0153949,.237526,.9712379],[-.1640552,.0070547,-.1428268,-.0064927,-.0153781,.2366823,.9714437],[-.1640435,.0070186,-.1428274,-.0065515,-.0153614,.2358635,.9716427],[-.1640322,.0069834,-.1428279,-.0065961,-.0153483,.235071,.9718347],[-.1640213,.0069489,-.142828,-.006617,-.0153409,.2343038,.9720199],[-.1640109,.0069151,-.1428278,-.0066164,-.0153389,.2335614,.9721986],[-.1640009,.0068822,-.1428274,-.0065969,-.0153414,.2328432,.9723709],[-.1639912,.0068499,-.1428267,-.0065609,-.0153479,.2321476,.9725374],[-.1639834,.0068237,-.1428261,-.0065229,-.0153557,.2315857,.9726714],[-.1639783,.006806,-.1428255,-.0064905,-.0153625,.2312087,.9727613],[-.1639739,.0067909,-.1428249,-.0064559,-.01537,.2308913,.9728368],[-.1639698,.0067767,-.1428244,-.0064196,-.0153779,.2305934,.9729075],[-.1639659,.0067628,-.1428238,-.0063823,-.0153861,.2303024,.9729766],[-.163962,.0067491,-.1428232,-.0063439,-.0153947,.2300157,.9730445],[-.1639581,.0067355,-.1428226,-.0063043,-.0154035,.2297328,.9731115],[-.1639543,.006722,-.142822,-.006264,-.0154125,.2294524,.9731777],[-.1639505,.0067087,-.1428214,-.0062227,-.0154216,.2291744,.9732434],[-.1639468,.0066955,-.1428207,-.0061796,-.0154313,.2289019,.9733076],[-.1639433,.0066826,-.14282,-.0061342,-.0154414,.2286369,.97337],[-.1639398,.0066701,-.1428194,-.0060886,-.0154516,.2283798,.9734305],[-.1639365,.0066581,-.1428187,-.0060434,-.0154617,.2281326,.9734886],[-.1639333,.0066465,-.142818,-.0059989,-.0154718,.2278947,.9735444],[-.1639303,.0066352,-.1428174,-.005955,-.0154816,.2276653,.9735982],[-.1639273,.0066244,-.1428168,-.0059119,-.0154913,.227443,.9736503],[-.1639244,.0066138,-.1428162,-.0058698,-.0155009,.2272278,.9737006],[-.1639217,.0066036,-.1428156,-.0058287,-.0155101,.2270193,.9737493],[-.163919,.0065936,-.142815,-.0057886,-.0155191,.2268152,.973797],[-.1639163,.0065838,-.1428144,-.0057495,-.0155279,.2266162,.9738434],[-.1639138,.0065743,-.1428139,-.0057117,-.0155365,.2264217,.9738887],[-.1639113,.006565,-.1428133,-.0056747,-.0155448,.2262324,.9739328],[-.1639089,.0065559,-.1428128,-.0056388,-.0155529,.2260468,.973976]],[[-.052,.0713491,-.175,-.2719492,.1893932,-.2330993,.9142421],[-.052,.070572,-.175,-.2719492,.1893932,-.2330993,.9142421],[-.052,.0682622,-.175,-.2719492,.1893932,-.2330993,.9142421],[-.052,.0644195,-.175,-.2719492,.1893932,-.2330993,.9142421],[-.052,.059044,-.175,-.2719492,.1893932,-.2330993,.9142421],[-.052,.0521357,-.175,-.2719492,.1893932,-.2330993,.9142421],[-.052,.0436946,-.175,-.2719492,.1893932,-.2330993,.9142421],[-.052,.0337206,-.175,-.2719492,.1893932,-.2330993,.9142421],[-.052,.0222139,-.175,-.2719492,.1893932,-.2330993,.9142421],[-.0520604,.016685,-.1750689,-.2741593,.1884272,-.2318451,.9141005],[-.0521977,.0172979,-.1752258,-.2783409,.1865952,-.2294728,.9138112],[-.0523482,.0165326,-.1753956,-.2822907,.1848443,-.2271761,.9135292],[-.0525021,.0165735,-.1755378,-.2870314,.1825671,-.2237417,.9133576],[-.0526763,.0166108,-.1756854,-.2920461,.1800555,-.2197586,.9132335],[-.0528581,.0166817,-.1758343,-.2971098,.1774695,-.2155695,.9131047],[-.0530457,.0167533,-.1759893,-.3023402,.1747935,-.2112545,.9129125],[-.0532414,.0168263,-.1761524,-.3078001,.1719913,-.2067678,.9126474],[-.0534491,.0168875,-.1763133,-.3132098,.169096,-.2019573,.912425],[-.0536575,.0169842,-.1764744,-.318594,.1662007,-.1971271,.9121492],[-.0538665,.0170912,-.1766359,-.323943,.1633034,-.1922964,.9118197],[-.0540839,.0171781,-.1767914,-.329114,.1603644,-.1872419,.9115415],[-.0543113,.0172569,-.1769435,-.3342088,.1573516,-.1818996,.9112945],[-.054542,.0173397,-.1770919,-.3391851,.1543396,-.1764511,.9110422],[-.0547785,.0174302,-.1772391,-.3440862,.151276,-.1708931,.9107776],[-.0550239,.0175114,-.1773871,-.3490066,.1481232,-.16512,.9104885],[-.0552833,.0175807,-.1775369,-.3539869,.1448245,-.1590014,.9101855],[-.0555637,.0176266,-.1776847,-.3589585,.1413211,-.1523373,.9099288],[-.05587,.0176408,-.1778279,-.3638813,.1375644,-.1449787,.9097514],[-.0561968,.0176237,-.1779652,-.368687,.1336127,-.1370627,.9096326],[-.0565463,.017616,-.1780981,-.3734265,.1294237,-.1285283,.9095508],[-.0569242,.0175934,-.1782268,-.3781162,.1249257,-.1192327,.9095083],[-.0573238,.0175423,-.1783353,-.3823214,.1202414,-.109258,.9096346],[-.0577444,.0174659,-.1784241,-.3860505,.1153526,-.0986149,.9099088],[-.058191,.0173195,-.1784914,-.3892639,.1101823,-.087127,.9103529],[-.0586642,.0171612,-.1785265,-.3916676,.1047321,-.0747271,.9110673],[-.0591567,.0169754,-.1785406,-.3935177,.09902,-.0615805,.9118919],[-.0596619,.0168016,-.1785474,-.3951356,.0930966,-.047942,.9126349],[-.0601657,.0166702,-.1785533,-.3966551,.0871211,-.0341924,.9131842],[-.0606745,.016554,-.17856,-.3981328,.0810185,-.0201794,.9135202],[-.0611884,.0164765,-.178554,-.3991804,.074806,-.0059289,.9137965],[-.0617001,.0163781,-.1785211,-.3993776,.068572,.0083646,.9141802],[-.0622018,.0163144,-.178461,-.3987013,.0624097,.0225304,.9146774],[-.0626898,.0162293,-.1783753,-.3971794,.0563536,.0364173,.915285],[-.0631579,.0161197,-.1782657,-.3948455,.0504695,.0498489,.9160048],[-.0636055,.0159762,-.1781262,-.391514,.0447148,.0628814,.9169315],[-.0640028,.0160035,-.1779741,-.3876741,.0395485,.0744722,.9179317],[-.0643413,.0159605,-.1778158,-.3835097,.0350572,.0844087,.919003],[-.0646251,.0158682,-.1776538,-.3791208,.0312001,.0927855,.9201549],[-.0648588,.0157697,-.1774954,-.3747234,.027931,.0997383,.921333],[-.0650528,.0156471,-.1773458,-.3704916,.0251386,.1055645,.9224751],[-.0652043,.0155195,-.1772077,-.3665144,.0228652,.1101643,.9235844],[-.0653073,.0154004,-.1770833,-.3628681,.0211987,.1133335,.9246799],[-.0653683,.0152722,-.1769796,-.3597774,.0200919,.1152453,.9256755],[-.0653921,.0151514,-.1768988,-.3573264,.0195028,.1160242,.9265398],[-.0653812,.0150344,-.1768381,-.3554513,.019399,.1157263,.9273002],[-.0653372,.014913,-.1767955,-.3540992,.0197578,.1143863,.927976],[-.0652614,.0147852,-.1767693,-.3532258,.0205642,.1120232,.9285793],[-.0651546,.0146488,-.1767581,-.3527937,.0218105,.1086402,.929117],[-.0650235,.0144906,-.176751,-.3524612,.0233786,.1044441,.929686],[-.064877,.0142959,-.176735,-.35182,.0251217,.0997047,.9304035],[-.0647162,.0140793,-.1767184,-.3511257,.0270616,.0944313,.9311612],[-.0645425,.0138936,-.1767084,-.350616,.0292139,.0886395,.9318573],[-.0643548,.0137045,-.1767043,-.3502696,.0315925,.082283,.9324927],[-.0641527,.0135063,-.1767056,-.3500687,.0342094,.0753203,.933064],[-.063937,.0133087,-.1767169,-.3501745,.0370695,.0677595,.9334947],[-.0637096,.013123,-.1767428,-.3507603,.0401624,.0596523,.9337001],[-.0634742,.0129068,-.1767617,-.3510574,.0433913,.0511531,.9339483],[-.0632333,.0126933,-.1767721,-.3510061,.0467283,.042328,.9342481],[-.063024,.0125962,-.1767573,-.3500572,.0496116,.0346179,.9347729],[-.0628774,.0125778,-.176732,-.3488208,.0516199,.0292179,.9353105],[-.0627873,.0125269,-.1767007,-.3474653,.052837,.0259271,.9358439],[-.0627453,.0124501,-.1766647,-.3460237,.0533849,.0244285,.9363872],[-.0627425,.0123563,-.1766267,-.3445778,.0533862,.0244037,.9369208],[-.0627712,.0122507,-.1765878,-.3431579,.0529448,.0255828,.9374354],[-.0628246,.0121366,-.176549,-.3417757,.0521494,.0277284,.9379238],[-.0628967,.012016,-.1765105,-.3404286,.0510788,.0306271,.9383823],[-.0629801,.0118803,-.1764683,-.3389397,.0498301,.0340046,.938872],[-.0630702,.0118018,-.1764223,-.3372896,.0484638,.0376953,.9393967],[-.0631329,.0117852,-.176386,-.3359917,.0475043,.0402004,.9398068],[-.0631491,.0117612,-.1763677,-.3353071,.0472367,.0408399,.9400373],[-.063149,.0117398,-.1763581,-.3349172,.0472216,.0408575,.9401761],[-.063149,.0117249,-.1763514,-.334646,.0472103,.0408726,.9402727],[-.0631492,.0117124,-.1763457,-.3344148,.0471973,.0408952,.9403546],[-.0631491,.0117002,-.1763402,-.3341915,.0471886,.0409073,.9404339],[-.0631488,.0116882,-.1763349,-.3339777,.047184,.040908,.94051],[-.0631482,.0116765,-.17633,-.3337728,.0471844,.040899,.9405832],[-.0631474,.0116651,-.1763252,-.3335769,.0471873,.0408804,.9406533],[-.0631465,.011654,-.1763207,-.3333903,.0471931,.0408534,.9407203],[-.0631453,.0116433,-.1763165,-.3332123,.0472025,.0408187,.9407844],[-.063144,.0116328,-.1763124,-.3330422,.0472145,.0407768,.9408459],[-.0631426,.0116226,-.1763085,-.3328796,.0472285,.0407284,.9409048],[-.063141,.0116126,-.1763048,-.332724,.0472448,.040674,.9409614],[-.0631393,.0116029,-.1763013,-.3325744,.0472632,.040614,.941016],[-.0631375,.0115934,-.176298,-.332431,.0472836,.040549,.9410684],[-.0631356,.0115842,-.1762948,-.332294,.0473056,.0404793,.9411187],[-.0631333,.0115729,-.1762909,-.3321261,.0473322,.0403964,.9411802],[-.0631307,.0115597,-.1762862,-.3319282,.047362,.040302,.9412525],[-.063128,.0115461,-.1762815,-.3317258,.0473932,.0402028,.9413266],[-.0631252,.0115326,-.1762768,-.3315267,.0474253,.0401005,.9413994],[-.0631224,.0115194,-.1762723,-.3313324,.0474583,.039996,.9414706],[-.0631196,.0115065,-.1762679,-.3311441,.0474922,.0398899,.9415396],[-.0631168,.0114938,-.1762637,-.3309622,.0475261,.0397826,.9416065],[-.0631139,.0114817,-.1762596,-.3307879,.04756,.0396756,.9416705],[-.0631112,.01147,-.1762558,-.3306218,.0475938,.0395693,.9417316],[-.0631084,.0114587,-.1762521,-.3304632,.0476278,.0394641,.9417899],[-.0631057,.0114479,-.1762486,-.330312,.0476616,.0393599,.9418457],[-.063103,.0114375,-.1762453,-.3301673,.0476954,.0392568,.9418989],[-.0631003,.0114274,-.1762421,-.3300285,.0477291,.0391549,.9419501],[-.0630977,.0114176,-.1762391,-.3298951,.0477616,.0390539,.9419994],[-.0630952,.0114083,-.1762362,-.3297675,.0477937,.0389547,.9420466],[-.0630928,.0113992,-.1762334,-.3296448,.0478248,.0388578,.9420919],[-.0630903,.0113905,-.1762308,-.3295273,.0478557,.0387634,.9421353],[-.063088,.0113821,-.1762282,-.3294145,.0478852,.0386712,.9421771]],[[.065,.0692157,-.175,.2735633,-.1535794,-.3551524,.8805926],[.065,.0684386,-.175,.2735633,-.1535794,-.3551524,.8805926],[.065,.0661288,-.175,.2735633,-.1535794,-.3551524,.8805926],[.065,.0622861,-.175,.2735633,-.1535794,-.3551524,.8805926],[.065,.0569106,-.175,.2735633,-.1535794,-.3551524,.8805926],[.065,.0500023,-.175,.2735633,-.1535794,-.3551524,.8805926],[.065,.0415612,-.175,.2735633,-.1535794,-.3551524,.8805926],[.065,.0315873,-.175,.2735633,-.1535794,-.3551524,.8805926],[.0650002,.0232163,-.1749996,.2735697,-.1535778,-.3551573,.8805889],[.0650015,.0232666,-.1749991,.2735742,-.1535828,-.3551826,.8805764],[.0650029,.0232169,-.1750013,.2735279,-.1536079,-.3552006,.8805792],[.0650061,.0232131,-.1750072,.2734054,-.153672,-.3552416,.8805895],[.0650117,.0232096,-.175015,.273238,-.1537652,-.3553224,.8805926],[.0650184,.0232047,-.1750253,.2730218,-.1538831,-.3554159,.8806013],[.0650243,.0231957,-.1750385,.2727505,-.1540195,-.3554837,.8806342],[.0650297,.0231825,-.1750549,.2724215,-.1541767,-.3555308,.8806896],[.0650347,.0231654,-.1750745,.2720319,-.1543568,-.3555612,.8807661],[.0650396,.0231442,-.1750975,.2715779,-.1545626,-.3555789,.880863],[.0650452,.0231241,-.17512,.2711295,-.1547684,-.3556078,.8809533],[.0650515,.0231091,-.1751388,.2707486,-.1549512,-.3556671,.8810144],[.0650586,.0230978,-.175155,.270415,-.155118,-.3557488,.8810545],[.0650664,.0230891,-.1751695,.2701115,-.1552756,-.3558486,.8810795],[.0650748,.0230823,-.1751829,.2698267,-.1554285,-.3559639,.8810931],[.0650838,.023077,-.1751956,.2695527,-.1555799,-.356094,.8810978],[.0650936,.0230727,-.1752081,.2692831,-.1557324,-.3562376,.8810952],[.0651041,.0230692,-.1752204,.2690113,-.1558893,-.3563967,.8810862],[.0651157,.0230667,-.175233,.2687317,-.1560546,-.3565763,.8810697],[.0651287,.023065,-.1752461,.2684374,-.156232,-.3567814,.8810449],[.0651434,.0230642,-.1752598,.2681243,-.1564246,-.3570172,.8810105],[.06516,.0230644,-.1752744,.2677888,-.1566342,-.3572845,.8809668],[.0651783,.0230651,-.17529,.2674274,-.1568622,-.3575824,.8809152],[.0651984,.0230664,-.1753067,.267039,-.1571092,-.3579116,.8808554],[.0652204,.0230682,-.1753247,.2666206,-.1573765,-.3582722,.8807878],[.0652444,.0230705,-.1753439,.2661705,-.1576654,-.3586661,.880712],[.0652705,.0230733,-.1753644,.265688,-.1579765,-.3590948,.8806272],[.0652987,.023077,-.175386,.2651763,-.1583086,-.3595608,.8805317],[.0653292,.0230817,-.1754086,.2646385,-.1586611,-.3600663,.8804234],[.065362,.0230879,-.175432,.2640779,-.1590328,-.3606136,.8803008],[.0653973,.0230958,-.1754561,.2634954,-.1594239,-.3612052,.880162],[.0654352,.0231054,-.1754808,.2628922,-.1598343,-.3618432,.8800058],[.0654757,.0231193,-.175506,.2622686,-.1602644,-.362531,.8798306],[.0655192,.0231364,-.1755317,.2616249,-.1607147,-.3632711,.8796347],[.0655657,.0231561,-.1755581,.2609606,-.161186,-.3640667,.879417],[.0656155,.0231786,-.175585,.2602741,-.1616796,-.3649217,.8791754],[.065669,.0232038,-.1756127,.2595579,-.1622003,-.3658427,.8789083],[.0657266,.0232315,-.1756421,.2587989,-.1627555,-.3668347,.8786161],[.0657869,.0232574,-.1756751,.2579598,-.1633541,-.3678623,.8783221],[.0658503,.0232812,-.1757126,.2570243,-.1640051,-.3689315,.8780265],[.0659179,.0233035,-.175755,.2559809,-.1647177,-.3700626,.8777218],[.0659911,.0233251,-.1758028,.2548167,-.1655023,-.3712767,.8774002],[.0660706,.0233465,-.1758562,.2535225,-.1663659,-.3725886,.8770556],[.0661418,.0233622,-.1759065,.2523184,-.1671566,-.3737499,.8767583],[.0661982,.0233706,-.1759496,.2513026,-.1678087,-.3746569,.8765385],[.0662428,.0233728,-.1759875,.2504288,-.1683542,-.3753605,.8763828],[.0662787,.0233694,-.1760221,.2496471,-.1688264,-.3759097,.8762796],[.066308,.0233613,-.176055,.2489225,-.1692488,-.3763424,.8762185],[.0663325,.0233491,-.176087,.2482301,-.169639,-.3766869,.8761914],[.0663534,.0233331,-.1761189,.2475523,-.1700091,-.3769648,.876192],[.0663718,.0233142,-.1761511,.2468779,-.1703683,-.3771934,.8762141],[.0663883,.0232926,-.1761838,.2461997,-.1707219,-.3773849,.8762537],[.0664034,.0232703,-.1762171,.2455142,-.1710733,-.3775482,.8763071],[.0664176,.0232477,-.176251,.2448207,-.1714246,-.37769,.8763713],[.0664309,.0232239,-.1762854,.2441202,-.1717757,-.3778151,.8764441],[.0664436,.0231988,-.1763202,.2434141,-.1721268,-.3779263,.8765237],[.0664557,.023175,-.1763551,.2427057,-.1724766,-.3780259,.8766084],[.0664673,.0231514,-.1763901,.2419965,-.1728247,-.3781155,.8766972],[.0664784,.0231272,-.176425,.2412897,-.1731698,-.3781957,.8767893],[.066489,.0231026,-.1764597,.2405878,-.173511,-.3782666,.8768842],[.0664991,.0230777,-.1764941,.2398936,-.1738468,-.3783292,.8769809],[.0665092,.0230543,-.1765269,.2392277,-.17417,-.3783957,.87707],[.0665201,.0230361,-.1765557,.2386366,-.1744642,-.3784961,.8771292],[.0665315,.0230219,-.176581,.2381082,-.1747328,-.3786182,.8771666],[.0665431,.0230105,-.1766038,.2376282,-.1749809,-.3787519,.8771896],[.0665544,.023001,-.1766246,.2371862,-.1752121,-.3788904,.8772033],[.0665655,.0229927,-.1766439,.2367739,-.1754294,-.3790291,.8772113],[.0665763,.0229853,-.176662,.236385,-.1756353,-.3791659,.8772158],[.0665867,.0229784,-.1766792,.236015,-.1758319,-.3792998,.8772182],[.0665968,.0229719,-.1766957,.2356599,-.1760207,-.37943,.8772195],[.0666065,.0229657,-.1767116,.2353174,-.176203,-.3795561,.8772203],[.066616,.0229597,-.176727,.2349858,-.1763794,-.379678,.877221],[.0666251,.0229538,-.1767419,.2346634,-.1765507,-.3797959,.8772218],[.066634,.0229479,-.1767564,.2343498,-.1767171,-.3799095,.8772228],[.0666425,.0229422,-.1767706,.2340442,-.1768791,-.3800194,.8772242],[.0666509,.0229365,-.1767844,.2337468,-.1770368,-.3801259,.8772256],[.0666589,.022931,-.1767978,.233457,-.1771902,-.3802285,.8772274],[.0666667,.0229255,-.1768109,.2331747,-.1773395,-.3803276,.8772293],[.0666743,.0229201,-.1768237,.2328999,-.1774847,-.3804232,.8772315],[.0666816,.0229148,-.1768362,.2326323,-.177626,-.3805161,.8772336],[.0666888,.0229096,-.1768483,.2323718,-.1777635,-.3806062,.8772357],[.0666957,.0229046,-.1768601,.2321183,-.1778973,-.3806937,.8772377],[.0667024,.0228996,-.1768715,.2318714,-.1780274,-.3807787,.8772397],[.066709,.0228948,-.1768827,.2316306,-.1781542,-.380861,.8772419],[.0667154,.02289,-.1768936,.2313958,-.1782778,-.3809413,.8772438],[.0667216,.0228854,-.1769042,.2311672,-.1783983,-.3810191,.8772459],[.0667276,.0228808,-.1769146,.2309438,-.1785157,-.3810943,.8772482],[.0667335,.0228763,-.1769247,.2307258,-.1786304,-.3811677,.8772503],[.0667392,.0228719,-.1769346,.230513,-.1787423,-.3812393,.8772523],[.0667447,.0228676,-.1769443,.2303047,-.1788518,-.3813089,.8772544],[.0667502,.0228634,-.1769538,.2301008,-.1789589,-.3813769,.8772566],[.0667555,.0228592,-.1769631,.2299011,-.1790641,-.3814431,.8772587],[.0667608,.022855,-.1769722,.2297051,-.179167,-.3815077,.8772609],[.0667659,.0228509,-.1769812,.2295124,-.1792682,-.3815708,.8772632],[.0667709,.0228469,-.17699,.2293233,-.1793675,-.3816326,.8772655],[.0667758,.0228429,-.1769986,.2291374,-.1794649,-.3816929,.8772679],[.0667806,.022839,-.1770072,.2289546,-.1795609,-.3817523,.8772702],[.0667854,.0228351,-.1770155,.2287747,-.1796552,-.381811,.8772722],[.0667901,.0228313,-.1770237,.2285975,-.1797482,-.3818683,.8772744],[.0667947,.0228275,-.1770319,.2284225,-.1798401,-.3819247,.8772767],[.0667992,.0228238,-.1770399,.2282497,-.1799306,-.3819803,.8772788],[.0668036,.0228201,-.1770479,.2280795,-.1800199,-.3820353,.8772808],[.0668081,.0228164,-.1770557,.2279113,-.180108,-.3820894,.8772829],[.0668125,.0228128,-.1770634,.2277452,-.1801952,-.3821431,.8772848],[.0668168,.0228092,-.177071,.2275804,-.1802816,-.3821962,.8772866]]]};var bd={fruit:[[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,-0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211938,4e-6,.038893,223e-6,.232465,414e-6,.972605],[-.212475,-109e-6,.039035,.002753,.232469,.005123,.972586],[-.213864,-212e-6,.039402,.009291,.232513,.017293,.972395],[-.215379,193e-6,.039803,.016428,.232615,.030579,.971949],[-.215835,314e-6,.039924,.018576,.232656,.034579,.971767],[-.214955,79e-6,.039691,.014428,.23258,.026855,.972099],[-.213113,-243e-6,.039203,.005754,.232484,.010708,.972524],[-.211417,114e-6,.038755,-.002229,.232468,-.004148,.972593],[-.210522,302e-6,.038519,-.006442,.232488,-.01199,.972504],[-.210515,303e-6,.038517,-.006476,.232488,-.012053,.972503],[-.211083,184e-6,.038667,-.003804,.232473,-.00708,.97257],[-.211784,36e-6,.038852,-501e-6,.232465,-932e-6,.972604],[-.212281,-68e-6,.038983,.001835,.232467,.003415,.972597],[-.212438,-101e-6,.039025,.002576,.232469,.004794,.972589],[-.212312,-75e-6,.038992,.001982,.232467,.003688,.972595],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.212129,99e-6,.039622,.007472,.232475,571e-6,.972574],[-.212344,114e-6,.03998,.0113,.232495,.001782,.97253],[-.212515,69e-6,.039979,.011674,.23251,.003379,.972518],[-.212624,18e-6,.039869,.010891,.232514,.00465,.972521],[-.212662,6e-6,.039856,.010848,.232516,.005033,.972519],[-.212624,3e-5,.039928,.011439,.232517,.004519,.972515],[-.212515,57e-6,.039918,.011097,.232508,.003517,.972525],[-.212344,57e-6,.039695,.008636,.232489,.002418,.972558],[-.212129,35e-6,.039299,.004451,.232472,.001293,.972592],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211689,67e-6,.03888,-467e-6,.240522,-.001883,.970642],[-.211512,114e-6,.03888,-904e-6,.247859,-.003532,.968789],[-.21138,148e-6,.03888,-.001247,.253841,-.004751,.967233],[-.21131,167e-6,.03888,-.001441,.257954,-.005397,.966141],[-.21131,167e-6,.03888,-.001452,.259844,-.005394,.965634],[-.21138,148e-6,.03888,-.001274,.259351,-.004744,.965771],[-.211512,114e-6,.03888,-935e-6,.256515,-.003524,.966533],[-.211689,67e-6,.03888,-488e-6,.25158,-.001878,.967835],[-.211891,14e-6,.03888,-0,.244969,-0,.969531],[-.211891,14e-6,.03888,0,.244694,0,.9696],[-.211891,14e-6,.03888,0,.244182,0,.969729],[-.211891,14e-6,.03888,0,.243907,0,.969799],[-.212082,-36e-6,.03888,454e-6,.247197,.00178,.968964],[-.212244,-79e-6,.03888,849e-6,.25028,.003286,.968168],[-.212352,-107e-6,.03888,.001122,.252913,.00429,.967479],[-.21239,-117e-6,.03888,.001223,.254833,.004641,.966973],[-.212352,-107e-6,.03888,.001134,.255781,.004287,.966725],[-.212244,-79e-6,.03888,867e-6,.255529,.003281,.966795],[-.212082,-36e-6,.03888,466e-6,.253923,.001777,.967223],[-.211891,14e-6,.03888,-0,.250904,0,.968012],[-.211891,-104e-6,.03829,-.005498,.246259,.001397,.969188],[-.211891,-19e-5,.037859,-.009542,.238137,.00234,.971182],[-.211891,-221e-6,.037701,-.011036,.231718,.002629,.972717],[-.211891,-19e-5,.037859,-.009555,.232454,.002284,.972558],[-.211891,-104e-6,.03829,-.005517,.232461,.001319,.972589],[-.211891,14e-6,.03888,-0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,-0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,-0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211886,.006687,.04165,0,.232465,0,.972605],[-.211839,.016843,.045435,0,.232465,0,.972605],[-.211691,.02885,.048912,0,.232465,0,.972605],[-.211387,.042696,.051454,-344e-6,.231979,-.001976,.972719],[-.210877,.058647,.052665,-.002433,.228929,-.014244,.973336],[-.210134,.076925,.052307,-.007046,.221542,-.043129,.974171],[-.209144,.097578,.050278,-.013787,.208622,-.09125,.973632],[-.207917,.120416,.046596,-.021215,.189502,-.158031,.968847],[-.206482,.144992,.041386,-.027309,.164266,-.240112,.956356],[-.204887,.170614,.034871,-.030142,.133999,-.331902,.933261],[-.203193,.19639,.027353,-.028547,.100798,-.426499,.898401],[-.201475,.221285,.019196,-.022494,.067393,-.516916,.853083],[-.199813,.244207,.01081,-.013052,.036512,-.597334,.801055],[-.198286,.264106,.002619,-.001976,.010252,-.663965,.747691],[-.196968,.280096,-.004956,.008857,-.01027,-.715273,.698714],[-.195916,.291584,-.011533,.017931,-.024905,-.751637,.658863],[-.195166,.29843,-.016801,.024381,-.03421,-.774735,.630889],[-.194717,.301108,-.02055,.028057,-.039162,-.787044,.615013],[-.194527,.300897,-.022709,.029478,-.041012,-.791647,.608888],[-.194496,.300098,-.02338,.029673,-.041264,-.792273,.608046],[-.19445,.300296,-.024085,.030694,-.042587,-.792225,.607966],[-.194349,.30053,-.02478,.031704,-.043901,-.792302,.607721],[-.19415,.300833,-.02544,.03266,-.045169,-.792614,.607171],[-.193816,.301231,-.02604,.033523,-.046358,-.793255,.606196],[-.193317,.301746,-.02656,.034259,-.047442,-.7943,.604701],[-.192627,.302392,-.026985,.034841,-.048399,-.795808,.602605],[-.191725,.303183,-.027304,.035255,-.049215,-.797821,.599847],[-.190593,.304125,-.027513,.035492,-.049886,-.800365,.596379],[-.189218,.305221,-.027613,.035554,-.050411,-.80345,.592167],[-.187588,.306469,-.027611,.035453,-.050803,-.807075,.58719],[-.185694,.307866,-.027519,.035207,-.051076,-.811222,.581439],[-.183531,.309403,-.027351,.034842,-.051254,-.815864,.574913],[-.181097,.31107,-.027127,.034385,-.051364,-.820963,.567625],[-.178394,.312854,-.026864,.033866,-.051436,-.826474,.559596],[-.175426,.314737,-.026583,.033316,-.0515,-.832344,.550855],[-.172203,.316703,-.0263,.032762,-.051587,-.838514,.541442],[-.168739,.318733,-.026033,.032226,-.051723,-.844925,.531402],[-.16505,.320807,-.025792,.031726,-.051931,-.851511,.520793],[-.161157,.322904,-.025585,.031273,-.052225,-.858212,.509674],[-.157086,.325004,-.025417,.030872,-.052612,-.864963,.498115],[-.152864,.327088,-.025288,.03052,-.053092,-.871705,.486189],[-.148523,.329136,-.025192,.030209,-.053653,-.878383,.473974],[-.144094,.331132,-.025121,.029928,-.054276,-.884944,.461554],[-.139614,.333059,-.025065,.029661,-.054933,-.891342,.449013],[-.135116,.334905,-.025012,.02939,-.055591,-.897535,.436437],[-.130636,.33666,-.024946,.029098,-.05621,-.903488,.423914],[-.12621,.338313,-.024855,.028771,-.056751,-.909173,.41153],[-.121869,.339861,-.024725,.028393,-.057174,-.914566,.399368],[-.117647,.341298,-.024546,.027956,-.057442,-.91965,.387509],[-.113573,.342625,-.02431,.027453,-.057525,-.924412,.376032],[-.109672,.343841,-.024011,.026882,-.057401,-.928845,.365005],[-.105968,.344949,-.023648,.026246,-.057058,-.932947,.354494],[-.102481,.345953,-.023223,.025549,-.056494,-.936716,.344557],[-.099227,.346858,-.022742,.024803,-.05572,-.940155,.335243],[-.096218,.347668,-.022214,.024017,-.054759,-.943272,.326593],[-.093464,.348391,-.021652,.023205,-.053644,-.946072,.318639],[-.09097,.349033,-.021071,.022382,-.052419,-.948567,.311402],[-.088737,.349601,-.020487,.021562,-.051132,-.950768,.304896],[-.086763,.3501,-.019919,.020759,-.049838,-.952686,.299122],[-.085046,.350539,-.019384,.019986,-.048594,-.954338,.294073],[-.083575,.350922,-.018899,.019255,-.047453,-.955737,.289732],[-.082341,.351257,-.01848,.018577,-.046466,-.956901,.286072],[-.081329,.351549,-.018138,.017959,-.045676,-.957847,.283057],[-.080522,.351805,-.017885,.017408,-.045118,-.958594,.280641],[-.079902,.35203,-.017726,.016927,-.044813,-.959162,.278771],[-.079447,.35223,-.017664,.016515,-.044773,-.959573,.277385],[-.079132,.352409,-.017695,.016172,-.044996,-.959848,.276417],[-.078933,.352574,-.017814,.015891,-.045467,-.96001,.275792],[-.078823,.352729,-.018011,.015665,-.04616,-.960083,.275436],[-.078776,.352879,-.018273,.015483,-.04704,-.96009,.275271],[-.078765,.35303,-.018584,.015333,-.048062,-.960056,.275221],[-.07877,.353184,-.018927,.015202,-.04918,-.960002,.27522],[-.08203,.36029,-.01498,.015409,-.049196,-.958907,.278997],[-.087974,.362145,-.009436,.016671,-.049275,-.951946,.301816],[-.096967,.353176,-.002808,.019599,-.049322,-.933976,.353373],[-.108977,.332263,.004714,.024414,-.048993,-.899099,.434309],[-.123421,.30062,.012791,.030988,-.047732,-.841257,.537631],[-.139339,.260877,.020966,.03883,-.044959,-.756846,.650888],[-.155591,.216413,.028733,.047148,-.040335,-.64749,.759544],[-.171033,.170795,.035611,.055032,-.033971,-.521,.851103],[-.184667,.127343,.041209,.061711,-.026476,-.389701,.91849],[-.195754,.088786,.045281,.066768,-.018778,-.266972,.961205],[-.203895,.057025,.047757,.070195,-.011837,-.163766,.983927],[-.209077,.032999,.048764,.072277,-.006373,-.08647,.993609],[-.211668,.016659,.048623,.073403,-.002715,-.036379,.996635],[-.212375,.007067,.047819,.07392,-767e-6,-.01021,.997212],[-.21213,.002638,.046941,.074089,-81e-6,-.00108,.997251],[-.211891,.001546,.046566,.074108,-0,-0,.99725],[-.211402,.00319,.045491,.063693,-299e-6,-.004688,.997958],[-.211242,.003619,.045137,.060274,-376e-6,-.006228,.998162],[-.211517,.002854,.045745,.066151,-237e-6,-.003581,.997803],[-.211977,.00177,.046755,.075942,63e-6,825e-6,.997112],[-.212115,.002062,.047059,.078891,17e-5,.002152,.996881],[-.211891,.001546,.046566,.074109,0,0,.99725]],opener:[[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.081,.006097,.133,-.372054,-.613642,-.589306,.37113],[-.08,.008131,.134,-.391435,-.602331,-.591549,.366122],[-.075857,.034323,.140359,-.384042,-.601775,-.57243,.403363],[-.083763,.068987,.135173,-.32515,-.576086,-.489671,.568],[-.104084,.10395,.117398,-.163099,-.469489,-.406764,.766499],[-.129403,.131035,.093899,.03864,-.324936,-.417519,.847704],[-.151902,.144596,.072155,.165823,-.238829,-.490531,.821488],[-.166954,.144726,.056873,.211925,-.213649,-.546349,.78163],[-.174137,.137763,.049004,.222379,-.209765,-.565902,.765703],[-.175891,.133597,.04688,.223246,-.209517,-.567783,.764124],[-.176202,.133656,.04688,.223467,-.209871,-.569326,.762813],[-.18006,.134379,.04688,.226057,-.214278,-.588214,.746316],[-.188347,.135933,.04688,.230662,-.223821,-.627422,.709254],[-.191891,.136597,.04688,.232222,-.22792,-.643592,.692759],[-.199486,.146804,.04783,.242575,-.250159,-.701168,.622046],[-.207344,.147757,.048812,.249711,-.271753,-.754132,.543212],[-.207891,.147597,.04888,.250063,-.273188,-.757556,.537536],[-.204801,.157435,.052618,.246709,-.265922,-.745991,.558496],[-.202154,.171395,.055309,.225977,-.22813,-.681594,.657511],[-.201465,.184971,.055088,.176498,-.159042,-.543216,.805276],[-.202679,.194948,.052338,.107719,-.084304,-.351155,.926272],[-.205196,.199253,.048152,.047738,-.032301,-.168101,.984083],[-.208195,.197891,.043765,.013335,-.008057,-.049944,.998631],[-.210763,.193407,.040317,.001328,-763e-6,-.005106,.999986],[-.211891,.190597,.03888,0,0,0,1],[-.211891,.169254,.03888,0,0,0,1],[-.211891,.13763,.03888,0,0,0,1],[-.211891,.133597,.03888,0,-0,-0,1],[-.211891,.128262,.03888,972e-6,-2e-6,-.001621,.999998],[-.211891,.118353,.03888,.002616,-11e-6,-.00436,.999987],[-.211891,.113017,.03888,.002546,-11e-6,-.004243,.999988],[-.211891,.10938,.03888,0,-0,-0,1],[-.211891,.105319,.03888,-.003147,-17e-6,.005245,.999981],[-.211891,.101116,.03888,-.004233,-3e-5,.007054,.999966],[-.211891,.097055,.03888,-.002546,-11e-6,.004243,.999988],[-.211891,.093417,.03888,-0,-0,0,1],[-.211891,.086537,.03888,972e-6,-2e-6,-.001621,.999998],[-.211891,.084597,.03888,0,-0,-0,1],[-.211891,.084583,.03888,0,.028477,-0,.999594],[-.211891,.084541,.03888,0,.177678,0,.984089],[-.211891,.084476,.03888,0,.446838,0,.894615],[-.211891,.084389,.03888,0,.734614,0,.678485],[-.211891,.084285,.03888,0,.925463,0,.378839],[-.211891,.084165,.03888,0,.994211,0,.10744],[-.211891,.084034,.03888,0,-.998195,0,.05999],[-.211891,.083893,.03888,0,-.992406,0,.123007],[-.211891,.083747,.03888,-0,-.991445,0,.130526],[-.211891,.083597,.03888,0,-.98789,0,.155157],[-.211891,.083448,.03888,0,-.979666,0,.200635],[-.211891,.083301,.03888,0,-.97437,0,.224951],[-.211891,.083161,.03888,0,-.965022,0,.262168],[-.211891,.083029,.03888,0,-.900333,0,.435202],[-.211891,.08291,.03888,0,-.724419,0,.689359],[-.211891,.082805,.03888,0,-.456254,0,.88985],[-.211891,.082719,.03888,0,-.20543,0,.978672],[-.211891,.082653,.03888,0,-.055597,0,.998453],[-.211891,.082612,.03888,0,-.004876,0,.999988],[-.211891,.082597,.03888,0,0,0,1],[-.211883,.082715,.0389,0,0,0,1],[-.21181,.083864,.039096,0,0,0,1],[-.211585,.087391,.039696,0,0,0,1],[-.211144,.094297,.040872,-.005158,-666e-6,-.002448,.999983],[-.210469,.104869,.042671,-.032656,-.003797,-.015637,.999337],[-.209596,.118551,.045,-.085254,-.007761,-.041492,.995465],[-.20861,.133997,.047629,-.152313,-.008775,-.075528,.985403],[-.207633,.149301,.050234,-.218249,-.005009,-.109992,.969662],[-.206799,.162367,.052458,-.269926,.001571,-.137561,.953003],[-.206219,.171449,.054004,-.301057,.00722,-.15435,.941004],[-.20594,.17582,.054748,-.313231,.009798,-.160945,.935889],[-.205891,.176597,.05488,-.314802,.010147,-.161797,.93521],[-.209203,.177462,.05764,-.351822,-.005704,-.164885,.921413],[-.219193,.175859,.065966,-.45924,-.051182,-.183848,.867571],[-.22717,.168049,.072613,-.538615,-.083292,-.208946,.811972],[-.229722,.164814,.07474,-.562492,-.092482,-.21872,.791967],[-.229891,.164597,.07488,-.56404,-.093068,-.219394,.790609],[-.227348,.170251,.078273,-.563942,-.094836,-.220375,.790197],[-.222569,.17465,.08286,-.563299,-.105636,-.226394,.787579],[-.215076,.17484,.088124,-.561552,-.130457,-.240418,.780922],[-.204673,.169947,.09395,-.557892,-.170463,-.263607,.768251],[-.191622,.160039,.100176,-.551222,-.223659,-.295681,.747465],[-.176544,.145787,.106562,-.540389,-.285704,-.33514,.716962],[-.160294,.12825,.112819,-.524588,-.350944,-.3795,.67648],[-.143841,.108699,.118639,-.5038,-.413629,-.425625,.627647],[-.128149,.088474,.123735,-.479049,-.469078,-.470223,.573906],[-.114086,.068855,.127873,-.452349,-.514441,-.510388,.519842],[-.102327,.050958,.130904,-.426294,-.548871,-.544036,.470147],[-.093295,.035652,.132784,-.403453,-.573121,-.570105,.428648],[-.087106,.023496,.133594,-.38574,-.588858,-.588506,.397632],[-.083544,.014706,.133543,-.373982,-.598033,-.599955,.377556],[-.082073,.009141,.132967,-.367764,-.602511,-.605782,.367096],[-.081876,.00634,.132299,-.36559,-.604018,-.607783,.363464],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.006857,.132,-.359773,-.608396,-.603808,.368557],[-.082,.00719,.132,-.357931,-.609767,-.602419,.370352],[-.082,.006599,.132,-.361091,-.607407,-.604804,.367261],[-.082,.006313,.132,-.366306,-.60345,-.608756,.362056],[-.082,.007411,.132,-.367864,-.602252,-.60994,.360474],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036]],cap:[[-.211891,.133411,.03888,0,.232465,0,.972605],[-.211891,.133411,.03888,0,.232465,0,.972605],[-.211891,.133411,.03888,0,.232465,-0,.972605],[-.211891,.133411,.03888,0,.232465,0,.972605],[-.211891,.133411,.03888,0,.232465,0,.972605],[-.211891,.133411,.03888,0,.232465,0,.972605],[-.211891,.133411,.03888,0,.232465,0,.972605],[-.211891,.133411,.03888,0,.232465,0,.972605],[-.211891,.133411,.03888,0,.232465,0,.972605],[-.211891,.133411,.03888,0,.232465,0,.972605],[-.211891,.133411,.03888,0,.232465,0,.972605],[-.212125,.13358,.039063,.004103,.233666,.006088,.972289],[-.214604,.135088,.040966,.042963,.245706,.062459,.966375],[-.220823,.138445,.045707,.133547,.278581,.185884,.93274],[-.227552,.141966,.050828,.22298,.316984,.299907,.871698],[-.229563,.142898,.052357,.247413,.328457,.330162,.849644],[-.238057,.170982,.060447,.394484,.326821,.396287,.761923],[-.246712,.188369,.068989,.528093,.314194,.448997,.648692],[-.255476,.194879,.078036,.643813,.291045,.486577,.513849],[-.264282,.190332,.087576,.737841,.25819,.507828,.361993],[-.273057,.174567,.097527,.807126,.216763,.512108,.19826],[-.281729,.147469,.107754,.849461,.168177,.49934,.028145],[-.290242,.108979,.118084,-.863543,-.114073,-.470014,.142681],[-.298556,.059103,.12833,-.849031,-.056265,-.425173,.308559],[-.306016,.023714,.134847,-.828954,-.060095,-.355665,.427464],[-.31181,.029206,.133197,-.833264,-.209431,-.249442,.446754],[-.317245,.026223,.130655,-.827895,-.335105,-.152436,.423153],[-.320535,.023822,.125099,-.871285,-.372445,-.099505,.303721],[-.32229,.019353,.118867,-.923444,-.34764,-.054689,.152994],[-.323506,.017649,.113176,-.940016,-.341047,-.006782,.003379],[-.323409,.017811,.108976,.9349,.336461,-.033919,.107692],[-.323243,.01775,.105789,.923281,.327375,-.064498,.190309],[-.32258,.017969,.103733,.917532,.304223,-.08692,.240892],[-.322212,.018125,.102868,.914563,.292652,-.096562,.261926],[-.322249,.018117,.102946,.914826,.293784,-.09569,.260052],[-.322622,.018058,.103693,.916921,.305176,-.087007,.241978],[-.323174,.017893,.104799,.919164,.321775,-.073966,.214772],[-.323363,.01777,.105948,.924183,.328016,-.062804,.185332],[-.32343,.017829,.106784,.927825,.330577,-.055165,.163757],[-.323529,.01785,.107957,.932134,.333782,-.044218,.13327],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211]],plug:[[-.211891,.084611,.03888,0,.232465,0,.972605],[-.211891,.084611,.03888,0,.232465,0,.972605],[-.211891,.084611,.03888,0,.232465,-0,.972605],[-.211891,.084611,.03888,0,.232465,0,.972605],[-.211891,.084611,.03888,0,.232465,0,.972605],[-.211891,.084611,.03888,0,.232465,0,.972605],[-.211891,.084611,.03888,0,.232465,0,.972605],[-.211891,.084611,.03888,0,.232465,0,.972605],[-.211891,.084611,.03888,0,.232465,0,.972605],[-.211891,.084611,.03888,0,.232465,0,.972605],[-.211891,.084611,.03888,0,.232465,0,.972605],[-.211997,.084601,.038946,223e-6,.232465,414e-6,.972605],[-.21321,.084483,.039689,.002753,.232469,.005123,.972586],[-.216344,.08432,.041611,.009291,.232513,.017293,.972395],[-.219761,.084586,.043708,.016428,.232615,.030579,.971949],[-.220789,.084651,.044339,.018576,.232656,.034579,.971767],[-.218804,.084519,.04312,.014428,.232581,.026855,.972099],[-.214648,.08433,.040571,.005754,.232484,.010708,.972524],[-.210822,.084707,.038225,-.002229,.232468,-.004148,.972593],[-.208803,.084868,.036987,-.006442,.232488,-.01199,.972504],[-.208787,.084869,.036977,-.006476,.232488,-.012053,.972503],[-.210067,.08477,.037762,-.003804,.232473,-.00708,.97257],[-.211651,.084634,.038733,-501e-6,.232465,-932e-6,.972604],[-.21277,.084527,.03942,.001835,.232467,.003415,.972597],[-.213126,.084491,.039637,.002576,.232469,.004794,.972589],[-.212841,.08452,.039463,.001982,.232467,.003688,.972595],[-.211891,.084611,.03888,0,.232465,0,.972605],[-.211891,.084611,.03888,0,.232465,0,.972605],[-.211891,.084611,.03888,0,.232465,0,.972605],[-.211929,.084687,.040874,.007472,.232475,571e-6,.972574],[-.212193,.084689,.04191,.0113,.232495,.001782,.97253],[-.212612,.084641,.042033,.011674,.23251,.003379,.972518],[-.212961,.084592,.041844,.010891,.232514,.00465,.972521],[-.213064,.084579,.041839,.010848,.232516,.005033,.972519],[-.212918,.084602,.041988,.011439,.232517,.004519,.972515],[-.212657,.084631,.041882,.011097,.232508,.003517,.972525],[-.212402,.084641,.041212,.008636,.232489,.002418,.972558],[-.212167,.084629,.040083,.004451,.232472,.001293,.972592],[-.211891,.084611,.03888,0,.232465,0,.972605],[-.211399,.084664,.038727,-467e-6,.240522,-.001883,.970642],[-.21097,.084709,.038584,-904e-6,.247859,-.003532,.968789],[-.210656,.084742,.038472,-.001247,.253841,-.004751,.967233],[-.21049,.084759,.038409,-.001441,.257954,-.005397,.966141],[-.210492,.084759,.038406,-.001452,.259844,-.005394,.965634],[-.210661,.084742,.038464,-.001274,.259351,-.004744,.965771],[-.210976,.084709,.038574,-935e-6,.256515,-.003524,.966533],[-.211402,.084664,.03872,-488e-6,.25158,-.001878,.967835],[-.211891,.084611,.03888,-0,.244969,-0,.969531],[-.211891,.084611,.03888,0,.244693,0,.9696],[-.211891,.084611,.03888,0,.244182,0,.969729],[-.211891,.084611,.03888,0,.243907,0,.969799],[-.212355,.084561,.039029,454e-6,.247197,.00178,.968964],[-.212746,.084517,.039159,849e-6,.25028,.003286,.968168],[-.213006,.084487,.039247,.001122,.252913,.00429,.967479],[-.213096,.084476,.039281,.001223,.254833,.004641,.966973],[-.213004,.084487,.039251,.001134,.25578,.004287,.966725],[-.212743,.084517,.039164,867e-6,.255529,.003281,.966795],[-.212352,.084561,.039033,466e-6,.253922,.001777,.967223],[-.211891,.086397,.04128,-.021815,0,0,.999762],[-.211883,.086515,.0413,-.021815,0,0,.999762],[-.21181,.087664,.041496,-.021815,0,0,.999762],[-.211585,.091191,.042096,-.021815,0,0,.999762],[-.211128,.098122,.043232,-.026972,-613e-6,-.002462,.999633],[-.210365,.108816,.044819,-.054448,-.003455,-.015716,.998387],[-.209297,.122691,.046722,-.10695,-.006854,-.041651,.993368],[-.20802,.138301,.048782,-.173774,-.007125,-.075701,.981846],[-.206722,.153665,.050801,-.23935,-.002608,-.110076,.96467],[-.205621,.166703,.052552,-.290652,.004572,-.137494,.946887],[-.204876,.175733,.053807,-.321513,.010586,-.154156,.934213],[-.204533,.180077,.054437,-.333572,.013307,-.160693,.928833],[-.204475,.180851,.054554,-.335129,.013674,-.161537,.92812],[-.207779,.181675,.056989,-.371838,-.002106,-.16497,.913519],[-.21761,.179757,.064384,-.478057,-.047159,-.184921,.857346],[-.225325,.171495,.070396,-.556199,-.078714,-.210714,.800029],[-.239073,.188226,.070003,-.393051,-.054634,-.35073,.848242],[-.251846,.198363,.067485,-.210843,-.027907,-.473368,.854803],[-.262518,.202,.064669,-.018564,15e-5,-.572698,.819556],[-.270369,.198384,.063429,.174369,.028163,-.643967,.744385],[-.275228,.186064,.065319,.358567,.054769,-.683819,.633105],[-.277494,.163178,.071284,.525129,.078684,-.690446,.491257],[-.27806,.127812,.081481,.666065,.09876,-.663657,.325826],[-.278134,.078366,.095255,.774669,.114043,-.604875,.14489],[-.2662,.052193,.110317,-.831614,-.044409,.550187,.061159],[-.242968,.044398,.124904,-.817611,.107004,.491369,.280391],[-.223782,.021862,.139436,-.67948,.214878,.423718,.559104],[-.215345,.002598,.145619,-.534282,.285406,.335516,.721467],[-.209879,.002183,.149375,-.549001,.28518,.353491,.701651],[-.209118,.00217,.150059,-.545922,.281675,.357591,.70339],[-.209097,.002153,.150016,-.549639,.287746,.351254,.701227],[-.209126,.002163,.150027,-.547916,.284845,.35431,.702222],[-.209143,.002161,.150033,-.546643,.283095,.356111,.70301],[-.209151,.002161,.150016,-.547555,.284443,.354756,.702442],[-.209163,.002161,.150009,-.547382,.284225,.35502,.702531],[-.20918,.002161,.149995,-.547384,.284272,.355019,.702511],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462]]};var Qt=9.81,th=-.064,di=-.136,In=.7615,Pn=.136+.764*.86,nh=2.64,bx=6.53+2.81+2.4+nh+.46,Ln=1.86,k5=Ln+9.43,h0=i=>bx+.8*(i?.extra||0),u0=1.18,ih=[[-.088,-.04,-.47,.58,-1.12],[.078,-.056,1.02,2.22,.51],[.009,.078,-1.29,4.38,-.46]];function pi(i,e,t=0){let n=i.attributes.position,s=me(0,1,0).applyQuaternion(e.clone().invert()),r=1/0;for(let o=0;o<n.count;o++)r=Math.min(r,s.x*n.getX(o)+s.y*(n.getY(o)-t)+s.z*n.getZ(o));return-r}var Os=th+.082,Fs=.0125;function Sd(i,e,t){let n=t+Fs,s=Math.sqrt(2*(e-n)/Qt);if(i<s)return{y:e-.5*Qt*Math.max(0,i)**2,contact:0};let r=s*Qt,o=.027,a=2*o/r,c=i-s;if(c<a)return{y:n-r*c*(1-.5*c/a),contact:1};let l=c-a,h=(o-Fs)*Math.exp(-14*l)*(Math.cos(26*l)+14/26*Math.sin(26*l));return{y:t-h*(1-ue(l,.26,.49)),contact:2}}var Mx=new at,eh=bd.fruit.at(-1),wd=new at().fromArray(eh,3).normalize(),Td=me(0,.061,0),Md=Td.clone().applyQuaternion(wd).add(me(.079+eh[0],0,.057+eh[2])),Sx=[[-.316,-.197,.34,-.34,-.16],[-.326,-.038,.22,.52,.29],[-.308,.117,.415,.14,.098]].map(([i,e,t,n,s])=>({x:i,z:e,q:new at().setFromEuler(new Ft(t,n,s,"YXZ"))})),wx=1.37;function Tx(i,e,t,n){let s=Sx[e],r=t/wx,o=ue(r,.04,.9),a=ue(r,.14,.99),c=ue(r,.035,.9),l=i.quaternion;l.copy(wd).slerp(s.q,c);let h=Math.max(0,t-1.12);l.multiply(Mx.setFromAxisAngle(me(0,0,1),.068*ce(Ce*c)+.024*ce(23*h)*Math.exp(-9*h)));let u=Td.clone().applyQuaternion(l);i.position.set(Rt(Md.x,s.x,o)-u.x,pi(n,l),Rt(Md.z,s.z,a)-u.z)}var Ax=new at;function f0(i,e,t,n,s=!1){if(s)return Tx(i,e,t,n);let r=vd.full[e],o=Math.min(Math.max(0,t*80),r.length-1),a=Math.floor(o),c=r[a],l=r[a+1]||c,h=o-a;i.quaternion.fromArray(c,3).normalize().slerp(Ax.fromArray(l,3).normalize(),h);let u=i.position.set(Rt(c[0],l[0],h),Rt(c[1],l[1],h),Rt(c[2],l[2],h)),f=pi(n,i.quaternion);u.y=t>.26?f:Math.max(f,u.y)}var fi=6.58,Ad=1.57,Bs=u0+2*Ad,sh=Bs+1.06,fs=sh-2.61,d0=[...ih,[-.149,.148,.68,1,-.73],[-.026,.216,-.52,2.14,.78],[.126,.18,-.71,-1.5,-.11],[.154,-.174,.61,.48,.62],[.006,-.195,.37,.72,-.71],[-.15,-.174,-.62,1,-.52]];function p0(){return[{start:0,extra:0,total:3,final:!0,offset:0}]}function Ed(i){return(i===6?[5,3,4,7,8,6,2,0,1]:i===3?[5,3,4,1,0,2]:[2,0,1]).map((t,n)=>({id:t,time:u0+(n-i)*Ad}))}function rh(i){let t=8.1/(fi-1.36),n=s=>{let r=Math.max(0,s/1.36);return t*1.36*r**4*(2.5+r*(-3+r))};return i<1.36?n(i):i>fi-1.36?8.1-n(fi-i):t*(i-.5*1.36)}function Rd(i,{box:e,mat:t}){let n=t(12101512,0,.93);n.onBeforeCompile=v=>{v.vertexShader=`varying vec3 flax;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
flax=position;`),v.fragmentShader=`varying vec3 flax;
`+v.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
    float coarse=sin(112.*flax.z+3.*sin(24.*flax.x));
    float hem=smoothstep(.00008,.00035,abs(abs(flax.x)-.139));
    float trim=smoothstep(.001,.00165,abs(abs(flax.x)-.14))*smoothstep(.0006,.0011,abs(abs(flax.x)-.145));
    diffuseColor.rgb*=mix(vec3(.18,.31,.22),vec3(1.),trim)*(.982+.024*coarse);
    vec2 thread=flax.xz*5220.;
    vec2 weave=sin(thread+.25*sin(thread.yx));
    diffuseColor.rgb*=1.+(.19*weave.x+.16*weave.y)*(1.-smoothstep(.65,3.,length(fwidth(thread))))+.037*sin(490.*flax.z);
  `)},e(i,.316,.049,.35,.023,n,0,th+.0245,0);let s=90,r=new Et(.341,.375,s,s);r.rotateX(-Ce/2);let o=r.attributes.position,a=[],c=[];for(let v=0;v<o.count;v++){let y=o.getX(v),_=o.getZ(v),C=Math.max(Math.abs(y/.1705),Math.abs(_/.1875)),E=1-.125*Math.abs(y/.1705*_/.1875)**4;o.setX(v,y*E),o.setZ(v,_*E);let T=ce(137*y+21*_)*Oe(109*_)+.61*ce(381*y+60*_)*Oe(319*_);a.push(Os-.041*C**14-.002*T*C**4)}let l=rt(i,r,n);l.receiveShadow=!0;let h=[];for(let v=0;v<64;v++){let y=v*Ce/32,_=C=>Math.sign(C)*Math.abs(C)**.34;h.push(me(.169*_(Oe(y)),Os-.034,.186*_(ce(y))))}let u=new vn(h,!0);rt(i,new hi(u,112,.0019,6,!0),t(12095316));let f=Array(9).fill(0),d=!0,g=ih,x=null,m=new Pt(new Float32Array(o.count*3).fill(1),3);n.vertexColors=!0,r.setAttribute("color",m);let p=i.children.find(v=>v.material===n&&v!==l);return p.material=t(12101512,0,.93),{configure(v){g=v},resize(v){if(x===v)return;x=v;let y=x?1.28:1,_=x?1.55:1;c.length=0;for(let C=0;C<o.count;C++){let E=o.getX(C)*y,T=o.getZ(C)*_;c.push(g.slice(0,x?9:3).map(([A,S])=>Math.exp(-((E-A)**2+(T-S)**2)/.0028)))}d=!0},press(v,y){let _=Math.min(.028,Math.max(0,Fs-y));Math.abs(f[v]-_)>1e-5&&(d=!0),f[v]=_},update(){if(d){for(let v=0;v<o.count;v++){let y=c[v],_=0;for(let E=0;E<y.length;E++)_=Math.max(_,y[E]*f[E]);o.setY(v,a[v]-_);let C=Math.max(.093,1-_*74);m.setXYZ(v,C,C,C)}m.needsUpdate=o.needsUpdate=!0,r.computeVertexNormals(),d=!1}}}}var Nr=-.464,zs=.325,ds=.387,oh=.458;function Ex(i){let e=Math.ceil((i?.total||3)/9);return e===1?[[0,oh]]:[[.259,-.018],[-.259,-.018],[.259,oh],[-.259,oh]].slice(4-e)}var Xn=2.4,Rx=[0,2,1,8,7,6,3,4,5],Po=(i,e)=>e===6&&i>=3?i:Rx.indexOf(i),Ur=(i,e)=>Math.floor(Po(i,e)/3),Lo=i=>Xn*(1+(i?.extra||0)/3);async function Cd(){let i=await fetch("assets/pack.bin");if(!i.ok)throw Error("Packing tracks unavailable");let e=await new Response(i.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();return Cx(new Int16Array(e))}function Cx(i){let[e,t,n,s,r]=i,o=i.subarray(5,5+r),a=[],c=r+5;for(let f=0;f<n+s*3;f++){let d=i[c++],g=i[c++],x=c+d*7;for(let m=0;m<g;m++){let p=Math.ceil(o[m]*.00432),v=x+m*3;i[v]=Math.max(-956+p,Math.min(956-p,i[v])),i[v+1]=Math.max(-472+p,i[v+1]),i[v+2]=Math.max(-868+p,Math.min(868-p,i[v+2]))}a.push({count:d,chips:g,fruit:c,xyz:x}),c=x+g*3}if(c!==i.length||t!==e*Xn)throw Error("Invalid packing track");let l=(f,d,g=-1)=>{let x=g<0?0:n+(d/3-1)*s,m=g<0?t*d/3-1:s-1,p=Math.max(0,Math.min(m,(g<0?f:g)*e)),v=a[x+Math.floor(p)],y=a[x+Math.ceil(p)];return{a:v,b:y,u:p%1}},h=new at;function u(f,d,{a:g,b:x,u:m}){let p=g.fruit+d*7,v=x.fruit+d*7,y=C=>(i[p+C]+m*(i[v+C]-i[p+C]))/3e4;f.position.set(y(0),y(1),y(2));let _=(C,E)=>C.set(i[E+3],i[E+4],i[E+5],i[E+6]).normalize();_(f.quaternion,p).slerp(_(h,v),m)}return{sample:l,fruit:u,radii:o,data:i}}function Ix(i,e){let t=Ct(3872),n=new gn(new Ls(1,0),new ht({roughness:.335,metalness:.045,flatShading:!1,envMapIntensity:1.02}),e.radii.length);n.frustumCulled=!1,n.receiveShadow=!0,n.material.onBeforeCompile=o=>{o.vertexShader=o.vertexShader.replace("#include <color_vertex>",`
     #include <color_vertex>
     vColor.xyz*=mix(vec3(.41,.6,.70),vec3(1.),smoothstep(-.118,.035,instanceMatrix[3].y));
   `)},n.instanceMatrix.setUsage(Ns);let s=new bt;for(let o=0;o<e.radii.length;o++)s.scale.setScalar(e.radii[o]*108e-8),s.rotation.set(t()*6,t()*6,t()*6),s.updateMatrix(),n.setMatrixAt(o,s.matrix),n.setColorAt(o,new ke([10008509,9154230,12309203,14149092,11653074][Math.floor(t()*5)]));n.count=0,i.add(n);let r=null;return o=>{if(!o){n.count=0,r=null;return}let{a,b:c,u:l}=o;if(r===a&&!l)return;r=l?null:a;let{data:h}=e,u=n.instanceMatrix.array;n.count=a.chips;for(let f=0;f<n.count;f++){let d=a.xyz+f*3,g=c.xyz+f*3;for(let x=0;x<3;x++)u[f*16+12+x]=(h[d+x]+(h[g+x]-h[d+x])*l)*25e-5}n.instanceMatrix.needsUpdate=!0}}function Id(i,e,t,n){let s=document.createElement("canvas");s.width=1024,s.height=192;let r=s.getContext("2d");r.fillStyle="#15352c",r.fillRect(0,0,1024,192),r.strokeStyle="#d1b687",r.lineWidth=5,r.strokeRect(12,12,1e3,168),r.fillStyle="#fff0d5",r.textAlign="center",r.textBaseline="middle",r.font=e==="Source Coco"?"italic 140px Georgia,serif":"bold 71px Arial,sans-serif",r.fillText(e,512,103);let o=new En(s);o.anisotropy=4,o.colorSpace=gt,rt(i,new Et(t,t*192/1024),new ht({map:o,roughness:.46,metalness:.32}),0,.0235,n).rotation.x=-Ce/2}function Pd(i,{box:e,rod:t,metal:n,steel:s,mat:r,shadow:o}){let a=new Vt,c=Qe(a),l=r(12832204,.79,.285),h=r(4412244,.86,.34);Ui(l),Ui(h),e(a,.502,.016,.458,.005,n,0,di+.008,0),e(a,.478,.002,.434,8e-4,l,0,-.119,0);let u=Array.from({length:9},()=>o(a,.083,-.1176)),f=Ix(a,i),d=new bt,g=x=>{f(x);for(let m=0;m<u.length;m++){let p=u[m];p.visible=!!x&&m<x.a.count,p.visible&&(i.fruit(d,m,x),p.position.x=d.position.x,p.position.z=d.position.z,p.material.opacity=.84*(1-ue(d.position.y,-.049,.123)))}};for(let x of[-1,1]){Ui(l),Ui(h),e(a,.502,.317,.012,.004,l,0,.0355,x*.223),e(a,.012,.317,.434,.004,l,x*.245,.0355,0),t(a,[-.245,.19,x*.223],[.245,.19,x*.223],.0055,s),t(a,[x*.245,.19,-.221],[x*.245,.19,.221],.0055,s),e(a,.492,.019,.006,.002,h,0,-.102,x*.231),e(a,.008,.014,.422,.002,h,x*.253,-.102,0);for(let m of[-.156,.156])e(a,.046,.026,.058,.003,h,x*.232,-.123,m),e(a,.012,.037,.036,.002,s,x*.25,-.105,m),t(a,[x*.244,-.103,m],[x*.258,-.103,m],.007,n);for(let m of[-.162,.162])e(a,.036,.067,.006,.002,n,m,.16,.232*x),e(a,.022,.043,.005,.002,s,m,.155,.237*x),t(a,[m-.017,.171,x*.239],[m+.017,.171,x*.239],.004,h),e(c,.027,.023,.005,.002,s,m,-.009,.234*x);for(let m=-2;m<=2;m++)e(a,.007,.176,.005,.002,s,m*.055,.009,x*.231);for(let m of[-1,1])e(a,.019,.304,.018,.005,n,m*.241,.032,x*.222)}e(c,.506,.021,.462,.008,l,0,.0105,0),e(c,.487,.002,.442,.001,n,0,.022,0),Id(c,"Source Coco",.241,.007);for(let x of[-1,1]){for(let m=0;m<3;m++)e(c,.408,.006,.014,.003,l,0,.024,x*(.132+m*.027));e(c,.042,.004,.149,.002,h,x*.19,.024,0);for(let m of[-.054,.054])t(c,[x*.19,.025,m],[x*.19,.044,m],.006,s);t(c,[x*.19,.044,-.054],[x*.19,.044,.054],.007,s)}return c.position.y=.196,{cold:a,lid:c,ice:g}}function Ld(i,e){let{box:t,metal:n,steel:s,rod:r,mat:o}=e,{cold:a,lid:c,ice:l}=i.carrier,h=i.truck,u=Qe(h);u.add(a);let f=[],d=Qe(h),g=Qe(u);g.visible=!1;let x=Qe(g);x.rotation.x=.705,t(x,.164,.006,.365,.003,s,0,-.003,-.182);for(let S of[-1,1])t(x,.005,.072,.37,.002,n,S*.081,.034,-.182),r(x,[S*.081,.068,.001],[S*.081,.068,-.367],.004,s);t(x,.16,.073,.005,.002,n,0,.035,-.365),r(x,[0,.027,-.365],[0,.027,-.704],.015,s);let m=new gn(new Ls(1,0),o(12640747,.19,.21),420);x.add(m);let p=new bt,v=Ct(114);for(let S=0;S<420;S++){let b=Math.floor(S/136);p.position.set((S%8-3.5)*.018+.005*(v()-.5),.01+b*.017+.008*v(),-.009-Math.floor(S%136/8)*.019+.006*(v()-.5)),m.setColorAt(S,new ke().setScalar(.58+.42*v())),p.rotation.set(v()*6,v()*6,v()*6),p.scale.setScalar(.009+v()*.002),p.updateMatrix(),m.setMatrixAt(S,p.matrix)}i.scoop=(S,b)=>{let P=Math.floor(S/Xn),F=S-P*Xn;if(g.visible=S>=0&&S<b&&F>.07&&F<1.78,!g.visible)return;let L=ue(F,.07,.51),N=ue(F,1.27,1.78);g.position.set(-.15+.3*Math.min(1,Math.max(0,(F-.5)/.767)),.333+.69*(1-L+N),(P-1)*.114-.034-.53*(1-L+N)),x.rotation.x=.68*L+.091*ue(F,.52,1.26)-.68*N,m.count=Math.floor(410*(1-ue(F,.57,1.29))),m.position.z=F*1.13%.019,m.rotation.z=.024*ce(F*34)};let y=o(3426627,.68,.4);for(let S of[-1,1])t(d,.032,.022,.423,.004,y,S*.478,-.125,Nr),t(d,.024,.048,.088,.005,s,S*.479,-.094,Nr);let _=Qe(h,0,di,Nr),C=Qe(_,0,zs,-ds/2);t(_,.918,.016,ds,.005,n,0,.008,0);let E=Qe(_);for(let S of[-1,1]){t(_,.918,zs,.013,.004,n,0,zs/2,S*(ds/2-.0065)),t(_,.017,zs,ds-.026,.004,n,.45*S,zs/2,0),t(_,.91,.012,.006,.002,s,0,zs-.008,S*.195);for(let b of[-.317,.317])t(_,.04,.063,.008,.002,s,b,.293,S*.197),t(_,.023,.037,.006,.002,y,b,.291,S*.203);r(_,[S*.451,.162,-.063],[S*.451,.162,.063],.008,s);for(let b=0;b<3;b++)t(C,.77,.007,.012,.003,s,0,.025,ds/2+S*(.107+b*.024));t(E,.008,.121,.343,.003,s,S*.217,.077,0),t(_,.019,.012,.347,.002,s,S*.423,.144,0)}t(C,.916,.022,ds,.006,T(),0,.011,ds/2);function T(){return o(10596266,.76,.27)}Id(C,"TABLE   /   TOOLS",.315,ds/2);let A="";return i.configureCargo=S=>{g.visible=!1;let b=Ex(S),P=(S?.start||0)/9,[F,L]=b[P];if(u.position.set(F,0,L),A!==b.length)for(A=b.length;f.length<b.length-1;){let N=Qe(h);for(let V of a.children)if(!V.isInstancedMesh&&!V.material?.transparent){let z=V.clone(!0);V===c&&(z.position.set(0,.196,0),z.rotation.set(0,0,0)),N.add(z)}f.push(N)}f.forEach((N,V)=>{N.visible=V<P,N.visible&&N.position.set(b[V][0],0,b[V][1])}),_.parent!==h&&h.add(_),_.position.set(0,di,Nr),_.rotation.set(0,0,0),C.rotation.x=0},i.packLid=(S,b=!1)=>{let P=ue(S,.18,.78),F=ue(S,0,.32),L=ue(S,.68,.965),N=b?di+.232:di+zs+.03,V=N+(.463-N)*F-(.463-.196)*L,z=.0016*ce(Ce*ue(S,.965,1));c.position.set(-u.position.x*(1-P),V+z,((b?-.585:-.49)-u.position.z)*(1-P)),c.rotation.set(.129*ce(Ce*P)+(b?Ce/2*(1-ue(S,.24,.49)):0),.041*ce(Ce*P),-.061*ce(Ce*P))},i.packIce=l,i.gear={gear:_,cover:C,toolBed:E},u}function Dd(i){if(!i.extensions.has("EXT_color_buffer_float"))return null;let t=new ri(1,1,{type:Wn,depthTexture:new Tr(1,1,Ii)}),n=new Re,s={film:{value:t.texture},depthMap:{value:t.depthTexture},planes:{value:new Re},focus:{value:1},aperture:{value:0},size:{value:n},time:{value:0}},r=new Tt(new Et(2,2),new Gt({uniforms:s,depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 coord;
    void main(){coord=uv; gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
    varying vec2 coord;
    uniform sampler2D film,depthMap;
    uniform vec2 planes,size;
    uniform float focus,aperture,time;
    float depthAt(vec2 p){
      return planes.x*planes.y/mix(planes.y,planes.x,texture2D(depthMap,p).x);
    }
    // Symmetric pairs cancel a planar slope. Restrict occlusion to nearby
    // geometry so a passing palm can never darken the distant horizon.
    float contact(float z){
      float r=clamp(.038/z,.0018,.032);
      vec2 d=vec2(.921,.389);
      float sum=0.;
      for(int j=0;j<7;j++){
        float scale=.13+.134*float(j);
        vec2 off=d*vec2(size.y/size.x,1.)*(r*scale);
        vec2 v=z-vec2(depthAt(coord-off),depthAt(coord+off));
        float h=max(.0025,z*r*scale);
        vec2 angle=clamp((v-.001)/h,-.72,.72)*(1.-smoothstep(vec2(.044),vec2(.114),abs(v)));
        sum+=max(0.,angle.x+angle.y);
        d=mat2(.362,.932,-.932,.362)*d;
      }
      return min(.54,.135*sum);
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
      if(aperture>.0006&&z<8.)col*=1.-contact(z)*(1.-smoothstep(4.,8.,z));
      vec2 p=coord-.5;
      float grain=fract(52.982*fract(dot(gl_FragCoord.xy+floor(time*15.),vec2(.06711,.005837))))-.5;
      col*=vec3(1.081,1.018,.969)*(1.057-.69*dot(p,p));
      gl_FragColor=vec4(col,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      float l=dot(gl_FragColor.rgb,vec3(.21,.715,.075));
      gl_FragColor.rgb=mix(vec3(l),gl_FragColor.rgb,.93)+vec3(.021,.016,.017)*(1.-smoothstep(.015,.41,l))+grain*.018;
    }`}));r.frustumCulled=!1;let o=new Mr;return function(c){i.getDrawingBufferSize(n),t.setSize(n.x,n.y),s.planes.value.set(c.cam.near,c.cam.far),s.focus.value=c.distance,s.aperture.value=c.aperture,s.time.value=c.weather.clock.value,i.setRenderTarget(t),i.render(c.scene,c.cam),i.setRenderTarget(null),i.render(r,o)}}var bn={x:1.01,cart:8.1,ground:-.407},Fr=1.12,uh=6.35,Nd=2.48,Ud=7.2;var Fd=10.8,mi=6.2,Px=Fr,ch=Fr+uh,Od=i=>-Ce*.5*ue(i,Px,ch),Do=[{x:bn.x,z:bn.cart-.72-Fr}];for(let i=1;i<=512;i++){let e=Do[i-1],t=uh/512,n=Od(Fr+(i-.5)*t);Do.push({x:e.x-ce(n)*t,z:e.z-Oe(n)*t})}var lh=Do.at(-1),Or=lh.z;function fh(i){if(i<=Fr)return{x:bn.x,z:bn.cart-.72-i,yaw:0};if(i>=ch)return{x:lh.x+i-ch,z:lh.z,yaw:-Ce/2};let e=(i-Fr)*512/uh,t=Math.min(511,Math.floor(e)),n=Do[t],s=Do[t+1];return{x:n.x+(s.x-n.x)*(e-t),z:n.z+(s.z-n.z)*(e-t),yaw:Od(i)}}var hh=(i,e)=>{let t=Math.max(0,Math.min(1,i/e));return e*t**4*(2.5-3*t+t*t)+Math.max(0,i-e)};function Lx(i){return Nd*hh(i-.25,1.85)+(Ud-Nd)*hh(i-4.35,3.25)}function ah(i){let e=Math.min(mi,Math.max(0,i));return Ud*(e-hh(e-1.8,mi-1.8))}function dh(i,e=0){let t=Lx(i)+ah(e),n=fh(t),s=ue(e,.18,4.54);n.z-=4.4*s;let r=Math.min(mi,e+.001),o=4.4*(ue(r,.18,4.54)-s);return o>0&&(n.yaw+=Math.atan2(o,ah(r)-ah(e))),{...n,distance:t}}var mh=6.53,No=2.81;function Bd(i,e,t,n,s,r,o,a,c,l=0){let h=ue(r,0,1.07),u=ue(r,.43,a-.51),f=ue(r,a-.82,a),d=4*u*(1-u);i.position.lerpVectors(e,t,u),i.position.y=Rt(e.y,o,h)+(t.y-o)*f,i.position.z+=.039*d,i.position.x+=l*d,i.quaternion.slerpQuaternions(n,s,u),i.rotateZ(c*d)}function zd(i,e,t,n,s,r,o,a){let c=t-No,l=t-Ur(e,a)*Xn;if(l<=0)return;let h=Po(e,a),u=me(n+r.x,s+Pn,r.z-.72),f=i.position.clone(),d=i.quaternion.clone();if(o.fruit(i,h,o.sample(Math.max(Ur(e,a)*Xn,c),a)),i.position.add(u),l<No){let g=i.position.clone(),x=i.quaternion.clone();Bd(i,f,g,d,x,l,.914+.014*(e%3),No,.057,.026*(h%3-1))}}function Uo(i,e,t,n,s,r=0){let o=i.cam,a=e.reduce((f,d)=>f.add(d),me()).multiplyScalar(1/e.length);a.y+=r;let c=me(ce(t)*Oe(n),ce(n),Oe(t)*Oe(n)),l=me(Oe(t),0,-ce(t)),h=Math.tan(o.fov*Math.PI/360),u=s/(2*h*Math.min(1,o.aspect));for(let f of e){let d=f.clone().sub(a);u=Math.max(u,d.dot(c)+.072+(Math.abs(d.dot(l))+.078)/(h*o.aspect*.86))}return o.position.copy(a).addScaledVector(c,u),o.lookAt(a),i.distance=u,a}var m0=[0,2,1],ph=2.91;function kd(i,e,t,n){if(t<0)return 0;let s=i.position.clone(),r=i.quaternion.clone(),o=t-ph;f0(i,e,o,n);let a=i.position.clone().add(me(0,.066,0).applyQuaternion(i.quaternion));a.y+=In,Bd(i,s,a,r,i.quaternion.clone(),t,1.186+.008*e,ph,-.105);let c=ue(t,.43,ph-.51),l=c*Math.PI*.5,h=(e-1)*.172;return i.position.x+=h*(ce(l)-c),i.position.z+=h*(Oe(l)-(1-c)),ue(o,-.46,.12)}function Fo(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new ct,l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Vd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let g=Vd(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Vd(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Pt(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){let x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function gh(i,e){if(e===Ff)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Eo||e===n0){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Eo)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Hd=[[-.09656,1.304004,-.060394,1],[.001746,1.22582,.066569,1],[.010345,1.244323,-.128304,1],[.106655,1.31604,-.078042,1],[-.138693,1.438663,-.110731,1],[.062598,1.339499,.04995,1],[-.050385,1.400177,.028335,1],[.08201,1.446368,-.021838,1],[-.055223,1.548287,-.022414,.7],[.219704,1.414224,-.134578,1.09],[.180935,1.270751,-.190799,1.08],[.32167,1.201682,-.110988,1.15],[.407984,1.349986,-.140579,1.11],[.444316,1.296299,-.294876,1],[.361904,1.201501,-.252385,1.02],[-.412527,1.235319,-.385833,1.02],[-.531828,1.256247,-.331093,1.02],[-.476079,1.368596,-.226551,1.02],[-.343371,1.304334,-.252974,1.02],[-.359479,1.468012,-.236699,1.02],[-.310454,1.492308,-.360401,1.02],[-.63648,1.457708,-.323063,1.02],[-.507803,1.56518,-.303239,1.02],[-.125748,1.650384,-.137794,.72],[-.164226,1.712277,-.075156,.72],[-.074626,1.715422,-.18427,.72],[-.167305,1.663966,-.259483,.72],[-.032069,1.772319,-.273617,.72],[-.123407,1.802089,-.135898,.72],[-.055864,1.831044,-.19504,.72],[.526733,1.529339,-.220991,1],[.666085,1.611532,-.225763,1],[.618373,1.419904,-.239434,1],[.757712,1.52383,-.327378,1],[.639659,1.239042,-.400058,1],[.708841,1.216829,-.292327,1],[.145263,1.496631,-.243959,.95],[-.049235,1.418586,-.205457,.95],[.058221,1.418925,-.305987,.95],[-.348806,1.268337,-.49289,.95],[.293377,1.361919,-.325489,.95]];var Xd=Hd.map(([i,e,t,n],s)=>[i,e,t,n*(1-.15*ue(e,1.335,1.58))]),xh=[1,0,2,3,4,5,6,7,8,10,11,14,13,12,9,40,37,38,18,15,16,17,21,19,20,22,39,34,35,32,30,33,31,23,26,24];var Gd=me(0,-.47,Math.sqrt(1-.47**2)),_h=me(0,1.352,-.06);function Nx(i,e,t){let n=(1.75-t)/1200;return me((i-572)*n,Gd.z*(381-e)*n,.47*(381-e)*n).addScaledVector(Gd,t).add(_h)}function yh(i){let e=me(...Xd[i]),t=us[i].d,n=Math.asin(t.z),s=Math.atan2(-t.x,t.y);return[e.x,e.y,e.z,n,(i*2.399+Ce)%(2*Ce)-Ce,s]}function qn(i,e,t,n,s,r=12,o=.06,a=7){let c=new vn(e),l=c.computeFrenetFrames(r,!1),h=[],u=[],f=[],d=new ke(s);for(let x=0;x<=r;x++){let m=c.getPointAt(x/r),p=x/r,v=Rt(1,o,p)*(.98+.05*ce(p*17));for(let y=0;y<a;y++){let _=y*2*Ce/a;h.push(...m.clone().addScaledVector(l.normals[x],t*Oe(_)*v).addScaledVector(l.binormals[x],n*ce(_)*v).toArray());let C=(.52+.55*Math.sqrt(p))*(.74+.27*Oe(_*2)+.05*ce(y*7.6));if(u.push(...d.clone().multiplyScalar(C).toArray()),x>0){let E=(x-1)*a+y,T=(x-1)*a+(y+1)%a;f.push(E,T,E+a,E+a,T,T+a)}}}let g=new ct;return g.setAttribute("position",new Xe(h,3)),g.setAttribute("color",new Xe(u,3)),g.setIndex(f),g.computeVertexNormals(),i.push(g),c}function Ux(i){let e=[],t=Ct(6031),n=me(.025,1.601,-.464),s=me(.035,1.363,-.439),r=[[[555,474,-.26],[429,621,-.21],[323,835,-.13],[202,1161,-.08]],[[656,458,-.24],[728,617,-.19],[811,845,-.14],[934,1170,-.08]],[[694,432,-.32],[943,566,-.18],[1213,743,.02],[1412,994,.14]],[[383,513,-.54],[124,638,-.29],[-186,825,-.25],[-460,981,-.12]],[[506,328,-.39],[289,258,-.39],[105,266,-.32],[-183,307,-.21]],[[694,335,-.39],[928,94,-.17],[1087,-30,-.02],[1396,-177,.16]],[[670,284,-.31],[691,26,-.26],[654,-242,-.09],[558,-519,.09]],[[512,287,-.54],[283,89,-.44],[114,-69,-.41],[-20,-276,-.13]],[[737,402,-.45],[945,417,-.34],[1222,458,-.29],[1419,545,-.25]]];for(let[o,a]of r.entries()){let c=o===0?[s,me(-.086,1.407,-.654),me(-.294,1.332,-.961),me(-.654,1.064,-1.198),me(-1.19,.198,-1.387)]:[o<4?s:n,...a.map(h=>Nx(...h))],l=qn(e,c,.046,o<4?.022:.031,[14732098,14859569,14859057,10392888,8684590,11056437,13488461,7833386,9872420][o],36,.15,14);for(let h=0;h<40;h++){let u=o<2?.68+.31*h/40:.49+.5*h/40;if(o===4&&u<.45)continue;let f=l.getPoint(u);for(let d of[-1,1]){let g=(.22+.24*t())*d,x=o===0&&d===1||o===1&&d===-1,m=x?g*.34:o<2?g:g*.32,p=o===0?g*.67:o===4?-Math.abs(g)*.5:x?-.32:o<2?-.085:g*.67,v=(o<2?.41:.54)*(.72+.55*t()),y=f.clone().add(me(m,-v,p)),_=f.clone().add(me(m*.67,-v*.16,p*.54));qn(e,[f,_,y],.013,.0016,[8293170,10198329,5076773,11117113][h%4],6,.03,4)}}}for(let o=0;o<34;o++){let a=o*2.4,c=Oe(a),l=ce(a),h=1.19+.32*t();if(l>.42)continue;let u=me(.031+.139*c,h,-.47+.134*l),f=me(.029+c*(.24+.23*t()),h+.17+.45*t(),-.48+l*.27),d=u.clone().lerp(f,.52).add(me(.066*c,.075,.03*l));qn(e,[u,d,f],.047,.013,[8868910,5910554,11302468,5584158][o%4],10,.03,9);for(let g=0;g<5;g++){let x=d.clone().add(me(.055*(t()-.5),.023*t(),.03*t()));qn(e,[u,x,x.clone().add(me(.06*c,-.07-t()*.18,.025*l))],.0016,.001,11240020,6,.06,4)}}return e}var Fx=[[[26,1610,-447],[39,1663.6,-338],[50,1684.2,-233],[46,1660.8,-139],[26,1582.4,-87],[13,1474,-62],[0,1359,-44],[-7,1231,-30],[-10,1094,-21]],[[56,1550,-463],[235,1570,-378],[345,1526,-236],[362,1441,-110],[340,1340,-38],[296,1197,-22],[274,1076,-18]],[[-25,1562,-462],[-225,1640,-474],[-376,1606,-433],[-451,1517,-366],[-461,1391,-314],[-438,1232,-268],[-420,1099,-229]],[[-23,1721,-456],[-95,1843,-391],[-161,1913,-285],[-216,1869,-201],[-235,1751,-151],[-224,1611,-142],[-212,1513,-140]],[[52,1597,-464],[317,1702,-411],[477,1694,-349],[572,1613,-335],[605,1487,-332],[604,1318,-298],[615,1081,-255]]];var qd=[[[5,1],[8,7,3],[4,6],[38,37,2,0]],[[36,9,12],[40,13],[10,14,11]],[[20,19,18],[39,15,16],[22,17,21]],[[26,23,24],[27,29,28,25]],[[30,31,33],[32,34,35]]],Ox=qd.flatMap((i,e)=>i.map(t=>({i:e,ids:t}))),Wd=i=>Ox.find(e=>e.ids.includes(i)).i;function Bx(i,e,t,n,s){let r=n.clone().sub(t).normalize(),o=n.clone().sub(e.center).normalize(),a=r.clone().addScaledVector(o,-o.dot(r)).normalize(),c=me().crossVectors(o,a).normalize(),l=.108+.106*s(),h=.042+.071*s(),u=6.28*s(),f=[],d=-1/0;for(let g=0;g<30;g++){let x=(g%2?1:-1)*Math.ceil(g/2)*.206,m=a.clone().applyAxisAngle(o,x).addScaledVector(o,.23).normalize(),p=[n.clone()];for(let y=1;y<=18;y++){let _=y/18,C=n.clone().addScaledVector(m,l*_);if(C.y-=h*_*_,C.addScaledVector(c,.0035*_*ce(u+19*_)+.0017*_*ce(42*_)),i.some(E=>C.distanceToSquared(E.center)<(.071*E.size+.005)**2||C.distanceToSquared(E.cut)<.012**2))break;p.push(C)}let v=p.length-1.2*Math.abs(x)+m.dot(r);if(v>d&&(f=p,d=v),g>4&&f.length===19)break}return f}function zx(i,e,t,n){if(e.length<3)return;let s=Math.max(1,Math.floor(.28*e.length)),r=e.slice(0,s+1);r.length===2&&r.splice(1,0,e[0].clone().lerp(e[1],.5)),qn(i,r,.0045,.0039,t%3?9741122:9929268,9,.58,7);let o=e.slice(s);if(!(o.length<3)){qn(i,o,.00255,.00229,t%3?8672304:10123069,18,.19,6);for(let a=2;a<e.length-1;a+=2){let c=e[a],l=e[a+1].clone().sub(e[a-1]).normalize(),h=l.clone().cross(me(.3,1,.6)).normalize().multiplyScalar(a%4?1:-1),u=(.0037-.0019*a/e.length)*(.9+.26*n()),f=c.clone().addScaledVector(h,u*.62).addScaledVector(l,.0018),d=f.clone().addScaledVector(h,u*.82).addScaledVector(l,.0014);qn(i,[c,f,d],u,u*.84,a%4?11571281:6567708,4,.51,5)}}}function kx(i,e){let t=[],n=[],s=[],r=[],o=[];for(let c=0;c<=24;c++){let l=c/24,h=e[c],u=.003+.052*Math.pow(Math.sin(Math.PI*(.14+.86*l)),.76);for(let f=0;f<=14;f++){let d=f/7-1,g=h.clone().add(me(u*d,.027+.035*(1-d*d)*Math.sin(Math.PI*l)+.018*l,-.005*d*d));if(f===0&&t.push(g),f===14&&n.push(g),s.push(...g.toArray()),r.push(...new ke([11041094,12885101,11304786,8477496][f%4]).multiplyScalar(.56+.39*l).toArray()),c*f){let x=c*15+f;o.push(x-16,x-1,x,x-16,x,x-15)}}}let a=new ct;a.setAttribute("position",new Xe(s,3)),a.setAttribute("color",new Xe(r,3)),a.setIndex(o),a.computeVertexNormals(),i.push(a);for(let c of[t,n])qn(i,c,.004,.003,11698763,24,.15,6)}function Vx(i,e,t){let n=[],s=Ct(289);for(let[r,o]of Fx.entries()){let _=function(T){if(y!==T){y=T;for(let A=0;A<m.count;A++)m.setY(A,v[A*3+1]+T*ue(Math.floor(A/16),0,23));m.needsUpdate=!0}},a=new vn(o.map(T=>me(...T).multiplyScalar(.001))).getSpacedPoints(60),c=[12037706,11837257,8683829,10330438,10981945][r],l=a[0],h=[l.clone().add(me(0,-.118,-.008)),l.clone().add(me(.004,-.044,.057)),a[10].clone().add(me(.003,-.056,0)),a[15].clone().add(me(.003,-.018,0))];qn(i,h,.071,.034,8421691,20,.13,14),kx(i,a);let u=[],f=[],d=[],g=[];qn(u,a,.026,.021,c,60,.048,16);let x=u[0],m=x.attributes.position,p=x.attributes.color;for(let T=0;T<m.count;T++){let A=Math.floor(T/16),S=A/60,b=a[A],P=1+.98*(1-ue(S,0,.17));m.setX(T,b.x+(m.getX(T)-b.x)*P);let F=.95+.18*Math.sin(T*7*Math.PI/8);p.setXYZ(T,p.getX(T)*F,p.getY(T)*F*(1-.42*ue(S,.65,1)),p.getZ(T)*F)}x.computeVertexNormals();let v=m.array.slice(),y=0,C=rt(t,x,new Cn({vertexColors:!0,side:vt}));C.name="Arching peduncle "+r;for(let T of qd[r]){let A=a.slice(23,50);for(let S of T){let W=function(le,Me){z.subVectors(Me,le);let J=1/Math.max(1e-9,z.lengthSq()),se=0;for(let H of e){V.subVectors(H.center,le);let j=V.addScaledVector(z,-Ni.clamp(V.dot(z)*J,0,1)).length();se+=Math.max(0,.067*H.size+.006-j)*150}return se},b=e[S],P=b.fork,F=1/0,L,N,V=me(),z=me();for(let le of A){let Me=le.distanceTo(P)+.57*Math.abs(le.y-P.y-.04)+W(le,P);Me<F&&(L=le,N=le.clone().lerp(P,.5),F=Me)}if(F>.28)for(let le of A)for(let Me=0;Me<26;Me++){let J=Me*2.4,se=.036+.003*Me,H=le.clone().lerp(P,.5).add(me(Oe(J)*se,.025+.052*ce(Me*1.8),ce(J)*se)),j=le.distanceTo(H)+H.distanceTo(P)+W(le,H)+W(H,P);j<F&&(L=le,N=H,F=j)}let G=qn(f,[L,N,P],.0071,.0062,c,12,.54,8).getSpacedPoints(8);A.push(...G.slice(2,7)),d.push(G);let te=Bx(e,b,N,P,s);zx(f,te,S,s),g.push(te)}}let E=rt(t,Fo(f),new Cn({vertexColors:!0,side:vt}));E.name="Flowering laterals "+r,n.push({stalk:C,branch:E,path:a,segments:d,spikes:g,flex:_}),f.forEach(T=>T.dispose())}return n}function Hx(){let i=[],e=[],t=[],n=[[1e-5,-.001,5845787],[.0021,-3e-4,7815977],[.0033,.001,14265975],[.0057,.0017,9462579],[.0061,-9e-4,6832929],[.0038,-.0048,7364910]];for(let[r,[o,a,c]]of n.entries())for(let l=0;l<20;l++){let h=l*Ce/10,u=o*(1+.073*ce(5*h));if(i.push(u*Oe(h),a+25e-5*Oe(h*5),u*ce(h)),e.push(...new ke(c).multiplyScalar(1+.11*ce(9*h)).toArray()),r){let f=r*20+l,d=r*20+(l+1)%20;t.push(f-20,d-20,f,f,d-20,d)}}let s=new ct;return s.setAttribute("position",new Xe(i,3)),s.setAttribute("color",new Xe(e,3)),s.setIndex(t),s.computeVertexNormals(),s}function Gx(i){let e=jl(i),t=i*2.39996,n=new $t(.003+45e-5*ce(t),.0046+5e-4*Oe(t),e,21,6),s=n.attributes.position,r=n.attributes.normal,o=[];for(let a=0;a<s.count;a++){let c=s.getX(a),l=s.getZ(a),h=s.getY(a)/e+.5,u=Math.atan2(l,c),f=ce(7*u+t+.4*h),d=1+.046*f+.025*Oe(4*u-t),g=(c*Oe(t)+l*ce(t))*.37+35e-5*ce(u*8+t);s.setXYZ(a,c*d+.0017*Oe(t)*ce(Ce*h),h*e+h**5*g,l*d+.0017*ce(t)*ce(Ce*h));let x=r.getY(a)>.9?new ke(15783582):new ke([9082424,7557930,9738053,7764006,9806650][i%5]);o.push(...x.multiplyScalar((.69+.35*h)*(1+.18*f)).toArray())}return n.setAttribute("color",new Xe(o,3)),n.computeVertexNormals(),n}function Wx(i,e=!1){let t=2.399*i+.31,n=.946+.052*Oe(t),s=.968+.032*ce(t*2.37),r=new Rn(1,e?112:48,e?80:36),o=r.attributes.position;for(let a=0;a<o.count;a++){let c=o.getX(a),l=o.getY(a),h=o.getZ(a),u=Math.atan2(h,c),f=Math.sqrt(Math.max(0,1-l*l)),d=Oe(3*u+.38*l+t+.13*ce(l*3.1)),g=Math.pow(Math.max(0,-d),9),x=.0605*(1+.097*l+(.056*d-.014*g)*f+.018*ce(2*u+t)+.008*ce(7*u+l)+.004*ce(12*u+l*4+t))*(1-(.247+.025*Oe(t))*ue(-l,.32,1)),m=l*.067-(.008+.004*ce(t))*Math.exp(-f*f*9)*(l<0?1:0)+.0015*ce(u*3+t)*f,p=.0035*f**2*ce(l*2+t);o.setXYZ(a,c*x*n+p,m*(l<0?s:1),h*x*(.958+.04*ce(t)))}return r.computeVertexNormals(),r}function Xx(i,e){let t=new ke([10266683,11647038,10202689,9808944,11251778,9413431,10529072][i%7]),n=(2*i+1)%5,s=e?.["skin"+n],r=e?.["pore"+n];s&&(s.colorSpace=gt);for(let a of[s,r])a&&(a.wrapS=_n,a.anisotropy=4);let o=new ht({color:s?15593938:t,roughness:.47,map:s||null,bumpMap:r||null,bumpScale:205e-6});return o.uniforms={nearFruit:{value:Array.from({length:7},()=>new _t)},chill:{value:0},tone:{value:t},seed:{value:i*2.399}},o.onBeforeCompile=a=>{Object.assign(a.uniforms,o.uniforms),a.vertexShader=`varying vec3 skinPos,skinWorld,skinN;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
    skinPos=position;skinWorld=(modelMatrix*vec4(position,1.)).xyz;skinN=normalize(mat3(modelMatrix)*normal);`),a.fragmentShader=`varying vec3 skinPos,skinWorld,skinN;uniform vec4 nearFruit[7];uniform float seed,chill;
   float fleck(vec2 p){vec3 d=fract(p.xyx*vec3(.1031,.11369,.13787));d+=dot(d,d.yzx+19.19);return fract((d.x+d.y)*d.z);}
   float organic(vec2 p){vec2 f=fract(p);vec2 i=floor(p);f=f*f*(3.-2.*f);
     return mix(mix(fleck(i),fleck(i+vec2(1,0)),f.x),mix(fleck(i+vec2(0,1)),fleck(i+1.),f.x),f.y);}
   `+a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    float az=atan(skinPos.z,skinPos.x);
    vec2 q=vec2(az,skinPos.y*18.);
    float broad=organic(skinPos.xz*35.+skinPos.y*21.+seed);
    float stria=organic(q*vec2(105.,2.5)+seed+broad*1.75);
    float fine=organic(q*vec2(394.,18.)+seed);
    float rub=organic(skinPos.xy*86.+skinPos.z*67.+seed);
    float pore=organic(skinPos.xy*951.+skinPos.z*745.+seed);
    float scuff=smoothstep(.88,1.,rub+.16*(fine-.5))*smoothstep(.45,.75,broad);
    float dots=smoothstep(.899,.99,pore)*smoothstep(.24,.79,rub);
    // Pressure rubs and hairline fibres split along the long axis.
    float level=skinPos.y+.004*sin(az*4.+seed);
    float fibre=organic(vec2(az*252.+stria*1.8+level*33.,level*38.)+seed);
    float socket=length(skinPos.xz)+.0019*fibre;
    float neck=smoothstep(.031,.059,level)*(1.-smoothstep(.017,.045,socket));
    float amber=smoothstep(.45,.97,broad+.21*fine);
    float abrasion=smoothstep(.84,.98,rub+.22*stria)*smoothstep(.41,.76,broad);
    float tip=length(skinPos.xz)+.0015*fine;
    float dry=skinPos.y<0.?1.-smoothstep(.002,.004,tip):0.;
    diffuseColor.rgb*=.77+.21*broad+.12*stria+.037*fine;
    diffuseColor.rgb*=mix(vec3(.96,1.,.91),vec3(1.09,1.05,1.04),smoothstep(.001,.067,skinPos.y+.012*stria));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.091,.036,.009),max(dry,max(.81*dots,.76*scuff)));
    float occ=1.;
    for(int j=0;j<7;j++){
     vec3 d=nearFruit[j].xyz-skinWorld;
     float f=nearFruit[j].w/max(.0001,length(d));
     occ*=1.-.61*min(1.,f*f)*max(0.,dot(normalize(skinN),normalize(d)));
    }
    diffuseColor.rgb*=mix(vec3(.96,1.01,.86),vec3(1.19,.98,.69),amber)*(.92+.166*fibre);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.178,.088,.022),.55*abrasion);
    diffuseColor.rgb*=occ*(1.-.045*chill)*(1.-.36*neck);

   `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      roughnessFactor=clamp(.30+.11*stria+.13*fibre+.17*scuff+.067*abrasion-.092*chill,.21,.78);`)},o}function vh(i,e){return e.map((t,n)=>({...t,fruit:xh[i.start+n]}))}function Yd(i,e,t,n){let s=Ux(e);od(n,s,qn);let r=Hx(),o=new Cn({side:vt,vertexColors:!0}),a=Co(i.art.originalCap,!0),c=new ht({vertexColors:!0,roughness:.76}),l=It(8753465),h=It(13877124),u=Xd.map(([y,_,C,E],T)=>{let[,,,A,S,b]=yh(T),P=me(y,_,C),F=Wd(T),L=new at().setFromEuler(new Ft(A,S,b,"ZXY")),N=Qe(e,y,_,C),V=me(0,l0(E,T)/E,0),z=V.clone().multiplyScalar(E).applyQuaternion(L).add(P),{d:W,Z:G}=us[T],te=G.clone().multiplyScalar(Math.sign(W.dot(G))),le=z.clone().addScaledVector(te,.009).addScaledVector(W,.003),Me=t.rod(e,le.toArray(),z.toArray(),.004,l,.003),J=rt(e,r,o),se=rt(N,Wx(T),Xx(T,i.props.terrain));se.castShadow=se.receiveShadow=!0;let H=rt(N,a,c0(T,se.material.uniforms.tone.value),0,.067,0);H.scale.set(.665+.02*ce(T),.514+.025*Oe(T),.66+.021*Oe(T)),H.castShadow=H.receiveShadow=!0,H.rotation.y=T*2.399;let j=rt(N,Gx(T),c,0,.067,0);j.scale.setScalar(1/E);let K=t.rod(N,[0,.075,0],[0,.077,0],.0035,h);return N.scale.setScalar(E),{calyx:H,mass:1.25*E**3,release:gd(P,T,E,L),socket:z.clone(),pivot:N,n:T,center:P,size:E,rest:L,family:F,cut:z,local:V,fork:le,tie:Me,slice:J,stub:j,tip:K,length:le.distanceTo(z),surface:se}}),f=Vx(s,u,e),d=f.map((y,_)=>u.filter(C=>C.family===_).reduce((C,E)=>C+E.mass,0));function g(y,_,C){let E=d.slice(),T=d.map(()=>0),A=(S,b)=>{let P=u[S],F=P.family;T[F]+=ad(E[F],P.mass,b),E[F]-=P.mass};for(let S of xh.slice(0,y.start))A(S,12);for(let S of _)S.time<=C&&A(S.fruit,C-S.time);return T}let x=Fo(s);s.forEach(y=>y.dispose());let m=rt(e,x,new ht({vertexColors:!0,side:vt}));m.receiveShadow=m.castShadow=!0;for(let y of u)y.neighbors=u.filter(_=>_!==y).sort((_,C)=>y.center.distanceToSquared(_.center)-y.center.distanceToSquared(C.center)).slice(0,7);let p=me(0,1,0);function v(y,_,C,E,T){let A=vh(y,_),S=g(y,A,E);f.forEach(({flex:L,branch:N},V)=>{L(S[V]),N.position.y=S[V]});let b=[],P=new Set(xh.slice(0,y.start)),F=0;for(let L of u){let{pivot:N,n:V,local:z,tie:W,size:G,rest:te}=L,le=me(0,S[L.family],0),Me=L.center.clone().add(le),J=L.fork.clone().add(le),se=L.cut.clone().add(le),H=A.find(R=>R.fruit===V),j=P.has(V),K=H?E-H.time:10,q=j||H&&Jl(K)<=-.003,{Z:pe,d:Ee}=us[V];N.visible=!j,q||F++;let Te=0;for(let R of A){if(Wd(R.fruit)!==L.family)continue;let fe=.24*se.distanceTo(u[R.fruit].cut),Q=Math.max(0,E-R.time-fe);Te+=.064*ce(14*Q)*Math.exp(-3.25*Q)}let Be=(.012*ce(1.73*T+L.family)+.005*ce(4.3*T+V*.3)+Te)*(H?1-ue(K,-.61,-.413):1),ne=se.clone().sub(J).applyAxisAngle(me(1,0,0),Be).add(J);if((j||H&&K>=-.413)&&ne.copy(Ql(Me,V,G,Math.min(0,K))),L.socket.copy(ne),q){let R=j?3:K,fe=.0011*ue(R,0,.07)+.0016*ce(38*R)*Math.exp(-9*R);ne.addScaledVector(Ee,fe),ne.addScaledVector(pe,.0024*ce(23*R)*Math.exp(-6*R)+.001*ue(R,0,.15))}if(!j&&q){let R=C[H.id];R.getWorldPosition(N.position),R.getWorldQuaternion(N.quaternion)}else N.quaternion.copy(te).premultiply(new at().setFromUnitVectors(Ee,ne.clone().sub(Me).normalize())),N.position.copy(ne).sub(z.clone().multiplyScalar(G).applyQuaternion(N.quaternion));let O=ne.clone().sub(J);W.position.lerpVectors(J,ne,.5),W.scale.y=O.length()/L.length,W.quaternion.setFromUnitVectors(p,O.normalize()),L.slice.visible=q,L.slice.position.copy(ne),L.slice.quaternion.copy(W.quaternion),L.stub.visible=!q||!Dr(V),L.tip.visible=q&&Dr(V),H&&(b[H.id]=ne)}for(let L of u){let N=L.surface.material.uniforms.nearFruit.value;L.neighbors.forEach((V,z)=>{let W=V.pivot.position;N[z].set(W.x,W.y,W.z,V.pivot.visible?.062*V.size:0)})}return i.canvas.dataset.attached=String(F),{endpoints:b,events:A}}return{members:u,update:v,groups:f,displacement:g}}function Zd(i,e){let t=Ct(e),n=[],s=[],r=[];function o(l,h,u,f,d=[0,0],g=d,x=d){i&&r.push(...d,...g,...x),n.push(...l,...h,...u),s.push(...f,...f,...f)}let a=i?25:16;for(let l=0;l<a;l++){let m=function(_,C=0,E=0){let T=_*f*(1-.26*_*_*(1-h)),A=f*_*(d-g*_**1.52)-E,S=C+x*f*_*_;return[T*Oe(u)-S*ce(u),A,T*ce(u)+S*Oe(u)]},h=l/(a-1),u=l*2.39996+.16*t()+.96+(i&&l===0?-.52:0)+(i&&l===8?.43:0),f=(2.64-1.48*h**4)*(.94+.18*t()),d=.51+h*1.31+.18*t(),g=1.037-h*.43+t()*.15,x=.075*(t()-.5),p=i?65:23,v=new ke([7505717,10132292,5863474,6325298,8688947,5271075][l%6]);l<2&&v.set(l===0?9398324:9862197);let y=new ke(l<=2?11962182:10988884);for(let _=0;_<p;_++){let C=_/p,E=(_+1)/p,T=m(C,.047*(1-C)**2+.002),A=m(C,-.047*(1-C)**2-.002),S=m(E,.047*(1-E)**2+.002),b=m(E,-.047*(1-E)**2-.002),P=y.clone().multiplyScalar(.53+C*.4).toArray();if(o(T,A,S,P),o(A,b,S,P),i){let F=m(C,0,.031*(1-C)),L=m(E,0,.031*(1-E));o(T,F,S,P),o(F,L,S,P),o(F,A,L,P),o(L,A,b,P)}if(!(C<.126+.016*(l%3)))for(let F of[-1,1]){if(t()<.03)continue;let L=F*(.024+.49*ce(Ce*C)**.64)*(.81+.26*t()),N=C+(.024+.084*t()+.063*C)*(.93-.64*C*C),V=(.37+.63*t()+.28*(1-h))*Math.abs(L),z=(.57+.4*t())/p,W=v.clone().multiplyScalar((.54+.42*C)*(.76+.44*t())),G=m(N,L,V),te=m(C),le=m(C+z);if(!i){let K=m(Rt(C,N,.62),L*.64,V*.22);o(te,le,K,W.toArray()),o(te,K,G,W.multiplyScalar(.8).toArray());continue}let Me=te,J=le,se=m(C+z*.49,0,-.005),H=0,j=t()*.12;for(let K of[.37,.72,1]){let q=Rt(C,N,K)+K*(1-K)*j,pe=V*K*K-.044*ce(K*Ce),Ee=z*(1-K*K),Te=m(q,L*K,pe),Be=m(q+Ee,L*K,pe),ne=m(q+Ee*.46,L*K,pe-.006*(1-K)),O=W.clone().multiplyScalar(.63+.58*K).toArray(),R=O.map(fe=>fe*.61);o(Me,se,Te,O,[0,H],[.5,H],[0,K]),o(se,ne,Te,O,[.5,H],[.5,K],[0,K]),o(se,J,ne,R,[.5,H],[1,H],[.5,K]),o(J,Be,ne,R,[1,H],[1,K],[.5,K]),H=K,Me=Te,J=Be,se=ne}}}}let c=new ct;return c.setAttribute("position",new Xe(n,3)),c.setAttribute("color",new Xe(s,3)),i&&c.setAttribute("uv",new Xe(r,2)),c.computeVertexNormals(),c}var Kd=new Cn({side:vt,vertexColors:!0}),qx=Zd(!1,45);function ps(i,e){let t=qt(i),n=[];for(let[s,r,o,a,c,l]of e){let h=a*.065*ce(l);t.cylinder(7491888,s+h/2,r+a/2,o,a*.024,a,a*.024,0,0,-h/a),t.cylinder(7431457,s+h,r+a-.11*c,o,.137*c,.41*c,.137*c),n.push([16777215,s+h,r+a,o,c,c,c,l])}return t.finish(),Us(i,qx,Kd,n)}function jd(i,e){let{rod:t,mat:n}=e,s=i.roots.orchard.root,r=Ct(701),o=bn.ground,a=qt(s),c=[],l=[],h=[],u=[];for(let O=0;O<24;O++){let R=O*2.39996,fe=.22+O*.023,Q=.97-O*.028,xe=(D,X,ie)=>[D*Oe(R)-X*ce(R),ie,D*ce(R)+X*Oe(R)],_e=xe(.04,0,0),Ne=xe(.48*fe,-.073,Q*.74),we=xe(.48*fe,.073,Q*.74),w=xe(.48*fe,0,Q*.8),M=xe(fe,0,Q*.88);h.push(..._e,...Ne,...w,..._e,...w,...we,...Ne,...M,...w,...w,...M,...we);for(let D of[.22,.81,.98,.22,.98,.6,.81,1.15,.98,.98,1.15,.6])u.push(D,D,D)}let f=new ct;f.setAttribute("position",new Xe(h,3)),f.setAttribute("color",new Xe(u,3)),f.computeVertexNormals();let d=i.props.terrain;function g(O,R,fe){let Q=d[O];return Q.wrapS=Q.wrapT=_n,Q.repeat.set(R,fe),Q.anisotropy=Math.min(4,i.r.capabilities.getMaxAnisotropy()),O!=="trunk-n"&&(Q.colorSpace=gt),Q}let x=g("soil",1,46),m=g("meadow",48,82);for(let[O,R,fe,Q,xe,_e]of[[m,192,330,-67,-.005,11592831],[x,2.45,135,0,0,13940368]]){let Ne=rt(s,new Et(R,fe),new Cn({map:O,color:_e}),Q,o+xe,0);Ne.rotation.x=-Ce/2,Ne.receiveShadow=!0}for(let O=0;O<850;O++){let R=r()*5-2.5,fe=r()*30-12;a.ball(O%4?9528116:15716e3,R,o+.005,fe,.01+r()*.03,.005,.02+r()*.07,r()*Ce)}for(let O=-8;O<=8;O++)for(let R=-5;R<=5;R++){if(!R&&(!O||O===2||O===3))continue;let fe=R*5.15-1.21+(r()-.5)*.32,Q=O*5-.72+(r()-.5)*.36;if(R>0&&Math.abs(Q-Or)<3.7||R>0&&R<3&&O===2)continue;let xe=3.55+r()*3,_e=O===1&&(R===0||R===1);c.push([fe,o,Q,_e?3.45:xe,(1.1+r()*.54)*(_e?.74:1),r()*Ce*2]);for(let Ne=0;Ne<7;Ne++){let we=.45+r()*.58,w=fe+r()*2-1,M=Q+r()*4-2;Math.abs(w)<1.05+we*.78&&M>-.7&&M<10.2||l.push([[4808487,6846757,2704412,4612909][Ne%4],w,o,M,we,we*.8,we,w*7])}}for(let O=0;O<460;O++){let R=(O%2?1:-1)*(1.23+r()*1.3),fe=r()*24-10;R>0&&fe>Or-2.1&&fe<8.8||a.ball(O%5?5466660:9350188,R,o+.08,fe,.078,.15+r()*.32,.088,r()*6,r()*.87,r()*1.25)}for(let O=0;O<8;O++){let R=-13-O*6;a.block(12239196,R,o,42,5.9,.01,58);for(let fe=0;fe<5;fe++)a.block(5533737,R-2+fe,o+.12,42,.72,.24,58)}for(let O of[-1,1]){for(let[R,fe]of O<0?[[0,48]]:[[-12,24],[17,14]])a.block(8938038,1.97*O,.02,R,.065,.075,fe),a.block(10844486,1.97*O,.4,R,.065,.072,fe);for(let R=-10;R<=10;R++)(O<0||R<=0||R>=5)&&a.block(8411958,1.97*O,.1,R*2,.094,1.02,.094)}for(let O=0;O<5;O++)for(let R of[-1,1])a.block(6371613,R*1.86,1.24,11.2+O*1.25,.12,3.3,.12);for(let O of[-1,1])a.block(8869673,O*1.1,3.03,13.5,2.4,.15,6,0,0,-.32*O);for(let O=0;O<40;O++)a.block(9527597,0,2.64,10.5+O*.15,4.16,.08,.047);a.finish(),Us(s,f,Kd,l);let p=ps(s,c),v=new vn([me(-1.21,o,-.72),me(-.89,.23,-.655),me(-.39,.85,-.59),me(-.028,1.34,-.49),me(.035,1.766,-.438)]),y=new hi(v,210,.08,32,!1),_=y.attributes.position,C=[];for(let O=0;O<_.count;O++){let R=Math.floor(O/33)/210,fe=O%33*2*Ce/32,Q=R*37+ce(R*14)*.22+.12*ce(fe*3+R*67)+.03*ce(fe*5),xe=Math.pow(.5+.5*Oe(Q*Ce*2),3),_e=.8+.13*r()+.07*ce(fe*4+Q),Ne=me().fromBufferAttribute(y.attributes.normal,O),we=me().fromBufferAttribute(_,O).addScaledVector(Ne,.009*xe+.004*_e);_.setXYZ(O,we.x,we.y,we.z),C.push(...new ke(16772310).multiplyScalar(_e*(.9+.23*xe)).toArray())}y.setAttribute("color",new Xe(C,3)),y.computeVertexNormals();let E=y.attributes.uv;for(let O=0;O<E.count;O++)E.setXY(O,E.getY(O),E.getX(O));let T=rt(s,y,new ht({vertexColors:!0,roughness:.9,map:g("trunk",1,2.45),normalMap:g("trunk-n",1,2.45),normalScale:new Re(.7,.7)}));T.receiveShadow=!0;let A=new ht({side:vt,vertexColors:!0,roughness:.57});A.defines={USE_UV:""},A.onBeforeCompile=O=>{O.fragmentShader=O.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      if(vUv.y>.0){
        float vein=vUv.x+.004*sin(27.*vUv.y);
        float strength=1.-smoothstep(.008,.05,fwidth(vein));
        float fibres=.06*sin(vein*145.)+.05*sin(vein*227.+vUv.y*3.);
        float rib=1.-smoothstep(.0,.047,abs(vein-.5));
        diffuseColor.rgb*=1.+strength*(fibres+.42*rib);
        diffuseColor.rgb*=mix(vec3(1.),vec3(1.12,.83,.62),smoothstep(.79,1.,vUv.y));
      }`)};let S=rt(s,Zd(!0,6),A,.032,1.768,-.447);S.receiveShadow=!0,S.castShadow=!0;let b=Yd(i,s,e,v);i.tree={...b,curve:v};let P=[],F=[],L=i.carrier.nuts.slice();for(let O=3;O<9;O++){let R=Qe(i.carrier.tray);i.makeFruit(R).position.y=-.066,L.push(R)}let N=i.carrier;i.crop=L;let{tray:V,fruitGroup:z,tyre:W,pad:G}=N;G.configure(d0);let te=Qe(s);te.add(V,z);let le=e.shadow(s,.32,o+.009);le.scale.set(1.28,1.66,1);let Me=e.shadow(s,.105,o+.01);Me.scale.set(.57,1.4,1);let J=bn.cart,se=bn.x,H=L.map(()=>{let O=e.shadow(V,.104,Os+.0013);return O.scale.y=1.28,O}),j=(O,R)=>pi(O.surface.geometry,R)*O.size,K=d0.map(O=>new at().setFromEuler(new Ft(...O.slice(2),"ZXY"))),q=[],pe=[],Ee=[],Te=O=>rh((O-fs-2.61)*fi/(6.5-2.61))/J;function Be(O,R){L.forEach((fe,Q)=>{if(fe.visible=!1,H[Q].visible=Number.isFinite(Ee[Q]),!H[Q].visible)return;let xe=O-Ee[Q],_e=F[Q],Ne=q[Q],[we,,w]=P[Q],[M,D,X,ie,ee]=d0[Q],Z=0,he=Sd(xe,_e,Ne),ge=ue(xe,0,.55),Ie=Math.max(0,xe-Math.sqrt(2*(_e-Ne)/Qt)),re=.19*ce(Ie*24)*Math.exp(-7*Ie)*(1-ue(Ie,.29,.59))+.026*ce(Ce*Te(O))*ce(7.7*Te(O)*J+2*Q),ve=Math.min(1,Math.max(0,xe)/Math.sqrt(2*(_e-Ne)/Qt));fe.position.set(Rt(we+Z,M,ve),he.y,Rt(w,D,ve)),fe.quaternion.copy(pe[Q].release).slerp(K[Q],ge),fe.rotateX(re),fe.rotateZ(re*Oe(Q*2)),he.contact&&(fe.position.y+=j(pe[Q],fe.quaternion)+Os-Fs-Ne),zd(fe,Q,O-fs-mh,se,o,i.tail.position,N.pack,3+i.lot.extra),G.press(Q,fe.position.y-Ne);let Ae=H[Q];Ae.position.x=fe.position.x+.024,Ae.position.z=fe.position.z+.012,Ae.material.opacity=1-ue(fe.position.y,Ne,.154)})}let ne=rt(s,new Et(160,160),new Gt({uniforms:{tile:{value:d.close},blend:{value:1}},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 v; uniform sampler2D tile; uniform float blend;
     void main(){vec3 c=pow(texture2D(tile,v).rgb*vec3(1.12,1.03,.895),vec3(2.17))*1.42;
       float border=1.-smoothstep(.445,.498,max(abs(v.x-.5),abs(v.y-.5)));
       gl_FragColor=vec4(c+vec3(.012,.024,.023),blend*border);
       #include <colorspace_fragment>
     }`}),0,12,0);ne.rotation.x=-Ce/2,ne.renderOrder=40,i.orchard=O=>{let R=i.weather.clock.value,fe=O===0&&!i.cutting,Q=O<0&&!i.cutting,xe=i.lot??=p0(1)[0],_e=Ed(xe.extra);Ee=[];let Ne=vh(xe,_e);for(let{time:Ze,id:et,fruit:ot}of Ne){Ee[et]=Ze;let Yt=b.members[ot];F[et]=Yt.center.y+b.displacement(xe,Ne,Ze)[Yt.family],pe[et]!==b.members[ot]&&(pe[et]=b.members[ot],P[et]=yh(ot),q[et]=Os-Fs+j(pe[et],K[et]))}(fe||Q)&&(O=Math.min(O,-xe.offset));let we=O-fs,w=rh((we-2.61)*fi/(6.5-2.61)),M=w/J,D=.0037*ce(Ce*M)*ce(145*M),X=nd(w,(we-2.61)*fi/(6.5-2.61),fi);te.position.set(0,X.y,X.z),te.rotation.x=X.pitch,le.position.z=w,Me.position.z=w+X.axleZ,te.add(z,V),N.trough.scale.set(xe.extra?1.28:1,1,xe.extra?1.55:1),G.resize(xe.extra>0),V.position.set(0,0,0);let ie=Ee.reduce((Ze,et)=>{let ot=O-et-.5;return Ze+(ot>0?.011*ce(30*ot)*Math.exp(-10*ot):0)},0);V.rotation.z=ie+D,z.rotation.z=V.rotation.z,W.rotation.set(X.spin,Ce/2,0,"XYZ"),i.parkTruck(s,se,o+Pn,J-.72),z.position.set(0,0,0),Be(O,R),G.update();let ee=we-mh-No,Z=Lo(xe),he=(ee-Z)/nh,ge=ue(he,.17,1.1);i.packIce(ee>=0?N.pack.sample(ee,3+xe.extra):null),i.packLid(he),i.scoop(ee,Z),N.chill(ee);for(let Ze of b.members)Ze.surface.material.uniforms.chill.value=0;for(let{id:Ze,fruit:et}of Ne)b.members[et].surface.material.uniforms.chill.value=ue(ee-Ur(Ze,3+xe.extra)*Xn,.49,1.75);let Ie=Math.max(0,O-u0);S.rotation.x=.016*ce(R*2)+.006*ce(R*5)+.042*ce(Ie*16)*Math.exp(-3*Ie),S.rotation.y=.024*ce(R*.71),p.position.x=.013*ce(R*1.5);let{endpoints:re,events:ve}=b.update(xe,_e,L,O,R);i.loadManifest=ve.map(({id:Ze,fruit:et})=>({id:Ze,member:b.members[et]})),i.loadReady=we>=h0(xe)-.01;let Ae=i.pruner;s.add(Ae);let Fe=O+xe.offset,Le=ue(Fe,0,xe.offset+Bs+.02),Ye=xe.start%2?-1:1,Ge=ve.find(Ze=>Ze.fruit===0),tt=Ge?O-Ge.time:0,k=Ge?ue(tt,-1.37,-.5)-ue(tt,.24,1.19):0,Se=Rt(-.44-.16*ce(Ce*Le)+Ye*.13*Oe(Ce*Le),-1.24,k);!Q&&!fe&&O<Bs+.77?yd(Ae,b.members,ve,O):Ae.visible=!1;let $=i.cam;i.aperture=O>Bs+.3?.006:.008;let de=Math.max(1,.535/$.aspect),Pe=fe?i.focus:Q?0:1,De=(1.92-.24*Pe)*Math.max(1,.45/$.aspect),Ke=.038*ce(R*.53)*(Q?ue(O,-.42,0):1),pt=.018*Oe(R*.71),lt=_h.clone().add(me(.035,-.056+.019*Pe,-.036));if($.position.copy(lt).addScaledVector(me(.70628687,-.258,.65902569).normalize(),De).add(me(Ke,pt,0)),ne.visible=Q&&O<-1.35,i.scene.fog.density=Q?.018-.0165*ue(-O,.85,1.9):.018,Q){let Ze=(O+2.72)/2.72,et=$.position.clone().sub(lt),ot=ue(Ze,0,.97),Yt=178.8*(et.length()/178.8)**ot,Ut=(Ce/2-Math.asin(et.y/et.length()))*ue(Ze,.3,.93),Dt=Math.atan2(et.x,et.z)*ue(Ze,.34,.84),un=Yt*Math.sin(Ut)+1e-5;lt.multiplyScalar(ue(Ze,.2,.59)),$.position.copy(lt).add(me(un*ce(Dt),Yt*Oe(Ut),un*Oe(Dt))),ne.material.uniforms.blend.value=ue($.position.y,63,151)}else if(!fe){let Ze=ue(Fe,0,.89),et=re[_e[0].id].clone();for(let Ut=1;Ut<_e.length;Ut++){let Dt=_e[Ut];et.lerp(re[Dt.id],ue(O,Dt.time-1.33,Dt.time-.49))}let ot=.923*de;et.y-=.042,lt.lerp(et,Ze);let Yt=me(ot*ce(Se),-.309+.065*k+.026*ce(R*1.17),ot*Oe(Se)).add(et);if($.position.lerp(Yt,Ze),$.position.z+=.166*ce(Ce*Ze),O>Bs){let Ut=O-Bs,Dt=ue(Ut,0,.49),un=ue(Ut,.318,.67),Mn=L[_e.at(-1).id].position.clone(),xi=me(0,.062,0),Jn=Mn.clone().lerp(xi,un);lt.lerp(Jn,ue(Ut,0,.15));let $n=me(-.54,.89,1.27*de),fn=me(.18,1.179+(xe.extra?.31:0),(1.046+(xe.extra?.23:0))*de);$.position.lerp($n,Dt).lerp(fn,un);let xn=ue(Ut,.91,2.19),Dn=ce(Ce*M),oi=ue(we,6.19,9.27),Wr=ue(we,8.45,9.34),I=i.tail.getWorldPosition(me()).add(me(0,.055+.105*ge+.046*ue(ee,-.55,.45)*(1-ge),0)),Y=L.slice(0,3+xe.extra).map(je=>je.getWorldPosition(me()).lerp(I,Wr));if(ee>0&&xe.extra){let je=Math.floor(ee/Xn)+1;if(je<=xe.extra/3){let Je=ue(ee%Xn,0,.58)*(1-ue(ee%Xn,1.04,2.14));Y.length=0;for(let He=0;He<L.length;He++)Ur(He,3+xe.extra)===je&&Y.push(I.clone().lerp(L[He].position.clone().add(me(0,0,w)),Je))}}let oe=$.position.clone(),ae=-.94*Dn+.665*oi+.026*ce(R*.85)-.38*oi*(1-ge),B=.51-.17*Dn+.12*ce(Ce*oi)+.669*oi-.359*ge,ye=ue(he,-.32,.11)*(1-ue(he,.52,1.14));if(ye){let je=i.truck.localToWorld(me(i.tail.position.x*.48,.167,(i.tail.position.z-.49)*.5));je.lerp(N.lid.getWorldPosition(me()),.35);for(let Je of Y)Je.lerp(je,ye)}let be=Uo(i,Y,ae,B-.17*ye,.538+.126*Dn+.32*oi+.05*ge+.44*ye),Ue=$.position.clone();$.position.copy(oe).lerp(Ue,xn),lt.lerp(be,xn),i.loadYaw=ae;let Ve=Math.max(0,Ut-.5);$.position.y+=.005*ce(Ve*53)*Math.exp(-14*Ve)}}$.lookAt(lt),i.distance=$.position.distanceTo(lt),Q&&(i.aperture*=ue(O,-2.2,-.2))}}function Yx(i){let e=document.createElement("canvas");e.width=512,e.height=1024;let t=e.getContext("2d"),n=Ct(145+i),s=["#467983","#649495","#788d9a","#508086"][i],r=t.createLinearGradient(0,0,115,1024);r.addColorStop(0,"#aacdd0"),r.addColorStop(.31,s),r.addColorStop(.79,"#385762"),r.addColorStop(1,"#c79f79"),t.fillStyle=r,t.fillRect(0,0,512,1024);for(let a=0;a<12;a++)t.fillStyle="rgba(24,49,55,.18)",t.fillRect(n()*512,280+n()*520,n()*87+28,755);for(let a=0;a<16;a++){let c=a*64;for(let l=0;l<8;l++){let h=l*64,u=n();t.fillStyle=u<.13?"rgba(255,216,153,.55)":u<.42?"rgba(33,60,66,.29)":"rgba(225,254,252,.09)",t.fillRect(h,c,64,64),n()<.38&&(t.fillStyle="rgba(244,237,217,.35)",t.fillRect(h,c,64,n()*31+9)),t.fillStyle="rgba(23,48,50,.8)",t.fillRect(h,c,4,64),t.fillStyle="rgba(223,255,247,.42)",t.fillRect(h+4,c,2,64)}t.fillStyle="#274955",t.fillRect(0,c,512,6),t.fillStyle="rgba(249,242,214,.71)",t.fillRect(0,c+59,512,5),i!==2&&(t.fillStyle="rgba(33,83,96,.57)",t.fillRect(0,c+40,512,19),t.fillStyle="#cae0d7",t.fillRect(0,c+39,512,2))}let o=new En(e);return o.colorSpace=gt,o.anisotropy=4,new ht({map:o,roughness:.19,metalness:.44,envMapIntensity:1.23})}function Jd(i,e){let t=Qe(i),n=qt(t),s=It(16775397,.31,.11),r=It(e?1455945:2380629,.24,.19),o=It(3168358,.165,.29);function a(h,u,f){let d=[],g=[];for(let[m,p,v,y]of[h,u])for(let _=0;_<32;_++){let C=_*Ce/16,E=Oe(C);d.push(p*ce(C)*(1+.28*E),m,E>0?y*E:v*E)}for(let m=0;m<32;m++){let p=(m+1)%32;g.push(m,p,m+32,m+32,p,p+32)}let x=new ct;x.setAttribute("position",new Xe(d,3)),x.setIndex(g),x.computeVertexNormals(),rt(t,x,f)}let c=[[-.31,1.16,4.43,4.3],[.21,1.36,5.17,4.65],[.28,1.387,5.28,4.69],[.89,1.49,5.72,4.78],[.96,1.502,5.8,4.8],[1.02,1.48,5.72,4.75],[1.08,0,0,0]];c.slice(1).forEach((h,u)=>a(c[u],h,[r,s,s,r,s,s][u]));let l=[[1.025,1.27,3.39,3.13],[1.35,1.237,2.87,2.87],[2.09,1.053,1.49,2.18],[2.18,1.16,1.63,2.34],[2.24,0,0,0]];l.slice(1).forEach((h,u)=>a(l[u],h,u===1?o:s));for(let h of[-1,1]){for(let u of[-.88,.83])n.block(15525847,h*(1.08+.14*u),1.717,u,.11,.78,.101,0,.24,h*.28);for(let u=-2;u<=2;u++)n.cylinder(13819863,h*1.39,1.26,u*.89,.022,.466,.022);n.block(16247501,h*1.39,1.49,0,.046,.038,3.68);for(let u=-1;u<=1;u++)n.ball(1451826,h*(1.436+u*.053),.63,u*.61,.069,.097,.157)}return n.cylinder(16248537,0,2.55,.46,.066,.78,.11),n.cylinder(15133409,0,2.96,.46,.319,.19,.319),n.cylinder(5269608,0,3.25,1.18,.012,2.15,.036),n.shine(16768941,0,4.33,1.18,.064,.09,.064),n.finish(),t}function $d(i,e){let t=Ct(473),n=[0,1,2,3].map(Yx),s=qt(i),r=Qe(i),o=qt(r),a=n.map(()=>[]),c=[];for(let u=-12;u<=12;u++){let f=(u+20)%10;if(f===5||f===9)continue;let d=6.3+1.52*ce(f*4.3),g=6.35+.97*Oe(1.71*f),x=-37-3.3*Oe(4.12*f),m=u*8.4,p=9.4+18*(.52+.46*Oe(f*7));a[f%4].push([x,p/2-1,m,d,p,g]);let v=f%2?16773079:13358282;o.block(v,x,p-.9,m,d+.56,.2,g+.56),o.block(8819608,x,p-.41,m,d*.62,.78,g*.49);for(let y=1;y<16;y+=f%4===2?4:2)o.block(v,x,p*y/16-1,m,d+.43,.118,g+.43);for(let y of[-1,1])o.block(v,x+d*.5+.066,p*.5-1,m+y*(g*.5-.28),.13,p,.25);o.block(3164235,x,.12,m,d+.85,2.24,g+.86),o.block(v,x,1.26,m,d+1.24,.19,g+1.05);for(let y=-2;y<=2;y++)o.block(v,x+d/2+.51,.25,m+y*g*.222,.18,2.1,.18);f%2&&c.push([-29.88,-.62,m+1.77,3.8+.51*Oe(f),.84,f])}for(let u=-7;u<8;u++){let f=4+t()**1.6*32;s.block(7508364,u*7.1,f*.5-.98,-86,6.3,f,6.47)}for(let[u,f]of a.entries()){let d=new gn(new An,n[u],f.length);f.forEach(([g,x,m,p,v,y],_)=>d.setMatrixAt(_,new $e().makeScale(p,v,y).setPosition(g,x,m))),r.add(d)}o.finish(),ps(r,c),s.block(11244141,-29,-.83,-12,.77,.45,153);for(let u=-18;u<=12;u++)s.cylinder(7886143,-28.14,-.44,4*u,.113,1.37,.14),s.cylinder(16772052,-28.14,.31,4*u,.129,.14,.129);s.finish();let l=rt(i,new Et(89,195),new Gt({uniforms:{clock:e,shift:{value:0}},vertexShader:"varying vec2 p; void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p; uniform float clock,shift;
   void main(){
     vec2 v=p+vec2(0.,shift);
     float swell=sin(dot(v,vec2(.72,.42))+clock*.69)+.51*sin(dot(v,vec2(-1.21,.17))-clock*.84);
     float wake=sin(v.x*6.1+v.y*1.48+clock*1.66+swell)+.41*sin(13.*v.x-2.4*v.y-clock*1.24+swell);
     float flutter=sin(v.x*27.14+3.4*v.y+.57*clock+3.*wake);
     float ripple=.19*swell+.38*wake+.17*flutter;
     float band=smoothstep(.23,.94,sin(v.y*.592+swell*.44+ripple)*.7+.39);
     vec3 water=mix(vec3(.015,.103,.133),vec3(.149,.352,.38),clamp(.6+ripple*.66-.35*band,0.,1.));
     vec3 reflected=mix(vec3(.16,.24,.253),vec3(.88,.724,.543),smoothstep(.06,.87,ripple+.27*swell));
     float glint=smoothstep(.63,.94,ripple)*(.68+.32*sin(v.y*6.));
     gl_FragColor=vec4(mix(water,reflected,.29)+vec3(1.,.82,.56)*glint,1.);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
   }`}),-56,-1.004,-19);l.rotation.x=-Ce*.5;let h=[Jd(i,0),Jd(i,1)];return u=>{let f=e.value;r.position.z=(u*.31+42)%84-42,l.material.uniforms.shift.value=u,h.forEach((d,g)=>{d.position.set(-18.1-g*5.8,-1.004+.047*ce(f*1.37+g),(u*.63+32*g+35)%64-46),d.rotation.set(.018*Oe(1.83*f+g),g?Ce-.19:.16,.022*ce(f*1.47))})}}var Oo=new U;function Yn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Oo.copy(e),Oo[n]=0,Oo.normalize();let l=.5*o/(o+a),h=1-Oo.angleTo(i)/c;return Math.sign(Oo[t])===1?h*l:a/(o+a)+l+l*(1-h)}var Br=class extends An{constructor(e=1,t=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new U,c=new U,l=new U(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,d=h.length/6,g=new U,x=.5/s;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(a.fromArray(h,m),c.copy(a),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),h[m+0]=l.x*Math.sign(a.x)+c.x*r,h[m+1]=l.y*Math.sign(a.y)+c.y*r,h[m+2]=l.z*Math.sign(a.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/d)){case 0:g.set(1,0,0),f[p+0]=Yn(g,c,"z","y",r,n),f[p+1]=1-Yn(g,c,"y","z",r,t);break;case 1:g.set(-1,0,0),f[p+0]=1-Yn(g,c,"z","y",r,n),f[p+1]=1-Yn(g,c,"y","z",r,t);break;case 2:g.set(0,1,0),f[p+0]=1-Yn(g,c,"x","z",r,e),f[p+1]=Yn(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),f[p+0]=1-Yn(g,c,"x","z",r,e),f[p+1]=1-Yn(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),f[p+0]=1-Yn(g,c,"x","y",r,e),f[p+1]=1-Yn(g,c,"y","x",r,t);break;case 5:g.set(0,0,-1),f[p+0]=Yn(g,c,"x","y",r,e),f[p+1]=1-Yn(g,c,"y","x",r,t);break}}};var zr=.266,Zx={width:1.475,rear:.865,nose:-2.53,height:1.745,wheelbase:1.9};function g0(i,e,t,n,s,r,o=0,a="#163c32",c=null){let l=document.createElement("canvas");l.width=768,l.height=144;let h=l.getContext("2d");c&&(h.fillStyle=c,h.fillRect(0,0,768,144)),h.font=e==="Source Coco"?"italic 135px Georgia":"bold italic 120px Arial",h.textAlign="center",h.fillStyle=a,h.fillText(e,384,117,735);let u=new En(l);u.colorSpace=gt,u.anisotropy=4;let f=rt(i,new Et(t,t*144/768),new ht({map:u,transparent:!0,depthWrite:!1,roughness:.56}),n,s,r);f.rotation.y=o}function Qd(i,e){let{metal:t,wood:n,steel:s}=e,r=Qe(i),o=Qe(r,0,-Pn,0),a=Gl(15855330,.96,.268),c=Gl(1393208,.94,.25),l=It(1515295,.69),h=new Wt({color:3560279,roughness:.095,metalness:.51,clearcoat:1,clearcoatRoughness:.053,envMapIntensity:1.4}),u=It(10924719,.35,.82),f=It(12525844,.31),d=It(16746546,.31),g=It(16772546,.18,.25),x=new Map;function m(T,A,S=0,b=0,P=0,F=0,L=0,N=0){if(A.index&&(A=A.toNonIndexed()),A.applyMatrix4(new $e().makeRotationFromEuler(new Ft(F,L,N))),A.translate(S,b,P),T===n){let{position:V,uv:z}=A.attributes;for(let W=0;W<V.count;W++)z.setXY(W,V.getX(W)/.81+.36,V.getZ(W)/1.27+V.getY(W)*.81)}x.has(T)||x.set(T,[]),x.get(T).push(A)}function p(T,A,S,b,P,F,L,N=0,...V){m(T,N?new Br(P,F,L,1,N):new An(P,F,L),A,S,b,...V)}function v(T,A,S,b){let P=me(...S).sub(me(...A)),F=me(...A).addScaledVector(P,.5),L=new $t(b,b,P.length(),10);L.applyQuaternion(new at().setFromUnitVectors(me(0,1,0),P.normalize())),m(T,L,F.x,F.y,F.z)}let y=Pn+di;p(c,0,y-.069,-.111,1.412,.054,1.888,.008),p(n,0,y-.021,-.111,.746,.042,1.886,.004);for(let T of[-1,1]){p(n,T*.572,y-.021,-.111,.216,.042,1.886,.004),p(t,T*.4185,y-.022,-.111,.086,.04,1.886,.004);for(let A=0;A<11;A++)p(l,T*.4185,y-.0014,-.94+A*.166,.022,.001,.068);p(c,T*.425,.443,-.822,.105,.211,2.975,.012),p(a,T*.708,y+.117,-.111,.05,.306,1.887,.008);for(let A of[y+.003,y+.209,y+.269])p(a,T*.729,A,-.111,.017,.026,1.88,.005);p(c,T*.708,y+.278,-.111,.059,.022,1.895,.005);for(let A of[-.965,-.46,.17,.733])p(u,T*.728,.585,A,.016,.064,.082,.003),v(s,[T*.735,.614,A-.054],[T*.735,.614,A+.054],.011),v(t,[T*.733,.862,A],[T*.743,.903,A],.006);g0(o,"Source Coco",.68,T*.735,.774,-.122,T*Ce/2),v(l,[-.625,zr,T===1?.228:-1.672],[.625,zr,T===1?.228:-1.672],.052),p(l,T*.61,.264,.541,.208,.308,.016,.007),p(s,T*.61,.386,.564,.194,.044,.025)}p(a,0,.775,.849,1.455,.296,.032,.008),p(c,0,.93,.849,1.457,.021,.033,.005),p(a,0,.475,.78,1.426,.19,.107,.014),p(u,0,.634,.852,1.391,.017,.02);for(let T of[-1,1]){p(l,T*.511,.471,.838,.329,.119,.019,.009);for(let A=-1;A<=1;A++)p([g,f,d][A+1],T*(.511+.101*A),.471,.85,.093,.091,.019,.009);p(s,T*.572,.88,.872,.161,.032,.019,.004);for(let A of[.19,.56])v(u,[T*A-.045,.61,.844],[T*A+.045,.61,.844],.014)}g0(o,"H ACTY",.325,.416,.746,.866),p(It(16762181),0,.461,.847,.31,.143,.016,.008),g0(o,"SC \u2022 064",.261,0,.463,.857),p(a,0,.97,-1.808,1.454,.325,1.411,.049),p(a,0,.611,-2.268,1.463,.434,.483,.041),p(a,0,.612,-1.233,1.45,.427,.24,.026),p(a,0,.369,-2.28,1.474,.117,.5,.03),p(l,0,.542,-2.511,.709,.241,.016,.01);for(let T=0;T<3;T++)p(a,0,.459+.079*T,-2.521,.722,.015,.012);for(let T of[-.173,0,.173])p(u,T,.541,-2.521,.009,.23,.014);p(a,0,.765,-2.502,.835,.148,.025,.019),p(s,0,.816,-2.514,.107,.096,.015,.012),g0(o,"H",.372,0,.816,-2.524,Ce),p(c,0,1.684,-1.722,1.475,.122,1.225,.058),p(h,0,1.355,-2.404,1.343,.631,.029,.014,.34),p(a,0,1.356,-1.14,1.416,.597,.057,.027),p(l,0,1.367,-1.108,1.159,.476,.026,.013),p(h,0,1.367,-1.092,1.108,.433,.014,.007);for(let T of[1.107,1.685])v(a,[-.67,T,-1.06],[.67,T,-1.06],.021);for(let T of[-1,1]){let A=new Is;A.moveTo(-.579,.385),A.lineTo(-.579,.847),A.lineTo(.579,.847),A.lineTo(.579,.385);for(let S=0;S<=24;S++){let b=.319+S*(Ce-.638)/24;A.lineTo(.371*Oe(b),.264+.371*ce(b))}A.closePath(),m(a,new Rr(A,{depth:.021,bevelEnabled:!1}),T*.71-.0105,0,-1.672,0,Ce/2);for(let S=0;S<12;S++){let b=P=>[T*.721,.264+.387*ce(.319+P*(Ce-.638)/12),-1.672-.387*Oe(.319+P*(Ce-.638)/12)];v(a,b(S),b(S+1),.014)}p(l,T*.547,.846,-2.504,.33,.199,.021,.01),p(g,T*.514,.848,-2.518,.242,.165,.024,.012),p(d,T*.674,.848,-2.519,.061,.165,.022,.01),p(l,T*.693,1.38,-1.731,.031,.562,1.095,.015),p(h,T*.711,1.381,-1.736,.012,.506,1.032,.006),p(u,T*.731,1.638,-1.739,.016,.013,1.166,.004),p(l,T*.725,1.122,-1.733,.014,.024,1.118,.004),p(l,T*.721,1.377,-2.033,.012,.524,.022,.004),p(u,T*.73,1.377,-2.033,.004,.517,.007,.002),p(l,T*.729,.946,-2.229,.004,.332,.007);for(let S=0;S<8;S++)p(u,T*(.411+S*.029),.848,-2.532,.003,.134,.005);p(a,T*.691,1.371,-1.181,.072,.581,.123,.023),p(a,T*.683,1.35,-2.39,.083,.63,.117,.03,.34),p(a,T*.67,1.379,-1.06,.041,.611,.041,.016),p(a,T*.223,1.398,-1.06,.029,.563,.029,.011),p(l,T*.727,1.003,-1.254,.026,.141,.056,.013),p(l,T*.73,.998,-1.166,.007,.364,.009),p(c,T*.728,.915,-1.731,.008,.022,1.118),v(l,[T*.707,1.114,-2.231],[T*.817,1.227,-2.227],.016),p(l,T*.821,1.297,-2.225,.135,.176,.079,.032),p(u,T*.821,1.297,-2.181,.115,.159,.011,.005),v(l,[T*.31-.238,1.098,-2.516],[T*.31+.219,1.125,-2.505],.009)}for(let[T,A]of x){let S=rt(o,Fo(A),T);S.castShadow=S.receiveShadow=!0,A.forEach(b=>b.dispose())}let _=e.shadow(i,1.14,-Pn+.006);_.scale.set(1.02,2.49,1),_.position.z=-.826;let C=[],E=It(1645855,.9);for(let T of[-1,1])for(let A of[.228,.228-Zx.wheelbase]){let S=Qe(o,T*.632,zr,A),b=Qe(S),P=e.shadow(i,.263,-Pn+.009);P.scale.set(.49,1.32,1),P.position.set(T*.632,-Pn+.009,A);let F=(L,N,V,z,W=0,G=0)=>{rt(b,new $t(L,L,N,32),z,V*T,W,G).rotation.z=Ce/2};F(zr,.144,0,E);for(let L=0;L<5;L++){let N=rt(b,new li(.258,.008,6,48),E,(L-2)*.027,0,0);N.rotation.y=Ce/2}F(.164,.019,.075,u),F(.072,.024,.092,s);for(let L=0;L<10;L++)F(.018,.006,.085,l,.121*ce(L*Ce/5),.121*Oe(L*Ce/5));for(let L=0;L<4;L++)F(.011,.014,.108,u,.052*ce(L*Ce/2),.052*Oe(L*Ce/2));C.push({swivel:S,hub:b,front:A<0})}return C}function bh(i,e,t,n){let s=Qe(i,e,-.89,t),r=qt(s);r.block(n,0,.35,0,1.67,.48,3.9),r.block(2441286,0,.81,-.21,1.48,.55,2.25),r.block(n,0,1.1,-.21,1.51,.084,2.26);for(let o of[-1,1]){r.shine(16740953,o*.57,.42,1.96,.42,.12,.036),r.shine(16772012,o*.57,.42,-1.96,.42,.12,.036);for(let a of[-1,1])r.cylinder(1384227,o*.769,.275,a*1.16,.27,.19,.27,0,0,Ce/2)}return r.finish(),s}function ep(i,e){let{box:t,metal:n,wood:s,rod:r,steel:o}=e,{cold:a,fruitGroup:c,chill:l,pack:h}=i.carrier,u=i.roots.drive.root,f=i.truck=Qe(u),d=i.roots.orchard.root,g=Qe(u,44,bn.ground+.9,Or);g.rotation.y=-Ce/2;let x=Qe(g),m=qt(d),p=[],v=[],y=[],_=new ke(10056010),C=new ke(6052177);for(let w=0;w<=138;w++){let M=fh(w*.235),D=ue(w,37,122);for(let X of[-1,1]){let ie=X*(1.61+1.6*D);p.push(M.x+ie*Oe(M.yaw),bn.ground+.0015,M.z-ie*ce(M.yaw)),v.push(..._.clone().lerp(C,ue(w,65,105)).multiplyScalar(1+.019*ce(w*57+X)).toArray()),w>24&&m.block(w<89?13084795:16309669,M.x+ie*Oe(M.yaw),bn.ground+.003,M.z-ie*ce(M.yaw),.074,.01,.43,M.yaw)}}for(let w=0;w<276;w+=2)y.push(w,w+1,w+2,w+1,w+3,w+2);let E=new ct;E.setAttribute("position",new Xe(p,3)),E.setAttribute("color",new Xe(v,3));let T=[];for(let w=0;w<p.length;w+=3)T.push(p[w]/2.45+.5,-p[w+2]/2.94+.5);E.setAttribute("uv",new Xe(T,2));let A=i.props.terrain.soil.clone();A.repeat.set(1,1),A.needsUpdate=!0,E.setIndex(y),E.computeVertexNormals(),rt(d,E,new Cn({map:A,color:new ke(2,2,2),vertexColors:!0,side:vt})).receiveShadow=!0;for(let w of[-1,1])for(let M=0;M<11;M++){let D=6.2+M*2.18,X=Or+w*3.61;m.block(8741441,D,.14,X,.11,1.06,.11);for(let ie of[.05,.45])m.block(10648916,D+1.09,ie,X,2.19,.092,.06)}m.finish();let S=Ct(8113),b=qt(x),P=[],F=66;b.block(5132620,0,-.975,-54,22,.15,150);for(let w=-2;w<23;w++){let M=-w*6;b.block(16772285,1.82,-.895,M,.093,.011,3.3),b.block(16304262,-1.8,-.891,M,.095,.016,6.04);for(let D of[-1,1]){let X=(w+11)%11,ie=6+21*(.5+.5*ce(X*641.1+D*3)),ee=[11761749,16177324,12234160,12175810,13214320][(X+1+D)%5];if(b.block(13874832,D*(D<0?10.7:7.3),-.84,M,4.2,.29,5.998),D<0){b.block(5662567,-8.57,-.56,M,.32,.35,5.999),b.block(12306106,-8.57,-.034,M,.064,.091,5.999);for(let Z=-2;Z<2;Z++)b.block(6647651,-8.57,-.26,M+Z*1.2,.042,.56,.059);X%2===0&&(b.cylinder(4281170,-9.43,1.44,M,.05,4.29,.05),b.shine(16772553,-9.43,3.61,M,.19,.32,.19)),X%3!==1&&P.push([-9.41,-.7,M,3.33+1.15*Oe(X*3.71),1.12,X]);continue}b.block(ee,D*12,ie/2-.71,M,6.2,ie,5.98),b.block(3367011,D*8.84,ie/2-.7,M,.18,ie*.89,5.18);for(let Z=1;Z<ie/2;Z++){for(let he of[-1,0,1])b.block(1786955,D*8.71,2*Z-.008,M+1.76*he,.086,1.37,1.63),b.block(7574680,D*8.64,2*Z-.14,M+1.76*he,.06,1.02,.68);b.block(3494229,D*8.29,2*Z-.282,M,.057,.67,5.64),b.block(15456442,D*8.29,2*Z+.066,M,.061,.044,5.77),b.block(15586478,D*8.77,2*Z-.7,M,.87,.18,5.96),b.block(6371618,D*8.85,2*Z-.96,M,.43,.08,5.4)}b.block(14066792,D*8.39,2.1,M,1.3,.17,5.99),b.block(7813666,D*8.66,.65,M+.37,.81,2.76,.28);for(let Z=-2;Z<=2;Z++)b.block(1588547,D*8.51,1,M+Z*1.05,.06,2.28,.97),b.block(15387555,D*8.46,1,M+.52+Z*1.05,.09,2.31,.078),Z%2===0&&b.shine(16767647,D*8.419,1.79,M+Z*1.05,.03,.026,.63);b.block(5599543,D*6.52,-.25,M,1.1,.92,5.8);for(let Z=0;Z<6;Z++)b.ball(4350779,D*6.62,.16,M+Z-2.5,.64,.45,.7);P.push([D*5.97,-.69,M,4.4+1.54*ce(X*8+D),1.29,X+D]),X%2===0&&(b.cylinder(3355945,D*5.39,1.33,M+2,.052,4.15,.052),b.shine(16768416,D*5.39,3.55,M+2,.26,.41,.26))}}b.finish(),Hl(x,i.props.terrain),ps(x,P);let L=Qe(g),N=$d(L,i.weather.clock),V=[bh(g,2.7,-27,13158067),bh(g,3.5,-8,7680036),bh(g,3.65,-36,15647895)],z=Qd(f,e),W=-.03,G=i.tail=Ld(i,e);i.parkTruck=(w,M,D,X)=>{i.configureCargo(i.lot),f.parent!==w&&w.add(f),f.position.set(M,D,X),f.rotation.set(0,0,0),a.parent!==G&&G.add(a),a.position.set(0,0,0)};let te=[];i.unloadTruck=()=>{for(let{member:w,node:M,id:D}of te)d.add(w.pivot),D<3?M.children[0].visible=!0:M.removeFromParent();te=[],i.loadReady=!1};function le(){te.length||(i.loadReady||i.orchard(h0(i.lot??{extra:0})+fs),f.updateWorldMatrix(!0,!0),G.add(c),c.position.set(0,0,0),te=i.loadManifest.map(({id:w,member:M})=>{let D=w<3?i.crop[w]:Qe(G);return D.position.copy(G.worldToLocal(M.pivot.getWorldPosition(me()))),D.quaternion.copy(M.pivot.quaternion),w<3&&(D.visible=!0,D.children[0].visible=!1),D.add(M.pivot),M.pivot.position.set(0,0,0),M.pivot.quaternion.identity(),{id:w,node:D,member:M,rest:D.position.clone(),rotation:D.quaternion.clone()}}),i.rideCargo=te)}function Me(w=-1){le(),c.parent!==G&&G.add(c),c.position.set(0,0,0);let M=te.length,D=h.sample(Lo(i.lot),M,w),X=h.sample(Lo(i.lot),M);i.packIce(D),i.packLid(w>=0?0:1,w>=0),l(2);for(let{node:ie,id:ee}of te){let Z=Po(ee,M);w>=0&&Z>=3?h.fruit(ie,Z-3,D):h.fruit(ie,Z,X),ie.visible=!0}for(let{member:ie}of te){let ee=ie.surface.material.uniforms.nearFruit.value;for(let he of ee)he.w=0;let Z=0;for(let he of te)if(he.member!==ie&&Z<ee.length){let ge=he.node.getWorldPosition(me());ee[Z++].set(ge.x,ge.y,ge.z,.062*he.member.size)}}}let J=()=>i.carrier.nuts.map(w=>w.getWorldPosition(me()));function se(w,M=0){le();let D=dh(w,M),X=w+M,ie=i.weather.clock.value,ee=ue(w,1.2,6.7),Z=ue(M,.24,mi),he=ue(M,3.7,mi);d.visible=D.x<109,u.visible=!0;let ge=Math.max(0,D.x-44);x.position.z=-F*Math.floor(ge/F),L.position.z=-ge,N(ge),V.forEach((k,Se)=>k.position.z=-ge+(Se===0?-59+X*12%75:-13-Se*12+5*ce(.51*X+Se))),i.parkTruck(u,D.x,bn.ground+Pn,D.z),f.rotation.y=D.yaw;for(let{hub:k,swivel:Se,front:$}of z)k.rotation.x=-D.distance/zr,Se.rotation.y=$?-.56*ce(Ce*ue(D.distance,.26,8.1)):0;let Ie=ue(w,.03,.88)*(1-he);Me();let re=ue(w,.24,2.37)-ue(w,4.02,6.79),ve=ue(M,2.62,mi),Ae=D.yaw+Rt(i.loadYaw??.665,1.073,ee)+(.18+.69*ce(Ce*ue(w,1.8,4.65)))*re+ee*(1-Z)*(.041*ce(ie*.77)+.047*ce(X*.43))-3.35*ue(M,mi-3.4,mi+1.36),Fe=Rt(.75,.264,ee)+.33*ve-.31*re*(1-ee);i.cam.fov=36+13*ee*(1-ve)+(41-10*ee)*re,i.cam.updateProjectionMatrix();let Ye=[G.getWorldPosition(me()).add(me(0,.151,0))],Ge=me(-ce(D.yaw),0,-Oe(D.yaw));for(let k of Ye)k.addScaledVector(Ge,(G.position.z+.87)*re);let tt=Ie*(.0026*ce(X*17)+.0012*ce(X*37));Uo(i,Ye,Ae,Fe,.824-.082*ee+3.94*re+.14*ve,tt),i.cam.rotateZ(Ie*(.0077*ce(X*2.57)+.031*re+.015*ce(.76*ie))),i.aperture=Rt(.006,.0031,ee)+.0025*ve,i.scene.fog.density=Rt(.018,.0071,ee)+.0199*ve}i.drive=w=>se(w);let H=i.roots.arrival.root,j=qt(H);j.block(12101779,0,-.238,-1,24,.42,8.3);for(let w=-12;w<=12;w++)j.block(7693911,w,-.025,-1,.009,.012,8.3),w>=-5&&w<=3&&j.block(7693911,0,-.025,w,24,.012,.009);let K=new Wt({color:5866378,roughness:.143,metalness:.51,clearcoat:1,envMapIntensity:1.42}),q=It(13802343,.27,.52),pe=It(15655118);pe.map=i.props.terrain.concrete_floor_02,pe.bumpMap=pe.map,pe.bumpScale=.0025;let Ee=[14793610,9549238,13005136,12361860,5718330],Te=Qe(H,0,0,-4.4);for(let w of[-1,1]){t(Te,9,12,4,.019,pe,w*6.4,5.95,-1.81),t(Te,1.94,3.94,.12,.012,K,w*.98,1.97,0),r(Te,[.13*w,1,.151],[.13*w,2.05,.151],.02,q);for(let M=0;M<6;M++)t(Te,.028,3.85,.045,.004,q,w*(.02+.38*M),1.91,.083);for(let M=0;M<3;M++){let D=w*(2.16+M*2.5);j.cylinder(10778441,D,2,-3.31,.278,4,.278),j.cylinder(16305801,D,.19,-3.31,.34,.4,.34);for(let X=0;X<16;X++){let ie=2*Ce*X/16;j.cylinder(15581575,D+.282*Oe(ie),2,-3.31+.282*ce(ie),.021,4,.021)}j.shine(16768929,D+.43*w,1.8,-4.13,.089,1.3,.072)}for(let M=0;M<6;M++)j.block(4612198,w*4.89,4.9+M*1.63,-4.14,5.7,1.33,.112);for(let M=0;M<9;M++)j.block(15913638,w*(2.3+.74*M),7.62,-4.08,.069,7.3,.158);for(let[M,D]of[[1.48,-3.08],[3,-2.6],[4.1,-2.34]]){j.cylinder(12288336,M*w,.33,D,.311,.7,.311);for(let X=0;X<28;X++){let ie=2.4*X;j.ball(X%3?3229479:6979635,M*w+.201*Oe(ie),.91+S()*.28,D+.201*ce(ie),.114,.37+S()*.36,.053,ie,0,-.77*S())}}}t(Te,5.6,.32,2.8,.033,q,0,3.86,.77),t(Te,4.1,9,2,.03,pe,0,8.34,-.89),j.shine(16765834,0,3.684,-2.56,5.24,.022,.073);for(let w=0;w<9;w++)j.shine(16771776,w*.59-2.36,3.674,-3.52,.12,.036,.12);for(let w=0;w<5;w++)j.block(16307614,0,4.65+w*.35,-4.17,3.7,.037,.18);j.block(6905680,0,-.045,6.3,68,.058,6.6);for(let w of[3.14,9.52])j.block(14402721,0,.012,w,62,.104,.18);for(let w=-7;w<=7;w++){let M=3.6*w,D=12.4+.56*Oe(2.2*w);j.block(4609367,M,5.02,D,3.595,10.1,1.7);for(let X=0;X<4;X++)j.block(14862755,M,2.85*X+.11,D-.9,3.595,.22,1.14),j.block(11568480,M-1.63,2.85*X+1.47,D-.95,.19,2.82,.57),j.block(8558741,M,2.85*X+1.55,D-.89,3,2.56,.03),j.block(5464413,M,2.85*X+1.55,D-.94,.045,2.6,.06);j.block(11437665,M,.22,10.27,3.52,.5,1.18);for(let X=0;X<12;X++)j.ball(X%3?4940597:8623432,M+(X-5.5)*.29,.61+S()*.27,10.25+S()*.17,.4,.49,.45,0,0,S())}j.finish(),Hl(H,i.props.terrain);for(let w of[-1,1])for(let[M,D,X]of[[1.48,-3.08,.52],[3,-2.6,.54],[4.1,-2.34,.58],[2.16,-3.31,.74]])e.shadow(H,X,-.028).position.set(M*w,-.028,D);ps(H,[[-3.42,0,-2.61,4.37,1.1,1],[3.51,0,-2.64,5,1.1,2],[6.1,0,-2,6,1.5,1],[-7.2,0,-2.53,4.4,1.1,1],[-6.8,0,5.73,6.2,1.41,2],[2.38,0,2.7,4.3,1.21,2],[-12,0,9.9,6.4,1.44,1]]);let Be=qt(Te);for(let w of[-1,1]){for(let M=0;M<9;M++)Be.block(12024904,w*(1.98+M*.087),1.87,.19,.041,3.72,.12);for(let M=0;M<5;M++)Be.shine(16768674,w*(.4+.265*M),3.31-.13*M,.081,.045,.045,.01);Be.shine(16638901,w*1.907,1.81,.197,.028,3.53,.023),Be.block(12554581,w*.974,.148,.091,1.915,.211,.048),Be.block(8940874,w*.973,3.01,.103,1.896,.065,.08),Be.block(13149800,w*.972,3.65,.125,1.91,.072,.08)}Be.finish();let ne=It(12160864,.24,.72),O=It(2437678,.38,.38),R=new Wt({color:4286057,metalness:.55,roughness:.137,clearcoat:1,envMapIntensity:1.35});for(let w of[-1,1]){let M=Qe(Te,w*10.91,0,.18);M.rotation.y=w*Ce/2;for(let D of[M,Qe(Te,w*6.43,0,.208)]){let X=D===M?3.95:8.81,ie=D===M?2:0,ee=D===M?5:11;t(D,X,.32,.09,.009,O,ie,.158,.068),t(D,X,2.92,.066,.009,R,ie,1.8,.059);for(let Z=0;Z<=ee;Z++){let he=ie+X*(Z/ee-.5);t(D,.054,3.28,.166,.009,ne,he,1.64,.119),t(D,.012,3.22,.009,.001,O,he,1.64,.205)}for(let Z of[.32,2.65,3.25])t(D,X,.048,.028,.005,ne,ie,Z,.122);t(D,X,.179,.53,.023,O,ie,3.383,.276),t(D,X,.025,.018,.004,ne,ie,3.36,.549)}}let fe=Array.from({length:5},()=>Qe(Te));rt(fe[0],new li(1.96,.13,10,54,Ce),pe,0,1.79,.18);for(let w=0;w<11;w++)t(fe[1],5.4,.053,.07,.004,o,0,4.19+.22*w,.29);for(let w=0;w<12;w++)t(fe[2],.33,.33,.28,.004,It([11877668,16032582,3493957][w%3]),.39*(w-5.5),4.65+.41*ce(w),.39).rotation.z=Ce/4;for(let w=0;w<4;w++)t(fe[3],4.8-w*.79,.27,.24,.01,q,0,4.23+w*.42,.44);for(let w=-9;w<10;w++)t(fe[4],.061,6.08,.22,.005,q,w*.23,7.03,.34);i.dressCurb=()=>{pe.color.set(Ee[i.zone]),K.color.set([3758165,4354435,8601385,4610902,1848369][i.zone]),fe.forEach((w,M)=>w.visible=M===i.zone)};let Q=.88,xe=-.963,_e=W+Pn,Ne=()=>{G.rotation.z=0,G.position.y=0};i.arrival=w=>{let M=i.approachAt??Fd,D=dh(M,mi);H.position.set(D.x-Q-.48,bn.ground-W,D.z-xe),se(M,w)};let we=[0,1,2].map(()=>e.shadow(i.roots.unfold.root,.119,In+65e-5));i.setTable=(w,M=0,D=0)=>{le(),Ne(),i.parkTruck(H,Q+.48,_e,xe),f.rotation.y=-Ce/2,Me(w-3.02),i.packLid(1-(w-.74)/1.67,!0),i.roots.unfold.root.add(c),c.position.y=M+D;for(let[k,Se]of m0.entries()){let $=i.carrier.nuts[Se];$.position.applyQuaternion(f.quaternion).add(G.position.clone().applyQuaternion(f.quaternion)).add(f.position),$.quaternion.premultiply(f.quaternion);let de=kd($,k,w-3.02,i.art.fruit),Pe=we[k];Pe.position.x=$.position.x+.018,Pe.position.z=$.position.z+.009,Pe.visible=de>0,Pe.position.y=In+65e-5+M,Pe.material.opacity=de*(1-.95*ue(D,0,.124))}let X=ue(w,3.06,6.47),ie=ue(w,-Ln,-Ln+.78)*(1-ue(w,.89,2.89)),ee=G.getWorldPosition(me()).add(me(0,.151,0)),Z=ue(w,-Ln+.42,-Ln+1.42),he=me(1.82*(1-Z),.824+.605*ue(w,-Ln,-Ln+.52)-1.259*ue(w,-Ln+1.33,0)+.68*ue(w,.45,1.27),xe*(1-Z)),ge=J().map(k=>k.lerp(ee,1-ue(w,2,3.21)).lerp(he,ie)),Ie=1.073-Ce/2-3.35*ue(3.4,0,4.76),re=ue(w,-Ln,-.99),ve=Rt(Ie,-1.02,re)+.93*X,Ae=Uo(i,ge,ve,.594+.43*re-.55*X+.115*ce(X*Ce),.882+.52*ie-.279*X),Fe=ue(w,7.2,9.43),Le=me(.008,In+.176,.055),Ye=Math.max(0,w-9.43);Le.x+=.004*ce(.81*Ye),Le.y+=.002*ce(1.13*Ye),Le.y+=M+D*.39;let Ge=.21-.066*i.turn.lift,tt=(1.82+.109*i.turn.lift)*Math.max(1,.54/i.cam.aspect);i.cam.position.lerp(Le.clone().add(me(0,ce(Ge)*tt,Oe(Ge)*tt)),Fe),Ae.lerp(Le,Fe),i.cam.lookAt(Ae),i.distance=i.cam.position.distanceTo(Ae)},i.park=()=>{i.mode==="unfold"&&le(),Ne(),i.parkTruck(H,Q+.48,_e,xe),f.rotation.y=-Ce/2,i.packLid(1)}}var kr=2*Ce/3;function Kx(){let i,e,t,n,s;function r(c=0){t=c,i=c===2?kr:-c*kr,s=e=0,n=null}r();function o(c){if(t===c)return;t=c;let l=-c*kr-i,h=Math.atan2(ce(l),Oe(l));if(Math.abs(h)<1e-7&&!e)return r(c);let u=.64*(1-e),f=Math.abs(h)<1e-7?0:1.68*Math.sqrt(Math.abs(h)/kr);n={start:i,arc:h,from:e,up:u,sweep:f,end:u+f+.61},s=0}function a(c){if(!n)return;s+=c;let{start:l,arc:h,from:u,up:f,sweep:d,end:g}=n;if(s>=g)return r(t);let x=d?ue(s,f,f+d):1;i=l+h*x,e=(f?u+(1-u)*ue(s,0,f):1)*(1-ue(s,f+d,g))}return{choose:o,advance:a,reset:r,get angle(){return i},get lift(){return e},get busy(){return!!n},get place(){return t}}}function jx(i,{box:e,rod:t,tor:n,mat:s,steel:r}){let o=Qe(i),a=qt(i),c=qt(o),l=2437422,h=11570007,u=s(1515294,.06,.55),f=s(13081175,.64,.34);a.block(2175278,0,1.76,-2.77,9.6,3.6,.1),a.block(3225143,0,-.035,-2.04,6,.025,2.2);for(let d=-10;d<=10;d++){let g=.425*d;a.block(4412752,g,1.44,-2.71,.412,2.82,.023),a.block(2503474,g,1.09,-2.68,.42,.011,.025),d%4===0&&a.shine(16768941,g+.201,1.4,-2.68,.016,2.8,.031)}for(let d of[-1,1]){for(let g=0;g<14;g++)a.block(g%3?8610375:9923398,d*(1.04+g*.058),1.51,-2.57,.037,3.02,.22);for(let g of[-1.49,-2.25]){let x=d*.541;c.block(l,x,1.085,g,.065,2.21,.065);for(let m=0;m<26;m++)c.cylinder(726549,x,.26+m*.069,g+.033,.009,.004,.009,0,Ce/2);c.block(h,x,2.11,g,.069,.025,.069)}c.block(l,d*.541,2.16,-1.87,.064,.07,.84),c.block(l,d*.541,.022,-1.78,.081,.085,1.28),c.block(l,d*.541,1.045,-1.406,.056,.032,.17);for(let g=0;g<2;g++){let x=d*(.69+g*.077);t(o,[x-.036,1.08,-1.39],[x+.036,1.08,-1.39],.222,u),t(o,[x-.038,1.08,-1.39],[x+.038,1.08,-1.39],.054,f);for(let m of[.16,.208])n(o,m,.004,f,x-d*.037,1.08,-1.39).rotation.y=Ce/2}for(let g of[.53,.85]){a.block(l,d*2.22,g,-1.91,2.21,.065,.41);for(let x=0;x<7;x++){let m=d*(1.34+x*.3);a.cylinder(12102816,m,g+.11,-1.91,.019,.34,.019,0,Ce/2);for(let p of[-1.78,-2.04])a.cylinder(1449242,m,g+.11,p,.095,.096,.095,0,Ce/2)}}for(let g of[1.32,3.17])a.block(l,d*g,.41,-1.91,.082,.86,.13)}c.block(l,0,2.16,-1.49,1.08,.061,.061),c.shine(16772546,0,2.12,-1.49,1.04,.01,.038),t(o,[-1.07,1.08,-1.39],[1.07,1.08,-1.39],.017,r);for(let d of[-1,1]){t(o,[d*.641,1.08,-1.39],[d*1.07,1.08,-1.39],.025,r);for(let g of[.17,.41,.825])c.cylinder(h,d*g,1.08,-1.39,.027,.016,.027,0,0,Ce/2)}e(o,.317,.767,.082,.035,u,.015,.772,-1.683).rotation.x=-.41,e(o,.331,.071,.372,.031,u,.015,.417,-1.303),c.block(l,.015,.17,-1.5,.083,.385,.09),c.block(l,.015,.023,-1.5,.63,.09,.1),t(o,[.015,.12,-1.52],[.015,.848,-1.794],.028,r),a.finish(),c.finish(),o.rotation.y=-.61,o.position.set(.45+1.58*ce(o.rotation.y),0,-1.44+1.58*Oe(o.rotation.y))}function Jx(i,{box:e,rod:t,tor:n,mat:s}){let r=qt(i),o=12028510;r.block(14663059,0,1.74,-2.77,9.6,3.55,.1);for(let d=-28;d<=28;d++)r.block(d%3?13145698:o,.13*d,-.034,-2,.128,.026,2.42);for(let d of[-1,1]){for(let g=0;g<24;g++)r.block(g%2?11696715:13013592,d*(1.07+g*.061),1.48,-2.676,.038,3,.09);r.shine(16768671,d*1.025,1.48,-2.66,.019,3,.025)}let a=s(12289874,.58,.34),c=s(5472631,0,.8),l=s(12749139,0,.81),h=new Ht({color:16770996});n(i,.825,.018,h,0,1.41,-2.677),n(i,.793,.021,a,0,1.41,-2.662),rt(i,new Za(.788,96),s(11848382,.47,.22),0,1.41,-2.66);for(let d of[-1,1]){let g=d*.901,x=d>0?1.66:1.96;r.cylinder(5520679,g,(3.6+x)/2,-1.85,.006,3.6-x,.006),r.cylinder(10844231,g,x+.118,-1.85,.044,.054,.044),rt(i,new Rn(.124,24,16),h,g,x,-1.85)}let u=[c,s(13809554),s(9021848)];for(let d of[.02,.295,.57,.845,1.12])r.block(o,.493,d,-2.012,.697,.033,.694);for(let d of[.16,.826])r.block(9462078,d,.57,-2.012,.032,1.14,.694);for(let d=0;d<12;d++){let g=.284+d%3*.209,x=.133+Math.floor(d/3)*.275;t(i,[g,x,-2.311],[g,x,-1.635],.096,u[(d+Math.floor(d/3))%3]);for(let m of[.018,.043,.066,.089])n(i,m,.003,l,g,x,-1.632);r.cylinder(4799282,g,x,-1.632,.018,.004,.018,0,Ce/2)}for(let d=0;d<2;d++)e(i,.24,.082,.146,.012,l,.465,1.178+d*.083,-1.795).rotation.y=.14-d*.25;for(let d=-2;d<3;d++)e(i,.61,.006,1.76,.003,c,-.24+d*1.24,-.018,-1.643),t(i,[-.544+d*1.24,.043,-.869],[.064+d*1.24,.043,-.869],.063,c);let f=Ct(159);t(i,[-.76,-.018,-1.92],[-.76,.475,-1.92],.16,s(12678984),.21);for(let d=0;d<23;d++){let g=f()*Ce*2,x=.25+f()*.84,m=-.76+.56*ce(g)*ce(x),p=-1.92+.56*Oe(g)*ce(x),v=1.49-.56*x+f()*.29;t(i,[-.76,.44,-1.92],[m,v,p],.006,c),r.ball(d%2?4350531:6587224,m,v,p,.095,.38,.035,g+.66,x)}r.finish()}function $x(i,e,t){let{mat:n,rod:s,box:r}=t,o=Qe(i,0,.049,-3.1);e?Jx(o,t):jx(o,t);let a=e?9726014:2108718,c=e?14796453:5595742,l=n(e?12353867:13873013,.78,.28),h=Qe(i,.365,0,-3.18),u=qt(h);u.block(c,0,1.17,-.049,.036,2.39,.12),u.block(a,0,2.4,-.05,6.88,.15,.16),u.block(c,0,2.72,-.16,10.65,.53,.4),u.block(a,0,2.45,.285,4.82,.073,.72),u.shine(16767636,0,2.405,.55,4.7,.009,.023),u.block(12102039,0,-.02,-1.37,7.2,.075,2.8),u.block(13483174,0,-.005,.091,2.06,.047,.143),u.block(4406833,0,-.023,.49,1.52,.012,.62);for(let y=-17;y<=17;y++)u.block(7101764,y*.042,-.016,.49,.005,.003,.606);for(let y=0;y<4;y++)u.block(y%2?13546892:13876116,-.365,-.034,1.058+y*.392,4.29,.032,.384);for(let y of[-1,1]){let _=y>0?5.13:5.86;u.block(c,y*(3.34+_)*.5,1.232,-.085,_-3.34,2.53,.21)}let f=new ht({color:e?6395285:5866646,transparent:!0,opacity:.61,metalness:.56,roughness:.09,depthWrite:!1,envMapIntensity:1.32}),d=rt(h,new Et(6.8,2.34),f,0,1.18,-.046);d.renderOrder=1;let g=Ct(e?1546:422);for(let y of[-1,1]){let _=y*.126;u.block(a,y*.447,.091,-.035,.884,.16,.092),u.block(a,y*.028,1.18,-.024,.044,2.34,.067);for(let E of[.891,1.84,2.69,3.32])u.block(a,y*E,1.18,-.033,.071,2.34,.13),u.block(12099187,y*E,1.18,.035,.013,2.34,.008);s(h,[_,.458,.062],[_,1.199,.062],.019,l);for(let E of[.542,1.115])s(h,[_,E,-.046],[_,E,.062],.012,l);for(let E of[.215,1.1,2.09])u.block(12427395,.84*y,E,.012,.096,.15,.03);u.block(c,y*2.65,1.19,.02,.811,2.46,.335);for(let E=-4;E<5;E++)u.block(a,y*2.65+E*.088,1.18,.196,.019,2.39,.023);let C=y*1.422;r(h,1.015,.496,.47,.021,n(c),C,.22,.344),u.block(4667941,C,.469,.344,.98,.009,.435);for(let E=0;E<29;E++)u.ball(E%3?6387511:3558441,C+g()*.87-.435,.54+g()*.132,.33+g()*.23-.118,.111,.16,.099,0,.13,E*.91);for(let E=0;E<25;E++){let T=C+.35*(g()-.5),A=.47+g()*.52,S=g()*Ce*2,b=.18+g()*.83;u.ball([3103030,7442503,5467700][E%3],T+ce(S)*b*.37,.49+A*.49,.371+Oe(S)*.132,.062,A*.59,.021,S+.72,b)}}u.finish();let x=document.createElement("canvas");x.width=1536,x.height=272;let m=x.getContext("2d");m.fillStyle=e?"#274b40":"#152722",m.fillRect(0,0,x.width,x.height),m.strokeStyle="#c8a678",m.lineWidth=5,m.strokeRect(16,16,1504,240),m.fillStyle="#fff3d3",m.textBaseline="middle",m.textAlign="center",m.font=e?"142px Georgia,serif":"bold 134px Arial,sans-serif",m.fillText(e?"Y O G A   S T U D I O":"G Y M",768,146);let p=new En(x);p.colorSpace=gt,p.anisotropy=4;let v=e?.607:.447;r(h,v+.009,v*.177+.009,.031,.003,l,-.492,.903,.029),rt(h,new Et(v,v*.177),new Ht({map:p}),-.492,.903,.045)}function tp(i,e){let t=i.roots.arrival.root,n=Qe(t);n.add(...t.children.filter(o=>o!==n));let s=[Qe(n),Qe(n)];s[0].rotation.y=kr,s[1].rotation.y=-kr,s.forEach((o,a)=>$x(o,a===1,e));let r=i.turn=Kx();i.placeScene=o=>{let a=o?r.angle:0;n.rotation.y=a,s.forEach(c=>c.visible=o&&Oe(a+c.rotation.y)>-.5+1e-6),o&&(i.truck.position.x+=6*ue(1-Oe(a),0,.22))},i.placeScene(!1)}var x0={factor:1.489489502041038,profile:[[0,1.4],[19,1.1],[27,0],[31,0],[34,.8],[36.5,2.4],[38.5,4.8],[39.9,7.7],[40.8,11],[41,15],[41,111],[40.8,116],[40.3,119],[39.3,122.5],[38,126],[36,130],[33.3,134],[31,137.5],[30,140],[29.8,143],[29.8,146],[30.7,146.7],[31.4,147.3],[31.5,148.3],[31,149.2],[30.1,149.5],[30.1,160.05],[29.9,161.75],[29,162.55],[27.8,162.45],[27.3,161.55],[27.3,142],[27.9,138],[30.4,134],[33.3,129],[35.6,125],[37.4,119],[38,113],[38,15],[37.6,11],[36.3,8.7],[34,6.7],[30,5.5],[25,5],[0,5.5]],wall:[[5.6,26],[7,33.8],[9,36.2],[11,37.35],[15,37.85],[113,37.85],[119,37.25],[125,35.45],[129,33.15],[134,30.2],[138,27.65],[138.5,27.56875]]};var Bi=x0.factor,np=x0.profile.map(([i,e])=>[i*Bi,e*Bi]),Oi=x0.wall.map(([i,e])=>[e*Bi,i*Bi]),ap=.16255*Bi,Vr=.0129*Bi,Mh=.041*Bi,{PI:ip,sin:sp,cos:rp}=Math;function op(i){let e=Oi.findIndex(o=>o[1]>=i);if(e<=0)return Oi[0][0];let[t,n]=Oi[e-1],[s,r]=Oi[e];return t+(i-n)*(s-t)/(r-n)}function cp(i){let e=Math.min(1,Math.max(0,i));return Bi*(.0125+.126*e)}function lp(i,e,t,n,s){let r=(p,v,y=i,_=4)=>{let C=new Tt(p,v);return y.add(C),C.renderOrder=_,C},o=(p,v=128)=>new Ya(p.map(([y,_])=>new Re(y*.001,_*.001)),v),a=o(np,192),c=a.attributes.position,l=a.attributes.uv;for(let p=0;p<c.count;p++){let v=Math.atan2(c.getX(p),c.getZ(p));p%np.length<15&&Math.abs(v)<1.23?l.setXY(p,.5+v/2.31,(c.getY(p)*1e3/Bi-13)/109):l.setXY(p,.001,.001)}t.anisotropy=8,s.bumpMap=t,s.bumpScale=.65,s.side=kn,s.depthWrite=!0,r(a,s).name="jar_glass";let h=[];for(let p=0;p<=200;p++){let v=-.72+p/200*3.29*ip;h.push(new U(.04482*sp(v),.224+.01316*p/200,.04482*rp(v)))}r(new hi(new vn(h),200,.0011,8,!1),s.clone());let u=o([[43.92,0],[44.6,.03],[45.28,.95],[44.62,2.07],[44.04,2.55],[44.54,3.87],[44.08,6.58],[44.74,7.97],[44.87,8.6],[44.85,10],[44.85,15],[44.59,16.68],[43.23,17.49],[39.5,17.47],[38.87,16.62],[39.55,16.04],[42.96,16.05],[43.86,15.66],[43.92,0]],576),f=u.attributes.position;for(let p=0;p<f.count;p++)if(f.getY(p)>.009&&f.getY(p)<.016){let v=1+.0048*Math.cos(96*Math.atan2(f.getX(p),f.getZ(p)));f.setXYZ(p,v*f.getX(p),f.getY(p),v*f.getZ(p))}u.computeVertexNormals(),r(u,n,e).scale.set(1.08,Vr/.01558,1.08),r(o([[0,15.58],[34.5,15.58],[38.5,15.2],[43,15.46],[43,16],[38.55,15.88],[35.1,16.61],[34.3,16.68],[32,16.15],[0,16.15]]),n,e).scale.set(1.08,Vr/.01558,1.08);let d=r(o([[0,8.2],...Oi,[0,225]],96),new ht({color:10989473,transparent:!0,opacity:.39,roughness:.15,metalness:.12,depthWrite:!1}),i,1),g=d.geometry.attributes.position,x=g.array.slice();d.frustumCulled=!1;function m(p){for(let v=0;v<g.count;v++){let y=Math.min(p,x[v*3+1]),_=op(y*1e3)*992e-6,C=2*ip*Math.floor(v/(Oi.length+2))/96,E=v%(Oi.length+2)===0||v%(Oi.length+2)===Oi.length+1?0:_;g.setXYZ(v,E*sp(C),y,E*rp(C))}return g.needsUpdate=!0,d.geometry.computeVertexNormals(),op(p*1e3)*.001}return{water:d,fillTo:m}}function hp(i,e,{box:t,mat:n,rod:s,tor:r,shadow:o,wood:a,steel:c},l,h,u,f){let g=Qe(e,u+1.82,0,f-.32),x=[0,1,2].map(()=>Qe(g)),[m,p,v]=x,y=n(11635806,.67,.38),_=n(15195332,0,.48),C=n(2173737,.28,.61),E=n(2368549,0,.9),T=n(8432790,0,.77),A=n(12552536,0,.83),S=new Ht({color:16773068}),b=new Ht({color:15400959}),P=o(g,.142,5e-4),F=n(12241861,.32,.19);t(m,1.46,.014,.74,.005,F,0,-.007,-.16),t(m,1.46,.023,.015,.004,c,0,-.014,.208),t(m,1.48,1,.025,.01,c,0,.14,-.53),t(m,1.46,.013,.73,.005,F,0,.361,-.17);for(let W=-16;W<=16;W++)t(m,.003,.64,.007,.001,F,W*.039,.08,-.515);for(let W=0;W<5;W++)t(m,.245,.007,.012,.003,C,0,.239+.013*W,-.495);for(let W of[-1,1]){t(m,.029,.96,.74,.01,c,W*.426,.12,-.175),t(m,.017,.349,.026,.005,b,W*.403,.172,-.185),s(m,[W*.211,0,-.314],[W*.211,.204,-.314],.053,_,.051),s(m,[W*.211,.204,-.314],[W*.211,.242,-.314],.051,_,.024),s(m,[W*.211,.242,-.314],[W*.211,.269,-.314],.024,y);for(let G=0;G<3;G++)s(m,[W*.23,G*.097,-.08],[W*.23,G*.097+.096,-.08],.055,c)}t(m,.72,.009,.014,.003,b,0,.34,-.425);let L=new Pr(13302527,.32,.87);L.position.set(.1,.325,-.17),m.add(L);let N=Ct(372);for(let W of[p,v]){let G=qt(W);G.block(16049087,0,1.1,-6,13,5,.08);for(let te=-22;te<23;te++){let le=.51+N()**3*2.1;G.block([9282715,14208694,12433059][(te+24)%3],.285*te,le/2,-5.6,.28,le,.21)}for(let te=-12;te<=12;te++)G.block(11307352,te*.26,1,-1.45,.019,2.06,.031),G.block(15654080,te*.26+.009,1,-1.428,.004,2,.01),te%3===0&&G.block(13676672,te*.26,1,-1.36,.057,2,.069);for(let te=0;te<6;te++)G.block(6969407,0,.04+.44*te,-1.45,6,.013,.02);G.finish(),ps(W,[[-.76,-.7,-2.42,2.28,.91,1],[.71,-.58,-2.5,2.11,1,3],[.11,-.7,-3.1,2.6,1.1,1]])}for(let W=-6;W<=6;W++)t(v,.125,.024,2.42,.001,a,W*.126,-.012,-.503);t(v,.58,.006,1.68,.003,T,.393,.003,-.52),s(v,[.103,.062,-.238],[.683,.062,-.238],.056,T);for(let W of[.015,.023,.031,.039,.047,.054])r(v,W,.0013,n(5272933),.102,.062,-.238).rotation.y=Ce/2;for(let W=0;W<2;W++)t(v,.185,.071,.109,.008,A,-.202,.0355+.071*W,-.065).rotation.y=.08-.17*W;for(let W=0;W<11;W++)t(v,.016,1.85,.06,.002,a,-.39-W*.024,.925,-.77);for(let W=-2;W<=2;W++)for(let G=-3;G<=1;G++)t(p,.378,.033,.378,.002,E,.38*W,-.0165,G*.38);let V=Qe(p,.338,0,-.515);V.rotation.y=.34,t(V,.32,.084,1.24,.029,C,0,.377,0),t(V,.175,.075,1.13,.008,c,0,.299,0);for(let W of[-1,1])t(V,.081,.238,.079,.009,C,0,.152,.419*W),t(V,.371,.046,.094,.01,c,0,.023,.419*W);for(let W=0;W<3;W++){let G=Qe(p,-.225-W*.094,.069,-.073-W*.275);G.rotation.y=.95,s(G,[-.127,0,0],[.127,0,0],.015,c);for(let te of[-1,1]){let le=new Tt(new $t(.079,.079,.081,6),E);le.rotation.z=Ce/2,le.position.x=te*.114,G.add(le),s(G,[te*.153,0,0],[te*.156,0,0],.032,C)}}for(let W of x)W.traverse(G=>{G.isMesh&&(G.receiveShadow=!0)});g.visible=!1;let z=(W,G,te,le)=>{let Me=ue(W,.55,2.81),se=.133*(ue(W,0,.68)-ue(W,2.52,3.49)),H=1.82*Me,j=f-.32*Me;if(l.position.set(u+H,se,j),h.position.set(u+H,se+le-Vr,j),g.position.z=f-.32-.96*(1-ue(W,2.38,3.26)),g.visible=W>.55,x.forEach((ne,O)=>ne.visible=O===i.destination),!W)return;i.roots.arrival.root.visible=Me<.76,te.material.opacity=1-ue(se,0,.045),P.material.opacity=Me*(1-ue(se,0,.126));let K=ce(.67*G),q=ue(W,0,1.1),pe=me(l.position.x,se+Rt(.086,.061,q),j),Ee=Rt(.776,.735,q)*Math.max(1,.54/i.cam.aspect),Te=.158-.071*q,Be=.009*K+.158*ce(Ce*Me);i.cam.position.copy(pe).add(me(Ee*ce(Be)*Oe(Te),Ee*ce(Te),Ee*Oe(Be)*Oe(Te))),i.cam.lookAt(pe),i.distance=Ee-.052,i.aperture=.009};return z.landing=g,z.reset=()=>{g.visible=!1,i.roots.arrival.root.visible=!0},z}var _0=Math.sqrt(88.72059/73.8249);function up(i,e){let t=ue(i,.58,2.04)-ue(i,2.85,4.09),n=4*t*(1-t),s=Math.max(0,1-((i-4.12)/.03)**2);return{x:(.173+.014*e)*t-.036*n,y:t*(.418+.007*e)+82e-5*s,z:.06*t+.015*n,twist:.18*t+.045*n*(e-1),roll:.026*n+.71*(ue(i,2.04,2.4)-ue(i,2.58,2.85))}}var{PI:on,sin:en,cos:gi,sqrt:y0}=Math,rn=(...i)=>new U(...i),zi=(i,e,t)=>i+(e-i)*t,We=(i,e,t)=>{let n=Math.max(0,Math.min(1,(i-e)/(t-e)));return n*n*n*(10+n*(-15+6*n))},e5=i=>16*i*i*(1-i)*(1-i),zo=10.32,Bo=zo+2.8,ks=Bo+4.6,t5=ks+6.04,ko=t5,ki=ko+3;function n5(i){let e=Math.max(0,Math.min(i,ki)),t=0,n=e,s=n-zo,r=n-ks,o=e-ko,a=We(s,.92,2.09)*(1-We(n,Bo+2.08,Bo+2.81)),l=We(r,2.07,4.42),h=We(n,4.93,7.34)-.1*We(s,.86,2.09)-.9*We(r,1.78,4.34),u=e>=ki?"sealed":o>0?"seal":o===0?"full":r>=0?"strain":n>=Bo?"taste":s>=0?"sample":n>=4.15?"collect":"open";return{n:t,a:n,b:s,u:r,e:o,phase:u,inCup:a,jarFill:l,inPitcher:h}}function i5(i,e){let t=e<0,n=t?.104*(We(i,0,.39)-We(i,2.5,2.79)):.308*(We(e,.1,.84)-We(e,5.18,6.01)),s=t?We(i,.39,.86)-We(i,2.09,2.5):We(e,1.1,1.78)-We(e,4.34,5.02),r=on*(1-We(e,.84,1.34)+We(e,4.7,5.18)),o=s*(.71+.32*(t?We(i,.86,2.09):We(e,1.78,4.34)));return{tilt:s,height:n,yaw:r,angle:o}}var Sh=[[3,14],[4.5,16],[12,17.2],[32,19],[52,20.6],[62.5,21.8],[65.4,22.2],[66.5,23.2]];function fp(i){let e=Math.max(3,Math.min(i*1e3,66.5));for(let t=1;t<Sh.length;t++){let[n,s]=Sh[t-1],[r,o]=Sh[t];if(e<=r)return .001*_0*zi(s,o,(e-n)/(r-n))}}function s5(){let i=new $t(1,1,1,48,14),e=i.attributes.position,t=e.clone();function n(s,r){let o=-Math.tan(r),a=.0033+.052*s;for(let c=0;c<e.count;c++){let l=t.getX(c),h=t.getZ(c),u=t.getY(c)+.5,f=a;for(let g=0;g<4;g++)f=Ni.clamp(a+l*o*(fp(f)-65e-5),.0033,.064);f=zi(.0033,f,u);let d=fp(f)-65e-5;e.setXYZ(c,l*d,f,h*d)}return e.needsUpdate=!0,i.computeVertexNormals(),a}return{geo:i,set:n}}function r5(i,e,t=Math.random){let n=t(),s=i%3,r=(e?-.16:-.333)+s*(e?.045:.078)+(t()-.5)*.012,o=(e?.19:.233)+n*(e?.049:.042),a=(e?.71:.89)+t()*.26,c=rn(t()-.5,t()-.5,t()-.5).normalize(),l=(8+t()*6)*(t()<.5?1:-1),h=new at().setFromEuler(new Ft(e?on/2:t()<.47?on:0,t()*6.28,0,"YXZ")),u=(e?.21:.26)+.075*t();return(f,d)=>{if(d<=0)return;let g=f.position,x=f.quaternion,m=b=>Math.max(...f.children.filter(P=>P.visible).map(P=>pi(P.geometry,b,-P.position.y))),p=(a+y0(a*a+2*Qt*(g.y-m(h))))/Qt,v=Qt*p-a,y=Math.max(0,d-p),_=v*u,C=y;C>2*_/Qt&&(C-=2*_/Qt,_*=u);let E=Math.max(0,C*(_-.5*Qt*C)),T=.07,A=(Math.min(d,p)+T*(1-Math.exp(-y/T)))/(p+T);g.x=zi(g.x,r,A),g.z=zi(g.z,o,A),x.premultiply(new at().setFromAxisAngle(c,l*(Math.min(d,p)+.08*(1-Math.exp(-y/.08))))),x.slerp(h,We(d,p-.068,p+.168)),y>0&&x.multiply(new at().setFromAxisAngle(c,.21*en(y*36)*Math.exp(-12*y)));let S=m(x);g.y=d<p?Math.max(S,g.y+d*(a-.5*Qt*d)):S+E}}function dp(i,e){let{group:t,add:n,mat:s,box:r,rod:o,tor:a,shadow:c,wood:l,steel:h,coir:u,setup:f}=e,d=f("bench",.72,.29,.14);function g(Z,he,ge){let Ie=i.props[Z];Ie.traverse(re=>{re.isMesh&&ge(re)}),he.add(Ie)}let x=i.foldingTable,m=t(i.roots.unfold.root,0,In,0),p=new ht({color:12576226,metalness:.45,roughness:.07,transparent:!0,opacity:.7,depthWrite:!1}),v=new ht({color:8691350,metalness:.58,roughness:.075,transparent:!0,opacity:.39,depthWrite:!0});v.onBeforeCompile=Z=>{Z.fragmentShader=Z.fragmentShader.replace("#include <opaque_fragment>",`
   float rim=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
   float strip=exp(-pow(abs(normal.x-.55)*21.,2.))+.68*exp(-pow(abs(normal.x+.66)*18.,2.));
   outgoingLight+=vec3(1.,.96,.8)*(strip*.88+rim*rim*.19);
   float edge=length(fwidth(normal));
   outgoingLight*=.58+.38*strip;
   outgoingLight+=vec3(.49,.52,.51)*smoothstep(.04,.33,edge)*max(0.,normal.y*4.);
   diffuseColor.a=clamp(.12+rim*.71+.40*strip+edge*.92,0.,.93);
   #include <opaque_fragment>`)};let y=.267,_=.055,C=ap,E=t(d,y,0,_),T=t(d),{water:A,fillTo:S}=lp(E,T,i.props.terrain.relief,h,v);i.props.ball_jar=E;let b=a(E,.056,83e-5,p);b.rotation.x=on/2;let P=new gn(new Rn(86e-5,7,5),p,62);E.add(P),P.frustumCulled=!1,P.renderOrder=3;let F=new gn(new Rn(.0011,12,9),v,310),L=new bt;for(let Z=0;Z<310;Z++){let he=Z*2.399+.39*en(7.113*Z);L.position.set(5e-5*gi(he)+Mh*gi(he),.033+.134*(Z*.3271%1),(Mh+5e-5)*en(he)),L.scale.setScalar(.28+1.26*en(Z*2.17)**8),L.updateMatrix(),F.setMatrixAt(Z,L.matrix)}F.renderOrder=6,E.add(F);let N=(Z,he,ge)=>{let Ie=c(d,ge,4e-4);return Ie.position.set(Z,4e-4,he),Ie},V=N(y+.012,_,.136),z=t(d);for(let Z=0;Z<2;Z++)a(z,.066,.002,h,0,Z*.003+.002,0).rotation.x=on/2;for(let Z of[-1,1])o(z,[.064,.003,.009*Z],[.201,.017,.009*Z],.0021,h);n(z,new li(.009,.0021,8,24,on),h,.201,.017,0).rotation.set(on/2,0,-on/2),o(z,[-.077,.002,0],[-.063,.002,0],.002,h);let W=[];for(let Z=-26;Z<=26;Z++){let he=Z*.00243,ge=y0(.064**2-he*he);for(let Ie=0;Ie<26;Ie++)for(let re=0;re<2;re++)for(let ve=Ie;ve<=Ie+1;ve++){let Ae=ge*(ve/13-1),Fe=.003-.026*(1-(he*he+Ae*Ae)/.064**2);W.push(re?he:Ae,Fe,re?Ae:he)}}let G=new ct;G.setAttribute("position",new Xe(W,3)),z.add(new Er(G,new Cs({color:10920083,transparent:!0,opacity:.74})));let te=t(d),le=t(d,-.012,0,.191);g("pitcher",te,Z=>Z.material=h),g("tasting_cup",le,Z=>Z.material=h),i.props.tasting_cup.scale.set(_0,1,_0);let Me=s5(),J=n(le,Me.geo,p);J.frustumCulled=!1;let se=n(te,new $t(.038,.038,1,44),p),H=Array.from({length:se.geometry.attributes.position.count},(Z,he)=>se.geometry.attributes.position.getY(he)>0);se.frustumCulled=!1;let j=N(.099,_,.104),K=N(-.012,.191,.047),q=t(d);g("furador_de_coco",q,Z=>Z.material=h);let pe=s(14138505,0,.59),Ee=N(.104,.225,.102);Ee.rotation.order="YXZ",Ee.rotation.y=-.48,Ee.scale.y=.16;let Te=[0,1,2].map(()=>{let Z=i.makeFruit(d,!1),he=t(d);for(let Ie of["rosette","underside"])n(he,i.art[Ie],Ie==="rosette"?i.bracts:u);let ge=t(d);return n(ge,new $t(.0093,.0074,.046,24),pe,0,.023,0),{g:Z,cap:he,plug:ge,capShade:N(0,0,.047),plugShade:N(0,0,.034),shadow:N(0,0,.119)}}),Be=Ct(3154);for(let Z of[!0,!1]){let he=[0,1,2];for(let ge of Te){let Ie=he.splice(Math.floor(Be()*he.length),1)[0];ge[Z?"flick":"pop"]=r5(Ie,Z,Be)}}let ne=rn(.079,0,.057),O=new at;function R(Z,he,ge){let Ie=i.tracks[he],re=Ni.clamp(ge-44,0,Ie.length-1),ve=Math.floor(re),Ae=Ie[ve],Fe=Ie[ve+1]||Ae;Z.position.set(...Ae.slice(0,3)).lerp(rn(...Fe.slice(0,3)),re-ve).add(ne),Z.quaternion.fromArray(Ae,3).slerp(O.fromArray(Fe,3),re-ve)}function fe(Z){return Z<.85?44:Z<4.85?44+116*(Z-.85)/4:Z<7.34?160+54*(Z-4.85)/2.49:Math.min(236,214+(Z-7.34)*27)}let Q=le.position.clone();function xe(){let ge=new ct,Ie=new Pt(new Float32Array(385*3),3);Ie.setUsage(Ns),ge.setAttribute("position",Ie);let re=[];for(let Fe=0;Fe<34;Fe++)for(let Le=0;Le<11;Le++){let Ye=Fe*11+Le,Ge=Fe*11+(Le+1)%11;re.push(Ye,Ge,Ye+11,Ge,Ge+11,Ye+11)}ge.setIndex(re);let ve=n(d,ge,_e);ve.renderOrder=2,ve.frustumCulled=!1;let Ae=n(d,new Rn(1,12,9),_e);return Ae.renderOrder=2,(Fe,Le,Ye,Ge,tt,k)=>{if(ve.visible=Ae.visible=!1,tt<Ye||tt>=Ge)return;let Se=.19,$=Fe.y-Le.y,de=(y0(Se*Se+2*Qt*Math.max(1e-4,$))-Se)/Qt,Pe=(Le.x-Fe.x)/de,De=(Le.z-Fe.z)/de,Ke=Math.hypot(Pe,De,Se),pt=Math.min(tt-Ye,de),lt=Math.max(0,tt-Ge+de),Ze=ot=>rn(Fe.x+Pe*ot,Fe.y-Se*ot-.5*Qt*ot*ot,Fe.z+De*ot),et=rn(-De,0,Pe);if(et.lengthSq()<1e-8&&et.set(1,0,0),et.normalize(),ve.visible=pt>lt+1e-4,!!ve.visible){for(let ot=0;ot<=34;ot++){let Yt=zi(lt,pt,ot/34),Ut=Ze(Yt),Dt=Math.hypot(Pe,De,Se+Qt*Yt),un=rn(Pe,-Se-Qt*Yt,De).normalize().cross(et),Mn=tt-Yt,xi=(.16+.84*We(Mn,Ye,Ye+.122))*(1-.92*We(Mn,Ge-de-.24,Ge-de)),Jn=k*y0(Ke/Dt)*xi*(1+.043*en(93*Yt-22*tt)+.018*en(177*Yt-32*tt));for(let $n=0;$n<11;$n++){let fn=2*on*$n/11,xn=Jn*gi(fn),Dn=Jn*en(fn);Ie.setXYZ(ot*11+$n,Ut.x+et.x*xn+un.x*Dn,Ut.y+un.y*Dn,Ut.z+et.z*xn+un.z*Dn)}}if(Ie.needsUpdate=!0,ge.computeVertexNormals(),lt>0){Ae.visible=!0,Ae.position.copy(Ze(lt));let ot=.00112*en(on*lt/de)**.39;Ae.scale.set(ot,ot*1.6,ot)}}}}let _e=s(11790824,.29,.073);_e.transparent=!0,_e.opacity=.82,_e.depthWrite=!1,_e.side=vt,_e.onBeforeCompile=Z=>{Z.fragmentShader=Z.fragmentShader.replace("#include <opaque_fragment>",`
    float edge=pow(1.-abs(dot(normal,normalize(vViewPosition))),1.6);
    float glint=exp(-pow(abs(normal.x+.34)*7.5,2.))+.58*exp(-pow(abs(normal.x-.74)*10.,2.));
    outgoingLight=outgoingLight*.38+vec3(.85,.94,1.)*(.57*edge+.8*glint);
    diffuseColor.a=.48+.35*edge+.14*glint;
    #include <opaque_fragment>`)};let Ne=xe(),we=xe(),w=[0,1].map(()=>{let Z=a(E,1,.011,p);return Z.rotation.x=on/2,Z.renderOrder=3,Z}),M=new gn(new Rn(.00115,7,6),p,12);M.frustumCulled=!1,M.renderOrder=3,E.add(M);function D(Z,he,ge,Ie,re,ve){let Ae=Ie*Math.max(1,.54/i.cam.aspect);i.cam.position.set(Z+.018*en(ve*.61),he+Ae*en(re)+.004*gi(ve*.95),ge+Ae*gi(re)),i.cam.lookAt(Z,he,ge),i.distance=Ae,i.aperture=.014}let X=[];q.traverse(Z=>{Z.isMesh&&X.push(Z)});function ie(Z){R(q,"opener",Z);let he=1-We(Z,46,53)+We(Z,121,135);if(q.position.x+=.071*he,q.position.z+=.018*he,he>.97){let ge=0;for(let Ie of X){let re=q.quaternion.clone().multiply(Ie.quaternion);ge=Math.max(ge,pi(Ie.geometry,re)-Ie.position.clone().applyQuaternion(q.quaternion).y)}q.position.y=ge+Math.max(0,q.position.y-.0056)}Ee.material.opacity=1-We(q.position.y,0,.054)}i.stageService=(Z,he=0,ge=0)=>{m.position.y=In+he;let Ie=[[E,V,y,_,6.65,.324,.083,.119],[te,j,.087,_,7.19,.034,.07,.078],[le,K,-.012,.191,7.73,-.306,.017,-.083],[q,Ee,.068,.207,8.27,-.328,.038,.051]];for(let[re,ve,Ae,Fe,Le,Ye,Ge,tt]of Ie){let k=Z-Le,Se=We(k,.33,.93),$=We(k,0,.485),de=We(k,.86,1.16),Pe=1-de;if(re.parent!==m&&m.add(re,ve),re.visible=Z>=0,ve.visible=Pe<1,re===q)ie(44);else if(re.position.set(Ae,0,Fe),re.rotation.set(0,re===te?on:0,0),re===te&&(se.visible=!1),re===le&&(J.visible=!1),re===E){A.visible=b.visible=P.visible=M.visible=!1;for(let lt of w)lt.visible=!1}let De=i.gear.gear.position,Ke=re.position;Ke.x+=(De.x+Ye-Ke.x)*(1-Se),Ke.z+=(De.z+tt-Ke.z)*(1-Se)+.085*en(on*Se);let pt=De.y+Ge-In;Ke.y=pt+(.31-pt)*$+(Ke.y-.31)*de+ge,(re===E||re===te)&&re.rotateX(-on/2*(1-We(k,.18,.49))),ve.material.opacity=(1-We(Pe,0,.29))*(1-.95*We(ge,0,.124))}};let ee=hp(i,d,e,E,T,y,_);i.serviceProps={jar:E,pitcher:te,cup:le,lid:T,sieve:z,nuts:Te,tool:q,top:x,landing:ee.landing},i.bench=(Z,he=0)=>{if(x.parent!==d&&(d.add(x),x.position.set(0,-.0185,0),x.visible=!0,i.openTable()),m.children.length>0){d.add(...m.children.slice());for(let B of[E,te,le,q,V,j,K,Ee])B.visible=!0;E.position.set(y,0,_),le.position.set(-.012,0,.191),V.material.opacity=K.material.opacity=1}let{n:ge,a:Ie,b:re,u:ve,e:Ae,jarFill:Fe,inCup:Le,inPitcher:Ye}=n5(Z);E.position.set(y,0,_),V.material.opacity=1;let Ge=Z+he,tt=-.133,k,Se=fe(Ie);ie(Se);for(let[B,ye]of Te.entries()){let{g:be,cap:Ue,plug:Ve,capShade:je,plugShade:Je,shadow:He}=ye,it=i.rideCargo?.find(Nt=>Nt.id===m0[B])?.member??i.tree.members[B];if(ye.identity!==it.n){ye.identity=it.n,ye.stem&&ye.stem.removeFromParent(),ye.stem=n(Ue,it.stub.geometry,it.stub.material,0,.004,0),ye.stem.visible=!Dr(it.n),Ue.children[0].material=it.calyx.material,Ue.children[0].rotation.y=it.calyx.rotation.y;let Nt=be.children[0];if(!Nt.userData.unique){let Zt=Nt.material;Nt.material=Zt.clone(),Nt.material.onBeforeCompile=Zt.onBeforeCompile,Nt.userData.unique=!0}let Un=it.surface.material.uniforms.tone.value;Nt.material.color.setRGB(.8+.72*Un.r,.81+.61*Un.g,.74+7.1*Un.b)}let yt=B===ge?Z:0,mt=fe(yt),Ot=yt<8.91?We(yt,0,.85):0,xt=yt>=8.91,qe=yt-8.91;if(f0(be,B,xt?qe:2,i.art.fruit,xt),Ot>0){let Nt=be.position.clone(),Un=be.quaternion.clone();if(R(be,"fruit",mt),be.position.lerp(Nt,1-Ot),be.quaternion.slerp(Un,1-Ot),be.position.y+=.133*e5(Ot),be.position.y<.042){let Zt=pi(i.art.fruit,be.quaternion);Ot===1&&mt<142?be.position.y=Zt:be.position.y=Math.max(Zt,be.position.y)}}ge===B&&(k=be.localToWorld(rn(0,.133,0)));let Nn=rn(0,.048,0).applyQuaternion(be.quaternion).add(be.position);He.position.set(Nn.x+.004,42e-5,Nn.z+.002),be.visible=!0,He.visible=!0,He.material.opacity=1-We(be.position.y,.031,.136);let ft=mt>=102;be.userData.closed.visible=!ft,be.userData.bore.visible=be.userData.split.visible=ft,mt<=54?(Ue.position.copy(be.localToWorld(rn(0,.133,0))),Ue.quaternion.copy(be.quaternion)):(R(Ue,"cap",Math.min(59,mt)),Ue.position.y+=.008*We(mt,54,58),ye.pop(Ue,(mt-59)/30)),je.position.set(Ue.position.x,5e-4,Ue.position.z),je.material.opacity=1-We(Ue.position.y,.018,.089),Ve.visible=ft,Je.visible=ft,ft&&(R(Ve,"plug",Math.min(117,mt)),ye.flick(Ve,(mt-117)/30),Je.position.set(Ve.position.x+.008,4e-4,Ve.position.z-.016),Je.material.opacity=1-We(Ve.position.y,.009,.056))}let $=up(Ie-Bo,ge);le.position.set(Q.x+$.x,Q.y+$.y,Q.z+$.z),le.rotation.set(0,$.twist,$.roll,"YXZ"),K.material.opacity=1-We($.y,0,.046),A.visible=b.visible=P.visible=Fe>0;let de=cp(Fe)-.0081,Pe=Fe>.01?.006*Ye*en(5.4*Z)*en(on*Fe):0;A.rotation.z=0,b.rotation.y=Pe,A.renderOrder=1;let De=S(.0081+de);b.scale.set(De/.056,De/.056,1),b.position.y=.0081+de;for(let B=0;B<62;B++){let ye=(B*.489+Ge*(.29+.12*gi(B)))%1;L.position.set(.029*en(B*8)+.003*gi(Ge*3+B),.0081+ye*de,.022*gi(17*B)),L.scale.setScalar((.45+.9*en(B)**2)*en(on*ye)),L.updateMatrix(),P.setMatrixAt(B,L.matrix)}P.instanceMatrix.needsUpdate=!0;let Ke=We(ve,2.03,2.29)-We(ve,4.41,4.92);if(w.forEach((B,ye)=>{let be=(ve*2.65+ye*.5)%1;B.visible=Ke>0,B.position.y=.0087+de,B.scale.setScalar(.006+.036*be)}),M.visible=Ke>0,M.visible){for(let B=0;B<12;B++){let ye=.41+.28*en(B*39)**2,be=(Z+B*.317)%(ye*.42),Ue=Math.max(0,ye*be-4.905*be*be);L.position.set(be*.11*en(B*26),.0081+de+Ue,be*.11*gi(B*26)),L.scale.set(1,1+ye*1.6,1).multiplyScalar(Ue>0?Ke:0),L.updateMatrix(),M.setMatrixAt(B,L.matrix)}M.instanceMatrix.needsUpdate=!0}let pt=We(Z,ks,ks+1.11)-We(Ae,-.9,-.02);z.scale.set(.684,.72,.684),z.visible=pt>0,z.position.set(y+.34*(1-pt),C+.086*(1-We(pt,.65,1)),_),z.rotation.y=-.31*pt;let lt=.54*We(Ae,1.3,1.9)+.024*We(Ae,1.9,2)+.436*We(Ae,2,2.567);T.position.set(y+.29*(1-We(Ae,0,.74)),C-Vr+.012*(1-lt)+.083*(1-We(Ae,.74,1.3)),_),T.rotation.y=3*on*(1-lt),T.visible=Ae>0,E.rotation.y=-.015*We(Ae,2.48,2.57)*(1-We(Ae,2.57,3));let Ze=ve<0,{tilt:et,height:ot,yaw:Yt,angle:Ut}=i5(re,ve);te.rotation.set(0,Yt,-Ut,"YXZ");let Dt=rn(.061,.1445,0).applyQuaternion(te.quaternion),un=Ze?rn(.015,.157,.191):rn(y-.038,C+.12,_);te.position.set(.087,ot,_).lerp(un.sub(Dt),et),j.material.opacity=1-We(te.position.y,0,.085),se.scale.y=Math.max(.001,.11*Ye),se.position.y=.005+se.scale.y*.5,se.visible=Ye>.001;let Mn=se.geometry.attributes.position,xi=-Math.tan(te.rotation.z),Jn=Math.min(.134-.037*xi,se.scale.y);for(let B=0;B<Mn.count;B++){let ye=Mn.getX(B),be=Mn.getZ(B),Ue=Math.max(0,Jn+ye*xi+et*.0018*en(11*Z+be*48));Mn.setY(B,H[B]?Ue/se.scale.y-.5:-.5)}Mn.needsUpdate=!0,se.geometry.computeVertexNormals();let $n=Le>.001?Me.set(Le,le.rotation.z):.0033;J.visible=Le>.001,re<0?Ne(k,rn(.087,se.scale.y+.005,_),4.85,7.34,Ie,.00368):Ze?Ne(te.position.clone().add(Dt),rn(-.012,$n,.191),.86,2.09,re,.003):Ne(te.position.clone().add(Dt),rn(y,C+.002,_),1.78,4.34,ve,.0032),we(rn(y,C-.016,_),rn(y,.0081+de,_),1.9,4.42,ve,.0027);let fn=We(Ie,0,1.22)-We(Ie,3.72,4.87),xn=We(Ie,8.05,8.97)-We(Ie,10.19,10.92),Dn=1-We(Ie,0,1.21)+We(Ie,7.51,8.98),oi=We(Se,89,111)-We(Se,118,135),Wr=[zi(.008,tt,fn)-.205*xn,zi(.176,.14,fn)+.032*oi-.102*xn,.055+.043*fn-.089*xn,1.13-.62*fn+.5*Dn+.19*(1-We(Ie,0,1.21))-.31*xn,.21+.35*fn-.16*oi+.63*xn],Wi=We(re,2.1,2.95),I=[-.01-.002*Wi,.103-.046*Wi,.151+.04*Wi,.74-.26*Wi,.56-.44*Wi],Y=We(ve,4.4,6.04),oe=[y-.049*(1-Y),.207-.044*Y-.077*We(Ae,0,2),_,1.25-.32*Y-.154*We(Ae,0,2),.16+.028*gi(Ge*.66)],ae=Wr.map((B,ye)=>{let be=zi(B,I[ye],We(re,-.1,.57));return zi(be,oe[ye],We(ve,-.37,.64))});D(...ae,Ge),Ae>=3-1e-6?ee(i.ending||0,Ge,V,C):ee.reset()}}var v0=class extends ui{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ih(t)}),this.register(function(t){return new Ph(t)}),this.register(function(t){return new kh(t)}),this.register(function(t){return new Vh(t)}),this.register(function(t){return new Hh(t)}),this.register(function(t){return new Dh(t)}),this.register(function(t){return new Nh(t)}),this.register(function(t){return new Uh(t)}),this.register(function(t){return new Fh(t)}),this.register(function(t){return new Ch(t)}),this.register(function(t){return new Oh(t)}),this.register(function(t){return new Lh(t)}),this.register(function(t){return new zh(t)}),this.register(function(t){return new Bh(t)}),this.register(function(t){return new Eh(t)}),this.register(function(t){return new Gh(t)}),this.register(function(t){return new Wh(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=cs.extractUrlBase(e);o=cs.resolveURL(l,this.path)}else o=cs.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Cr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===_p){try{o[ut.KHR_BINARY_GLTF]=new Xh(e)}catch(u){s&&s(u);return}r=JSON.parse(o[ut.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new $h(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case ut.KHR_MATERIALS_UNLIT:o[u]=new Rh;break;case ut.KHR_DRACO_MESH_COMPRESSION:o[u]=new qh(r,this.dracoLoader);break;case ut.KHR_TEXTURE_TRANSFORM:o[u]=new Yh;break;case ut.KHR_MESH_QUANTIZATION:o[u]=new Zh;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function o5(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var ut={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Eh=class{constructor(e){this.parser=e,this.name=ut.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new ke(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],sn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ds(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Pr(h),l.distance=u;break;case"spot":l=new Qa(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Vi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Rh=class{constructor(){this.name=ut.KHR_MATERIALS_UNLIT}getMaterialType(){return Ht}extendParams(e,t,n){let s=[];e.color=new ke(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],sn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,gt))}return Promise.all(s)}},Ch=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Ih=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Re(a,a)}return Promise.all(r)}},Ph=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wt}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Lh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Dh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new ke(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],sn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,gt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Nh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Uh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ke().setRGB(a[0],a[1],a[2],sn),Promise.all(r)}},Fh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wt}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Oh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new ke().setRGB(a[0],a[1],a[2],sn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,gt)),Promise.all(r)}},Bh=class{constructor(e){this.parser=e,this.name=ut.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},zh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Wt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},kh=class{constructor(e){this.parser=e,this.name=ut.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Vh=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Hh=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Gh=class{constructor(e){this.name=ut.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},Wh=class{constructor(e){this.name=ut.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Zn.TRIANGLES&&l.mode!==Zn.TRIANGLE_STRIP&&l.mode!==Zn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let g of u){let x=new $e,m=new U,p=new at,v=new U(1,1,1),y=new gn(g.geometry,g.material,f);for(let _=0;_<f;_++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&v.fromBufferAttribute(c.SCALE,_),y.setMatrixAt(_,x.compose(m,p,v));for(let _ in c)if(_==="_COLOR_0"){let C=c[_];y.instanceColor=new Rs(C.array,C.itemSize,C.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,c[_]);bt.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),d.push(y)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},_p="glTF",Vo=12,pp={JSON:1313821514,BIN:5130562},Xh=class{constructor(e){this.name=ut.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Vo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==_p)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Vo,r=new DataView(e,Vo),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===pp.JSON){let l=new Uint8Array(e,Vo+o,a);this.content=n.decode(l)}else if(c===pp.BIN){let l=Vo+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},qh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ut.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=jh[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=jh[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Hr[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let g in d.attributes){let x=d.attributes[g],m=c[g];m!==void 0&&(x.normalized=m)}u(d)},a,l,sn,f)})})}},Yh=class{constructor(){this.name=ut.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Zh=class{constructor(){this.name=ut.KHR_MESH_QUANTIZATION}},b0=class extends ss{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,g=e*l,x=g-l,m=-2*d+3*f,p=d-f,v=1-m,y=p-f+u;for(let _=0;_!==a;_++){let C=o[x+_+a],E=o[x+_+c]*h,T=o[g+_+a],A=o[g+_]*h;r[_]=v*C+y*E+m*T+p*A}return r}},a5=new at,Kh=class extends b0{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return a5.fromArray(r).normalize().toArray(r),r}},Zn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Hr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},mp={9728:hn,9729:kt,9984:El,9985:io,9986:rr,9987:si},gp={33071:ii,33648:ho,10497:_n},wh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},jh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ms={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},c5={CUBICSPLINE:void 0,LINEAR:_r,STEP:xr},Th={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function l5(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ht({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:kn})),i.DefaultMaterial}function Vs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Vi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function h5(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function u5(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function f5(i){let e,t=i.extensions&&i.extensions[ut.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ah(t.attributes):e=i.indices+":"+Ah(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Ah(i.targets[n]);return e}function Ah(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Jh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function d5(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var p5=new $e,$h=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new o5,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new as(this.options.manager):this.textureLoader=new e0(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Cr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Vs(r,a,s),Vi(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ut.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(cs.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=wh[s.type],a=Hr[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Pt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=wh[s.type],l=Hr[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,m;if(d&&d!==u){let p=Math.floor(f/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,y=t.cache.get(v);y||(x=new l(a,p*d,s.count*d/h),y=new go(x,d/h),t.cache.add(v,y)),m=new xo(y,c,f%d/h,g)}else a===null?x=new l(s.count*c):x=new l(a,f,s.count*c),m=new Pt(x,c,g);if(s.sparse!==void 0){let p=wh.SCALAR,v=Hr[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,C=new v(o[1],y,s.sparse.count*p),E=new l(o[2],_,s.sparse.count*c);a!==null&&(m=new Pt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,A=C.length;T<A;T++){let S=C[T];if(m.setX(S,E[T*c]),c>=2&&m.setY(S,E[T*c+1]),c>=3&&m.setZ(S,E[T*c+2]),c>=4&&m.setW(S,E[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=mp[f.magFilter]||kt,h.minFilter=mp[f.minFilter]||si,h.wrapS=gp[f.wrapS]||_n,h.wrapT=gp[f.wrapT]||_n,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==hn&&h.minFilter!==kt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(x){let m=new nn(x);m.needsUpdate=!0,f(m)}),t.load(cs.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),Vi(u,o),u.userData.mimeType=o.mimeType||d5(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ut.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ut.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[ut.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new vo,yn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Cs,yn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return ht}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[ut.KHR_MATERIALS_UNLIT]){let u=s[ut.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new ke(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],sn),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,gt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=vt);let h=r.alphaMode||Th.OPAQUE;if(h===Th.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Th.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ht&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Re(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Ht&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ht){let u=r.emissiveFactor;a.emissive=new ke().setRGB(u[0],u[1],u[2],sn)}return r.emissiveTexture!==void 0&&o!==Ht&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,gt)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Vi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Vs(s,u,r),u})}createUniqueName(e){let t=wt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[ut.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return xp(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=f5(l),u=s[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[ut.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=xp(new ct,l,t),s[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?l5(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let x=h[d],m=o[d],p,v=l[d];if(m.mode===Zn.TRIANGLES||m.mode===Zn.TRIANGLE_STRIP||m.mode===Zn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Na(x,v):new Tt(x,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Zn.TRIANGLE_STRIP?p.geometry=gh(p.geometry,n0):m.mode===Zn.TRIANGLE_FAN&&(p.geometry=gh(p.geometry,Eo));else if(m.mode===Zn.LINES)p=new Er(x,v);else if(m.mode===Zn.LINE_STRIP)p=new Ar(x,v);else if(m.mode===Zn.LINE_LOOP)p=new Ba(x,v);else if(m.mode===Zn.POINTS)p=new za(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&u5(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Vi(p,r),m.extensions&&Vs(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Vs(s,u[0],r),u[0];let f=new Vt;r.extensions&&Vs(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Kt(Ni.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Sr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Vi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let f=new $e;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ua(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],g=s.samplers[d.sampler],x=d.target,m=x.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,v=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",v)),l.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],x=u[3],m=u[4],p=[];for(let v=0,y=f.length;v<y;v++){let _=f[v],C=d[v],E=g[v],T=x[v],A=m[v];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();let S=n._createAnimationTracks(_,C,E,T,A);if(S)for(let b=0;b<S.length;b++)p.push(S[b])}return new ja(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,p5)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new _o:l.length>1?h=new Vt:l.length===1?h=l[0]:h=new bt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Vi(h,r),r.extensions&&Vs(n,h,r),r.matrix!==void 0){let u=new $e;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Vt;n.name&&(r.name=s.createUniqueName(n.name)),Vi(r,n),n.extensions&&Vs(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof yn||f instanceof nn)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];ms[r.path]===ms.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(ms[r.path]){case ms.weights:l=Pi;break;case ms.rotation:l=Li;break;case ms.position:case ms.scale:l=Di;break;default:n.itemSize===1?l=Pi:l=Di;break}let h=s.interpolation!==void 0?c5[s.interpolation]:_r,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let g=new l(c[f]+"."+ms[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Jh(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Li?Kh:b0;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function m5(i,e,t){let n=e.attributes,s=new Vn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new U(c[0],c[1],c[2]),new U(l[0],l[1],l[2])),a.normalized){let h=Jh(Hr[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new U,c=new U;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let x=Jh(Hr[f.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Tn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function xp(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=jh[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return dt.workingColorSpace!==sn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${dt.workingColorSpace}" not supported.`),Vi(i,e),m5(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?h5(i,e.targets,t):i})}var M0=class extends Ja{constructor(e){super(e),this.type=Wn}parse(e){let o=function(A,S){switch(A){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(S||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(S||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(S||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(S||""))}},u=function(A,S,b){S=S||1024;let F=A.pos,L=-1,N=0,V="",z=String.fromCharCode.apply(null,new Uint16Array(A.subarray(F,F+128)));for(;0>(L=z.indexOf(`
`))&&N<S&&F<A.byteLength;)V+=z,N+=z.length,F+=128,z+=String.fromCharCode.apply(null,new Uint16Array(A.subarray(F,F+128)));return-1<L?(b!==!1&&(A.pos+=N+L+1),V+z.slice(0,L)):!1},f=function(A){let S=/^#\?(\S+)/,b=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,P=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,F=/^\s*FORMAT=(\S+)\s*$/,L=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,N={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},V,z;for((A.pos>=A.byteLength||!(V=u(A)))&&o(1,"no header found"),(z=V.match(S))||o(3,"bad initial token"),N.valid|=1,N.programtype=z[1],N.string+=V+`
`;V=u(A),V!==!1;){if(N.string+=V+`
`,V.charAt(0)==="#"){N.comments+=V+`
`;continue}if((z=V.match(b))&&(N.gamma=parseFloat(z[1])),(z=V.match(P))&&(N.exposure=parseFloat(z[1])),(z=V.match(F))&&(N.valid|=2,N.format=z[1]),(z=V.match(L))&&(N.valid|=4,N.height=parseInt(z[1],10),N.width=parseInt(z[2],10)),N.valid&2&&N.valid&4)break}return N.valid&2||o(3,"missing format specifier"),N.valid&4||o(3,"missing image size specifier"),N},d=function(A,S,b){let P=S;if(P<8||P>32767||A[0]!==2||A[1]!==2||A[2]&128)return new Uint8Array(A);P!==(A[2]<<8|A[3])&&o(3,"wrong scanline width");let F=new Uint8Array(4*S*b);F.length||o(4,"unable to allocate buffer space");let L=0,N=0,V=4*P,z=new Uint8Array(4),W=new Uint8Array(V),G=b;for(;G>0&&N<A.byteLength;){N+4>A.byteLength&&o(1),z[0]=A[N++],z[1]=A[N++],z[2]=A[N++],z[3]=A[N++],(z[0]!=2||z[1]!=2||(z[2]<<8|z[3])!=P)&&o(3,"bad rgbe scanline format");let te=0,le;for(;te<V&&N<A.byteLength;){le=A[N++];let J=le>128;if(J&&(le-=128),(le===0||te+le>V)&&o(3,"bad scanline data"),J){let se=A[N++];for(let H=0;H<le;H++)W[te++]=se}else W.set(A.subarray(N,N+le),te),te+=le,N+=le}let Me=P;for(let J=0;J<Me;J++){let se=0;F[L]=W[J+se],se+=P,F[L+1]=W[J+se],se+=P,F[L+2]=W[J+se],se+=P,F[L+3]=W[J+se],L+=4}G--}return F},g=function(A,S,b,P){let F=A[S+3],L=Math.pow(2,F-128)/255;b[P+0]=A[S+0]*L,b[P+1]=A[S+1]*L,b[P+2]=A[S+2]*L,b[P+3]=1},x=function(A,S,b,P){let F=A[S+3],L=Math.pow(2,F-128)/255;b[P+0]=Ro.toHalfFloat(Math.min(A[S+0]*L,65504)),b[P+1]=Ro.toHalfFloat(Math.min(A[S+1]*L,65504)),b[P+2]=Ro.toHalfFloat(Math.min(A[S+2]*L,65504)),b[P+3]=Ro.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;let p=f(m),v=p.width,y=p.height,_=d(m.subarray(m.pos),v,y),C,E,T;switch(this.type){case mn:T=_.length/4;let A=new Float32Array(T*4);for(let b=0;b<T;b++)g(_,b*4,A,b*4);C=A,E=mn;break;case Wn:T=_.length/4;let S=new Uint16Array(T*4);for(let b=0;b<T;b++)x(_,b*4,S,b*4);C=S,E=Wn;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:v,height:y,data:C,header:p.string,gamma:p.gamma,exposure:p.exposure,type:E}}setDataType(e){return this.type=e,this}load(e,t,n,s){function r(o,a){switch(o.type){case mn:case Wn:o.colorSpace=sn,o.minFilter=kt,o.magFilter=kt,o.generateMipmaps=!1,o.flipY=!0;break}t&&t(o,a)}return super.load(e,r,n,s)}};var Hs=Math.PI,Ho=(...i)=>new U(...i),g5=()=>new at,x5=i=>i<=0?0:i>=1?1:i*i*i*(10+i*(-15+6*i)),Kn=(i,e,t)=>x5((i-e)/(t-e)),jn=(i,e=0,t=.6)=>new ht({color:i,metalness:e,roughness:t});function gs(i,...e){let t=new Vt;return i.add(t),e.length&&t.position.set(...e),t}function Gi(i,e,t,...n){let s=new Tt(e,t);return i.add(s),n.length&&s.position.set(...n),s}function xs(i,e,t,n,s,r,...o){return Gi(i,new Br(e,t,n,2,s),r,...o)}function Hi(i,e,t,n,s,r=n){let o=Ho(...e),a=Ho(...t),c=Gi(i,new $t(r,n,o.distanceTo(a),24),s);return c.position.copy(o).lerp(a,.5),c.quaternion.setFromUnitVectors(Ho(0,1,0),a.sub(o).normalize()),c}function Qh(i,e,t,n,...s){return Gi(i,new li(e,t,10,64),n,...s)}function _5(i){let e=document.createElement("canvas");e.width=e.height=768;let t=e.getContext("2d"),n=137,s=()=>(n=1664525*n+1013904223>>>0)/4294967296;t.fillStyle=i==="wood"?"#925631":i==="fruit"?"#759122":"#f6e1d4",t.fillRect(0,0,768,768);for(let o=0;o<3e4;o++){let a=s()*768,c=s()*768;t.fillStyle=s()>.48?"#542b13":"#fffccb",t.globalAlpha=s()*.22,i==="wood"&&t.fillRect(a,c,s()*166,1),i==="fruit"&&t.fillRect(a,c,s()*47,1),i==="skin"&&t.fillRect(a,c,2,2)}if(i==="fruit")for(let o=0;o<1700;o++){let a=s()*768,c=s()*768,l=.3+2.4*s()**5;t.fillStyle="#42210c",t.globalAlpha=s()*.85,t.beginPath(),t.ellipse(a,c,l*.86,l*1.05,s()*2,0,Hs*2),t.fill()}if(i==="fruit")for(let o=0;o<59;o++){let a=s()*768,c=s()*768;t.strokeStyle=o%2?"#461d0b":"#5d3517",t.globalAlpha=.14+s()*.51,t.lineWidth=.48+s()*1.63,t.beginPath(),t.moveTo(a,c);for(let l=1;l<16;l++)t.lineTo(a+l*s()*.44,c+l*(1+s()*.24));t.stroke()}let r=new En(e);return r.colorSpace=gt,r}function Gr(i,e,t){let n=document.createElement("canvas");n.width=n.height=128;let s=n.getContext("2d"),r=s.createRadialGradient(64,64,10,64,64,64);r.addColorStop(0,"#160e0af2"),r.addColorStop(.43,"#26140390"),r.addColorStop(1,"#150f0800"),s.fillStyle=r,s.fillRect(0,0,128,128);let o=Gi(i,new Et(e*2,e*1.3),new Ht({map:new En(n),transparent:!0,depthWrite:!1}),0,t,0);return o.rotation.x=-Hs/2,o}var S0=class i{static async load(e,t){let n=sd(),s=new v0,r=["film","pitcher","furador_de_coco","tasting_cup"],[o,a,c,l,h,u,f,d,...g]=await Promise.all([Cd(),fetch("assets/motion.json").then(v=>v.json()),...["miami-aerial","route"].map(v=>new as().loadAsync("assets/"+v+".jpg")),Promise.all(["concrete_floor_02","asphalt_02","relief","dadeland","redland","nursery","orchard","field","groves","close","trunk","trunk-n","soil","meadow",...Array.from({length:5},(v,y)=>["skin"+y,"pore"+y]).flat()].map(async v=>{let y=await new as().loadAsync("assets/"+v+(v.endsWith("_02")?".jpg":v==="relief"?".png":".webp"));return[v,y]})).then(Object.fromEntries),...["table","pores"].map(v=>new as().loadAsync("assets/"+v+".webp")),new M0().loadAsync("assets/miami-light.hdr"),...r.map(v=>s.loadAsync("assets/"+v+".glb"))]),x={};g[0].scene.traverse(v=>{v.isMesh&&(x[v.name]=v.geometry)}),x.originalCap=x.rosette,x.rosette=Co(x.rosette),x.underside=Co(x.underside);let m=Object.fromEntries(r.map((v,y)=>[v,g[y].scene])),p=new i(e,t,x,a,{...m,exterior:d,aerial:c,route:l,terrain:h,walnut:u,grain:f,pack:o});return p.dynamics=rd(await n,p),p}constructor(e,t,n,s,r){this.art=n,this.tracks=s,this.props=r,this.zone=0,this.focus=0,this.game=t,this.canvas=e,this.r=new La({canvas:e,antialias:!1,powerPreference:"high-performance"});let o=this.r.getContext(),a=o.getExtension("WEBGL_debug_renderer_info");this.soft=!!(a&&/swiftshader|llvmpipe/i.test(o.getParameter(a.UNMASKED_RENDERER_WEBGL))),this.r.toneMapping=Al,this.r.toneMappingExposure=.925,this.expose=Dd(this.r),this.r.shadowMap.enabled=!this.soft,this.r.shadowMap.type=wl,this.cam=new Kt(36,.56,.01,300),this.scene=new Da,this.weather=Qf(this);let c=new wr(this.r),l=r.exterior;this.scene.environment=c.fromEquirectangular(l).texture,this.scene.environmentRotation.y=-.86,l.dispose(),c.dispose(),this.scene.environmentIntensity=.72;let h=new Ds(16770742,3.35),u=new Ds(16766644,1.23);this.sun=h,h.position.set(-3,4,-2),u.position.set(3,1,-4),h.castShadow=!0,h.shadow.mapSize.set(1024,1024),h.shadow.bias=-12e-5,h.shadow.normalBias=.001,this.scene.add(h,h.target,u,new $a(16776436,14857361,.64)),this.roots={};let f=jn(13027005,.97,.16),d=jn(12420162,.88,.28),g=jn(10988974,.81,.305);Ui(g);let x=jn(16777215,.01,.47);jf(x,r.walnut,r.grain),o0(f);let m=jn(16777215,.015,.37);m.map=_5("fruit"),m.bumpMap=m.map,m.bumpScale=32e-5,m.onBeforeCompile=K=>{K.vertexShader=`varying vec3 huskPos;
`+K.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
huskPos=position;`),K.fragmentShader=`varying vec3 huskPos;
`+K.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
    vec3 h=huskPos*100.;
    float theta=atan(h.x,h.z);
    float stripe=sin(319.*theta+.8*sin(17.*theta)+.49*h.y)+.6*sin(641.*theta+.71*h.y);
    stripe*=1.-smoothstep(.004,.019,fwidth(theta));
    float f=.47*stripe+sin(47.*theta+.32*h.y)+.76*sin(155.*theta+.51*h.y)+.36*cos(342.*theta+h.y*.73);
    float mottling=sin(h.x*1.71+sin(h.z*2.1))*cos(h.y*1.26-h.z)*sin(.81*h.y+h.x*1.337);
    float soot=smoothstep(.63,.98,mottling+.08*f);
    diffuseColor.rgb*=vec3(.82,.915,.71)*(.96+.058*f+.14*mottling);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.089,.041,.008),soot*.88);
    diffuseColor.rgb*=1.+vec3(.49,.105,.05)*smoothstep(8.,14.,h.y);
    float edge=h.y+.17*f+.2*mottling+.16*sin(11.*theta+.72*h.y);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.47,.59,.16)*(.9+.08*f),smoothstep(11.6,13.3,edge));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.57,.54,.34),smoothstep(12.96,13.74,edge));
   `)};let p=(K,q,pe,Ee)=>{let Te=gs(this.scene);return Te.visible=!1,this.roots[K]={root:Te,distance:q,height:pe,aim:Ee},Te};p("bay",1,1,0),p("orchard",1,1,0),p("drive",1,1,0),p("arrival",1,1,0),ed(this);let v=this.pruner=_d({rod:Hi,wood:x,steel:f});this.bracts=c0();let y=new ht({vertexColors:!0,side:vt,roughness:.87}),_=new ht({roughness:.73,side:vt});_.onBeforeCompile=K=>{K.vertexShader=`varying vec3 cut;
`+K.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
cut=position;`),K.fragmentShader=`varying vec3 cut;
`+K.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    float a=atan(cut.z,cut.x), r=length(cut.xz)*1000.;
    float fibre=sin(43.*a+.22*r)+.65*sin(131.*a+.18*r)+.44*cos(351.*a+.09*r);
    float band=r+1.8*fibre+1.9*cos(9.*a)+1.2*sin(a*16.+r*.13);
    vec3 meat=mix(vec3(.56,.515,.364),vec3(.46,.57,.166),smoothstep(16.,31.,band));
    meat=mix(meat,vec3(.24,.34,.044),smoothstep(28.,42.,band));
    float scar=(1.-smoothstep(9.5,13.5,r+.77*fibre+.67*cos(11.*a)))*smoothstep(6.,10.,r)*(.5+.23*sin(7.*a));
    diffuseColor.rgb=mix(meat,vec3(.138,.052,.016),scar)*(.95+.066*fibre);
   `)},this.makeFruit=(K,q=!0)=>{let pe=gs(K),Ee=Gi(pe,n.fruit,m);Ee.castShadow=!0,Ee.receiveShadow=!0;let Te={};for(let Be of["fibres","husk","closed","bore","split"]){let ne=Gi(pe,n[Be],["husk","fibres","closed"].includes(Be)?_:y);ne.visible=!["bore","split"].includes(Be),q&&(ne.visible=!1),Te[Be]=ne}if(q)for(let Be of["rosette","underside"])Gi(pe,n[Be],Be==="rosette"?this.bracts:y,0,.133,0);return pe.userData=Te,pe};let C=new Vt,E=new Vt,T=[0,1,2].map(()=>{let K=gs(C);return this.makeFruit(K).position.y=-.066,K}),{tyre:A,trough:S}=td(E,{add:Gi,box:xs,tor:Qh,rod:Hi,mat:jn,wood:x,steel:f,group:gs}),{cold:b,lid:P,ice:F}=Pd(r.pack,{box:xs,rod:Hi,metal:g,steel:f,mat:jn,shadow:Gr}),L=K=>{m.roughness=.47-.112*Kn(K,.11,.92)};this.carrier={pack:r.pack,lid:P,ice:F,trough:S,pad:Rd(S,{box:xs,mat:jn}),tray:E,tyre:A,cold:b,nuts:T,fruitGroup:C,chill:L},jd(this,{rod:Hi,wood:x,mat:jn,shadow:Gr,skin:m});let N=p("unfold",3.5,.93,.42);ep(this,{box:xs,metal:g,wood:x,rod:Hi,steel:f,shadow:Gr,mat:jn}),tp(this,{box:xs,rod:Hi,tor:Qh,mat:jn,steel:f});let V=gs(N);this.foldingTable=V;let z=Gr(N,.582,-.0281);z.scale.set(1.23,1.16,1);let W=[],{gear:G,cover:te}=this.gear,le=[],Me=[];for(let K of[-1,1]){let q=gs(V);le.push(q);for(let pe=0;pe<8;pe++)Jf(xs(q,.099,.037,.31,.003,x,(pe-3.5)*.102,0,.158*K),pe,K);for(let pe of[-.28,.28])Hi(q,[pe-.025,0,0],[pe+.025,0,0],.013,d);for(let pe of[-.23,.23]){let Ee=gs(V,0,-.361,pe+K*.019);xs(Ee,.048,.838,.036,.004,x),Hi(Ee,[0,0,-.027],[0,0,.027],.012,d),Me.push([Ee,K]),W.push(Gr(N,.078,-.028))}}let J=(In-.037-.03)/2,se=.25,H=.79;for(let K=0;K<30;K++){let q=(se+H)*.5;pi(Me[0][0].children[0].geometry,g5().setFromAxisAngle(Ho(0,0,1),q))>J+.03?se=q:H=q}let j=(se+H)/2;this.openTable=()=>{le[1].rotation.x=0,le[1].position.y=0,Me.forEach(([K,q])=>{K.rotation.z=q*j,K.position.y=J-.743,K.position.z=Math.sign(K.position.z)*.22+q*.019})},this.unfold=K=>{let q=K-Ln;V.parent!==N&&N.add(V);let pe=Kn(q,1.36,2.36),Ee=Kn(q,2.34,3.01),Te=Kn(q,.42,1.53),Be=this.turn.lift,ne=.126*Be,O=.161*Be;this.aperture=.0053,this.setTable(q,ne,O),N.add(G);let R=Ho(0,di,Nr).applyQuaternion(this.truck.quaternion).add(this.truck.position),fe=Kn(K,.42,1.42),Q=Kn(q,1.34,2.24),xe=1.231;G.position.set(R.x*(1-fe)-1.17*Q,R.y+(xe-R.y)*Kn(K,0,.52)-(xe+.028)*Kn(K,1.33,Ln),R.z*(1-fe)+.075*Math.sin(Hs*fe)),G.rotation.y=-Hs/2*(1-Kn(K,.62,1.53)),te.rotation.x=-1.79*Kn(q,0,.63),V.position.y=.234+.809*Te-.3*Ee+ne,V.position.z=.154*(1-pe),V.visible=q>=0,this.stageService(q,ne,O),this.placeScene(!0),le[1].rotation.x=-Hs*(1-pe),le[1].position.y=.038*(1-pe),z.material.opacity=(.54+.38*Ee)*(1-.7*Be);let _e=.419,Ne=.024;Me.forEach(([we,w],M)=>{let D=Kn(q,1.57,2.45);we.rotation.z=w*(Hs/2+(j-Hs/2)*D),we.position.y=-.051+(J-.743+.051)*D,we.position.z=Math.sign(we.position.z)*(.048+.172*D)+w*.019,W[M].position.set(w*(_e*Math.sin(j)-Ne*Math.cos(j)),-.028,we.position.z),W[M].material.opacity=Ee*(1-Be)})},dp(this,{group:gs,add:Gi,mat:jn,box:xs,rod:Hi,tor:Qh,shadow:Gr,wood:x,steel:f,skin:m,setup:p,coir:y});for(let K of[E,b,V,G,v,this.roots.bench.root])K.traverse(q=>{!q.isMesh||q.material?.transparent||(q.castShadow=!0,q.receiveShadow=!0)});this.now=performance.now(),this.resize()}resize(){let e=this.canvas.clientWidth,t=this.canvas.clientHeight;if(!e||!t)return;let n=this.soft?146e3:225e4;this.r.setPixelRatio(Math.min(2.5,devicePixelRatio,Math.sqrt(n/(e*t)))),this.r.setSize(e,t,!1),this.cam.aspect=e/t,this.cam.updateProjectionMatrix()}prepare(e){let t=e==="bay",n=e==="orchard",s=e==="drive",r=e==="bench";this.roots.arrival.root.position.set(0,0,0),e==="orchard"&&this.unloadTruck(),this.scene.fog??=new mo(16771269,.018),this.mode=e;for(let[c,l]of Object.entries(this.roots))l.root.visible=c===e;if(!t&&!n&&!s){this.dressCurb();let c=this.roots.arrival.root;c.visible=!0,c.position.y=r?-In:0,e!=="arrival"&&this.park()}e==="bench"&&this.turn.reset(this.destination||0),this.placeScene(e==="bench"),this.cam.fov=36,this.cam.near=t?.007:n?.025:s||e==="arrival"?.125:r?.013:.045,this.cam.far=t?308:n?295:s?115:49,this.cam.updateProjectionMatrix(),this.scene.fog=new mo(16771269,t?.008:n?.018:s?.0071:.027);let o=t?16:n?2.5:r?.57:2.2,a=this.sun;Object.assign(a.shadow.camera,{left:-o,right:o,top:o,bottom:-o,near:.1,far:o*6+10}),a.shadow.camera.updateProjectionMatrix(),a.shadow.normalBias=o*65e-5,a.position.set(-o*1.3,o*2.1,-o*.92),a.intensity=t?3:3.95,r&&a.position.set(-1.04,1.35,.46),this.weather.sky.scale.setScalar(this.cam.far*.79)}show(e,t,n=0){this.time=t;let s=performance.now(),r=this.frameClock==null?(s-this.now)*.001:1/30;this.weather.clock.value=this.frameClock??this.weather.clock.value+Math.min(.15,r),this.now=s;let{height:o,distance:a,aim:c}=this.roots[e];if(this.cam.position.set(0,o,a*Math.max(1,.56/this.cam.aspect)),this.cam.lookAt(0,c,0),this.distance=a,this.aperture=e==="bay"?0:.0025,this[e](t,n),this.dynamics.step(e,t,r),e==="orchard"){let l=this.carrier.tray.parent.position.z;this.sun.target.position.set(0,.64,l),this.sun.position.set(-3.25,5.25,l-2.3)}else if(e==="drive"||e==="arrival"||e==="unfold"){let l=this.truck.position;if(this.sun.target.position.set(l.x,l.y,l.z),this.sun.position.copy(l).add(new U(-3.25,4.61,-2.3)),e==="unfold"){let h=Kn(t,1,4);this.sun.target.position.multiplyScalar(1-h),this.sun.position.lerp(new U(-2.86,4.62,-2.024),h)}}else this.sun.target.position.set(0,0,0);this.weather.sky.position.copy(this.cam.position),this.expose?this.expose(this):this.r.render(this.scene,this.cam)}};var Go=30,w0={};function Gs(i,e,t,n,s=0){let r=Math.round(t*Go),o=Math.round(n*Go);w0[i]={id:i,mode:e,start:r,stop:o,frames:o-r,choice:s}}for(let i=0;i<5;i++)Gs("miami-"+i,"bay",0,4.65,i);Gs("grove","orchard",-2.72,0);Gs("open-0","bench",0,zo);Gs("taste-0","bench",zo,ks);Gs("strain-0","bench",ks,ko);Gs("seal","bench",ko,ki);for(let i=0;i<3;i++)Gs(["home","gym","yoga"][i],"finish",ki,ki+4.2,i);Math.random=Ct(67918);window.spec=w0;window.ready=(async()=>{let i=document.querySelector("canvas"),e=await S0.load(i,document.body);e.lot=p0()[0];let t=e.r.getContext();return e.sun.shadow.mapSize.set(2048,2048),e.r.shadowMap.enabled=!0,e.r.setPixelRatio(1),e.r.setSize(1080,1920,!1),e.cam.aspect=9/16,window.frame=(n,s)=>{let r=w0[n],o=s/Go,a=r?r.mode==="finish"?"bench":r.mode:["pick","walk","pack"].includes(n)?"orchard":n,c=r?(r.start+s)/Go:n==="walk"?sh+o*(6.5-2.61)/fi:n==="pack"?6.5+fs+o:o;return e.zone=a==="bay"?r.choice:4,e.focus=1,e.cutting=n==="pick",e.approachAt=12,e.destination=0,e.mode!==a&&e.prepare(a),e.destination=r?.mode==="finish"?r.choice:0,e.ending=Math.max(0,c-ki),e.frameClock=c+5,e.show(a,Math.min(c,ki),e.ending),i.toDataURL("image/jpeg",.977).split(",")[1]},t.getParameter(t.getExtension("WEBGL_debug_renderer_info").UNMASKED_RENDERER_WEBGL)})();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
